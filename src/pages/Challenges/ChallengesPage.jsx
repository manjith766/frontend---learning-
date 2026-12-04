import React, { useMemo, useState } from 'react';
import Editor from '@monaco-editor/react';
import {
  Play,
  Send,
  Lightbulb,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Trophy,
  BookOpen,
} from 'lucide-react';
import AppLayout from '../../components/layout/AppLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { CODING_CHALLENGES } from '../../data/challengesData';
import { useApp } from '../../context/AppContext';

function deepEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (typeof a !== typeof b || a === null || b === null) return false;
  if (typeof a !== 'object') return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  return keysA.every((k) => deepEqual(a[k], b[k]));
}

export default function ChallengesPage() {
  const { theme, settings, solvedChallenges, markChallengeSolved } = useApp();
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [selectedId, setSelectedId] = useState(CODING_CHALLENGES[0].id);

  const filteredChallenges = useMemo(() => {
    if (difficultyFilter === 'All') return CODING_CHALLENGES;
    return CODING_CHALLENGES.filter((c) => c.difficulty === difficultyFilter);
  }, [difficultyFilter]);

  const challenge =
    CODING_CHALLENGES.find((c) => c.id === selectedId) || filteredChallenges[0] || CODING_CHALLENGES[0];

  const [code, setCode] = useState(challenge.starterCode);
  const [testResults, setTestResults] = useState(null);
  const [runError, setRunError] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  const selectChallenge = (nextChallenge) => {
    setSelectedId(nextChallenge.id);
    setCode(nextChallenge.starterCode);
    setTestResults(null);
    setRunError('');
    setShowHint(false);
    setShowSolution(false);
  };

  const executeTests = (isSubmission = false) => {
    setRunError('');
    try {
      const factory = new Function(
        `${code}\nreturn typeof ${challenge.functionName} === 'function' ? ${challenge.functionName} : null;`
      );
      const userFn = factory();
      if (!userFn) {
        setRunError(`Function "${challenge.functionName}" was not found. Keep its name intact.`);
        setTestResults(null);
        return;
      }

      const results = challenge.tests.map((t) => {
        try {
          const clonedArgs = JSON.parse(JSON.stringify(t.args));
          const actual = userFn(...clonedArgs);
          const passed = deepEqual(actual, t.expected);
          return {
            label: t.label,
            expected: JSON.stringify(t.expected),
            actual: JSON.stringify(actual),
            passed,
          };
        } catch (err) {
          return {
            label: t.label,
            expected: JSON.stringify(t.expected),
            actual: err.message,
            passed: false,
          };
        }
      });

      setTestResults(results);
      if (isSubmission && results.every((r) => r.passed)) {
        markChallengeSolved(challenge.id, challenge.title, challenge.points);
      }
    } catch (err) {
      setRunError(err.message || 'Syntax error in your code.');
      setTestResults(null);
    }
  };

  const isSolved = solvedChallenges.includes(challenge.id);
  const allPassed = testResults && testResults.every((r) => r.passed);

  return (
    <AppLayout>
      <div className="space-y-4">
        {/* Header + Challenge Selector */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#F8FAFC]">Coding Challenges</h1>
            <p className="text-sm text-[#94A3B8]">
              Write functions, verify automated test cases, and earn XP.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {['All', 'Easy', 'Medium', 'Hard'].map((diff) => (
              <button
                key={diff}
                type="button"
                onClick={() => {
                  setDifficultyFilter(diff);
                  const nextList =
                    diff === 'All'
                      ? CODING_CHALLENGES
                      : CODING_CHALLENGES.filter((c) => c.difficulty === diff);
                  if (nextList.length && !nextList.some((c) => c.id === selectedId)) {
                    selectChallenge(nextList[0]);
                  }
                }}
                className={`px-3 py-1.5 rounded-[8px] text-xs font-medium border cursor-pointer transition-colors ${
                  difficultyFilter === diff
                    ? 'bg-[#8B5CF6] text-white border-[#8B5CF6]'
                    : 'bg-[#111827] text-[#94A3B8] border-[#273449] hover:text-white'
                }`}
              >
                {diff}
              </button>
            ))}
          </div>
        </div>

        {/* Challenge Selector Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {filteredChallenges.map((c) => {
            const active = c.id === challenge.id;
            const solved = solvedChallenges.includes(c.id);
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => selectChallenge(c)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-[10px] text-xs font-medium border shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#172033] text-[#F8FAFC] border-[#8B5CF6]'
                    : 'bg-[#111827] text-[#94A3B8] border-[#273449] hover:text-[#F8FAFC]'
                }`}
              >
                {solved ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E]" />
                ) : (
                  <Trophy className="w-3.5 h-3.5 text-[#F59E0B]" />
                )}
                <span>{c.title}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#0B1020] text-[#94A3B8]">
                  {c.difficulty}
                </span>
              </button>
            );
          })}
        </div>

        {/* 3-Column Challenge IDE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Left: Problem Statement */}
          <Card className="lg:col-span-4 p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <Badge
                tone={
                  challenge.difficulty === 'Easy'
                    ? 'success'
                    : challenge.difficulty === 'Medium'
                    ? 'blue'
                    : 'purple'
                }
              >
                {challenge.difficulty} · {challenge.points} XP
              </Badge>
              {isSolved && <Badge tone="success">Solved</Badge>}
            </div>

            <div>
              <h2 className="text-lg font-bold text-[#F8FAFC]">{challenge.title}</h2>
              <p className="text-xs text-[#94A3B8] mt-0.5">{challenge.category}</p>
            </div>

            <p className="text-sm text-[#CBD5E1] leading-relaxed">{challenge.description}</p>

            <div className="space-y-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                Examples
              </h3>
              {challenge.examples.map((ex, i) => (
                <div
                  key={i}
                  className="p-3 rounded-[8px] bg-[#0B1020] border border-[#273449] font-mono text-xs space-y-1"
                >
                  <div>
                    <span className="text-[#94A3B8]">Input: </span>
                    <span className="text-[#F8FAFC]">{ex.input}</span>
                  </div>
                  <div>
                    <span className="text-[#94A3B8]">Output: </span>
                    <span className="text-[#86EFAC]">{ex.output}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-[#273449] space-y-2">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowHint((v) => !v)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#F59E0B] hover:underline cursor-pointer"
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  {showHint ? 'Hide Hints' : 'Show Hints'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowSolution((v) => !v)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#3B82F6] hover:underline cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  {showSolution ? 'Hide Explanation' : 'Solution Guide'}
                </button>
              </div>

              {showHint && (
                <ul className="p-3 rounded-[8px] bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-xs text-[#FCD34D] space-y-1">
                  {challenge.hints.map((h, i) => (
                    <li key={i}>• {h}</li>
                  ))}
                </ul>
              )}

              {showSolution && (
                <div className="p-3 rounded-[8px] bg-[#3B82F6]/10 border border-[#3B82F6]/30 space-y-2">
                  <p className="text-xs text-[#CBD5E1]">{challenge.explanation}</p>
                  <pre className="text-[11px] font-mono text-[#93C5FD] overflow-x-auto">
                    {challenge.solutionCode}
                  </pre>
                </div>
              )}
            </div>
          </Card>

          {/* Center: Monaco Editor */}
          <Card className="lg:col-span-5 flex flex-col overflow-hidden min-h-[420px]">
            <div className="px-4 py-2.5 bg-[#111827] border-b border-[#273449] flex items-center justify-between">
              <span className="text-xs font-mono text-[#94A3B8]">
                solution.js — {challenge.functionName}()
              </span>
              <div className="flex items-center gap-2">
                <Button
                  size="xs"
                  variant="ghost"
                  onClick={() => {
                    setCode(challenge.starterCode);
                    setTestResults(null);
                    setRunError('');
                  }}
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset
                </Button>
                <Button size="xs" variant="secondary" onClick={() => executeTests(false)}>
                  <Play className="w-3 h-3 fill-current" />
                  Run Tests
                </Button>
                <Button size="xs" variant="primary" onClick={() => executeTests(true)}>
                  <Send className="w-3 h-3" />
                  Submit
                </Button>
              </div>
            </div>

            <div className="flex-1 min-h-[360px]">
              <Editor
                height="380px"
                language="javascript"
                value={code}
                onChange={(v) => setCode(v ?? '')}
                theme={theme === 'light' ? 'vs' : 'vs-dark'}
                options={{
                  fontSize: settings.editorFontSize || 14,
                  fontFamily: "'JetBrains Mono', monospace",
                  minimap: { enabled: false },
                  scrollBeyondLastLine: false,
                  tabSize: 2,
                  padding: { top: 12 },
                }}
              />
            </div>
          </Card>

          {/* Right: Test Cases & Results */}
          <Card className="lg:col-span-3 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#F8FAFC]">Test Cases</h3>
              {testResults && (
                <Badge tone={allPassed ? 'success' : 'error'}>
                  {testResults.filter((r) => r.passed).length}/{testResults.length} Passed
                </Badge>
              )}
            </div>

            {runError && (
              <div className="p-3 rounded-[8px] bg-[#EF4444]/15 border border-[#EF4444]/30 text-xs text-[#FCA5A5] font-mono">
                {runError}
              </div>
            )}

            {!testResults ? (
              <div className="space-y-2.5">
                {challenge.tests.map((t, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-[10px] bg-[#111827] border border-[#273449] text-xs space-y-1"
                  >
                    <p className="font-medium text-[#F8FAFC]">{t.label}</p>
                    <p className="font-mono text-[#94A3B8]">
                      Expected: {JSON.stringify(t.expected)}
                    </p>
                  </div>
                ))}
                <p className="text-xs text-[#94A3B8] pt-2">
                  Click <strong className="text-[#F8FAFC]">Run Tests</strong> or{' '}
                  <strong className="text-[#F8FAFC]">Submit</strong> to evaluate your function.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {testResults.map((res, i) => (
                  <div
                    key={i}
                    className={`p-3 rounded-[10px] border text-xs space-y-1 ${
                      res.passed
                        ? 'bg-[#22C55E]/10 border-[#22C55E]/30'
                        : 'bg-[#EF4444]/10 border-[#EF4444]/30'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium text-[#F8FAFC]">{res.label}</span>
                      {res.passed ? (
                        <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0" />
                      ) : (
                        <XCircle className="w-4 h-4 text-[#EF4444] shrink-0" />
                      )}
                    </div>
                    <div className="font-mono text-[11px] text-[#CBD5E1]">
                      <div>Expected: {res.expected}</div>
                      <div>Actual: {res.actual}</div>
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
