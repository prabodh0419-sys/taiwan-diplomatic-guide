import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

const ROOT = process.cwd();
const COUNTRIES_FILE = path.join(ROOT, 'src', 'data', 'countriesData.json');
const BATCH_DIR = path.join(ROOT, 'src', 'data', 'enrichment-batches');
const OUTPUT_FILE = path.join(ROOT, 'src', 'data', 'countryEnrichments.json');

async function checkHttpOnce(url) {
  const isWiki = url.includes('wikimedia.org');
  const ua = isWiki
    ? 'TaiwanDiplomaticAtlasBot/1.0 (https://localhost; dev@example.org)'
    : 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
  try {
    const { stdout } = await execFileAsync(
      'curl.exe',
      ['-s', '-L', '--max-time', '18', '-A', ua, '-o', 'NUL', '-w', '%{http_code}', url],
      { windowsHide: true }
    );
    return { url, code: stdout.trim() };
  } catch {
    return { url, code: 'ERR' };
  }
}

async function checkHttp(url) {
  const first = await checkHttpOnce(url);
  if (first.code !== 'ERR' && first.code !== '000') return first;
  await new Promise((r) => setTimeout(r, 600));
  return checkHttpOnce(url);
}

async function runPool(items, concurrency, fn) {
  const results = [];
  let idx = 0;
  async function worker() {
    while (idx < items.length) {
      const current = items[idx++];
      results.push(await fn(current));
    }
  }
  await Promise.all(
    Array.from({ length: Math.min(concurrency, items.length) }, worker)
  );
  return results;
}

function isSortedDesc(items) {
  for (let i = 1; i < items.length; i++) {
    if (String(items[i - 1].date) < String(items[i].date)) return false;
  }
  return true;
}

async function main() {
  const baseData = JSON.parse(fs.readFileSync(COUNTRIES_FILE, 'utf8'));
  const expectedIds = baseData.countries.map((c) => c.id);

  // 1. Merge all batch JSON files cleanly
  if (!fs.existsSync(BATCH_DIR)) {
    console.error(`Batch directory missing: ${BATCH_DIR}`);
    process.exit(1);
  }

  const batchFiles = fs
    .readdirSync(BATCH_DIR)
    .filter((f) => f.endsWith('.json'))
    .sort();

  const merged = {};
  for (const file of batchFiles) {
    const content = JSON.parse(
      fs.readFileSync(path.join(BATCH_DIR, file), 'utf8')
    );
    Object.assign(merged, content);
  }

  const ordered = {};
  for (const id of expectedIds) {
    if (merged[id]) ordered[id] = merged[id];
  }
  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(ordered, null, 2) + '\n', 'utf8');

  // 2. Structural & completeness checks across countriesData.json + countryEnrichments.json
  const schemaErrors = [];
  const imageTargets = [];
  const newsTargets = [];

  if (baseData.lastUpdated !== '2026-12-14') {
    schemaErrors.push(`Top-level lastUpdated expected "2026-12-14", got "${baseData.lastUpdated}"`);
  }

  for (const country of baseData.countries) {
    const id = country.id;
    const entry = ordered[id];
    if (!entry) {
      schemaErrors.push(`Missing enrichment entry for: ${id}`);
      continue;
    }

    // Check economy.gdpPerCapita
    const gdpPerCap = country.pillars?.economy?.gdpPerCapita;
    if (!gdpPerCap?.zh || !gdpPerCap?.en) {
      schemaErrors.push(`${id}: missing pillars.economy.gdpPerCapita (.zh / .en)`);
    }

    // Check solo envoy photo (if non-empty)
    const activeEnvoyUrl = entry.envoyPhotoOverride?.url || country.envoy?.photoUrl || '';
    if (activeEnvoyUrl) {
      imageTargets.push({ id, field: 'envoy.photoUrl', url: activeEnvoyUrl });
    }

    // Check structured news (3-5 items: 1-2 bilateral + 2-3 local)
    const news = country.news || [];
    if (news.length < 3 || news.length > 5) {
      schemaErrors.push(`${id}: expected 3..5 news items, got ${news.length}`);
    }
    const bilateral = news.filter((n) => n.category === 'bilateral');
    const local = news.filter((n) => n.category === 'local');
    if (bilateral.length < 1 || bilateral.length > 2) {
      schemaErrors.push(`${id}: expected 1..2 bilateral news items, got ${bilateral.length}`);
    }
    if (local.length < 2 || local.length > 3) {
      schemaErrors.push(`${id}: expected 2..3 local news items, got ${local.length}`);
    }
    if (!isSortedDesc(bilateral)) {
      schemaErrors.push(`${id}: bilateral news not sorted newest-first`);
    }
    if (!isSortedDesc(local)) {
      schemaErrors.push(`${id}: local news not sorted newest-first`);
    }
    news.forEach((n, idx) => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(String(n?.date || ''))) {
        schemaErrors.push(`${id}: news[${idx}] invalid date format (${n?.date})`);
      }
      if (!n?.title?.zh || !n?.title?.en || !n?.source) {
        schemaErrors.push(`${id}: news[${idx}] missing title or source`);
      }
      if (!n?.url || !n.url.startsWith('http') || n.url.includes('vertexaisearch.cloud.google.com')) {
        schemaErrors.push(`${id}: news[${idx}] invalid or proxy url (${n?.url})`);
      } else {
        newsTargets.push({ id, field: `news[${idx}](${n.category})`, url: n.url });
      }
    });

    // Check diverseGallery (5) & cultureEvidence (3)
    const gal = entry.diverseGallery || [];
    if (gal.length !== 5) {
      schemaErrors.push(`${id}: expected 5 diverseGallery items, got ${gal.length}`);
    }
    const galUrls = new Set();
    gal.forEach((item, idx) => {
      if (!item?.url) {
        schemaErrors.push(`${id}: diverseGallery[${idx}] missing url`);
      } else {
        if (galUrls.has(item.url)) {
          schemaErrors.push(`${id}: duplicate url inside diverseGallery: ${item.url}`);
        }
        galUrls.add(item.url);
        imageTargets.push({ id, field: `diverseGallery[${idx}]`, url: item.url });
      }
    });

    const ce = entry.cultureEvidence || {};
    const ceUrls = new Set();
    for (const key of ['festivals', 'cuisine', 'worldHeritage']) {
      if (!ce[key]?.url) {
        schemaErrors.push(`${id}: cultureEvidence.${key} missing url`);
      } else {
        if (ceUrls.has(ce[key].url)) {
          schemaErrors.push(`${id}: duplicate url inside cultureEvidence: ${ce[key].url}`);
        }
        ceUrls.add(ce[key].url);
        imageTargets.push({ id, field: `cultureEvidence.${key}`, url: ce[key].url });
      }
    }
  }

  console.log(`Merged ${Object.keys(ordered).length}/${expectedIds.length} countries.`);
  if (schemaErrors.length > 0) {
    console.log(`\nSchema / Completeness Issues (${schemaErrors.length}):`);
    schemaErrors.forEach((e) => console.log(`  - ${e}`));
  } else {
    console.log('Schema & completeness checks passed 100%!');
  }

  // 3. Verify image URLs (local public/ case-sensitive check + HTTP 200 remote check)
  const localTargets = imageTargets.filter((t) => t.url.startsWith('/'));
  const remoteTargets = imageTargets.filter((t) => !t.url.startsWith('/'));

  const badLocal = [];
  for (const lt of localTargets) {
    const cleanRel = lt.url.replace(/^\/+/, '');
    const absPath = path.join(ROOT, 'public', cleanRel);
    const dir = path.dirname(absPath);
    const fname = path.basename(absPath);
    const exactMatch = fs.existsSync(dir) && fs.readdirSync(dir).includes(fname);
    if (!exactMatch) badLocal.push(lt);
  }
  console.log(`\nLocal images verified (case-sensitive): ${localTargets.length - badLocal.length}/${localTargets.length}`);
  if (badLocal.length > 0) {
    console.log('Failed Local Image Paths:');
    badLocal.forEach((b) => console.log(`  [MISSING/CASE] ${b.id} ${b.field} -> ${b.url}`));
  }

  const uniqueImgUrls = [...new Set(remoteTargets.map((t) => t.url))];
  const wikiUrls = uniqueImgUrls.filter((u) => u.includes('wikimedia.org'));
  const otherImgUrls = uniqueImgUrls.filter((u) => !u.includes('wikimedia.org'));
  console.log(`\nVerifying ${uniqueImgUrls.length} unique remote image URLs (${wikiUrls.length} Wikimedia)...`);
  const imgResults = await runPool(otherImgUrls, 20, checkHttp);
  for (const wUrl of wikiUrls) {
    imgResults.push(await checkHttp(wUrl));
    await new Promise((r) => setTimeout(r, 1200));
  }
  const imgCodeMap = new Map(imgResults.map((r) => [r.url, r.code]));
  const badImages = [
    ...badLocal,
    ...remoteTargets.filter((t) => imgCodeMap.get(t.url) !== '200'),
  ];
  console.log(`Images verified (local + HTTP 200): ${imageTargets.length - badImages.length}/${imageTargets.length}`);
  if (badImages.length > 0) {
    console.log('Failed Image URLs:');
    badImages.forEach((b) => console.log(`  [${b.url.startsWith('/') ? 'LOCAL_ERR' : imgCodeMap.get(b.url)}] ${b.id} ${b.field} -> ${b.url}`));
  }

  // 4. Verify all News URLs (run mofa.gov.tw sequentially to avoid CDN burst throttling)
  const uniqueNewsUrls = [...new Set(newsTargets.map((t) => t.url))];
  const mofaNewsUrls = uniqueNewsUrls.filter((u) => u.includes('mofa.gov.tw'));
  const otherNewsUrls = uniqueNewsUrls.filter((u) => !u.includes('mofa.gov.tw'));
  console.log(`\nVerifying ${uniqueNewsUrls.length} unique news URLs (${mofaNewsUrls.length} MOFA)...`);
  const newsResults = await runPool(otherNewsUrls, 10, checkHttp);
  for (const mUrl of mofaNewsUrls) {
    newsResults.push(await checkHttp(mUrl));
    await new Promise((r) => setTimeout(r, 300));
  }
  const newsCodeMap = new Map(newsResults.map((r) => [r.url, r.code]));
  const deadNews = newsTargets.filter((t) => {
    const c = newsCodeMap.get(t.url);
    return c === '404' || c === '410' || c === '000' || c === 'ERR';
  });
  console.log(`News URLs reachable / non-404: ${newsTargets.length - deadNews.length}/${newsTargets.length}`);
  if (deadNews.length > 0) {
    console.log('Dead / Unreachable News URLs:');
    deadNews.forEach((b) => console.log(`  [${newsCodeMap.get(b.url)}] ${b.id} ${b.field} -> ${b.url}`));
  }

  if (schemaErrors.length > 0 || badImages.length > 0 || deadNews.length > 0) {
    process.exit(1);
  }
}

main();
