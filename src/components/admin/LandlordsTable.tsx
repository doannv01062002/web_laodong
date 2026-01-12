'use client';

import { useState } from 'react';
import Link from 'next/link';
import LandlordsPagination from './LandlordsPagination';

interface Landlord {
  id: string;
  code: string;
  name: string;
  phone: string;
  email: string;
  region: string;
  postings: number;
  totalSpent: string;
  trustScore: number;
  avatar: string;
  isHighSpender?: boolean;
  isLocked?: boolean;
}

const landlords: Landlord[] = [
  {
    id: '1',
    code: '#CN-8821',
    name: 'Trần Đình Hùng',
    phone: '0912345678',
    email: 'hung.tran@email.com',
    region: 'Hà Nội',
    postings: 8,
    totalSpent: '15.000.000đ',
    trustScore: 4.8,
    avatar: 'https://lh3.googleusercontent.com/a/default-user',
  },
  {
    id: '2',
    code: '#CN-8822',
    name: 'Lê Thị Huỳnh',
    phone: '0987654321',
    email: 'huynh.le@email.com',
    region: 'TP.HCM',
    postings: 12,
    totalSpent: '2.500.000đ',
    trustScore: 4.5,
    avatar: 'https://lh3.googleusercontent.com/a/default-user',
  },
  {
    id: '3',
    code: '#CN-8823',
    name: 'Phạm Văn Kiên',
    phone: '0901234567',
    email: 'kien.pham@email.com',
    region: 'Cần Thơ',
    postings: 24,
    totalSpent: '45.500.000đ',
    trustScore: 5.0,
    avatar: 'https://lh3.googleusercontent.com/a/default-user',
    isHighSpender: true,
  },
  {
    id: '4',
    code: '#CN-8824',
    name: 'Ngô Thị Hồng',
    phone: '0908765432',
    email: 'hong.ngo@email.com',
    region: 'Đà Nẵng',
    postings: 3,
    totalSpent: '500.000đ',
    trustScore: 3.5,
    avatar: 'https://lh3.googleusercontent.com/a/default-user',
    isLocked: true,
  },
  {
    id: '5',
    code: '#CN-8825',
    name: 'Vũ Minh Tuấn',
    phone: '0923456789',
    email: 'tuan.vu@email.com',
    region: 'Hải Phòng',
    postings: 15,
    totalSpent: '8.200.000đ',
    trustScore: 4.9,
    avatar: 'https://lh3.googleusercontent.com/a/default-user',
  },
];

export default function LandlordsTable() {
  const [selectedRows, setSelectedRows] = useState<string[]>([]);

  const toggleRow = (id: string) => {
    setSelectedRows((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    if (selectedRows.length === landlords.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(landlords.map((l) => l.id));
    }
  };

  const getTrustScoreBar = (score: number) => {
    if (score >= 4.5) return 'bg-green-500';
    if (score >= 3.5) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="bg-white dark:bg-[#22262a] rounded-xl border border-[#e5e7eb] dark:border-[#404854] shadow-sm overflow-hidden flex flex-col">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#f9fafb] dark:bg-[#2c3036] border-b border-[#e5e7eb] dark:border-[#404854]">
              <th className="px-6 py-4 text-xs font-bold text-[#647587] dark:text-[#94a3b8] uppercase tracking-wider w-32">
                Mã KH
              </th>
              <th className="px-6 py-4 text-xs font-bold text-[#647587] dark:text-[#94a3b8] uppercase tracking-wider min-w-[240px]">
                Thông tin chủ nhà
              </th>
              <th className="px-6 py-4 text-xs font-bold text-[#647587] dark:text-[#94a3b8] uppercase tracking-wider">
                Khu vực
              </th>
              <th className="px-6 py-4 text-xs font-bold text-[#647587] dark:text-[#94a3b8] uppercase tracking-wider text-center">
                Tin đăng
              </th>
              <th className="px-6 py-4 text-xs font-bold text-[#647587] dark:text-[#94a3b8] uppercase tracking-wider text-right">
                Tổng chi tiêu
              </th>
              <th className="px-6 py-4 text-xs font-bold text-[#647587] dark:text-[#94a3b8] uppercase tracking-wider w-40">
                Điểm uy tín
              </th>
              <th className="px-6 py-4 text-xs font-bold text-[#647587] dark:text-[#94a3b8] uppercase tracking-wider text-right sticky right-0 bg-[#f9fafb] dark:bg-[#2c3036] shadow-[-10px_0_20px_-10px_rgba(0,0,0,0.05)]">
                Hành động
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e5e7eb] dark:divide-[#404854]">
            {landlords.map((landlord) => (
              <tr
                key={landlord.id}
                className={`group transition-colors ${
                  landlord.isHighSpender
                    ? 'hover:bg-purple-50/30 dark:hover:bg-purple-900/10 bg-purple-50/30 dark:bg-purple-900/10'
                    : landlord.isLocked
                      ? 'hover:bg-red-50/30 dark:hover:bg-red-900/10 bg-slate-50 dark:bg-slate-900/50 opacity-70 hover:opacity-100'
                      : 'hover:bg-blue-50/30 dark:hover:bg-slate-800/50'
                }`}
              >
                <td className="px-6 py-4">
                  {landlord.isLocked ? (
                    <div className="flex flex-col gap-1">
                      <span className="font-mono text-sm text-[#647587] dark:text-[#94a3b8]">
                        {landlord.code}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400">
                        <span className="material-symbols-outlined text-sm">lock</span>
                        Bị khóa
                      </span>
                    </div>
                  ) : (
                    <span className="font-mono text-sm text-[#647587] dark:text-[#94a3b8]">
                      {landlord.code}
                    </span>
                  )}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="h-10 w-10 rounded-full bg-gray-200 bg-cover bg-center shrink-0 border border-[#e5e7eb] dark:border-[#404854]"
                      style={{ backgroundImage: `url('${landlord.avatar}')` }}
                    />
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold text-[#111417] dark:text-white">
                        {landlord.name}
                      </span>
                      <span className="text-xs text-[#647587] dark:text-[#94a3b8]">
                        {landlord.email}
                      </span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-[#4b5563] dark:text-[#b5bcc7]">
                  {landlord.region}
                </td>
                <td className="px-6 py-4 text-center">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#f3f4f6] dark:bg-[#3f4652] text-[#374151] dark:text-[#d1d5db]">
                    {landlord.postings}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className="text-sm font-bold text-[#1b7898]">
                    {landlord.totalSpent}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-lg text-yellow-400 icon-fill">star</span>
                    <span className="text-sm font-bold text-[#111417] dark:text-white">
                      {landlord.trustScore.toFixed(1)} <span className="text-[#647587] dark:text-[#94a3b8]">/</span> <span className="text-[#647587] dark:text-[#94a3b8]">5.0</span>
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-[#e5e7eb] dark:bg-[#404854] rounded-full mt-2 overflow-hidden">
                    <div
                      className={`h-full ${getTrustScoreBar(landlord.trustScore)}`}
                      style={{ width: `${(landlord.trustScore / 5) * 100}%` }}
                    />
                  </div>
                </td>
                <td className="px-6 py-4 sticky right-0 bg-white group-hover:bg-blue-50/30 dark:bg-[#22262a] dark:group-hover:bg-slate-800/50 shadow-[-10px_0_20px_-10px_rgba(0,0,0,0.05)]">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      href={`/admin/users/landlords/${landlord.id}`}
                      className="size-8 flex items-center justify-center rounded-lg text-[#647587] hover:bg-white hover:text-[#1b7898] hover:shadow-sm dark:hover:bg-[#2c3036] transition-all opacity-60 group-hover:opacity-100"
                      title="Xem chi tiết"
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        visibility
                      </span>
                    </Link>
                    <button className="size-8 flex items-center justify-center rounded-lg text-[#647587] hover:bg-white hover:text-[#1b7898] hover:shadow-sm dark:hover:bg-[#2c3036] transition-all opacity-60 group-hover:opacity-100" title="Khóa/Mở khóa">
                      <span className="material-symbols-outlined text-[20px]">
                        {landlord.isLocked ? 'lock_open' : 'lock'}
                      </span>
                    </button>
                    <button className="size-8 flex items-center justify-center rounded-lg text-[#647587] hover:bg-white hover:text-[#1b7898] hover:shadow-sm dark:hover:bg-[#2c3036] transition-all opacity-60 group-hover:opacity-100" title="Gửi tin nhắn">
                      <span className="material-symbols-outlined text-[20px]">
                        mail
                      </span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <LandlordsPagination />
    </div>
  );
}
