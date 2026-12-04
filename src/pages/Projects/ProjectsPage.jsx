import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, CheckCircle2, ArrowRight, Play } from 'lucide-react';
import AppLayout from '../../components/layout/AppLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { REAL_WORLD_PROJECTS } from '../../data/projects/projectsData';
import { useApp } from '../../context/AppContext';

export default function ProjectsPage() {
  const navigate = useNavigate();
  const { completedProjects, projectMilestones, loadIntoPlayground } = useApp();
  const [filter, setFilter] = useState('All');

  const filtered = useMemo(() => {
    if (filter === 'All') return REAL_WORLD_PROJECTS;
    return REAL_WORLD_PROJECTS.filter((p) => p.difficulty === filter);
  }, [filter]);

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
              Real-World Projects ({REAL_WORLD_PROJECTS.length})
            </h1>
            <p className="text-sm text-[#94A3B8] mt-1">
              Full guided workspaces with architecture, milestones, starter code, test cases, and completion checklists.
            </p>
          </div>
          <div className="flex gap-1.5 bg-[#111827] border border-[#273449] p-1 rounded-[10px]">
            {['All', 'Beginner', 'Intermediate', 'Advanced'].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setFilter(d)}
                className={`px-3 py-1.5 rounded-[8px] text-xs font-medium cursor-pointer ${
                  filter === d ? 'bg-[#8B5CF6] text-white' : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((proj) => {
            const isDone = completedProjects.includes(proj.id);
            const checkedCount = (projectMilestones[proj.id] || []).length;

            return (
              <Card key={proj.id} hover className="p-5 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <Badge tone={proj.difficulty === 'Beginner' ? 'success' : proj.difficulty === 'Intermediate' ? 'blue' : 'purple'}>
                      {proj.difficulty} · {proj.dayRef}
                    </Badge>
                    {isDone ? (
                      <Badge tone="success"><CheckCircle2 className="w-3 h-3" /> Done</Badge>
                    ) : proj.isSimulated ? (
                      <Badge tone="warning">Simulated</Badge>
                    ) : null}
                  </div>
                  <h2 className="text-lg font-bold text-[#F8FAFC]">{proj.title}</h2>
                  <p className="text-xs text-[#94A3B8] leading-relaxed">{proj.overview}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {proj.skills.map((s) => (
                      <span key={s} className="text-[11px] px-2 py-0.5 rounded bg-[#111827] border border-[#273449] text-[#CBD5E1]">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#273449] space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {proj.estimatedTime}</span>
                    <span>{checkedCount}/{proj.milestones.length} milestones</span>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="primary"
                      className="flex-1"
                      onClick={() => navigate(`/projects/${proj.id}`)}
                    >
                      Open Workspace <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => {
                        loadIntoPlayground({ title: proj.title, ...proj.starterCode });
                        navigate('/playground');
                      }}
                      title="Open starter directly in IDE"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}
