// Generates the site-only PSGC demo dataset used by the address pattern demos.
//
// Source: the community PSGC API mirror at https://psgc.gitlab.io/api/
// (provinces/, cities-municipalities/, barangays/). That mirror derives from
// PSA quarterly releases but is NOT the PSA masterlist itself and lags it —
// e.g. it has no Negros Island Region (18) entries. Data files are therefore
// committed with an explicit provenance note; consumers of the registry
// component still inject their own verified PSA export.
//
// Output: lib/psgc-data/<region-2digit>.json, one file per region, each a
// compact { provinces, cities, barangays } of [code10, name, parentCode10]
// tuples so a demo can lazy-load one region at a time.
//
// Run from apps/site: node scripts/generate-psgc-data.mjs
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const API = "https://psgc.gitlab.io/api";
const outDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "lib", "psgc-data");

const regionOf = (code10) => `${code10.slice(0, 2)}00000000`;
const provinceOf = (code10) => `${code10.slice(0, 5)}00000`;
const cityOf = (code10) => `${code10.slice(0, 8)}00`;

async function fetchList(endpoint) {
  const res = await fetch(`${API}/${endpoint}/`);
  if (!res.ok) throw new Error(`${endpoint}: HTTP ${res.status}`);
  const body = await res.json();
  if (!Array.isArray(body)) throw new Error(`${endpoint}: expected an array`);
  return body;
}

const [provinces, cities, barangays] = await Promise.all([
  fetchList("provinces"),
  fetchList("cities-municipalities"),
  fetchList("barangays"),
]);

const byRegion = new Map();
const bucket = (regionKey) => {
  if (!byRegion.has(regionKey)) byRegion.set(regionKey, { provinces: [], cities: [], barangays: [] });
  return byRegion.get(regionKey);
};

for (const p of provinces) {
  const code = p.psgc10DigitCode;
  bucket(code.slice(0, 2)).provinces.push([code, p.name, regionOf(code)]);
}
for (const c of cities) {
  const code = c.psgc10DigitCode;
  // provinceCode is `false` for NCR cities/districts: parent is the region.
  const parent = c.provinceCode ? provinceOf(code) : regionOf(code);
  bucket(code.slice(0, 2)).cities.push([code, c.name, parent]);
}
// Barangay parents come from the API's own cityCode/municipalityCode fields:
// prefix truncation breaks in NCR, where barangays nest under sub-municipality
// (district) codes that no city row carries.
// Keyed by region + code: the mirror reuses some 9-digit city codes across
// regions (BARMM vs SOCCSKSARGEN), so a bare code key collides.
const cityCode10By9 = new Map(cities.map((c) => [`${c.regionCode}:${c.code}`, c.psgc10DigitCode]));
let orphanBarangays = 0;
for (const b of barangays) {
  const code = b.psgc10DigitCode;
  const parent9 = b.cityCode || b.municipalityCode;
  const parent = (parent9 && cityCode10By9.get(`${b.regionCode}:${parent9}`)) || cityOf(code);
  if (!parent9 || !cityCode10By9.has(`${b.regionCode}:${parent9}`)) orphanBarangays += 1;
  // Bucket by the parent city's region: a handful of BARMM special-geographic-
  // area barangays hang under Cotabato (region 12) cities.
  bucket(parent.slice(0, 2)).barangays.push([code, b.name, parent]);
}
if (orphanBarangays > 0) console.warn(`Warning: ${orphanBarangays} barangays fell back to prefix-derived parents.`);

await mkdir(outDir, { recursive: true });
let total = 0;
for (const [key, data] of [...byRegion.entries()].sort()) {
  for (const rows of Object.values(data)) {
    rows.sort((a, b) => a[1].localeCompare(b[1]));
    total += rows.length;
  }
  await writeFile(path.join(outDir, `${key}.json`), JSON.stringify(data));
}
console.log(`Wrote ${byRegion.size} region files, ${total} entries total.`);
