import React from 'react';

const TONES = {
  neutral: 'bg-[#172033] text-[#94A3B8] border-[#273449]',
  purple: 'bg-[#8B5CF6]/15 text-[#C4B5FD] border-[#8B5CF6]/30',
  blue: 'bg-[#3B82F6]/15 text-[#93C5FD] border-[#3B82F6]/30',
  success: 'bg-[#22C55E]/15 text-[#86EFAC] border-[#22C55E]/30',
  warning: 'bg-[#F59E0B]/15 text-[#FCD34D] border-[#F59E0B]/30',
  error: 'bg-[#EF4444]/15 text-[#FCA5A5] border-[#EF4444]/30',
  html: 'bg-orange-500/15 text-orange-300 border-orange-500/30',
  css: 'bg-[#3B82F6]/15 text-[#93C5FD] border-[#3B82F6]/30',
  js: 'bg-amber-400/15 text-amber-300 border-amber-400/30',
};

export default function Badge({ children, tone = 'neutral', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-medium rounded-full border ${
        TONES[tone] || TONES.neutral
      } ${className}`}
    >
      {children}
    </span>
  );
}
