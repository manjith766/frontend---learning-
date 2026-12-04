import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  CheckCircle2,
  Circle,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  Play,
  HelpCircle,
  Briefcase,
  Cpu,
  Layers,
  StickyNote,
  Save,
} from 'lucide-react';
import AppLayout from '../../components/layout/AppLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import CodeBlock from '../../components/common/CodeBlock';
import { getDayByNumber } from '../../data/curriculum';
import { useApp } from '../../context/AppContext';

export default function TopicDetailPage() {
  const { dayNumber, topicId } = useParams();
  const navigate = useNavigate();
  const {
    learningMode,
    setLearningMode,
    completedTopicIds,
    toggleTopicComplete,
    updateTopicStep,
    bookmarks,
    toggleBookmark,
    notes,
    saveNote,
    markTopicVisited,
    loadIntoPlayground,
    notify,
  } = useApp();

  const day = getDayByNumber(dayNumber || 1);
  const topicIndex = Math.max(
    0,
    topicId ? day.topics.findIndex((t) => t.id === topicId) : 0
  );
  const topic = day.topics[topicIndex] || day.topics[0];
  const prevTopic = topicIndex > 0 ? day.topics[topicIndex - 1] : null;
  const nextTopic = topicIndex < day.topics.length - 1 ? day.topics[topicIndex + 1] : null;

  const isCompleted = completedTopicIds.includes(topic.id);
  const isBookmarked = bookmarks.includes(topic.id);

  const [selectedOpt, setSelectedOpt] = useState(null);
  const [quizChecked, setQuizChecked] = useState(false);
  const [noteDraft, setNoteDraft] = useState(notes[topic.id]?.content || '');
  const [showSolution, setShowSolution] = useState(false);

  useEffect(() => {
    markTopicVisited(day.dayNumber, topic);
  }, [day.dayNumber, topic, markTopicVisited]);

  const switchTopic = (targetId) => {
    setSelectedOpt(null);
    setQuizChecked(false);
    setShowSolution(false);
    setNoteDraft(notes[targetId]?.content || '');
    navigate(`/day/${day.dayNumber}/${targetId}`);
  };

  const handleOpenPlayground = (customCode) => {
    loadIntoPlayground({
      title: `Day ${day.dayNumber}: ${topic.title}`,
      ...(customCode || topic.playgroundStarter),
    });
    navigate('/playground');
  };

  const handleQuizCheck = () => {
    if (selectedOpt === null) return;
    setQuizChecked(true);
    const passed = selectedOpt === topic.quiz.correctIndex;
    updateTopicStep(topic.id, topic.title, 'quizScore', passed ? 100 : 0);
    if (passed) {
      updateTopicStep(topic.id, topic.title, 'theoryStatus', true);
      notify('Quiz Passed!', `${topic.title} marked complete.`);
    }
  };

  return (
    <AppLayout>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Sidebar: Day Topics */}
        <aside className="lg:col-span-3 space-y-4">
          <Card className="p-4 space-y-2.5">
            <Link
              to={`/day/${day.dayNumber}`}
              className="text-xs text-[#94A3B8] hover:text-[#F8FAFC] inline-flex items-center gap-1"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              Back to Day {day.dayNumber}
            </Link>
            <h2 className="text-sm font-bold text-[#F8FAFC]">{day.title}</h2>
            <p className="text-xs text-[#94A3B8]">{day.topics.length} topics in this module</p>
          </Card>

          <Card className="p-2.5 space-y-1 max-h-[70vh] overflow-y-auto">
            {day.topics.map((t, i) => {
              const active = t.id === topic.id;
              const done = completedTopicIds.includes(t.id);
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => switchTopic(t.id)}
                  className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-[8px] text-left text-xs cursor-pointer transition-colors ${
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
                  <span className="truncate">
                    {i + 1}. {t.title}
                  </span>
                </button>
              );
            })}
          </Card>
        </aside>

        {/* Main 11-Section Curriculum Renderer */}
        <div className="lg:col-span-9 space-y-6">
          <Card className="p-6 sm:p-8 space-y-7">
            {/* Header & Mode Tabs */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#273449] pb-5">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="purple">Day {day.dayNumber}</Badge>
                  <Badge tone="blue">{topic.estimatedMinutes} min</Badge>
                  {isCompleted && <Badge tone="success">Completed</Badge>}
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">{topic.title}</h1>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => toggleBookmark(topic.id, topic.title)}
                  className={`p-2 rounded-[8px] border cursor-pointer ${
                    isBookmarked
                      ? 'bg-[#F59E0B]/15 border-[#F59E0B]/40 text-[#F59E0B]'
                      : 'bg-[#111827] border-[#273449] text-[#94A3B8] hover:text-white'
                  }`}
                  title="Bookmark topic"
                >
                  <Bookmark className="w-4 h-4 fill-current" />
                </button>
                <Button
                  size="sm"
                  variant={isCompleted ? 'success' : 'secondary'}
                  onClick={() => toggleTopicComplete(topic.id, topic.title)}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {isCompleted ? 'Completed' : 'Mark Complete'}
                </Button>
              </div>
            </div>

            {/* A. Learning Objectives & Prerequisites */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-[12px] bg-[#111827] border border-[#273449] space-y-2">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#8B5CF6]">
                  A. Learning Objectives
                </h2>
                <ul className="space-y-1.5 text-xs text-[#CBD5E1]">
                  {topic.objectives.map((o, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E] mt-0.5 shrink-0" />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-4 rounded-[12px] bg-[#111827] border border-[#273449] space-y-2">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#3B82F6]">
                  Prerequisites
                </h2>
                <ul className="space-y-1.5 text-xs text-[#CBD5E1]">
                  {topic.prerequisites.map((p, i) => (
                    <li key={i}>• {p}</li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Mode Switcher Bar */}
            <div className="p-3 rounded-[12px] bg-[#0B1020] border border-[#273449] flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-medium text-[#94A3B8]">
                Active Explanation Depth (progress stays intact when switching):
              </span>
              <div className="flex items-center gap-1.5">
                {['Beginner', 'Intermediate', 'Advanced'].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setLearningMode(m)}
                    className={`px-3 py-1.5 rounded-[8px] text-xs font-medium cursor-pointer transition-colors ${
                      learningMode === m
                        ? 'bg-[#8B5CF6] text-white'
                        : 'bg-[#172033] text-[#94A3B8] hover:text-white'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {/* B / D / E Mode-Responsive Theory */}
            {learningMode === 'Beginner' && (
              <section className="space-y-4">
                <h2 className="text-lg font-semibold text-[#F8FAFC]">B. Beginner Theory (Zero-to-Hero)</h2>
                <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
                  {topic.beginnerContent.definition}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-[10px] bg-[#111827] border border-[#273449] space-y-1.5">
                    <h3 className="text-xs font-semibold uppercase text-[#8B5CF6]">Why It Exists</h3>
                    <p className="text-xs text-[#CBD5E1] leading-relaxed">
                      {topic.beginnerContent.whyItExists}
                    </p>
                  </div>
                  <div className="p-4 rounded-[10px] bg-[#111827] border border-[#273449] space-y-1.5">
                    <h3 className="text-xs font-semibold uppercase text-[#3B82F6]">Simple Analogy</h3>
                    <p className="text-xs text-[#CBD5E1] leading-relaxed">
                      {topic.beginnerContent.analogy}
                    </p>
                  </div>
                </div>
                <CodeBlock
                  title="Syntax & Basic Pattern"
                  language="javascript"
                  code={topic.beginnerContent.syntax}
                  onTryIt={() => handleOpenPlayground()}
                />
                <div className="p-4 rounded-[10px] bg-[#0B1020] border border-[#273449] space-y-2">
                  <h3 className="text-xs font-semibold uppercase text-[#22C55E]">
                    Line-by-Line Walkthrough & Dry Run
                  </h3>
                  <ul className="space-y-1 text-xs text-[#CBD5E1]">
                    {topic.beginnerContent.lineByLine.map((l, i) => (
                      <li key={i}>• {l}</li>
                    ))}
                  </ul>
                  <pre className="text-xs font-mono text-[#93C5FD] whitespace-pre-wrap pt-2 border-t border-[#273449]">
                    {topic.beginnerContent.dryRun}
                  </pre>
                  <p className="text-xs font-mono text-[#86EFAC]">
                    Expected Output: {topic.beginnerContent.expectedOutput}
                  </p>
                </div>
              </section>
            )}

            {learningMode === 'Intermediate' && (
              <section className="space-y-4">
                <h2 className="text-lg font-semibold text-[#F8FAFC]">
                  D. Intermediate Implementation & Debugging
                </h2>
                <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
                  {topic.intermediateContent.summary}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {topic.intermediateContent.approaches.map((a, i) => (
                    <div key={i} className="p-4 rounded-[10px] bg-[#111827] border border-[#273449] space-y-1.5">
                      <h3 className="text-xs font-semibold uppercase text-[#3B82F6]">{a.label}</h3>
                      <p className="text-xs text-[#CBD5E1] leading-relaxed">{a.detail}</p>
                    </div>
                  ))}
                </div>
                <div className="p-4 rounded-[10px] bg-[#F59E0B]/10 border border-[#F59E0B]/30 space-y-1.5">
                  <h3 className="text-xs font-semibold uppercase text-[#F59E0B]">
                    Edge Cases & Best Practices
                  </h3>
                  <ul className="text-xs text-[#FDE68A] space-y-1">
                    {topic.intermediateContent.edgeCases.map((e, i) => (
                      <li key={i}>• Edge Case: {e}</li>
                    ))}
                    {topic.intermediateContent.bestPractices.map((b, i) => (
                      <li key={i}>✓ Practice: {b}</li>
                    ))}
                  </ul>
                </div>
              </section>
            )}

            {learningMode === 'Advanced' && (
              <section className="space-y-4">
                <h2 className="text-lg font-semibold text-[#F8FAFC]">
                  E. Advanced Internals, Performance & Architecture
                </h2>
                <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
                  {topic.advancedContent.summary}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-[10px] bg-[#111827] border border-[#273449] space-y-1.5">
                    <h3 className="text-xs font-semibold uppercase text-[#8B5CF6]">
                      Performance & Memory
                    </h3>
                    <p className="text-xs text-[#CBD5E1] leading-relaxed">
                      {topic.advancedContent.performanceNotes}
                    </p>
                  </div>
                  <div className="p-4 rounded-[10px] bg-[#111827] border border-[#273449] space-y-1.5">
                    <h3 className="text-xs font-semibold uppercase text-[#3B82F6]">
                      Architecture Pattern
                    </h3>
                    <p className="text-xs text-[#CBD5E1] leading-relaxed">
                      {topic.advancedContent.architecturePattern}
                    </p>
                  </div>
                </div>
                <CodeBlock
                  title="Production Architecture Snippet"
                  language="javascript"
                  code={topic.advancedContent.productionCode}
                />
              </section>
            )}

            {/* C. Internal Working */}
            <section className="p-5 rounded-[12px] bg-[#111827] border border-[#273449] space-y-3">
              <h2 className="text-sm font-semibold text-[#F8FAFC] flex items-center gap-2">
                <Cpu className="w-4 h-4 text-[#8B5CF6]" />
                C. Internal Working & Execution Flow
              </h2>
              <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                {topic.internalWorking.summary}
              </p>
              <div className="p-3 rounded-[8px] bg-[#0B1020] border border-[#273449] font-mono text-xs text-[#93C5FD]">
                {topic.internalWorking.diagram}
              </div>
              <ul className="space-y-1 text-xs text-[#94A3B8]">
                {topic.internalWorking.flow.map((f, i) => (
                  <li key={i}>
                    {i + 1}. {f}
                  </li>
                ))}
              </ul>
            </section>

            {/* F. Structured Code Examples */}
            <section className="space-y-3">
              <h2 className="text-lg font-semibold text-[#F8FAFC]">F. Code Example & Dry Run</h2>
              {topic.examples.map((ex, i) => (
                <div key={i} className="space-y-3">
                  <CodeBlock
                    title={ex.title}
                    language="javascript"
                    code={ex.code}
                    onTryIt={() => handleOpenPlayground()}
                  />
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                    <div className="p-3 rounded-[10px] bg-[#111827] border border-[#273449]">
                      <strong className="text-[#F8FAFC] block mb-1">Logic & Dry Run</strong>
                      <p className="text-[#94A3B8]">{ex.dryRun}</p>
                    </div>
                    <div className="p-3 rounded-[10px] bg-[#111827] border border-[#273449]">
                      <strong className="text-[#F8FAFC] block mb-1">Complexity</strong>
                      <p className="text-[#94A3B8]">
                        Time: {ex.timeComplexity} · Space: {ex.spaceComplexity}
                      </p>
                    </div>
                    <div className="p-3 rounded-[10px] bg-[#111827] border border-[#273449]">
                      <strong className="text-[#F8FAFC] block mb-1">Interview Explanation</strong>
                      <p className="text-[#94A3B8]">{ex.interviewExplanation}</p>
                    </div>
                  </div>
                </div>
              ))}
            </section>

            {/* G. Practical Coding */}
            <section className="p-5 rounded-[12px] bg-[#111827] border border-[#273449] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-[#F8FAFC] flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#22C55E]" />
                  G. Practical Coding Exercise
                </h2>
                <div className="flex gap-2">
                  <Button size="xs" variant="primary" onClick={() => handleOpenPlayground()}>
                    <Play className="w-3 h-3 fill-current" />
                    Solve in Playground
                  </Button>
                  <Button size="xs" variant="secondary" onClick={() => navigate('/exercises')}>
                    Full Exercise Runner →
                  </Button>
                </div>
              </div>
              {topic.exercises.map((ex) => (
                <div key={ex.id} className="space-y-2 text-xs">
                  <p className="text-sm text-[#E2E8F0]">{ex.prompt}</p>
                  <p className="text-[#94A3B8]">Constraints: {ex.constraints}</p>
                  <button
                    type="button"
                    onClick={() => setShowSolution((v) => !v)}
                    className="text-[#8B5CF6] hover:underline font-medium cursor-pointer"
                  >
                    {showSolution ? 'Hide Reference Solution' : 'Reveal Reference Solution'}
                  </button>
                  {showSolution && (
                    <pre className="p-3 rounded-[8px] bg-[#0B1020] border border-[#273449] font-mono text-[#86EFAC] overflow-x-auto">
                      {ex.solution}
                    </pre>
                  )}
                </div>
              ))}
            </section>

            {/* H. Real-World Examples */}
            <section className="space-y-3">
              <h2 className="text-lg font-semibold text-[#F8FAFC]">H. Real-World Applications</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {topic.realWorldExamples.map((rw, i) => (
                  <div key={i} className="p-4 rounded-[10px] bg-[#111827] border border-[#273449] space-y-1">
                    <Badge tone="blue">{rw.domain}</Badge>
                    <p className="text-xs text-[#CBD5E1] pt-1 leading-relaxed">{rw.usage}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* I. Interview Prep */}
            <section className="space-y-3">
              <h2 className="text-lg font-semibold text-[#F8FAFC] flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-[#8B5CF6]" />
                I. Interview Preparation
              </h2>
              <div className="space-y-2.5">
                {topic.interviewQuestions.map((iq, i) => (
                  <div key={i} className="p-4 rounded-[10px] bg-[#111827] border border-[#273449] space-y-1.5">
                    <div className="flex items-center gap-2">
                      <Badge tone={iq.level === 'Beginner' ? 'success' : 'purple'}>{iq.level}</Badge>
                      <p className="text-sm font-medium text-[#F8FAFC]">{iq.question}</p>
                    </div>
                    <p className="text-xs text-[#CBD5E1] leading-relaxed">{iq.answer}</p>
                    <p className="text-[11px] text-[#94A3B8]">Follow-up: {iq.followUp}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* J. Assessment Quiz */}
            <section className="p-5 rounded-[12px] bg-[#0B1020] border border-[#273449] space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase text-[#8B5CF6]">
                <HelpCircle className="w-4 h-4" />
                J. Topic Knowledge Check
              </div>
              <p className="text-sm font-medium text-[#F8FAFC]">{topic.quiz.question}</p>
              <div className="space-y-2">
                {topic.quiz.options.map((opt, idx) => {
                  let cls = 'bg-[#111827] border-[#273449] text-[#E2E8F0]';
                  if (quizChecked) {
                    if (idx === topic.quiz.correctIndex) cls = 'bg-[#22C55E]/15 border-[#22C55E] text-[#86EFAC]';
                    else if (selectedOpt === idx) cls = 'bg-[#EF4444]/15 border-[#EF4444] text-[#FCA5A5]';
                  } else if (selectedOpt === idx) {
                    cls = 'bg-[#8B5CF6]/20 border-[#8B5CF6] text-white';
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setSelectedOpt(idx);
                        setQuizChecked(false);
                      }}
                      className={`w-full text-left px-3.5 py-2.5 rounded-[8px] border text-xs sm:text-sm cursor-pointer ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              <div className="flex items-center gap-3">
                <Button size="sm" variant="primary" disabled={selectedOpt === null} onClick={handleQuizCheck}>
                  Check Answer
                </Button>
                {quizChecked && (
                  <span className="text-xs text-[#CBD5E1]">{topic.quiz.explanation}</span>
                )}
              </div>
            </section>

            {/* K. Summary + Personal Notes */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-[12px] bg-[#111827] border border-[#273449] space-y-2">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#22C55E]">
                  K. Topic Summary
                </h2>
                <ul className="space-y-1 text-xs text-[#CBD5E1]">
                  {topic.summary.keyPoints.map((k, i) => (
                    <li key={i}>• {k}</li>
                  ))}
                </ul>
                <p className="text-[11px] text-[#FCD34D] pt-1">
                  Watch out: {topic.summary.commonMistake}
                </p>
              </div>

              <div className="p-4 rounded-[12px] bg-[#111827] border border-[#273449] space-y-2">
                <div className="flex items-center justify-between">
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-[#3B82F6] flex items-center gap-1.5">
                    <StickyNote className="w-3.5 h-3.5" />
                    Personal Study Notes
                  </h2>
                  <Button size="xs" variant="secondary" onClick={() => saveNote(topic.id, noteDraft)}>
                    <Save className="w-3 h-3" />
                    Save Note
                  </Button>
                </div>
                <textarea
                  rows={4}
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  placeholder="Write your takeaways or questions here..."
                  className="w-full p-2.5 rounded-[8px] bg-[#0B1020] border border-[#273449] text-xs text-[#F8FAFC] focus:border-[#8B5CF6] focus:outline-none"
                />
              </div>
            </section>

            {/* Bottom Prev/Next Navigation */}
            <div className="pt-5 border-t border-[#273449] flex flex-wrap items-center justify-between gap-3">
              <Button
                size="sm"
                variant="secondary"
                disabled={!prevTopic}
                onClick={() => prevTopic && switchTopic(prevTopic.id)}
              >
                <ChevronLeft className="w-4 h-4" />
                {prevTopic ? prevTopic.title : 'Start of Day'}
              </Button>
              {nextTopic ? (
                <Button size="sm" variant="primary" onClick={() => switchTopic(nextTopic.id)}>
                  Next: {nextTopic.title}
                  <ChevronRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button
                  size="sm"
                  variant="primary"
                  onClick={() => navigate(`/day/${Math.min(40, day.dayNumber + 1)}`)}
                >
                  Continue to Day {Math.min(40, day.dayNumber + 1)}
                  <ChevronRight className="w-4 h-4" />
                </Button>
              )}
            </div>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
