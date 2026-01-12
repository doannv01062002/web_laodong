export default function StatsCards() {
  const stats = [
    {
      label: 'Tổng số bài viết',
      value: '124',
      trend: '+12% tháng này',
      trendPositive: true,
      icon: 'library_books',
      bgColor: 'bg-blue-50',
      iconColor: 'text-primary',
    },
    {
      label: 'Lượt xem tuần này',
      value: '8.5k',
      trend: '+5% tuần trước',
      trendPositive: true,
      icon: 'visibility',
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600',
    },
    {
      label: 'Bài viết chờ duyệt',
      value: '5',
      trend: 'Cần xử lý ngay',
      trendPositive: false,
      icon: 'pending_actions',
      bgColor: 'bg-orange-50',
      iconColor: 'text-orange-600',
    },
    {
      label: 'Tác giả tích cực',
      value: '12',
      trend: 'Người đóng góp',
      trendPositive: false,
      icon: 'edit_note',
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="bg-surface-light dark:bg-surface-dark p-6 rounded-xl border border-border-light dark:border-gray-700 shadow-sm flex items-start justify-between hover:shadow-md transition-shadow"
        >
          <div>
            <p className="text-text-secondary text-sm font-medium mb-2">
              {stat.label}
            </p>
            <h3 className="text-3xl font-black text-text-main dark:text-white">
              {stat.value}
            </h3>
            <span
              className={`text-xs font-bold flex items-center mt-2 gap-1 ${
                stat.trendPositive ? 'text-green-600' : 'text-text-secondary'
              }`}
            >
              {stat.trendPositive && (
                <span className="material-symbols-outlined text-[16px]">
                  trending_up
                </span>
              )}
              {stat.trend}
            </span>
          </div>
          <div className={`p-3 ${stat.bgColor} ${stat.iconColor} rounded-lg`}>
            <span className="material-symbols-outlined text-[24px]">{stat.icon}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
