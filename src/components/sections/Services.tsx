export default function Services() {
  const services = [
    {
      icon: 'cleaning_services',
      iconBg: 'bg-blue-50 dark:bg-blue-900/20',
      iconColor: 'text-primary',
      title: 'Giúp việc nhà',
      description: 'Dọn dẹp nhà cửa, nấu ăn, giặt ủi theo giờ hoặc định kỳ.',
    },
    {
      icon: 'home_repair_service',
      iconBg: 'bg-orange-50 dark:bg-orange-900/20',
      iconColor: 'text-orange-500',
      title: 'Sửa điện nước',
      description: 'Khắc phục sự cố điện, nước, lắp đặt thiết bị nhanh chóng.',
    },
    {
      icon: 'moving',
      iconBg: 'bg-purple-50 dark:bg-purple-900/20',
      iconColor: 'text-purple-500',
      title: 'Bốc vác, chuyển nhà',
      description: 'Đội ngũ khỏe mạnh, cẩn thận hỗ trợ di dời đồ đạc.',
    },
    {
      icon: 'ac_unit',
      iconBg: 'bg-teal-50 dark:bg-teal-900/20',
      iconColor: 'text-teal-500',
      title: 'Vệ sinh máy lạnh',
      description: 'Bảo dưỡng, vệ sinh máy lạnh giúp tiết kiệm điện năng.',
    },
  ];

  return (
    <section className="w-full py-20 px-4 md:px-10 flex justify-center bg-background-light dark:bg-background-dark" id="services">
      <div className="max-w-7xl w-full flex flex-col gap-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto flex flex-col gap-3">
          <h2 className="text-3xl md:text-4xl font-bold text-text-main dark:text-white tracking-tight">
            Dịch vụ nổi bật
          </h2>
          <p className="text-text-sub dark:text-gray-400 text-lg">
            Đa dạng dịch vụ đáp ứng mọi nhu cầu hàng ngày của bạn với chất lượng tốt nhất.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="group flex flex-col gap-4 p-6 rounded-2xl bg-white dark:bg-surface-dark border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-xl hover:border-primary/20 dark:hover:border-primary/40 transition-all duration-300 cursor-pointer"
            >
              {/* Icon */}
              <div className={`w-14 h-14 rounded-xl ${service.iconBg} ${service.iconColor} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <span className="material-symbols-outlined text-3xl">{service.icon}</span>
              </div>

              {/* Content */}
              <div>
                <h3 className="text-lg font-bold text-text-main dark:text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-text-sub dark:text-gray-400 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
