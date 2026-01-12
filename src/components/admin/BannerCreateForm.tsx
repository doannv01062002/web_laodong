'use client';

import { useState } from 'react';

export default function BannerCreateForm() {
  const [bannerName, setBannerName] = useState('');
  const [bannerLink, setBannerLink] = useState('');
  const [position, setPosition] = useState('homepage');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [isActive, setIsActive] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Create banner:', {
      bannerName,
      bannerLink,
      position,
      startDate,
      endDate,
      isActive,
    });
  };

  return (
    <div className="w-full lg:w-96 flex-shrink-0 flex flex-col bg-white dark:bg-[#1a262d] rounded-2xl shadow-md border border-[#e5e7eb] dark:border-[#2d3a42] overflow-hidden">
      <div className="p-5 border-b border-[#e5e7eb] dark:border-[#2d3a42] bg-slate-50/50 dark:bg-slate-800/30">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <span className="material-symbols-outlined text-[#1b7898]">add_photo_alternate</span>
          Thêm Banner Mới
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 space-y-6">
        {/* Upload Area */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Hình ảnh Banner
          </label>
          <div className="relative border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer group">
            <div className="w-12 h-12 rounded-full bg-[#1b7898]/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-[#1b7898] text-[24px]">
                cloud_upload
              </span>
            </div>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Kéo thả hoặc{' '}
              <span className="text-[#1b7898] hover:underline">chọn file</span>
            </p>
            <p className="text-xs text-slate-500 mt-1">PNG, JPG, WEBP tối đa 5MB</p>
            <p className="text-[10px] text-slate-400 mt-2">
              Khuyên dùng: 1920x600px (Trang chủ)
            </p>
          </div>
        </div>

        {/* Info Fields */}
        <div className="space-y-4">
          <div>
            <label
              className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
              htmlFor="bannerName"
            >
              Tên Banner
            </label>
            <input
              className="block w-full rounded-lg border border-[#e5e7eb] dark:border-[#2d3a42] bg-[#f6f7f8] dark:bg-slate-800 shadow-sm focus:border-[#1b7898] focus:ring-[#1b7898] sm:text-sm h-10 px-3 outline-none"
              id="bannerName"
              placeholder="Ví dụ: Sale Mùa Hè 2024"
              type="text"
              value={bannerName}
              onChange={(e) => setBannerName(e.target.value)}
            />
          </div>

          <div>
            <label
              className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
              htmlFor="bannerLink"
            >
              Liên kết đích (URL)
            </label>
            <div className="relative rounded-md shadow-sm">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <span className="material-symbols-outlined text-slate-400 text-[18px]">
                  link
                </span>
              </div>
              <input
                className="block w-full rounded-lg border border-[#e5e7eb] dark:border-[#2d3a42] bg-[#f6f7f8] dark:bg-slate-800 shadow-sm focus:border-[#1b7898] focus:ring-[#1b7898] sm:text-sm h-10 pl-10 px-3 outline-none"
                id="bannerLink"
                placeholder="https://..."
                type="text"
                value={bannerLink}
                onChange={(e) => setBannerLink(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label
              className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
              htmlFor="bannerPos"
            >
              Vị trí hiển thị
            </label>
            <div className="relative">
              <select
                className="block w-full appearance-none rounded-lg border border-[#e5e7eb] dark:border-[#2d3a42] bg-[#f6f7f8] dark:bg-slate-800 shadow-sm focus:border-[#1b7898] focus:ring-[#1b7898] sm:text-sm h-10 px-3 pr-8 outline-none"
                id="bannerPos"
                value={position}
                onChange={(e) => setPosition(e.target.value)}
              >
                <option value="homepage">Trang chủ (Homepage)</option>
                <option value="search">Trang tìm kiếm (Search)</option>
                <option value="category">Trang danh mục (Category)</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
                <span className="material-symbols-outlined text-[20px]">expand_more</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Ngày bắt đầu
              </label>
              <input
                className="block w-full rounded-lg border border-[#e5e7eb] dark:border-[#2d3a42] bg-[#f6f7f8] dark:bg-slate-800 shadow-sm focus:border-[#1b7898] focus:ring-[#1b7898] sm:text-sm h-10 px-3 text-slate-500 outline-none"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Ngày kết thúc
              </label>
              <input
                className="block w-full rounded-lg border border-[#e5e7eb] dark:border-[#2d3a42] bg-[#f6f7f8] dark:bg-slate-800 shadow-sm focus:border-[#1b7898] focus:ring-[#1b7898] sm:text-sm h-10 px-3 text-slate-500 outline-none"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Kích hoạt ngay
            </span>
            <label className="inline-flex items-center cursor-pointer">
              <input
                checked={isActive}
                className="sr-only peer"
                type="checkbox"
                onChange={(e) => setIsActive(e.target.checked)}
              />
              <div className="relative w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-[#1b7898]"></div>
            </label>
          </div>
        </div>
      </form>

      {/* Footer Actions */}
      <div className="p-5 border-t border-[#e5e7eb] dark:border-[#2d3a42] bg-slate-50 dark:bg-slate-800/50 flex gap-3">
        <button
          type="button"
          className="flex-1 px-4 py-2.5 rounded-lg border border-[#e5e7eb] dark:border-[#2d3a42] text-slate-600 dark:text-slate-300 font-medium hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
        >
          Hủy
        </button>
        <button
          type="submit"
          className="flex-1 px-4 py-2.5 rounded-lg bg-[#1b7898] hover:bg-[#15607a] text-white font-medium shadow-sm transition-colors flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined text-[20px]">save</span>
          Lưu Banner
        </button>
      </div>
    </div>
  );
}
