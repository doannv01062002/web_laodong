import type { Metadata } from 'next';
import Header from '@/components/news/Header';
import FeaturedSection from '@/components/news/FeaturedSection';
import CategoryFilter from '@/components/news/CategoryFilter';
import ArticleGrid from '@/components/news/ArticleGrid';
import CTASection from '@/components/news/CTASection';
import Footer from '@/components/news/Footer';

export const metadata: Metadata = {
  title: 'Tin tức & Blog - LaborConnect',
  description: 'Chia sẻ kinh nghiệm làm nghề, mẹo tìm việc an toàn và cập nhật mới nhất từ cộng đồng người lao động.',
};

export default function NewsPage() {
  return (
    <div className="bg-[#fdfdfc] dark:bg-[#1b1c1d] text-[#131615] dark:text-gray-100 min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <FeaturedSection />
        <CategoryFilter />
        <ArticleGrid />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
