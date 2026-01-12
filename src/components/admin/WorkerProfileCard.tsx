'use client';

export default function WorkerProfileCard() {
  return (
    <div className="bg-white dark:bg-[#22262a] rounded-xl shadow-sm border border-[#e5e7eb] dark:border-[#404854] overflow-hidden relative">
      {/* Background Header */}
      <div className="h-24 bg-gradient-to-r from-[#1b7898] to-[#259cc3]"></div>

      <div className="px-6 pb-6 text-center -mt-12">
        <div className="relative inline-block">
          <div
            className="size-24 rounded-full border-4 border-white dark:border-[#22262a] bg-white shadow-md bg-center bg-cover"
            style={{
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCBAoO0c-XXplS6qdKuoMHX2BLbVONnEz1YTvccnBApH9POYExrDPOxAcKRbhM2i6O0y4Su0gJHk1FrWXrNcPuJB042akdwco7xzM0wBZ833wBC3BWw8gZlVhTY6hIljMYbBwKXvPTlgjcgXVQyhNVk_xbShy1KvAZDePULyz9qtV-oEH84PdfLTkBUm7DyyJA8Knpk81QJL_Z6Je3k4MqrzRBZBbqe5Bb9qoyfuMn6q5MSE2pwq6RoTwFcU85DjLUijoNWPVlupFw')`,
            }}
          />
          <div
            className="absolute bottom-1 right-1 bg-blue-500 text-white p-1 rounded-full border-2 border-white dark:border-[#22262a] shadow-sm flex items-center justify-center"
            title="Đã xác minh"
          >
            <span className="material-symbols-outlined text-[14px] font-bold">check</span>
          </div>
        </div>

        <h2 className="mt-3 text-lg font-bold text-[#111417] dark:text-white">
          Nguyễn Văn A
        </h2>
        <p className="text-sm text-primary font-medium">Thợ điện lạnh chuyên nghiệp</p>

        <div className="mt-4 flex justify-center gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
            <span className="size-1.5 rounded-full bg-green-500 animate-pulse"></span>
            Đang hoạt động
          </span>
        </div>

        <div className="mt-6 pt-6 border-t border-[#e5e7eb] dark:border-[#404854] flex flex-col gap-4 text-left">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-[#f3f4f6] dark:bg-[#2c3036] text-[#647587] dark:text-[#94a3b8]">
              <span className="material-symbols-outlined text-[20px]">call</span>
            </div>
            <div>
              <p className="text-xs text-[#647587] dark:text-[#94a3b8]">Số điện thoại</p>
              <p className="text-sm font-medium text-[#111417] dark:text-white">0909 123 456</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-[#f3f4f6] dark:bg-[#2c3036] text-[#647587] dark:text-[#94a3b8]">
              <span className="material-symbols-outlined text-[20px]">mail</span>
            </div>
            <div>
              <p className="text-xs text-[#647587] dark:text-[#94a3b8]">Email</p>
              <p className="text-sm font-medium text-[#111417] dark:text-white">nguyenvana@gmail.com</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-[#f3f4f6] dark:bg-[#2c3036] text-[#647587] dark:text-[#94a3b8]">
              <span className="material-symbols-outlined text-[20px]">location_on</span>
            </div>
            <div>
              <p className="text-xs text-[#647587] dark:text-[#94a3b8]">Địa chỉ</p>
              <p className="text-sm font-medium text-[#111417] dark:text-white">Quận 7, TP. Hồ Chí Minh</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
