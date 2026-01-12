export default function BusinessBenefits() {
  const benefits = [
    {
      icon: 'receipt_long',
      title: 'Minh bạch tài chính',
      description:
        'Cung cấp đầy đủ hóa đơn VAT hợp lệ. Giải quyết triệt để các rủi ro về thuế và chứng từ thanh toán cho doanh nghiệp sử dụng lao động thời vụ.',
    },
    {
      icon: 'hub',
      title: 'Quản lý tập trung',
      description:
        'Theo dõi chấm công, tính lương và hiệu suất làm việc trên một nền tảng số duy nhất. Giảm 80% thời gian cho bộ phận hành chính nhân sự.',
    },
    {
      icon: 'security',
      title: 'An tâm tuyệt đối',
      description:
        'Gói bảo hiểm tai nạn lao động 24/7 cho toàn bộ nhân sự. Chúng tôi chịu trách nhiệm pháp lý trực tiếp với người lao động.',
    },
  ];

  return (
    <div className="py-20 bg-background-light dark:bg-background-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl mb-4">
            Tại sao chọn giải pháp của chúng tôi?
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Chúng tôi giải quyết bài toán nhân sự "đau đầu" nhất để bạn tập
            trung vào sản xuất và phát triển kinh doanh.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, idx) => (
            <div
              key={idx}
              className="group relative bg-white dark:bg-surface-dark rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-transparent hover:border-primary/20"
            >
              {/* Left accent bar */}
              <div className="absolute top-0 left-0 w-1.5 h-full bg-primary/20 rounded-l-2xl group-hover:bg-primary transition-colors" />

              {/* Icon */}
              <div className="w-14 h-14 bg-blue-50 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-6 text-primary">
                <span className="material-symbols-outlined text-[32px]">
                  {benefit.icon}
                </span>
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                {benefit.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
