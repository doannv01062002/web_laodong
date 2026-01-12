import NotFoundHeader from '@/components/404/Header';
import NotFoundContent from '@/components/404/Content';
import NotFoundFooter from '@/components/404/Footer';

export default function NotFoundPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-background-light dark:bg-background-dark text-[#0e171b] dark:text-slate-200">
      <NotFoundHeader />
      <main className="flex-grow flex items-center justify-center py-12 px-4">
        <NotFoundContent />
      </main>
      <NotFoundFooter />
    </div>
  );
}
