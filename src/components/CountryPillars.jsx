import { useState } from 'react';
import GlobalLocationModal from './GlobalLocationModal';
import CulturePhotoLightbox from './CulturePhotoLightbox';
import {
  Award,
  Building,
  CalendarHeart,
  Camera,
  CloudSun,
  Coins,
  Compass,
  DollarSign,
  Factory,
  Globe,
  Handshake,
  Languages,
  LayoutGrid,
  Map,
  Maximize2,
  Sparkles,
  TrendingUp,
  Users,
  Utensils,
} from 'lucide-react';

const PILLAR_CONFIG = [
  {
    id: 'geography',
    zh: '地理環境',
    en: 'Geography',
    icon: Compass,
    accentBg: 'bg-[#00C896]',
    fields: [
      { key: 'location', zh: '地理位置', en: 'Location', icon: Map },
      { key: 'area', zh: '國土面積', en: 'Total Area', icon: Maximize2 },
      { key: 'climate', zh: '氣候特色', en: 'Climate', icon: CloudSun },
      { key: 'capital', zh: '首都', en: 'Capital City', icon: Building },
    ],
  },
  {
    id: 'demographics',
    zh: '人口與語言',
    en: 'Demographics',
    icon: Users,
    accentBg: 'bg-[#FF9F1C]',
    fields: [
      { key: 'population', zh: '總人口數', en: 'Population', icon: Users },
      { key: 'ethnicGroups', zh: '主要民族組成', en: 'Ethnic Composition', icon: Sparkles },
      { key: 'officialLanguages', zh: '官方語言', en: 'Official Languages', icon: Languages },
    ],
  },
  {
    id: 'economy',
    zh: '經濟概況',
    en: 'Economy',
    icon: TrendingUp,
    accentBg: 'bg-[#FFD23F]',
    fields: [
      { key: 'gdp', zh: 'GDP 規模', en: 'GDP Scale', icon: TrendingUp },
      { key: 'gdpPerCapita', zh: '人均 GDP', en: 'GDP per Capita', icon: DollarSign },
      { key: 'mainIndustries', zh: '主要產業', en: 'Key Industries', icon: Factory },
      { key: 'currency', zh: '流通貨幣', en: 'Currency', icon: Coins },
      { key: 'taiwanTradeHighlight', zh: '對臺經貿亮點', en: 'Taiwan Trade Highlight', icon: Handshake },
    ],
  },
  {
    id: 'culture',
    zh: '文化特色',
    en: 'Culture',
    icon: Sparkles,
    accentBg: 'bg-[#A78BFA]',
    fields: [
      { key: 'festivals', zh: '代表節慶', en: 'Festivals', icon: CalendarHeart },
      { key: 'cuisine', zh: '飲食代表', en: 'Cuisine', icon: Utensils },
      { key: 'worldHeritage', zh: '世界遺產與地標', en: 'World Heritage', icon: Award },
      { key: 'funFact', zh: '國民性格與趣聞', en: 'Cultural Spotlight', icon: Sparkles },
    ],
  },
];

export default function CountryPillars({ pillars, country }) {
  const [activeTab, setActiveTab] = useState('geography');
  const [showAll, setShowAll] = useState(false);
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [cultureCategory, setCultureCategory] = useState(null);

  const visiblePillars = showAll
    ? PILLAR_CONFIG
    : PILLAR_CONFIG.filter((p) => p.id === activeTab);

  return (
    <section className="space-y-4">
      {/* Section Header & View Mode Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg sm:text-xl font-black flex items-center gap-2 text-[#121212]">
            <span className="w-3 h-6 bg-[#FFD23F] border-2 border-[#121212] inline-block rounded-xs" />
            <span>國家四大核心面向</span>
            <span className="font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-neutral-500">
              / Four Core Pillars
            </span>
          </h3>
        </div>

        <button
          type="button"
          onClick={() => setShowAll((prev) => !prev)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-2 border-[#121212] text-xs font-bold transition-colors cursor-pointer ${
            showAll
              ? 'bg-[#121212] text-white'
              : 'bg-white text-[#121212] hover:bg-[#FFD23F]'
          }`}
        >
          <LayoutGrid className="w-3.5 h-3.5" />
          <span>{showAll ? '切換分頁檢視 / Tab View' : '全部展開 / Show All'}</span>
        </button>
      </div>

      {/* Tab Switcher */}
      {!showAll && (
        <div
          className="grid grid-cols-2 sm:grid-cols-4 gap-2.5"
          role="tablist"
          aria-label="國家四大核心面向切換"
        >
          {PILLAR_CONFIG.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`p-3 rounded-xl border-2 border-[#121212] text-left transition-all cursor-pointer flex items-center gap-2.5 ${
                  isActive
                    ? `${tab.accentBg} text-[#121212] shadow-[4px_4px_0px_#121212] -translate-y-0.5`
                    : 'bg-white text-[#121212] hover:bg-neutral-100'
                }`}
              >
                <span
                  className={`w-8 h-8 rounded-lg border-2 border-[#121212] flex items-center justify-center shrink-0 ${
                    isActive ? 'bg-white' : tab.accentBg
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <span className="block text-xs sm:text-sm font-black truncate">{tab.zh}</span>
                  <span className="block font-display text-[10px] font-bold uppercase tracking-wide text-neutral-700 truncate">
                    {tab.en}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Infographic Cards */}
      <div className="space-y-6">
        {visiblePillars.map((pillar) => {
          const data = pillars[pillar.id] || {};
          const PillarIcon = pillar.icon;

          return (
            <div key={pillar.id} className="space-y-3 animate-fade-in">
              {showAll && (
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg border-2 border-[#121212] bg-white shadow-[2px_2px_0px_#121212]">
                  <span className={`w-5 h-5 rounded flex items-center justify-center border border-[#121212] ${pillar.accentBg}`}>
                    <PillarIcon className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-sm font-black">{pillar.zh}</span>
                  <span className="font-display text-xs font-bold uppercase text-neutral-500">
                    {pillar.en}
                  </span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {pillar.fields.map((field) => {
                  const FieldIcon = field.icon;
                  const value = data[field.key];
                  if (!value) return null;

                  const isLocationInteractive =
                    field.key === 'location' && Boolean(country?.geoMap);
                  const isCultureEvidenceInteractive =
                    ['festivals', 'cuisine', 'worldHeritage'].includes(field.key) &&
                    Boolean(
                      country?.cultureEvidence?.[field.key] ||
                        country?.gallery?.length
                    );
                  const isInteractive =
                    isLocationInteractive || isCultureEvidenceInteractive;

                  const handleFieldClick = () => {
                    if (isLocationInteractive) {
                      setIsMapOpen(true);
                    } else if (isCultureEvidenceInteractive) {
                      setCultureCategory(field.key);
                    }
                  };

                  const WrapperTag = isInteractive ? 'button' : 'div';
                  const wrapperProps = isInteractive
                    ? {
                        type: 'button',
                        onClick: handleFieldClick,
                      }
                    : {};

                  return (
                    <WrapperTag
                      key={field.key}
                      {...wrapperProps}
                      className={`p-4 rounded-xl bg-white border-2 border-[#121212] shadow-[3px_3px_0px_#121212] space-y-2 text-left transition-all ${
                        isInteractive
                          ? 'cursor-pointer hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#121212] hover:bg-[#FFFDF6] group'
                          : ''
                      } ${
                        (pillar.fields.length === 3 && field.key === 'officialLanguages') ||
                        (pillar.fields.length === 5 && field.key === 'taiwanTradeHighlight')
                          ? 'sm:col-span-2'
                          : ''
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className={`w-7 h-7 rounded-lg border-2 border-[#121212] flex items-center justify-center shrink-0 ${pillar.accentBg}`}
                          >
                            <FieldIcon className="w-3.5 h-3.5 text-[#121212]" />
                          </span>
                          <div className="leading-tight">
                            <span className="text-xs font-black text-[#121212]">
                              {field.zh}
                            </span>
                            <span className="ml-1.5 font-display text-[11px] font-bold uppercase tracking-wide text-neutral-500">
                              {field.en}
                            </span>
                          </div>
                        </div>

                        {isLocationInteractive && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#E0F2FE] border border-[#121212] text-[10px] font-black text-[#1D4ED8] group-hover:bg-[#FFD23F] group-hover:text-[#121212] transition-colors shrink-0">
                            <Globe className="w-3 h-3" />
                            <span>世界地圖 · Map</span>
                          </span>
                        )}
                        {isCultureEvidenceInteractive && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#F3E8FF] border border-[#121212] text-[10px] font-black text-[#6D28D9] group-hover:bg-[#FFD23F] group-hover:text-[#121212] transition-colors shrink-0">
                            <Camera className="w-3 h-3" />
                            <span>實景佐證 · Photo</span>
                          </span>
                        )}
                      </div>

                      <div className="space-y-1">
                        <p className="text-sm font-bold text-[#121212] leading-relaxed">
                          {value.zh}
                        </p>
                        <p className="text-xs font-medium text-neutral-600 leading-relaxed">
                          {value.en}
                        </p>
                      </div>
                    </WrapperTag>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Global Location & Capital Modal */}
      <GlobalLocationModal
        country={country}
        isOpen={isMapOpen}
        onClose={() => setIsMapOpen(false)}
      />

      {/* Interactive Cultural Evidence Photo Lightbox */}
      <CulturePhotoLightbox
        country={country}
        activeCategory={cultureCategory}
        onSelectCategory={setCultureCategory}
        isOpen={Boolean(cultureCategory)}
        onClose={() => setCultureCategory(null)}
      />
    </section>
  );
}
