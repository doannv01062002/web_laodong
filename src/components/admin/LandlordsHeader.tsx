'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function LandlordsHeader() {
  const pathname = usePathname();

  return (
    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
      <div className="flex flex-col gap-2 max-w-2xl">
        <h1 className="text-2xl md:text-3xl font-bold text-[#111417] dark:text-white tracking-tight">
          Quản lý Chủ nhà
        </h1>
        <p className="text-[#647587] dark:text-[#94a3b8] text-base">
          Theo dõi hoạt động, lịch sử đăng tin và quản lý rủi ro cho tài khoản người thuê lao động.
        </p>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <button className="flex items-center justify-center gap-2 h-10 px-4 rounded-lg border border-[#d0d5dd] dark:border-[#3f4652] bg-white dark:bg-[#1a1d21] text-[#374151] dark:text-[#d1d5db] font-medium hover:bg-[#f3f4f6] dark:hover:bg-[#2c3036] transition-all shadow-sm">
          <span className="material-symbols-outlined text-lg">download</span>
          <span>Xuất Excel</span>
        </button>
        <button className="flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-[#1b7898] text-white font-medium hover:bg-[#155e76] transition-all shadow-sm shadow-[#1b7898]/30">
          <span className="material-symbols-outlined text-lg">add</span>
          <span>Thêm mới</span>
        </button>
      </div>
    </div>
  );
}
