export default function Header({ title }: { title: string }) {
  return (
    <header className="h-16 bg-surface-light dark:bg-surface-dark border-b border-border-light dark:border-gray-700 flex items-center justify-between px-6 shrink-0 z-10">
      <div className="flex items-center gap-4 md:hidden">
        <button className="p-2 -ml-2 text-text-secondary hover:text-primary">
          <span className="material-symbols-outlined">menu</span>
        </button>
        <span className="font-bold text-lg text-text-main dark:text-white">{title}</span>
      </div>
      <div className="hidden md:flex items-center gap-2 text-sm text-text-secondary dark:text-gray-400">
        <span className="hover:text-primary cursor-pointer">Dashboard</span>
        <span className="material-symbols-outlined text-[16px]">chevron_right</span>
        <span className="font-medium text-text-main dark:text-white">{title}</span>
      </div>
      <div className="flex items-center gap-4 ml-auto md:ml-0">
        <button className="size-10 rounded-full hover:bg-background-light dark:hover:bg-gray-800 flex items-center justify-center text-text-secondary dark:text-gray-400 relative transition-colors">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full border-2 border-surface-light dark:border-surface-dark"></span>
        </button>
        <div className="flex items-center gap-3 pl-4 border-l border-border-light dark:border-gray-700">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-text-main dark:text-white">Admin User</p>
            <p className="text-xs text-text-secondary dark:text-gray-400">Super Admin</p>
          </div>
          <div
            className="size-10 rounded-full bg-cover bg-center border-2 border-white dark:border-gray-700 shadow-sm"
            style={{
              backgroundImage: `url('https://i.pravatar.cc/150?img=5')`,
            }}
          ></div>
        </div>
      </div>
    </header>
  );
}
