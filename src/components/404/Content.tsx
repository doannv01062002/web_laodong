'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function NotFoundContent() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement search functionality
    console.log('Search:', searchQuery);
  };

  return (
    <div className="max-w-[800px] w-full flex flex-col items-center text-center">
      {/* Illustration Section */}
      <div className="relative mb-8 group">
        {/* Creative background element */}
        <div className="absolute inset-0 bg-primary/5 dark:bg-primary/10 rounded-full blur-3xl scale-125 -z-10"></div>
        
        {/* 404 Visual */}
        <div className="w-full max-w-[420px] mx-auto p-4 rounded-3xl bg-white dark:bg-slate-800 shadow-xl border border-[#e7eff3] dark:border-slate-700">
          <div className="aspect-video w-full rounded-xl bg-slate-50 dark:bg-slate-900 overflow-hidden flex flex-col items-center justify-center relative">
            {/* Visual placeholder */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 z-10">
              <div className="flex gap-4 mb-4">
                <span className="material-symbols-outlined text-6xl text-primary animate-pulse">
                  electric_bolt
                </span>
                <span className="material-symbols-outlined text-6xl text-slate-300">
                  question_mark
                </span>
              </div>
              <div className="w-48 h-2 bg-slate-200 dark:bg-slate-700 rounded-full relative overflow-hidden">
                <div className="absolute left-0 top-0 h-full w-1/3 bg-primary rounded-full"></div>
              </div>
              <p className="mt-4 text-xs font-mono text-slate-400 dark:text-slate-500">
                ERROR_CIRCUIT_DISCONNECTED_404
              </p>
            </div>
            
            {/* Background pattern */}
            <div className="w-full h-full opacity-10 bg-[radial-gradient(#19a1e6_1px,transparent_1px)] [background-size:16px_16px]"></div>
          </div>
        </div>
      </div>

      {/* Messaging */}
      <div className="px-4 mb-8">
        <h1 className="text-primary text-5xl md:text-7xl font-black tracking-tighter mb-2">
          404
        </h1>
        <h2 className="text-[#0e171b] dark:text-white text-2xl md:text-3xl font-bold leading-tight mb-4">
          Rất tiếc! Trang bạn tìm kiếm không tồn tại
        </h2>
        <p className="text-[#4e7f97] dark:text-slate-400 text-base md:text-lg max-w-[540px] mx-auto leading-relaxed">
          Có vẻ như thợ điện của chúng tôi đã cắt nhầm dây kết nối. Trang web bạn đang tìm kiếm đã bị di chuyển hoặc không còn tồn tại.
        </p>
      </div>

      {/* Actions */}
      <div className="w-full max-w-[500px] flex flex-col gap-6">
        {/* Search Module */}
        <div className="flex flex-col gap-2">
          <p className="text-sm font-semibold text-[#0e171b] dark:text-slate-300">
            Bạn muốn thử tìm lại?
          </p>
          <form onSubmit={handleSearch} className="px-1 py-1">
            <label className="flex flex-col min-w-40 h-14 w-full group">
              <div className="flex w-full flex-1 items-stretch rounded-xl h-full border-2 border-[#e7eff3] dark:border-slate-700 bg-white dark:bg-slate-800 focus-within:border-primary transition-all duration-300 shadow-sm">
                <div className="text-[#4e7f97] flex items-center justify-center pl-4 pr-1">
                  <span className="material-symbols-outlined">search</span>
                </div>
                <input
                  className="form-input flex w-full min-w-0 flex-1 border-none bg-transparent focus:ring-0 text-[#0e171b] dark:text-white placeholder:text-[#4e7f97] px-2 text-base font-normal leading-normal"
                  placeholder="Tìm kiếm công việc, thợ điện, thợ xây..."
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <div className="p-1.5">
                  <button
                    type="submit"
                    className="h-full px-4 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary/90 transition-colors"
                  >
                    Tìm
                  </button>
                </div>
              </div>
            </label>
          </form>
        </div>

        {/* CTA Button */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center mt-2">
          <Link
            href="/"
            className="flex min-w-[200px] cursor-pointer items-center justify-center rounded-xl h-14 px-6 bg-primary text-white text-lg font-bold shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all"
          >
            <span className="material-symbols-outlined mr-2">home</span>
            Quay lại trang chủ
          </Link>
          <button className="flex min-w-[160px] cursor-pointer items-center justify-center rounded-xl h-14 px-6 bg-[#e7eff3] dark:bg-slate-800 text-[#0e171b] dark:text-white text-lg font-bold hover:bg-[#d8e4ec] dark:hover:bg-slate-700 transition-all">
            Liên hệ hỗ trợ
          </button>
        </div>
      </div>
    </div>
  );
}
