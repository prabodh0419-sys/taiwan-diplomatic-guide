import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const ROOT = process.cwd();
const BATCHES_DIR = path.join(ROOT, 'src', 'data', 'batches');
const OUT_FILE = path.join(ROOT, 'src', 'data', 'countriesData.json');

const BATCH_FILES = [
  'batch0-core.json',
  'batch1-allies.json',
  'batch2-asia-pacific.json',
  'batch3-europe-west.json',
  'batch4-europe-central-north.json',
  'batch5-americas.json',
  'batch6-africa-west-asia.json',
];

const REGIONS = [
  { id: 'all', zh: '全部洲別', en: 'All Regions' },
  { id: 'asia-pacific', zh: '亞太', en: 'Asia-Pacific' },
  { id: 'europe', zh: '歐洲', en: 'Europe' },
  { id: 'americas', zh: '美洲', en: 'Americas' },
  { id: 'africa', zh: '非洲', en: 'Africa' },
  { id: 'west-asia', zh: '西亞', en: 'West Asia' },
];

const VALID_REGION_IDS = new Set(['asia-pacific', 'europe', 'americas', 'africa', 'west-asia']);

function assertBilingual(obj, ctx) {
  if (!obj || typeof obj.zh !== 'string' || !obj.zh.trim() || typeof obj.en !== 'string' || !obj.en.trim()) {
    throw new Error(`Invalid bilingual object at ${ctx}`);
  }
}

function validateCountry(c, seenIds) {
  if (!c.id || seenIds.has(c.id)) throw new Error(`Duplicate or missing id: ${c.id}`);
  seenIds.add(c.id);
  if (!c.isoCode || c.isoCode.length !== 2) throw new Error(`Invalid isoCode for ${c.id}`);
  assertBilingual(c.name, `${c.id}.name`);
  assertBilingual(c.officialName, `${c.id}.officialName`);
  if (!c.region || !VALID_REGION_IDS.has(c.region.id)) throw new Error(`Invalid region for ${c.id}`);
  assertBilingual(c.region, `${c.id}.region`);
  if (!Array.isArray(c.flagColors) || c.flagColors.length < 2) throw new Error(`Invalid flagColors for ${c.id}`);

  const ds = c.diplomaticStatus;
  if (!ds || !['ally', 'office'].includes(ds.type)) throw new Error(`Invalid diplomaticStatus.type for ${c.id}`);
  assertBilingual(ds.label, `${c.id}.diplomaticStatus.label`);
  if (typeof ds.establishedYear !== 'number' || ds.establishedYear < 1900) {
    throw new Error(`Invalid establishedYear for ${c.id}`);
  }
  assertBilingual(ds.missionName, `${c.id}.diplomaticStatus.missionName`);
  assertBilingual(ds.address, `${c.id}.diplomaticStatus.address`);
  if (!ds.phone || !ds.website) throw new Error(`Missing phone/website for ${c.id}`);
  if (!Array.isArray(ds.services) || ds.services.length < 2) throw new Error(`Invalid services for ${c.id}`);
  ds.services.forEach((s, i) => assertBilingual(s, `${c.id}.services[${i}]`));

  assertBilingual(c.tagline, `${c.id}.tagline`);
  assertBilingual(c.summary, `${c.id}.summary`);
  if (!Array.isArray(c.tags) || c.tags.length < 2) throw new Error(`Invalid tags for ${c.id}`);
  c.tags.forEach((t, i) => assertBilingual(t, `${c.id}.tags[${i}]`));

  if (!Array.isArray(c.gallery) || c.gallery.length < 3) throw new Error(`Need >=3 gallery photos for ${c.id}`);
  c.gallery.forEach((g, i) => {
    if (!g.url || !g.url.startsWith('https://images.unsplash.com/photo-')) {
      throw new Error(`Invalid Unsplash gallery URL at ${c.id}.gallery[${i}]: ${g.url}`);
    }
    assertBilingual(g.caption, `${c.id}.gallery[${i}].caption`);
    assertBilingual(g.location, `${c.id}.gallery[${i}].location`);
  });

  const p = c.pillars;
  if (!p) throw new Error(`Missing pillars for ${c.id}`);
  ['location', 'area', 'climate', 'capital'].forEach((k) => assertBilingual(p.geography?.[k], `${c.id}.geography.${k}`));
  ['population', 'ethnicGroups', 'officialLanguages'].forEach((k) =>
    assertBilingual(p.demographics?.[k], `${c.id}.demographics.${k}`)
  );
  ['gdp', 'mainIndustries', 'currency', 'taiwanTradeHighlight'].forEach((k) =>
    assertBilingual(p.economy?.[k], `${c.id}.economy.${k}`)
  );
  ['festivals', 'cuisine', 'worldHeritage', 'funFact'].forEach((k) =>
    assertBilingual(p.culture?.[k], `${c.id}.culture.${k}`)
  );

  const e = c.envoy;
  if (!e) throw new Error(`Missing envoy for ${c.id}`);
  assertBilingual(e.title, `${c.id}.envoy.title`);
  assertBilingual(e.name, `${c.id}.envoy.name`);
  if (!e.initials) throw new Error(`Missing envoy initials for ${c.id}`);
  if (typeof e.arrivalYear !== 'number') throw new Error(`Invalid arrivalYear for ${c.id}`);
  assertBilingual(e.arrivalDetail, `${c.id}.envoy.arrivalDetail`);
  assertBilingual(e.education, `${c.id}.envoy.education`);
  if (!Array.isArray(e.careerTimeline) || e.careerTimeline.length < 3) {
    throw new Error(`Need >=3 careerTimeline entries for ${c.id}`);
  }
  e.careerTimeline.forEach((item, i) => {
    if (!item.period) throw new Error(`Missing period at ${c.id}.careerTimeline[${i}]`);
    assertBilingual(item.role, `${c.id}.careerTimeline[${i}].role`);
  });
}

async function checkUrl(url) {
  try {
    const { stdout } = await execFileAsync('curl.exe', [
      '-s',
      '-L',
      '-A',
      'Mozilla/5.0',
      '-o',
      'NUL',
      '-w',
      '%{http_code}',
      '--max-time',
      '12',
      url,
    ]);
    return stdout.trim();
  } catch {
    return 'ERR';
  }
}

async function main() {
  const allCountries = [];
  for (const file of BATCH_FILES) {
    const p = path.join(BATCHES_DIR, file);
    if (!fs.existsSync(p)) {
      throw new Error(`Missing batch file: ${p}`);
    }
    const items = JSON.parse(fs.readFileSync(p, 'utf8'));
    allCountries.push(...items);
  }

  const seenIds = new Set();
  for (const c of allCountries) {
    validateCountry(c, seenIds);
  }

  const regionOrder = ['asia-pacific', 'europe', 'americas', 'africa', 'west-asia'];
  allCountries.sort((a, b) => {
    if (a.diplomaticStatus.type !== b.diplomaticStatus.type) {
      return a.diplomaticStatus.type === 'ally' ? -1 : 1;
    }
    if (a.diplomaticStatus.type === 'ally') {
      return a.diplomaticStatus.establishedYear - b.diplomaticStatus.establishedYear;
    }
    const ra = regionOrder.indexOf(a.region.id);
    const rb = regionOrder.indexOf(b.region.id);
    if (ra !== rb) return ra - rb;
    return a.name.en.localeCompare(b.name.en);
  });

  const alliesCount = allCountries.filter((c) => c.diplomaticStatus.type === 'ally').length;
  const officesCount = allCountries.filter((c) => c.diplomaticStatus.type === 'office').length;

  const urlChecks = [];
  for (const c of allCountries) {
    c.gallery.forEach((g, idx) => {
      urlChecks.push({ id: c.id, label: `gallery[${idx}]`, url: g.url });
    });
    if (c.envoy.photoUrl) {
      urlChecks.push({ id: c.id, label: 'envoy.photoUrl', url: c.envoy.photoUrl });
    }
  }

  console.log(`Validating ${allCountries.length} countries (${alliesCount} allies, ${officesCount} offices) and ${urlChecks.length} URLs...`);

  const failures = [];
  const CONCURRENCY = 15;
  for (let i = 0; i < urlChecks.length; i += CONCURRENCY) {
    const chunk = urlChecks.slice(i, i + CONCURRENCY);
    const results = await Promise.all(
      chunk.map(async (item) => ({
        ...item,
        status: await checkUrl(item.url),
      }))
    );
    for (const r of results) {
      if (r.status !== '200') {
        failures.push(r);
      }
    }
  }

  if (failures.length > 0) {
    console.error('URL verification failures:');
    failures.forEach((f) => console.error(`  ${f.id} ${f.label} -> HTTP ${f.status} : ${f.url}`));
    process.exit(1);
  }

  const output = {
    schemaVersion: '2.0.0',
    lastUpdated: '2026-12',
    siteStats: {
      totalAllies: alliesCount,
      totalOffices: officesCount,
    },
    regions: REGIONS,
    countries: allCountries,
  };

  fs.writeFileSync(OUT_FILE, JSON.stringify(output, null, 2), 'utf8');
  console.log(`SUCCESS: Wrote ${allCountries.length} countries & verified ${urlChecks.length}/${urlChecks.length} URLs (HTTP 200).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
