'use client';

import { useState } from 'react';

export default function WorkersFilters() {
  const [filters, setFilters] = useState({
    search: '',
    profession: '',
    region: '',
    status: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="bg-background-light dark:bg-background-dark p-4 rounded-xl shadow-sm border border-border-light dark:border-border-dark">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Search */}
        <div className="md:col-span-4 lg:col-span-5 relative">
          <label className="block text-xs font-semibold text-[#647587] dark:text-[#94a3b8] mb-1.5 uppercase tracking-wide">
            Tìm kiếm
          </label>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#94a3b8]">
              search
            </span>
            <input
              className="w-full h-10 pl-10 pr-4 rounded-lg border border-border-light dark:border-border-dark bg-white dark:bg-[#1a1d21] text-sm text-[#111417] dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
              placeholder="Nhập tên, mã thợ hoặc SĐT..."
              type="text"
              name="search"
              value={filters.search}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Profession Filter */}
        <div className="md:col-span-3 lg:col-span-2">
          <label className="block text-xs font-semibold text-[#647587] dark:text-[#94a3b8] mb-1.5 uppercase tracking-wide">
            Nghề nghiệp
          </label>
          <select
            className="w-full h-10 pl-3 pr-8 rounded-lg border border-border-light dark:border-border-dark bg-white dark:bg-[#1a1d21] text-sm text-[#111417] dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm cursor-pointer appearance-none"
            name="profession"
            value={filters.profession}
            onChange={handleChange}
            style={{
              backgroundImage: `url('data:image/svg+xml;charset=utf-8,%3Csvg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20"%3E%3Cpath stroke="%236b7280" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="m6 8 4 4 4-4"/%3E%3C/svg%3E')`,
              backgroundPosition: 'right 0.5rem center',
              backgroundRepeat: 'no-repeat',
              backgroundSize: '1.25rem 1.25rem',
              paddingRight: '2rem',
            }}
          >
            <option value="">Tất cả</option>
            <option value="dien">Thợ điện</option>
            <option value="nuoc">Thợ nước</option>
            <option value="lanh">Điện lạnh</option>
            <option value="vesinh">Vệ sinh</option>
          </select>
        </div>

        {/* Region Filter */}
        <div className="md:col-span-3 lg:col-span-2">
          <label className="block text-xs font-semibold text-[#647587] dark:text-[#94a3b8] mb-1.5 uppercase tracking-wide">
            Khu vực
          </label>
          <select
            className="w-full h-10 pl-3 pr-8 rounded-lg border border-border-light dark:border-border-dark bg-white dark:bg-[#1a1d21] text-sm text-[#111417] dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm cursor-pointer appearance-none"
            name="region"
            value={filters.region}
            onChange={handleChange}
            style={{
              backgroundImage: `url('data:image/svg+xml;charset=utf-8,%3Csvg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20"%3E%3Cpath stroke="%236b7280" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="m6 8 4 4 4-4"/%3E%3C/svg%3E')`,
              backgroundPosition: 'right 0.5rem center',
              backgroundRepeat: 'no-repeat',
              backgroundSize: '1.25rem 1.25rem',
              paddingRight: '2rem',
            }}
          >
            <option value="">Toàn quốc</option>
            <option value="hn">Hà Nội</option>
            <option value="hcm">TP. HCM</option>
            <option value="dn">Đà Nẵng</option>
          </select>
        </div>

        {/* Status Filter */}
        <div className="md:col-span-2 lg:col-span-3">
          <label className="block text-xs font-semibold text-[#647587] dark:text-[#94a3b8] mb-1.5 uppercase tracking-wide">
            Trạng thái
          </label>
          <select
            className="w-full h-10 pl-3 pr-8 rounded-lg border border-border-light dark:border-border-dark bg-white dark:bg-[#1a1d21] text-sm text-[#111417] dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm cursor-pointer appearance-none"
            name="status"
            value={filters.status}
            onChange={handleChange}
            style={{
              backgroundImage: `url('data:image/svg+xml;charset=utf-8,%3Csvg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20"%3E%3Cpath stroke="%236b7280" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="m6 8 4 4 4-4"/%3E%3C/svg%3E')`,
              backgroundPosition: 'right 0.5rem center',
              backgroundRepeat: 'no-repeat',
              backgroundSize: '1.25rem 1.25rem',
              paddingRight: '2rem',
            }}
          >
            <option value="">Tất cả</option>
            <option value="active">Đang hoạt động</option>
            <option value="pending">Chờ duyệt</option>
            <option value="locked">Bị khóa</option>
          </select>
        </div>
      </div>
    </div>
  );
}
