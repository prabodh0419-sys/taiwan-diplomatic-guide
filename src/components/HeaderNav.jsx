import { Globe2, Sparkles } from 'lucide-react';
import { SITE_STATS } from '../data/countries';

export default function HeaderNav() {
  return (
    <header className="border-b-2 border-[#121212] bg-[#FAF7F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <a href="#" className="flex items-center gap-3 group focus:outline-none">
          <span className="w-10 h-10 rounded-lg bg-[#FF4D2D] text-white border-2 border-[#121212] editorial-shadow-sm flex items-center justify-center group-hover:rotate-6 transition-transform">
            <Globe2 className="w-5 h-5" strokeWidth={2.5} />
          </span>
          <div className="leading-none">
            <span className="block font-display text-sm sm:text-base font-bold tracking-tight uppercase">
              TAIWAN DIPLOMATIC ATLAS
            </span>
            <span className="block text-xs font-bold text-neutral-600 mt-0.5">
              中華民國（臺灣）外交夥伴圖鑑 · Bilingual Edition
            </span>
          </div>
        </a>

        <div className="flex items-center gap-3">
          <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFD23F] border-2 border-[#121212] font-mono text-xs font-bold tracking-tight shadow-[2px_2px_0px_#121212]">
            <Sparkles className="w-3.5 h-3.5" />
            全 {SITE_STATS.featuredAllCount} 國完整圖鑑 · ALL {SITE_STATS.featuredAllCount} COUNTRIES
          </span>
          <a
            href="#directory"
            className="px-3.5 py-1.5 rounded-lg bg-[#121212] text-white text-xs sm:text-sm font-bold hover:bg-[#FF4D2D] transition-colors border-2 border-[#121212]"
          >
            探索名錄 / Explore ↓
          </a>
        </div>
      </div>
    </header>
  );
}
