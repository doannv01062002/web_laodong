import Link from 'next/link';

export default function NotFoundFooter() {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-solid border-[#e7eff3] dark:border-slate-800 px-4 md:px-10 lg:px-40 py-10 mt-auto">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-start gap-8">
        <div className="flex flex-col gap-4 max-w-xs">
          <Link href="/" className="flex items-center gap-2 text-primary hover:opacity-80 transition-opacity">
            <span className="material-symbols-outlined text-2xl">construction</span>
            <h2 className="text-[#0e171b] dark:text-white text-lg font-bold">
              Lao Động Phổ Thông
            </h2>
          </Link>
          <p className="text-sm text-[#4e7f97] leading-relaxed">
            Nền tảng kết nối lao động phổ thông và khách hàng nhanh chóng, tin cậy nhất Việt Nam.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 md:gap-16">
          <div className="flex flex-col gap-3">
            <h4 className="font-bold text-sm text-[#0e171b] dark:text-white uppercase tracking-wider">
              Khám phá
            </h4>
            <Link className="text-sm text-[#4e7f97] hover:text-primary transition-colors" href="/recruitment">
              Tìm việc làm
            </Link>
            <Link className="text-sm text-[#4e7f97] hover:text-primary transition-colors" href="#">
              Tuyển thợ
            </Link>
            <Link className="text-sm text-[#4e7f97] hover:text-primary transition-colors" href="#">
              Quy trình làm việc
            </Link>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="font-bold text-sm text-[#0e171b] dark:text-white uppercase tracking-wider">
              Hỗ trợ
            </h4>
            <Link className="text-sm text-[#4e7f97] hover:text-primary transition-colors" href="#">
              Trung tâm trợ giúp
            </Link>
            <Link className="text-sm text-[#4e7f97] hover:text-primary transition-colors" href="#">
              Điều khoản sử dụng
            </Link>
            <Link className="text-sm text-[#4e7f97] hover:text-primary transition-colors" href="#">
              Chính sách bảo mật
            </Link>
          </div>

          <div className="flex flex-col gap-3 col-span-2 sm:col-span-1">
            <h4 className="font-bold text-sm text-[#0e171b] dark:text-white uppercase tracking-wider">
              Kết nối
            </h4>
            <div className="flex gap-4">
              <button className="material-symbols-outlined cursor-pointer text-[#4e7f97] hover:text-primary transition-colors">
                social_leaderboard
              </button>
              <button className="material-symbols-outlined cursor-pointer text-[#4e7f97] hover:text-primary transition-colors">
                mail
              </button>
              <button className="material-symbols-outlined cursor-pointer text-[#4e7f97] hover:text-primary transition-colors">
                call
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto mt-10 pt-6 border-t border-[#e7eff3] dark:border-slate-800 text-center">
        <p className="text-xs text-[#4e7f97]">
          © 2024 Nền tảng Lao Động Phổ Thông. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
