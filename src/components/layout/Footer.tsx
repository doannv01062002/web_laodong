import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full bg-white dark:bg-background-dark border-t border-gray-200 dark:border-gray-800">
      <div className="layout-container flex justify-center w-full">
        <div className="px-4 md:px-10 py-12 md:py-16 max-w-7xl w-full flex flex-col gap-10">
          {/* Footer Content Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
            {/* Brand Column */}
            <div className="col-span-1 md:col-span-1 flex flex-col gap-4">
              <div className="flex items-center gap-2 text-text-main dark:text-white">
                <span className="material-symbols-outlined text-3xl text-primary">handshake</span>
                <span className="text-xl font-bold tracking-tight">LaoDongConnect</span>
              </div>
              <p className="text-text-sub dark:text-gray-400 text-sm leading-relaxed">
                Nền tảng kết nối lao động phổ thông hàng đầu Việt Nam. Uy tín, nhanh chóng và tận tâm.
              </p>
            </div>

            {/* About Links */}
            <div className="col-span-1 flex flex-col gap-4">
              <h4 className="font-bold text-text-main dark:text-white">Về chúng tôi</h4>
              <div className="flex flex-col gap-2 text-sm text-text-sub dark:text-gray-400">
                <Link className="hover:text-primary transition-colors" href="#about">
                  Giới thiệu
                </Link>
                <Link className="hover:text-primary transition-colors" href="#recruitment">
                  Tuyển dụng
                </Link>
                <Link className="hover:text-primary transition-colors" href="#news">
                  Tin tức
                </Link>
              </div>
            </div>

            {/* Support Links */}
            <div className="col-span-1 flex flex-col gap-4">
              <h4 className="font-bold text-text-main dark:text-white">Hỗ trợ</h4>
              <div className="flex flex-col gap-2 text-sm text-text-sub dark:text-gray-400">
                <Link className="hover:text-primary transition-colors" href="#help">
                  Trung tâm trợ giúp
                </Link>
                <Link className="hover:text-primary transition-colors" href="#terms">
                  Điều khoản sử dụng
                </Link>
                <Link className="hover:text-primary transition-colors" href="#privacy">
                  Chính sách bảo mật
                </Link>
                <Link className="hover:text-primary transition-colors" href="#complaint">
                  Giải quyết khiếu nại
                </Link>
              </div>
            </div>

            {/* Contact Links */}
            <div className="col-span-1 flex flex-col gap-4">
              <h4 className="font-bold text-text-main dark:text-white">Liên hệ</h4>
              <div className="flex flex-col gap-3 text-sm text-text-sub dark:text-gray-400">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-lg">mail</span>
                  <span>support@laodongconnect.vn</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-lg">call</span>
                  <span>1900 123 456</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-lg">location_on</span>
                  <span>Hà Nội, Việt Nam</span>
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px w-full bg-gray-200 dark:bg-gray-800" />

          {/* Bottom Section */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-text-sub dark:text-gray-500 text-sm">
              © 2024 LaoDongConnect. All rights reserved.
            </p>
            <div className="flex gap-4">
              <Link className="text-text-sub dark:text-gray-400 hover:text-primary transition-colors" href="#social">
                <span className="material-symbols-outlined">public</span>
              </Link>
              <Link className="text-text-sub dark:text-gray-400 hover:text-primary transition-colors" href="#share">
                <span className="material-symbols-outlined">share</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
