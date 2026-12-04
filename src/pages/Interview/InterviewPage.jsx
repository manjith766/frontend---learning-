import React, { useMemo, useState } from 'react';
import { CheckCircle2, Circle, ChevronDown, ChevronUp } from 'lucide-react';
import AppLayout from '../../components/layout/AppLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import { INTERVIEW_QUESTIONS } from '../../data/interview/interviewData';
import { ALL_TOPICS } from '../../data/curriculum';
import { useApp } from '../../context/AppContext';

const LEVELS = ['All', 'Beginner', 'Intermediate', 'Advanced', 'Coding', 'Scenario'];

export default function InterviewPage() {
  const { interviewReviewed, toggleInterviewReviewed } = useApp();
  const [level, setLevel] = useState('All');
  const [openIds, setOpenIds] = useState(['iq-1']);

  const topicQuestions = useMemo(
    () =>
      ALL_TOPICS.slice(0, 12).map((t) => ({
        id: `t-${t.id}`,
        level: t.interviewQuestions[0]?.level || 'Beginner',
        topic: `Day ${t.dayNumber}: ${t.title}`,
        question: t.interviewQuestions[0]?.question,
        answer: t.interviewQuestions[0]?.answer,
        followUp: t.interviewQuestions[0]?.followUp,
      })),
    []
  );

  const combined = useMemo(() => [...INTERVIEW_QUESTIONS, ...topicQuestions], [topicQuestions]);
  const filtered = useMemo(() => {
    if (level === 'All') return combined;
    return combined.filter((q) => q.level === level);
  }, [combined, level]);

  const toggleOpen = (id) => {
    setOpenIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
              Frontend Interview Preparation
            </h1>
            <p className="text-sm text-[#94A3B8] mt-1">
              Curated Beginner, Intermediate, Advanced, Coding, and Scenario questions with follow-ups ({interviewReviewed.length} reviewed).
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {LEVELS.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLevel(l)}
                className={`px-3 py-1.5 rounded-[8px] text-xs font-medium border cursor-pointer ${
                  level === l
                    ? 'bg-[#8B5CF6] text-white border-[#8B5CF6]'
                    : 'bg-[#111827] text-[#94A3B8] border-[#273449]'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {filtered.map((q) => {
            const isOpen = openIds.includes(q.id);
            const reviewed = interviewReviewed.includes(q.id);
            return (
              <Card key={q.id} className="p-5 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => toggleOpen(q.id)}
                    className="flex-1 text-left space-y-1.5 cursor-pointer"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone={q.level === 'Beginner' ? 'success' : q.level === 'Intermediate' ? 'blue' : 'purple'}>
                        {q.level}
                      </Badge>
                      <span className="text-xs text-[#94A3B8]">{q.topic}</span>
                    </div>
                    <h2 className="text-base font-semibold text-[#F8FAFC]">{q.question}</h2>
                  </button>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => toggleInterviewReviewed(q.id)}
                      title="Mark reviewed"
                      className="cursor-pointer"
                    >
                      {reviewed ? (
                        <CheckCircle2 className="w-5 h-5 text-[#22C55E]" />
                      ) : (
                        <Circle className="w-5 h-5 text-[#64748B]" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleOpen(q.id)}
                      className="p-1 text-[#94A3B8] hover:text-white cursor-pointer"
                      aria-label="Toggle answer"
                    >
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {isOpen && (
                  <div className="pt-3 border-t border-[#273449] space-y-2 text-sm">
                    <p className="text-[#CBD5E1] leading-relaxed">{q.answer}</p>
                    <p className="text-xs text-[#F59E0B]">Follow-up question: {q.followUp}</p>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}
