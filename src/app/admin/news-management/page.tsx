import type { Metadata } from 'next';
import StatsCards from '@/components/admin/news-management/StatsCards';
import FilterBar from '@/components/admin/news-management/FilterBar';
import ArticlesTable from '@/components/admin/news-management/ArticlesTable';

export const metadata: Metadata = {
  title: 'Quản lý Tin tức & Blog - Admin Portal',
  description: 'Quản lý bài viết, tin tức và hướng dẫn cho người lao động phổ thông',
};

export default function NewsManagementPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
        <div className="flex-1">
          <h2 className="text-4xl font-black text-text-main dark:text-white tracking-tight mb-3">
            Quản lý Tin tức &amp; Blog
          </h2>
          <p className="text-text-secondary text-base">
            Quản lý danh sách các bài viết, tin tức và hướng dẫn cho người lao động phổ thông.
          </p>
        </div>
        <button className="group flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-lg font-bold shadow-md shadow-primary/30 transition-all hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap">
          <span className="material-symbols-outlined text-[20px]">add_circle</span>
          <span>Tạo bài viết mới</span>
        </button>
      </div>
      
      <StatsCards />
      <FilterBar />
      <ArticlesTable />
    </div>
  );
}
