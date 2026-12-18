import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react';
import FlagIcon from './FlagIcon';

export default function ImageLightbox({
  isOpen,
  onClose,
  src,
  alt,
  title,
  subtitle,
  caption,
  location,
  category,
  credit,
  country,
  badgeText,
  counterText,
  onPrev,
  onNext,
  ariaLabel = '放大檢視圖片 Image lightbox',
}) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      } else if (e.key === 'ArrowLeft' && onPrev) {
        e.stopPropagation();
        onPrev();
      } else if (e.key === 'ArrowRight' && onNext) {
        e.stopPropagation();
        onNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen || !src || typeof document === 'undefined') return null;

  const hasCaptionContent = Boolean(
    title?.zh ||
      title?.en ||
      caption?.zh ||
      caption?.en ||
      subtitle?.zh ||
      subtitle?.en ||
      location?.zh ||
      location?.en ||
      category?.zh ||
      credit
  );

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-50 h-[100dvh] w-full bg-black/90 backdrop-blur-xs flex flex-col pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] px-3 sm:px-6 overscroll-contain animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      onClick={handleBackdropClick}
    >
      {/* Top Bar: Context Pill & Fixed >=44x44px Close Button */}
      <div
        className="w-full max-w-5xl mx-auto flex items-center justify-between gap-3 shrink-0 pb-2.5"
        onClick={handleBackdropClick}
      >
        <div
          className="flex items-center gap-2 min-w-0"
          onClick={handleBackdropClick}
        >
          {country && (
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-xl bg-white/10 border border-white/20 text-white min-w-0">
              <FlagIcon isoCode={country.isoCode} countryId={country.id} size="sm" />
              <span className="text-xs sm:text-sm font-black truncate">
                {badgeText || `${country.name.zh} · ${country.name.en}`}
              </span>
            </div>
          )}
          {!country && badgeText && (
            <span className="px-2.5 py-1 rounded-xl bg-white/10 border border-white/20 text-white text-xs sm:text-sm font-black truncate">
              {badgeText}
            </span>
          )}
          {counterText && (
            <span className="shrink-0 px-2.5 py-1 rounded-lg bg-[#FFD23F] text-[#121212] border-2 border-[#121212] font-mono text-xs font-black">
              {counterText}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="關閉放大檢視 Close lightbox"
          className="min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-white text-[#121212] border-2 border-[#121212] shadow-[2px_2px_0px_#121212] hover:bg-[#FFD23F] flex items-center justify-center cursor-pointer transition-colors shrink-0"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Upper Area: Full Aspect Image (object-contain, zero overlay text) */}
      <div
        className="flex-1 min-h-0 w-full max-w-5xl mx-auto flex items-center justify-center relative"
        onClick={handleBackdropClick}
      >
        {onPrev && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            aria-label="上一張圖片 Previous image"
            className="absolute left-1 sm:left-2 top-1/2 -translate-y-1/2 z-10 min-w-[44px] min-h-[44px] w-11 h-11 rounded-xl bg-white/95 text-[#121212] border-2 border-[#121212] shadow-[2px_2px_0px_#121212] hover:bg-[#FFD23F] flex items-center justify-center cursor-pointer transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        <img
          key={src}
          src={src}
          alt={alt}
          onClick={(e) => e.stopPropagation()}
          className="max-w-full max-h-full w-auto h-auto object-contain rounded-xl shadow-2xl select-none animate-fade-in"
        />

        {onNext && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            aria-label="下一張圖片 Next image"
            className="absolute right-1 sm:right-2 top-1/2 -translate-y-1/2 z-10 min-w-[44px] min-h-[44px] w-11 h-11 rounded-xl bg-white/95 text-[#121212] border-2 border-[#121212] shadow-[2px_2px_0px_#121212] hover:bg-[#FFD23F] flex items-center justify-center cursor-pointer transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Lower Area: Dedicated Scrollable Caption Card Below Image */}
      {hasCaptionContent && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="mt-3 shrink-0 w-full max-w-3xl mx-auto max-h-[28dvh] overflow-y-auto overscroll-contain rounded-2xl bg-[#FAF7F0] border-2 border-[#121212] shadow-[4px_4px_0px_#121212] p-3.5 sm:p-4 space-y-1.5"
        >
          {(category?.zh || location?.zh || credit) && (
            <div className="flex flex-wrap items-center gap-1.5 pb-0.5">
              {category?.zh && (
                <span className="px-2 py-0.5 rounded bg-white text-[#121212] border border-[#121212] text-[11px] font-black">
                  {category.zh}
                  {category.en ? ` · ${category.en}` : ''}
                </span>
              )}
              {(location?.zh || location?.en) && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#FFD23F] text-[#121212] border border-[#121212] text-[11px] font-black">
                  <MapPin className="w-3 h-3 shrink-0" />
                  <span>
                    {location.zh}
                    {location.en ? ` · ${location.en}` : ''}
                  </span>
                </span>
              )}
              {credit && (
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#121212] text-white ml-auto">
                  Photo via {credit}
                </span>
              )}
            </div>
          )}

          {title?.zh && (
            <h4 className="text-base sm:text-lg font-black text-[#121212] leading-snug">
              {title.zh}
            </h4>
          )}
          {title?.en && (
            <p className="font-display text-xs sm:text-sm font-bold text-neutral-600 leading-snug">
              {title.en}
            </p>
          )}

          {caption?.zh && (
            <p className="text-sm sm:text-base font-bold text-[#121212] leading-relaxed">
              {caption.zh}
            </p>
          )}
          {caption?.en && (
            <p className="font-display text-xs sm:text-sm font-medium text-neutral-700 leading-relaxed">
              {caption.en}
            </p>
          )}

          {(subtitle?.zh || subtitle?.en) && (
            <p className="text-xs font-bold text-[#1D4ED8] pt-0.5">
              {subtitle.zh}
              {subtitle.en ? ` · ${subtitle.en}` : ''}
            </p>
          )}
        </div>
      )}
    </div>,
    document.body
  );
}
