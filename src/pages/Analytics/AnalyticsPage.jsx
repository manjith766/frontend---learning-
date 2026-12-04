import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { CheckCircle2 } from 'lucide-react';
import AppLayout from '../../components/layout/AppLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import { CURRICULUM_COVERAGE } from '../../data/curriculum';
import { useApp } from '../../context/AppContext';

export default function AnalyticsPage() {
  const navigate = useNavigate();
  const {
    weekProgress,
    completedTopicIds,
    totalTopicsCount,
    completedExercises,
    totalExercisesCount,
    completedProjects,
    totalProjectsCount,
    quizResults,
    streakDays,
  } = useApp();

  const [weekFilter, setWeekFilter] = useState('all');

  const quizChartData = useMemo(
    () =>
      Object.entries(quizResults).map(([id, val]) => ({
        name: id.replace('quiz-', 'Week ').toUpperCase(),
        score: val.score,
      })),
    [quizResults]
  );

  const pieData = [
    { name: 'Completed Topics', value: completedTopicIds.length, color: '#8B5CF6' },
    {
      name: 'Remaining Topics',
      value: Math.max(0, totalTopicsCount - completedTopicIds.length),
      color: '#1E293B',
    },
  ];

  const coverageRows = useMemo(() => {
    if (weekFilter === 'all') return CURRICULUM_COVERAGE;
    return CURRICULUM_COVERAGE.filter((r) => r.week === Number(weekFilter));
  }, [weekFilter]);

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">Progress Analytics</h1>
          <p className="text-sm text-[#94A3B8] mt-1">
            Live charts computed from your local browser progress + full curriculum coverage verification.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="p-4">
            <span className="text-xs text-[#94A3B8]">Topics Completed</span>
            <p className="text-2xl font-bold text-[#F8FAFC] mt-1">
              {completedTopicIds.length}/{totalTopicsCount}
            </p>
          </Card>
          <Card className="p-4">
            <span className="text-xs text-[#94A3B8]">Exercises Solved</span>
            <p className="text-2xl font-bold text-[#22C55E] mt-1">
              {completedExercises.length}/{totalExercisesCount}
            </p>
          </Card>
          <Card className="p-4">
            <span className="text-xs text-[#94A3B8]">Projects Completed</span>
            <p className="text-2xl font-bold text-[#3B82F6] mt-1">
              {completedProjects.length}/{totalProjectsCount}
            </p>
          </Card>
          <Card className="p-4">
            <span className="text-xs text-[#94A3B8]">Active Streak</span>
            <p className="text-2xl font-bold text-[#F59E0B] mt-1">{streakDays} days</p>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <Card className="lg:col-span-7 p-5 space-y-3">
            <h2 className="text-base font-semibold text-[#F8FAFC]">Completion by Week</h2>
            <div className="h-64 w-full">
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
                  <Bar dataKey="percent" fill="#3B82F6" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card className="lg:col-span-5 p-5 space-y-3">
            <h2 className="text-base font-semibold text-[#F8FAFC]">Overall Topic Mastery</h2>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={82}
                    paddingAngle={3}
                  >
                    {pieData.map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#111827',
                      borderColor: '#273449',
                      borderRadius: '10px',
                      color: '#F8FAFC',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {quizChartData.length > 0 && (
          <Card className="p-5 space-y-3">
            <h2 className="text-base font-semibold text-[#F8FAFC]">Quiz Performance History</h2>
            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={quizChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#273449" />
                  <XAxis dataKey="name" stroke="#94A3B8" fontSize={12} />
                  <YAxis stroke="#94A3B8" fontSize={12} domain={[0, 100]} unit="%" />
                  <Tooltip />
                  <Bar dataKey="score" fill="#22C55E" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        )}

        {/* Curriculum Coverage Verification Checklist */}
        <Card className="p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-[#F8FAFC]">
                Curriculum Coverage Checklist ({CURRICULUM_COVERAGE.length} Topics Verified)
              </h2>
              <p className="text-xs text-[#94A3B8]">
                Every curriculum topic mapped to its lesson ID and real 11-section content status.
              </p>
            </div>
            <select
              value={weekFilter}
              onChange={(e) => setWeekFilter(e.target.value)}
              className="px-3 py-1.5 text-xs bg-[#0B1020] border border-[#273449] rounded-[8px] text-[#F8FAFC]"
            >
              <option value="all">All Weeks (Days 1–40)</option>
              <option value="1">Week 1 (Days 1–7)</option>
              <option value="2">Week 2 (Days 8–14)</option>
              <option value="3">Week 3 (Days 15–21)</option>
              <option value="4">Week 4 (Days 22–30)</option>
              <option value="5">Bonus (Days 31–40)</option>
            </select>
          </div>

          <div className="max-h-96 overflow-y-auto border border-[#273449] rounded-[10px]">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-[#111827] text-[#94A3B8] sticky top-0">
                <tr>
                  <th className="p-2.5 border-b border-[#273449]">Day</th>
                  <th className="p-2.5 border-b border-[#273449]">Topic</th>
                  <th className="p-2.5 border-b border-[#273449]">Lesson ID</th>
                  <th className="p-2.5 border-b border-[#273449]">Content Status</th>
                  <th className="p-2.5 border-b border-[#273449]">User Progress</th>
                </tr>
              </thead>
              <tbody>
                {coverageRows.map((row) => {
                  const userDone = completedTopicIds.includes(row.topicId);
                  return (
                    <tr
                      key={row.topicId}
                      onClick={() => navigate(`/day/${row.dayNumber}/${row.topicId}`)}
                      className="hover:bg-[#111827] cursor-pointer border-b border-[#273449]/60"
                    >
                      <td className="p-2.5 font-mono text-[#8B5CF6]">Day {row.dayNumber}</td>
                      <td className="p-2.5 text-[#F8FAFC]">{row.topicTitle}</td>
                      <td className="p-2.5 font-mono text-[#94A3B8]">{row.topicId}</td>
                      <td className="p-2.5">
                        <Badge tone={row.hasContent ? 'success' : 'error'}>
                          <CheckCircle2 className="w-3 h-3" />
                          {row.hasContent ? 'Implemented' : 'Missing'}
                        </Badge>
                      </td>
                      <td className="p-2.5">
                        <Badge tone={userDone ? 'purple' : 'neutral'}>
                          {userDone ? 'Completed' : 'Pending'}
                        </Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </AppLayout>
  );
}
