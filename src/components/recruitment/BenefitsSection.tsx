export default function BenefitsSection() {
  const benefits = [
    {
      icon: 'payments',
      color: 'blue',
      title: 'Thu nhập ổn định',
      description: 'Hệ thống tự động phân phối việc làm gần bạn nhất. Nhận tiền ngay sau khi hoàn thành công việc hoặc rút về ví bất cứ lúc nào.',
    },
    {
      icon: 'history_toggle_off',
      color: 'purple',
      title: 'Tự chủ thời gian',
      description: 'Không ràng buộc, không chấm công. Bạn rảnh giờ nào, bật ứng dụng nhận việc giờ đó. Tắt ứng dụng khi muốn nghỉ ngơi.',
    },
    {
      icon: 'support_agent',
      color: 'orange',
      title: 'Hỗ trợ 24/7',
      description: 'Đội ngũ CSKH chuyên biệt dành riêng cho Đối tác. Giải quyết khiếu nại, hỗ trợ kỹ thuật và hướng dẫn tận tình mọi lúc.',
    },
  ];

  const colorClasses = {
    blue: 'bg-blue-100 dark:bg-blue-900/30 text-[#208fdf]',
    purple: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400',
    orange: 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400',
  };

  return (
    <section className="py-20 bg-white dark:bg-[#1a1a1a]" id="loi-ich">
      <div className="max-w-7xl mx-auto px-4 md:px-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-[#0e151b] dark:text-white mb-4">
            Vì sao nên chọn LaborConnect?
          </h2>
          <p className="text-[#507895] dark:text-gray-400 text-lg">
            Chúng tôi không chỉ mang đến việc làm, chúng tôi mang đến sự an tâm cho cuộc sống của bạn.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-[#f8fafb] dark:bg-[#2d2d2d] p-8 rounded-2xl hover:shadow-[0_4px_20px_-2px_rgba(0,0,0,0.05)] transition-all duration-300 border border-transparent hover:border-gray-100 dark:hover:border-gray-700 group"
            >
              <div className={`w-16 h-16 rounded-xl ${colorClasses[benefit.color as keyof typeof colorClasses]} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <span className="material-symbols-outlined text-4xl">
                  {benefit.icon}
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#0e151b] dark:text-white mb-3">
                {benefit.title}
              </h3>
              <p className="text-[#507895] dark:text-gray-400 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
