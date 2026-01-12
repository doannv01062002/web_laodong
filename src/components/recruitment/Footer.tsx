export default function Footer() {
  return (
    <footer
      className="bg-white dark:bg-[#2d2d2d] border-t border-gray-200 dark:border-gray-700 pt-16 pb-8"
      id="hotro"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 text-[#208fdf] mb-4">
              <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: '"FILL" 1' }}>
                handshake
              </span>
              <span className="text-lg font-bold text-[#0e151b] dark:text-white">
                LaborConnect
              </span>
            </div>
            <p className="text-[#507895] dark:text-gray-400 text-sm mb-4">
              Nền tảng kết nối lao động phổ thông hàng đầu Việt Nam. Nâng tầm giá trị người lao động.
            </p>
            <div className="flex gap-4">
              <a className="text-gray-400 hover:text-[#208fdf] transition-colors" href="#">
                <span className="material-symbols-outlined">social_leaderboard</span>
              </a>
              <a className="text-gray-400 hover:text-[#208fdf] transition-colors" href="#">
                <span className="material-symbols-outlined">mail</span>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-[#0e151b] dark:text-white mb-4">
              Công ty
            </h4>
            <ul className="space-y-2 text-sm text-[#507895] dark:text-gray-400">
              <li><a className="hover:text-[#208fdf]" href="#">Về chúng tôi</a></li>
              <li><a className="hover:text-[#208fdf]" href="#">Tuyển dụng</a></li>
              <li><a className="hover:text-[#208fdf]" href="#">Tin tức</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-[#0e151b] dark:text-white mb-4">
              Hỗ trợ
            </h4>
            <ul className="space-y-2 text-sm text-[#507895] dark:text-gray-400">
              <li><a className="hover:text-[#208fdf]" href="#">Trung tâm trợ giúp</a></li>
              <li><a className="hover:text-[#208fdf]" href="#">Quy chế hoạt động</a></li>
              <li><a className="hover:text-[#208fdf]" href="#">Chính sách bảo mật</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-[#0e151b] dark:text-white mb-4">
              Liên hệ
            </h4>
            <ul className="space-y-2 text-sm text-[#507895] dark:text-gray-400">
              <li className="flex items-start gap-2">
                <span className="material-symbols-outlined text-base mt-0.5">location_on</span>
                <span>Tầng 12, Tòa nhà TechHub, Quận 1, TP.HCM</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-base">call</span>
                <span>1900 1234</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-base">mail</span>
                <span>hotro@laborconnect.vn</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-100 dark:border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-400">
            © 2024 LaborConnect. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a className="text-xs text-gray-400 hover:text-[#208fdf]" href="#">
              Điều khoản sử dụng
            </a>
            <a className="text-xs text-gray-400 hover:text-[#208fdf]" href="#">
              Chính sách riêng tư
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
