import { Metadata } from 'next';
import LandlordsHeader from '@/components/admin/LandlordsHeader';
import LandlordsFilters from '@/components/admin/LandlordsFilters';
import LandlordsTable from '@/components/admin/LandlordsTable';

export const metadata: Metadata = {
  title: 'Danh sách Chủ nhà - Admin',
};

export default function LandlordsPage() {
  return (
    <div className="max-w-7xl mx-auto flex flex-col gap-6">
      <LandlordsHeader />
      <LandlordsFilters />
      <LandlordsTable />
    </div>
  );
}
