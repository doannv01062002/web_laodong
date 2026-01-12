export default function StatsBar() {
  const stats = [
    { value: '10k+', label: 'Đối tác hoạt động' },
    { value: '50k+', label: 'Việc làm mỗi tháng' },
    { value: '15tr', label: 'Thu nhập trung bình' },
    { value: '63', label: 'Tỉnh thành phủ sóng' },
  ];

  return (
    <div className="w-full bg-white dark:bg-[#2d2d2d] border-y border-gray-100 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 md:px-10 py-8 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((stat, index) => (
          <div key={index} className="text-center md:text-left">
            <p className="text-3xl font-black text-[#0e151b] dark:text-white">
              {stat.value}
            </p>
            <p className="text-sm font-medium text-[#507895] dark:text-gray-400">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
