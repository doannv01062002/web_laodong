'use client';

export default function LandlordTrustMetric() {
  return (
    <div className="bg-white dark:bg-[#22262a] rounded-2xl p-6 border border-[#e5e7eb] dark:border-[#404854] shadow-sm flex flex-col justify-between relative overflow-hidden group">
      {/* Background Pattern decoration */}
      <div className="absolute -right-10 -top-10 w-40 h-40 bg-[#1b7898]/5 dark:bg-[#1b7898]/10 rounded-full group-hover:scale-110 transition-transform duration-500"></div>

      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="material-symbols-outlined text-[#1b7898] text-[24px]">verified_user</span>
          <h3 className="text-lg font-bold text-[#111417] dark:text-white">
            Độ uy tín thanh toán
          </h3>
        </div>
        <p className="text-sm text-[#647587] dark:text-[#94a3b8]">
          Dựa trên tỷ lệ thanh toán đúng hạn các dự án đã hoàn thành.
        </p>
      </div>

      <div className="mt-6 flex items-end gap-2">
        <span className="text-5xl font-black text-[#1b7898] tracking-tighter">98%</span>
        <span className="text-sm font-bold text-green-600 dark:text-green-400 mb-2 bg-green-100 dark:bg-green-900/30 px-2 py-0.5 rounded-full">
          +2% so với tháng trước
        </span>
      </div>

      <div className="mt-4">
        <div className="flex justify-between text-xs font-semibold text-[#647587] dark:text-[#94a3b8] mb-1">
          <span>Tiến độ uy tín</span>
          <span>Tuyệt vời</span>
        </div>
        <div className="h-3 w-full bg-gray-100 dark:bg-[#2c3036] rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-[#1b7898] to-green-400 w-[98%] rounded-full relative">
            <div className="absolute right-0 top-0 h-full w-full bg-white/20 animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
