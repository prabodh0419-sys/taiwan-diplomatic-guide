import { useEffect, useState } from 'react';
import { Award, MapPin, PartyPopper, Utensils, X, ZoomIn } from 'lucide-react';
import FlagIcon from './FlagIcon';
import ImageLightbox from './ImageLightbox';

const EVIDENCE_TABS = [
  {
    key: 'festivals',
    labelZh: '代表節慶',
    labelEn: 'Festivals & Traditions',
    icon: PartyPopper,
    badgeBg: 'bg-[#FF4D2D] text-white',
  },
  {
    key: 'cuisine',
    labelZh: '飲食代表',
    labelEn: 'Signature Cuisine',
    icon: Utensils,
    badgeBg: 'bg-[#FFD23F] text-[#121212]',
  },
  {
    key: 'worldHeritage',
    labelZh: '世界遺產與地標',
    labelEn: 'World Heritage & Landmarks',
    icon: Award,
    badgeBg: 'bg-[#A78BFA] text-[#121212]',
  },
];

export default function CulturePhotoLightbox({
  country,
  activeCategory,
  onSelectCategory,
  isOpen,
  onClose,
}) {
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  useEffect(() => {
    setIsZoomOpen(false);
  }, [isOpen, activeCategory, country?.id]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e) => {
      if (e.key === 'Escape' && !isZoomOpen) {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey, true);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey, true);
    };
  }, [isOpen, isZoomOpen, onClose]);

  if (!isOpen || !country) return null;

  const currentTab =
    EVIDENCE_TABS.find((t) => t.key === activeCategory) || EVIDENCE_TABS[0];
  const evidence = country.cultureEvidence?.[currentTab.key] || country.gallery?.[0];
  const pillarCulture = country.pillars?.culture?.[currentTab.key];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:p-6 bg-black/75 backdrop-blur-xs animate-fade-in overscroll-contain"
      role="dialog"
      aria-modal="true"
      aria-label={`${country.name.zh} 文化實景佐證 · Culture Photo Evidence`}
    >
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full max-w-3xl bg-[#FAF7F0] rounded-2xl border-2 border-[#121212] shadow-[8px_8px_0px_#121212] overflow-hidden flex flex-col max-h-[92dvh]">
        {/* Header */}
        <div className="px-5 py-3.5 bg-[#A78BFA] text-[#121212] border-b-2 border-[#121212] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <FlagIcon isoCode={country.isoCode} countryId={country.id} size="md" />
            <div className="min-w-0">
              <h3 className="text-base sm:text-lg font-black truncate">
                {country.name.zh} · {country.name.en} — 文化實景圖鑑
              </h3>
              <p className="font-display text-xs font-bold text-[#121212]/80 truncate">
                Cultural Heritage Photo Evidence
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="關閉文化照片視窗 Close Lightbox"
            className="w-9 h-9 rounded-full bg-white text-[#121212] border-2 border-[#121212] shadow-[2px_2px_0px_#121212] hover:bg-[#FFD23F] flex items-center justify-center cursor-pointer transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 3-Category Switcher */}
        <div className="px-4 py-3 bg-white border-b-2 border-[#121212] grid grid-cols-3 gap-2">
          {EVIDENCE_TABS.map((tab) => {
            const Icon = tab.icon;
            const isSelected = tab.key === currentTab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => onSelectCategory(tab.key)}
                className={`flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl border-2 border-[#121212] text-xs font-black cursor-pointer transition-all ${
                  isSelected
                    ? `${tab.badgeBg} shadow-[2px_2px_0px_#121212]`
                    : 'bg-[#FAF7F0] text-neutral-700 hover:bg-neutral-100'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{tab.labelZh}</span>
              </button>
            );
          })}
        </div>

        {/* Body: Uncovered Photo + Dedicated Scrollable Caption & Description Below */}
        <div className="overflow-y-auto overscroll-contain">
          {evidence && (
            <>
              <button
                type="button"
                onClick={() => setIsZoomOpen(true)}
                aria-label={`放大檢視圖片 ${evidence.caption?.zh || currentTab.labelZh}`}
                className="group relative block w-full aspect-[16/10] bg-[#121212] border-b-2 border-[#121212] overflow-hidden cursor-zoom-in focus:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#FFD23F]"
              >
                <img
                  key={evidence.url}
                  src={evidence.url}
                  alt={`${country.name.en} — ${evidence.caption?.en || currentTab.labelEn}`}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300 animate-fade-in"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-2.5 right-2.5 z-10 w-8 h-8 rounded-lg bg-black/60 backdrop-blur-xs text-white border border-white/40 shadow-sm flex items-center justify-center group-hover:bg-[#FFD23F] group-hover:text-[#121212] group-hover:border-[#121212] transition-colors"
                >
                  <ZoomIn className="w-4 h-4" />
                </span>
              </button>

              <div className="p-4 sm:p-5 bg-white border-b-2 border-[#121212] space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md border border-[#121212] text-xs font-black ${currentTab.badgeBg}`}
                  >
                    {currentTab.labelZh} · {currentTab.labelEn}
                  </span>
                  {evidence.location && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#FFD23F] text-[#121212] border border-[#121212] text-[11px] font-black">
                      <MapPin className="w-3 h-3 shrink-0" />
                      <span>
                        {evidence.location.zh} · {evidence.location.en}
                      </span>
                    </span>
                  )}
                  {evidence.credit && (
                    <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-[#121212] text-white sm:ml-auto">
                      Photo via {evidence.credit}
                    </span>
                  )}
                </div>

                {evidence.caption?.zh && (
                  <p className="text-sm sm:text-base font-black text-[#121212] leading-snug">
                    {evidence.caption.zh}
                  </p>
                )}
                {evidence.caption?.en && (
                  <p className="font-display text-xs sm:text-sm font-medium text-neutral-600 leading-relaxed">
                    {evidence.caption.en}
                  </p>
                )}
              </div>
            </>
          )}

          {pillarCulture && (
            <div className="p-4 sm:p-5 space-y-2 bg-[#FAF7F0]">
              <p className="text-xs font-black uppercase tracking-wider text-neutral-500">
                文化檔案摘錄 · CULTURAL DOSSIER NOTE
              </p>
              <p className="text-sm font-bold text-[#121212] leading-relaxed">
                {pillarCulture.zh}
              </p>
              <p className="font-display text-xs font-medium text-neutral-700 leading-relaxed">
                {pillarCulture.en}
              </p>
            </div>
          )}
        </div>
      </div>

      {evidence && (
        <ImageLightbox
          isOpen={isZoomOpen}
          onClose={() => setIsZoomOpen(false)}
          src={evidence.url}
          alt={`${country.name.en} — ${evidence.caption?.en || currentTab.labelEn}`}
          country={country}
          badgeText={`${country.name.zh} · ${country.name.en}`}
          category={{ zh: currentTab.labelZh, en: currentTab.labelEn }}
          location={evidence.location}
          caption={evidence.caption}
          credit={evidence.credit}
          ariaLabel={`${country.name.zh} 文化圖片放大檢視 Culture image lightbox`}
        />
      )}
    </div>
  );
}
