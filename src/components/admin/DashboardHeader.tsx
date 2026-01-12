'use client';

export default function DashboardHeader() {
  return (
    <header className="h-16 flex items-center justify-between px-8 bg-white dark:bg-[#111c2d] border-b border-gray-200 dark:border-gray-800 flex-shrink-0 z-10">
      <div className="flex items-center gap-4 lg:hidden">
        <button className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-lg">
          <span className="material-symbols-outlined">menu</span>
        </button>
        <span className="font-bold text-lg">LaborConnect</span>
      </div>

      <h2 className="hidden lg:block text-xl font-bold text-gray-800 dark:text-white">
        Tổng quan hệ thống
      </h2>

      <div className="flex items-center gap-4 ml-auto">
        {/* Search Bar */}
        <div className="relative hidden sm:block">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 material-symbols-outlined text-[20px]">
            search
          </span>
          <input
            className="pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-800 border-none rounded-lg text-sm w-64 focus:ring-2 focus:ring-primary focus:bg-white dark:focus:bg-gray-900 transition-all text-gray-900 dark:text-white placeholder-gray-500"
            placeholder="Tìm kiếm..."
            type="text"
          />
        </div>

        {/* Notifications */}
        <button className="relative p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full ring-2 ring-white dark:ring-[#111c2d]" />
        </button>
      </div>
    </header>
  );
}
