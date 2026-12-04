import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Dumbbell,
  ClipboardCheck,
  FolderKanban,
  Flame,
  ArrowRight,
  Code2,
  Bookmark,
  Clock,
  Info,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import AppLayout from '../../components/layout/AppLayout';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import ProgressBar from '../../components/common/ProgressBar';
import { useApp } from '../../context/AppContext';
import { CURRICULUM_DAYS } from '../../data/curriculum';

export default function DashboardPage() {
  const navigate = useNavigate();
  const {
    learningMode,
    currentDay,
    lastVisitedTopic,
    completedTopicIds,
    totalTopicsCount,
    completedDaysCount,
    completedExercises,
    totalExercisesCount,
    averageQuizScore,
    completedProjects,
    totalProjectsCount,
    streakDays,
    overallPercent,
    weekProgress,
    bookmarks,
    recentActivity,
  } = useApp();

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Top Welcome & Resume Banner */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <Badge tone="purple">Day {currentDay} Active</Badge>
              <Badge tone="blue">{learningMode} Mode</Badge>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">Learning Dashboard</h1>
            <p className="text-sm text-[#94A3B8] mt-1">
              Overall progress: {overallPercent}% ({completedTopicIds.length} of {totalTopicsCount} topics completed).
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Button variant="secondary" onClick={() => navigate('/playground')}>
              <Code2 className="w-4 h-4 text-[#3B82F6]" />
              Coding Playground
            </Button>
            <Button
              variant="primary"
              onClick={() =>
                navigate(
                  lastVisitedTopic?.topicId
                    ? `/day/${lastVisitedTopic.dayNumber}/${lastVisitedTopic.topicId}`
                    : `/day/${currentDay}`
                )
              }
            >
              Resume: {lastVisitedTopic?.title || `Day ${currentDay}`}
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Local Storage Notice */}
        <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-[10px] bg-[#111827] border border-[#273449] text-xs text-[#94A3B8]">
          <Info className="w-4 h-4 text-[#3B82F6] shrink-0" />
          <span>
            All progress, quiz scores, bookmarks, and notes are stored locally in this browser (no login required; does not sync across devices).
          </span>
        </div>

        {/* Dynamic Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          {[
            { label: 'Completed Days', value: `${completedDaysCount}/${CURRICULUM_DAYS.length}`, icon: BookOpen, color: 'text-[#8B5CF6]' },
            { label: 'Topics Completed', value: `${completedTopicIds.length}/${totalTopicsCount}`, icon: BookOpen, color: 'text-[#3B82F6]' },
            { label: 'Exercises Solved', value: `${completedExercises.length}/${totalExercisesCount}`, icon: Dumbbell, color: 'text-[#22C55E]' },
            { label: 'Avg Quiz Score', value: `${averageQuizScore}%`, icon: ClipboardCheck, color: 'text-[#F59E0B]' },
            { label: 'Projects Done', value: `${completedProjects.length}/${totalProjectsCount}`, icon: FolderKanban, color: 'text-[#8B5CF6]' },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label} className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-[#94A3B8]">{stat.label}</span>
                  <Icon className={`w-4 h-4 ${stat.color}`} />
                </div>
                <p className="text-2xl font-bold text-[#F8FAFC]">{stat.value}</p>
              </Card>
            );
          })}
        </div>

        {/* Charts + Skill Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <Card className="lg:col-span-7 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-semibold text-[#F8FAFC]">Week-by-Week Progress</h2>
                <p className="text-xs text-[#94A3B8]">Calculated directly from your stored topic completions</p>
              </div>
              <Button size="xs" variant="secondary" onClick={() => navigate('/analytics')}>
                Full Analytics →
              </Button>
            </div>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weekProgress}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#273449" />
                  <XAxis dataKey="week" stroke="#94A3B8" fontSize={12} />
                  <YAxis stroke="#94A3B8" fontSize={12} domain={[0, 100]} unit="%" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#111827',
                      borderColor: '#273449',
                      borderRadius: '10px',
                      color: '#F8FAFC',
                    }}
                  />
                  <Bar dataKey="percent" fill="#8B5CF6" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card className="lg:col-span-5 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-[#F8FAFC]">Track Breakdown</h2>
              <div className="flex items-center gap-1.5 text-xs font-medium text-[#F59E0B]">
                <Flame className="w-4 h-4" />
                {streakDays}d Streak
              </div>
            </div>
            <div className="space-y-3.5">
              {weekProgress.map((w) => (
                <div key={w.week} className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-[#F8FAFC] font-medium">
                      {w.week}: {w.title}
                    </span>
                    <span className="text-[#94A3B8]">
                      {w.completed}/{w.total} ({w.percent}%)
                    </span>
                  </div>
                  <ProgressBar value={w.completed} max={w.total} color="purple" />
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Recent Activity & Quick Curriculum Access */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <Card className="lg:col-span-7 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-[#F8FAFC]">Jump Into Upcoming Days</h2>
              <Button size="xs" variant="secondary" onClick={() => navigate('/roadmap')}>
                All 40 Days
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CURRICULUM_DAYS.slice(0, 6).map((day) => {
                const done = day.topics.filter((t) => completedTopicIds.includes(t.id)).length;
                return (
                  <button
                    key={day.dayNumber}
                    type="button"
                    onClick={() => navigate(`/day/${day.dayNumber}`)}
                    className="p-3.5 rounded-[10px] bg-[#111827] border border-[#273449] hover:border-[#8B5CF6]/50 text-left space-y-2 cursor-pointer transition-colors"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#8B5CF6]">Day {day.dayNumber}</span>
                      <span className="text-[#94A3B8]">
                        {done}/{day.topics.length} topics
                      </span>
                    </div>
                    <p className="text-sm font-medium text-[#F8FAFC] truncate">{day.title}</p>
                    <ProgressBar value={done} max={day.topics.length} height="h-1.5" />
                  </button>
                );
              })}
            </div>
          </Card>

          <Card className="lg:col-span-5 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-[#F8FAFC]">Recent Activity & Bookmarks</h2>
              <button
                type="button"
                onClick={() => navigate('/notes')}
                className="text-xs text-[#8B5CF6] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Bookmark className="w-3.5 h-3.5" />
                {bookmarks.length} Bookmarks
              </button>
            </div>
            {recentActivity.length === 0 ? (
              <p className="text-sm text-[#94A3B8]">
                Complete a topic, exercise, or quiz to start logging your learning timeline!
              </p>
            ) : (
              <div className="space-y-2.5 max-h-60 overflow-y-auto">
                {recentActivity.slice(0, 6).map((act) => (
                  <div key={act.id} className="flex items-start gap-2.5 p-2.5 rounded-[8px] bg-[#111827] text-xs">
                    <Clock className="w-3.5 h-3.5 text-[#3B82F6] mt-0.5 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="text-[#F8FAFC]">{act.label}</p>
                      <span className="text-[11px] text-[#94A3B8]">{act.date} · {act.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
