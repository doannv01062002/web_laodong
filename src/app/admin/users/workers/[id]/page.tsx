import { Metadata } from 'next';
import Link from 'next/link';
import WorkerProfileCard from '@/components/admin/WorkerProfileCard';
import WorkerQuickActions from '@/components/admin/WorkerQuickActions';
import WorkerStatsGrid from '@/components/admin/WorkerStatsGrid';
import WorkerHistory from '@/components/admin/WorkerHistory';

export const metadata: Metadata = {
  title: 'Chi tiết hồ sơ Thợ - Admin',
};

export default function WorkerDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm text-[#647587] dark:text-[#94a3b8]">
        <Link href="/admin/dashboard" className="hover:text-primary transition-colors">
          Dashboard
        </Link>
        <span className="material-symbols-outlined text-[16px]">chevron_right</span>
        <Link href="/admin/users/workers" className="hover:text-primary transition-colors">
          Quản lý thợ
        </Link>
        <span className="material-symbols-outlined text-[16px]">chevron_right</span>
        <span className="text-[#111417] dark:text-white font-medium">Chi tiết hồ sơ</span>
      </nav>

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-[#111417] dark:text-white tracking-tight">
            Nguyễn Văn A
          </h1>
          <p className="text-[#647587] dark:text-[#94a3b8] mt-1 flex items-center gap-2">
            <span>ID: #W-9921</span>
            <span className="size-1 rounded-full bg-[#d0d5dd] dark:bg-[#505666]"></span>
            <span>Tham gia: 12/05/2022</span>
          </p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white dark:bg-[#1a1d21] border border-[#d0d5dd] dark:border-[#3f4652] text-[#374151] dark:text-[#d1d5db] rounded-lg text-sm font-medium hover:bg-[#f3f4f6] dark:hover:bg-[#2c3036] transition-colors flex items-center gap-2 shadow-sm">
            <span className="material-symbols-outlined text-[18px]">edit</span>
            Chỉnh sửa
          </button>
          <button className="px-4 py-2 bg-white dark:bg-[#1a1d21] border border-[#d0d5dd] dark:border-[#3f4652] text-[#374151] dark:text-[#d1d5db] rounded-lg text-sm font-medium hover:bg-[#f3f4f6] dark:hover:bg-[#2c3036] transition-colors flex items-center gap-2 shadow-sm">
            <span className="material-symbols-outlined text-[18px]">download</span>
            Xuất hồ sơ
          </button>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-1 space-y-6">
          <WorkerProfileCard />
          <WorkerQuickActions />
        </div>

        {/* Right Column */}
        <div className="lg:col-span-2 space-y-6">
          <WorkerStatsGrid />
          <WorkerHistory />
        </div>
      </div>
    </div>
  );
}
