import React, { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Search, ArrowRight, Layers } from 'lucide-react';
import AppLayout from '../../components/layout/AppLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import ProgressBar from '../../components/common/ProgressBar';
import { CURRICULUM_DAYS, WEEKS_META } from '../../data/curriculum';
import { useApp } from '../../context/AppContext';

export default function RoadmapPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { completedTopicIds, currentDay } = useApp();
  const [weekFilter, setWeekFilter] = useState('all');
  const [query, setQuery] = useState(searchParams.get('q') || '');

  const filteredDays = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CURRICULUM_DAYS.filter((day) => {
      if (weekFilter !== 'all' && day.week !== Number(weekFilter)) return false;
      if (!q) return true;
      return (
        day.title.toLowerCase().includes(q) ||
        day.subtitle.toLowerCase().includes(q) ||
        day.topics.some((t) => t.title.toLowerCase().includes(q))
      );
    });
  }, [weekFilter, query]);

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <Badge tone="purple" className="mb-2">Days 1–30 Core + Days 31–40 Bonus</Badge>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">Complete 30-Day Roadmap</h1>
            <p className="text-sm text-[#94A3B8] mt-1">
              Every day includes structured theory, internal working, code examples, practical exercises, quizzes, and real-world projects.
            </p>
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter days or topics..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-[#111827] border border-[#273449] rounded-[8px] text-[#F8FAFC] focus:border-[#8B5CF6] focus:outline-none"
            />
          </div>
        </div>

        {/* Week Filter Pills */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setWeekFilter('all')}
            className={`px-3.5 py-1.5 rounded-[8px] text-xs font-medium border cursor-pointer ${
              weekFilter === 'all'
                ? 'bg-[#8B5CF6] text-white border-[#8B5CF6]'
                : 'bg-[#111827] text-[#94A3B8] border-[#273449]'
            }`}
          >
            All 40 Days
          </button>
          {WEEKS_META.map((w) => (
            <button
              key={w.week}
              type="button"
              onClick={() => setWeekFilter(String(w.week))}
              className={`px-3.5 py-1.5 rounded-[8px] text-xs font-medium border cursor-pointer ${
                weekFilter === String(w.week)
                  ? 'bg-[#8B5CF6] text-white border-[#8B5CF6]'
                  : 'bg-[#111827] text-[#94A3B8] border-[#273449] hover:text-white'
              }`}
            >
              {w.week === 5 ? 'Bonus Days 31–40' : `Week ${w.week}: ${w.title}`}
            </button>
          ))}
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredDays.map((day) => {
            const doneCount = day.topics.filter((t) => completedTopicIds.includes(t.id)).length;
            const isDayDone = day.topics.length > 0 && doneCount === day.topics.length;
            const isCurrent = day.dayNumber === currentDay;

            return (
              <Card
                key={day.dayNumber}
                hover
                className={`p-5 flex flex-col justify-between space-y-4 cursor-pointer ${
                  isCurrent ? 'border-[#8B5CF6]/70' : ''
                }`}
                onClick={() => navigate(`/day/${day.dayNumber}`)}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <Badge tone={day.week === 5 ? 'purple' : isDayDone ? 'success' : 'blue'}>
                      Day {day.dayNumber} {day.week === 5 ? '· Bonus' : `· Week ${day.week}`}
                    </Badge>
                    {isDayDone ? (
                      <CheckCircle2 className="w-4 h-4 text-[#22C55E]" />
                    ) : isCurrent ? (
                      <span className="text-[11px] font-semibold text-[#8B5CF6]">Current</span>
                    ) : null}
                  </div>
                  <h2 className="text-base font-bold text-[#F8FAFC]">{day.title}</h2>
                  <p className="text-xs text-[#94A3B8] leading-relaxed">{day.subtitle}</p>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {day.topics.slice(0, 4).map((t) => (
                      <span
                        key={t.id}
                        className="text-[11px] px-2 py-0.5 rounded bg-[#111827] border border-[#273449] text-[#CBD5E1]"
                      >
                        {t.title}
                      </span>
                    ))}
                    {day.topics.length > 4 && (
                      <span className="text-[11px] px-2 py-0.5 text-[#94A3B8]">
                        +{day.topics.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-[#273449]">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#94A3B8] flex items-center gap-1">
                      <Layers className="w-3 h-3 text-[#3B82F6]" />
                      {day.projectTitle}
                    </span>
                    <span className="text-[#F8FAFC] font-medium">
                      {doneCount}/{day.topics.length}
                    </span>
                  </div>
                  <ProgressBar value={doneCount} max={day.topics.length} height="h-1.5" />
                  <div className="flex justify-end">
                    <span className="text-xs font-medium text-[#8B5CF6] inline-flex items-center gap-1">
                      Open Day {day.dayNumber} <ArrowRight className="w-3 h-3" />
                    </span>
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
