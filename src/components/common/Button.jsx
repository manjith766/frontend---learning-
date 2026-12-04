import React from 'react';

const VARIANTS = {
  primary:
    'bg-[#8B5CF6] hover:bg-[#7C3AED] text-white border border-[#8B5CF6] shadow-sm shadow-[#8B5CF6]/20',
  secondary:
    'bg-[#172033] hover:bg-[#1E293B] text-[#F8FAFC] border border-[#273449] hover:border-[#3B4E6B]',
  blue:
    'bg-[#3B82F6] hover:bg-[#2563EB] text-white border border-[#3B82F6] shadow-sm shadow-[#3B82F6]/20',
  success:
    'bg-[#22C55E] hover:bg-[#16A34A] text-[#052E16] font-semibold border border-[#22C55E]',
  ghost:
    'bg-transparent hover:bg-[#172033] text-[#94A3B8] hover:text-[#F8FAFC] border border-transparent',
  danger:
    'bg-[#EF4444]/15 hover:bg-[#EF4444]/25 text-[#FCA5A5] border border-[#EF4444]/30',
};

const SIZES = {
  xs: 'px-2.5 py-1 text-xs rounded-[8px] gap-1.5',
  sm: 'px-3 py-1.5 text-xs font-medium rounded-[8px] gap-1.5',
  md: 'px-4 py-2 text-sm font-medium rounded-[9px] gap-2',
  lg: 'px-5 py-2.5 text-sm font-semibold rounded-[10px] gap-2',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`inline-flex items-center justify-center transition-all duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap ${
        VARIANTS[variant] || VARIANTS.primary
      } ${SIZES[size] || SIZES.md} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
