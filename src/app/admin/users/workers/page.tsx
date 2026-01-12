import WorkersHeader from '@/components/admin/WorkersHeader';
import WorkersFilters from '@/components/admin/WorkersFilters';
import WorkersTable from '@/components/admin/WorkersTable';

export const metadata = {
  title: 'Danh sách Thợ - Admin',
};

export default function WorkersPage() {
  return (
    <div className="max-w-[1200px] mx-auto flex flex-col gap-6">
      {/* Header */}
      <WorkersHeader />

      {/* Filters */}
      <WorkersFilters />

      {/* Table */}
      <WorkersTable />
    </div>
  );
}
