import React, { useState } from 'react';
import { Check, Copy, Play } from 'lucide-react';
import Button from './Button';

export default function CodeBlock({
  code = '',
  language = 'html',
  title,
  onTryIt,
  showLineNumbers = true,
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const lines = code.trimEnd().split('\n');

  return (
    <div className="bg-[#0B1020] border border-[#273449] rounded-[12px] overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#111827] border-b border-[#273449]">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-[#172033] text-[#94A3B8] border border-[#273449]">
            {language}
          </span>
          {title && <span className="text-xs font-medium text-[#F8FAFC]">{title}</span>}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs text-[#94A3B8] hover:text-[#F8FAFC] bg-[#172033] hover:bg-[#1E293B] border border-[#273449] rounded-[8px] transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#22C55E]" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
          {onTryIt && (
            <Button size="xs" variant="primary" onClick={onTryIt}>
              <Play className="w-3 h-3 fill-current" />
              Try It Yourself
            </Button>
          )}
        </div>
      </div>
      <div className="p-4 overflow-x-auto text-[13px] leading-relaxed font-mono text-[#E2E8F0]">
        {showLineNumbers ? (
          <table className="w-full border-collapse">
            <tbody>
              {lines.map((line, idx) => (
                <tr key={idx}>
                  <td className="select-none pr-4 text-right text-[#475569] w-8 align-top">
                    {idx + 1}
                  </td>
                  <td className="whitespace-pre text-[#F8FAFC]">{line || ' '}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <pre className="whitespace-pre">{code}</pre>
        )}
      </div>
    </div>
  );
}
