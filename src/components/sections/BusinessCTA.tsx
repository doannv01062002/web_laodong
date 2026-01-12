export default function BusinessCTA() {
  return (
    <div className="py-16 bg-primary dark:bg-primary-dark">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">
          Sẵn sàng tối ưu hóa đội ngũ nhân sự?
        </h2>
        <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
          Đừng để thiếu hụt lao động làm chậm tiến độ dự án. Hãy để chúng tôi
          đồng hành cùng sự phát triển của doanh nghiệp bạn.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button className="px-8 py-3 bg-white text-primary font-bold rounded-lg hover:bg-gray-50 transition-colors shadow-lg">
            Đăng ký tư vấn ngay
          </button>
          <button className="px-8 py-3 bg-blue-700 text-white font-bold rounded-lg hover:bg-blue-800 transition-colors border border-blue-500">
            Gọi hotline: 1900 1234
          </button>
        </div>
      </div>
    </div>
  );
}
