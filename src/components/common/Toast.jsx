import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const STYLES = {
  success: {
    border: 'border-[#22C55E]/40',
    icon: CheckCircle2,
    iconColor: 'text-[#22C55E]',
  },
  error: {
    border: 'border-[#EF4444]/40',
    icon: AlertCircle,
    iconColor: 'text-[#EF4444]',
  },
  info: {
    border: 'border-[#3B82F6]/40',
    icon: Info,
    iconColor: 'text-[#3B82F6]',
  },
};

export default function ToastContainer({ toasts, onDismiss }) {
  if (!toasts?.length) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0">
      {toasts.map((toast) => {
        const cfg = STYLES[toast.type] || STYLES.info;
        const Icon = cfg.icon;
        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 p-3.5 bg-[#111827] border ${cfg.border} rounded-[12px] shadow-xl`}
          >
            <Icon className={`w-4 h-4 mt-0.5 shrink-0 ${cfg.iconColor}`} />
            <div className="flex-1 min-w-0">
              {toast.title && <p className="text-sm font-medium text-[#F8FAFC]">{toast.title}</p>}
              {toast.message && <p className="text-xs text-[#94A3B8] mt-0.5">{toast.message}</p>}
            </div>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              className="text-[#94A3B8] hover:text-[#F8FAFC] cursor-pointer"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
