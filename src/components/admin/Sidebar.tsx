'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Sidebar() {
  const pathname = usePathname();
  const [expandedMenu, setExpandedMenu] = useState<string | null>('users');
  const [isCollapsed, setIsCollapsed] = useState(false);

  const isUserManagementActive = pathname.includes('/admin/users');

  const navSections = [
    {
      title: 'Tổng quan',
      items: [
        { icon: 'dashboard', label: 'Dashboard', href: '/admin/dashboard' },
      ],
    },
    {
      title: 'Quản lý',
      items: [
        {
          icon: 'group',
          label: 'Quản lý người dùng',
          href: '/admin/users',
          submenu: [
            { label: 'Chủ nhà (Employers)', href: '/admin/users/landlords' },
            { label: 'Người tìm việc (Workers)', href: '/admin/users/workers' },
          ],
        },
        { icon: 'article', label: 'Tin đăng', href: '/admin/jobs' },
        { icon: 'image', label: 'Quản lý Banner', href: '/admin/banners' },
        { icon: 'local_offer', label: 'Khuyến mãi', href: '/admin/vouchers' },
        { icon: 'payments', label: 'Giao dịch', href: '/admin/finance' },
      ],
    },
    {
      title: 'Hệ thống',
      items: [
        { icon: 'bar_chart', label: 'Báo cáo', href: '/admin/reports' },
        { icon: 'settings', label: 'Cài đặt', href: '/admin/settings' },
      ],
    },
  ];

  return (
    <aside className={`hidden lg:flex flex-col h-full bg-white dark:bg-[#111c2d] border-r border-gray-200 dark:border-gray-800 flex-shrink-0 transition-all duration-300 ${
      isCollapsed ? 'w-20' : 'w-64'
    }`}>
      {/* Logo */}
      <div className={`p-6 flex items-center border-b border-gray-200 dark:border-gray-800 ${
        isCollapsed ? 'justify-center' : 'gap-3'
      }`}>
        <div className="h-10 w-10 bg-[#1b7898] rounded-xl flex items-center justify-center text-white shrink-0">
          <span className="material-symbols-outlined text-lg" style={{fontSize: '24px'}}>admin_panel_settings</span>
        </div>
        {!isCollapsed && (
          <div>
            <h1 className="text-base font-bold text-gray-900 dark:text-white leading-tight">
              AdminPortal
            </h1>
          </div>
        )}
      </div>

      {/* Toggle Button */}
      <div className="px-4 pt-4 pb-2">
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-[#1b7898] dark:hover:text-[#4db8d8] transition-colors group"
          title={isCollapsed ? 'Mở rộng' : 'Thu gọn'}
        >
          <span className="material-symbols-outlined text-[20px] group-hover:scale-110 transition-transform">
            {isCollapsed ? 'chevron_right' : 'chevron_left'}
          </span>
          {!isCollapsed && <span className="text-xs font-medium">Thu gọn</span>}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-4 overflow-y-auto">
        {navSections.map((section) => (
          <div key={section.title}>
            {!isCollapsed && (
              <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2 px-2">
                {section.title}
              </p>
            )}
            <div className="space-y-1">
              {section.items.map((item) => (
                <div key={item.href}>
                  {item.submenu ? (
                    <>
                      <button
                        onClick={() => !isCollapsed && setExpandedMenu(expandedMenu === item.label ? null : item.label)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                          isCollapsed ? 'justify-center' : ''
                        } ${
                          isUserManagementActive && item.label === 'Quản lý người dùng'
                            ? 'bg-[#1b7898]/10 text-[#1b7898] dark:bg-[#1b7898]/20 dark:text-[#4db8d8]'
                            : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-200'
                        }`}
                        title={isCollapsed ? item.label : ''}
                      >
                        <span className="material-symbols-outlined">{item.icon}</span>
                        {!isCollapsed && (
                          <>
                            <span className="font-medium text-sm flex-1">{item.label}</span>
                            <span className={`material-symbols-outlined text-sm transition-transform ${expandedMenu === item.label ? 'rotate-180' : ''}`}>
                              expand_more
                            </span>
                          </>
                        )}
                      </button>
                      {/* Submenu */}
                      {!isCollapsed && item.submenu && expandedMenu === item.label && (
                        <div className="ml-9 mt-1 flex flex-col gap-1 border-l-2 border-[#1b7898]/20 pl-3">
                          {item.submenu.map((subitem) => (
                            <Link
                              key={subitem.href}
                              href={subitem.href}
                              className={`text-sm font-medium py-1.5 px-2 rounded transition-colors block ${
                                pathname === subitem.href
                                  ? 'text-[#1b7898] dark:text-[#4db8d8] bg-[#1b7898]/5 dark:bg-[#1b7898]/10'
                                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                              }`}
                            >
                              {subitem.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                        isCollapsed ? 'justify-center' : ''
                      } ${
                        pathname === item.href
                          ? 'bg-[#1b7898]/10 text-[#1b7898] dark:bg-[#1b7898]/20 dark:text-[#4db8d8]'
                          : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-200'
                      }`}
                      title={isCollapsed ? item.label : ''}
                    >
                      <span className="material-symbols-outlined">{item.icon}</span>
                      {!isCollapsed && <span className="font-medium text-sm">{item.label}</span>}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* Profile Section */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-800">
        <div className={`flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-colors ${
          isCollapsed ? 'justify-center' : ''
        }`}>
          <div
            className="h-8 w-8 rounded-full bg-gray-200 bg-cover bg-center shrink-0 flex items-center justify-center text-gray-500"
            style={{
              backgroundImage: `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="%23e5e7eb"/><circle cx="12" cy="10" r="3" fill="%239ca3af"/><path d="M12 14c-3.314 0-6 1.343-6 3v2h12v-2c0-1.657-2.686-3-6-3z" fill="%239ca3af"/></svg>')`,
              backgroundSize: 'cover',
            }}
          />
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                Admin User
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                admin@system.com
              </p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
