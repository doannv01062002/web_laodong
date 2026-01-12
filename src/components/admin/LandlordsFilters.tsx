'use client';

import { useState } from 'react';

export default function LandlordsFilters() {
  const [filters, setFilters] = useState({
    search: '',
  });

  const [activeFilters, setActiveFilters] = useState<string[]>(['area:hanoi']);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  const removeFilter = (filter: string) => {
    setActiveFilters(activeFilters.filter((f) => f !== filter));
  };

  const clearFilters = () => {
    setActiveFilters([]);
  };

  const getFilterLabel = (filter: string) => {
    if (filter === 'area:hanoi') return 'Khu vực: Hà Nội';
    return filter;
  };

  return (
    <div className="bg-white dark:bg-[#22262a] p-4 rounded-xl border border-[#e5e7eb] dark:border-[#404854] shadow-sm flex flex-col lg:flex-row gap-4 items-center justify-between">
      {/* Search */}
      <div className="relative w-full lg:w-96 group">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <span className="material-symbols-outlined text-[#9ca3af] group-focus-within:text-[#1b7898] transition-colors">
            search
          </span>
        </div>
        <input
          className="block w-full pl-10 pr-3 py-2.5 border-none rounded-lg bg-[#f3f4f6] dark:bg-[#2c3036] text-[#111417] dark:text-white placeholder:text-[#9ca3af] focus:ring-2 focus:ring-[#1b7898]/20 focus:bg-white dark:focus:bg-[#1a1d21] transition-all text-sm font-medium"
          placeholder="Tìm theo Tên, SĐT hoặc Mã KH..."
          type="text"
          name="search"
          value={filters.search}
          onChange={handleChange}
        />
      </div>

      {/* Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0">
        <div className="flex items-center px-3 py-1 rounded bg-[#f3f4f6] dark:bg-[#2c3036] text-xs font-semibold text-[#647587] dark:text-[#94a3b8] uppercase tracking-wide mr-2 shrink-0">
          <span className="material-symbols-outlined text-sm mr-1">filter_list</span>
          Bộ lọc:
        </div>

        {/* Date Filter Button */}
        <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-dashed border-[#d1d5db] dark:border-[#505666] hover:border-[#1b7898] hover:text-[#1b7898] hover:bg-[#1b7898]/5 text-[#4b5563] dark:text-[#b5bcc7] text-sm font-medium transition-all shrink-0">
          <span>Thời gian đăng ký</span>
          <span className="material-symbols-outlined text-lg">calendar_month</span>
        </button>

        {/* Spend Filter Button */}
        <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-dashed border-[#d1d5db] dark:border-[#505666] hover:border-[#1b7898] hover:text-[#1b7898] hover:bg-[#1b7898]/5 text-[#4b5563] dark:text-[#b5bcc7] text-sm font-medium transition-all shrink-0">
          <span>Mức chi tiêu</span>
          <span className="material-symbols-outlined text-lg">expand_more</span>
        </button>

        {/* Active Filter Chip */}
        {activeFilters.map((filter) => (
          <button
            key={filter}
            onClick={() => removeFilter(filter)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[#1b7898]/30 bg-[#1b7898]/5 text-[#1b7898] text-sm font-medium transition-all shrink-0 hover:bg-[#1b7898]/10"
          >
            <span>{getFilterLabel(filter)}</span>
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        ))}

        <div className="h-6 w-px bg-[#e5e7eb] dark:bg-[#404854] mx-2 hidden lg:block"></div>

        <button
          onClick={clearFilters}
          className="text-[#6b7280] hover:text-[#374151] dark:text-[#9ca3af] dark:hover:text-[#d1d5db] text-sm font-medium whitespace-nowrap px-2 transition-colors"
        >
          Xóa bộ lọc
        </button>
      </div>
    </div>
  );
}
