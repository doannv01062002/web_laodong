export default function Stats() {
  const stats = [
    {
      icon: 'engineering',
      iconBg: 'bg-blue-100 dark:bg-blue-900/30',
      iconColor: 'text-primary',
      number: '50.000+',
      label: 'Lao động sẵn sàng',
    },
    {
      icon: 'task_alt',
      iconBg: 'bg-green-100 dark:bg-green-900/30',
      iconColor: 'text-green-600',
      number: '100.000+',
      label: 'Việc đã hoàn thành',
    },
    {
      icon: 'sentiment_satisfied',
      iconBg: 'bg-yellow-100 dark:bg-yellow-900/30',
      iconColor: 'text-yellow-600',
      number: '98%',
      label: 'Khách hàng hài lòng',
    },
  ];

  return (
    <section className="w-full px-4 md:px-10 py-10 bg-white dark:bg-surface-dark/50 border-y border-gray-100 dark:border-gray-800 flex justify-center">
      <div className="max-w-7xl w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="flex items-center gap-4 p-6 rounded-xl bg-background-light dark:bg-surface-dark hover:shadow-md transition-shadow"
            >
              <div className={`size-12 rounded-full ${stat.iconBg} ${stat.iconColor} flex items-center justify-center`}>
                <span className="material-symbols-outlined">{stat.icon}</span>
              </div>
              <div>
                <p className="text-2xl font-black text-text-main dark:text-white">
                  {stat.number}
                </p>
                <p className="text-text-sub dark:text-gray-400 font-medium">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
