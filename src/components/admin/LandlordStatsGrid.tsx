'use client';

export default function LandlordStatsGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="bg-white dark:bg-[#22262a] p-5 rounded-xl border border-[#e5e7eb] dark:border-[#404854] shadow-sm flex flex-col gap-1 hover:border-[#1b7898]/30 transition-colors">
        <span className="text-[#647587] dark:text-[#94a3b8] text-sm font-semibold">
          Tổng chi tiêu
        </span>
        <span className="text-2xl font-bold text-[#111417] dark:text-white">
          250.000.000đ
        </span>
      </div>

      <div className="bg-white dark:bg-[#22262a] p-5 rounded-xl border border-[#e5e7eb] dark:border-[#404854] shadow-sm flex flex-col gap-1 hover:border-[#1b7898]/30 transition-colors">
        <span className="text-[#647587] dark:text-[#94a3b8] text-sm font-semibold">
          Tin đã đăng
        </span>
        <span className="text-2xl font-bold text-[#111417] dark:text-white">12</span>
      </div>

      <div className="bg-white dark:bg-[#22262a] p-5 rounded-xl border border-[#e5e7eb] dark:border-[#404854] shadow-sm flex flex-col gap-1 hover:border-[#1b7898]/30 transition-colors">
        <span className="text-[#647587] dark:text-[#94a3b8] text-sm font-semibold">
          Đánh giá trung bình
        </span>
        <div className="flex items-center gap-1">
          <span className="text-2xl font-bold text-[#111417] dark:text-white">4.8</span>
          <span
            className="material-symbols-outlined text-yellow-500 text-xl"
            style={{ fontVariationSettings: '"FILL" 1' }}
          >
            star
          </span>
        </div>
      </div>

      <div className="bg-white dark:bg-[#22262a] p-5 rounded-xl border border-[#e5e7eb] dark:border-[#404854] shadow-sm flex flex-col gap-1 hover:border-[#1b7898]/30 transition-colors">
        <span className="text-[#647587] dark:text-[#94a3b8] text-sm font-semibold">
          Phản hồi trung bình
        </span>
        <span className="text-2xl font-bold text-[#111417] dark:text-white">~2 giờ</span>
      </div>
    </div>
  );
}
