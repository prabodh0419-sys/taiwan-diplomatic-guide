import { useEffect, useState } from 'react';
import {
  Award,
  Briefcase,
  Building2,
  CalendarCheck,
  ExternalLink,
  Globe2,
  GraduationCap,
  MapPin,
  Phone,
  Shield,
  UserCheck,
  ZoomIn,
} from 'lucide-react';
import FlagIcon from './FlagIcon';
import ImageLightbox from './ImageLightbox';

export default function EnvoyProfileCard({ country }) {
  const { envoy, diplomaticStatus, flagColors = ['#1D4ED8', '#FFD23F', '#121212'] } = country;
  const isAlly = diplomaticStatus.type === 'ally';
  const [imgFailed, setImgFailed] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  useEffect(() => {
    setImgFailed(false);
    setIsLightboxOpen(false);
  }, [country.id, envoy.photoUrl]);

  const showPhoto = Boolean(envoy.photoUrl) && !imgFailed;
  const primaryColor = flagColors[0] || '#1D4ED8';
  const secondaryColor = flagColors[1] || '#FFFFFF';
  const accentColor = flagColors[2] || '#FFD23F';

  return (
    <section className="rounded-2xl bg-white editorial-shadow-md overflow-hidden">
      {/* Calling Card Header */}
      <div
        className={`px-5 py-3.5 border-b-2 border-[#121212] flex flex-wrap items-center justify-between gap-2 ${
          isAlly ? 'bg-[#FF4D2D] text-white' : 'bg-[#1D4ED8] text-white'
        }`}
      >
        <div className="flex items-center gap-2">
          <UserCheck className="w-4 h-4 shrink-0" />
          <h3 className="text-sm sm:text-base font-black tracking-wide">
            現任駐華使節／代表名片 · Current Envoy Profile
          </h3>
        </div>
        <span className="px-2.5 py-0.5 rounded bg-[#FFD23F] text-[#121212] font-mono text-[10px] font-black border border-[#121212]">
          DIPLOMATIC CALLING CARD
        </span>
      </div>

      <div className="p-5 sm:p-6 space-y-6">
        {/* Top Profile Row: Portrait + Identity + Arrival & Education */}
        <div className="flex flex-col sm:flex-row gap-5 items-start">
          {/* Portrait Frame (Clickable Solo Portrait with Zoom Hint, or Clean Diplomatic Placeholder) */}
          {showPhoto ? (
            <button
              type="button"
              onClick={() => setIsLightboxOpen(true)}
              title="放大檢視圖片 / Click to zoom"
              aria-label={`放大檢視圖片 ${envoy.name.zh} ${envoy.name.en}`}
              className="group w-32 h-40 rounded-2xl border-2 border-[#121212] shadow-[4px_4px_0px_#121212] overflow-hidden shrink-0 bg-[#FAF7F0] relative cursor-zoom-in focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FFD23F]"
            >
              <img
                src={envoy.photoUrl}
                alt={`${envoy.name.zh} ${envoy.name.en}`}
                loading="lazy"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FFD23F] text-[#121212] border-2 border-[#121212] shadow-[2px_2px_0px_#121212] text-[11px] font-black">
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>放大</span>
                </span>
              </div>
              <span className="absolute bottom-1.5 left-1.5 z-10">
                <FlagIcon isoCode={country.isoCode} countryId={country.id} size="sm" />
              </span>
              <span
                aria-hidden="true"
                className="absolute bottom-1.5 right-1.5 z-10 w-6 h-6 rounded-md bg-black/60 backdrop-blur-xs text-white border border-white/40 shadow-sm flex items-center justify-center group-hover:bg-[#FFD23F] group-hover:text-[#121212] group-hover:border-[#121212] transition-colors"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </span>
            </button>
          ) : (
            <div className="w-32 h-40 rounded-2xl border-2 border-[#121212] shadow-[4px_4px_0px_#121212] overflow-hidden shrink-0 bg-[#FAF7F0] relative">
              <div
                className="w-full h-full relative flex flex-col items-center justify-center p-2 select-none"
                style={{ backgroundColor: primaryColor }}
              >
                {/* Geometric flag-inspired backdrop */}
                <div
                  className="absolute -right-8 -top-8 w-24 h-24 rounded-full opacity-90 border-2 border-[#121212]"
                  style={{ backgroundColor: secondaryColor }}
                />
                <div
                  className="absolute -left-6 -bottom-6 w-20 h-20 rotate-12 opacity-90 border-2 border-[#121212]"
                  style={{ backgroundColor: accentColor }}
                />
                <div className="relative z-10 w-16 h-16 rounded-full bg-white border-2 border-[#121212] shadow-[2px_2px_0px_#121212] flex flex-col items-center justify-center">
                  <span className="font-display text-xl font-black text-[#121212] tracking-tight leading-none">
                    {envoy.initials}
                  </span>
                </div>
                <span className="relative z-10 mt-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#121212] text-white font-mono text-[9px] font-bold tracking-wider">
                  {isAlly ? (
                    <Award className="w-2.5 h-2.5 text-[#FFD23F]" />
                  ) : (
                    <Shield className="w-2.5 h-2.5 text-[#FFD23F]" />
                  )}
                  ENVOY
                </span>
              </div>
              <span className="absolute bottom-1.5 right-1.5 z-10">
                <FlagIcon isoCode={country.isoCode} countryId={country.id} size="sm" />
              </span>
            </div>
          )}

          {/* Identity & Basic Info */}
          <div className="flex-1 min-w-0 space-y-3.5">
            <div className="space-y-1">
              <div className="inline-flex flex-wrap items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FFD23F] border-2 border-[#121212] text-xs font-black text-[#121212]">
                <span>{envoy.title.zh}</span>
                <span className="text-neutral-700 font-display">/ {envoy.title.en}</span>
              </div>

              <h4 className="text-2xl sm:text-3xl font-black tracking-tight text-[#121212] pt-1">
                {envoy.name.zh}
              </h4>
              <p className="font-display text-sm sm:text-base font-bold text-neutral-600">
                {envoy.name.en}
              </p>
            </div>

            {/* Arrival Year & Education */}
            <div className="grid grid-cols-1 gap-2.5">
              <div className="p-3 rounded-xl bg-[#FAF7F0] border-2 border-[#121212] flex items-start gap-3">
                <CalendarCheck className="w-5 h-5 text-[#FF4D2D] shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-black text-neutral-600">
                      到任年份 / Arrival Year
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#121212] text-white font-mono text-xs font-bold">
                      {envoy.arrivalYear}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-[#121212] mt-1">
                    {envoy.arrivalDetail.zh}
                  </p>
                  <p className="text-xs font-medium text-neutral-600">
                    {envoy.arrivalDetail.en}
                  </p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#FAF7F0] border-2 border-[#121212] flex items-start gap-3">
                <GraduationCap className="w-5 h-5 text-[#1D4ED8] shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <span className="block text-xs font-black text-neutral-600">
                    學歷背景 / Academic Background
                  </span>
                  <p className="text-xs sm:text-sm font-bold text-[#121212] mt-0.5">
                    {envoy.education.zh}
                  </p>
                  <p className="text-xs font-medium text-neutral-600">
                    {envoy.education.en}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Career Timeline */}
        <div className="space-y-3 pt-2 border-t-2 border-dashed border-neutral-300">
          <h5 className="text-sm sm:text-base font-black flex items-center gap-2 text-[#121212]">
            <Briefcase className="w-4 h-4 text-[#FF4D2D]" />
            <span>主要經歷時間軸</span>
            <span className="font-display text-xs font-bold uppercase text-neutral-500">
              / Career Timeline
            </span>
          </h5>

          <div className="relative pl-6 space-y-3 before:content-[''] before:absolute before:left-[9px] before:top-2 before:bottom-2 before:w-0.5 before:bg-[#121212]">
            {envoy.careerTimeline.map((item, idx) => (
              <div key={`${item.period}-${idx}`} className="relative">
                <span
                  className={`absolute -left-6 top-2 w-4 h-4 rounded-full border-2 border-[#121212] ${
                    idx === envoy.careerTimeline.length - 1 ? 'bg-[#FF4D2D]' : 'bg-[#FFD23F]'
                  }`}
                />
                <div className="p-3 rounded-xl bg-[#FAF7F0] border-2 border-[#121212] space-y-1">
                  <span className="inline-block px-2 py-0.5 rounded bg-[#121212] text-white font-mono text-[11px] font-bold">
                    {item.period}
                  </span>
                  <p className="text-xs sm:text-sm font-bold text-[#121212] leading-snug">
                    {item.role.zh}
                  </p>
                  <p className="text-xs font-medium text-neutral-600 leading-snug">
                    {item.role.en}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mission Contact & Services Strip */}
        <div className="p-4 rounded-xl bg-[#FAF7F0] border-2 border-[#121212] space-y-3">
          <div className="flex items-start gap-2.5">
            <Building2 className="w-5 h-5 text-[#1D4ED8] shrink-0 mt-0.5" />
            <div>
              <h5 className="text-sm sm:text-base font-black text-[#121212]">
                {diplomaticStatus.missionName.zh}
              </h5>
              <p className="font-display text-xs font-bold text-neutral-600">
                {diplomaticStatus.missionName.en}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            <div className="flex items-start gap-2 text-neutral-700">
              <MapPin className="w-4 h-4 text-neutral-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-[#121212]">{diplomaticStatus.address.zh}</p>
                <p className="text-neutral-500">{diplomaticStatus.address.en}</p>
              </div>
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-neutral-700">
                <Phone className="w-4 h-4 text-neutral-500 shrink-0" />
                <span className="font-mono font-bold text-[#121212]">{diplomaticStatus.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe2 className="w-4 h-4 text-neutral-500 shrink-0" />
                {/^https?:\/\//i.test(diplomaticStatus.website || '') ? (
                  <a
                    href={diplomaticStatus.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-[#1D4ED8] hover:underline break-all"
                  >
                    {diplomaticStatus.website}
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                ) : (
                  <span className="font-bold text-neutral-700 break-all">
                    {diplomaticStatus.website}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-neutral-300">
            {diplomaticStatus.services.map((service) => (
              <span
                key={service.en}
                className="px-2.5 py-1 rounded-md bg-white border border-[#121212] text-[11px] font-bold"
              >
                {service.zh} · <span className="text-neutral-500">{service.en}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Shared Fullscreen Image Lightbox */}
      <ImageLightbox
        isOpen={isLightboxOpen && showPhoto}
        onClose={() => setIsLightboxOpen(false)}
        src={envoy.photoUrl}
        alt={`${envoy.name.zh} ${envoy.name.en}`}
        country={country}
        badgeText={`${envoy.title.zh} · ${envoy.title.en}`}
        title={envoy.name}
        subtitle={diplomaticStatus.missionName}
        ariaLabel={`${envoy.name.zh} 使節高清個人照 Lightbox`}
      />
    </section>
  );
}
