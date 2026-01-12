'use client';

import { useState } from 'react';

interface Job {
  id: string;
  code: string;
  title: string;
  date: string;
  budget: string;
  status: 'completed' | 'recruiting' | 'closed' | 'paused';
  paid: boolean | null;
}

const jobs: Job[] = [
  {
    id: '1',
    code: 'JOB_2214',
    title: 'Tuyển Senior React Native Dev',
    date: '15/10/2023',
    budget: '35.000.000đ',
    status: 'completed',
    paid: true,
  },
  {
    id: '2',
    code: 'JOB_2289',
    title: 'Thiết kế Landing Page Bất Động Sản',
    date: '20/10/2023',
    budget: '5.000.000đ',
    status: 'recruiting',
    paid: false,
  },
  {
    id: '3',
    code: 'JOB_2105',
    title: 'Viết content chuẩn SEO mảng du lịch',
    date: '01/09/2023',
    budget: '2.500.000đ',
    status: 'closed',
    paid: true,
  },
  {
    id: '4',
    code: 'JOB_2301',
    title: 'Lập trình PHP Laravel Backend',
    date: '22/10/2023',
    budget: '20.000.000đ',
    status: 'paused',
    paid: null,
  },
];

export default function LandlordJobHistory() {
  const [searchTerm, setSearchTerm] = useState('');

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return {
          bg: 'bg-green-100 dark:bg-green-900/30',
          text: 'text-green-700 dark:text-green-400',
          label: 'Hoàn thành',
        };
      case 'recruiting':
        return {
          bg: 'bg-blue-100 dark:bg-blue-900/30',
          text: 'text-blue-700 dark:text-blue-400',
          label: 'Đang tuyển',
        };
      case 'closed':
        return {
          bg: 'bg-gray-100 dark:bg-gray-700',
          text: 'text-gray-600 dark:text-gray-300',
          label: 'Đã đóng',
        };
      case 'paused':
        return {
          bg: 'bg-red-100 dark:bg-red-900/30',
          text: 'text-red-700 dark:text-red-400',
          label: 'Tạm dừng',
        };
      default:
        return {};
    }
  };

  const getPaymentIcon = (paid: boolean | null) => {
    if (paid === true) {
      return (
        <span className="material-symbols-outlined text-green-600 dark:text-green-400" title="Đã thanh toán">
          check_circle
        </span>
      );
    } else if (paid === false) {
      return (
        <span className="material-symbols-outlined text-gray-400" title="Chưa thanh toán">
          pending
        </span>
      );
    } else {
      return (
        <span className="material-symbols-outlined text-gray-400" title="N/A">
          horizontal_rule
        </span>
      );
    }
  };

  return (
    <div className="flex flex-col gap-4 mt-2">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-[#111417] dark:text-white">Lịch sử đăng tin</h3>
        <div className="flex gap-2">
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-[18px]">
              search
            </span>
            <input
              className="pl-9 pr-4 h-9 rounded-lg border border-[#e5e7eb] dark:border-[#404854] text-sm bg-white dark:bg-[#1a1d21] text-[#111417] dark:text-white focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all w-48 md:w-64"
              placeholder="Tìm kiếm tin đăng..."
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="h-9 w-9 flex items-center justify-center rounded-lg border border-[#e5e7eb] dark:border-[#404854] bg-white dark:bg-[#1a1d21] text-[#647587] dark:text-[#94a3b8] hover:text-primary hover:border-primary transition-colors">
            <span className="material-symbols-outlined text-[20px]">filter_list</span>
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-[#22262a] rounded-xl border border-[#e5e7eb] dark:border-[#404854] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#f6f8f7] dark:bg-[#2c3036] border-b border-[#e5e7eb] dark:border-[#404854] text-xs uppercase text-[#647587] dark:text-[#94a3b8] font-bold tracking-wider">
                <th className="px-6 py-4">Tên công việc</th>
                <th className="px-6 py-4">Ngày đăng</th>
                <th className="px-6 py-4">Ngân sách</th>
                <th className="px-6 py-4 text-center">Trạng thái</th>
                <th className="px-6 py-4 text-center">Thanh toán</th>
                <th className="px-6 py-4 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e5e7eb] dark:divide-[#404854] text-sm text-[#111417] dark:text-white">
              {jobs.map((job) => {
                const statusBadge = getStatusBadge(job.status);
                return (
                  <tr key={job.id} className="hover:bg-gray-50/80 dark:hover:bg-[#2c3036]/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="font-bold text-base">{job.title}</div>
                      <div className="text-[#647587] dark:text-[#94a3b8] text-xs mt-0.5">
                        ID: {job.code}
                      </div>
                    </td>
                    <td className="px-6 py-4 font-medium text-[#647587] dark:text-[#94a3b8]">
                      {job.date}
                    </td>
                    <td className="px-6 py-4 font-bold">{job.budget}</td>
                    <td className="px-6 py-4 text-center">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${statusBadge.bg} ${statusBadge.text}`}
                      >
                        {statusBadge.label}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">{getPaymentIcon(job.paid)}</td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-[#647587] dark:text-[#94a3b8] hover:text-primary p-2 rounded-full hover:bg-primary/10 transition-colors">
                        <span className="material-symbols-outlined text-[20px]">visibility</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="bg-[#f6f8f7] dark:bg-[#2c3036] px-6 py-4 border-t border-[#e5e7eb] dark:border-[#404854] flex items-center justify-between">
          <span className="text-sm text-[#647587] dark:text-[#94a3b8]">
            Hiển thị 4 trên 12 tin
          </span>
          <div className="flex gap-2">
            <button
              className="px-3 py-1 rounded border border-[#e5e7eb] dark:border-[#404854] bg-white dark:bg-[#1a1d21] text-sm font-medium text-[#647587] dark:text-[#94a3b8] hover:text-primary disabled:opacity-50"
              disabled
            >
              Trước
            </button>
            <button className="px-3 py-1 rounded border border-[#e5e7eb] dark:border-[#404854] bg-white dark:bg-[#1a1d21] text-sm font-medium text-[#647587] dark:text-[#94a3b8] hover:text-primary">
              Sau
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
