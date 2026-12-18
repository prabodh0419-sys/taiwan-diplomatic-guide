import { Compass, RotateCcw } from 'lucide-react';
import { SITE_STATS } from '../data/countries';

export default function EmptyState({ onReset }) {
  return (
    <div className="bg-white rounded-2xl editorial-shadow-md p-8 sm:p-12 text-center max-w-2xl mx-auto my-6 space-y-4">
      <div className="w-14 h-14 mx-auto rounded-2xl bg-[#FFD23F] border-2 border-[#121212] shadow-[3px_3px_0px_#121212] flex items-center justify-center">
        <Compass className="w-7 h-7" />
      </div>

      <div className="space-y-2">
        <h3 className="text-xl sm:text-2xl font-black text-[#121212]">
          找不到符合篩選條件的國家 · No Matching Countries
        </h3>
        <p className="text-sm sm:text-base text-neutral-600 font-medium leading-relaxed">
          請嘗試調整外交關係類別、洲別或清除搜尋關鍵字，以瀏覽全部 {SITE_STATS.featuredAllCount} 個國家檔案。
        </p>
        <p className="text-xs sm:text-sm text-neutral-500 font-medium">
          Try adjusting the diplomatic category, region filter, or clearing your search query to browse all {SITE_STATS.featuredAllCount} featured countries.
        </p>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FF4D2D] text-white border-2 border-[#121212] shadow-[3px_3px_0px_#121212] text-sm font-black hover:bg-[#121212] transition-colors cursor-pointer"
      >
        <RotateCcw className="w-4 h-4" />
        <span>顯示全部 {SITE_STATS.featuredAllCount} 國 · Show All Countries</span>
      </button>
    </div>
  );
}
