import type { Metadata } from 'next';
import VoucherStatsGrid from '@/components/admin/VoucherStatsGrid';
import VoucherTable from '@/components/admin/VoucherTable';
import VoucherCreateForm from '@/components/admin/VoucherCreateForm';

export const metadata: Metadata = {
  title: 'Quản lý mã giảm giá - Admin',
};

export default function VouchersPage() {
  return (
    <div className="flex-1 overflow-y-auto p-8 scroll-smooth">
      <div className="max-w-[1600px] mx-auto flex flex-col gap-8">
        {/* Page Heading & Stats */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap justify-between items-end gap-4">
            <div>
              <h2 className="font-heading text-3xl font-bold text-[#0f171a] dark:text-white tracking-tight mb-2">
                Quản lý mã giảm giá
              </h2>
              <p className="text-[#647587] dark:text-gray-400">
                Theo dõi hiệu suất và tạo các chiến dịch khuyến mãi mới.
              </p>
            </div>
            <div className="flex gap-3">
              <button className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center gap-2">
                <span className="material-symbols-outlined text-lg">download</span>
                Xuất báo cáo
              </button>
            </div>
          </div>
          
          <VoucherStatsGrid />
        </div>

        {/* Layout Split: Table vs Form */}
        <div className="flex flex-col xl:flex-row gap-6 items-start">
          <VoucherTable />
          <VoucherCreateForm />
        </div>
      </div>
    </div>
  );
}
