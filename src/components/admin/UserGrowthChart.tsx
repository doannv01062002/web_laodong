export default function UserGrowthChart() {
  return (
    <div className="lg:col-span-2 bg-white dark:bg-[#111c2d] p-6 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">
            Tăng trưởng người dùng
          </h3>
          <p className="text-sm text-gray-500">30 ngày gần đây</p>
        </div>
        <button className="p-2 text-gray-400 hover:text-primary hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
          <span className="material-symbols-outlined">more_horiz</span>
        </button>
      </div>

      {/* Chart Container */}
      <div className="relative w-full h-[280px] overflow-hidden">
        {/* Grid Lines */}
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
          <div className="w-full h-px bg-gray-100 dark:bg-gray-800" />
          <div className="w-full h-px bg-gray-100 dark:bg-gray-800" />
          <div className="w-full h-px bg-gray-100 dark:bg-gray-800" />
          <div className="w-full h-px bg-gray-100 dark:bg-gray-800" />
          <div className="w-full h-px bg-gray-100 dark:bg-gray-800" />
        </div>

        {/* SVG Chart */}
        <svg
          className="absolute inset-0 w-full h-full"
          preserveAspectRatio="none"
          viewBox="0 0 800 200"
        >
          <defs>
            <linearGradient id="gradient" x1="0%" x2="0%" y1="0%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#2970ff', stopOpacity: 0.2 }} />
              <stop offset="100%" style={{ stopColor: '#2970ff', stopOpacity: 0 }} />
            </linearGradient>
          </defs>
          {/* Area under curve */}
          <path
            d="M0,160 C80,140 120,120 160,130 C200,140 240,90 300,80 C360,70 400,110 480,70 C560,30 620,20 680,10 C740,0 760,40 800,20 L800,200 L0,200 Z"
            fill="url(#gradient)"
            stroke="none"
          />
          {/* Line */}
          <path
            d="M0,160 C80,140 120,120 160,130 C200,140 240,90 300,80 C360,70 400,110 480,70 C560,30 620,20 680,10 C740,0 760,40 800,20"
            fill="none"
            stroke="#2970ff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* X Axis Labels */}
        <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-gray-400 px-4 py-2">
          <span>Tuần 1</span>
          <span>Tuần 2</span>
          <span>Tuần 3</span>
          <span>Tuần 4</span>
        </div>
      </div>
    </div>
  );
}
