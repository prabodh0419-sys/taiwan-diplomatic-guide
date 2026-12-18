import { ArrowDownRight, Building2, Star } from 'lucide-react';
import { SITE_STATS } from '../data/countries';
import { useCountUp } from '../hooks/useCountUp';

export default function HeroSection({ onSelectCategory }) {
  const allyCount = useCountUp(SITE_STATS.totalAllies, 850);
  const officeCount = useCountUp(SITE_STATS.totalOffices, 1050);

  const handleQuickJump = (category) => {
    onSelectCategory(category);
    const target = document.getElementById('directory');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative overflow-hidden py-12 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Editorial Masthead Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#FFD23F] border-2 border-[#121212] rounded-md shadow-[3px_3px_0px_#121212] animate-float-slow">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF4D2D] border border-[#121212]" />
              <span className="font-mono text-xs sm:text-sm font-bold tracking-wide">
                中華民國（臺灣）國際夥伴誌 · TAIWAN DIPLOMATIC ATLAS
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.2] text-[#121212]">
                <span className="block mb-3">認識臺灣的</span>
                <span className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-block px-3 py-1 bg-[#FF4D2D] text-white border-2 border-[#121212] shadow-[4px_4px_0px_#121212]">
                    邦交國
                  </span>
                  <span className="text-neutral-500 font-display">&amp;</span>
                  <span className="inline-block px-3 py-1 bg-[#1D4ED8] text-white border-2 border-[#121212] shadow-[4px_4px_0px_#121212]">
                    駐臺外交單位
                  </span>
                </span>
              </h1>
              <p className="font-display text-base sm:text-lg font-bold tracking-wide text-neutral-600 uppercase">
                R.O.C. (Taiwan) Diplomatic Allies &amp; Foreign Representative Missions
              </p>
            </div>

            <div className="space-y-2 max-w-2xl">
              <p className="text-base sm:text-lg text-neutral-800 leading-relaxed font-medium">
                完整收錄中華民國 12 個正式邦交國與全球駐臺代表機構，橫跨亞太、歐洲、美洲、非洲與西亞五大洲，
                透過雙語數位雜誌檔案探索各國地理、人口、經貿、文化與現任駐華使節背景。
              </p>
              <p className="text-sm text-neutral-600 leading-relaxed font-medium">
                Complete bilingual profiles of Taiwan’s 12 diplomatic allies and foreign missions across five regions—featuring multi-photo galleries, four-pillar infographics, and current envoy dossiers.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border-2 border-[#121212] text-xs font-bold">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#FF4D2D] border border-[#121212]" />
                正式邦交國 / Diplomatic Allies
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border-2 border-[#121212] text-xs font-bold">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#1D4ED8] border border-[#121212]" />
                駐臺代表處 / Representative Offices
              </span>
            </div>
          </div>

          {/* Right Dynamic Counter Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
            {/* Allies Counter Card */}
            <button
              type="button"
              onClick={() => handleQuickJump('ally')}
              className="text-left group bg-white rounded-2xl overflow-hidden editorial-card cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FFD23F]"
            >
              <div className="bg-[#FF4D2D] text-white px-5 py-2.5 border-b-2 border-[#121212] flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider">
                  <Star className="w-4 h-4 fill-[#FFD23F] text-[#121212] shrink-0" />
                  <span>正式邦交國總數 · Diplomatic Allies</span>
                </span>
                <span className="px-2 py-0.5 rounded-full bg-[#FFD23F] text-[#121212] border border-[#121212] font-mono text-[10px] font-bold shrink-0">
                  EMBASSIES
                </span>
              </div>
              <div className="p-5 flex items-end justify-between gap-4">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-5xl sm:text-6xl font-bold tracking-tighter text-[#121212]">
                      {allyCount}
                    </span>
                    <span className="text-lg font-black text-neutral-700">
                      國 <span className="font-display text-sm text-neutral-500">Allies</span>
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-bold text-neutral-600">
                    <span className="px-1.5 py-0.5 rounded bg-[#FFD23F] text-[#121212] border border-[#121212]">
                      100% 全數收錄
                    </span>{' '}
                    · All {SITE_STATS.featuredAllyCount} Complete
                  </p>
                </div>
                <span className="w-10 h-10 rounded-xl bg-[#FAF7F0] border-2 border-[#121212] flex items-center justify-center group-hover:bg-[#FFD23F] transition-colors shrink-0">
                  <ArrowDownRight className="w-5 h-5" />
                </span>
              </div>
            </button>

            {/* Representative Offices Counter Card */}
            <button
              type="button"
              onClick={() => handleQuickJump('office')}
              className="text-left group bg-white rounded-2xl overflow-hidden editorial-card cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#00C896]"
            >
              <div className="bg-[#1D4ED8] text-white px-5 py-2.5 border-b-2 border-[#121212] flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider">
                  <Building2 className="w-4 h-4 text-[#00C896] shrink-0" />
                  <span>駐臺代表處國家／機構 · Missions</span>
                </span>
                <span className="px-2 py-0.5 rounded-full bg-[#00C896] text-[#121212] border border-[#121212] font-mono text-[10px] font-bold shrink-0">
                  MISSIONS
                </span>
              </div>
              <div className="p-5 flex items-end justify-between gap-4">
                <div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-display text-5xl sm:text-6xl font-bold tracking-tighter text-[#121212]">
                      {officeCount}
                    </span>
                    <span className="text-lg font-black text-neutral-700 ml-0.5">
                      處 <span className="font-display text-sm text-neutral-500">Missions</span>
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-bold text-neutral-600">
                    <span className="px-1.5 py-0.5 rounded bg-[#00C896] text-[#121212] border border-[#121212]">
                      全數 {SITE_STATS.featuredOfficeCount} 處收錄
                    </span>{' '}
                    · All {SITE_STATS.featuredOfficeCount} Complete
                  </p>
                </div>
                <span className="w-10 h-10 rounded-xl bg-[#FAF7F0] border-2 border-[#121212] flex items-center justify-center group-hover:bg-[#00C896] transition-colors shrink-0">
                  <ArrowDownRight className="w-5 h-5" />
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
