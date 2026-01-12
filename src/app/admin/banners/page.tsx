import type { Metadata } from 'next';
import BannerTable from '@/components/admin/BannerTable';
import BannerCreateForm from '@/components/admin/BannerCreateForm';

export const metadata: Metadata = {
  title: 'Quản lý Banner - Admin',
};

export default function BannersPage() {
  return (
    <div className="flex-1 overflow-hidden p-6 pt-2">
      <div className="flex flex-col lg:flex-row h-full gap-6">
        <BannerTable />
        <BannerCreateForm />
      </div>
    </div>
  );
}
