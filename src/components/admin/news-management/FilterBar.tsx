'use client';

import { useState } from 'react';

export default function FilterBar() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeStatus, setActiveStatus] = useState('all');

  const statusOptions = [
    { id: 'all', label: 'Tất cả' },
    { id: 'published', label: 'Đã xuất bản' },
    { id: 'draft', label: 'Bản nháp' },
    { id: 'hidden', label: 'Đã ẩn' },
  ];

  return (
    <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-border-light dark:border-gray-700 shadow-sm p-5 space-y-4">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary text-[20px]">
            search
          </span>
          <input
            className="w-full pl-12 pr-4 py-3 bg-background-light dark:bg-gray-800 border-transparent focus:bg-white dark:focus:bg-gray-700 focus:border-primary focus:ring-0 rounded-lg text-text-main dark:text-white placeholder-text-secondary transition-all font-medium"
            placeholder="Tìm kiếm theo tiêu đề bài viết..."
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-3 bg-background-light dark:bg-gray-800 border-transparent rounded-lg text-text-main dark:text-white font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition-all">
          <span className="material-symbols-outlined text-[20px]">tune</span>
          <span>Tất cả danh mục</span>
          <span className="material-symbols-outlined text-[18px] ml-auto">expand_more</span>
        </button>
      </div>
      
      <div className="flex flex-wrap items-center gap-2">
        <p className="text-sm font-medium text-text-secondary mr-2">Trạng thái:</p>
        {statusOptions.map((status) => (
          <button
            key={status.id}
            onClick={() => setActiveStatus(status.id)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
              activeStatus === status.id
                ? 'bg-primary/10 text-primary border border-primary/20'
                : 'bg-transparent text-text-secondary dark:text-gray-400 hover:text-primary hover:bg-primary/5 border border-transparent'
            }`}
          >
            {status.label}
          </button>
        ))}
      </div>
    </div>
  );
}
