import React from 'react';

const FILL_COLORS = {
  purple: 'bg-[#8B5CF6]',
  blue: 'bg-[#3B82F6]',
  success: 'bg-[#22C55E]',
  warning: 'bg-[#F59E0B]',
  html: 'bg-orange-500',
  css: 'bg-[#3B82F6]',
  js: 'bg-amber-400',
};

export default function ProgressBar({ value = 0, max = 100, color = 'purple', height = 'h-2', className = '' }) {
  const pct = max > 0 ? Math.min(100, Math.max(0, Math.round((value / max) * 100))) : 0;
  return (
    <div
      className={`w-full bg-[#0B1020] border border-[#273449] rounded-full overflow-hidden ${height} ${className}`}
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={`h-full rounded-full transition-all duration-300 ${FILL_COLORS[color] || FILL_COLORS.purple}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
