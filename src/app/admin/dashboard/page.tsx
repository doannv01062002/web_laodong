import StatsCards from '@/components/admin/StatsCards';
import UserGrowthChart from '@/components/admin/UserGrowthChart';
import RevenueChart from '@/components/admin/RevenueChart';
import RecentActivity from '@/components/admin/RecentActivity';

export const metadata = {
  title: 'Admin Dashboard - LaborConnect',
};

export default function DashboardPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Stats Grid */}
      <StatsCards />

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <UserGrowthChart />
        <RevenueChart />
      </div>

      {/* Recent Activity */}
      <RecentActivity />
    </div>
  );
}
