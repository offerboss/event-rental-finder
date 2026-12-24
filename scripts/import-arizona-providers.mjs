#!/usr/bin/env node
// Arizona provider import. Reads the approved, holds and proposed-changes CSVs
// from data/atlas-import/arizona-2026-12/ (gitignored) and writes
// content/providersArizona.ts. It never touches content/providers.ts.
//
// withheld.json, kept beside the CSVs, lists approved records with a detail
// that is contradicted or unsupported; those fields are left off the site.
// The script stops without writing if any check fails.
//
// Usage: node scripts/import-arizona-providers.mjs [path-to-export-dir]
// Needs Node 22.18+ (imports the content .ts files directly).

import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { arizonaRegions } from "../content/arizonaRegions.ts";
import { categories } from "../content/categories.ts";
import { providers as coloradoProviders } from "../content/providers.ts";

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const dir = process.argv[2] ?? join(repoRoot, "data/atlas-import/arizona-2026-12");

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

function load(prefix) {
  const matches = readdirSync(dir).filter((f) => f.startsWith(prefix) && f.endsWith(".csv"));
  if (matches.length !== 1) throw new Error(`Expected one ${prefix}*.csv in ${dir}, found ${matches.length}`);
  return parseCsv(readFileSync(join(dir, matches[0]), "utf8"));
}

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

const approved = load("ERF_AZ_approved_");
const excluded = load("ERF_AZ_holds_exceptions_");
const proposed = load("ERF_AZ_proposed_changes_");
const withheldPath = join(dir, "withheld.json");
const withheld = existsSync(withheldPath) ? JSON.parse(readFileSync(withheldPath, "utf8")) : {};

const errors = [];
const regionByCity = new Map();
for (const region of arizonaRegions) {
  for (const city of region.cities) {
    if (regionByCity.has(city)) errors.push(`${city} is in more than one region`);
    regionByCity.set(city, region.slug);
  }
}
const knownCategories = new Set(categories.map((c) => c.slug));
const excludedNames = new Set(excluded.map((r) => key(r.name)));
const additions = new Set(
  proposed.filter((r) => r.change_type === "add_listing").map((r) => key(r.name)),
);
for (const name of Object.keys(withheld)) {
  if (!approved.some((r) => r.name === name)) errors.push(`withheld.json: no approved record "${name}"`);
}

const providers = approved.map((row) => {
  const hold = withheld[row.name] ?? {};
  const omit = new Set(hold.omit ?? []);
  if (row.verification_status !== "APPROVED") errors.push(`${row.name}: status ${row.verification_status}`);
  if (row.state !== "AZ") errors.push(`${row.name}: state ${row.state}`);
  if (excludedNames.has(key(row.name))) errors.push(`${row.name}: also in the holds file`);
  if (!additions.has(key(row.name))) errors.push(`${row.name}: no add_listing proposal`);

  const markets = list(row.service_area);
  for (const city of [row.city, ...markets.map((m) => m.replace(/, AZ$/, ""))]) {
    if (!regionByCity.has(city)) errors.push(`${row.name}: city "${city}" has no region`);
  }
  const rowCategories = list(row.categories);
  for (const c of rowCategories) if (!knownCategories.has(c)) errors.push(`${row.name}: unknown category ${c}`);
  for (const c of hold.omitCategories ?? []) {
    if (!rowCategories.includes(c)) errors.push(`withheld.json: ${row.name} does not list ${c}`);
  }

  const slug = slugify(row.name);
  return {
    // The export has no record IDs, so identity is the state plus the slug.
    businessId: `ERF-AZ:${slug}`,
    name: row.name,
    slug,
    website: omit.has("website") ? undefined : row.website || undefined,
    phone: omit.has("phone") ? undefined : row.phone || undefined,
    city: omit.has("city") ? undefined : row.city,
    state: "Arizona",
    stateCode: "AZ",
    categories: rowCategories.filter((c) => !(hold.omitCategories ?? []).includes(c)),
    serviceAreas: [],
    primaryRegion: hold.region ?? regionByCity.get(row.city),
    documentedMarkets: markets,
  };
});

for (const [label, get] of [
  ["slug", (p) => p.slug],
  ["name", (p) => key(p.name)],
  ["phone", (p) => digits(p.phone)],
  ["website", (p) => domain(p.website)],
]) {
  const seen = new Map(coloradoProviders.map((p) => [get(p), `${p.name} (CO)`]));
  for (const p of providers) {
    const value = get(p);
    if (!value) continue;
    if (seen.has(value)) errors.push(`Duplicate ${label}: ${p.name} and ${seen.get(value)}`);
    seen.set(value, p.name);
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
writeFileSync(
  join(repoRoot, "content/providersArizona.ts"),
  `// GENERATED FILE — do not hand-edit.
//
// Produced by \`node scripts/import-arizona-providers.mjs\`. Listings are
// approved for the directory, not independently verified, so \`verified\` and
// \`radarApproval\` are deliberately unset.

import type { Provider } from "@/types";

export const arizonaProviders: Provider[] = [
${body}
];
`,
);

const counts = Object.fromEntries(
  arizonaRegions.map((r) => [r.slug, providers.filter((p) => p.primaryRegion === r.slug).length]),
);
console.log(`${providers.length} providers written; ${excluded.length} exception records excluded.`, counts);
