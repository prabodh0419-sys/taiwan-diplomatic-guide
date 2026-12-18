import { useEffect, useState } from 'react';
import { Camera, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import ImageLightbox from './ImageLightbox';

export default function CountryGallery({ country, regionStyle }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const gallery = country.gallery || [];

  useEffect(() => {
    setActiveIndex(0);
    setIsLightboxOpen(false);
  }, [country.id]);

  if (gallery.length === 0) return null;

  const currentPhoto = gallery[activeIndex] || gallery[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % gallery.length);
  };

  return (
    <div className="border-b-2 border-[#121212] bg-[#121212]">
      {/* Full-Width Hero Photo Stage (no overlaid captions; tap to open ImageLightbox) */}
      <div className="relative h-64 sm:h-88 w-full overflow-hidden bg-neutral-900">
        <button
          type="button"
          onClick={() => setIsLightboxOpen(true)}
          aria-label={`放大檢視圖片 ${country.name.zh} ${currentPhoto.caption?.zh || ''}`}
          className="group relative block w-full h-full cursor-zoom-in focus:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#FFD23F]"
        >
          <img
            key={currentPhoto.url}
            src={currentPhoto.url}
            alt={`${country.name.zh} ${country.name.en} — ${currentPhoto.caption.en}`}
            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300 animate-fade-in"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-3 right-3 z-10 w-8 h-8 rounded-lg bg-black/60 backdrop-blur-xs text-white border border-white/40 shadow-sm flex items-center justify-center group-hover:bg-[#FFD23F] group-hover:text-[#121212] group-hover:border-[#121212] transition-colors"
          >
            <ZoomIn className="w-4 h-4" />
          </span>
        </button>

        {/* Top-Left Region & Photo Counter */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 pointer-events-none z-10">
          <span
            className={`px-3 py-1 rounded-md border-2 border-[#121212] shadow-[2px_2px_0px_#121212] text-xs font-black ${regionStyle.bg} ${regionStyle.text}`}
          >
            {country.region.zh} · {country.region.en}
          </span>

          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#121212]/80 backdrop-blur-xs text-white border border-white/25 font-mono text-xs font-bold">
            <Camera className="w-3.5 h-3.5 text-[#FFD23F]" />
            {String(activeIndex + 1).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')}
          </span>
        </div>

        {/* Left / Right Controls */}
        {gallery.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="上一張風景照片 Previous photo"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-10 sm:h-10 rounded-xl bg-white/95 text-[#121212] border-2 border-[#121212] shadow-[2px_2px_0px_#121212] flex items-center justify-center hover:bg-[#FFD23F] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="下一張風景照片 Next photo"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-10 sm:h-10 rounded-xl bg-white/95 text-[#121212] border-2 border-[#121212] shadow-[2px_2px_0px_#121212] flex items-center justify-center hover:bg-[#FFD23F] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      {/* 5-Thumbnail Strip */}
      {gallery.length > 1 && (
        <div
          className={`grid gap-2 p-3 bg-[#121212] ${
            gallery.length >= 5
              ? 'grid-cols-5'
              : gallery.length === 4
              ? 'grid-cols-4'
              : 'grid-cols-3'
          }`}
        >
          {gallery.map((photo, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={photo.url}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`檢視照片 ${idx + 1}: ${photo.caption.zh}`}
                className={`relative h-16 sm:h-20 rounded-lg overflow-hidden border-2 transition-all cursor-pointer text-left group ${
                  isActive
                    ? 'border-[#FFD23F] ring-2 ring-[#FFD23F] scale-[1.01]'
                    : 'border-white/25 opacity-70 hover:opacity-100'
                }`}
              >
                <img
                  src={photo.url}
                  alt={photo.caption.en}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </button>
            );
          })}
        </div>
      )}

      <ImageLightbox
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        src={currentPhoto.url}
        alt={`${country.name.zh} ${country.name.en} — ${currentPhoto.caption.en}`}
        country={country}
        badgeText={`${country.name.zh} · ${country.name.en}`}
        counterText={`${String(activeIndex + 1).padStart(2, '0')} / ${String(gallery.length).padStart(2, '0')}`}
        category={currentPhoto.category}
        location={currentPhoto.location}
        caption={currentPhoto.caption}
        credit={currentPhoto.credit}
        onPrev={gallery.length > 1 ? handlePrev : undefined}
        onNext={gallery.length > 1 ? handleNext : undefined}
        ariaLabel={`${country.name.zh} 風景文化放大檢視 Image lightbox`}
      />
    </div>
  );
}
