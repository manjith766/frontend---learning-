import React from 'react';

export default function Card({ children, className = '', hover = false, ...props }) {
  return (
    <div
      className={`bg-[#172033] border border-[#273449] rounded-[14px] ${
        hover ? 'transition-all duration-150 hover:border-[#8B5CF6]/50 hover:bg-[#1A253B]' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
