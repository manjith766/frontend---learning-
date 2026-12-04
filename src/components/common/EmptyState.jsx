import React from 'react';

export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-12 px-6 bg-[#111827]/70 border border-dashed border-[#273449] rounded-[14px]">
      {Icon && (
        <div className="w-12 h-12 rounded-[12px] bg-[#172033] border border-[#273449] flex items-center justify-center text-[#8B5CF6] mb-4">
          <Icon className="w-6 h-6" />
        </div>
      )}
      <h4 className="text-base font-semibold text-[#F8FAFC] mb-1">{title}</h4>
      <p className="text-sm text-[#94A3B8] max-w-md mb-4">{description}</p>
      {action}
    </div>
  );
}
