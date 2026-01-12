'use client';

import { useState } from 'react';

export default function LandlordsPagination() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 92;
  const itemsPerPage = 5;
  const totalItems = 458;
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className="px-6 py-4 border-t border-[#e5e7eb] dark:border-[#404854] bg-[#f9fafb] dark:bg-[#2c3036] flex flex-col sm:flex-row items-center justify-between gap-4">
      <p className="text-sm text-[#647587] dark:text-[#94a3b8]">
        Hiển thị
        <span className="font-medium text-[#111417] dark:text-white"> {startItem}</span>
        đến
        <span className="font-medium text-[#111417] dark:text-white"> {endItem}</span>
        của
        <span className="font-medium text-[#111417] dark:text-white"> {totalItems}</span>
        chủ nhà
      </p>

      <div className="flex items-center gap-2">
        <button
          onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
          disabled={currentPage === 1}
          className="px-3 py-1.5 text-sm rounded border border-[#d0d5dd] dark:border-[#505666] text-[#647587] dark:text-[#94a3b8] hover:bg-white dark:hover:bg-[#3f4652] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Trước
        </button>

        <div className="flex items-center gap-1">
          {[1, 2, 3].map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`h-8 w-8 rounded flex items-center justify-center text-sm font-medium transition-all ${
                currentPage === page
                  ? 'bg-[#1b7898] text-white shadow-sm'
                  : 'text-[#4b5563] dark:text-[#b5bcc7] hover:bg-[#f3f4f6] dark:hover:bg-[#3f4652]'
              }`}
            >
              {page}
            </button>
          ))}

          <span className="text-[#9ca3af] px-1">...</span>

          <button
            onClick={() => setCurrentPage(92)}
            className={`h-8 w-8 rounded flex items-center justify-center text-sm font-medium transition-all ${
              currentPage === 92
                ? 'bg-[#1b7898] text-white shadow-sm'
                : 'text-[#4b5563] dark:text-[#b5bcc7] hover:bg-[#f3f4f6] dark:hover:bg-[#3f4652]'
            }`}
          >
            92
          </button>
        </div>

        <button
          onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
          disabled={currentPage === totalPages}
          className="px-3 py-1.5 text-sm rounded border border-[#d0d5dd] dark:border-[#505666] text-[#4b5563] dark:text-[#b5bcc7] hover:bg-white dark:hover:bg-[#3f4652] hover:shadow-sm disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Sau
        </button>
      </div>
    </div>
  );
}
