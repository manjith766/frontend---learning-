import React, { useState } from 'react';
import { Save, RotateCcw, Download, Info } from 'lucide-react';
import AppLayout from '../../components/layout/AppLayout';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import { useApp } from '../../context/AppContext';

export default function SettingsPage() {
  const {
    settings,
    updateSettings,
    resetAllProgress,
    completedTopicIds,
    completedExercises,
    completedProjects,
    quizResults,
    bookmarks,
    notes,
  } = useApp();

  const [learningMode, setLearningMode] = useState(settings.learningMode);
  const [theme, setTheme] = useState(settings.theme || 'dark');
  const [editorFontSize, setEditorFontSize] = useState(settings.editorFontSize);
  const [autoRun, setAutoRun] = useState(settings.autoRun);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    updateSettings({
      learningMode,
      theme,
      editorFontSize: Number(editorFontSize),
      autoRun,
    });
  };

  const handleExport = () => {
    const backup = {
      exportedAt: new Date().toISOString(),
      settings,
      completedTopicIds,
      completedExercises,
      completedProjects,
      quizResults,
      bookmarks,
      notes,
    };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'codemaster-academy-progress.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AppLayout>
      <div className="max-w-3xl space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">Learning Settings</h1>
          <p className="text-sm text-[#94A3B8] mt-1">
            Customize your default explanation depth, Monaco editor settings, and local browser progress.
          </p>
        </div>

        <div className="flex items-start gap-2.5 p-4 rounded-[12px] bg-[#111827] border border-[#273449] text-xs text-[#94A3B8]">
          <Info className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
          <span>
            CodeMaster Academy stores all learning progress in <strong className="text-[#F8FAFC]">localStorage</strong> on this device. No account is needed, and progress does not automatically sync across different devices or browsers.
          </span>
        </div>

        <Card className="p-6 space-y-5">
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label htmlFor="set-mode" className="block text-xs font-medium text-[#94A3B8] mb-1.5">
                Default Learning Mode
              </label>
              <select
                id="set-mode"
                value={learningMode}
                onChange={(e) => setLearningMode(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-[#0B1020] border border-[#273449] rounded-[8px] text-[#F8FAFC]"
              >
                <option value="Beginner">Beginner Mode (Step-by-step, analogies &amp; dry runs)</option>
                <option value="Intermediate">Intermediate Mode (Patterns, edge cases &amp; debugging)</option>
                <option value="Advanced">Advanced Mode (Internals, Fiber, memory &amp; architecture)</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="set-theme" className="block text-xs font-medium text-[#94A3B8] mb-1.5">
                  Color Theme
                </label>
                <select
                  id="set-theme"
                  value={theme}
                  onChange={(e) => setTheme(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#0B1020] border border-[#273449] rounded-[8px] text-[#F8FAFC]"
                >
                  <option value="dark">Dark Developer SaaS</option>
                  <option value="light">Light Clean SaaS</option>
                </select>
              </div>
              <div>
                <label htmlFor="set-font" className="block text-xs font-medium text-[#94A3B8] mb-1.5">
                  Monaco Editor Font Size
                </label>
                <select
                  id="set-font"
                  value={editorFontSize}
                  onChange={(e) => setEditorFontSize(Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm bg-[#0B1020] border border-[#273449] rounded-[8px] text-[#F8FAFC]"
                >
                  <option value={12}>12px</option>
                  <option value={13}>13px</option>
                  <option value={14}>14px (Default)</option>
                  <option value={16}>16px</option>
                </select>
              </div>
            </div>

            <label className="w-full sm:w-fit flex items-center gap-2 px-3 py-2.5 rounded-[8px] bg-[#0B1020] border border-[#273449] text-xs text-[#F8FAFC] cursor-pointer">
              <input
                type="checkbox"
                checked={autoRun}
                onChange={(e) => setAutoRun(e.target.checked)}
                className="accent-[#8B5CF6]"
              />
              Auto-Run Playground Preview
            </label>

            <Button type="submit" variant="primary">
              <Save className="w-4 h-4" />
              Save Preferences
            </Button>
          </form>
        </Card>

        <Card className="p-6 space-y-4">
          <h2 className="text-base font-semibold text-[#F8FAFC]">Progress Data Management</h2>
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" onClick={handleExport}>
              <Download className="w-4 h-4 text-[#3B82F6]" />
              Export Progress Backup (JSON)
            </Button>
            <Button variant="danger" onClick={() => setConfirmReset(true)}>
              <RotateCcw className="w-4 h-4" />
              Reset All Local Progress
            </Button>
          </div>
        </Card>

        <Modal
          open={confirmReset}
          onClose={() => setConfirmReset(false)}
          title="Reset All Local Progress?"
        >
          <div className="space-y-4">
            <p className="text-sm text-[#CBD5E1]">
              This clears completed topics, exercise passes, quiz scores, bookmarks, notes, and saved Playground snippets stored in this browser.
            </p>
            <div className="flex justify-end gap-2">
              <Button variant="secondary" onClick={() => setConfirmReset(false)}>
                Cancel
              </Button>
              <Button
                variant="danger"
                onClick={() => {
                  resetAllProgress();
                  setConfirmReset(false);
                }}
              >
                Confirm Reset
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </AppLayout>
  );
}
