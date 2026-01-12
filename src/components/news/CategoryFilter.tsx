'use client';

import { useState } from 'react';

export default function CategoryFilter() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', label: 'Tất cả' },
    { id: 'experience', label: 'Kinh nghiệm nghề' },
    { id: 'tips', label: 'Mẹo tìm việc' },
    { id: 'warning', label: 'Cảnh báo lừa đảo' },
    { id: 'system', label: 'Tin hệ thống' },
  ];

  return (
    <div className="sticky top-16 z-40 bg-[#fdfdfc]/95 dark:bg-[#1b1c1d]/95 backdrop-blur-sm border-y border-gray-100 dark:border-gray-800 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Categories */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-bold transition-all ${
                  activeCategory === category.id
                    ? 'bg-[#5f8676] text-white shadow-sm hover:scale-105'
                    : 'bg-white dark:bg-[#242628] border border-gray-200 dark:border-gray-700 text-[#6b7b74] dark:text-gray-300 hover:border-[#5f8676] hover:text-[#5f8676]'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
          
          {/* Search */}
          <div className="relative w-full md:w-80 shrink-0">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
              <span className="material-symbols-outlined">search</span>
            </div>
            <input
              className="block w-full pl-10 pr-3 py-2.5 border-none rounded-lg bg-gray-100 dark:bg-gray-800 text-[#131615] dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-[#5f8676] focus:bg-white dark:focus:bg-[#242628] transition-all text-sm outline-none"
              placeholder="Tìm kiếm bài viết..."
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
