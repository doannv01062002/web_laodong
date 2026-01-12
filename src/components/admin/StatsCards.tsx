export default function StatsCards() {
  const stats = [
    {
      label: 'Tổng User',
      value: '12,450',
      trend: '+12%',
      period: 'so với tháng trước',
      icon: 'group_add',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      iconColor: 'text-blue-600 dark:text-blue-400',
      trendPositive: true,
    },
    {
      label: 'Doanh thu tháng',
      value: '450M ₫',
      trend: '+8%',
      period: 'so với tháng trước',
      icon: 'attach_money',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      iconColor: 'text-green-600 dark:text-green-400',
      trendPositive: true,
    },
    {
      label: 'Công việc đang chạy',
      value: '320',
      trend: '+5%',
      period: 'so với tuần trước',
      icon: 'engineering',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      iconColor: 'text-purple-600 dark:text-purple-400',
      trendPositive: true,
    },
    {
      label: 'Tỷ lệ hoàn thành',
      value: '94.2%',
      trend: '-1.2%',
      period: 'so với tuần trước',
      icon: 'task_alt',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      iconColor: 'text-orange-600 dark:text-orange-400',
      trendPositive: false,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, idx) => (
        <div
          key={idx}
          className="bg-white dark:bg-[#111c2d] p-5 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                {stat.label}
              </p>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                {stat.value}
              </h3>
            </div>
            <div className={`p-2 ${stat.bgColor} ${stat.iconColor} rounded-lg`}>
              <span className="material-symbols-outlined">{stat.icon}</span>
            </div>
          </div>
          <div className="flex items-center text-sm">
            <span
              className={`flex items-center font-medium px-1.5 py-0.5 rounded ${
                stat.trendPositive
                  ? 'text-green-600 bg-green-50 dark:text-green-400 dark:bg-green-900/20'
                  : 'text-red-500 bg-red-50 dark:text-red-400 dark:bg-red-900/20'
              }`}
            >
              <span className="material-symbols-outlined text-[16px] mr-0.5">
                {stat.trendPositive ? 'trending_up' : 'trending_down'}
              </span>
              {stat.trend}
            </span>
            <span className="text-gray-400 ml-2">{stat.period}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
