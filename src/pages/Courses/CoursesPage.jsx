import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Circle, Clock, ArrowRight, BookOpen } from 'lucide-react';
import AppLayout from '../../components/layout/AppLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import ProgressBar from '../../components/common/ProgressBar';
import { COURSES } from '../../data/coursesData';
import { useApp } from '../../context/AppContext';

export default function CoursesPage() {
  const navigate = useNavigate();
  const { completedLessons } = useApp();

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">Learning Modules</h1>
            <p className="text-sm text-[#94A3B8] mt-1">
              Master HTML, CSS, and JavaScript step by step with interactive examples and quizzes.
            </p>
          </div>
          <Button variant="secondary" onClick={() => navigate('/playground')}>
            Open Sandbox Playground
          </Button>
        </div>

        <div className="space-y-6">
          {COURSES.map((course) => {
            const allLessons = course.chapters.flatMap((ch) => ch.lessons);
            const doneCount = allLessons.filter((l) => completedLessons.includes(l.id)).length;
            const pct = allLessons.length ? Math.round((doneCount / allLessons.length) * 100) : 0;
            const firstIncomplete =
              allLessons.find((l) => !completedLessons.includes(l.id)) || allLessons[0];

            return (
              <Card key={course.id} className="p-6 space-y-5">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-2 max-w-2xl">
                    <div className="flex items-center gap-2.5">
                      <Badge tone={course.badgeTone}>{course.shortTitle}</Badge>
                      <span className="text-xs text-[#94A3B8]">
                        {course.level} · {course.duration}
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-[#F8FAFC]">{course.title}</h2>
                    <p className="text-sm text-[#94A3B8]">{course.description}</p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 min-w-[240px]">
                    <div className="flex-1 space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="text-[#94A3B8]">
                          {doneCount}/{allLessons.length} lessons
                        </span>
                        <span className="font-semibold text-[#F8FAFC]">{pct}%</span>
                      </div>
                      <ProgressBar
                        value={doneCount}
                        max={allLessons.length}
                        color={course.id === 'html' ? 'html' : course.id === 'css' ? 'css' : 'js'}
                      />
                    </div>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => navigate(`/courses/${course.id}/${firstIncomplete.id}`)}
                    >
                      {doneCount > 0 ? 'Continue' : 'Start'}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-[#273449]">
                  {course.chapters.map((chapter, chIdx) => (
                    <div
                      key={chapter.id}
                      className="p-4 rounded-[12px] bg-[#111827] border border-[#273449] space-y-3"
                    >
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                        <BookOpen className="w-3.5 h-3.5 text-[#8B5CF6]" />
                        Chapter {chIdx + 1}: {chapter.title}
                      </div>
                      <div className="space-y-1.5">
                        {chapter.lessons.map((lesson) => {
                          const isDone = completedLessons.includes(lesson.id);
                          return (
                            <button
                              key={lesson.id}
                              type="button"
                              onClick={() => navigate(`/courses/${course.id}/${lesson.id}`)}
                              className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-[8px] bg-[#172033]/60 hover:bg-[#172033] border border-transparent hover:border-[#8B5CF6]/40 text-left transition-colors cursor-pointer"
                            >
                              <span className="flex items-center gap-2.5 min-w-0">
                                {isDone ? (
                                  <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0" />
                                ) : (
                                  <Circle className="w-4 h-4 text-[#64748B] shrink-0" />
                                )}
                                <span className="text-sm text-[#F8FAFC] truncate">
                                  {lesson.title}
                                </span>
                              </span>
                              <span className="text-[11px] text-[#94A3B8] flex items-center gap-1 shrink-0">
                                <Clock className="w-3 h-3" />
                                {lesson.duration}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}
