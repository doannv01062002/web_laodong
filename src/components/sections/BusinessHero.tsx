'use client';

import { useState, FormEvent } from 'react';

export default function BusinessHero() {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    companyName: '',
    industry: '',
    quantity: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // TODO: Submit form to backend
  };

  return (
    <div className="relative w-full bg-background-dark overflow-hidden">
      {/* Abstract Background Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary rounded-full blur-3xl mix-blend-screen" />
        <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-blue-400 rounded-full blur-[128px] mix-blend-overlay" />
        <div
          className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-30"
          style={{
            backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBLv8sfNYT-X4qyoJOotQQWn625YWcvBeZsOQnEmwQ6K7YIJRRs32mxwr2bDxbdyGrVWmcaJf8imOYKwA_VsFwdSFJzjzHS0OVvU_tv6uSLOxjwfeMgYt6-NbK7jvKyLf6hfRnBK1vvtFFG89n_4Ja9sNj6D3ZJ3eKFHZcwLhm5ph8jCmqlAJNRGfe7Ekwrg5LekylqgAxRwy3qr37WhZzo75BU4AjES_Vd5DnmIe3b6z11Z_NJfdKjD-UO4tyhdS_SDXMmoDVDmNQ')`,
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 w-fit border border-white/20 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs font-medium text-white uppercase tracking-wider">
                Nền tảng tuyển dụng 4.0
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.1] tracking-tight">
              Giải pháp cung ứng <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-primary">
                lao động phổ thông
              </span>
              <br />
              quy mô lớn.
            </h1>

            {/* Description */}
            <p className="text-lg text-gray-300 max-w-xl leading-relaxed">
              Kết nối ngay với 100,000+ hồ sơ công nhân, thợ lành nghề đã xác
              thực danh tính. Tối ưu chi phí tuyển dụng và đơn giản hóa quy
              trình quản lý nhân sự cho nhà máy, công trường.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-6 pt-4">
              <div className="flex flex-col gap-1">
                <span className="text-3xl font-bold text-white">100k+</span>
                <span className="text-sm text-gray-400">Hồ sơ sẵn sàng</span>
              </div>
              <div className="w-px h-12 bg-white/10" />
              <div className="flex flex-col gap-1">
                <span className="text-3xl font-bold text-white">48h</span>
                <span className="text-sm text-gray-400">Thời gian đáp ứng</span>
              </div>
              <div className="w-px h-12 bg-white/10" />
              <div className="flex flex-col gap-1">
                <span className="text-3xl font-bold text-white">100%</span>
                <span className="text-sm text-gray-400">Minh bạch pháp lý</span>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-5">
            <div className="bg-white dark:bg-surface-dark rounded-2xl shadow-2xl shadow-black/20 overflow-hidden border border-gray-100 dark:border-gray-700">
              {/* Form Header */}
              <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-white/5">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">
                    assignment_ind
                  </span>
                  Đăng ký tư vấn chuyên sâu
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Nhận báo giá và hồ sơ mẫu trong 30 phút
                </p>
              </div>

              {/* Form Fields */}
              <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                      Họ và tên
                    </span>
                    <input
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-400"
                      placeholder="Nguyễn Văn A"
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                      Số điện thoại
                    </span>
                    <input
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-400"
                      placeholder="0909 xxx xxx"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                    Tên doanh nghiệp
                  </span>
                  <input
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-400"
                    placeholder="Công ty Cổ phần ABC..."
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    required
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                    Nhu cầu nhân sự
                  </span>
                  <div className="relative">
                    <select
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none appearance-none transition-all"
                      name="industry"
                      value={formData.industry}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Chọn lĩnh vực</option>
                      <option value="manufacturing">Sản xuất / Nhà máy</option>
                      <option value="construction">Xây dựng / Công trình</option>
                      <option value="logistics">Kho vận / Giao hàng</option>
                      <option value="other">Khác</option>
                    </select>
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                      <span className="material-symbols-outlined text-[20px]">
                        expand_more
                      </span>
                    </span>
                  </div>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                    Số lượng dự kiến
                  </span>
                  <input
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-400"
                    placeholder="Ví dụ: 50"
                    type="number"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    required
                  />
                </label>

                <button
                  type="submit"
                  className="mt-2 w-full flex items-center justify-center gap-2 h-12 bg-primary hover:bg-blue-600 text-white font-bold rounded-lg transition-all shadow-lg shadow-primary/20 group"
                >
                  <span>Gửi yêu cầu tư vấn</span>
                  <span className="material-symbols-outlined text-[20px] group-hover:translate-x-1 transition-transform">
                    arrow_forward
                  </span>
                </button>

                <p className="text-[11px] text-center text-gray-400 mt-1">
                  Bằng việc đăng ký, bạn đồng ý với
                  <a className="underline hover:text-primary" href="#">
                    {' '}
                    Điều khoản dịch vụ
                  </a>
                  {' '}của chúng tôi.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
