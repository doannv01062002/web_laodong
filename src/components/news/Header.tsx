'use client';

import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#eceeed] dark:border-gray-800 bg-[#fdfdfc]/95 dark:bg-[#1b1c1d]/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 text-[#5f8676] dark:text-[#5f8676]">
            <div className="w-8 h-8 flex items-center justify-center bg-[#5f8676] rounded-lg text-white">
              <span className="material-symbols-outlined">work</span>
            </div>
            <span className="text-[#131615] dark:text-white text-xl font-bold tracking-tight">
              LaborConnect
            </span>
          </div>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-sm font-medium text-[#6b7b74] hover:text-[#5f8676] transition-colors dark:text-gray-400 dark:hover:text-white"
            >
              Trang chủ
            </Link>
            <Link
              href="/recruitment"
              className="text-sm font-medium text-[#6b7b74] hover:text-[#5f8676] transition-colors dark:text-gray-400 dark:hover:text-white"
            >
              Việc làm
            </Link>
            <Link
              href="/news"
              className="text-sm font-bold text-[#5f8676] dark:text-white"
            >
              Blog
            </Link>
            <Link
              href="/about"
              className="text-sm font-medium text-[#6b7b74] hover:text-[#5f8676] transition-colors dark:text-gray-400 dark:hover:text-white"
            >
              Về chúng tôi
            </Link>
          </nav>
          
          {/* CTA */}
          <div className="flex items-center gap-4">
            <button className="hidden md:flex bg-[#5f8676] hover:bg-[#4a695d] text-white px-5 py-2.5 rounded-lg text-sm font-bold transition-colors shadow-sm">
              Đăng nhập / Đăng ký
            </button>
            <button className="md:hidden p-2 text-[#6b7b74]">
              <span className="material-symbols-outlined">menu</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
