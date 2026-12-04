import React, { useCallback, useEffect, useRef, useState } from 'react';
import Editor from '@monaco-editor/react';
import {
  Play,
  RotateCcw,
  Save,
  Download,
  Sparkles,
  Trash2,
  Maximize2,
  Minimize2,
  FolderOpen,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Eye,
  Code2,
  Terminal,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { buildDownloadableHtml } from '../../utils/previewBuilder';
import { explainCodeSnippet } from '../../utils/codeExplainer';
import Button from '../common/Button';
import Modal from '../common/Modal';
import SandboxedPreview from './SandboxedPreview';
import ConsolePanel from './ConsolePanel';

const TABS = [
  { id: 'html', label: 'index.html', short: 'HTML', monacoLang: 'html', dotColor: 'bg-orange-400' },
  { id: 'css', label: 'styles.css', short: 'CSS', monacoLang: 'css', dotColor: 'bg-[#3B82F6]' },
  { id: 'js', label: 'script.js', short: 'JS', monacoLang: 'javascript', dotColor: 'bg-amber-400' },
];

export default function PlaygroundIDE({ initialCode, onCodeChange }) {
  const {
    theme,
    settings,
    playgroundDraft,
    setPlaygroundDraft,
    savedProjects,
    savePlaygroundProject,
    loadIntoPlayground,
    notify,
  } = useApp();

  const starterRef = useRef(initialCode || playgroundDraft);
  const [projectId, setProjectId] = useState(initialCode?.projectId ?? playgroundDraft.projectId ?? null);
  const [title, setTitle] = useState(initialCode?.title ?? playgroundDraft.title ?? 'Untitled Playground');
  const [html, setHtml] = useState(initialCode?.html ?? playgroundDraft.html ?? '');
  const [css, setCss] = useState(initialCode?.css ?? playgroundDraft.css ?? '');
  const [js, setJs] = useState(initialCode?.js ?? playgroundDraft.js ?? '');

  const [activeTab, setActiveTab] = useState('js');
  const [runtimeMode, setRuntimeMode] = useState(
    initialCode?.mode ?? playgroundDraft?.mode ?? 'js'
  );
  const [mobilePane, setMobilePane] = useState('editor'); // 'editor' | 'preview' | 'console'
  const [viewport, setViewport] = useState('desktop');
  const [autoRun, setAutoRun] = useState(settings.autoRun ?? true);
  const [runKey, setRunKey] = useState(1);
  const [logs, setLogs] = useState([]);
  const [status, setStatus] = useState('ready'); // 'ready' | 'running' | 'success' | 'error'
  const [isDirty, setIsDirty] = useState(false);
  const [fullscreenPane, setFullscreenPane] = useState(null); // null | 'editor' | 'preview'
  const [explainOpen, setExplainOpen] = useState(false);
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);

  // Sync if external navigation updates playgroundDraft
  useEffect(() => {
    if (!initialCode && playgroundDraft) {
      setProjectId(playgroundDraft.projectId ?? null);
      setTitle(playgroundDraft.title ?? 'Untitled Playground');
      setHtml(playgroundDraft.html ?? '');
      setCss(playgroundDraft.css ?? '');
      setJs(playgroundDraft.js ?? '');
      setRuntimeMode(playgroundDraft.mode ?? 'js');
      starterRef.current = playgroundDraft;
      setLogs([]);
      setRunKey((k) => k + 1);
      setIsDirty(false);
      setStatus('ready');
    }
  }, [playgroundDraft?.title, playgroundDraft?.projectId]);

  const triggerRun = useCallback(() => {
    setStatus('running');
    setLogs([]);
    setRunKey((k) => k + 1);
    setTimeout(() => {
      setStatus((prev) => (prev === 'error' ? 'error' : 'success'));
    }, 180);
  }, []);

  // Debounced auto-run
  useEffect(() => {
    if (!autoRun) return;
    const timer = setTimeout(() => {
      triggerRun();
    }, 550);
    return () => clearTimeout(timer);
  }, [html, css, js, autoRun, triggerRun]);

  // Persist live draft to context
  useEffect(() => {
    setPlaygroundDraft({ projectId, title, html, css, js, mode: runtimeMode });
    onCodeChange?.({ html, css, js, mode: runtimeMode });
  }, [projectId, title, html, css, js, runtimeMode, setPlaygroundDraft, onCodeChange]);

  const handleConsoleEvent = useCallback((entry) => {
    setLogs((prev) => [...prev, entry]);
    if (entry.level === 'error') {
      setStatus('error');
    }
  }, []);

  const currentCode = activeTab === 'html' ? html : activeTab === 'css' ? css : js;
  const setCurrentCode = (val = '') => {
    setIsDirty(true);
    if (activeTab === 'html') setHtml(val);
    else if (activeTab === 'css') setCss(val);
    else setJs(val);
  };

  const handleReset = () => {
    const base = starterRef.current || playgroundDraft;
    setHtml(base.html || '');
    setCss(base.css || '');
    setJs(base.js || '');
    setIsDirty(false);
    setLogs([]);
    setRunKey((k) => k + 1);
    setStatus('ready');
    notify('Code Reset', 'Restored starter code for this workspace.', 'info');
  };

  const handleClearTab = () => {
    setIsDirty(true);
    if (activeTab === 'html') setHtml('');
    else if (activeTab === 'css') setCss('');
    else setJs('');
  };

  const handleSave = () => {
    const id = savePlaygroundProject({ id: projectId, title, html, css, js });
    setProjectId(id);
    setIsDirty(false);
  };

  const handleDownload = () => {
    const content = buildDownloadableHtml({ title, html, css, js });
    const blob = new Blob([content], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(title || 'codemaster-project').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.html`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Downloaded', 'Exported standalone HTML file.');
  };

  const handleLoadSaved = (proj) => {
    setProjectId(proj.id);
    setTitle(proj.title);
    setHtml(proj.html);
    setCss(proj.css);
    setJs(proj.js);
    starterRef.current = proj;
    loadIntoPlayground({ projectId: proj.id, ...proj });
    setSavedDrawerOpen(false);
    setIsDirty(false);
    setLogs([]);
    setRunKey((k) => k + 1);
  };

  const activeTabMeta = TABS.find((t) => t.id === activeTab) || TABS[0];
  const explanations = explainCodeSnippet({
    language: activeTabMeta.monacoLang,
    code: currentCode,
  });

  const isEmptyAll = !html.trim() && !css.trim() && !js.trim();

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-[#0B1020]">
      {/* IDE Top Toolbar */}
      <div className="px-3 sm:px-5 py-2.5 bg-[#111827] border-b border-[#273449] flex flex-wrap items-center justify-between gap-2.5 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <input
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setIsDirty(true);
            }}
            aria-label="Project title"
            className="bg-[#0B1020] border border-[#273449] focus:border-[#8B5CF6] rounded-[8px] px-3 py-1.5 text-sm font-medium text-[#F8FAFC] w-44 sm:w-56 focus:outline-none"
          />

          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-[#172033] border border-[#273449]">
            {status === 'running' && (
              <>
                <Loader2 className="w-3.5 h-3.5 text-[#3B82F6] animate-spin" />
                <span className="text-[#93C5FD]">Running</span>
              </>
            )}
            {status === 'error' && (
              <>
                <AlertCircle className="w-3.5 h-3.5 text-[#EF4444]" />
                <span className="text-[#FCA5A5]">Error</span>
              </>
            )}
            {(status === 'ready' || status === 'success') && (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E]" />
                <span className="text-[#86EFAC]">{isDirty ? 'Unsaved' : 'Ready'}</span>
              </>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <div className="flex items-center bg-[#0B1020] border border-[#273449] rounded-[8px] p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setRuntimeMode('js')}
              className={`px-2 py-1 rounded-[6px] cursor-pointer ${
                runtimeMode === 'js' ? 'bg-[#3B82F6] text-white font-medium' : 'text-[#94A3B8]'
              }`}
            >
              JS
            </button>
            <button
              type="button"
              onClick={() => setRuntimeMode('react')}
              className={`px-2 py-1 rounded-[6px] cursor-pointer ${
                runtimeMode === 'react' ? 'bg-[#8B5CF6] text-white font-medium' : 'text-[#94A3B8]'
              }`}
            >
              React/JSX
            </button>
          </div>

          <label className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[8px] bg-[#172033] border border-[#273449] text-xs text-[#94A3B8] cursor-pointer select-none">
            <input
              type="checkbox"
              checked={autoRun}
              onChange={(e) => setAutoRun(e.target.checked)}
              className="accent-[#8B5CF6]"
            />
            Auto-Run
          </label>

          <Button size="sm" variant="secondary" onClick={() => setSavedDrawerOpen(true)}>
            <FolderOpen className="w-3.5 h-3.5 text-[#3B82F6]" />
            <span className="hidden sm:inline">Saved ({savedProjects.length})</span>
          </Button>

          <Button size="sm" variant="secondary" onClick={() => setExplainOpen(true)}>
            <Sparkles className="w-3.5 h-3.5 text-[#8B5CF6]" />
            <span className="hidden md:inline">Explain My Code</span>
          </Button>

          <Button size="sm" variant="secondary" onClick={handleReset} title="Reset starter code">
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </Button>

          <Button size="sm" variant="secondary" onClick={handleSave}>
            <Save className="w-3.5 h-3.5 text-[#22C55E]" />
            <span className="hidden sm:inline">Save</span>
          </Button>

          <Button size="sm" variant="secondary" onClick={handleDownload} title="Download HTML">
            <Download className="w-3.5 h-3.5" />
          </Button>

          <Button size="sm" variant="primary" onClick={triggerRun}>
            <Play className="w-3.5 h-3.5 fill-current" />
            Run
          </Button>
        </div>
      </div>

      {/* Mobile View Switcher */}
      <div className="lg:hidden grid grid-cols-3 bg-[#111827] border-b border-[#273449] p-1 gap-1 shrink-0">
        {[
          { id: 'editor', label: 'Code', icon: Code2 },
          { id: 'preview', label: 'Preview', icon: Eye },
          { id: 'console', label: `Console (${logs.length})`, icon: Terminal },
        ].map((pane) => {
          const Icon = pane.icon;
          const active = mobilePane === pane.id;
          return (
            <button
              key={pane.id}
              type="button"
              onClick={() => setMobilePane(pane.id)}
              className={`flex items-center justify-center gap-1.5 py-2 rounded-[8px] text-xs font-medium cursor-pointer ${
                active ? 'bg-[#8B5CF6] text-white' : 'text-[#94A3B8]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {pane.label}
            </button>
          );
        })}
      </div>

      {/* Main Split Workspace */}
      <div className="flex-1 min-h-0 p-2 sm:p-3 grid grid-cols-1 lg:grid-cols-12 gap-3">
        {/* Left: Monaco Editor Panel */}
        {fullscreenPane !== 'preview' && (
          <div
            className={`${
              fullscreenPane === 'editor' ? 'lg:col-span-12' : 'lg:col-span-6'
            } ${
              mobilePane === 'editor' ? 'flex' : 'hidden lg:flex'
            } flex-col min-h-0 bg-[#111827] border border-[#273449] rounded-[12px] overflow-hidden`}
          >
            {/* File Tabs */}
            <div className="h-10 px-2 bg-[#172033] border-b border-[#273449] flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-1 overflow-x-auto">
                {TABS.map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-[8px] text-xs font-mono transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0B1020] text-[#F8FAFC] border border-[#273449]'
                          : 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#111827]/60'
                      }`}
                    >
                      <span className={`w-2 h-2 rounded-full ${tab.dotColor}`} />
                      <span className="hidden sm:inline">{tab.label}</span>
                      <span className="sm:hidden">{tab.short}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleClearTab}
                  title={`Clear ${activeTab.toUpperCase()} editor`}
                  className="inline-flex items-center gap-1 px-2 py-1 text-[11px] text-[#94A3B8] hover:text-[#FCA5A5] rounded hover:bg-[#1E293B] cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  <span className="hidden sm:inline">Clear</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFullscreenPane((p) => (p === 'editor' ? null : 'editor'))}
                  title={fullscreenPane === 'editor' ? 'Exit fullscreen' : 'Maximize editor'}
                  className="hidden lg:inline-flex p-1.5 text-[#94A3B8] hover:text-white rounded hover:bg-[#1E293B] cursor-pointer"
                >
                  {fullscreenPane === 'editor' ? (
                    <Minimize2 className="w-3.5 h-3.5" />
                  ) : (
                    <Maximize2 className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>

            {/* Empty State Banner when all 3 editors are empty */}
            {isEmptyAll && (
              <div className="px-4 py-2 bg-[#8B5CF6]/10 border-b border-[#8B5CF6]/30 flex items-center justify-between text-xs text-[#C4B5FD]">
                <span>Editor is empty. Start typing HTML, CSS, or JS — or restore starter code.</span>
                <button
                  type="button"
                  onClick={handleReset}
                  className="underline font-semibold hover:text-white cursor-pointer"
                >
                  Load Example
                </button>
              </div>
            )}

            {/* Monaco Editor */}
            <div className="flex-1 min-h-0">
              <Editor
                height="100%"
                language={activeTabMeta.monacoLang}
                value={currentCode}
                onChange={setCurrentCode}
                theme={theme === 'light' ? 'vs' : 'vs-dark'}
                loading={
                  <div className="h-full flex items-center justify-center text-sm text-[#94A3B8] gap-2 bg-[#0B1020]">
                    <Loader2 className="w-4 h-4 animate-spin text-[#8B5CF6]" />
                    Loading Monaco Editor...
                  </div>
                }
                options={{
                  fontSize: settings.editorFontSize || 14,
                  fontFamily: "'JetBrains Mono', monospace",
                  minimap: { enabled: false },
                  scrollBeyondLastLine: false,
                  wordWrap: 'on',
                  tabSize: 2,
                  automaticLayout: true,
                  padding: { top: 12, bottom: 12 },
                  lineNumbers: 'on',
                  folding: true,
                  renderLineHighlight: 'all',
                  smoothScrolling: true,
                }}
              />
            </div>
          </div>
        )}

        {/* Right: Live Preview + Console */}
        {fullscreenPane !== 'editor' && (
          <div
            className={`${
              fullscreenPane === 'preview' ? 'lg:col-span-12' : 'lg:col-span-6'
            } ${
              mobilePane === 'preview' || mobilePane === 'console' ? 'flex' : 'hidden lg:flex'
            } flex-col min-h-0 gap-3`}
          >
            <div
              className={`${
                mobilePane === 'console' ? 'hidden lg:block' : 'flex-1'
              } min-h-0 lg:flex-[7]`}
            >
              <SandboxedPreview
                html={html}
                css={css}
                js={js}
                mode={runtimeMode}
                runKey={runKey}
                runId="main-playground"
                viewport={viewport}
                onViewportChange={setViewport}
                onRefresh={triggerRun}
                isFullscreen={fullscreenPane === 'preview'}
                onToggleFullscreen={() =>
                  setFullscreenPane((p) => (p === 'preview' ? null : 'preview'))
                }
                onConsoleEvent={handleConsoleEvent}
              />
            </div>

            <div
              className={`${
                mobilePane === 'console' ? 'flex-1' : 'hidden lg:block'
              } min-h-[140px] lg:flex-[3]`}
            >
              <ConsolePanel logs={logs} onClear={() => setLogs([])} />
            </div>
          </div>
        )}
      </div>

      {/* Explain My Code Modal */}
      <Modal
        open={explainOpen}
        onClose={() => setExplainOpen(false)}
        title={`Explain My Code — ${activeTabMeta.label}`}
        maxWidth="max-w-2xl"
      >
        <p className="text-xs text-[#94A3B8] mb-4">
          Line-by-line breakdown of your active <strong className="text-[#F8FAFC]">{activeTabMeta.short}</strong> tab:
        </p>
        <div className="space-y-2.5">
          {explanations.map((item, idx) => (
            <div
              key={idx}
              className="p-3 rounded-[10px] bg-[#0B1020] border border-[#273449] space-y-1.5"
            >
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-[#172033] text-[#8B5CF6]">
                  L{item.line}
                </span>
                <code className="text-xs font-mono text-[#F8FAFC] break-all">{item.code}</code>
              </div>
              <p className="text-xs text-[#94A3B8] leading-relaxed">{item.explanation}</p>
            </div>
          ))}
        </div>
      </Modal>

      {/* Saved Projects Modal */}
      <Modal
        open={savedDrawerOpen}
        onClose={() => setSavedDrawerOpen(false)}
        title="Saved Playground Projects"
      >
        {savedProjects.length === 0 ? (
          <p className="text-sm text-[#94A3B8]">No saved snippets yet. Click Save to store your current code.</p>
        ) : (
          <div className="space-y-2.5">
            {savedProjects.map((proj) => (
              <div
                key={proj.id}
                className="flex items-center justify-between p-3 rounded-[10px] bg-[#172033] border border-[#273449]"
              >
                <div>
                  <p className="text-sm font-medium text-[#F8FAFC]">{proj.title}</p>
                  <span className="text-xs text-[#94A3B8]">Updated {proj.updatedAt}</span>
                </div>
                <Button size="xs" variant="primary" onClick={() => handleLoadSaved(proj)}>
                  Load
                </Button>
              </div>
            ))}
          </div>
        )}
      </Modal>
    </div>
  );
}
