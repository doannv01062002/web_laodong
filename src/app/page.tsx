import Header from '@/components/layout/Header';
import Hero from '@/components/sections/Hero';
import Stats from '@/components/sections/Stats';
import Services from '@/components/sections/Services';
import AppDownload from '@/components/sections/AppDownload';
import Footer from '@/components/layout/Footer';

export default function LandingPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <Header />
      <main className="flex-1 flex flex-col items-center w-full">
        <Hero />
        <Stats />
        <Services />
        <AppDownload />
      </main>
      <Footer />
    </div>
  );
}
