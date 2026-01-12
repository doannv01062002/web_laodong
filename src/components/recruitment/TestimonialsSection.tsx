export default function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Nguyễn Văn B',
      role: 'Thợ Điện Lạnh - Hà Nội',
      avatar: 'https://i.pravatar.cc/150?img=33',
      review: '"Từ ngày chạy app, thu nhập của tôi tăng gấp đôi. Quan trọng là tiền về tài khoản ngay trong ngày, rất yên tâm."',
    },
    {
      name: 'Trần Thi C',
      role: 'Giúp việc - TP.HCM',
      avatar: 'https://i.pravatar.cc/150?img=45',
      review: '"Tôi có thể vừa đưa đón con đi học vừa nhận việc làm thêm. Rất linh hoạt thời gian, phù hợp với phụ nữ nội trợ."',
    },
    {
      name: 'Lê Văn D',
      role: 'Tài xế xe tải - Đà Nẵng',
      avatar: 'https://i.pravatar.cc/150?img=15',
      review: '"Ứng dụng dễ dùng, hỗ trợ nhiệt tình. Có vấn đề gì gọi tổng đài là được giải quyết ngay. Rất chuyên nghiệp."',
    },
  ];

  return (
    <section className="py-20 bg-white dark:bg-[#1a1a1a] border-t border-gray-100 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 md:px-10">
        <h2 className="text-3xl font-black text-[#0e151b] dark:text-white text-center mb-12">
          Cộng đồng nói gì về chúng tôi?
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-[#f8fafb] dark:bg-[#2d2d2d] p-6 rounded-xl border border-gray-100 dark:border-gray-700"
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-12 h-12 rounded-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${testimonial.avatar})` }}
                ></div>
                <div>
                  <p className="font-bold text-[#0e151b] dark:text-white">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-[#507895]">
                    {testimonial.role}
                  </p>
                </div>
              </div>
              
              <p className="text-[#507895] dark:text-gray-300 italic">
                {testimonial.review}
              </p>
              
              <div className="flex text-yellow-400 text-sm mt-3">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: '"FILL" 1' }}>
                    star
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
