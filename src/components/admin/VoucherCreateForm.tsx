'use client';

import { useState } from 'react';

export default function VoucherCreateForm() {
  const [discountType, setDiscountType] = useState<'percentage' | 'fixed'>('percentage');
  const [voucherCode, setVoucherCode] = useState('');
  const [discountValue, setDiscountValue] = useState('');
  const [minOrder, setMinOrder] = useState('');
  const [maxDiscount, setMaxDiscount] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [selectedTargets, setSelectedTargets] = useState<string[]>(['Thợ xuất sắc']);

  const handleTargetToggle = (target: string) => {
    if (selectedTargets.includes(target)) {
      setSelectedTargets(selectedTargets.filter((t) => t !== target));
    } else {
      setSelectedTargets([...selectedTargets, target]);
    }
  };

  const generateRandomCode = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = '';
    for (let i = 0; i < 8; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setVoucherCode(code);
  };

  return (
    <div className="w-full xl:w-[420px] shrink-0">
      <div className="bg-white dark:bg-[#2a2d31] rounded-2xl border border-[#e8f0f2] dark:border-gray-800 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.05)] sticky top-24">
        <div className="p-5 border-b border-[#e8f0f2] dark:border-gray-800 flex justify-between items-center bg-gradient-to-r from-[#1f8aad]/5 to-transparent rounded-t-2xl">
          <h3 className="font-heading text-lg font-bold text-[#1f8aad] dark:text-[#1f8aad]">
            Tạo mã mới
          </h3>
          <div
            className="size-8 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center shadow-sm cursor-help text-[#647587]"
            title="Trợ giúp"
          >
            <span className="material-symbols-outlined text-[18px]">info</span>
          </div>
        </div>

        <form className="p-6 flex flex-col gap-5">
          {/* Code Input */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold uppercase text-[#647587] tracking-wide">
              Mã giảm giá
            </label>
            <div className="flex rounded-lg border border-[#d1e0e5] dark:border-gray-700 bg-white dark:bg-gray-900 overflow-hidden focus-within:ring-2 focus-within:ring-[#1f8aad]/20 transition-all">
              <input
                className="flex-1 px-4 py-2.5 outline-none bg-transparent text-sm font-bold uppercase placeholder:font-normal placeholder:text-gray-400 placeholder:normal-case"
                placeholder="VD: SALE50"
                type="text"
                value={voucherCode}
                onChange={(e) => setVoucherCode(e.target.value.toUpperCase())}
              />
              <button
                className="px-3 text-[#1f8aad] text-xs font-bold hover:bg-blue-50 dark:hover:bg-gray-800 transition-colors"
                type="button"
                onClick={generateRandomCode}
              >
                TẠO TỰ ĐỘNG
              </button>
            </div>
          </div>

          {/* Discount Type */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold uppercase text-[#647587] tracking-wide">
              Loại giảm giá
            </label>
            <div className="flex gap-3">
              <label className="flex-1 cursor-pointer">
                <input
                  checked={discountType === 'percentage'}
                  className="peer sr-only"
                  name="discount_type"
                  type="radio"
                  onChange={() => setDiscountType('percentage')}
                />
                <div className="h-10 rounded-lg border border-[#d1e0e5] dark:border-gray-700 flex items-center justify-center gap-2 text-sm font-medium text-[#647587] bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 peer-checked:border-[#1f8aad] peer-checked:bg-[#1f8aad]/5 peer-checked:text-[#1f8aad] transition-all">
                  <span className="material-symbols-outlined text-[18px]">percent</span>
                  Theo %
                </div>
              </label>
              <label className="flex-1 cursor-pointer">
                <input
                  checked={discountType === 'fixed'}
                  className="peer sr-only"
                  name="discount_type"
                  type="radio"
                  onChange={() => setDiscountType('fixed')}
                />
                <div className="h-10 rounded-lg border border-[#d1e0e5] dark:border-gray-700 flex items-center justify-center gap-2 text-sm font-medium text-[#647587] bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 peer-checked:border-[#1f8aad] peer-checked:bg-[#1f8aad]/5 peer-checked:text-[#1f8aad] transition-all">
                  <span className="material-symbols-outlined text-[18px]">attach_money</span>
                  Số tiền
                </div>
              </label>
            </div>

            {/* Value Input */}
            <div className="mt-1 relative">
              <input
                className="w-full px-4 py-2.5 rounded-lg border border-[#d1e0e5] dark:border-gray-700 bg-white dark:bg-gray-900 outline-none focus:ring-2 focus:ring-[#1f8aad]/20 transition-all text-sm font-medium"
                placeholder="Nhập mức giảm..."
                type="number"
                value={discountValue}
                onChange={(e) => setDiscountValue(e.target.value)}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">
                {discountType === 'percentage' ? '%' : 'đ'}
              </span>
            </div>
          </div>

          {/* Conditions */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold uppercase text-[#647587] tracking-wide">
              Điều kiện áp dụng
            </label>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <span className="text-xs text-[#647587] mb-1 block">Đơn tối thiểu</span>
                <input
                  className="w-full px-3 py-2 rounded-lg border border-[#d1e0e5] dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:outline-none focus:border-[#1f8aad]"
                  placeholder="0 đ"
                  type="text"
                  value={minOrder}
                  onChange={(e) => setMinOrder(e.target.value)}
                />
              </div>
              <div>
                <span className="text-xs text-[#647587] mb-1 block">Giảm tối đa</span>
                <input
                  className="w-full px-3 py-2 rounded-lg border border-[#d1e0e5] dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:outline-none focus:border-[#1f8aad]"
                  placeholder="Không GH"
                  type="text"
                  value={maxDiscount}
                  onChange={(e) => setMaxDiscount(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Target Audience */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold uppercase text-[#647587] tracking-wide">
              Đối tượng áp dụng
            </label>
            <div className="flex flex-wrap gap-2">
              {['Chủ nhà mới', 'Thợ xuất sắc', 'Khách VIP'].map((target) => (
                <label key={target} className="cursor-pointer">
                  <input
                    checked={selectedTargets.includes(target)}
                    className="peer sr-only"
                    type="checkbox"
                    onChange={() => handleTargetToggle(target)}
                  />
                  <div className="px-3 py-1.5 rounded-full border border-[#d1e0e5] dark:border-gray-700 bg-white dark:bg-gray-900 text-xs font-medium text-[#647587] peer-checked:bg-[#1f8aad] peer-checked:border-[#1f8aad] peer-checked:text-white transition-all select-none">
                    {target}
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Expiry Date */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold uppercase text-[#647587] tracking-wide">
              Thời gian hiệu lực
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#647587] material-symbols-outlined text-[18px]">
                calendar_today
              </span>
              <input
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#d1e0e5] dark:border-gray-700 bg-white dark:bg-gray-900 outline-none focus:ring-2 focus:ring-[#1f8aad]/20 transition-all text-sm text-[#647587]"
                type="date"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
              />
            </div>
          </div>

          {/* Live Preview Widget */}
          <div className="mt-2 p-4 bg-[#f0f4f6] dark:bg-gray-800/50 rounded-xl border border-dashed border-gray-300 dark:border-gray-600">
            <p className="text-[10px] uppercase font-bold text-gray-400 mb-2">
              Xem trước voucher
            </p>
            {/* Voucher Ticket */}
            <div className="flex bg-white dark:bg-gray-700 rounded-lg overflow-hidden shadow-sm h-24">
              {/* Left side (Decor) */}
              <div className="w-24 bg-[#1f8aad] flex items-center justify-center relative">
                <span className="material-symbols-outlined text-white text-4xl opacity-50">
                  shopping_bag
                </span>
                {/* Circles for holes */}
                <div className="absolute -top-3 right-0 size-6 bg-[#f0f4f6] dark:bg-gray-800 rounded-full translate-x-1/2"></div>
                <div className="absolute -bottom-3 right-0 size-6 bg-[#f0f4f6] dark:bg-gray-800 rounded-full translate-x-1/2"></div>
              </div>
              {/* Right Side (Info) */}
              <div className="flex-1 p-3 flex flex-col justify-center relative">
                <div className="text-lg font-bold text-[#1f8aad]">
                  {discountValue ? `${discountValue}${discountType === 'percentage' ? '%' : 'k'} OFF` : '20% OFF'}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-300 line-clamp-1">
                  {minOrder ? `Cho đơn hàng từ ${minOrder}` : 'Cho đơn hàng từ 500k'}
                </div>
                <div className="text-[10px] text-gray-400 mt-1">
                  HSD: {expiryDate ? new Date(expiryDate).toLocaleDateString('vi-VN') : '30/12/2024'}
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 mt-2">
            <button
              className="flex-1 px-4 py-2.5 rounded-lg border border-[#d1e0e5] dark:border-gray-700 text-[#647587] hover:bg-gray-50 dark:hover:bg-gray-800 font-medium text-sm transition-colors"
              type="button"
            >
              Hủy bỏ
            </button>
            <button
              className="flex-[2] px-4 py-2.5 rounded-lg bg-[#1f8aad] hover:bg-[#166a85] text-white font-bold text-sm shadow-lg shadow-[#1f8aad]/30 transition-all flex items-center justify-center gap-2"
              type="button"
            >
              <span className="material-symbols-outlined text-[18px]">add</span>
              Tạo voucher
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
