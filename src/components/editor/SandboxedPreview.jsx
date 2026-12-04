import React, { useEffect, useMemo } from 'react';
import { Monitor, Tablet, Smartphone, RotateCw, Maximize2, Minimize2 } from 'lucide-react';
import { buildPreviewSrcDoc } from '../../utils/previewBuilder';

const VIEWPORT_WIDTHS = {
  desktop: 'w-full',
  tablet: 'w-[768px] max-w-full mx-auto shadow-2xl border-x border-[#273449]',
  mobile: 'w-[375px] max-w-full mx-auto shadow-2xl border-x border-[#273449]',
};

export default function SandboxedPreview({
  html,
  css,
  js,
  mode = 'js',
  runKey,
  runId = 'playground',
  viewport = 'desktop',
  onViewportChange,
  onRefresh,
  isFullscreen = false,
  onToggleFullscreen,
  onConsoleEvent,
}) {
  useEffect(() => {
    const handleMessage = (event) => {
      const data = event.data;
      if (!data || data.source !== 'codemaster-preview' || data.runId !== runId) return;
      onConsoleEvent?.({
        id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        level: data.level || 'log',
        message: data.message ?? '',
        timestamp: data.timestamp || '',
      });
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [runId, onConsoleEvent]);

  const srcDoc = useMemo(
    () => buildPreviewSrcDoc({ html, css, js, mode, runId }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [runKey, runId, mode]
  );

  return (
    <div className="flex flex-col h-full bg-[#111827] border border-[#273449] rounded-[12px] overflow-hidden">
      <div className="h-10 px-3 bg-[#172033] border-b border-[#273449] flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E]/80" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8] ml-1">
            Live Preview
          </span>
        </div>

        <div className="flex items-center gap-1">
          {onViewportChange && (
            <div className="hidden sm:flex items-center bg-[#0B1020] border border-[#273449] rounded-[8px] p-0.5 mr-1">
              {[
                { key: 'desktop', icon: Monitor, label: 'Desktop view' },
                { key: 'tablet', icon: Tablet, label: 'Tablet view' },
                { key: 'mobile', icon: Smartphone, label: 'Mobile view' },
              ].map((item) => {
                const Icon = item.icon;
                const active = viewport === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => onViewportChange(item.key)}
                    title={item.label}
                    aria-label={item.label}
                    className={`p-1 rounded-[6px] transition-colors cursor-pointer ${
                      active ? 'bg-[#8B5CF6] text-white' : 'text-[#94A3B8] hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </button>
                );
              })}
            </div>
          )}

          {onRefresh && (
            <button
              type="button"
              onClick={onRefresh}
              title="Refresh preview"
              aria-label="Refresh preview"
              className="p-1.5 rounded-[6px] text-[#94A3B8] hover:text-white hover:bg-[#1E293B] cursor-pointer"
            >
              <RotateCw className="w-3.5 h-3.5" />
            </button>
          )}

          {onToggleFullscreen && (
            <button
              type="button"
              onClick={onToggleFullscreen}
              title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen preview'}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen preview'}
              className="p-1.5 rounded-[6px] text-[#94A3B8] hover:text-white hover:bg-[#1E293B] cursor-pointer"
            >
              {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 bg-[#0B1020] overflow-auto flex">
        <iframe
          key={runKey}
          title="CodeMaster Sandboxed Output"
          srcDoc={srcDoc}
          sandbox="allow-scripts allow-modals"
          className={`h-full bg-white transition-all duration-200 border-0 ${
            VIEWPORT_WIDTHS[viewport] || VIEWPORT_WIDTHS.desktop
          }`}
        />
      </div>
    </div>
  );
}
