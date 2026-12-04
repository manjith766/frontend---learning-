import React, { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import {
  CheckCircle2,
  Circle,
  ChevronLeft,
  ChevronRight,
  Play,
  HelpCircle,
  Lightbulb,
  BookOpen,
} from 'lucide-react';
import AppLayout from '../../components/layout/AppLayout';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import ProgressBar from '../../components/common/ProgressBar';
import CodeBlock from '../../components/common/CodeBlock';
import { COURSES } from '../../data/coursesData';
import { useApp } from '../../context/AppContext';

export default function LessonViewPage() {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();
  const {
    completedLessons,
    toggleLessonComplete,
    recordQuizResult,
    loadIntoPlayground,
    notify,
  } = useApp();

  const course = COURSES.find((c) => c.id === courseId) || COURSES[0];
  const flatLessons = course.chapters.flatMap((ch) =>
    ch.lessons.map((l) => ({ ...l, chapterTitle: ch.title }))
  );
  const currentIndex = Math.max(
    0,
    lessonId ? flatLessons.findIndex((l) => l.id === lessonId) : 0
  );
  const lesson = flatLessons[currentIndex] || flatLessons[0];
  const prevLesson = currentIndex > 0 ? flatLessons[currentIndex - 1] : null;
  const nextLesson =
    currentIndex < flatLessons.length - 1 ? flatLessons[currentIndex + 1] : null;

  const isCompleted = completedLessons.includes(lesson.id);
  const doneInCourse = flatLessons.filter((l) => completedLessons.includes(l.id)).length;

  const [selectedOption, setSelectedOption] = useState(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const navigateToLesson = (targetCourseId, targetLessonId) => {
    setSelectedOption(null);
    setQuizSubmitted(false);
    setShowHint(false);
    navigate(`/courses/${targetCourseId}/${targetLessonId}`);
  };

  const handleTryIt = () => {
    loadIntoPlayground({
      title: `${course.shortTitle}: ${lesson.title}`,
      ...(lesson.example?.playground || { html: lesson.example?.code || '', css: '', js: '' }),
    });
    navigate('/playground');
  };

  const handleQuizCheck = () => {
    if (selectedOption === null) return;
    setQuizSubmitted(true);
    const passed = selectedOption === lesson.quiz.correctIndex;
    recordQuizResult(lesson.id, passed);
    if (passed) {
      notify('Correct Answer!', 'Great job checking your understanding.');
      if (!isCompleted) {
        toggleLessonComplete(lesson.id, lesson.title);
      }
    }
  };

  return (
    <AppLayout>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Sidebar: Course Chapters & Lesson List */}
        <aside className="lg:col-span-3 space-y-4">
          <Card className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <Link
                to="/courses"
                className="text-xs text-[#94A3B8] hover:text-[#F8FAFC] inline-flex items-center gap-1"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                All Courses
              </Link>
              <Badge tone={course.badgeTone}>{course.shortTitle}</Badge>
            </div>
            <h2 className="text-base font-bold text-[#F8FAFC]">{course.title}</h2>
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-[#94A3B8]">
                <span>Course Progress</span>
                <span className="text-[#F8FAFC] font-semibold">
                  {doneInCourse}/{flatLessons.length}
                </span>
              </div>
              <ProgressBar
                value={doneInCourse}
                max={flatLessons.length}
                color={course.id === 'html' ? 'html' : course.id === 'css' ? 'css' : 'js'}
              />
            </div>
          </Card>

          <Card className="p-3 space-y-4 max-h-[68vh] overflow-y-auto">
            {course.chapters.map((ch) => (
              <div key={ch.id} className="space-y-1.5">
                <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                  {ch.title}
                </p>
                {ch.lessons.map((item) => {
                  const active = item.id === lesson.id;
                  const done = completedLessons.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navigateToLesson(course.id, item.id)}
                      className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-[8px] text-left text-xs transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#8B5CF6]/15 text-[#F8FAFC] border border-[#8B5CF6]/40 font-medium'
                          : 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#111827]'
                      }`}
                    >
                      {done ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E] shrink-0" />
                      ) : (
                        <Circle className="w-3.5 h-3.5 text-[#475569] shrink-0" />
                      )}
                      <span className="truncate">{item.title}</span>
                    </button>
                  );
                })}
              </div>
            ))}
          </Card>
        </aside>

        {/* Center: Main Lesson Content */}
        <div className="lg:col-span-6 space-y-6">
          <Card className="p-6 sm:p-8 space-y-6">
            <div className="space-y-2 border-b border-[#273449] pb-5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
                <span>{lesson.chapterTitle}</span>
                <span>·</span>
                <span>{lesson.duration}</span>
                {isCompleted && <Badge tone="success">Completed</Badge>}
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">{lesson.title}</h1>
            </div>

            {lesson.sections.map((sec, idx) => (
              <section key={idx} className="space-y-2">
                <h2 className="text-lg font-semibold text-[#F8FAFC]">{sec.heading}</h2>
                <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">{sec.body}</p>
              </section>
            ))}

            {lesson.example && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-[#F8FAFC]">Interactive Example</h3>
                  <span className="text-xs text-[#94A3B8]">Click Try It Yourself to run live</span>
                </div>
                <CodeBlock
                  title={lesson.example.title}
                  language={lesson.example.language}
                  code={lesson.example.code}
                  onTryIt={handleTryIt}
                />
              </div>
            )}

            {/* Practice Exercise */}
            {lesson.exercise && (
              <div className="p-4 rounded-[12px] bg-[#111827] border border-[#273449] space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#3B82F6] flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" />
                    Hands-On Exercise
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowHint((v) => !v)}
                    className="inline-flex items-center gap-1 text-xs text-[#F59E0B] hover:underline cursor-pointer"
                  >
                    <Lightbulb className="w-3.5 h-3.5" />
                    {showHint ? 'Hide Hint' : 'Show Hint'}
                  </button>
                </div>
                <p className="text-sm text-[#E2E8F0]">{lesson.exercise.prompt}</p>
                {showHint && (
                  <p className="text-xs font-mono text-[#FCD34D] bg-[#F59E0B]/10 border border-[#F59E0B]/30 rounded-[8px] p-2.5">
                    Hint: {lesson.exercise.hint}
                  </p>
                )}
                <Button size="sm" variant="primary" onClick={handleTryIt}>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Open in Live Playground
                </Button>
              </div>
            )}

            {/* Quick Knowledge Check Quiz */}
            {lesson.quiz && (
              <div className="p-5 rounded-[12px] bg-[#0B1020] border border-[#273449] space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#8B5CF6]">
                  <HelpCircle className="w-4 h-4" />
                  Quick Check
                </div>
                <p className="text-sm font-medium text-[#F8FAFC]">{lesson.quiz.question}</p>
                <div className="space-y-2">
                  {lesson.quiz.options.map((opt, idx) => {
                    const isSelected = selectedOption === idx;
                    const isCorrect = idx === lesson.quiz.correctIndex;
                    let cls = 'bg-[#111827] border-[#273449] text-[#E2E8F0] hover:border-[#8B5CF6]/50';
                    if (quizSubmitted) {
                      if (isCorrect) cls = 'bg-[#22C55E]/15 border-[#22C55E] text-[#86EFAC]';
                      else if (isSelected) cls = 'bg-[#EF4444]/15 border-[#EF4444] text-[#FCA5A5]';
                    } else if (isSelected) {
                      cls = 'bg-[#8B5CF6]/15 border-[#8B5CF6] text-[#F8FAFC]';
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setSelectedOption(idx);
                          setQuizSubmitted(false);
                        }}
                        className={`w-full text-left px-3.5 py-2.5 rounded-[8px] border text-xs sm:text-sm transition-colors cursor-pointer ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                <div className="flex items-center justify-between pt-1">
                  <Button
                    size="sm"
                    variant="secondary"
                    disabled={selectedOption === null}
                    onClick={handleQuizCheck}
                  >
                    Check Answer
                  </Button>
                  {quizSubmitted && (
                    <span
                      className={`text-xs font-medium ${
                        selectedOption === lesson.quiz.correctIndex
                          ? 'text-[#22C55E]'
                          : 'text-[#FCA5A5]'
                      }`}
                    >
                      {selectedOption === lesson.quiz.correctIndex
                        ? 'Correct! Lesson marked complete.'
                        : 'Not quite — try another option.'}
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Bottom Controls */}
            <div className="pt-5 border-t border-[#273449] flex flex-wrap items-center justify-between gap-3">
              <Button
                size="sm"
                variant="secondary"
                disabled={!prevLesson}
                onClick={() => prevLesson && navigateToLesson(course.id, prevLesson.id)}
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </Button>

              <Button
                size="sm"
                variant={isCompleted ? 'success' : 'secondary'}
                onClick={() => toggleLessonComplete(lesson.id, lesson.title)}
              >
                <CheckCircle2 className="w-4 h-4" />
                {isCompleted ? 'Completed' : 'Mark as Completed'}
              </Button>

              <Button
                size="sm"
                variant="primary"
                disabled={!nextLesson}
                onClick={() => nextLesson && navigateToLesson(course.id, nextLesson.id)}
              >
                Next Lesson
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </Card>
        </div>

        {/* Right Sidebar: Objectives & Resources */}
        <aside className="lg:col-span-3 space-y-4">
          <Card className="p-5 space-y-3">
            <h3 className="text-sm font-semibold text-[#F8FAFC]">Learning Objectives</h3>
            <ul className="space-y-2.5">
              {lesson.objectives.map((obj, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-[#94A3B8] leading-relaxed">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#8B5CF6] mt-0.5 shrink-0" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-5 space-y-3">
            <h3 className="text-sm font-semibold text-[#F8FAFC]">Quick Actions</h3>
            <Button size="sm" variant="primary" className="w-full" onClick={handleTryIt}>
              <Play className="w-3.5 h-3.5 fill-current" />
              Try Lesson Code Live
            </Button>
            <Button
              size="sm"
              variant="secondary"
              className="w-full"
              onClick={() => navigate('/challenges')}
            >
              Practice Coding Challenges
            </Button>
          </Card>
        </aside>
      </div>
    </AppLayout>
  );
}
