import React, { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  CheckCircle2,
  Circle,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  FolderKanban,
  Play,
  Bookmark,
} from 'lucide-react';
import AppLayout from '../../components/layout/AppLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import ProgressBar from '../../components/common/ProgressBar';
import { CURRICULUM_DAYS, getDayByNumber } from '../../data/curriculum';
import { useApp } from '../../context/AppContext';

export default function DailyLessonPage() {
  const { dayNumber } = useParams();
  const navigate = useNavigate();
  const {
    learningMode,
    completedTopicIds,
    toggleTopicComplete,
    bookmarks,
    toggleBookmark,
    markTopicVisited,
    loadIntoPlayground,
  } = useApp();

  const day = getDayByNumber(dayNumber || 1);
  const doneCount = day.topics.filter((t) => completedTopicIds.includes(t.id)).length;

  useEffect(() => {
    markTopicVisited(day.dayNumber, day.topics[0]);
  }, [day.dayNumber, day.topics, markTopicVisited]);

  const prevDay = day.dayNumber > 1 ? day.dayNumber - 1 : null;
  const nextDay = day.dayNumber < CURRICULUM_DAYS.length ? day.dayNumber + 1 : null;

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <Card className="p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Link to="/roadmap" className="text-xs text-[#94A3B8] hover:text-[#F8FAFC]">
                Roadmap
              </Link>
              <span className="text-xs text-[#64748B]">/</span>
              <Badge tone="purple">
                Day {day.dayNumber} · Week {day.week}
              </Badge>
              <Badge tone="blue">{learningMode} Mode</Badge>
            </div>

            <div className="flex items-center gap-2">
              <Button
                size="xs"
                variant="secondary"
                disabled={!prevDay}
                onClick={() => prevDay && navigate(`/day/${prevDay}`)}
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                Day {prevDay}
              </Button>
              <Button
                size="xs"
                variant="secondary"
                disabled={!nextDay}
                onClick={() => nextDay && navigate(`/day/${nextDay}`)}
              >
                Day {nextDay}
                <ChevronRight className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <h1 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">{day.title}</h1>
              <p className="text-sm text-[#94A3B8]">{day.subtitle}</p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {day.topics[0] && (
                <Button
                  size="sm"
                  variant="primary"
                  onClick={() => navigate(`/day/${day.dayNumber}/${day.topics[0].id}`)}
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Start Topic 1
                </Button>
              )}
              {day.projectId && (
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => navigate(`/projects/${day.projectId}`)}
                >
                  <FolderKanban className="w-3.5 h-3.5 text-[#3B82F6]" />
                  Project: {day.projectTitle}
                </Button>
              )}
            </div>
          </div>

          <div className="space-y-1.5 pt-2">
            <div className="flex justify-between text-xs">
              <span className="text-[#94A3B8]">Day {day.dayNumber} Completion</span>
              <span className="text-[#F8FAFC] font-semibold">
                {doneCount}/{day.topics.length} topics
              </span>
            </div>
            <ProgressBar value={doneCount} max={day.topics.length} color="purple" />
          </div>
        </Card>

        {/* Topics List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {day.topics.map((topic, idx) => {
            const isDone = completedTopicIds.includes(topic.id);
            const isBookmarked = bookmarks.includes(topic.id);
            const previewSummary =
              learningMode === 'Beginner'
                ? topic.beginnerContent.definition
                : learningMode === 'Intermediate'
                ? topic.intermediateContent.summary
                : topic.advancedContent.summary;

            return (
              <Card key={topic.id} hover className="p-5 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleTopicComplete(topic.id, topic.title)}
                        aria-label={`Toggle completion for ${topic.title}`}
                        className="cursor-pointer"
                      >
                        {isDone ? (
                          <CheckCircle2 className="w-5 h-5 text-[#22C55E]" />
                        ) : (
                          <Circle className="w-5 h-5 text-[#64748B] hover:text-[#8B5CF6]" />
                        )}
                      </button>
                      <span className="text-xs font-mono text-[#8B5CF6]">#{idx + 1}</span>
                      <h2 className="text-base font-semibold text-[#F8FAFC]">{topic.title}</h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleBookmark(topic.id, topic.title)}
                      aria-label="Bookmark topic"
                      className={`p-1 rounded cursor-pointer ${
                        isBookmarked ? 'text-[#F59E0B]' : 'text-[#64748B] hover:text-[#F8FAFC]'
                      }`}
                    >
                      <Bookmark className="w-4 h-4 fill-current" />
                    </button>
                  </div>
                  <p className="text-xs text-[#94A3B8] leading-relaxed line-clamp-3">
                    {previewSummary}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#273449] flex items-center justify-between gap-2">
                  <Button
                    size="xs"
                    variant="ghost"
                    onClick={() => {
                      loadIntoPlayground({
                        title: `Day ${day.dayNumber}: ${topic.title}`,
                        ...topic.playgroundStarter,
                      });
                      navigate('/playground');
                    }}
                  >
                    Try Code →
                  </Button>
                  <Button
                    size="xs"
                    variant="primary"
                    onClick={() => navigate(`/day/${day.dayNumber}/${topic.id}`)}
                  >
                    Open Full Lesson
                    <ArrowRight className="w-3 h-3" />
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}
