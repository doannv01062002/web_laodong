'use client';

import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#e8eef3] dark:border-gray-800 bg-white/90 dark:bg-[#1a1a1a]/90 backdrop-blur-md">
      <div className="px-4 md:px-10 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3 text-[#208fdf]">
          <div className="size-8 flex items-center justify-center">
            <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: '"FILL" 1' }}>
              handshake
            </span>
          </div>
          <h2 className="text-[#0e151b] dark:text-white text-xl font-bold tracking-tight">
            LaborConnect
          </h2>
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
          <a
            className="text-[#0e151b] dark:text-gray-300 hover:text-[#208fdf] dark:hover:text-[#208fdf] text-sm font-semibold transition-colors"
            href="#loi-ich"
          >
            Lợi ích
          </a>
          <a
            className="text-[#0e151b] dark:text-gray-300 hover:text-[#208fdf] dark:hover:text-[#208fdf] text-sm font-semibold transition-colors"
            href="#quy-trinh"
          >
            Quy trình
          </a>
          <a
            className="text-[#0e151b] dark:text-gray-300 hover:text-[#208fdf] dark:hover:text-[#208fdf] text-sm font-semibold transition-colors"
            href="#hotro"
          >
            Hỗ trợ
          </a>
        </nav>
        
        <div className="flex items-center gap-4">
          <Link
            href="/admin/login"
            className="hidden sm:block text-[#0e151b] dark:text-white text-sm font-semibold hover:underline"
          >
            Đăng nhập
          </Link>
          <button className="flex cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-5 bg-[#208fdf] hover:bg-[#1a7ac4] text-white text-sm font-bold transition-all shadow-md hover:shadow-lg">
            <span>Đăng ký đối tác</span>
          </button>
        </div>
      </div>
    </header>
  );
}
