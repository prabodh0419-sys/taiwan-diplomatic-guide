import { useEffect, useRef } from 'react';
import {
  Building2,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Star,
  X,
} from 'lucide-react';
import { REGION_STYLES, getYearsOfTies } from '../data/countries';
import CountryGallery from './CountryGallery';
import CountryPillars from './CountryPillars';
import EnvoyProfileCard from './EnvoyProfileCard';
import RecentNewsSection from './RecentNewsSection';
import FlagIcon from './FlagIcon';

export default function CountryDrawer({
  country,
  countriesList,
  onClose,
  onSelectCountry,
}) {
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [country?.id]);

  useEffect(() => {
    if (!country) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [country, onClose]);

  if (!country) return null;

  const { diplomaticStatus } = country;
  const isAlly = diplomaticStatus.type === 'ally';
  const yearsOfTies = getYearsOfTies(diplomaticStatus.establishedYear);
  const regionStyle = REGION_STYLES[country.region.id] || {
    bg: 'bg-[#FFD23F]',
    text: 'text-[#121212]',
  };

  const currentIndex = countriesList.findIndex((c) => c.id === country.id);
  const hasMultiple = countriesList.length > 1;
  const prevCountry = hasMultiple
    ? countriesList[(currentIndex - 1 + countriesList.length) % countriesList.length]
    : null;
  const nextCountry = hasMultiple
    ? countriesList[(currentIndex + 1) % countriesList.length]
    : null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-country-title"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#121212]/65 backdrop-blur-xs animate-fade-in cursor-pointer"
      />

      {/* Slide-Over Magazine Dossier Panel */}
      <aside className="relative z-10 w-full max-w-4xl h-dvh bg-[#FAF7F0] border-l-2 sm:border-l-4 border-[#121212] flex flex-col animate-slide-in-right shadow-2xl">
        {/* Sticky Top Bar */}
        <div className="px-3.5 sm:px-5 py-3 sm:py-3.5 bg-white border-b-2 border-[#121212] flex items-center justify-between gap-2 sm:gap-3 shrink-0">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <span className="shrink-0 font-mono text-xs font-bold px-2 py-0.5 rounded bg-[#121212] text-white">
              {String(currentIndex + 1).padStart(2, '0')} / {String(countriesList.length).padStart(2, '0')}
            </span>
            <span
              className={`min-w-0 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-[#121212] text-xs font-black ${
                isAlly ? 'bg-[#FF4D2D] text-white' : 'bg-[#1D4ED8] text-white'
              }`}
            >
              {isAlly ? (
                <Star className="w-3 h-3 shrink-0 fill-[#FFD23F] text-[#121212]" />
              ) : (
                <Building2 className="w-3 h-3 shrink-0 text-[#00C896]" />
              )}
              <span className="truncate">
                {diplomaticStatus.label.zh} · {diplomaticStatus.label.en}
              </span>
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="關閉國家檔案視窗 Close country profile"
            className="inline-flex items-center justify-center gap-1.5 min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 px-3 py-1.5 rounded-xl bg-[#FAF7F0] border-2 border-[#121212] text-xs font-black hover:bg-[#FF4D2D] hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <span className="hidden sm:inline">關閉 / Close</span>
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div ref={scrollContainerRef} className="flex-1 overflow-y-auto overscroll-contain">
          {/* 1. Full-Width 3+ Photo Unsplash Gallery */}
          <CountryGallery country={country} regionStyle={regionStyle} />

          {/* Main Editorial Spread */}
          <div className="p-5 sm:p-8 space-y-8">
            {/* 2. Country Identity & Diplomatic Status Module */}
            <section className="space-y-5">
              <div className="flex items-start gap-4">
                <FlagIcon
                  isoCode={country.isoCode}
                  countryId={country.id}
                  size="lg"
                  className="mt-1 shadow-[3px_3px_0px_#121212]"
                />
                <div className="min-w-0">
                  <h2
                    id="drawer-country-title"
                    className="text-3xl sm:text-4xl font-black tracking-tight text-[#121212]"
                  >
                    {country.officialName.zh}
                  </h2>
                  <p className="font-display text-sm sm:text-base font-bold uppercase tracking-wider text-neutral-600 mt-0.5">
                    {country.officialName.en}
                  </p>
                </div>
              </div>

              {/* Diplomatic Status Highlight Banner */}
              {isAlly ? (
                <div className="rounded-2xl bg-[#FFD23F] border-2 border-[#121212] shadow-[5px_5px_0px_#121212] overflow-hidden">
                  <div className="bg-[#FF4D2D] text-white px-5 py-2.5 border-b-2 border-[#121212] flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-black">
                      <Star className="w-4 h-4 fill-[#FFD23F] text-[#121212]" />
                      正式邦交國 · Formal Diplomatic Ally
                    </span>
                    <span className="font-mono text-xs font-bold bg-white text-[#121212] px-2.5 py-0.5 rounded border border-[#121212]">
                      Since {diplomaticStatus.establishedDate}
                    </span>
                  </div>
                  <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-neutral-800 uppercase tracking-wider">
                        駐華大使館 · Embassy in Taiwan
                      </p>
                      <p className="text-base sm:text-lg font-black text-[#121212]">
                        {diplomaticStatus.missionName.zh}
                      </p>
                      <p className="font-display text-xs sm:text-sm font-bold text-neutral-800">
                        {diplomaticStatus.missionName.en}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <div className="px-4 py-2.5 rounded-xl bg-white border-2 border-[#121212] shadow-[3px_3px_0px_#121212] text-center">
                        <span className="block font-mono text-xl sm:text-2xl font-black text-[#FF4D2D]">
                          {diplomaticStatus.establishedYear} 年建交
                        </span>
                        <span className="block font-display text-[11px] font-bold text-neutral-600">
                          Established {diplomaticStatus.establishedYear}
                        </span>
                      </div>
                      <div className="px-4 py-2.5 rounded-xl bg-[#121212] text-white border-2 border-[#121212] shadow-[3px_3px_0px_#FF4D2D] text-center">
                        <span className="flex items-center justify-center gap-1 font-mono text-xl sm:text-2xl font-black text-[#FFD23F]">
                          <Calendar className="w-4 h-4" />
                          {yearsOfTies} 年
                        </span>
                        <span className="block font-display text-[11px] font-bold text-white/80">
                          {yearsOfTies} Years of Ties
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl bg-white border-2 border-[#121212] shadow-[5px_5px_0px_#121212] overflow-hidden">
                  <div className="bg-[#1D4ED8] text-white px-5 py-2.5 border-b-2 border-[#121212] flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-black">
                      <Building2 className="w-4 h-4 text-[#00C896]" />
                      在臺設立外交／代表機構 · Representative Office in Taiwan
                    </span>
                    <span className="font-mono text-xs font-bold bg-[#00C896] text-[#121212] px-2.5 py-0.5 rounded border border-[#121212]">
                      Est. {diplomaticStatus.establishedYear} ({yearsOfTies} yrs)
                    </span>
                  </div>
                  <div className="p-5 space-y-1">
                    <p className="text-xs font-bold text-neutral-500 uppercase tracking-wider">
                      駐臺代表機構全銜 · Official Taipei Mission
                    </p>
                    <p className="text-lg sm:text-xl font-black text-[#121212]">
                      {diplomaticStatus.missionName.zh}
                    </p>
                    <p className="font-display text-sm font-bold text-[#1D4ED8]">
                      {diplomaticStatus.missionName.en}
                    </p>
                  </div>
                </div>
              )}

              {/* Bilingual Summary & Tags */}
              <div className="p-5 rounded-2xl bg-white border-2 border-[#121212] shadow-[3px_3px_0px_#121212] space-y-3">
                <p className="text-sm sm:text-base font-bold text-[#121212] leading-relaxed">
                  {country.summary.zh}
                </p>
                <p className="text-xs sm:text-sm font-medium text-neutral-600 leading-relaxed">
                  {country.summary.en}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {country.tags.map((tag) => (
                    <span
                      key={tag.en}
                      className="px-2.5 py-1 rounded-lg bg-[#FAF7F0] border border-[#121212] text-xs font-bold"
                    >
                      #{tag.zh} <span className="text-neutral-500 font-display">/ {tag.en}</span>
                    </span>
                  ))}
                </div>
              </div>
            </section>

            {/* 3. Four Core Pillars (Geography, Demographics, Economy, Culture) */}
            <CountryPillars pillars={country.pillars} country={country} />

            {/* 4. Current Envoy / Representative / Director Calling Card */}
            <EnvoyProfileCard country={country} />

            {/* 5. 2026 Bilateral Taiwan Exchange Highlights */}
            <RecentNewsSection country={country} />
          </div>
        </div>

        {/* Sticky Bilingual Footer Navigation */}
        {hasMultiple && (
          <div className="px-3.5 sm:px-5 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:py-3.5 bg-white border-t-2 border-[#121212] flex items-center justify-between gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onSelectCountry(prevCountry.id)}
              className="min-w-0 flex-1 sm:flex-initial min-h-[44px] inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-xl bg-[#FAF7F0] border-2 border-[#121212] text-xs sm:text-sm font-bold hover:bg-[#FFD23F] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4 shrink-0" />
              <span className="truncate">
                上一國：{prevCountry.name.zh} ({prevCountry.name.en})
              </span>
            </button>

            <button
              type="button"
              onClick={() => onSelectCountry(nextCountry.id)}
              className="min-w-0 flex-1 sm:flex-initial min-h-[44px] inline-flex items-center justify-end gap-1.5 px-3 sm:px-3.5 py-2 rounded-xl bg-[#121212] text-white border-2 border-[#121212] text-xs sm:text-sm font-bold hover:bg-[#FF4D2D] transition-colors cursor-pointer"
            >
              <span className="truncate">
                下一國：{nextCountry.name.zh} ({nextCountry.name.en})
              </span>
              <ChevronRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
