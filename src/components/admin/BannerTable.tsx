'use client';

import { useState } from 'react';

interface Banner {
  id: string;
  name: string;
  link: string;
  image: string;
  position: string;
  positionColor: string;
  startDate: string;
  endDate: string;
  duration: string;
  isActive: boolean;
  isExpired: boolean;
}

export default function BannerTable() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const banners: Banner[] = [
    {
      id: '1',
      name: 'Summer Sale 2024',
      link: '/collections/summer-sale',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=200&fit=crop',
      position: 'Trang chủ',
      positionColor: 'blue',
      startDate: '01/06',
      endDate: '30/06/2024',
      duration: '30 ngày',
      isActive: true,
      isExpired: false,
    },
    {
      id: '2',
      name: 'Khuyến mãi thành viên mới',
      link: '/signup-promo',
      image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=400&h=200&fit=crop',
      position: 'Trang tìm kiếm',
      positionColor: 'purple',
      startDate: '15/05',
      endDate: '15/08/2024',
      duration: '90 ngày',
      isActive: true,
      isExpired: false,
    },
    {
      id: '3',
      name: 'Black Friday 2023',
      link: '/black-friday',
      image: 'https://images.unsplash.com/photo-1607082349566-187342175e2f?w=400&h=200&fit=crop',
      position: 'Trang chủ',
      positionColor: 'slate',
      startDate: '20/11',
      endDate: '27/11/2023',
      duration: 'Đã hết hạn',
      isActive: false,
      isExpired: true,
    },
  ];

  const getPositionBadge = (position: string, color: string) => {
    const colors: Record<string, string> = {
      blue: 'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 border-blue-500',
      purple: 'bg-purple-50 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300 border-purple-500',
      slate: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 border-slate-400',
    };

    return (
      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium ${colors[color]}`}>
        <span className={`w-1.5 h-1.5 rounded-full bg-${color}-500`}></span>
        {position}
      </span>
    );
  };

  const handleToggle = (id: string) => {
    console.log('Toggle banner:', id);
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-white dark:bg-[#1a262d] rounded-2xl shadow-sm border border-[#e5e7eb] dark:border-[#2d3a42] overflow-hidden">
      {/* Toolbar */}
      <div className="p-4 border-b border-[#e5e7eb] dark:border-[#2d3a42] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-4 py-1.5 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${
              activeFilter === 'all'
                ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white'
                : 'bg-white dark:bg-transparent border border-[#e5e7eb] dark:border-[#2d3a42] text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            Tất cả
          </button>
          <button
            onClick={() => setActiveFilter('active')}
            className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              activeFilter === 'active'
                ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white'
                : 'bg-white dark:bg-transparent border border-[#e5e7eb] dark:border-[#2d3a42] text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            Đang hiển thị
          </button>
          <button
            onClick={() => setActiveFilter('expired')}
            className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              activeFilter === 'expired'
                ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white'
                : 'bg-white dark:bg-transparent border border-[#e5e7eb] dark:border-[#2d3a42] text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            Đã hết hạn
          </button>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <span className="material-symbols-outlined text-slate-400 text-[20px]">search</span>
          </span>
          <input
            className="block w-full pl-10 pr-3 py-2 border-none ring-1 ring-[#e5e7eb] dark:ring-[#2d3a42] rounded-lg leading-5 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1b7898] sm:text-sm transition-shadow"
            placeholder="Tìm banner..."
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-y-auto">
        <table className="min-w-full text-left border-collapse">
          <thead className="bg-slate-50 dark:bg-slate-800/50 sticky top-0 z-10">
            <tr>
              <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Banner
              </th>
              <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Vị trí
              </th>
              <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Thời gian
              </th>
              <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-center">
                Trạng thái
              </th>
              <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">
                Thao tác
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e5e7eb] dark:divide-[#2d3a42]">
            {banners.map((banner) => (
              <tr
                key={banner.id}
                className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group"
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-4">
                    <div
                      className={`h-14 w-24 shrink-0 rounded-lg bg-cover bg-center border border-[#e5e7eb] dark:border-[#2d3a42] ${
                        banner.isExpired ? 'grayscale opacity-70' : ''
                      }`}
                      style={{ backgroundImage: `url(${banner.image})` }}
                    ></div>
                    <div className="flex flex-col max-w-[200px]">
                      <span
                        className={`text-sm font-semibold truncate ${
                          banner.isExpired
                            ? 'text-slate-500 dark:text-slate-400'
                            : 'text-slate-900 dark:text-white'
                        }`}
                      >
                        {banner.name}
                      </span>
                      <span className="text-xs text-slate-500 truncate mt-0.5">
                        {banner.link}
                      </span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {getPositionBadge(banner.position, banner.positionColor)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div
                    className={`flex flex-col text-sm ${
                      banner.isExpired
                        ? 'text-slate-500 dark:text-slate-500'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <span>
                      {banner.startDate} - {banner.endDate}
                    </span>
                    <span className="text-xs text-slate-400">{banner.duration}</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <label className="inline-flex items-center cursor-pointer">
                    <input
                      checked={banner.isActive}
                      className="sr-only peer"
                      type="checkbox"
                      onChange={() => handleToggle(banner.id)}
                    />
                    <div className="relative w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-[#1b7898]"></div>
                  </label>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button className="text-slate-400 hover:text-[#1b7898] transition-colors p-1">
                    <span className="material-symbols-outlined text-[20px]">edit_square</span>
                  </button>
                  <button className="text-slate-400 hover:text-red-500 transition-colors p-1 ml-2">
                    <span className="material-symbols-outlined text-[20px]">delete</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="p-4 border-t border-[#e5e7eb] dark:border-[#2d3a42] flex items-center justify-between">
        <span className="text-xs text-slate-500">Hiển thị 1-3 của 12 kết quả</span>
        <div className="flex gap-1">
          <button className="w-8 h-8 flex items-center justify-center rounded-md border border-[#e5e7eb] dark:border-[#2d3a42] text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50">
            <span className="material-symbols-outlined text-[18px]">chevron_left</span>
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded-md border border-[#e5e7eb] dark:border-[#2d3a42] text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50">
            <span className="material-symbols-outlined text-[18px]">chevron_right</span>
          </button>
        </div>
      </div>
    </div>
  );
}
