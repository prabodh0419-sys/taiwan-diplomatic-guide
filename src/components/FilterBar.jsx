import { useEffect, useRef, useState } from 'react';
import { ArrowUpDown, Building2, Globe, RotateCcw, Search, Star, X } from 'lucide-react';
import { REGIONS, REGION_STYLES } from '../data/countries';

const SCROLL_HIDE_THRESHOLD = 120;
const SCROLL_DELTA_THRESHOLD = 10;

export default function FilterBar({
  category,
  onCategoryChange,
  regionId,
  onRegionChange,
  regionCounts,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  counts,
  filteredCount,
  totalCount,
  onReset,
}) {
  const hasActiveFilter =
    category !== 'all' || regionId !== 'all' || searchQuery.trim() !== '' || sortBy !== 'default';

  const [isVisible, setIsVisible] = useState(true);
  const [isScrolledPastTop, setIsScrolledPastTop] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isSortFocused, setIsSortFocused] = useState(false);
  const lastScrollYRef = useRef(0);

  const isLockedOpen = isSearchFocused || isSortFocused;

  useEffect(() => {
    lastScrollYRef.current = Math.max(0, window.scrollY || 0);

    const handleScroll = () => {
      const currentScrollY = Math.max(0, window.scrollY || 0);
      setIsScrolledPastTop(currentScrollY > SCROLL_HIDE_THRESHOLD);

      if (currentScrollY <= SCROLL_HIDE_THRESHOLD) {
        setIsVisible(true);
        lastScrollYRef.current = currentScrollY;
        return;
      }

      const delta = currentScrollY - lastScrollYRef.current;
      if (Math.abs(delta) <= SCROLL_DELTA_THRESHOLD) {
        return;
      }

      if (delta > 0) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      lastScrollYRef.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showToolbar = isVisible || isLockedOpen;

  const categories = [
    {
      id: 'all',
      zh: '全部國家',
      en: 'All',
      count: counts.all,
      icon: Globe,
      activeClass: 'bg-[#121212] text-white shadow-[3px_3px_0px_#FFD23F]',
    },
    {
      id: 'ally',
      zh: '正式邦交國',
      en: 'Allies',
      count: counts.ally,
      icon: Star,
      activeClass: 'bg-[#FF4D2D] text-white shadow-[3px_3px_0px_#121212]',
    },
    {
      id: 'office',
      zh: '駐臺代表處／辦事處',
      en: 'Offices',
      count: counts.office,
      icon: Building2,
      activeClass: 'bg-[#1D4ED8] text-white shadow-[3px_3px_0px_#121212]',
    },
  ];

  return (
    <div
      id="directory"
      className={`sticky top-0 z-40 border-y-2 border-[#121212] bg-[#FAF7F0] transition-transform duration-300 ease-in-out ${
        showToolbar ? 'translate-y-0' : '-translate-y-full'
      } ${isScrolledPastTop && showToolbar ? 'shadow-md' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 sm:py-4 space-y-2.5 sm:space-y-3.5">
        {/* Top Row: Category Quick Switcher + Search Input + Sort */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 sm:gap-3.5">
          {/* Category Buttons (horizontally scrollable on narrow phones to keep sticky height compact) */}
          <div className="relative -mx-4 px-4 sm:mx-0 sm:px-0 min-w-0">
            <div
              className="flex flex-nowrap sm:flex-wrap items-center gap-2 sm:gap-2.5 overflow-x-auto no-scrollbar pr-8 sm:pr-0 pb-0.5 sm:pb-0"
              role="tablist"
              aria-label="外交類別篩選 Diplomatic relationship filter"
            >
              {categories.map((item) => {
                const Icon = item.icon;
                const isActive = category === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onCategoryChange(item.id)}
                    className={`shrink-0 whitespace-nowrap inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl border-2 border-[#121212] text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      isActive
                        ? item.activeClass
                        : 'bg-white text-[#121212] hover:bg-[#FFD23F]/40'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>
                      {item.zh}{' '}
                      <span
                        className={`font-display text-xs ${
                          isActive ? 'text-white/80' : 'text-neutral-500'
                        }`}
                      >
                        / {item.en}
                      </span>
                    </span>
                    <span
                      className={`px-1.5 py-0.5 rounded-md font-mono text-xs font-bold border border-[#121212] ${
                        isActive ? 'bg-white text-[#121212]' : 'bg-[#FAF7F0] text-[#121212]'
                      }`}
                    >
                      {item.count}
                    </span>
                  </button>
                );
              })}
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none sm:hidden absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#FAF7F0] to-transparent"
            />
          </div>

          {/* Search & Sort Group */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-2.5 shrink-0">
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                placeholder="搜尋國名、首都、使節... / Search..."
                aria-label="關鍵字搜尋國家或駐臺單位 Search country, capital, or envoy"
                className="w-full pl-10 pr-9 py-2 rounded-xl bg-white border-2 border-[#121212] text-base md:text-sm font-medium placeholder:text-neutral-400 focus:outline-none focus:shadow-[3px_3px_0px_#121212] transition-shadow"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="清除搜尋關鍵字 Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-md hover:bg-neutral-200 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="relative inline-flex items-center">
              <ArrowUpDown className="w-3.5 h-3.5 text-neutral-600 absolute left-3 pointer-events-none" />
              <select
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value)}
                onFocus={() => setIsSortFocused(true)}
                onBlur={() => setIsSortFocused(false)}
                aria-label="排序方式 Sort countries"
                className="w-full sm:w-auto pl-8 pr-3 py-2 rounded-xl bg-white border-2 border-[#121212] text-base md:text-xs font-bold cursor-pointer focus:outline-none focus:shadow-[3px_3px_0px_#121212]"
              >
                <option value="default">排序：邦交國優先 / Default</option>
                <option value="year-asc">年份：由早到晚 / Earliest</option>
                <option value="name-en">國名：A–Z / Name A–Z</option>
              </select>
            </div>
          </div>
        </div>

        {/* Bottom Row: Region Pills with Live Counts + Result Counter */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2 sm:gap-3 pt-0.5 sm:pt-1">
          <div className="relative min-w-0 flex-1 -mx-4 px-4 sm:mx-0 sm:px-0">
            <div
              className="flex flex-nowrap sm:flex-wrap items-center gap-2 overflow-x-auto no-scrollbar pr-8 sm:pr-0 pb-0.5 sm:pb-0"
              aria-label="依洲別篩選 Filter by region"
            >
              <span className="shrink-0 whitespace-nowrap text-xs font-bold text-neutral-500 uppercase tracking-wider mr-1">
                洲別 Region：
              </span>
              {REGIONS.map((item) => {
                const isActive = regionId === item.id;
                const style = REGION_STYLES[item.id];
                const rCount = regionCounts?.[item.id] ?? 0;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onRegionChange(item.id)}
                    className={`shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 px-3 py-1 rounded-full border-2 border-[#121212] text-xs font-bold transition-all cursor-pointer ${
                      isActive
                        ? `${style ? style.bg : 'bg-[#FFD23F]'} text-[#121212] shadow-[2px_2px_0px_#121212]`
                        : 'bg-white text-neutral-700 hover:bg-neutral-100'
                    }`}
                  >
                    {style && (
                      <span
                        className={`w-2 h-2 rounded-full border border-[#121212] ${
                          isActive ? 'bg-white' : style.dot
                        }`}
                      />
                    )}
                    <span>{item.zh}</span>
                    <span className="font-display text-[11px] opacity-75">{item.en}</span>
                    <span className="font-mono text-[10px] px-1.5 py-0.2 rounded-full bg-black/10">
                      {rCount}
                    </span>
                  </button>
                );
              })}
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none sm:hidden absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#FAF7F0] to-transparent"
            />
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <span className="font-mono text-xs font-bold text-neutral-600">
              顯示 <span className="text-[#121212]">{filteredCount}</span> / {totalCount} 國 · Showing{' '}
              {filteredCount} of {totalCount}
            </span>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FFD23F] border-2 border-[#121212] text-xs font-bold hover:bg-[#FF4D2D] hover:text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                重設 / Reset
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
