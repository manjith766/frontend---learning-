import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ChevronLeft,
  CheckCircle2,
  Circle,
  Play,
  FolderTree,
  AlertTriangle,
} from 'lucide-react';
import AppLayout from '../../components/layout/AppLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import SandboxedPreview from '../../components/editor/SandboxedPreview';
import { REAL_WORLD_PROJECTS } from '../../data/projects/projectsData';
import { useApp } from '../../context/AppContext';

export default function ProjectWorkspacePage() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const {
    learningMode,
    projectMilestones,
    toggleProjectMilestone,
    completedProjects,
    toggleProjectComplete,
    loadIntoPlayground,
  } = useApp();

  const project = REAL_WORLD_PROJECTS.find((p) => p.id === projectId) || REAL_WORLD_PROJECTS[0];
  const checked = projectMilestones[project.id] || [];
  const isDone = completedProjects.includes(project.id);
  const [runKey, setRunKey] = useState(1);

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <Link to="/projects" className="text-xs text-[#94A3B8] hover:text-[#F8FAFC] inline-flex items-center gap-1">
              <ChevronLeft className="w-3.5 h-3.5" /> Back to Projects
            </Link>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">{project.title}</h1>
              <Badge tone="purple">{project.difficulty}</Badge>
              <Badge tone="blue">{learningMode} Mode</Badge>
              {project.isSimulated && <Badge tone="warning">Simulated Frontend Collaboration</Badge>}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant="primary"
              onClick={() => {
                loadIntoPlayground({ title: project.title, ...project.starterCode });
                navigate('/playground');
              }}
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              Open Starter in Playground IDE
            </Button>
            <Button
              size="sm"
              variant={isDone ? 'success' : 'secondary'}
              onClick={() => toggleProjectComplete(project.id, project.title)}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isDone ? 'Project Completed' : 'Mark Project Done'}
            </Button>
          </div>
        </div>

        {project.isSimulated && (
          <div className="flex items-start gap-2.5 p-3.5 rounded-[10px] bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-xs text-[#FDE68A]">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              Frontend-only note: This project simulates multi-user activity locally in browser state &amp; LocalStorage without a live backend server.
            </span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left 7 Cols: Overview, Problem, Objectives, Mode Guide, Folder Structure, Tasks */}
          <div className="lg:col-span-7 space-y-5">
            <Card className="p-5 space-y-3">
              <h2 className="text-base font-semibold text-[#F8FAFC]">1–3. Overview &amp; Problem Statement</h2>
              <p className="text-sm text-[#CBD5E1] leading-relaxed">{project.overview}</p>
              <p className="text-xs text-[#94A3B8] leading-relaxed">{project.problemStatement}</p>
              <div className="p-3 rounded-[10px] bg-[#8B5CF6]/10 border border-[#8B5CF6]/30 text-xs text-[#E9D5FF]">
                <strong>{learningMode} Mode Focus:</strong> {project.modeGuidance[learningMode]}
              </div>
            </Card>

            <Card className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h3 className="text-xs font-semibold uppercase text-[#8B5CF6]">4–5. Objectives &amp; Prerequisites</h3>
                <ul className="space-y-1 text-xs text-[#CBD5E1]">
                  {project.objectives.map((o, i) => <li key={i}>• {o}</li>)}
                </ul>
                <p className="text-[11px] text-[#94A3B8]">Prereq: {project.prerequisites.join(', ')}</p>
              </div>
              <div className="space-y-2">
                <h3 className="text-xs font-semibold uppercase text-[#3B82F6]">6–7. Features &amp; UI Reference</h3>
                <ul className="space-y-1 text-xs text-[#CBD5E1]">
                  {project.features.map((f, i) => <li key={i}>✓ {f}</li>)}
                </ul>
                <p className="text-[11px] text-[#94A3B8]">{project.uiReference}</p>
              </div>
            </Card>

            <Card className="p-5 space-y-3">
              <h3 className="text-sm font-semibold text-[#F8FAFC] flex items-center gap-2">
                <FolderTree className="w-4 h-4 text-[#3B82F6]" />
                8. Recommended Folder Structure
              </h3>
              <pre className="p-3 rounded-[8px] bg-[#0B1020] border border-[#273449] font-mono text-xs text-[#93C5FD]">
                {project.folderStructure}
              </pre>
            </Card>

            <Card className="p-5 space-y-3">
              <h3 className="text-sm font-semibold text-[#F8FAFC]">11–14. Coding Tasks, Tests &amp; Solution Notes</h3>
              <ul className="space-y-1 text-xs text-[#CBD5E1]">
                {project.codingTasks.map((t, i) => <li key={i}>• Task: {t}</li>)}
                {project.testCases.map((tc, i) => <li key={i} className="text-[#86EFAC]">✓ Test: {tc}</li>)}
                {project.debuggingHelp.map((d, i) => <li key={i} className="text-[#FDE68A]">! Debug tip: {d}</li>)}
              </ul>
              <p className="text-xs text-[#94A3B8] pt-2 border-t border-[#273449]">
                Solution architecture: {project.solutionExplanation}
              </p>
            </Card>
          </div>

          {/* Right 5 Cols: Live Starter Preview + Interactive Milestones & Checklist */}
          <div className="lg:col-span-5 space-y-5">
            <Card className="p-3 space-y-2">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-semibold text-[#F8FAFC]">10. Live Starter Preview</span>
                <Button size="xs" variant="secondary" onClick={() => setRunKey((k) => k + 1)}>
                  Reload Preview
                </Button>
              </div>
              <div className="h-[300px]">
                <SandboxedPreview
                  html={project.starterCode.html}
                  css={project.starterCode.css}
                  js={project.starterCode.js}
                  mode={project.starterCode.mode}
                  runKey={runKey}
                  runId={`proj-${project.id}`}
                />
              </div>
            </Card>

            <Card className="p-5 space-y-3">
              <h3 className="text-sm font-semibold text-[#F8FAFC]">
                9 &amp; 15. Step-by-Step Milestones &amp; Checklist ({checked.length}/{project.milestones.length + project.completionChecklist.length})
              </h3>
              <div className="space-y-2">
                {[...project.milestones, ...project.completionChecklist].map((m) => {
                  const active = checked.includes(m);
                  return (
                    <button
                      key={m}
                      type="button"
                      onClick={() => toggleProjectMilestone(project.id, m)}
                      className="w-full flex items-center gap-2.5 p-2.5 rounded-[8px] bg-[#111827] border border-[#273449] hover:border-[#8B5CF6]/40 text-left text-xs cursor-pointer"
                    >
                      {active ? (
                        <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0" />
                      ) : (
                        <Circle className="w-4 h-4 text-[#64748B] shrink-0" />
                      )}
                      <span className={active ? 'line-through text-[#94A3B8]' : 'text-[#F8FAFC]'}>
                        {m}
                      </span>
                    </button>
                  );
                })}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
