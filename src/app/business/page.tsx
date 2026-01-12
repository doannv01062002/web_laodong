import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import BusinessHero from '@/components/sections/BusinessHero';
import TrustedPartners from '@/components/sections/TrustedPartners';
import BusinessBenefits from '@/components/sections/BusinessBenefits';
import ProcessShowcase from '@/components/sections/ProcessShowcase';
import BusinessCTA from '@/components/sections/BusinessCTA';

export default function BusinessPartnerPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
      <Header />
      <main className="flex-1">
        <BusinessHero />
        <TrustedPartners />
        <BusinessBenefits />
        <ProcessShowcase />
        <BusinessCTA />
      </main>
      <Footer />
    </div>
  );
}
