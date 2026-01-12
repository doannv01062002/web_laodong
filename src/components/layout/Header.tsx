'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#e6ebf4] bg-surface-light/95 backdrop-blur supports-[backdrop-filter]:bg-surface-light/60 dark:border-gray-700 dark:bg-background-dark/90">
      <div className="layout-container flex justify-center w-full">
        <div className="px-4 md:px-10 py-3 w-full max-w-7xl flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 md:gap-4 text-text-main dark:text-white cursor-pointer hover:opacity-80 transition-opacity"
          >
            <div className="size-8 text-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-3xl">handshake</span>
            </div>
            <h2 className="text-text-main dark:text-white text-lg md:text-xl font-bold leading-tight tracking-[-0.015em]">
              LaoDongConnect
            </h2>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex flex-1 justify-end gap-8 items-center">
            <div className="flex items-center gap-6 lg:gap-9">
              <Link
                className="text-text-main dark:text-gray-200 text-sm font-medium hover:text-primary transition-colors"
                href="#services"
              >
                Dịch vụ
              </Link>
              <Link
                className="text-text-main dark:text-gray-200 text-sm font-medium hover:text-primary transition-colors"
                href="#partners"
              >
                Đối tác
              </Link>
              <Link
                className="text-text-main dark:text-gray-200 text-sm font-medium hover:text-primary transition-colors"
                href="#recruitment"
              >
                Tuyển dụng
              </Link>
              <Link
                className="text-text-main dark:text-gray-200 text-sm font-medium hover:text-primary transition-colors"
                href="#news"
              >
                Tin tức
              </Link>
            </div>
            <Link
              href="/admin/login"
              className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary hover:bg-blue-600 transition-colors text-white text-sm font-bold leading-normal tracking-[0.015em] shadow-sm"
            >
              <span className="truncate">Đăng nhập / Đăng ký</span>
            </Link>
          </nav>

          {/* Mobile Menu Icon */}
          <button
            className="md:hidden text-text-main dark:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#e6ebf4] dark:border-gray-700 bg-surface-light dark:bg-background-dark">
          <div className="px-4 py-4 flex flex-col gap-4">
            <Link
              href="#services"
              className="text-text-main dark:text-gray-200 text-sm font-medium hover:text-primary transition-colors"
            >
              Dịch vụ
            </Link>
            <Link
              href="#partners"
              className="text-text-main dark:text-gray-200 text-sm font-medium hover:text-primary transition-colors"
            >
              Đối tác
            </Link>
            <Link
              href="#recruitment"
              className="text-text-main dark:text-gray-200 text-sm font-medium hover:text-primary transition-colors"
            >
              Tuyển dụng
            </Link>
            <Link
              href="#news"
              className="text-text-main dark:text-gray-200 text-sm font-medium hover:text-primary transition-colors"
            >
              Tin tức
            </Link>
            <Link
              href="/admin/login"
              className="w-full flex items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary hover:bg-blue-600 transition-colors text-white text-sm font-bold"
            >
              Đăng nhập / Đăng ký
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
