#!/usr/bin/env node
// Texas provider import. Reads the Atlas/Radar launch package from
// data/atlas-import/ (gitignored) and writes content/providersTexas.ts. It
// never touches another state's data.
//
// Identity is the export's record_id. A provider keeps the slug it was first
// given, looked up by record_id, even if its name changes in a later export.
//
// overrides.json, kept beside the CSVs and keyed by record_id, corrects a
// field from a named source (`set`) or leaves an unsupported one off the site
// (`omit`, `omitCategories`, `omitTags`), or keeps an approved record off the
// site entirely (`hold`). Street addresses and ZIPs are not
// imported: the site doesn't show them, and some are home addresses taken from
// state registrations. The script stops without writing if any check fails.
//
// Usage: node scripts/import-texas-providers.mjs [path-to-export-dir]
// Needs Node 22.18+ (imports the content .ts files directly).

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { categories } from "../content/categories.ts";
import { providers as coloradoProviders } from "../content/providers.ts";
import { arizonaProviders } from "../content/providersArizona.ts";
import { texasRegions } from "../content/texasRegions.ts";

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const dir = process.argv[2] ?? join(repoRoot, "data/atlas-import/ERF_Texas_Launch_2026-12-26");
const outPath = join(repoRoot, "content/providersTexas.ts");

// Documented markets outside every current region: shown on the provider, but
// not tied to a regional page.
const MARKETS_WITHOUT_REGION = new Set(["Bryan"]);
const CITY_SPELLING = { Mckinney: "McKinney" };

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  const s = text.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (quoted) {
      if (c !== '"') field += c;
      else if (s[i + 1] === '"') {
        field += '"';
        i++;
      } else quoted = false;
    } else if (c === '"') quoted = true;
    else if (c === "," || c === "\n") {
      row.push(field);
      field = "";
      if (c === "\n") {
        rows.push(row);
        row = [];
      }
    } else field += c;
  }
  if (field || row.length) rows.push([...row, field]);
  const [header, ...body] = rows.filter((r) => r.some(Boolean));
  return body.map((r) => Object.fromEntries(header.map((h, i) => [h, (r[i] ?? "").trim()])));
}

const load = (name) => parseCsv(readFileSync(join(dir, `erf_texas_${name}.csv`), "utf8"));

const list = (v) => v.split(";").map((x) => x.trim()).filter(Boolean);
const slugify = (v) =>
  v
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f'’]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
const digits = (v) => (v ?? "").replace(/\D/g, "").slice(-10);
const domain = (v) => (v ?? "").replace(/^https?:\/\/(www\.)?/, "").split("/")[0].toLowerCase();
const key = (v) => v.toLowerCase().replace(/[^a-z0-9]/g, "");

const formatPhone = (v) => digits(v).replace(/^(\d{3})(\d{3})(\d{4})$/, "($1) $2-$3");
const cityName = (v) => {
  const city = v.replace(/, TX$/, "");
  return CITY_SPELLING[city] ?? city;
};

const approved = load("approved_providers");
const proposed = new Map(load("proposed_additions").map((r) => [r.record_id, r]));
const excluded = ["holds", "rejected", "duplicates", "unverified"].flatMap(load);
const overridesPath = join(dir, "overrides.json");
const overrides = existsSync(overridesPath) ? JSON.parse(readFileSync(overridesPath, "utf8")) : {};
const existing = existsSync(outPath) ? (await import(outPath)).texasProviders : [];
const slugById = new Map(existing.map((p) => [p.businessId, p.slug]));

const errors = [];
const regionByCity = new Map();
for (const region of texasRegions) {
  for (const city of region.cities) {
    if (regionByCity.has(city)) errors.push(`${city} is in more than one region`);
    regionByCity.set(city, region.slug);
  }
}
const knownCategories = new Set(categories.map((c) => c.slug));
const approvedIds = new Set(approved.map((r) => r.record_id));
if (approvedIds.size !== approved.length) errors.push("Repeated record_id in the approved file");
for (const [id, o] of Object.entries(overrides)) {
  const row = approved.find((r) => r.record_id === id);
  if (row?.name !== o.name) errors.push(`overrides.json: ${id} is not an approved "${o.name}"`);
}

const held = approved.filter((r) => overrides[r.record_id]?.hold);
const providers = approved.filter((r) => !held.includes(r)).map((source) => {
  const o = overrides[source.record_id] ?? {};
  const row = { ...source, ...o.set };
  const omit = new Set(o.omit ?? []);
  const label = `${row.record_id} ${row.name}`;
  if (!/^XERF-TX-B\d{2}-\d{3}$/.test(row.record_id)) errors.push(`${label}: unexpected record_id`);
  if (row.verification_status !== "APPROVED") errors.push(`${label}: status ${row.verification_status}`);
  if (row.state !== "TX") errors.push(`${label}: state ${row.state}`);
  if (proposed.get(row.record_id)?.change_type !== "add_listing") errors.push(`${label}: no add_listing proposal`);

  const city = cityName(row.city);
  const markets = list(row.service_area).map(cityName);
  if (!regionByCity.has(city)) errors.push(`${label}: base city "${city}" has no region`);
  for (const market of markets) {
    if (!regionByCity.has(market) && !MARKETS_WITHOUT_REGION.has(market)) {
      errors.push(`${label}: market "${market}" has no region`);
    }
  }
  const rowCategories = list(row.categories);
  const tags = list(row.equipment_product_tags);
  for (const c of rowCategories) if (!knownCategories.has(c)) errors.push(`${label}: unknown category ${c}`);
  for (const c of o.omitCategories ?? []) if (!rowCategories.includes(c)) errors.push(`overrides.json: ${label} does not list ${c}`);
  for (const t of o.omitTags ?? []) if (!tags.includes(t)) errors.push(`overrides.json: ${label} does not list ${t}`);
  if (row.phone && digits(row.phone).length !== 10) errors.push(`${label}: phone ${row.phone}`);

  if (!omit.has("phone") && !row.phone && (omit.has("website") || !row.website)) {
    errors.push(`${label}: no phone or website`);
  }

  const productTags = tags.filter((t) => !(o.omitTags ?? []).includes(t));
  return {
    businessId: row.record_id,
    name: row.name,
    slug: slugById.get(row.record_id) ?? slugify(row.name),
    website: omit.has("website") ? undefined : row.website || undefined,
    phone: omit.has("phone") ? undefined : formatPhone(row.phone) || undefined,
    city: omit.has("city") ? undefined : city,
    state: "Texas",
    stateCode: "TX",
    categories: rowCategories.filter((c) => !(o.omitCategories ?? []).includes(c)),
    serviceAreas: [],
    primaryRegion: regionByCity.get(city),
    documentedMarkets: markets.map((m) => `${m}, TX`),
    productTags: productTags.length ? productTags : undefined,
  };
});

for (const [label, get, others] of [
  ["slug", (p) => p.slug, []],
  // The excluded rows have no slug, so they are compared on the rest only.
  ["name", (p) => key(p.name), excluded],
  ["phone", (p) => digits(p.phone), excluded],
  ["website", (p) => domain(p.website), excluded],
]) {
  const seen = new Map([
    ...coloradoProviders.map((p) => [get(p), `${p.name} (CO)`]),
    ...arizonaProviders.map((p) => [get(p), `${p.name} (AZ)`]),
    ...others.map((r) => [get(r), `${r.name} (${r.verification_status})`]),
  ]);
  for (const p of providers) {
    const value = get(p);
    if (!value) continue;
    if (seen.has(value)) errors.push(`Duplicate ${label}: ${p.name} and ${seen.get(value)}`);
    seen.set(value, p.name);
  }
}
for (const r of excluded) if (approvedIds.has(r.record_id)) errors.push(`${r.record_id}: also ${r.verification_status}`);

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

providers.sort((a, b) => a.name.localeCompare(b.name, "en"));
const body = providers
  .map((p) => {
    const lines = Object.entries(p)
      .filter(([, v]) => v !== undefined)
      .map(([k, v]) => `    ${k}: ${Array.isArray(v) ? `[${v.map((x) => JSON.stringify(x)).join(", ")}]` : JSON.stringify(v)},`);
    return `  {\n${lines.join("\n")}\n  },`;
  })
  .join("\n");
writeFileSync(
  outPath,
  `// GENERATED FILE — do not hand-edit.
//
// Produced by \`node scripts/import-texas-providers.mjs\`. Listings are
// approved for the directory, not independently verified, so \`verified\` and
// \`radarApproval\` are deliberately unset.

import type { Provider } from "@/types";

export const texasProviders: Provider[] = [
${body}
];
`,
);

const counts = Object.fromEntries(
  texasRegions.map((r) => [r.slug, providers.filter((p) => p.primaryRegion === r.slug).length]),
);
console.log(`${providers.length} providers written; ${excluded.length} held, rejected, duplicate or unverified records excluded; ${held.length} approved records held back.`, counts);
