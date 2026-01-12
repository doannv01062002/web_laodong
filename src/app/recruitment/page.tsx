import type { Metadata } from 'next';
import Header from '@/components/recruitment/Header';
import HeroSection from '@/components/recruitment/HeroSection';
import StatsBar from '@/components/recruitment/StatsBar';
import BenefitsSection from '@/components/recruitment/BenefitsSection';
import ProcessSection from '@/components/recruitment/ProcessSection';
import TestimonialsSection from '@/components/recruitment/TestimonialsSection';
import Footer from '@/components/recruitment/Footer';

export const metadata: Metadata = {
  title: 'Tuyển dụng - LaborConnect',
  description: 'Thu nhập ổn định, tự chủ thời gian. Gia nhập cộng đồng hơn 10.000 thợ lành nghề.',
};

export default function RecruitmentPage() {
  return (
    <div className="bg-white dark:bg-[#1a1a1a] text-[#0e151b] dark:text-white antialiased">
      <Header />
      <HeroSection />
      <StatsBar />
      <BenefitsSection />
      <ProcessSection />
      <TestimonialsSection />
      <Footer />
    </div>
  );
}
