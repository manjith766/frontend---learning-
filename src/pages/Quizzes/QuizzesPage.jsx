import React, { useState } from 'react';
import { ClipboardCheck, CheckCircle2, RotateCcw } from 'lucide-react';
import AppLayout from '../../components/layout/AppLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { QUIZZES_BY_WEEK } from '../../data/quizzes/quizzesData';
import { useApp } from '../../context/AppContext';

export default function QuizzesPage() {
  const { quizResults, saveQuizResult } = useApp();
  const [selectedQuizId, setSelectedQuizId] = useState(QUIZZES_BY_WEEK[0].id);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const quiz = QUIZZES_BY_WEEK.find((q) => q.id === selectedQuizId) || QUIZZES_BY_WEEK[0];
  const saved = quizResults[quiz.id];

  const selectQuiz = (qId) => {
    setSelectedQuizId(qId);
    setAnswers({});
    setSubmitted(false);
  };

  const handleSubmit = () => {
    const correct = quiz.questions.filter((q) => answers[q.id] === q.correctIndex).length;
    const pct = Math.round((correct / quiz.questions.length) * 100);
    setSubmitted(true);
    saveQuizResult(quiz.id, quiz.title, pct, quiz.questions.length);
  };

  const correctCount = quiz.questions.filter((q) => answers[q.id] === q.correctIndex).length;

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">Quizzes & Assessments</h1>
          <p className="text-sm text-[#94A3B8] mt-1">
            Multiple-choice, code-output prediction, and debugging challenges across all 4 weeks.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {QUIZZES_BY_WEEK.map((q) => {
            const active = q.id === quiz.id;
            const prevScore = quizResults[q.id]?.score;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => selectQuiz(q.id)}
                className={`p-4 rounded-[12px] border text-left transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#172033] border-[#8B5CF6]'
                    : 'bg-[#111827] border-[#273449] hover:border-[#3B4E6B]'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <Badge tone="purple">Week {q.week}</Badge>
                  {prevScore !== undefined && (
                    <Badge tone={prevScore >= 70 ? 'success' : 'warning'}>{prevScore}%</Badge>
                  )}
                </div>
                <p className="text-sm font-semibold text-[#F8FAFC]">{q.title}</p>
              </button>
            );
          })}
        </div>

        <Card className="p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#273449] pb-4">
            <div>
              <h2 className="text-xl font-bold text-[#F8FAFC]">{quiz.title}</h2>
              <p className="text-xs text-[#94A3B8] mt-1">{quiz.description}</p>
            </div>
            {saved && (
              <div className="flex items-center gap-2 text-xs text-[#86EFAC]">
                <CheckCircle2 className="w-4 h-4" />
                Best recorded score: {saved.score}%
              </div>
            )}
          </div>

          <div className="space-y-5">
            {quiz.questions.map((q, idx) => (
              <div key={q.id} className="p-4 rounded-[12px] bg-[#111827] border border-[#273449] space-y-3">
                <div className="flex items-center gap-2">
                  <Badge tone={q.type === 'output' ? 'blue' : q.type === 'debug' ? 'warning' : 'neutral'}>
                    {q.type === 'output' ? 'Code Output' : q.type === 'debug' ? 'Debugging' : 'Concept'}
                  </Badge>
                  <span className="text-xs text-[#94A3B8]">Question {idx + 1}</span>
                </div>
                <p className="text-sm font-medium text-[#F8FAFC] whitespace-pre-wrap">{q.question}</p>

                <div className="space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const isPicked = answers[q.id] === optIdx;
                    let cls = 'bg-[#0B1020] border-[#273449] text-[#E2E8F0] hover:border-[#8B5CF6]/50';
                    if (submitted) {
                      if (optIdx === q.correctIndex) cls = 'bg-[#22C55E]/15 border-[#22C55E] text-[#86EFAC]';
                      else if (isPicked) cls = 'bg-[#EF4444]/15 border-[#EF4444] text-[#FCA5A5]';
                    } else if (isPicked) {
                      cls = 'bg-[#8B5CF6]/20 border-[#8B5CF6] text-white';
                    }
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={submitted}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                        className={`w-full text-left px-3.5 py-2.5 rounded-[8px] border text-xs sm:text-sm cursor-pointer ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <p className="text-xs text-[#94A3B8] pt-1">Explanation: {q.explanation}</p>
                )}
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-[#273449] flex flex-wrap items-center justify-between gap-3">
            {submitted ? (
              <>
                <div className="text-sm font-semibold text-[#F8FAFC]">
                  Score: {correctCount}/{quiz.questions.length} (
                  {Math.round((correctCount / quiz.questions.length) * 100)}%)
                </div>
                <Button size="sm" variant="secondary" onClick={() => selectQuiz(quiz.id)}>
                  <RotateCcw className="w-3.5 h-3.5" /> Retry Quiz
                </Button>
              </>
            ) : (
              <Button
                variant="primary"
                disabled={Object.keys(answers).length < quiz.questions.length}
                onClick={handleSubmit}
              >
                <ClipboardCheck className="w-4 h-4" />
                Submit Quiz ({Object.keys(answers).length}/{quiz.questions.length} answered)
              </Button>
            )}
          </div>
        </Card>
      </div>
    </AppLayout>
  );
}
