'use client';

export default function VoucherStatsGrid() {
  const stats = [
    {
      icon: 'confirmation_number',
      label: 'Tổng số mã',
      value: '150',
      change: '+5%',
      iconBg: 'bg-blue-50 dark:bg-blue-900/20',
      iconColor: 'text-[#1f8aad]',
    },
    {
      icon: 'bolt',
      label: 'Mã đang chạy',
      value: '12',
      change: '+2%',
      iconBg: 'bg-purple-50 dark:bg-purple-900/20',
      iconColor: 'text-purple-600',
    },
    {
      icon: 'redeem',
      label: 'Lượt sử dụng',
      value: '3,240',
      change: '+12%',
      iconBg: 'bg-orange-50 dark:bg-orange-900/20',
      iconColor: 'text-orange-600',
    },
    {
      icon: 'timer_off',
      label: 'Sắp hết hạn',
      value: '8',
      change: '0%',
      changeColor: 'text-[#647587] bg-gray-100 dark:bg-gray-800',
      iconBg: 'bg-red-50 dark:bg-red-900/20',
      iconColor: 'text-red-600',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="bg-white dark:bg-[#2a2d31] p-5 rounded-2xl border border-[#e8f0f2] dark:border-gray-800 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.05)]"
        >
          <div className="flex justify-between items-start mb-4">
            <div className={`p-2 ${stat.iconBg} rounded-lg ${stat.iconColor}`}>
              <span className="material-symbols-outlined">{stat.icon}</span>
            </div>
            <span
              className={`text-xs font-bold ${
                stat.changeColor || 'text-green-600 bg-green-50 dark:bg-green-900/20'
              } px-2 py-1 rounded-full`}
            >
              {stat.change}
            </span>
          </div>
          <p className="text-[#647587] dark:text-gray-400 text-sm font-medium mb-1">
            {stat.label}
          </p>
          <p className="text-2xl font-bold font-heading text-[#0f171a] dark:text-white">
            {stat.value}
          </p>
        </div>
      ))}
    </div>
  );
}
