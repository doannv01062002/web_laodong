export default function RecentActivity() {
  const activities = [
    {
      type: 'person_add',
      title: 'Đăng ký tài khoản mới',
      user: 'Nguyễn Văn A',
      status: 'Thành công',
      statusBg: 'bg-green-100 dark:bg-green-900/30',
      statusColor: 'text-green-800 dark:text-green-400',
      time: '2 phút trước',
      iconBg: 'bg-blue-50 text-blue-600',
    },
    {
      type: 'work_history',
      title: 'Hoàn thành công việc',
      user: 'Trần Thị B',
      status: 'Đang duyệt',
      statusBg: 'bg-blue-100 dark:bg-blue-900/30',
      statusColor: 'text-blue-800 dark:text-blue-400',
      time: '15 phút trước',
      iconBg: 'bg-purple-50 text-purple-600',
    },
    {
      type: 'payments',
      title: 'Thanh toán #992',
      user: 'Công ty XYZ',
      status: 'Thành công',
      statusBg: 'bg-green-100 dark:bg-green-900/30',
      statusColor: 'text-green-800 dark:text-green-400',
      time: '1 giờ trước',
      iconBg: 'bg-yellow-50 text-yellow-600',
    },
    {
      type: 'report_problem',
      title: 'Báo cáo vi phạm',
      user: 'Lê Văn C',
      status: 'Cần xử lý',
      statusBg: 'bg-red-100 dark:bg-red-900/30',
      statusColor: 'text-red-800 dark:text-red-400',
      time: '2 giờ trước',
      iconBg: 'bg-red-50 text-red-600',
    },
  ];

  return (
    <div className="bg-white dark:bg-[#111c2d] rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
          Hoạt động gần đây
        </h3>
        <button className="text-sm font-medium text-primary hover:text-blue-700 transition-colors">
          Xem tất cả
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          {/* Table Header */}
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-800/50 text-gray-500 dark:text-gray-400 text-xs uppercase tracking-wider">
              <th className="px-6 py-4 font-semibold">Hoạt động</th>
              <th className="px-6 py-4 font-semibold">Người dùng</th>
              <th className="px-6 py-4 font-semibold">Trạng thái</th>
              <th className="px-6 py-4 font-semibold">Thời gian</th>
              <th className="px-6 py-4 font-semibold text-right">Hành động</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800 text-sm">
            {activities.map((activity, idx) => (
              <tr
                key={idx}
                className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 ${activity.iconBg} rounded-lg`}>
                      <span className="material-symbols-outlined text-[20px]">
                        {activity.type}
                      </span>
                    </div>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {activity.title}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
                  {activity.user}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${activity.statusBg} ${activity.statusColor}`}
                  >
                    {activity.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-500">{activity.time}</td>
                <td className="px-6 py-4 text-right">
                  <button className="text-gray-400 hover:text-primary transition-colors">
                    <span className="material-symbols-outlined text-[20px]">
                      visibility
                    </span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
