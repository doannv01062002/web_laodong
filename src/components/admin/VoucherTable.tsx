'use client';

import { useState } from 'react';

interface Voucher {
  id: string;
  code: string;
  status: 'active' | 'expired';
  discount: string;
  discountType: 'percentage' | 'fixed';
  target: string;
  used: number;
  max: number | null;
  expiry: string;
}

export default function VoucherTable() {
  const [searchQuery, setSearchQuery] = useState('');

  const vouchers: Voucher[] = [
    {
      id: '1',
      code: 'SUMMER2024',
      status: 'active',
      discount: '20',
      discountType: 'percentage',
      target: 'Chủ nhà mới',
      used: 45,
      max: 100,
      expiry: '15/08/2024',
    },
    {
      id: '2',
      code: 'WELCOME50',
      status: 'active',
      discount: '50k',
      discountType: 'fixed',
      target: 'Thợ xuất sắc',
      used: 892,
      max: null,
      expiry: '31/12/2024',
    },
    {
      id: '3',
      code: 'TET2023',
      status: 'expired',
      discount: '15',
      discountType: 'percentage',
      target: 'Tất cả',
      used: 1200,
      max: 1200,
      expiry: '01/02/2023',
    },
  ];

  const getStatusBadge = (status: string) => {
    if (status === 'active') {
      return (
        <span className="text-xs text-green-600 flex items-center gap-1 mt-1">
          <span className="size-1.5 rounded-full bg-green-500"></span>
          Đang chạy
        </span>
      );
    }
    return (
      <span className="text-xs text-[#647587] flex items-center gap-1 mt-1">
        <span className="size-1.5 rounded-full bg-gray-400"></span>
        Hết hạn
      </span>
    );
  };

  const getDiscountBadge = (discount: string, type: string) => {
    if (type === 'percentage') {
      return (
        <span className="inline-block bg-blue-50 dark:bg-blue-900/30 text-[#1f8aad] dark:text-blue-300 text-xs font-bold px-2.5 py-1 rounded-md border border-blue-100 dark:border-blue-800">
          -{discount}%
        </span>
      );
    }
    return (
      <span className="inline-block bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-300 text-xs font-bold px-2.5 py-1 rounded-md border border-orange-100 dark:border-orange-800">
        -{discount}
      </span>
    );
  };

  const getTargetBadge = (target: string) => {
    const colors: Record<string, string> = {
      'Chủ nhà mới': 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300',
      'Thợ xuất sắc': 'bg-purple-100 dark:bg-purple-900/40 text-purple-800 dark:text-purple-300',
      'Tất cả': 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300',
    };

    return (
      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${colors[target] || colors['Tất cả']}`}>
        {target}
      </span>
    );
  };

  return (
    <div className="flex-1 w-full bg-white dark:bg-[#2a2d31] rounded-2xl border border-[#e8f0f2] dark:border-gray-800 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.05)] overflow-hidden flex flex-col">
      {/* Table Toolbar */}
      <div className="p-5 border-b border-[#e8f0f2] dark:border-gray-800 flex flex-wrap gap-4 items-center justify-between">
        <div className="relative flex-1 min-w-[200px] max-w-md">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#647587]">
            <span className="material-symbols-outlined text-[20px]">search</span>
          </span>
          <input
            className="w-full pl-10 pr-4 py-2.5 bg-[#f8fbfb] dark:bg-gray-800 border-transparent focus:border-[#1f8aad]/50 focus:bg-white dark:focus:bg-gray-900 rounded-lg text-sm transition-all outline-none ring-0 placeholder:text-gray-400"
            placeholder="Tìm theo tên mã, ID..."
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-2 text-sm font-medium text-[#647587] hover:text-[#0f171a] dark:hover:text-white bg-transparent hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg flex items-center gap-2 transition-colors">
            <span className="material-symbols-outlined text-[18px]">filter_list</span>
            Lọc
          </button>
          <button className="px-3 py-2 text-sm font-medium text-[#647587] hover:text-[#0f171a] dark:hover:text-white bg-transparent hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg flex items-center gap-2 transition-colors">
            <span className="material-symbols-outlined text-[18px]">sort</span>
            Sắp xếp
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#f8fbfb] dark:bg-gray-800/50 border-b border-[#e8f0f2] dark:border-gray-800">
              <th className="py-4 px-6 text-xs font-bold text-[#647587] uppercase tracking-wider">
                Mã voucher
              </th>
              <th className="py-4 px-6 text-xs font-bold text-[#647587] uppercase tracking-wider">
                Mức giảm
              </th>
              <th className="py-4 px-6 text-xs font-bold text-[#647587] uppercase tracking-wider">
                Đối tượng
              </th>
              <th className="py-4 px-6 text-xs font-bold text-[#647587] uppercase tracking-wider w-48">
                Lượt dùng
              </th>
              <th className="py-4 px-6 text-xs font-bold text-[#647587] uppercase tracking-wider">
                Hết hạn
              </th>
              <th className="py-4 px-6 text-xs font-bold text-[#647587] uppercase tracking-wider text-right">
                Thao tác
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e8f0f2] dark:divide-gray-800">
            {vouchers.map((voucher) => {
              const usagePercent = voucher.max ? (voucher.used / voucher.max) * 100 : 75;
              const isExpired = voucher.status === 'expired';

              return (
                <tr
                  key={voucher.id}
                  className={`group hover:bg-[#f3f6f8] dark:hover:bg-gray-800/50 transition-colors cursor-pointer ${
                    isExpired ? 'bg-gray-50/50 dark:bg-gray-900/20 opacity-75 hover:opacity-100' : ''
                  }`}
                >
                  <td className="py-4 px-6">
                    <div className="flex flex-col">
                      <span className={`font-bold text-[#0f171a] dark:text-white font-mono text-sm ${isExpired ? 'line-through decoration-gray-400' : ''}`}>
                        {voucher.code}
                      </span>
                      {getStatusBadge(voucher.status)}
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    {isExpired ? (
                      <span className="inline-block bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs font-bold px-2.5 py-1 rounded-md border border-gray-200 dark:border-gray-700">
                        -{voucher.discount}%
                      </span>
                    ) : (
                      getDiscountBadge(voucher.discount, voucher.discountType)
                    )}
                  </td>
                  <td className="py-4 px-6">
                    {getTargetBadge(voucher.target)}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex justify-between text-xs text-[#647587]">
                        <span>{voucher.used} đã dùng</span>
                        <span>{voucher.max ? voucher.max : '∞'}</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 overflow-hidden">
                        <div
                          className={`h-1.5 rounded-full ${isExpired ? 'bg-gray-400' : 'bg-[#1f8aad]'}`}
                          style={{ width: `${Math.min(usagePercent, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-sm text-[#0f171a] dark:text-gray-300">
                      {voucher.expiry}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    {isExpired ? (
                      <button className="text-[#647587] hover:text-[#1f8aad] p-1.5 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                        <span className="material-symbols-outlined text-[20px]">visibility</span>
                      </button>
                    ) : (
                      <>
                        <button className="text-[#647587] hover:text-[#1f8aad] p-1.5 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                          <span className="material-symbols-outlined text-[20px]">edit</span>
                        </button>
                        <button className="text-[#647587] hover:text-red-600 p-1.5 rounded-md hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                          <span className="material-symbols-outlined text-[20px]">delete</span>
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="p-4 border-t border-[#e8f0f2] dark:border-gray-800 flex items-center justify-between">
        <span className="text-xs text-[#647587]">Hiển thị 1-10 trên 150</span>
        <div className="flex gap-1">
          <button className="size-8 flex items-center justify-center rounded-lg border border-[#e8f0f2] dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-[#647587] disabled:opacity-50">
            <span className="material-symbols-outlined text-[18px]">chevron_left</span>
          </button>
          <button className="size-8 flex items-center justify-center rounded-lg bg-[#1f8aad] text-white shadow-sm font-medium text-xs">
            1
          </button>
          <button className="size-8 flex items-center justify-center rounded-lg border border-[#e8f0f2] dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-[#647587] font-medium text-xs">
            2
          </button>
          <button className="size-8 flex items-center justify-center rounded-lg border border-[#e8f0f2] dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-[#647587] disabled:opacity-50">
            <span className="material-symbols-outlined text-[18px]">chevron_right</span>
          </button>
        </div>
      </div>
    </div>
  );
}
