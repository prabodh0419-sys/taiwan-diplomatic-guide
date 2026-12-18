import { useEffect, useMemo, useState } from 'react';
import { geoEqualEarth, geoGraticule10, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import { Compass, Globe, MapPin, Navigation, X, ZoomIn } from 'lucide-react';
import FlagIcon from './FlagIcon';
import {
  TAIPEI_COORDS,
  TAIWAN_NUMERIC_ID,
  calculateDistanceKm,
} from '../data/geoCoordinates';

const MAP_WIDTH = 860;
const MAP_HEIGHT = 440;

function formatCoord(value, posLabel, negLabel) {
  const abs = Math.abs(value).toFixed(2);
  return `${abs}° ${value >= 0 ? posLabel : negLabel}`;
}

export default function GlobalLocationModal({ country, isOpen, onClose }) {
  const [viewMode, setViewMode] = useState('global'); // 'global' | 'regional'
  const [worldFeatures, setWorldFeatures] = useState([]);
  const [loadingAtlas, setLoadingAtlas] = useState(true);

  useEffect(() => {
    if (!isOpen) return undefined;
    let active = true;

    import('world-atlas/countries-50m.json')
      .then((mod) => {
        if (!active) return;
        const topology = mod.default || mod;
        const geo = feature(topology, topology.objects.countries);
        setWorldFeatures(geo.features || []);
        setLoadingAtlas(false);
      })
      .catch(() => {
        if (active) setLoadingAtlas(false);
      });

    return () => {
      active = false;
    };
  }, [isOpen]);

  useEffect(() => {
    setViewMode('global');
  }, [country?.id, isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey, true);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey, true);
    };
  }, [isOpen, onClose]);

  const geoMap = country?.geoMap;
  const isAlly = country?.diplomaticStatus?.type === 'ally';
  const accentHex = isAlly ? '#FF4D2D' : '#1D4ED8';

  const projection = useMemo(() => {
    const proj = geoEqualEarth();
    if (viewMode === 'regional' && geoMap) {
      proj
        .center(geoMap.zoomCenter || [geoMap.capitalCoords.lng, geoMap.capitalCoords.lat])
        .scale(geoMap.zoomScale || 850)
        .translate([MAP_WIDTH / 2, MAP_HEIGHT / 2]);
    } else {
      // Shift center slightly east so Pacific + Taiwan + Americas frame nicely
      proj
        .rotate([-12, 0])
        .scale(158)
        .translate([MAP_WIDTH / 2, MAP_HEIGHT / 2 + 12]);
    }
    return proj;
  }, [viewMode, geoMap]);

  const pathGenerator = useMemo(() => geoPath().projection(projection), [projection]);
  const graticulePath = useMemo(
    () => pathGenerator(geoGraticule10()),
    [pathGenerator]
  );

  const geodesicArcPath = useMemo(() => {
    if (!geoMap?.capitalCoords) return null;
    const lineFeature = {
      type: 'LineString',
      coordinates: [
        [TAIPEI_COORDS.lng, TAIPEI_COORDS.lat],
        [geoMap.capitalCoords.lng, geoMap.capitalCoords.lat],
      ],
    };
    return pathGenerator(lineFeature);
  }, [pathGenerator, geoMap]);

  const targetCapitalPoint = useMemo(() => {
    if (!geoMap?.capitalCoords) return null;
    return projection([geoMap.capitalCoords.lng, geoMap.capitalCoords.lat]);
  }, [projection, geoMap]);

  const taipeiPoint = useMemo(() => {
    return projection([TAIPEI_COORDS.lng, TAIPEI_COORDS.lat]);
  }, [projection]);

  const distanceKm = useMemo(
    () => calculateDistanceKm(TAIPEI_COORDS, geoMap?.capitalCoords),
    [geoMap]
  );

  if (!isOpen || !country) return null;

  const targetNumericSet = new Set(geoMap?.numericIds || []);
  const targetNameSet = new Set(geoMap?.featureNames || []);

  const isTargetFeature = (f) => {
    const idStr = f.id != null ? String(f.id).padStart(3, '0') : '';
    if (targetNumericSet.has(idStr) || targetNumericSet.has(String(f.id))) {
      return true;
    }
    const name = f.properties?.name;
    return Boolean(name && targetNameSet.has(name));
  };

  const isTaiwanFeature = (f) => String(f.id) === TAIWAN_NUMERIC_ID;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:p-6 bg-black/70 backdrop-blur-xs animate-fade-in overscroll-contain"
      role="dialog"
      aria-modal="true"
      aria-label={`${country.name.zh} 全球位置與首都座標地圖`}
    >
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full max-w-4xl bg-[#FAF7F0] rounded-2xl border-2 border-[#121212] shadow-[8px_8px_0px_#121212] overflow-hidden flex flex-col max-h-[92dvh]">
        {/* Top Modal Header */}
        <div
          className={`px-5 py-3.5 border-b-2 border-[#121212] flex items-center justify-between gap-3 shrink-0 ${
            isAlly ? 'bg-[#FF4D2D] text-white' : 'bg-[#1D4ED8] text-white'
          }`}
        >
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <FlagIcon isoCode={country.isoCode} countryId={country.id} size="md" />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 shrink-0" />
                <h3 className="text-base sm:text-lg font-black tracking-wide truncate">
                  {country.name.zh} · {country.name.en} — 全球區位與首都座標
                </h3>
              </div>
              <p className="font-display text-xs text-white/85 truncate">
                Global Location & Capital Locator · {country.pillars.geography.capital.zh} ({country.pillars.geography.capital.en})
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="關閉地圖視窗 Close Map"
            className="w-9 h-9 rounded-full bg-white text-[#121212] border-2 border-[#121212] shadow-[2px_2px_0px_#121212] hover:bg-[#FFD23F] flex items-center justify-center cursor-pointer transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* View Switcher & Legend Bar */}
        <div className="px-5 py-3 bg-white border-b-2 border-[#121212] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="inline-flex rounded-xl border-2 border-[#121212] overflow-hidden shadow-[2px_2px_0px_#121212]">
            <button
              type="button"
              onClick={() => setViewMode('global')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-black cursor-pointer transition-colors ${
                viewMode === 'global'
                  ? 'bg-[#FFD23F] text-[#121212]'
                  : 'bg-white text-neutral-600 hover:bg-neutral-100'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>全球視野 · Global View</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('regional')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-black border-l-2 border-[#121212] cursor-pointer transition-colors ${
                viewMode === 'regional'
                  ? 'bg-[#FFD23F] text-[#121212]'
                  : 'bg-white text-neutral-600 hover:bg-neutral-100'
              }`}
            >
              <ZoomIn className="w-3.5 h-3.5" />
              <span>區域放大 · Regional Zoom</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold text-[#121212]">
            <span className="inline-flex items-center gap-1.5">
              <span
                className="w-3 h-3 rounded-sm border border-[#121212]"
                style={{ backgroundColor: accentHex }}
              />
              目標國家 · Target
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-[#00C896] border border-[#121212]" />
              臺灣 · Taiwan
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#FFD23F] border-2 border-[#121212]" />
              首都 · Capital
            </span>
          </div>
        </div>

        {/* Scrollable Modal Body */}
        <div className="overflow-y-auto overscroll-contain flex-1 min-h-0">
          {/* SVG Map Canvas */}
          <div className="relative bg-[#E0F2FE] border-b-2 border-[#121212] overflow-hidden min-h-[220px]">
          {loadingAtlas ? (
            <div className="h-72 sm:h-96 flex flex-col items-center justify-center gap-2 text-[#121212]">
              <Compass className="w-8 h-8 animate-spin text-[#1D4ED8]" />
              <p className="text-xs font-black">載入全球向量地圖中 · Loading World Atlas...</p>
            </div>
          ) : (
            <svg
              viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
              className="w-full h-auto block select-none max-h-[52dvh]"
              role="img"
              aria-label={`World map highlighting ${country.name.en} and capital ${country.pillars.geography.capital.en}`}
            >
              {/* Ocean background & Graticule */}
              <rect width={MAP_WIDTH} height={MAP_HEIGHT} fill="#DCEEFB" />
              {graticulePath && (
                <path
                  d={graticulePath}
                  fill="none"
                  stroke="#93C5FD"
                  strokeWidth={0.6}
                  strokeDasharray="2 3"
                  opacity={0.7}
                />
              )}

              {/* Countries Layer */}
              <g>
                {worldFeatures.map((geoFeature, idx) => {
                  // Omit Antarctica silhouette for cleaner editorial framing
                  if (String(geoFeature.id) === '010') return null;

                  const isTarget = isTargetFeature(geoFeature);
                  const isTaiwan = isTaiwanFeature(geoFeature);
                  const d = pathGenerator(geoFeature);
                  if (!d) return null;

                  let fill = '#F3EFE6';
                  let stroke = '#8A8578';
                  let strokeWidth = 0.55;

                  if (isTaiwan) {
                    fill = '#00C896';
                    stroke = '#121212';
                    strokeWidth = 1.2;
                  }
                  if (isTarget) {
                    fill = accentHex;
                    stroke = '#121212';
                    strokeWidth = 1.5;
                  }

                  return (
                    <path
                      key={`${geoFeature.id ?? geoFeature.properties?.name ?? 'geo'}-${idx}`}
                      d={d}
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={strokeWidth}
                    />
                  );
                })}
              </g>

              {/* Great-Circle Diplomatic Connection Arc from Taipei to Capital */}
              {geodesicArcPath && (
                <path
                  d={geodesicArcPath}
                  fill="none"
                  stroke="#121212"
                  strokeWidth={2}
                  strokeDasharray="6 4"
                  opacity={0.85}
                />
              )}

              {/* Taipei Marker */}
              {taipeiPoint && Number.isFinite(taipeiPoint[0]) && Number.isFinite(taipeiPoint[1]) && (
                <g transform={`translate(${taipeiPoint[0]}, ${taipeiPoint[1]})`}>
                  <circle r={4.5} fill="#00C896" stroke="#121212" strokeWidth={1.75} />
                  <g transform="translate(8, 3)">
                    <rect
                      x={-2}
                      y={-11}
                      width={74}
                      height={15}
                      rx={4}
                      fill="#121212"
                    />
                    <text
                      x={3}
                      y={0}
                      fill="#FFFFFF"
                      fontSize="9.5"
                      fontWeight="800"
                    >
                      臺北 Taipei
                    </text>
                  </g>
                </g>
              )}

              {/* Target Country Capital Marker & Pulsing Halo */}
              {targetCapitalPoint &&
                Number.isFinite(targetCapitalPoint[0]) &&
                Number.isFinite(targetCapitalPoint[1]) && (() => {
                  const shortCapZh = country.pillars.geography.capital.zh
                    .split(/[（(]/)[0]
                    .trim();
                  const shortCapEn = country.pillars.geography.capital.en
                    .split(/[（(]/)[0]
                    .trim();
                  const labelText = `★ ${shortCapZh} · ${shortCapEn}`;
                  const labelWidth = Math.max(
                    118,
                    Math.round(shortCapZh.length * 11 + shortCapEn.length * 6.8 + 30)
                  );
                  const overflowsRight =
                    targetCapitalPoint[0] + 10 + labelWidth > MAP_WIDTH - 10;
                  const labelX = overflowsRight ? -labelWidth - 10 : 10;
                  const labelY = targetCapitalPoint[1] < 38 ? 22 : -14;

                  return (
                    <g transform={`translate(${targetCapitalPoint[0]}, ${targetCapitalPoint[1]})`}>
                      <circle
                        r={14}
                        fill={accentHex}
                        opacity={0.25}
                        className="animate-ping"
                      />
                      <circle
                        r={10}
                        fill="none"
                        stroke={accentHex}
                        strokeWidth={2}
                        strokeDasharray="3 2"
                      />
                      <circle
                        r={6}
                        fill="#FFD23F"
                        stroke="#121212"
                        strokeWidth={2}
                      />
                      <g transform={`translate(${labelX}, ${labelY})`}>
                        <rect
                          x={0}
                          y={-12}
                          width={labelWidth}
                          height={22}
                          rx={6}
                          fill="#FFD23F"
                          stroke="#121212"
                          strokeWidth={1.8}
                        />
                        <text
                          x={7}
                          y={2.5}
                          fill="#121212"
                          fontSize="10.5"
                          fontWeight="900"
                        >
                          {labelText}
                        </text>
                      </g>
                    </g>
                  );
                })()}
            </svg>
          )}
        </div>

        {/* Bottom Geography & Capital Telemetry Cards */}
        <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#FAF7F0]">
          <div className="p-3.5 rounded-xl bg-white border-2 border-[#121212] shadow-[3px_3px_0px_#121212]">
            <div className="flex items-center gap-1.5 text-[11px] font-black text-[#1D4ED8]">
              <MapPin className="w-3.5 h-3.5" />
              <span>首都位置 · CAPITAL CITY</span>
            </div>
            <p className="text-sm font-black text-[#121212] mt-1">
              {country.pillars.geography.capital.zh} · {country.pillars.geography.capital.en}
            </p>
            {geoMap?.capitalCoords && (
              <p className="font-mono text-xs font-bold text-neutral-600 mt-0.5">
                {formatCoord(geoMap.capitalCoords.lat, 'N', 'S')},{' '}
                {formatCoord(geoMap.capitalCoords.lng, 'E', 'W')}
              </p>
            )}
          </div>

          <div className="p-3.5 rounded-xl bg-white border-2 border-[#121212] shadow-[3px_3px_0px_#121212]">
            <div className="flex items-center gap-1.5 text-[11px] font-black text-[#FF4D2D]">
              <Navigation className="w-3.5 h-3.5" />
              <span>距臺北直線距離 · FROM TAIPEI</span>
            </div>
            <p className="text-sm font-black text-[#121212] mt-1">
              {distanceKm !== null
                ? `約 ${distanceKm.toLocaleString()} 公里`
                : '資料計算中'}
            </p>
            <p className="font-display text-xs font-semibold text-neutral-600 mt-0.5">
              {distanceKm !== null
                ? `Approx. ${distanceKm.toLocaleString()} km geodesic arc`
                : 'Great-circle distance'}
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-white border-2 border-[#121212] shadow-[3px_3px_0px_#121212]">
            <div className="flex items-center gap-1.5 text-[11px] font-black text-[#00A87E]">
              <Compass className="w-3.5 h-3.5" />
              <span>地理區位 · LOCATION</span>
            </div>
            <p className="text-xs font-bold text-[#121212] mt-1 leading-snug">
              {country.pillars.geography.location.zh}
            </p>
            <p className="font-display text-[11px] text-neutral-600 mt-0.5 leading-snug">
              {country.pillars.geography.location.en}
            </p>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
