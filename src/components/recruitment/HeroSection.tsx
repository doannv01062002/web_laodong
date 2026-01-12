'use client';

import { useState } from 'react';

export default function HeroSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    occupation: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <section className="relative w-full bg-[#f8fafb] dark:bg-[#2d2d2d] py-12 lg:py-20 px-4 md:px-10 lg:px-40 overflow-hidden">
      {/* Abstract Background Shape */}
      <div className="absolute top-0 right-0 w-2/3 h-full bg-[#e8eef3] dark:bg-[#333] -skew-x-12 translate-x-1/3 z-0 hidden lg:block"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Copy */}
        <div className="lg:col-span-7 flex flex-col gap-6 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 w-fit">
            <span className="material-symbols-outlined text-[#208fdf] text-sm" style={{ fontVariationSettings: '"FILL" 1' }}>
              verified
            </span>
            <span className="text-[#208fdf] text-xs font-bold uppercase tracking-wide">
              Đối tác tin cậy
            </span>
          </div>
          
          <h1 className="text-[#0e151b] dark:text-white text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight">
            Thu nhập ổn định,<br />
            <span className="text-[#208fdf]">Tự chủ</span> thời gian.
          </h1>
          
          <p className="text-[#507895] dark:text-gray-400 text-lg sm:text-xl font-medium max-w-lg leading-relaxed">
            Gia nhập cộng đồng hơn 10.000 thợ lành nghề. Nhận việc ngay trên điện thoại, thanh toán minh bạch và hỗ trợ 24/7.
          </p>
          
          <div className="flex flex-col gap-3 mt-4">
            {[
              'Việc làm mỗi ngày, không lo thất nghiệp',
              'Bảo hiểm tai nạn lao động lên đến 100tr',
              'Không phí gia nhập, không giữ bằng cấp',
            ].map((benefit, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="bg-green-100 dark:bg-green-900/30 p-1 rounded-full text-green-600 dark:text-green-400">
                  <span className="material-symbols-outlined text-xl">check</span>
                </div>
                <span className="text-[#0e151b] dark:text-gray-200 font-medium">
                  {benefit}
                </span>
              </div>
            ))}
          </div>
          
          <div className="flex flex-wrap gap-4 mt-6">
            <div className="flex -space-x-3">
              <div className="w-10 h-10 rounded-full border-2 border-white dark:border-[#2d2d2d] bg-gray-200 bg-cover bg-center" style={{ backgroundImage: "url('https://i.pravatar.cc/150?img=12')" }}></div>
              <div className="w-10 h-10 rounded-full border-2 border-white dark:border-[#2d2d2d] bg-gray-200 bg-cover bg-center" style={{ backgroundImage: "url('https://i.pravatar.cc/150?img=5')" }}></div>
              <div className="w-10 h-10 rounded-full border-2 border-white dark:border-[#2d2d2d] bg-gray-200 bg-cover bg-center" style={{ backgroundImage: "url('https://i.pravatar.cc/150?img=8')" }}></div>
              <div className="w-10 h-10 rounded-full border-2 border-white dark:border-[#2d2d2d] bg-[#208fdf] text-white flex items-center justify-center text-xs font-bold">
                +2k
              </div>
            </div>
            <div className="flex flex-col justify-center">
              <span className="text-sm font-bold text-[#0e151b] dark:text-white">
                Thợ mới tham gia
              </span>
              <span className="text-xs text-[#507895] dark:text-gray-400">
                trong tuần này
              </span>
            </div>
          </div>
        </div>
        
        {/* Right Column: Registration Form */}
        <div className="lg:col-span-5 relative">
          {/* Decorative Elements */}
          <div className="absolute -top-10 -right-10 w-24 h-24 bg-[#208fdf]/20 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-blue-400/20 rounded-full blur-xl"></div>
          
          <div className="bg-white dark:bg-[#252525] rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] p-6 md:p-8 relative z-10 border border-gray-100 dark:border-gray-700">
            <h3 className="text-2xl font-bold text-[#0e151b] dark:text-white mb-2">
              Đăng ký nhanh
            </h3>
            <p className="text-[#507895] dark:text-gray-400 text-sm mb-6">
              Điền thông tin để nhân viên tư vấn gọi lại trong 5 phút.
            </p>
            
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-semibold text-[#0e151b] dark:text-gray-200">
                  Họ và tên
                </span>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-3.5 text-gray-400 text-xl">
                    person
                  </span>
                  <input
                    className="w-full h-12 pl-10 pr-4 rounded-lg bg-[#f8fafb] dark:bg-[#2d2d2d] border border-gray-200 dark:border-gray-600 text-[#0e151b] dark:text-white focus:ring-2 focus:ring-[#208fdf] focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                    placeholder="Nguyễn Văn A"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
              </label>
              
              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-semibold text-[#0e151b] dark:text-gray-200">
                  Số điện thoại
                </span>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-3.5 text-gray-400 text-xl">
                    phone_iphone
                  </span>
                  <input
                    className="w-full h-12 pl-10 pr-4 rounded-lg bg-[#f8fafb] dark:bg-[#2d2d2d] border border-gray-200 dark:border-gray-600 text-[#0e151b] dark:text-white focus:ring-2 focus:ring-[#208fdf] focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                    placeholder="09xx xxx xxx"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </label>
              
              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-semibold text-[#0e151b] dark:text-gray-200">
                  Nghề nghiệp chính
                </span>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-3.5 text-gray-400 text-xl">
                    work
                  </span>
                  <select
                    className="w-full h-12 pl-10 pr-4 rounded-lg bg-[#f8fafb] dark:bg-[#2d2d2d] border border-gray-200 dark:border-gray-600 text-[#0e151b] dark:text-white focus:ring-2 focus:ring-[#208fdf] focus:border-transparent outline-none transition-all appearance-none cursor-pointer"
                    value={formData.occupation}
                    onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
                  >
                    <option value="">Chọn nghề của bạn</option>
                    <option value="dien-nuoc">Thợ Điện / Nước</option>
                    <option value="vesinh">Vệ sinh công nghiệp</option>
                    <option value="xaydung">Thợ hồ / Xây dựng</option>
                    <option value="vanchuyen">Bốc xếp / Vận chuyển</option>
                    <option value="giupviec">Giúp việc theo giờ</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-3 top-3.5 text-gray-400 pointer-events-none">
                    expand_more
                  </span>
                </div>
              </label>
              
              <button
                type="submit"
                className="mt-2 w-full h-12 bg-[#208fdf] hover:bg-[#1a7ac4] text-white font-bold rounded-lg shadow-lg shadow-blue-500/30 transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2"
              >
                <span>Tham gia ngay</span>
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </button>
              
              <p className="text-xs text-center text-[#507895] dark:text-gray-500 mt-2 flex items-center justify-center gap-1">
                <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: '"FILL" 1' }}>
                  lock
                </span>
                Thông tin được bảo mật 100%
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
