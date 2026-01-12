'use client';

import { useState, FormEvent } from 'react';

interface LoginFormProps {
  onSubmit: (email: string, password: string, rememberMe: boolean) => Promise<void>;
  isLoading?: boolean;
}

export default function LoginForm({ onSubmit, isLoading = false }: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Vui lòng điền đầy đủ thông tin');
      return;
    }

    try {
      await onSubmit(email, password, rememberMe);
    } catch (err) {
      setError('Đăng nhập thất bại. Vui lòng thử lại.');
      console.error(err);
    }
  };

  return (
    <div className="w-full max-w-[440px] flex flex-col bg-white dark:bg-[#1A232E] rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.3)] border border-slate-100 dark:border-slate-800 overflow-hidden transition-all duration-300">
      {/* Card Header */}
      <div className="flex flex-col items-center pt-10 pb-2 px-8">
        {/* Logo */}
        <div className="h-14 w-14 rounded-lg bg-gradient-to-tr from-[#3c8cdd] to-blue-400 flex items-center justify-center text-white shadow-lg shadow-[#3c8cdd]/30 mb-6">
          <span className="material-symbols-outlined text-3xl">admin_panel_settings</span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white text-center">
          Quản trị hệ thống
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 text-center">
          Vui lòng đăng nhập để tiếp tục quản lý <br />
          nền tảng lao động.
        </p>
      </div>

      {/* Form Section */}
      <form onSubmit={handleSubmit} className="flex flex-col p-8 pt-6 gap-5">
        {/* Error Message */}
        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        {/* Email/Username Field */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 ml-1" htmlFor="email">
            Tên đăng nhập hoặc Email
          </label>
          <div className="relative group">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#3c8cdd] transition-colors duration-200 flex items-center">
              <span className="material-symbols-outlined text-[20px]">person</span>
            </div>
            <input
              className="form-input block w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 pl-10 pr-4 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:border-[#3c8cdd] focus:ring-1 focus:ring-[#3c8cdd]/20 focus:bg-white dark:focus:bg-black transition-all duration-200"
              id="email"
              placeholder="admin@example.com"
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
              required
            />
          </div>
        </div>

        {/* Password Field */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 ml-1" htmlFor="password">
            Mật khẩu
          </label>
          <div className="relative group">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#3c8cdd] transition-colors duration-200 flex items-center">
              <span className="material-symbols-outlined text-[20px]">lock</span>
            </div>
            <input
              className="form-input block w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 pl-10 pr-10 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:border-[#3c8cdd] focus:ring-1 focus:ring-[#3c8cdd]/20 focus:bg-white dark:focus:bg-black transition-all duration-200"
              id="password"
              placeholder="Nhập mật khẩu"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLoading}
              required
            />
            <button
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer flex items-center transition-colors disabled:opacity-50"
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              disabled={isLoading}
            >
              <span className="material-symbols-outlined text-[20px]">
                {showPassword ? 'visibility' : 'visibility_off'}
              </span>
            </button>
          </div>
        </div>

        {/* Options Row */}
        <div className="flex items-center justify-between mt-1">
          <label className="flex items-center gap-2 cursor-pointer group">
            <input
              className="form-checkbox h-4 w-4 rounded border-slate-300 text-[#3c8cdd] focus:ring-[#3c8cdd]/20 transition duration-150 ease-in-out cursor-pointer disabled:opacity-50"
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              disabled={isLoading}
            />
            <span className="text-sm text-slate-600 dark:text-slate-400 group-hover:text-slate-800 dark:group-hover:text-slate-200 transition-colors">
              Ghi nhớ đăng nhập
            </span>
          </label>
          <a
            className="text-sm font-medium text-[#3c8cdd] hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            href="#"
          >
            Quên mật khẩu?
          </a>
        </div>

        {/* Submit Button */}
        <button
          className="mt-2 w-full bg-[#3c8cdd] hover:bg-blue-600 disabled:bg-slate-400 disabled:cursor-not-allowed text-white font-bold py-3.5 rounded-lg shadow-lg shadow-blue-500/20 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 group"
          type="submit"
          disabled={isLoading}
        >
          <span>{isLoading ? 'Đang đăng nhập...' : 'Đăng nhập'}</span>
          {!isLoading && (
            <span className="material-symbols-outlined text-[20px] group-hover:translate-x-1 transition-transform">
              arrow_forward
            </span>
          )}
        </button>
      </form>

      {/* Footer / Help */}
      <div className="bg-slate-50 dark:bg-slate-900/30 border-t border-slate-100 dark:border-slate-800 px-8 py-4 flex items-center justify-center">
        <p className="text-xs text-slate-500 dark:text-slate-500">
          Cần hỗ trợ kỹ thuật?{' '}
          <a className="text-slate-700 dark:text-slate-300 font-semibold hover:underline" href="#">
            Liên hệ IT Support
          </a>
        </p>
      </div>
    </div>
  );
}
