import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Globe,
  Handshake,
  Newspaper,
  Pause,
  Play,
} from 'lucide-react';

const AUTOPLAY_INTERVAL_MS = 5000;

export default function RecentNewsSection({ country }) {
  const newsList = useMemo(() => {
    const raw =
      Array.isArray(country?.news) && country.news.length > 0
        ? country.news
        : (country?.recentNews2026 || []).map((item) => ({
            ...item,
            category: item.category || 'bilateral',
          }));

    const bilateral = raw
      .filter((item) => item.category !== 'local')
      .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
    const local = raw
      .filter((item) => item.category === 'local')
      .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));

    return [...bilateral, ...local];
  }, [country?.id, country?.news, country?.recentNews2026]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [resetTick, setResetTick] = useState(0);
  const touchStartRef = useRef(null);

  useEffect(() => {
    setActiveIndex(0);
    setIsPaused(false);
    setResetTick(0);
  }, [country?.id]);

  useEffect(() => {
    if (newsList.length <= 1 || isPaused) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % newsList.length);
    }, AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [newsList.length, isPaused, resetTick]);

  if (newsList.length === 0) return null;

  const currentItem = newsList[activeIndex] || newsList[0];
  const isBilateral = currentItem.category !== 'local';
  const isAlly = country?.diplomaticStatus?.type === 'ally';

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + newsList.length) % newsList.length);
    setResetTick((prev) => prev + 1);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % newsList.length);
    setResetTick((prev) => prev + 1);
  };

  const handleSelectIndex = (idx) => {
    setActiveIndex(idx);
    setResetTick((prev) => prev + 1);
  };

  const handleTouchStart = (e) => {
    if (newsList.length <= 1 || e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e) => {
    if (!touchStartRef.current || newsList.length <= 1 || e.changedTouches.length === 0) {
      touchStartRef.current = null;
      return;
    }
    const deltaX = e.changedTouches[0].clientX - touchStartRef.current.x;
    const deltaY = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(deltaX) >= 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  return (
    <section
      className="rounded-2xl bg-white editorial-shadow-md overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      {/* Editorial Newsroom Header */}
      <div className="px-5 py-3.5 bg-[#FFD23F] text-[#121212] border-b-2 border-[#121212] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Newspaper className="w-4 h-4 shrink-0" />
          <h3 className="text-sm sm:text-base font-black tracking-wide">
            雙邊交流與當地一週焦點新聞 · News Carousel
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white text-[#121212] border border-[#121212] font-mono text-[10px] font-black">
            {isPaused ? (
              <>
                <Pause className="w-3 h-3 text-[#FF4D2D]" />
                <span>已暫停 · Paused</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3 text-[#00A87E]" />
                <span>5s 自動輪播 · Auto</span>
              </>
            )}
          </span>
          <span
            className={`px-2.5 py-0.5 rounded font-mono text-[10px] font-black border border-[#121212] ${
              isAlly ? 'bg-[#FF4D2D] text-white' : 'bg-[#1D4ED8] text-white'
            }`}
          >
            {String(activeIndex + 1).padStart(2, '0')} / {String(newsList.length).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Auto-Play Carousel Stage */}
      <div
        className="p-3.5 sm:p-5 bg-[#FAF7F0] space-y-2.5 sm:space-y-3"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="relative flex items-stretch gap-2 sm:gap-2.5 touch-pan-y">
          {newsList.length > 1 && (
            <button
              type="button"
              onClick={handlePrev}
              aria-label="上一則新聞 Previous news"
              className="w-11 min-h-11 shrink-0 rounded-xl bg-white text-[#121212] border-2 border-[#121212] shadow-[2px_2px_0px_#121212] hover:bg-[#FFD23F] flex items-center justify-center cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          <a
            key={`${currentItem.url}-${activeIndex}`}
            href={currentItem.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-w-0 group block p-4 sm:p-5 rounded-xl bg-white border-2 border-[#121212] shadow-[4px_4px_0px_#121212] hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#121212] transition-all animate-fade-in"
          >
            {/* Top Category + Date + Source Row */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex flex-wrap items-center gap-2">
                {isBilateral ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#FF4D2D] text-white border border-[#121212] text-[11px] font-black shadow-[1px_1px_0px_#121212]">
                    <Handshake className="w-3 h-3" />
                    <span>2026 臺雙邊動態 · Bilateral</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#1D4ED8] text-white border border-[#121212] text-[11px] font-black shadow-[1px_1px_0px_#121212]">
                    <Globe className="w-3 h-3" />
                    <span>當地一週要聞 · Local News</span>
                  </span>
                )}

                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#121212] text-white font-mono text-[11px] font-bold">
                  <Calendar className="w-3 h-3 text-[#FFD23F]" />
                  {currentItem.date}
                </span>

                <span className="px-2 py-0.5 rounded bg-[#E0F2FE] text-[#1D4ED8] border border-[#121212] text-[11px] font-black">
                  {currentItem.source}
                </span>
              </div>

              <span className="inline-flex items-center gap-1 text-xs font-black text-[#FF4D2D] group-hover:underline">
                <span>閱讀全文 · Read Article</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </span>
            </div>

            {/* Bilingual Headline */}
            <h4 className="text-base sm:text-lg font-black text-[#121212] leading-snug group-hover:text-[#1D4ED8] transition-colors">
              {currentItem.title?.zh || currentItem.title?.en}
            </h4>
            {currentItem.title?.en && currentItem.title?.zh && (
              <p className="font-display text-xs sm:text-sm font-semibold text-neutral-600 mt-1">
                {currentItem.title.en}
              </p>
            )}

            {/* Summary */}
            {(currentItem.summary?.zh || currentItem.summary?.en) && (
              <div className="mt-3 pt-2.5 border-t border-dashed border-neutral-300 space-y-1">
                {currentItem.summary?.zh && (
                  <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                    {currentItem.summary.zh}
                  </p>
                )}
                {currentItem.summary?.en && (
                  <p className="font-display text-xs text-neutral-500 leading-relaxed">
                    {currentItem.summary.en}
                  </p>
                )}
              </div>
            )}
          </a>

          {newsList.length > 1 && (
            <button
              type="button"
              onClick={handleNext}
              aria-label="下一則新聞 Next news"
              className="w-11 min-h-11 shrink-0 rounded-xl bg-white text-[#121212] border-2 border-[#121212] shadow-[2px_2px_0px_#121212] hover:bg-[#FFD23F] flex items-center justify-center cursor-pointer transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Bottom Pagination Dots (44x44px touch targets around compact pill visuals) */}
        {newsList.length > 1 && (
          <div className="flex flex-wrap items-center justify-center gap-0.5">
            {newsList.map((item, idx) => {
              const active = idx === activeIndex;
              const dotBilateral = item.category !== 'local';
              return (
                <button
                  key={`${item.url}-dot-${idx}`}
                  type="button"
                  onClick={() => handleSelectIndex(idx)}
                  aria-label={`切換至第 ${idx + 1} 則新聞: ${item.title?.zh || item.title?.en}`}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
                >
                  <span
                    className={`block h-2.5 rounded-full border border-[#121212] transition-all ${
                      active
                        ? `w-8 ${dotBilateral ? 'bg-[#FF4D2D]' : 'bg-[#1D4ED8]'}`
                        : 'w-2.5 bg-white hover:bg-[#FFD23F]'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
