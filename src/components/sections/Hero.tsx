export default function Hero() {
  return (
    <section className="w-full bg-background-light dark:bg-background-dark py-12 md:py-20 px-4 md:px-10 flex justify-center">
      <div className="max-w-7xl w-full grid md:grid-cols-2 gap-10 items-center">
        {/* Hero Content */}
        <div className="flex flex-col gap-6 order-2 md:order-1">
          <div className="flex flex-col gap-4 text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 w-fit">
              <span className="material-symbols-outlined text-primary text-sm">verified</span>
              <span className="text-primary text-xs font-bold uppercase tracking-wide">Đã xác minh danh tính</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-text-main dark:text-white text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight">
              Tìm thợ <span className="text-primary">lành nghề</span> trong 30 giây
            </h1>

            {/* Subheading */}
            <h2 className="text-text-sub dark:text-gray-300 text-lg md:text-xl font-normal leading-relaxed max-w-lg">
              Kết nối nhanh chóng với mạng lưới lao động phổ thông uy tín. Giúp việc, thợ điện, bốc vác - An toàn, tận tâm và chuyên nghiệp.
            </h2>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-2">
            <button className="flex items-center justify-center h-12 px-8 rounded-lg bg-primary hover:bg-blue-600 text-white text-base font-bold shadow-lg shadow-blue-500/20 transition-all transform hover:-translate-y-0.5">
              <span>Thuê thợ ngay</span>
            </button>
            <button className="flex items-center justify-center h-12 px-8 rounded-lg bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-600 text-text-main dark:text-white text-base font-bold hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <span>Trở thành đối tác</span>
            </button>
          </div>

          {/* Social Proof */}
          <div className="flex items-center gap-2 mt-4 text-sm text-text-sub dark:text-gray-400">
            <div className="flex -space-x-2">
              <div
                className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white dark:border-gray-800 bg-center bg-cover"
                style={{
                  backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCGmbEEMjFWd1rWOgJGgk2RmxGqwWZhcQxmwDDz9KJJ5sHjS-tN25s_Pdkz00IRY10WgKxeIoqF0X6hojaFjHcP2tdYVqcDK5m46co1373coT--4EyfAx5CC2q12o21ycjmRcWgTxjATvd7SaUFG99hovTv8pkLX3FQ_7KUvvVDkPoNYNPSBEV-onW35ohbk4BDfqiCQYR0nrS4tNaiAzuRELDq5jxDbvsv_tX0CIe_5L6jDriupckcvluL_0m5MKNLYZ3aAG3u8vY')`,
                }}
              />
              <div
                className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white dark:border-gray-800 bg-center bg-cover"
                style={{
                  backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuC7RQdD2Lm1vU9abnz3VjVuEVjVoPTfs-mvf5HQd8XHoOfw8FscA3wd267LdKPB6AXqFqmd9OYmbbLziT6toz-Hdz6NmOv2M52nfs9-Q9TG3jpGNF8DMXqZ6HrkWgpyEypPUZMtq3-ftmC2TCXRnbtV3nr8OgtXrLl1M6QK1AE0UFajQr5bSUGtz5zfk8oluclvT8Uim42w2pnGlWuwlL8w-nGzfWJVJ4bisdlBeQ2jpI_ZpUz8jqA7M4iy5qzxAqPxbxAXFEtKe9c')`,
                }}
              />
              <div
                className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white dark:border-gray-800 bg-center bg-cover"
                style={{
                  backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBiLI0ok4wKT1G4WTnSvyL6REgcpEwAq94uRVu93nlrfMuarQRCpPdMXouluCmvzLTLzzVlBp0oXJU88DG3hk-J6YjGURLr-QszdyIGQBFCXYAEaw79MElllawkTLis7RhyNDvqD5SPZoRyVUX0AvYUllkegy3iz71-p1k1W08XO5VqU_meq8ZnbImhEDfJbXFxZN5YUY2fzW5FqzsLqFHQ3ZPPEGYRBsCgksilipYzJi-Gh4TdEEFxttGcKCGija0hqg8245jIyf0')`,
                }}
              />
            </div>
            <p>
              Được tin dùng bởi
              <span className="font-bold text-text-main dark:text-white"> 15.000+</span>
              {' '}khách hàng
            </p>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative order-1 md:order-2">
          <div className="absolute inset-0 bg-primary/10 rounded-2xl transform rotate-3 scale-95 dark:bg-primary/5" />
          <div
            className="relative w-full aspect-[4/3] md:aspect-square lg:aspect-[4/3] bg-center bg-no-repeat bg-cover rounded-2xl shadow-2xl overflow-hidden"
            style={{
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuANbvdsocL4cuYlZuoc4ot1UB4iY_uU3NJxDSaSAJlU2zH8yvrbF538Dotbka_p0G3kj9ocecSAO_fe9hmmSIeCX-8ywcqyxdk2qQxZ_PEgNSfe6nfZ64ioV95a2bk_LoPn1jSF4H1TMwamA1YTt862SldIssAjRR6u__bZb3gwUs2nauP9CG69qT3-doieisHoGcjehRKAw1KFW8yNVdYxZ-_3eVkifWuw6JUPTVI9nRc4DEckczqYsrhFonp3LuOpoWc01lYlpEk')`,
            }}
          >
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
              <div className="bg-white/95 backdrop-blur-sm dark:bg-surface-dark/95 p-4 rounded-xl shadow-lg inline-flex items-center gap-4 max-w-xs">
                <div className="bg-green-100 text-green-600 p-2 rounded-full">
                  <span className="material-symbols-outlined">check_circle</span>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                    Hoàn thành gần nhất
                  </p>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">
                    Sửa điện tại Q.1, TP.HCM
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
