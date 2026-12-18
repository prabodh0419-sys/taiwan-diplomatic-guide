import countriesData from './countriesData.json';
import countryEnrichments from './countryEnrichments.json';
import { GEO_COORDINATES } from './geoCoordinates';

export const SCHEMA_VERSION = countriesData.schemaVersion;
export const LAST_UPDATED = countriesData.lastUpdated;
export const REGIONS = countriesData.regions;

// Non-destructive enrichment merge: preserves countriesData.json intact while
// optionally upgrading gallery (5 diverse photos), envoy portrait, culture evidence,
// geo coordinates, and 2026 Taiwan exchange news with full backward compatibility.
export const COUNTRIES = countriesData.countries.map((country) => {
  const enrichment = countryEnrichments?.[country.id] || {};
  const geoMap = GEO_COORDINATES[country.id] || null;

  const diverseGallery =
    Array.isArray(enrichment.diverseGallery) && enrichment.diverseGallery.length > 0
      ? enrichment.diverseGallery
      : country.gallery;

  const envoyOverride = enrichment.envoyPhotoOverride;
  const mergedEnvoy =
    envoyOverride && envoyOverride.url
      ? {
          ...country.envoy,
          photoUrl: envoyOverride.url,
          ...(envoyOverride.name ? { name: envoyOverride.name } : {}),
          ...(envoyOverride.appointedYear
            ? { appointedYear: envoyOverride.appointedYear }
            : {}),
        }
      : country.envoy;

  return {
    ...country,
    gallery: diverseGallery,
    envoy: mergedEnvoy,
    geoMap,
    cultureEvidence: enrichment.cultureEvidence || null,
    news: (() => {
      const rawNews =
        Array.isArray(country.news) && country.news.length > 0
          ? country.news
          : Array.isArray(enrichment.recentNews2026)
          ? enrichment.recentNews2026.map((item) => ({
              ...item,
              category: item.category || 'bilateral',
            }))
          : [];
      const bilateral = rawNews
        .filter((n) => n.category !== 'local')
        .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
      const local = rawNews
        .filter((n) => n.category === 'local')
        .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
      return [...bilateral, ...local];
    })(),
    recentNews2026: Array.isArray(enrichment.recentNews2026)
      ? enrichment.recentNews2026
      : [],
  };
});

export const REGION_STYLES = {
  'asia-pacific': {
    bg: 'bg-[#00C896]',
    dot: 'bg-[#00C896]',
    text: 'text-[#121212]',
  },
  americas: {
    bg: 'bg-[#FF9F1C]',
    dot: 'bg-[#FF9F1C]',
    text: 'text-[#121212]',
  },
  europe: {
    bg: 'bg-[#A78BFA]',
    dot: 'bg-[#A78BFA]',
    text: 'text-[#121212]',
  },
  africa: {
    bg: 'bg-[#FB7185]',
    dot: 'bg-[#FB7185]',
    text: 'text-[#121212]',
  },
  'west-asia': {
    bg: 'bg-[#38BDF8]',
    dot: 'bg-[#38BDF8]',
    text: 'text-[#121212]',
  },
};

export function getYearsOfTies(establishedYear) {
  const currentYear = new Date().getFullYear();
  return Math.max(1, currentYear - establishedYear);
}

export const SITE_STATS = {
  totalAllies: countriesData.siteStats.totalAllies,
  totalOffices: countriesData.siteStats.totalOffices,
  featuredAllCount: COUNTRIES.length,
  featuredAllyCount: COUNTRIES.filter((c) => c.diplomaticStatus.type === 'ally').length,
  featuredOfficeCount: COUNTRIES.filter((c) => c.diplomaticStatus.type === 'office').length,
};
