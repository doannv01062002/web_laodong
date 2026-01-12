'use client';

export default function WorkerStatsGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {/* Stat 1 */}
      <div className="bg-white dark:bg-[#22262a] p-4 rounded-xl border border-[#e5e7eb] dark:border-[#404854] shadow-sm">
        <div className="flex items-center gap-2 mb-2 text-[#647587] dark:text-[#94a3b8]">
          <span className="material-symbols-outlined text-[20px]">work_history</span>
          <span className="text-xs font-medium uppercase tracking-wider">Tổng việc</span>
        </div>
        <p className="text-2xl font-bold text-[#111417] dark:text-white">142</p>
        <p className="text-xs text-green-600 dark:text-green-400 flex items-center mt-1">
          <span className="material-symbols-outlined text-[14px]">trending_up</span>
          +12% tháng này
        </p>
      </div>

      {/* Stat 2 */}
      <div className="bg-white dark:bg-[#22262a] p-4 rounded-xl border border-[#e5e7eb] dark:border-[#404854] shadow-sm">
        <div className="flex items-center gap-2 mb-2 text-[#647587] dark:text-[#94a3b8]">
          <span className="material-symbols-outlined text-[20px]">payments</span>
          <span className="text-xs font-medium uppercase tracking-wider">Thu nhập</span>
        </div>
        <p className="text-2xl font-bold text-[#111417] dark:text-white">85M</p>
        <p className="text-xs text-[#647587] dark:text-[#94a3b8] mt-1">VND Tổng cộng</p>
      </div>

      {/* Stat 3 */}
      <div className="bg-white dark:bg-[#22262a] p-4 rounded-xl border border-[#e5e7eb] dark:border-[#404854] shadow-sm">
        <div className="flex items-center gap-2 mb-2 text-[#647587] dark:text-[#94a3b8]">
          <span className="material-symbols-outlined text-[20px]">star</span>
          <span className="text-xs font-medium uppercase tracking-wider">Đánh giá</span>
        </div>
        <p className="text-2xl font-bold text-[#111417] dark:text-white">4.8</p>
        <div className="flex text-yellow-400 text-[12px] mt-1">
          <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: '"FILL" 1' }}>star</span>
          <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: '"FILL" 1' }}>star</span>
          <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: '"FILL" 1' }}>star</span>
          <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: '"FILL" 1' }}>star</span>
          <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: '"FILL" 1' }}>star_half</span>
        </div>
      </div>

      {/* Stat 4 */}
      <div className="bg-white dark:bg-[#22262a] p-4 rounded-xl border border-[#e5e7eb] dark:border-[#404854] shadow-sm">
        <div className="flex items-center gap-2 mb-2 text-[#647587] dark:text-[#94a3b8]">
          <span className="material-symbols-outlined text-[20px]">check_circle</span>
          <span className="text-xs font-medium uppercase tracking-wider">Hoàn thành</span>
        </div>
        <p className="text-2xl font-bold text-[#111417] dark:text-white">98%</p>
        <p className="text-xs text-[#647587] dark:text-[#94a3b8] mt-1">Tỉ lệ hủy thấp</p>
      </div>
    </div>
  );
}
