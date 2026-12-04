import React from 'react';
import { Terminal, Trash2, AlertCircle, Info, AlertTriangle } from 'lucide-react';

const LEVEL_STYLES = {
  log: { text: 'text-[#E2E8F0]', badge: 'text-[#94A3B8]', icon: Terminal },
  info: { text: 'text-[#93C5FD]', badge: 'text-[#3B82F6]', icon: Info },
  warn: { text: 'text-[#FCD34D]', badge: 'text-[#F59E0B]', icon: AlertTriangle },
  error: { text: 'text-[#FCA5A5]', badge: 'text-[#EF4444]', icon: AlertCircle },
};

export default function ConsolePanel({ logs = [], onClear }) {
  const errorCount = logs.filter((l) => l.level === 'error').length;

  return (
    <div className="flex flex-col h-full bg-[#0B1020] border border-[#273449] rounded-[12px] overflow-hidden">
      <div className="h-9 px-3 bg-[#111827] border-b border-[#273449] flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <Terminal className="w-3.5 h-3.5 text-[#8B5CF6]" />
          <span className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
            Console
          </span>
          {logs.length > 0 && (
            <span className="text-[11px] px-1.5 py-0.5 rounded bg-[#172033] text-[#94A3B8] border border-[#273449]">
              {logs.length}
            </span>
          )}
          {errorCount > 0 && (
            <span className="text-[11px] px-1.5 py-0.5 rounded bg-[#EF4444]/15 text-[#FCA5A5] border border-[#EF4444]/30">
              {errorCount} error{errorCount > 1 ? 's' : ''}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onClear}
          className="inline-flex items-center gap-1 px-2 py-1 text-[11px] text-[#94A3B8] hover:text-white rounded hover:bg-[#172033] cursor-pointer"
        >
          <Trash2 className="w-3 h-3" />
          Clear
        </button>
      </div>

      <div className="flex-1 p-2.5 overflow-y-auto font-mono text-xs space-y-1.5">
        {logs.length === 0 ? (
          <p className="text-[#64748B] italic px-1 py-1">
            Ready to run your code... Use console.log() to inspect values.
          </p>
        ) : (
          logs.map((entry) => {
            const cfg = LEVEL_STYLES[entry.level] || LEVEL_STYLES.log;
            const Icon = cfg.icon;
            return (
              <div
                key={entry.id}
                className={`flex items-start gap-2 px-2 py-1.5 rounded-[6px] ${
                  entry.level === 'error' ? 'bg-[#EF4444]/10 border border-[#EF4444]/20' : 'bg-[#111827]/70'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${cfg.badge}`} />
                <pre className={`flex-1 whitespace-pre-wrap break-words ${cfg.text}`}>
                  {entry.message}
                </pre>
                {entry.timestamp && (
                  <span className="text-[10px] text-[#64748B] shrink-0">{entry.timestamp}</span>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
