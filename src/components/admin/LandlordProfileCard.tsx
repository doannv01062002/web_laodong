'use client';

export default function LandlordProfileCard() {
  return (
    <div className="lg:col-span-2 bg-white dark:bg-[#22262a] rounded-2xl p-6 border border-[#e5e7eb] dark:border-[#404854] shadow-sm flex flex-col sm:flex-row gap-6 items-start">
      <div className="relative shrink-0">
        <div
          className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-cover bg-center border-4 border-[#f6f8f7] dark:border-[#2c3036] shadow-inner"
          style={{
            backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCf7bhFd4XEj5cPILgVEYgtyDcT2NAzbtKO5Z9-lwpgH41skVqd99ZOJjqXJ-soMKD05AlS5RF51jEjH-8pjJ5NCD5A78yvIKP7IT5I4nSa5KBzAs5TTVLyFdHwJZYbOioc3v6EJMgLKOH7eTVUXa4F0kD6Y49yhFelzhE7rsmgww1_JZrWurOV27L8KPacorHNtcnON3SW5d4ej_aniQow9HOQlADaLcMd9pVGSQpTzdICZ1Xgrddgw0n1irHHeaaTNOGxqJbyvFU')`,
          }}
        />
        <div
          className="absolute bottom-1 right-1 bg-blue-500 text-white p-1 rounded-full border-2 border-white dark:border-[#22262a]"
          title="Đã xác minh danh tính"
        >
          <span className="material-symbols-outlined text-[16px] block">verified</span>
        </div>
      </div>

      <div className="flex-1 w-full space-y-4">
        <div>
          <h3 className="text-xl font-bold text-[#111417] dark:text-white mb-1">
            Thông tin liên hệ
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-8">
            <div className="flex items-center gap-3 text-[#647587] dark:text-[#94a3b8]">
              <span className="material-symbols-outlined text-[20px]">mail</span>
              <span className="text-[#111417] dark:text-white font-medium">nguyen.vana@example.com</span>
            </div>
            <div className="flex items-center gap-3 text-[#647587] dark:text-[#94a3b8]">
              <span className="material-symbols-outlined text-[20px]">call</span>
              <span className="text-[#111417] dark:text-white font-medium">0909 123 456</span>
            </div>
            <div className="flex items-center gap-3 text-[#647587] dark:text-[#94a3b8] sm:col-span-2">
              <span className="material-symbols-outlined text-[20px]">location_on</span>
              <span className="text-[#111417] dark:text-white font-medium">
                Tầng 12, Tòa nhà Bitexco, Quận 1, TP.HCM
              </span>
            </div>
          </div>
        </div>

        <div className="h-px w-full bg-[#e5e7eb] dark:bg-[#404854]"></div>

        <div>
          <h3 className="text-sm font-semibold text-[#647587] dark:text-[#94a3b8] uppercase tracking-wider mb-2">
            Giới thiệu ngắn
          </h3>
          <p className="text-[#111417] dark:text-white text-sm leading-relaxed text-justify">
            Chuyên tuyển dụng các vị trí lập trình viên Mobile và Web App. Chúng tôi luôn tìm kiếm những tài năng trẻ nhiệt huyết cho các dự án startup công nghệ.
          </p>
        </div>
      </div>
    </div>
  );
}
