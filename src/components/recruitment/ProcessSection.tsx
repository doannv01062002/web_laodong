export default function ProcessSection() {
  const steps = [
    {
      number: '1',
      title: 'Tải ứng dụng & Đăng ký',
      description: 'Tải LaborConnect trên CH Play hoặc App Store. Đăng ký bằng số điện thoại.',
    },
    {
      number: '2',
      title: 'Xác thực hồ sơ trực tuyến',
      description: 'Chụp ảnh CMND/CCCD và xác nhận khuôn mặt. Không cần đến văn phòng.',
    },
    {
      number: '3',
      title: 'Bật "Sẵn sàng" & Nhận việc',
      description: 'Hệ thống sẽ báo khi có việc gần bạn. Nhấn "Nhận" và di chuyển đến nơi làm.',
    },
  ];

  return (
    <section className="py-20 bg-[#f8fafb] dark:bg-[#222]" id="quy-trinh">
      <div className="max-w-7xl mx-auto px-4 md:px-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          {/* Video Side */}
          <div className="w-full lg:w-1/2 relative group cursor-pointer">
            <div className="absolute inset-0 bg-black/10 rounded-2xl transform translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform"></div>
            <div className="relative rounded-2xl overflow-hidden aspect-video shadow-2xl bg-gray-900">
              {/* Placeholder Image */}
              <div
                className="absolute inset-0 bg-cover bg-center opacity-80 group-hover:opacity-60 transition-opacity"
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&h=600&fit=crop')",
                }}
              ></div>
              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/40 group-hover:scale-110 transition-transform">
                  <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-[#208fdf] shadow-lg">
                    <span className="material-symbols-outlined text-4xl ml-1" style={{ fontVariationSettings: '"FILL" 1' }}>
                      play_arrow
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Content Side */}
          <div className="w-full lg:w-1/2 flex flex-col gap-8">
            <div>
              <h2 className="text-3xl font-black text-[#0e151b] dark:text-white mb-4">
                Cách nhận việc dễ dàng qua App
              </h2>
              <p className="text-[#507895] dark:text-gray-400 text-lg">
                Quy trình đơn giản, tối ưu cho người không rành công nghệ. Chỉ với 3 bước để bắt đầu kiếm tiền.
              </p>
            </div>
            
            <div className="space-y-6">
              {steps.map((step) => (
                <div key={step.number} className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#208fdf] text-white flex items-center justify-center font-bold text-sm">
                    {step.number}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-[#0e151b] dark:text-white">
                      {step.title}
                    </h4>
                    <p className="text-[#507895] dark:text-gray-400 text-sm mt-1">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="flex gap-4 mt-2">
              <button className="bg-black text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-800 transition-colors">
                <span className="material-symbols-outlined">android</span>
                <div className="text-left leading-none">
                  <div className="text-[10px] uppercase">Get it on</div>
                  <div className="font-bold text-sm">Google Play</div>
                </div>
              </button>
              <button className="bg-black text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-800 transition-colors">
                <span className="material-symbols-outlined">ios</span>
                <div className="text-left leading-none">
                  <div className="text-[10px] uppercase">Download on the</div>
                  <div className="font-bold text-sm">App Store</div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
