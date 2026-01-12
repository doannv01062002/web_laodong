import { Metadata } from 'next';
import Link from 'next/link';
import LandlordProfileCard from '@/components/admin/LandlordProfileCard';
import LandlordTrustMetric from '@/components/admin/LandlordTrustMetric';
import LandlordStatsGrid from '@/components/admin/LandlordStatsGrid';
import LandlordJobHistory from '@/components/admin/LandlordJobHistory';

export const metadata: Metadata = {
  title: 'Chi tiết hồ sơ Chủ nhà - Admin',
};

export default function LandlordDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="max-w-[1200px] mx-auto flex flex-col gap-6 pb-12">
      {/* Breadcrumbs */}
      <div className="flex flex-wrap gap-2 text-sm font-medium">
        <Link href="/admin/dashboard" className="text-[#647587] dark:text-[#94a3b8] hover:text-primary transition-colors">
          Trang chủ
        </Link>
        <span className="text-[#647587] dark:text-[#94a3b8]">/</span>
        <Link href="/admin/users/landlords" className="text-[#647587] dark:text-[#94a3b8] hover:text-primary transition-colors">
          Quản lý chủ nhà
        </Link>
        <span className="text-[#647587] dark:text-[#94a3b8]">/</span>
        <span className="text-[#111417] dark:text-white">Chi tiết hồ sơ</span>
      </div>

      {/* Header & Quick Actions */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#111417] dark:text-white">
            Hồ sơ: Nguyễn Văn A
          </h2>
          <div className="flex items-center gap-3 text-[#647587] dark:text-[#94a3b8] text-sm md:text-base">
            <span className="bg-green-100 dark:bg-green-900/30 text-[#235c3b] dark:text-green-400 px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider border border-green-200 dark:border-green-900/30">
              Đang hoạt động
            </span>
            <span>ID: HOST_8829</span>
            <span className="w-1 h-1 rounded-full bg-current opacity-50"></span>
            <span>Tham gia: 12/01/2023</span>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 h-10 rounded-lg border border-[#d0d5dd] dark:border-[#3f4652] bg-white dark:bg-[#1a1d21] text-[#111417] dark:text-white font-bold text-sm hover:bg-[#f3f4f6] dark:hover:bg-[#2c3036] transition-colors shadow-sm">
            <span className="material-symbols-outlined text-[18px]">lock</span>
            <span>Khóa tài khoản</span>
          </button>
          <button className="flex items-center gap-2 px-4 h-10 rounded-lg bg-[#1b7898] text-white font-bold text-sm hover:bg-[#155e76] transition-colors shadow-md shadow-[#1b7898]/20">
            <span className="material-symbols-outlined text-[18px]">edit</span>
            <span>Chỉnh sửa</span>
          </button>
        </div>
      </div>

      {/* Top Grid: Profile & Trust Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <LandlordProfileCard />
        <LandlordTrustMetric />
      </div>

      {/* Secondary Stats Row */}
      <LandlordStatsGrid />

      {/* Job History Section */}
      <LandlordJobHistory />
    </div>
  );
}
