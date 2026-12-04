import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Circle, ArrowRight, FolderKanban } from 'lucide-react';
import AppLayout from '../../components/layout/AppLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import ProgressBar from '../../components/common/ProgressBar';
import { CURRICULUM_DAYS, WEEKS_META } from '../../data/curriculum';
import { useApp } from '../../context/AppContext';

export default function CurriculumPage() {
  const navigate = useNavigate();
  const { completedTopicIds } = useApp();

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">Week-Wise Curriculum</h1>
          <p className="text-sm text-[#94A3B8] mt-1">
            Structured breakdown from JavaScript Foundations to React Architecture and Real-Time Applications.
          </p>
        </div>

        <div className="space-y-6">
          {WEEKS_META.map((week) => {
            const days = CURRICULUM_DAYS.filter((d) => d.week === week.week);
            const allTopics = days.flatMap((d) => d.topics);
            const doneCount = allTopics.filter((t) => completedTopicIds.includes(t.id)).length;
            const pct = allTopics.length ? Math.round((doneCount / allTopics.length) * 100) : 0;

            return (
              <Card key={week.week} className="p-6 space-y-5">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <Badge tone={week.color}>
                        {week.week === 5 ? 'Optional Advanced Track' : `Week ${week.week}`}
                      </Badge>
                      <span className="text-xs text-[#94A3B8] flex items-center gap-1">
                        <FolderKanban className="w-3.5 h-3.5 text-[#3B82F6]" />
                        {week.capstoneProject}
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-[#F8FAFC]">{week.title}</h2>
                    <p className="text-sm text-[#94A3B8]">{week.subtitle}</p>
                  </div>

                  <div className="min-w-[220px] space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="text-[#94A3B8]">{doneCount}/{allTopics.length} topics</span>
                      <span className="font-semibold text-[#F8FAFC]">{pct}%</span>
                    </div>
                    <ProgressBar value={doneCount} max={allTopics.length} color="purple" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-[#273449]">
                  {days.map((day) => {
                    const dayDone = day.topics.filter((t) => completedTopicIds.includes(t.id)).length;
                    const complete = day.topics.length > 0 && dayDone === day.topics.length;
                    return (
                      <div
                        key={day.dayNumber}
                        className="p-4 rounded-[12px] bg-[#111827] border border-[#273449] flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="flex items-center gap-2">
                            {complete ? (
                              <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0" />
                            ) : (
                              <Circle className="w-4 h-4 text-[#64748B] shrink-0" />
                            )}
                            <span className="text-xs font-semibold text-[#8B5CF6]">
                              Day {day.dayNumber}
                            </span>
                            <span className="text-xs text-[#94A3B8]">
                              ({dayDone}/{day.topics.length} topics)
                            </span>
                          </div>
                          <p className="text-sm font-medium text-[#F8FAFC] truncate">{day.title}</p>
                        </div>
                        <Button
                          size="xs"
                          variant="secondary"
                          onClick={() => navigate(`/day/${day.dayNumber}`)}
                        >
                          Open <ArrowRight className="w-3 h-3" />
                        </Button>
                      </div>
                    );
                  })}
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}
