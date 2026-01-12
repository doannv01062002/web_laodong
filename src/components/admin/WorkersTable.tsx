'use client';

import { useState } from 'react';
import Link from 'next/link';
import WorkersPagination from './WorkersPagination';

interface Worker {
  id: string;
  name: string;
  email: string;
  profession: string;
  region: string;
  status: 'active' | 'pending' | 'locked';
  verified: boolean;
  walletBalance: string;
  orders: number;
  rating: number;
  avatar: string;
}

const workers: Worker[] = [
  {
    id: '#WK-8921',
    name: 'Nguyễn Văn Tùng',
    email: 'tung.nv@email.com',
    profession: 'Thợ điện',
    region: 'Hà Nội',
    status: 'active',
    verified: true,
    walletBalance: '2.500.000 ₫',
    orders: 142,
    rating: 4.9,
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuABBTPvNau1YbrhtSLU3fYuv5gkhyR4RIXOUx7B_MSLTOV3Jzod4ihK4yRDz8-Ymh1vvX0PF5SgTJpxbvjtk_seJQzZToiK2uTLG_Ahot23q98ZwLwTd7T1OwUw9-dls3qbIn2ZemIAZVER8IP7imbo8N8zOT-GmX5hsd1i9TmsG1ErCYjq4uqtZ1KVjTCo3M45jeDou9cPI3bK-KeauWNMEp_jczG61Vxfb84DBUksmFveUuWQOHFEXnUt4Qfi5Pj2i91d-IiZuXg',
  },
  {
    id: '#WK-8922',
    name: 'Trần Thị Mai',
    email: 'mai.tran@email.com',
    profession: 'Vệ sinh công nghiệp',
    region: 'TP. HCM',
    status: 'pending',
    verified: false,
    walletBalance: '0 ₫',
    orders: 0,
    rating: 0,
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBLSnTS8u7xIR-3S0pgvuQBv5C8FhE2wwYAE7F5JzdD5iCjcJDTMeuXYJ1eDH_XLAEgIuoomoVywOdp7SbrS79FTkhAhftfFOoUe5eD6jw_4qzrFAq9r5JwXxIGlB1m_eLTv-i59YVqQiOuvLXjWr4KtatsYoAAVgmpixMU2YwoBhDt1hqHdL7Z13KwpLCcDnmmBI8mQgH180nmGpjikzaYbQAd-djMKeKhmeI1JdYG0L_9sLfGbqWHGrQKHYQTdAMJ2cm6y6wdJSY',
  },
  {
    id: '#WK-8904',
    name: 'Lê Văn Bình',
    email: 'binh.lv@email.com',
    profession: 'Sửa chữa điện lạnh',
    region: 'Đà Nẵng',
    status: 'locked',
    verified: true,
    walletBalance: '450.000 ₫',
    orders: 28,
    rating: 3.2,
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBI8w0-YA9zMBhuIkvi3EgRP7KMB6uRap0pqWFKcUvDjS-MAS3kCxidmvRPA-LqjuMiLzkW2iExn_gXmSlUqSnkawoptQ-SRtEdG7Bqpbq3hJhakmoTP6477Xg7nYL9fVIIrcneM7_Kczjscdt5OQFYlyQcfdR8S6s8mhyVsWzc06nkK3SCTiV3YvkUJcJqURJCVRX43Ip5na4-JATepy4eVkK5G0S1i-oFnXrVEagD8Bwx1tnrSzZI2VB45thj3LPcxucYc7TdO8c',
  },
  {
    id: '#WK-8876',
    name: 'Phạm Thị Hương',
    email: 'huong.pt@email.com',
    profession: 'Giúp việc nhà',
    region: 'Hà Nội',
    status: 'active',
    verified: true,
    walletBalance: '1.120.000 ₫',
    orders: 89,
    rating: 4.7,
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsv9_7LYZZiYgtlo9QsDYpJNcQUVa_Nz5pXLIdepwnu2VvAbeI0QjGrxZjcxG4fVzBIdUtTz6vl3mNZ3ypVC2bJsMkyuNPBJ1IYiafxBo9UEXoBXihq-9MnKz9kctHYdmSCVHY3XqO7Sd5oxHxX5SzGpGEHwBC-ZOjS66uNqGa560-dEZgrC482pw1QDLlKvdOrVrkLS9qqzN_SERAXr8iiLSZUW3xNoStIsPjTZX0acfJvryiOUdPPyFL99K_m2W4mma_tumyP4A',
  },
];

export default function WorkersTable() {
  const [selectedRows, setSelectedRows] = useState<string[]>([]);

  const toggleRow = (id: string) => {
    setSelectedRows((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    if (selectedRows.length === workers.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(workers.map((w) => w.id));
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return {
          bg: 'bg-green-50 dark:bg-green-500/10',
          text: 'text-green-700 dark:text-green-400',
          border: 'border-green-200 dark:border-green-500/20',
          icon: '●',
          label: 'Hoạt động',
        };
      case 'pending':
        return {
          bg: 'bg-orange-50 dark:bg-orange-500/10',
          text: 'text-orange-700 dark:text-orange-400',
          border: 'border-orange-200 dark:border-orange-500/20',
          icon: '●',
          label: 'Chờ duyệt',
        };
      case 'locked':
        return {
          bg: 'bg-red-50 dark:bg-red-500/10',
          text: 'text-red-700 dark:text-red-400',
          border: 'border-red-200 dark:border-red-500/20',
          icon: 'lock',
          label: 'Bị khóa',
        };
      default:
        return {};
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark rounded-xl shadow-sm border border-border-light dark:border-border-dark overflow-hidden flex flex-col">
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border-light dark:border-border-dark bg-slate-50 dark:bg-[#1e2329]">
              <th className="py-3 px-4 w-12 text-center">
                <input
                  className="rounded border-gray-300 text-primary focus:ring-primary dark:border-gray-600 dark:bg-gray-800"
                  type="checkbox"
                  checked={selectedRows.length === workers.length}
                  onChange={toggleAll}
                />
              </th>
              <th className="py-3 px-4 text-xs font-bold uppercase tracking-wider text-[#647587] dark:text-[#94a3b8] cursor-pointer hover:text-primary select-none group">
                Mã Thợ
                <span className="material-symbols-outlined align-middle text-[16px] opacity-0 group-hover:opacity-100 transition-opacity">
                  unfold_more
                </span>
              </th>
              <th className="py-3 px-4 text-xs font-bold uppercase tracking-wider text-[#647587] dark:text-[#94a3b8]">
                Họ và Tên
              </th>
              <th className="py-3 px-4 text-xs font-bold uppercase tracking-wider text-[#647587] dark:text-[#94a3b8]">
                Nghề nghiệp
              </th>
              <th className="py-3 px-4 text-xs font-bold uppercase tracking-wider text-[#647587] dark:text-[#94a3b8]">
                Trạng thái
              </th>
              <th className="py-3 px-4 text-xs font-bold uppercase tracking-wider text-[#647587] dark:text-[#94a3b8] text-right">
                Số dư ví
              </th>
              <th className="py-3 px-4 text-xs font-bold uppercase tracking-wider text-[#647587] dark:text-[#94a3b8] text-center">
                Đơn hàng
              </th>
              <th className="py-3 px-4 text-xs font-bold uppercase tracking-wider text-[#647587] dark:text-[#94a3b8] text-center">
                Đánh giá
              </th>
              <th className="py-3 px-4 w-20 text-xs font-bold uppercase tracking-wider text-[#647587] dark:text-[#94a3b8] text-right">
                Hành động
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-light dark:divide-border-dark">
            {workers.map((worker) => {
              const statusBadge = getStatusBadge(worker.status);
              return (
                <tr
                  key={worker.id}
                  className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                >
                  <td className="py-4 px-4 text-center">
                    <input
                      className="rounded border-gray-300 text-primary focus:ring-primary dark:border-gray-600 dark:bg-gray-800"
                      type="checkbox"
                      checked={selectedRows.includes(worker.id)}
                      onChange={() => toggleRow(worker.id)}
                    />
                  </td>
                  <td className="py-4 px-4 font-mono text-sm text-[#647587] dark:text-[#94a3b8]">
                    {worker.id}
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="size-10 rounded-full bg-gray-200 bg-cover bg-center shrink-0 border border-border-light dark:border-border-dark"
                        style={{ backgroundImage: `url('${worker.avatar}')` }}
                      />
                      <div className="flex flex-col">
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-semibold text-[#111417] dark:text-white">
                            {worker.name}
                          </span>
                          {worker.verified && (
                            <span
                              className="material-symbols-outlined text-[18px] text-primary"
                              title="Đã xác thực"
                            >
                              verified
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-[#647587] dark:text-[#94a3b8]">
                          {worker.email}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-sm text-[#111417] dark:text-white font-medium">
                      {worker.profession}
                    </span>
                    <p className="text-xs text-[#647587] dark:text-[#94a3b8] mt-0.5">
                      {worker.region}
                    </p>
                  </td>
                  <td className="py-4 px-4">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${statusBadge.bg} ${statusBadge.text} ${statusBadge.border}`}
                    >
                      {worker.status === 'active' && (
                        <span className="size-1.5 rounded-full bg-green-500 animate-pulse" />
                      )}
                      {worker.status === 'locked' && (
                        <span className="material-symbols-outlined text-[14px]">
                          lock
                        </span>
                      )}
                      {statusBadge.label}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <span className="text-sm font-mono font-medium text-[#111417] dark:text-white">
                      {worker.walletBalance}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className="text-sm font-medium text-[#111417] dark:text-white">
                      {worker.orders}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-center">
                    {worker.rating > 0 ? (
                      <div className="flex items-center justify-center gap-1">
                        <span
                          className="material-symbols-outlined text-[18px] text-yellow-500"
                          data-weight="fill"
                        >
                          star
                        </span>
                        <span className="text-sm font-bold text-[#111417] dark:text-white">
                          {worker.rating}
                        </span>
                      </div>
                    ) : (
                      <span className="text-sm text-[#647587] dark:text-[#94a3b8]">-</span>
                    )}
                  </td>
                  <td className="py-4 px-4 text-right">
                    <div className="flex items-center justify-end gap-1 opacity-60 group-hover:opacity-100 transition-opacity">
                      <Link
                        href={`/admin/users/workers/${worker.id}`}
                        className="size-8 flex items-center justify-center rounded-lg text-[#647587] hover:bg-white hover:text-primary hover:shadow-sm dark:hover:bg-[#2c3036] transition-all"
                        title="Xem chi tiết"
                      >
                        <span className="material-symbols-outlined text-[20px]">
                          visibility
                        </span>
                      </Link>
                      {worker.status === 'pending' ? (
                        <button
                          className="size-8 flex items-center justify-center rounded-lg text-[#647587] hover:bg-white hover:text-green-600 hover:shadow-sm dark:hover:bg-[#2c3036] transition-all"
                          title="Duyệt hồ sơ"
                        >
                          <span className="material-symbols-outlined text-[20px]">
                            check_circle
                          </span>
                        </button>
                      ) : worker.status === 'locked' ? (
                        <button
                          className="size-8 flex items-center justify-center rounded-lg text-[#647587] hover:bg-white hover:text-green-600 hover:shadow-sm dark:hover:bg-[#2c3036] transition-all"
                          title="Mở khóa"
                        >
                          <span className="material-symbols-outlined text-[20px]">
                            lock_open
                          </span>
                        </button>
                      ) : (
                        <button
                          className="size-8 flex items-center justify-center rounded-lg text-[#647587] hover:bg-white hover:text-red-500 hover:shadow-sm dark:hover:bg-[#2c3036] transition-all"
                          title="Khóa tài khoản"
                        >
                          <span className="material-symbols-outlined text-[20px]">
                            lock
                          </span>
                        </button>
                      )}
                      <button
                        className="size-8 flex items-center justify-center rounded-lg text-[#647587] hover:bg-white hover:text-primary hover:shadow-sm dark:hover:bg-[#2c3036] transition-all"
                        title="Gửi thông báo"
                      >
                        <span className="material-symbols-outlined text-[20px]">
                          send
                        </span>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <WorkersPagination />
    </div>
  );
}
