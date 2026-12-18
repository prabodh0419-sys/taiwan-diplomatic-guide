import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const COUNTRIES_FILE = path.join(ROOT, 'src', 'data', 'countriesData.json');

function getTaipeiDate() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Taipei',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

function isValidItem(item) {
  return (
    item &&
    /^\d{4}-\d{2}-\d{2}$/.test(String(item.date || '')) &&
    typeof item.source === 'string' &&
    item.source.trim().length > 0 &&
    item.title?.zh &&
    item.title?.en &&
    typeof item.url === 'string' &&
    item.url.startsWith('http') &&
    !item.url.includes('vertexaisearch.cloud.google.com')
  );
}

function normalizeItem(item, category) {
  return {
    category,
    date: String(item.date).trim(),
    source: String(item.source).trim(),
    title: {
      zh: String(item.title.zh).trim(),
      en: String(item.title.en).trim(),
    },
    summary: item.summary?.zh && item.summary?.en
      ? { zh: String(item.summary.zh).trim(), en: String(item.summary.en).trim() }
      : { zh: String(item.title.zh).trim(), en: String(item.title.en).trim() },
    url: String(item.url).trim(),
  };
}

function mergeByCategory(incoming, existing, category, minCount, maxCount) {
  const validIncoming = (incoming || [])
    .filter(isValidItem)
    .map((n) => normalizeItem(n, category))
    .sort((a, b) => b.date.localeCompare(a.date));

  const validExisting = (existing || [])
    .filter(isValidItem)
    .map((n) => normalizeItem(n, category))
    .sort((a, b) => b.date.localeCompare(a.date));

  // Anti-blank safeguard: keep incoming only if enough items or combine cleanly with existing fallback
  const seen = new Set();
  const merged = [];

  for (const item of validIncoming) {
    if (!seen.has(item.url) && merged.length < maxCount) {
      seen.add(item.url);
      merged.push(item);
    }
  }

  // Backfill from existing old news whenever new search yielded insufficient results
  if (merged.length < minCount || (validIncoming.length === 0 && merged.length === 0)) {
    const target = Math.max(minCount, Math.min(maxCount, validExisting.length));
    for (const item of validExisting) {
      if (!seen.has(item.url) && merged.length < target) {
        seen.add(item.url);
        merged.push(item);
      }
    }
  } else if (merged.length < maxCount && validExisting.length > 0 && validIncoming.length < validExisting.length) {
    // Also retain newest prior items up to existing length when helpful without exceeding maxCount
    for (const item of validExisting) {
      if (!seen.has(item.url) && merged.length < maxCount) {
        seen.add(item.url);
        merged.push(item);
      }
    }
  }

  return merged.sort((a, b) => b.date.localeCompare(a.date)).slice(0, maxCount);
}

function main() {
  const args = process.argv.slice(2);
  const inputIdx = args.indexOf('--input');
  const inputPath = inputIdx >= 0 ? args[inputIdx + 1] : null;
  const verifyOnly = args.includes('--verify-only');

  const data = JSON.parse(fs.readFileSync(COUNTRIES_FILE, 'utf8'));
  const patch = inputPath ? JSON.parse(fs.readFileSync(inputPath, 'utf8')) : {};

  let updatedBilateralCount = 0;
  let updatedLocalCount = 0;
  let preservedCount = 0;

  for (const country of data.countries) {
    const existingNews = Array.isArray(country.news) ? country.news : [];
    const oldBilateral = existingNews.filter((n) => n.category === 'bilateral');
    const oldLocal = existingNews.filter((n) => n.category === 'local');

    const incoming = patch[country.id] || {};
    const inBilateral = incoming.bilateral || [];
    const inLocal = incoming.local || [];

    const finalBilateral = mergeByCategory(inBilateral, oldBilateral, 'bilateral', 1, 2);
    const finalLocal = mergeByCategory(inLocal, oldLocal, 'local', 2, 3);
    const combined = [...finalBilateral, ...finalLocal];

    if (finalBilateral.length < 1 || finalLocal.length < 2 || combined.length < 3 || combined.length > 5) {
      throw new Error(
        `Anti-blank guard failed for ${country.id}: bilateral=${finalBilateral.length}, local=${finalLocal.length}`
      );
    }

    const hadNewBilat = inBilateral.some((n) => isValidItem(n) && !oldBilateral.some((o) => o.url === n.url));
    const hadNewLocal = inLocal.some((n) => isValidItem(n) && !oldLocal.some((o) => o.url === n.url));
    if (hadNewBilat) updatedBilateralCount++;
    if (hadNewLocal) updatedLocalCount++;
    if (!hadNewBilat && !hadNewLocal) preservedCount++;

    if (!verifyOnly) {
      country.news = combined;
    }
  }

  if (!verifyOnly) {
    data.lastUpdated = getTaipeiDate();
    fs.writeFileSync(COUNTRIES_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8');
  }

  console.log(
    `Weekly news sync complete (verifyOnly=${verifyOnly}, lastUpdated=${data.lastUpdated}): ` +
      `updatedBilateral=${updatedBilateralCount}, updatedLocal=${updatedLocalCount}, preservedFallback=${preservedCount}/60`
  );
}

main();
