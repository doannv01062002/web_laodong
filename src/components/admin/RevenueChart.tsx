export default function RevenueChart() {
  const bars = [
    { label: 'T1', height: 40 },
    { label: 'T2', height: 65 },
    { label: 'T3', height: 30 },
    { label: 'T4', height: 85, active: true },
  ];

  return (
    <div className="lg:col-span-1 bg-white dark:bg-[#111c2d] p-6 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">
            Doanh thu
          </h3>
          <p className="text-sm text-gray-500">Theo tuần</p>
        </div>
        <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded">
          +8%
        </span>
      </div>

      {/* Bar Chart */}
      <div className="flex-1 flex items-end justify-between gap-3 min-h-[200px]">
        {bars.map((bar, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center gap-2 w-full group cursor-pointer"
          >
            <div className="relative w-full bg-gray-100 dark:bg-gray-800 rounded-t-lg h-48 overflow-hidden">
              <div
                className={`absolute bottom-0 left-0 right-0 transition-all h-[${bar.height}%] rounded-t-lg ${
                  bar.active
                    ? 'bg-primary group-hover:bg-primary/90'
                    : `bg-primary/${40 + bar.height} group-hover:bg-primary/${60 + bar.height}`
                }`}
                style={{ height: `${bar.height}%` }}
              />
            </div>
            <span
              className={`text-xs font-medium ${
                bar.active
                  ? 'text-gray-900 font-bold dark:text-white'
                  : 'text-gray-500'
              }`}
            >
              {bar.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
