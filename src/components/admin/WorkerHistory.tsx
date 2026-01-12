'use client';

import { useState } from 'react';

interface Job {
  id: string;
  code: string;
  service: string;
  customer: string;
  date: string;
  status: 'completed' | 'cancelled' | 'processing';
  income: string;
  rating: number | null;
}

const jobs: Job[] = [
  {
    id: '1',
    code: '#JOB8821',
    service: 'Vệ sinh máy lạnh',
    customer: 'Chị Lan',
    date: '20/10/2023',
    status: 'completed',
    income: '500.000đ',
    rating: 5.0,
  },
  {
    id: '2',
    code: '#JOB8819',
    service: 'Sửa tủ lạnh',
    customer: 'Anh Tuấn',
    date: '18/10/2023',
    status: 'completed',
    income: '1.200.000đ',
    rating: 4.8,
  },
  {
    id: '3',
    code: '#JOB8815',
    service: 'Lắp đặt máy giặt',
    customer: 'Chị Mai',
    date: '15/10/2023',
    status: 'cancelled',
    income: '350.000đ',
    rating: null,
  },
  {
    id: '4',
    code: '#JOB8802',
    service: 'Bảo dưỡng định kỳ',
    customer: 'Cty ABC',
    date: '10/10/2023',
    status: 'processing',
    income: '2.500.000đ',
    rating: null,
  },
];

export default function WorkerHistory() {
  const [activeTab, setActiveTab] = useState<'history' | 'documents' | 'reviews'>('history');

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return {
          bg: 'bg-green-50 dark:bg-green-900/20',
          text: 'text-green-700 dark:text-green-400',
          border: 'border-green-100 dark:border-green-900/30',
          label: 'Hoàn thành',
        };
      case 'cancelled':
        return {
          bg: 'bg-red-50 dark:bg-red-900/20',
          text: 'text-red-700 dark:text-red-400',
          border: 'border-red-100 dark:border-red-900/30',
          label: 'Đã hủy',
        };
      case 'processing':
        return {
          bg: 'bg-blue-50 dark:bg-blue-900/20',
          text: 'text-blue-700 dark:text-blue-400',
          border: 'border-blue-100 dark:border-blue-900/30',
          label: 'Đang xử lý',
        };
      default:
        return {};
    }
  };

  return (
    <div className="bg-white dark:bg-[#22262a] rounded-xl shadow-sm border border-[#e5e7eb] dark:border-[#404854] flex flex-col min-h-[500px]">
      {/* Tabs Header */}
      <div className="flex items-center border-b border-[#e5e7eb] dark:border-[#404854] px-6 pt-2">
        <button
          onClick={() => setActiveTab('history')}
          className={`px-4 py-3 text-sm font-medium flex items-center gap-2 border-b-2 -mb-px transition-all ${
            activeTab === 'history'
              ? 'text-primary border-primary'
              : 'text-[#647587] dark:text-[#94a3b8] border-transparent hover:text-[#374151] dark:hover:text-[#d1d5db] hover:border-[#d0d5dd]'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">history</span>
          Lịch sử làm việc
        </button>
        <button
          onClick={() => setActiveTab('documents')}
          className={`px-4 py-3 text-sm font-medium flex items-center gap-2 border-b-2 -mb-px transition-all ${
            activeTab === 'documents'
              ? 'text-primary border-primary'
              : 'text-[#647587] dark:text-[#94a3b8] border-transparent hover:text-[#374151] dark:hover:text-[#d1d5db] hover:border-[#d0d5dd]'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">folder_open</span>
          Hồ sơ & KYC
        </button>
        <button
          onClick={() => setActiveTab('reviews')}
          className={`px-4 py-3 text-sm font-medium flex items-center gap-2 border-b-2 -mb-px transition-all ${
            activeTab === 'reviews'
              ? 'text-primary border-primary'
              : 'text-[#647587] dark:text-[#94a3b8] border-transparent hover:text-[#374151] dark:hover:text-[#d1d5db] hover:border-[#d0d5dd]'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">reviews</span>
          Đánh giá (140)
        </button>
      </div>

      {/* Tab Content */}
      <div className="p-6">
        {activeTab === 'history' && (
          <>
            {/* Filters */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="relative max-w-xs">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9ca3af] material-symbols-outlined text-[18px]">
                  search
                </span>
                <input
                  className="pl-9 pr-4 py-2 text-sm border border-[#d0d5dd] dark:border-[#3f4652] rounded-lg bg-[#f3f4f6] dark:bg-[#2c3036] text-[#111417] dark:text-white focus:ring-1 focus:ring-primary focus:border-primary w-full"
                  placeholder="Tìm theo mã job, khách hàng..."
                  type="text"
                />
              </div>
              <div className="flex items-center gap-2">
                <button className="px-3 py-2 text-xs font-medium bg-white dark:bg-[#1a1d21] border border-[#d0d5dd] dark:border-[#3f4652] rounded-lg text-[#4b5563] dark:text-[#b5bcc7] flex items-center gap-1 hover:bg-[#f3f4f6] dark:hover:bg-[#2c3036] transition-colors">
                  <span className="material-symbols-outlined text-[16px]">filter_list</span>
                  Lọc
                </button>
                <button className="px-3 py-2 text-xs font-medium bg-white dark:bg-[#1a1d21] border border-[#d0d5dd] dark:border-[#3f4652] rounded-lg text-[#4b5563] dark:text-[#b5bcc7] flex items-center gap-1 hover:bg-[#f3f4f6] dark:hover:bg-[#2c3036] transition-colors">
                  <span className="material-symbols-outlined text-[16px]">calendar_month</span>
                  Tháng 10/2023
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto rounded-lg border border-[#e5e7eb] dark:border-[#404854]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#f9fafb] dark:bg-[#2c3036] text-xs uppercase text-[#647587] dark:text-[#94a3b8] font-semibold tracking-wider">
                    <th className="px-4 py-3">Mã việc</th>
                    <th className="px-4 py-3">Dịch vụ</th>
                    <th className="px-4 py-3">Khách hàng</th>
                    <th className="px-4 py-3">Ngày làm</th>
                    <th className="px-4 py-3">Trạng thái</th>
                    <th className="px-4 py-3 text-right">Thu nhập</th>
                    <th className="px-4 py-3 text-center">Đánh giá</th>
                    <th className="px-4 py-3"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e5e7eb] dark:divide-[#404854] text-sm">
                  {jobs.map((job) => {
                    const statusBadge = getStatusBadge(job.status);
                    return (
                      <tr
                        key={job.id}
                        className="group hover:bg-[#f9fafb] dark:hover:bg-[#2c3036]/50 transition-colors"
                      >
                        <td className="px-4 py-3 font-medium text-primary">
                          <a href="#" className="hover:underline">
                            {job.code}
                          </a>
                        </td>
                        <td className="px-4 py-3 text-[#111417] dark:text-white">{job.service}</td>
                        <td className="px-4 py-3 text-[#4b5563] dark:text-[#b5bcc7]">{job.customer}</td>
                        <td className="px-4 py-3 text-[#647587] dark:text-[#94a3b8]">{job.date}</td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium border ${statusBadge.bg} ${statusBadge.text} ${statusBadge.border}`}
                          >
                            {statusBadge.label}
                          </span>
                        </td>
                        <td
                          className={`px-4 py-3 text-right font-medium ${
                            job.status === 'cancelled'
                              ? 'text-[#9ca3af] line-through'
                              : 'text-[#111417] dark:text-white'
                          }`}
                        >
                          {job.income}
                        </td>
                        <td className="px-4 py-3 text-center">
                          {job.rating ? (
                            <div className="inline-flex items-center bg-yellow-50 dark:bg-yellow-900/20 px-1.5 py-0.5 rounded text-yellow-700 dark:text-yellow-500 text-xs font-bold gap-1">
                              {job.rating.toFixed(1)}
                              <span
                                className="material-symbols-outlined text-[12px]"
                                style={{ fontVariationSettings: '"FILL" 1' }}
                              >
                                star
                              </span>
                            </div>
                          ) : (
                            <span className="text-[#9ca3af] text-xs">
                              {job.status === 'processing' ? 'Chờ đánh giá' : '-'}
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button className="text-[#9ca3af] hover:text-primary transition-colors">
                            <span className="material-symbols-outlined text-[20px]">more_vert</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between mt-4">
              <p className="text-xs text-[#647587] dark:text-[#94a3b8]">Hiển thị 1-4 trong 142 kết quả</p>
              <div className="flex gap-1">
                <button className="size-8 flex items-center justify-center rounded border border-[#d0d5dd] dark:border-[#3f4652] text-[#647587] hover:bg-[#f3f4f6] dark:hover:bg-[#2c3036] disabled:opacity-50 transition-colors">
                  <span className="material-symbols-outlined text-[16px]">chevron_left</span>
                </button>
                <button className="size-8 flex items-center justify-center rounded bg-primary text-white text-sm font-medium">
                  1
                </button>
                <button className="size-8 flex items-center justify-center rounded border border-[#d0d5dd] dark:border-[#3f4652] text-[#4b5563] dark:text-[#b5bcc7] hover:bg-[#f3f4f6] dark:hover:bg-[#2c3036] text-sm font-medium transition-colors">
                  2
                </button>
                <button className="size-8 flex items-center justify-center rounded border border-[#d0d5dd] dark:border-[#3f4652] text-[#4b5563] dark:text-[#b5bcc7] hover:bg-[#f3f4f6] dark:hover:bg-[#2c3036] text-sm font-medium transition-colors">
                  3
                </button>
                <button className="size-8 flex items-center justify-center rounded border border-[#d0d5dd] dark:border-[#3f4652] text-[#647587] hover:bg-[#f3f4f6] dark:hover:bg-[#2c3036] transition-colors">
                  <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                </button>
              </div>
            </div>
          </>
        )}

        {activeTab === 'documents' && (
          <div className="text-center py-12">
            <span className="material-symbols-outlined text-[48px] text-[#9ca3af]">folder_open</span>
            <p className="text-[#647587] dark:text-[#94a3b8] mt-2">Nội dung hồ sơ & KYC sẽ được hiển thị tại đây</p>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="text-center py-12">
            <span className="material-symbols-outlined text-[48px] text-[#9ca3af]">reviews</span>
            <p className="text-[#647587] dark:text-[#94a3b8] mt-2">Danh sách đánh giá sẽ được hiển thị tại đây</p>
          </div>
        )}
      </div>
    </div>
  );
}
