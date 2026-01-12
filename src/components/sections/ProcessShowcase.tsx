export default function ProcessShowcase() {
  const steps = [
    {
      number: 1,
      title: 'Gửi yêu cầu & Tư vấn',
      description:
        'Chuyên viên của chúng tôi sẽ phân tích nhu cầu và đề xuất phương án tối ưu chi phí.',
    },
    {
      number: 2,
      title: 'Sàng lọc & Ghép nối',
      description:
        'Hệ thống AI tự động quét 100,000+ hồ sơ để tìm ra ứng viên phù hợp kỹ năng và vị trí địa lý.',
    },
    {
      number: 3,
      title: 'Triển khai & Quản lý',
      description:
        'Nhân sự có mặt tại công trường. Doanh nghiệp quản lý chấm công qua App tiện lợi.',
    },
  ];

  return (
    <div className="py-20 bg-white dark:bg-surface-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Image Side */}
          <div className="w-full lg:w-1/2 relative">
            {/* Background decorations */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-gray-100 dark:bg-gray-700 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse" />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse" />

            {/* Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500">
              <img
                alt="Kỹ sư đang kiểm tra công trường xây dựng với máy tính bảng"
                className="w-full h-auto object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCpx4Y0tWBX2M0DYJzKpuke6kKjdwjqvQP0aEWBtooB-auQdoAnnknFg1imxXT5eTEi8PgCSD_29jShR7OCxMs7ZaTGYKegGzaRHCne7_PID8s_oakmR6YPkmeMVKKgmXqEyI-O4sRDI_5iefgZGLUpiV2ssus6sTNwfBgU1Wcqjou2C9tnuqM1tOUPk4LWC84j_UPMQqfllJn3-h0ifd9Gx504wOherff4L4T2FJSPAv_IyL6KtEOvDFFz5sx0sLHnhZ8jB3-mV9k"
              />

              {/* Floating Card */}
              <div className="absolute bottom-6 left-6 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-lg flex items-center gap-4 max-w-xs">
                <div className="flex -space-x-3">
                  <img
                    alt="Worker profile 1"
                    className="w-10 h-10 rounded-full border-2 border-white dark:border-gray-800 object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4xBB5ZHRSrd_vtTiKTUcvmyvdE7qsDEz9LjnCtnVVDISH1FDjeYN5mnmhF-VKggWXQfuSvCyMVTQAYA33uRd20PX0avS27VA19xPFtgwuJh-OWcyLBi7GxI4FM6o9nnC8h6MYwiFoGw9aJV1ppPwJmAX5_r_usmoExgDK543OQ2X3TIInEvC2v8j96-2NSjtJbdCDQXoMaZzcc3k0yX87YJZpQz_Fn-lCzfMDmyz1eIRxx4fu_sAuQyKn_OMqC1LxYZpySLxfYPU"
                  />
                  <img
                    alt="Worker profile 2"
                    className="w-10 h-10 rounded-full border-2 border-white dark:border-gray-800 object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHGESwBWZ5QMCCrapUpztvBiDkHLwfZWMNdQtMxZVaVCBS0rEPelKY-EASgFF9jok5QleRKnn-7TlbCWCpNbZlEII6Ixan1bxeMpgiDRJaK9tp1Oap7fUyARCiHIZFvF4i5zTg2ypKeIyjw12PlxJpGugsfAJa-K0VINe_f3uDelg8FiPgURP_v4dRszCp4lUo47jpTiIPv-iGnBPqHXRDjpRN-0bMe01Xb0AZQsM8L4MFbP_MYUVTMTHAL_eBknOVA47ooVEbdf0"
                  />
                  <img
                    alt="Worker profile 3"
                    className="w-10 h-10 rounded-full border-2 border-white dark:border-gray-800 object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3ioxnvTaZ0pAFA01HV_9M6acOECoYuqjyc1NCnMdhGYlkRbc1IZeqRq-fHuzQq9cBVNmQe5XJP0t4yQwAHgV6GgmcJ2zs_xcu-zLubShTj-KgqGRZ29DVic9TKdDv37K1r398630Dfl7Qs2cSf7GnRz1FNbQe-yA7vzE-bGp6e8rT7Z0hKa5d_jIXGjqBDDHEGx93uUU1CSdiLqCB2F-pWx5Hd_IxwOsXd0mhm702CXk0J8Xr6e5lvFYu2Acth0P7iDh5FMDVCWo"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-gray-900 dark:text-white">
                    Đã cung cấp
                  </span>
                  <span className="text-[10px] text-gray-500">
                    50 nhân sự sáng nay
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Text Side */}
          <div className="w-full lg:w-1/2">
            <span className="text-primary font-bold text-sm tracking-widest uppercase mb-2 block">
              QUY TRÌNH TIN GỌN
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Từ yêu cầu đến nhân sự có mặt chỉ trong
              <span className="text-primary"> 48 giờ</span>
            </h2>

            <div className="space-y-8">
              {steps.map((step) => (
                <div key={step.number} className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-lg">
                    {step.number}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                      {step.title}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <button className="flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all">
                Tìm hiểu quy trình chi tiết
                <span className="material-symbols-outlined">arrow_right_alt</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
