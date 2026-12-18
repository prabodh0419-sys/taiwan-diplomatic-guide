const LEGACY_ISO_MAP = {
  guatemala: 'gt',
  palau: 'pw',
  eswatini: 'sz',
  'holy-see': 'va',
  japan: 'jp',
  usa: 'us',
  france: 'fr',
  israel: 'il',
};

export default function FlagIcon({ isoCode, countryId, size = 'md', className = '' }) {
  const sizeClasses = {
    sm: 'w-7 h-5',
    md: 'w-10 h-7',
    lg: 'w-14 h-10',
  };

  const resolvedCode = (isoCode || LEGACY_ISO_MAP[countryId] || '').toLowerCase();
  const isSomaliland = countryId === 'somaliland' || resolvedCode === 'xs';

  return (
    <span
      className={`inline-flex items-center justify-center border-2 border-[#121212] rounded-sm overflow-hidden shrink-0 bg-white ${sizeClasses[size] || sizeClasses.md} ${className}`}
    >
      {isSomaliland ? (
        <svg viewBox="0 0 60 40" className="w-full h-full" aria-label="索馬利蘭國旗 Flag of Somaliland">
          <rect width="60" height="13.34" x="0" y="0" fill="#006D2C" />
          <rect width="60" height="13.34" x="0" y="13.33" fill="#FFFFFF" />
          <rect width="60" height="13.34" x="0" y="26.66" fill="#D21034" />
          {/* 5-pointed black star in center */}
          <polygon
            points="30,15.2 31.3,18.9 35.2,18.9 32.1,21.2 33.2,24.9 30,22.7 26.8,24.9 27.9,21.2 24.8,18.9 28.7,18.9"
            fill="#121212"
          />
          {/* Minimalist calligraphy motif in top green stripe */}
          <path d="M16 7.5 H44" stroke="#FFFFFF" strokeWidth="1.2" strokeDasharray="3 2" opacity="0.85" />
        </svg>
      ) : resolvedCode ? (
        <span
          className={`fi fi-${resolvedCode} block`}
          style={{
            width: '100%',
            height: '100%',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
          role="img"
          aria-label={`Flag of ${resolvedCode.toUpperCase()}`}
        />
      ) : (
        <svg viewBox="0 0 60 40" className="w-full h-full">
          <rect width="60" height="40" fill="#E5E7EB" />
        </svg>
      )}
    </span>
  );
}
