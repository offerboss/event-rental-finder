#!/usr/bin/env node
// Texas provider import. Reads the Atlas/Radar launch package and the later
// incremental packages from data/atlas-import/ (gitignored) and writes
// content/providersTexas.ts. It never touches another state's data.
//
// Every listing already in content/providersTexas.ts must come out identical.
// If one would change or disappear the script stops, unless it is run with
// --allow-changes for a deliberate correction. --check reports without writing.
//
// Identity is the export's record_id. A provider keeps the slug it was first
// given, looked up by record_id, even if its name changes in a later export.
//
// overrides.json, kept beside each package's CSVs and keyed by record_id, corrects a
// field from a named source (`set`) or leaves an unsupported one off the site
// (`omit`, `omitCategories`, `omitTags`, `omitMarkets`), or keeps an approved record off the
// site entirely (`hold`). Street addresses and ZIPs are not
// imported: the site doesn't show them, and some are home addresses taken from
// state registrations. The script stops without writing if any check fails.
//
// Usage: node scripts/import-texas-providers.mjs [--check] [--allow-changes]
// Needs Node 22.18+ (imports the content .ts files directly).

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { categories } from "../content/categories.ts";
import { providers as coloradoProviders } from "../content/providers.ts";
import { arizonaProviders } from "../content/providersArizona.ts";
import { texasRegions } from "../content/texasRegions.ts";

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const importRoot = join(repoRoot, "data/atlas-import");
const launchDir = join(importRoot, "ERF_Texas_Launch_2026-12-26");
// Later packages, which hold only additions to the launch set.
const INCREMENTS = [
  {
    dir: join(importRoot, "ERF_Texas_Incremental_32_Candidates_2026-12-27"),
    eligible: "import_eligible_31",
    blocked: "b05_blocked_missing_contact_1",
    stillHeld: "b04_excluded_held_3",
  },
];
const checkOnly = process.argv.includes("--check");
const allowChanges = process.argv.includes("--allow-changes");
const outPath = join(repoRoot, "content/providersTexas.ts");

const CITY_SPELLING = { Mckinney: "McKinney", Mcgregor: "McGregor" };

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

const load = (dir, name) => parseCsv(readFileSync(join(dir, `erf_texas_${name}.csv`), "utf8"));
const loadOverrides = (dir) => {
  const path = join(dir, "overrides.json");
  return existsSync(path) ? JSON.parse(readFileSync(path, "utf8")) : {};
};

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

const additions = INCREMENTS.flatMap(({ dir, eligible }) => load(dir, eligible));
const additionIds = new Set(additions.map((r) => r.record_id));
const approved = [...load(launchDir, "approved_providers"), ...additions];
const proposed = new Map(load(launchDir, "proposed_additions").map((r) => [r.record_id, r]));
const excluded = [
  ...["holds", "rejected", "duplicates", "unverified"].flatMap((name) => load(launchDir, name)),
  ...INCREMENTS.flatMap(({ dir, blocked }) => load(dir, blocked)),
];
const stillHeld = INCREMENTS.flatMap(({ dir, stillHeld }) => load(dir, stillHeld));
const overrides = Object.assign({}, ...[launchDir, ...INCREMENTS.map((i) => i.dir)].map(loadOverrides));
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
if (approvedIds.size !== approved.length) errors.push("Repeated record_id in the approved files");
for (const [id, o] of Object.entries(overrides)) {
  const row = approved.find((r) => r.record_id === id);
  if (row?.name !== o.name) errors.push(`overrides.json: ${id} is not an approved "${o.name}"`);
}

const held = approved.filter((r) => overrides[r.record_id]?.hold);
for (const r of stillHeld) {
  if (!held.some((h) => h.record_id === r.record_id)) errors.push(`${r.record_id} ${r.name}: should still be held`);
}
const providers = approved.filter((r) => !held.includes(r)).map((source) => {
  const o = overrides[source.record_id] ?? {};
  const row = { ...source, ...o.set };
  const omit = new Set(o.omit ?? []);
  const label = `${row.record_id} ${row.name}`;
  if (!/^XERF-TX-B\d{2}-\d{3}$/.test(row.record_id)) errors.push(`${label}: unexpected record_id`);
  if (row.verification_status !== "APPROVED") errors.push(`${label}: status ${row.verification_status}`);
  if (row.state !== "TX") errors.push(`${label}: state ${row.state}`);
  if (additionIds.has(row.record_id)) {
    if (row.record_role !== "NEW_ADDITION_NOT_LIVE") errors.push(`${label}: role ${row.record_role}`);
    if (!row.import_eligibility.startsWith("IMPORT_ELIGIBLE")) errors.push(`${label}: ${row.import_eligibility}`);
  } else if (proposed.get(row.record_id)?.change_type !== "add_listing") {
    errors.push(`${label}: no add_listing proposal`);
  }

  const city = cityName(row.city);
  const allMarkets = list(row.service_area).map(cityName);
  for (const m of o.omitMarkets ?? []) if (!allMarkets.includes(m)) errors.push(`overrides.json: ${label} does not list ${m}`);
  const markets = allMarkets.filter((m) => !(o.omitMarkets ?? []).includes(m));
  if (!regionByCity.has(city)) errors.push(`${label}: base city "${city}" has no region`);
  for (const market of markets) {
    if (!regionByCity.has(market)) errors.push(`${label}: market "${market}" has no region`);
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

const outputById = new Map(providers.map((p) => [p.businessId, p]));
const changed = existing.filter(
  (p) => JSON.stringify(outputById.get(p.businessId)) !== JSON.stringify(p),
);
if (!allowChanges) {
  for (const p of changed) {
    errors.push(`${p.businessId} ${p.name}: existing listing would ${outputById.has(p.businessId) ? "change" : "disappear"}`);
  }
}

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
const output = `// GENERATED FILE — do not hand-edit.
//
// Produced by \`node scripts/import-texas-providers.mjs\`. Listings are
// approved for the directory, not independently verified, so \`verified\` and
// \`radarApproval\` are deliberately unset.

import type { Provider } from "@/types";

export const texasProviders: Provider[] = [
${body}
];
`;
if (!checkOnly) writeFileSync(outPath, output);

const counts = Object.fromEntries(
  texasRegions.map((r) => [r.slug, providers.filter((p) => p.primaryRegion === r.slug).length]),
);
const existingIds = new Set(existing.map((p) => p.businessId));
console.log(
  `${existing.length - changed.length} existing listings unchanged, ${changed.length} changed; ${providers.filter((p) => !existingIds.has(p.businessId)).length} added.`,
);
console.log(`${providers.length} providers ${checkOnly ? "checked, nothing written" : "written"}; ${excluded.length} held, rejected, duplicate or unverified records excluded; ${held.length} approved records held back.`, counts);
