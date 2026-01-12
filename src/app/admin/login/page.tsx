'use client';

import { useState } from 'react';
import LoginForm from '@/components/auth/LoginForm';
import { useRouter } from 'next/navigation';

export default function AdminLoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (email: string, password: string, rememberMe: boolean) => {
    setIsLoading(true);
    try {
      // TODO: Thêm logic xác thực thực tế
      // const response = await fetch('/api/auth/login', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ email, password, rememberMe }),
      // });

      // Mô phỏng delay API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Redirect đến dashboard sau đăng nhập thành công
      router.push('/admin/dashboard');
    } catch (error) {
      console.error('Login error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden">
      {/* Background Layer */}
      <div className="absolute inset-0 z-0">
        {/* Image Background */}
        <div
          className="absolute inset-0 h-full w-full bg-cover bg-center opacity-40 dark:opacity-20 transition-opacity duration-500"
          style={{
            backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBevbYbnoJ7N4cN4EwNgIv8HplyRKzrm-XIv0KN6K0nYBANOrjAve9ddgKthoATUIWhNeRiaOZ_piVkcp9c4nbUsUixasiGPekEjQo9krVBIiZZIW9csdQp0zO9vUlFVjxGGevfjz90pKbT8il2dx5fsEwc9Y-Zl5nzuJTuEJmQbG2_PIHZy182fQME3GvmaJFDZnuQLfkGk4eqV64g91dtTf7oxnnR5J0A5pab2nLycWR6kuDCcGudXgQCdkjoeDCzhOT0nVHmdJ4')`,
          }}
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/80 via-white/60 to-blue-100/80 dark:from-slate-900/90 dark:via-[#121920]/80 dark:to-slate-900/90 mix-blend-overlay" />
        {/* Solid Overlay for better text contrast */}
        <div className="absolute inset-0 bg-white/30 dark:bg-black/40" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 flex flex-1 flex-col justify-center items-center p-4 sm:p-6 lg:p-8">
        {/* Login Form Component */}
        <LoginForm onSubmit={handleLogin} isLoading={isLoading} />

        {/* Bottom Links */}
        <div className="mt-8 flex gap-6 text-sm text-slate-500/80 dark:text-slate-400/60 font-medium">
          <a className="hover:text-slate-700 dark:hover:text-slate-200 transition-colors" href="#">
            Điều khoản
          </a>
          <a className="hover:text-slate-700 dark:hover:text-slate-200 transition-colors" href="#">
            Bảo mật
          </a>
          <a className="hover:text-slate-700 dark:hover:text-slate-200 transition-colors" href="#">
            Về chúng tôi
          </a>
        </div>
      </div>
    </div>
  );
}
