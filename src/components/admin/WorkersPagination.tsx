'use client';

import { useState } from 'react';

export default function WorkersPagination() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 25;
  const itemsPerPage = 10;
  const totalItems = 248;
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  const getPaginationPages = () => {
    const pages: (number | string)[] = [];
    const maxPagesToShow = 5;

    if (totalPages <= maxPagesToShow) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);

      if (currentPage > 3) {
        pages.push('...');
      }

      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (currentPage < totalPages - 2) {
        pages.push('...');
      }

      pages.push(totalPages);
    }

    return pages;
  };

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between p-4 border-t border-border-light dark:border-border-dark bg-slate-50 dark:bg-[#1e2329]">
      {/* Info Text */}
      <div className="text-xs sm:text-sm text-[#647587] dark:text-[#94a3b8] font-medium">
        Hiển thị{' '}
        <span className="font-bold text-[#111417] dark:text-white">
          {startItem}–{endItem}
        </span>{' '}
        trong{' '}
        <span className="font-bold text-[#111417] dark:text-white">{totalItems}</span> kết
        quả
      </div>

      {/* Pagination Controls */}
      <div className="flex items-center gap-1">
        {/* Previous Button */}
        <button
          onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
          disabled={currentPage === 1}
          className="h-8 w-8 flex items-center justify-center rounded-lg border border-border-light dark:border-border-dark hover:bg-white dark:hover:bg-[#2c3036] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          aria-label="Previous page"
        >
          <span className="material-symbols-outlined text-[20px]">
            navigate_before
          </span>
        </button>

        {/* Page Numbers */}
        {getPaginationPages().map((page, index) => (
          <div key={index}>
            {page === '...' ? (
              <span className="px-2 text-[#647587] dark:text-[#94a3b8]">…</span>
            ) : (
              <button
                onClick={() => setCurrentPage(page as number)}
                className={`h-8 w-8 flex items-center justify-center rounded-lg font-medium text-sm transition-all ${
                  currentPage === page
                    ? 'bg-primary text-white font-semibold shadow-sm'
                    : 'border border-border-light dark:border-border-dark text-[#111417] dark:text-white hover:bg-white dark:hover:bg-[#2c3036]'
                }`}
              >
                {page}
              </button>
            )}
          </div>
        ))}

        {/* Next Button */}
        <button
          onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
          disabled={currentPage === totalPages}
          className="h-8 w-8 flex items-center justify-center rounded-lg border border-border-light dark:border-border-dark hover:bg-white dark:hover:bg-[#2c3036] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          aria-label="Next page"
        >
          <span className="material-symbols-outlined text-[20px]">
            navigate_next
          </span>
        </button>
      </div>
    </div>
  );
}
