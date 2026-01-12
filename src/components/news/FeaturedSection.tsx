'use client';

import { useState } from 'react';

export default function FeaturedSection() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Subscribe email:', email);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-black text-[#131615] dark:text-white mb-3 tracking-tight font-serif">
          Tin tức & Blog
        </h1>
        <p className="text-lg text-[#6b7b74] dark:text-gray-400 max-w-2xl">
          Chia sẻ kinh nghiệm làm nghề, mẹo tìm việc an toàn và cập nhật mới nhất từ cộng đồng người lao động.
        </p>
      </div>
      
      {/* Featured Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Featured Article */}
        <div className="lg:col-span-8 group cursor-pointer">
          <div className="relative overflow-hidden rounded-xl aspect-[16/9] mb-4 shadow-sm">
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
            <img
              alt="Meeting discussing employment safety"
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&h=800&fit=crop"
            />
            <div className="absolute bottom-0 left-0 p-6 z-20 w-full">
              <span className="inline-block px-3 py-1 mb-3 text-xs font-bold text-white bg-red-600 rounded-full tracking-wide uppercase">
                Cảnh báo lừa đảo
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2 leading-tight">
                5 Dấu hiệu lừa đảo tuyển dụng bạn cần biết ngay lập tức
              </h2>
              <div className="flex items-center gap-4 text-gray-200 text-sm">
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[18px]">calendar_today</span>
                  12/05/2024
                </span>
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[18px]">schedule</span>
                  5 phút đọc
                </span>
              </div>
            </div>
          </div>
          <p className="text-[#6b7b74] dark:text-gray-400 text-base md:text-lg line-clamp-2">
            Thị trường việc làm ngày càng phức tạp với nhiều chiêu trò tinh vi. Hãy trang bị kiến thức để bảo vệ bản thân và tài sản trước những cạm bẫy "việc nhẹ lương cao".
          </p>
        </div>
        
        {/* Sidebar */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-white dark:bg-[#242628] p-6 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm h-full flex flex-col">
            <h3 className="text-xl font-bold mb-4 font-serif dark:text-white">
              Tin nổi bật tuần qua
            </h3>
            <div className="flex flex-col gap-5 flex-1">
              {[
                { number: '01', title: 'Cách thỏa thuận lương khi nhận việc giúp việc theo giờ', category: 'Kinh nghiệm làm nghề' },
                { number: '02', title: 'Danh sách các công ty uy tín tuyển dụng thợ hồ tại TP.HCM', category: 'Việc làm' },
                { number: '03', title: 'Cập nhật chính sách bảo hiểm xã hội mới nhất 2024', category: 'Tin hệ thống' },
              ].map((item) => (
                <a key={item.number} className="group flex gap-4 items-start" href="#">
                  <span className="text-3xl font-black text-gray-200 dark:text-gray-700 group-hover:text-[#5f8676] transition-colors">
                    {item.number}
                  </span>
                  <div>
                    <h4 className="font-bold text-[#131615] dark:text-gray-200 leading-snug group-hover:text-[#5f8676] transition-colors">
                      {item.title}
                    </h4>
                    <span className="text-xs text-[#6b7b74] mt-1 block">{item.category}</span>
                  </div>
                </a>
              ))}
            </div>
            
            {/* Newsletter */}
            <div className="mt-6 pt-6 border-t border-gray-100 dark:border-gray-700">
              <p className="text-sm font-medium mb-3 text-[#131615] dark:text-gray-300">
                Nhận tin tức mới nhất qua email
              </p>
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  className="flex-1 bg-gray-50 dark:bg-gray-800 border-none rounded-lg text-sm px-3 focus:ring-1 focus:ring-[#5f8676] outline-none"
                  placeholder="Email của bạn"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button
                  type="submit"
                  className="bg-[#5f8676] hover:bg-[#4a695d] text-white rounded-lg px-3 py-2"
                >
                  <span className="material-symbols-outlined">send</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
