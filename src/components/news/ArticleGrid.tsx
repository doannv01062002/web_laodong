export default function ArticleGrid() {
  const articles = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&h=600&fit=crop',
      category: { label: 'Kỹ thuật', color: 'bg-[#5f8676]' },
      title: 'An toàn lao động: Những điều thợ điện lạnh cần lưu ý khi làm việc trên cao',
      excerpt: 'Hướng dẫn chi tiết về quy trình an toàn, trang bị bảo hộ cần thiết để tránh tai nạn đáng tiếc khi lắp đặt điều hòa.',
      author: { name: 'Minh Tuấn', avatar: 'https://i.pravatar.cc/150?img=33' },
      date: '10/05/2024',
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?w=800&h=600&fit=crop',
      category: { label: 'Mẹo tìm việc', color: 'bg-[#B89F7C]' },
      title: 'Bí quyết xây dựng hồ sơ giúp việc "đắt khách" ngay từ lần đầu tiên',
      excerpt: 'Cách chụp ảnh hồ sơ, viết giới thiệu bản thân thân thiện và chuyên nghiệp để thu hút chủ nhà.',
      author: { name: 'Lan Anh', avatar: 'https://i.pravatar.cc/150?img=45' },
      date: '09/05/2024',
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop',
      category: { label: 'Tin hệ thống', color: 'bg-[#5f8676]' },
      title: 'Cập nhật LaborConnect v2.0: Tính năng xác thực danh tính mới',
      excerpt: 'Để tăng cường độ tin cậy, chúng tôi ra mắt tính năng xác thực qua CCCD gắn chip. Xem hướng dẫn chi tiết tại đây.',
      author: { name: 'Admin Team', avatar: null },
      date: '08/05/2024',
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=600&fit=crop',
      category: { label: 'Kinh nghiệm nghề', color: 'bg-[#B89F7C]' },
      title: 'Câu chuyện thành công: Anh Nam tìm được công việc ổn định sau 2 ngày',
      excerpt: 'Chia sẻ từ người dùng thật về quá trình tìm việc nhanh chóng và hiệu quả thông qua nền tảng LaborConnect.',
      author: { name: 'Quốc Bảo', avatar: 'https://i.pravatar.cc/150?img=15' },
      date: '07/05/2024',
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=600&fit=crop',
      category: { label: 'Cảnh báo', color: 'bg-red-600' },
      title: 'Cảnh giác với chiêu trò "đặt cọc giữ chỗ" khi xin việc làm phổ thông',
      excerpt: 'Tuyệt đối không chuyển khoản trước bất kỳ khoản phí nào. Đây là dấu hiệu rõ ràng nhất của các tổ chức lừa đảo.',
      author: { name: 'Admin Team', avatar: null },
      date: '06/05/2024',
    },
    {
      id: 6,
      image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=800&h=600&fit=crop',
      category: { label: 'Đời sống', color: 'bg-[#5f8676]' },
      title: 'Làm sao để cân bằng sức khỏe khi làm việc ca đêm?',
      excerpt: 'Chế độ dinh dưỡng và nghỉ ngơi hợp lý dành cho công nhân, bảo vệ làm việc theo ca kíp để giữ gìn sức khỏe lâu dài.',
      author: { name: 'Hồng Hạnh', avatar: 'https://i.pravatar.cc/150?img=25' },
      date: '05/05/2024',
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {articles.map((article) => (
          <article
            key={article.id}
            className="group flex flex-col bg-white dark:bg-[#242628] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 dark:border-gray-800 cursor-pointer"
          >
            <div className="relative overflow-hidden aspect-[4/3]">
              <img
                alt={article.title}
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                src={article.image}
              />
              <div className="absolute top-4 left-4">
                <span className={`px-3 py-1 ${article.category.color} text-white text-xs font-bold rounded-full shadow-sm`}>
                  {article.category.label}
                </span>
              </div>
            </div>
            <div className="p-6 flex flex-col flex-1">
              <h3 className="text-xl font-bold font-serif text-[#131615] dark:text-white mb-3 group-hover:text-[#5f8676] transition-colors leading-tight">
                {article.title}
              </h3>
              <p className="text-[#6b7b74] dark:text-gray-400 text-sm mb-4 line-clamp-3">
                {article.excerpt}
              </p>
              <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700">
                <div className="flex items-center gap-2">
                  {article.author.avatar ? (
                    <div className="w-6 h-6 rounded-full bg-gray-200 overflow-hidden">
                      <img
                        alt={article.author.name}
                        className="w-full h-full object-cover"
                        src={article.author.avatar}
                      />
                    </div>
                  ) : (
                    <div className="w-6 h-6 rounded-full bg-[#5f8676] flex items-center justify-center text-white text-[10px]">
                      LC
                    </div>
                  )}
                  <span className="text-xs font-medium text-[#6b7b74]">
                    {article.author.name}
                  </span>
                </div>
                <span className="text-xs text-[#6b7b74]">{article.date}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
      
      {/* Pagination */}
      <div className="flex justify-center mt-12">
        <nav className="flex items-center gap-2">
          <button className="p-2 rounded-lg border border-transparent text-[#6b7b74] hover:text-[#5f8676] hover:bg-[#5f8676]/10 disabled:opacity-50">
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
          <button className="w-10 h-10 rounded-lg bg-[#5f8676] text-white font-bold text-sm shadow-sm">
            1
          </button>
          <button className="w-10 h-10 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-[#5f8676] hover:text-[#5f8676] text-[#6b7b74] font-bold text-sm bg-white dark:bg-[#242628] transition-colors">
            2
          </button>
          <button className="w-10 h-10 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-[#5f8676] hover:text-[#5f8676] text-[#6b7b74] font-bold text-sm bg-white dark:bg-[#242628] transition-colors">
            3
          </button>
          <span className="text-[#6b7b74] px-2">...</span>
          <button className="w-10 h-10 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-[#5f8676] hover:text-[#5f8676] text-[#6b7b74] font-bold text-sm bg-white dark:bg-[#242628] transition-colors">
            8
          </button>
          <button className="p-2 rounded-lg border border-transparent text-[#6b7b74] hover:text-[#5f8676] hover:bg-[#5f8676]/10">
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </nav>
      </div>
    </section>
  );
}
