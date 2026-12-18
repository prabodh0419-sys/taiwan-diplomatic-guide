import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Building2,
  Camera,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Star,
} from 'lucide-react';
import { REGION_STYLES, getYearsOfTies } from '../data/countries';
import FlagIcon from './FlagIcon';

export default function CountryCard({ country, index, onSelect }) {
  const { diplomaticStatus } = country;
  const isAlly = diplomaticStatus.type === 'ally';
  const yearsOfTies = getYearsOfTies(diplomaticStatus.establishedYear);
  const regionStyle = REGION_STYLES[country.region.id] || {
    bg: 'bg-[#FFD23F]',
    text: 'text-[#121212]',
  };
  const photos = country.gallery || [];
  const [photoIndex, setPhotoIndex] = useState(0);

  useEffect(() => {
    setPhotoIndex(0);
  }, [country.id]);

  const coverPhoto = photos[photoIndex] || photos[0];

  const handleCardKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect(country.id);
    }
  };

  const handlePrevPhoto = (e) => {
    e.stopPropagation();
    if (photos.length <= 1) return;
    setPhotoIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleNextPhoto = (e) => {
    e.stopPropagation();
    if (photos.length <= 1) return;
    setPhotoIndex((prev) => (prev + 1) % photos.length);
  };

  return (
    <article
      style={{ animationDelay: `${index * 60}ms` }}
      className="animate-fade-up group"
    >
      <div
        role="button"
        tabIndex={0}
        onClick={() => onSelect(country.id)}
        onKeyDown={handleCardKeyDown}
        className="w-full h-full text-left bg-white rounded-2xl overflow-hidden editorial-card flex flex-col cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FFD23F]"
      >
        {/* Top Photo Container (5-photo micro-carousel) */}
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b-2 border-[#121212] bg-neutral-200">
          {coverPhoto && (
            <img
              src={coverPhoto.url}
              alt={`${country.name.zh} ${country.name.en} — ${coverPhoto.caption.en}`}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            />
          )}

          {/* Subtle bottom gradient for crisp contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent pointer-events-none" />

          {/* Top-Left Region Sticker */}
          <span
            className={`absolute top-3.5 left-3.5 px-2.5 py-1 rounded-md border-2 border-[#121212] shadow-[2px_2px_0px_#121212] text-xs font-black tracking-wide ${regionStyle.bg} ${regionStyle.text}`}
          >
            {country.region.zh} · {country.region.en}
          </span>

          {/* Micro-Carousel Prev / Next Arrows */}
          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrevPhoto}
                aria-label={`${country.name.zh} 上一張照片 Previous photo`}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg bg-white/95 text-[#121212] border-2 border-[#121212] shadow-[2px_2px_0px_#121212] flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 hover:bg-[#FFD23F] transition-all cursor-pointer z-10"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNextPhoto}
                aria-label={`${country.name.zh} 下一張照片 Next photo`}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg bg-white/95 text-[#121212] border-2 border-[#121212] shadow-[2px_2px_0px_#121212] flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 hover:bg-[#FFD23F] transition-all cursor-pointer z-10"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}

          {/* Bottom-Left Photo Count + Facet Category Chip */}
          <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-black/75 text-white border border-white/25 font-mono text-[11px] font-bold">
              <Camera className="w-3 h-3 text-[#FFD23F]" />
              {photoIndex + 1}/{photos.length}
              {coverPhoto?.category?.zh ? ` · ${coverPhoto.category.zh}` : ' · Photos'}
            </span>

            {photos.length > 1 && (
              <div
                className="flex items-center gap-1 px-1.5 py-1 rounded-full bg-black/65 border border-white/20"
                onClick={(e) => e.stopPropagation()}
              >
                {photos.map((p, idx) => (
                  <button
                    key={`${country.id}-dot-${idx}`}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setPhotoIndex(idx);
                    }}
                    aria-label={`切換至第 ${idx + 1} 張照片 Photo ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === photoIndex
                        ? 'w-4 bg-[#FFD23F]'
                        : 'w-1.5 bg-white/60 hover:bg-white'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Top-Right Diplomatic Badge */}
          {isAlly ? (
            <div className="absolute top-3 right-3 rotate-2 sticker-badge rounded-xl overflow-hidden bg-[#FFD23F] text-[#121212] max-w-[195px]">
              <div className="bg-[#FF4D2D] text-white px-2.5 py-1 border-b-2 border-[#121212] flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-[#FFD23F] text-[#121212] shrink-0" />
                <span className="text-[11px] font-black tracking-wide">
                  正式邦交國 · Ally
                </span>
              </div>
              <div className="px-2.5 py-1 font-mono text-[11px] font-bold text-center leading-tight">
                <div>{diplomaticStatus.establishedYear} 年建交（{yearsOfTies} 年）</div>
                <div className="text-[10px] text-neutral-800">
                  Est. {diplomaticStatus.establishedYear} · {yearsOfTies} yrs
                </div>
              </div>
            </div>
          ) : (
            <div className="absolute top-3 right-3 -rotate-1 sticker-badge rounded-xl overflow-hidden bg-white text-[#121212] max-w-[195px]">
              <div className="bg-[#1D4ED8] text-white px-2.5 py-1 border-b-2 border-[#121212] flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5 text-[#00C896] shrink-0" />
                <span className="text-[11px] font-bold tracking-wide">
                  駐臺代表處 · Office
                </span>
              </div>
              <div className="px-2.5 py-1 font-mono text-[11px] font-bold text-center text-neutral-700 leading-tight">
                <div>{diplomaticStatus.establishedYear} 年設處</div>
                <div className="text-[10px] text-neutral-500">
                  Est. {diplomaticStatus.establishedYear}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Card Body */}
        <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            {/* Flag + Country Names */}
            <div className="flex items-start gap-3.5">
              <FlagIcon
                isoCode={country.isoCode}
                countryId={country.id}
                size="lg"
                className="mt-0.5 shadow-[2px_2px_0px_#121212]"
              />
              <div className="min-w-0">
                <h2 className="text-2xl sm:text-[26px] font-black tracking-tight leading-tight text-[#121212] group-hover:text-[#FF4D2D] transition-colors">
                  {country.name.zh}
                </h2>
                <p className="font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-neutral-500 mt-0.5 truncate">
                  {country.name.en}
                </p>
              </div>
            </div>

            {/* Bilingual Tagline */}
            <div className="space-y-1">
              <p className="text-sm text-neutral-800 leading-relaxed font-semibold">
                {country.tagline.zh}
              </p>
              <p className="text-xs text-neutral-500 leading-relaxed font-medium">
                {country.tagline.en}
              </p>
            </div>

            {/* Bilingual Topic Tags */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {country.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag.en}
                  className="px-2 py-0.5 rounded-md bg-[#FAF7F0] border border-[#121212] text-[11px] font-bold text-neutral-700"
                >
                  #{tag.zh} <span className="text-neutral-500">/ {tag.en}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Card Footer */}
          <div className="pt-4 border-t-2 border-dashed border-neutral-300 flex items-center justify-between gap-3">
            <div className="min-w-0 space-y-0.5">
              <div className="flex items-center gap-1 text-xs font-bold text-neutral-600">
                <MapPin className="w-3.5 h-3.5 shrink-0 text-[#FF4D2D]" />
                <span className="truncate">
                  {country.pillars.geography.capital.zh} ({country.pillars.geography.capital.en})
                </span>
              </div>
              <p className="text-xs font-bold text-[#121212] truncate">
                {diplomaticStatus.missionName.zh}
              </p>
            </div>

            <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#FAF7F0] border-2 border-[#121212] text-xs font-black shrink-0 group-hover:bg-[#FFD23F] transition-colors">
              <span>閱讀 / View</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
