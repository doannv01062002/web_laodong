'use client';

export default function WorkerQuickActions() {
  return (
    <div className="bg-white dark:bg-[#22262a] rounded-xl shadow-sm border border-[#e5e7eb] dark:border-[#404854] p-6">
      <h3 className="text-sm font-semibold text-[#111417] dark:text-white mb-4">
        Hành động nhanh
      </h3>
      <button className="w-full mb-3 flex items-center justify-center gap-2 px-4 py-2.5 border-2 border-red-100 dark:border-red-900/30 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 font-medium transition-colors">
        <span className="material-symbols-outlined text-[20px]">block</span>
        Khóa tài khoản
      </button>
      <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-[#f3f4f6] dark:bg-[#2c3036] text-[#4b5563] dark:text-[#b5bcc7] rounded-lg hover:bg-[#e5e7eb] dark:hover:bg-[#3f4652] font-medium transition-colors">
        <span className="material-symbols-outlined text-[20px]">lock_reset</span>
        Đặt lại mật khẩu
      </button>
    </div>
  );
}
