import Link from 'next/link';

export default function WorkersHeader() {
  return (
    <>
      {/* Breadcrumb */}
      <header className="h-16 flex items-center justify-between px-6 bg-background-light dark:bg-background-dark border-b border-border-light dark:border-border-dark shrink-0 -mx-8 px-8 mb-6">
        <div className="flex items-center gap-2 text-sm">
          <Link className="text-[#647587] dark:text-[#94a3b8] hover:text-primary transition-colors" href="#">
            Trang chủ
          </Link>
          <span className="text-[#cbd5e1] dark:text-[#475569]">/</span>
          <Link className="text-[#647587] dark:text-[#94a3b8] hover:text-primary transition-colors" href="/admin/users">
            Quản lý người dùng
          </Link>
          <span className="text-[#cbd5e1] dark:text-[#475569]">/</span>
          <span className="font-semibold text-[#111417] dark:text-white">
            Danh sách thợ
          </span>
        </div>
        <button className="size-9 flex items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-[#647587] dark:text-[#94a3b8] transition-colors relative">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full border-2 border-white dark:border-[#22262a]" />
        </button>
      </header>

      {/* Page Heading */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h2 className="text-3xl font-bold tracking-tight text-[#111417] dark:text-white">
            Danh sách Thợ
          </h2>
          <p className="text-[#647587] dark:text-[#94a3b8] text-base">
            Quản lý hồ sơ, trạng thái hoạt động và hiệu suất làm việc của
            đối tác.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="h-10 px-4 rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark text-[#111417] dark:text-white text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center gap-2 shadow-sm">
            <span className="material-symbols-outlined text-[20px]">
              file_download
            </span>
            Xuất dữ liệu
          </button>
          <button className="h-10 px-4 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-blue-600 transition-colors flex items-center gap-2 shadow-sm shadow-blue-200 dark:shadow-none">
            <span className="material-symbols-outlined text-[20px]">add</span>
            Thêm thợ mới
          </button>
        </div>
      </div>
    </>
  );
}
