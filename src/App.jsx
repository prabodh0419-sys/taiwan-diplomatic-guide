import { useEffect, useMemo, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import CountryCard from './components/CountryCard';
import CountryDrawer from './components/CountryDrawer';
import EmptyState from './components/EmptyState';
import FilterBar from './components/FilterBar';
import HeaderNav from './components/HeaderNav';
import HeroSection from './components/HeroSection';
import { COUNTRIES, LAST_UPDATED, REGIONS, SCHEMA_VERSION, SITE_STATS } from './data/countries';

export default function App() {
  const [category, setCategory] = useState('all');
  const [regionId, setRegionId] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [activeCountryId, setActiveCountryId] = useState(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 600);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const counts = useMemo(
    () => ({
      all: COUNTRIES.length,
      ally: COUNTRIES.filter((c) => c.diplomaticStatus.type === 'ally').length,
      office: COUNTRIES.filter((c) => c.diplomaticStatus.type === 'office').length,
    }),
    []
  );

  const regionCounts = useMemo(() => {
    const base = category === 'all'
      ? COUNTRIES
      : COUNTRIES.filter((c) => c.diplomaticStatus.type === category);
    const map = { all: base.length };
    for (const r of REGIONS) {
      if (r.id !== 'all') {
        map[r.id] = base.filter((c) => c.region.id === r.id).length;
      }
    }
    return map;
  }, [category]);

  const filteredCountries = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matched = COUNTRIES.filter((country) => {
      if (category !== 'all' && country.diplomaticStatus.type !== category) return false;
      if (regionId !== 'all' && country.region.id !== regionId) return false;
      if (!query) return true;

      const haystack = [
        country.name.zh,
        country.name.en,
        country.officialName.zh,
        country.officialName.en,
        country.region.zh,
        country.region.en,
        country.pillars.geography.capital.zh,
        country.pillars.geography.capital.en,
        country.diplomaticStatus.missionName.zh,
        country.diplomaticStatus.missionName.en,
        country.envoy.name.zh,
        country.envoy.name.en,
        ...country.tags.flatMap((t) => [t.zh, t.en]),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(query);
    });

    if (sortBy === 'year-asc') {
      return [...matched].sort(
        (a, b) => a.diplomaticStatus.establishedYear - b.diplomaticStatus.establishedYear
      );
    }
    if (sortBy === 'name-en') {
      return [...matched].sort((a, b) => a.name.en.localeCompare(b.name.en));
    }
    return matched;
  }, [category, regionId, searchQuery, sortBy]);

  const activeCountry = useMemo(
    () => COUNTRIES.find((c) => c.id === activeCountryId) || null,
    [activeCountryId]
  );

  const drawerList = filteredCountries.length > 0 ? filteredCountries : COUNTRIES;

  const handleReset = () => {
    setCategory('all');
    setRegionId('all');
    setSearchQuery('');
    setSortBy('default');
  };

  return (
    <div className="min-h-screen bg-editorial-paper flex flex-col overflow-x-clip">
      <HeaderNav />

      <main className="flex-1">
        <HeroSection
          onSelectCategory={(nextCategory) => {
            setCategory(nextCategory);
            setRegionId('all');
          }}
        />

        <FilterBar
          category={category}
          onCategoryChange={setCategory}
          regionId={regionId}
          onRegionChange={setRegionId}
          regionCounts={regionCounts}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortBy={sortBy}
          onSortChange={setSortBy}
          counts={counts}
          filteredCount={filteredCountries.length}
          totalCount={COUNTRIES.length}
          onReset={handleReset}
        />

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          {filteredCountries.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {filteredCountries.map((country, index) => (
                <CountryCard
                  key={country.id}
                  country={country}
                  index={index}
                  onSelect={(id) => setActiveCountryId(id)}
                />
              ))}
            </div>
          ) : (
            <EmptyState onReset={handleReset} />
          )}
        </section>
      </main>

      <footer className="border-t-2 border-[#121212] bg-white pt-6 pb-[calc(5rem+env(safe-area-inset-bottom))]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-bold text-neutral-600">
          <p>
            中華民國（臺灣）邦交國及駐臺外交單位圖鑑 ·{' '}
            <span className="text-[#121212]">
              R.O.C. (Taiwan) Diplomatic Atlas (Schema v{SCHEMA_VERSION})
            </span>
          </p>
          <div className="flex flex-col items-center sm:items-end gap-1 text-center sm:text-right">
            <p className="font-mono">
              ALL {SITE_STATS.totalAllies} DIPLOMATIC ALLIES + {SITE_STATS.totalOffices} FOREIGN MISSIONS IN TAIWAN ({SITE_STATS.featuredAllCount} TOTAL)
            </p>
            <p className="font-mono text-[11px] font-bold text-neutral-500">
              最後更新日期：{LAST_UPDATED} · Last Updated: {LAST_UPDATED}
            </p>
          </div>
        </div>
      </footer>

      {showBackToTop && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          aria-label="回到頂部 Back to top"
          className="fixed bottom-[calc(1.5rem+env(safe-area-inset-bottom))] right-4 sm:right-6 z-30 min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FFD23F] text-[#121212] border-2 border-[#121212] shadow-[4px_4px_0px_#121212] text-xs font-black hover:bg-[#FF4D2D] hover:text-white transition-colors cursor-pointer animate-fade-in"
        >
          <ArrowUp className="w-4 h-4" />
          <span>回到頂部 / Top</span>
        </button>
      )}

      <CountryDrawer
        country={activeCountry}
        countriesList={drawerList}
        onClose={() => setActiveCountryId(null)}
        onSelectCountry={(id) => setActiveCountryId(id)}
      />
    </div>
  );
}
