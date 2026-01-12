import Link from 'next/link';

export default function NotFoundHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-solid border-[#e7eff3] dark:border-slate-800 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md px-4 md:px-10 lg:px-40 py-3">
      <div className="flex items-center justify-between gap-4 max-w-[1200px] mx-auto">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 text-primary hover:opacity-80 transition-opacity">
            <span className="material-symbols-outlined text-3xl">construction</span>
            <h2 className="text-[#0e171b] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] hidden sm:block">
              Lao Động Phổ Thông
            </h2>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link
              className="text-[#0e171b] dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors"
              href="/recruitment"
            >
              Tìm việc
            </Link>
            <Link
              className="text-[#0e171b] dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors"
              href="#"
            >
              Thuê thợ
            </Link>
            <Link
              className="text-[#0e171b] dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors"
              href="#"
            >
              Bảng giá
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <button className="hidden sm:flex min-w-[100px] cursor-pointer items-center justify-center rounded-xl h-10 px-4 bg-primary text-white text-sm font-bold tracking-[0.015em] hover:opacity-90 transition-opacity">
            Đăng nhập
          </button>
          <div className="size-10 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center overflow-hidden">
            <span className="material-symbols-outlined text-slate-500">account_circle</span>
          </div>
        </div>
      </div>
    </header>
  );
}
