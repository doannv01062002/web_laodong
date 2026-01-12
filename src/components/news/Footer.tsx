export default function Footer() {
  return (
    <footer className="bg-[#fdfdfc] dark:bg-[#1b1c1d] pt-16 pb-8 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 text-[#5f8676] mb-4">
              <span className="material-symbols-outlined">work</span>
              <span className="text-xl font-bold text-[#131615] dark:text-white">
                LaborConnect
              </span>
            </div>
            <p className="text-sm text-[#6b7b74] dark:text-gray-400 leading-relaxed">
              Nền tảng kết nối việc làm phổ thông uy tín hàng đầu. Chúng tôi cam kết mang lại cơ hội việc làm minh bạch và an toàn.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-[#131615] dark:text-white mb-4">
              Khám phá
            </h4>
            <ul className="space-y-3 text-sm text-[#6b7b74] dark:text-gray-400">
              <li>
                <a className="hover:text-[#5f8676] transition-colors" href="#">
                  Việc làm mới nhất
                </a>
              </li>
              <li>
                <a className="hover:text-[#5f8676] transition-colors" href="#">
                  Người tìm việc
                </a>
              </li>
              <li>
                <a className="hover:text-[#5f8676] transition-colors" href="#">
                  Blog chia sẻ
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-[#131615] dark:text-white mb-4">
              Hỗ trợ
            </h4>
            <ul className="space-y-3 text-sm text-[#6b7b74] dark:text-gray-400">
              <li>
                <a className="hover:text-[#5f8676] transition-colors" href="#">
                  Trung tâm trợ giúp
                </a>
              </li>
              <li>
                <a className="hover:text-[#5f8676] transition-colors" href="#">
                  Quy định an toàn
                </a>
              </li>
              <li>
                <a className="hover:text-[#5f8676] transition-colors" href="#">
                  Liên hệ
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-[#131615] dark:text-white mb-4">
              Theo dõi chúng tôi
            </h4>
            <div className="flex gap-4">
              <a
                className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-[#6b7b74] hover:bg-[#5f8676] hover:text-white transition-colors"
                href="#"
              >
                <span className="font-bold text-sm">Fb</span>
              </a>
              <a
                className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-[#6b7b74] hover:bg-[#5f8676] hover:text-white transition-colors"
                href="#"
              >
                <span className="font-bold text-sm">In</span>
              </a>
              <a
                className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-[#6b7b74] hover:bg-[#5f8676] hover:text-white transition-colors"
                href="#"
              >
                <span className="font-bold text-sm">Yt</span>
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[#6b7b74] dark:text-gray-500">
            © 2024 LaborConnect. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-[#6b7b74] dark:text-gray-500">
            <a className="hover:text-[#131615] dark:hover:text-white" href="#">
              Điều khoản sử dụng
            </a>
            <a className="hover:text-[#131615] dark:hover:text-white" href="#">
              Chính sách bảo mật
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
