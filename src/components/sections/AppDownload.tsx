export default function AppDownload() {
  return (
    <section className="w-full py-16 px-4 md:px-10 flex justify-center bg-white dark:bg-surface-dark border-t border-gray-100 dark:border-gray-800">
      <div className="max-w-7xl w-full grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <span className="text-primary font-bold tracking-wider text-sm uppercase">
              Mobile App
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-text-main dark:text-white leading-tight">
              Quản lý công việc dễ dàng hơn trên điện thoại
            </h2>
            <p className="text-lg text-text-sub dark:text-gray-400 leading-relaxed">
              Đặt lịch, theo dõi tiến độ và thanh toán chỉ với một chạm. Quét mã QR để tải ứng dụng và nhận ngay ưu đãi cho lần đặt đầu tiên.
            </p>
          </div>

          {/* App Links */}
          <div className="flex flex-wrap gap-4">
            <a
              className="flex flex-1 min-w-[160px] max-w-[200px] gap-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-background-light dark:bg-background-dark p-4 hover:border-primary transition-colors group"
              href="#"
            >
              <div className="text-text-main dark:text-white group-hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-3xl">phone_iphone</span>
              </div>
              <div className="flex flex-col">
                <p className="text-xs text-text-sub dark:text-gray-400">Tải trên</p>
                <h3 className="text-text-main dark:text-white text-base font-bold">
                  App Store
                </h3>
              </div>
            </a>

            <a
              className="flex flex-1 min-w-[160px] max-w-[200px] gap-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-background-light dark:bg-background-dark p-4 hover:border-primary transition-colors group"
              href="#"
            >
              <div className="text-text-main dark:text-white group-hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-3xl">android</span>
              </div>
              <div className="flex flex-col">
                <p className="text-xs text-text-sub dark:text-gray-400">Tải trên</p>
                <h3 className="text-text-main dark:text-white text-base font-bold">
                  Google Play
                </h3>
              </div>
            </a>
          </div>

          {/* QR Code */}
          <div className="flex items-center gap-4 mt-2">
            <div className="size-24 bg-white p-2 rounded-lg border border-gray-200 shadow-sm">
              <img
                alt="QR Code Download"
                className="w-full h-full object-contain mix-blend-multiply opacity-80"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCor83Rr4OjBZdDbx1A4CpeJF-Bou_jPxIiCx9VBYzAZu-NLwTx_ZVFxeoPyw1BX8YBCCwGHIa_I8oocqrhSSjvBudKoIe6wZRF67yh07k4fqcRuE-zrja5g6ftq5PnuRza33rlZ-dvXr136hlzcTrAsS8YVKTvKSyCAUpVqXogSfkIp5GqC7Xf1CgY4SANEOXp8KyD-3fmL7tA9Ynj9i4twb1mxQXY-lYr1-JopH5covWy4j-mPm7rIO4u3eBh_uizfS4U5lU472Q"
              />
            </div>
            <p className="text-sm text-text-sub dark:text-gray-400 max-w-[150px]">
              Quét mã để tải ứng dụng ngay
            </p>
          </div>
        </div>

        {/* Right - Phone Mockup */}
        <div className="flex justify-center md:justify-end relative">
          {/* Decor background */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-primary/20 to-transparent rounded-full blur-3xl -z-10" />

          {/* Phone Mockup */}
          <div className="relative w-[300px] h-[600px] bg-gray-900 rounded-[3rem] border-8 border-gray-800 shadow-2xl overflow-hidden">
            {/* Notch */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1/3 h-6 bg-gray-800 rounded-b-xl z-20" />

            {/* Screen Content */}
            <div
              className="w-full h-full bg-background-light dark:bg-surface-dark flex flex-col relative overflow-hidden"
              style={{
                backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAp25J8XEhcryf7id5qOHL6ZU0ZccphtSjcXubtStcVh6FxIE4irkxPl00g7W6Th9f8mtZCwAHOv3KWLsXrwYTqx9JjKuCNQMB5n6JK4jKEV4BkurgWG43CTlTBqPfOdwq5BzhWUOMxDTnxJMDEvaDcNFP4-y1R6mNwfqq3LJGFh01xrNLnwXq7A7nNH8zZeLkjcNUUNyA10EX3wJEV-mmsGDyIZo0cKriUguAzus625HGOO6QKhpeY4jWBzSlkcAlfiK5TymqfuDc')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80" />

              {/* App Card */}
              <div className="absolute bottom-8 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold text-gray-900">Tìm thợ sửa điện</h4>
                  <span className="text-primary font-bold text-sm">$25/h</span>
                </div>
                <button className="w-full bg-primary text-white py-2 rounded-lg font-medium text-sm hover:bg-blue-600 transition-colors">
                  Đặt ngay
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
