import React, { useMemo, useState } from 'react';
import Editor from '@monaco-editor/react';
import {
  Play,
  Lightbulb,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Eye,
  EyeOff,
} from 'lucide-react';
import AppLayout from '../../components/layout/AppLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { PRACTICAL_EXERCISES } from '../../data/exercises/exercisesData';
import { useApp } from '../../context/AppContext';

function deepEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (typeof a !== typeof b || a === null || b === null) return false;
  if (typeof a !== 'object') return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const ka = Object.keys(a);
  const kb = Object.keys(b);
  if (ka.length !== kb.length) return false;
  return ka.every((k) => deepEqual(a[k], b[k]));
}

export default function ExercisesPage() {
  const { theme, settings, completedExercises, markExerciseComplete } = useApp();
  const [diffFilter, setDiffFilter] = useState('All');
  const [selectedId, setSelectedId] = useState(PRACTICAL_EXERCISES[0].id);

  const filtered = useMemo(() => {
    if (diffFilter === 'All') return PRACTICAL_EXERCISES;
    return PRACTICAL_EXERCISES.filter((e) => e.difficulty === diffFilter);
  }, [diffFilter]);

  const exercise =
    PRACTICAL_EXERCISES.find((e) => e.id === selectedId) || filtered[0] || PRACTICAL_EXERCISES[0];

  const [code, setCode] = useState(exercise.starterCode);
  const [results, setResults] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [attempted, setAttempted] = useState(false);
  const [showHints, setShowHints] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  const selectExercise = (ex) => {
    setSelectedId(ex.id);
    setCode(ex.starterCode);
    setResults(null);
    setErrorMsg('');
    setAttempted(false);
    setShowHints(false);
    setShowSolution(false);
  };

  const runTests = () => {
    setAttempted(true);
    setErrorMsg('');
    try {
      const factory = new Function(
        `${code}\nreturn typeof ${exercise.functionName} === 'function' ? ${exercise.functionName} : null;`
      );
      const userFn = factory();
      if (!userFn) {
        setErrorMsg(`Function "${exercise.functionName}" not found.`);
        setResults(null);
        return;
      }

      const evaluated = exercise.tests.map((t) => {
        try {
          let passed = false;
          let actualDisplay = '';
          if (t.customCheck) {
            const ok = Boolean(t.customCheck(userFn));
            passed = ok === t.expected;
            actualDisplay = String(ok);
          } else {
            const actual = userFn(...JSON.parse(JSON.stringify(t.args)));
            passed = deepEqual(actual, t.expected);
            actualDisplay = JSON.stringify(actual);
          }
          return {
            label: t.label,
            expected: JSON.stringify(t.expected),
            actual: actualDisplay,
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

      setResults(evaluated);
      if (evaluated.every((r) => r.passed)) {
        markExerciseComplete(exercise.id, exercise.title);
      }
    } catch (err) {
      setErrorMsg(err.message || 'Syntax error');
      setResults(null);
    }
  };

  return (
    <AppLayout>
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#F8FAFC]">Practical Coding Exercises</h1>
            <p className="text-sm text-[#94A3B8]">
              Hands-on JavaScript drills with automated test verification and hidden solutions until attempted.
            </p>
          </div>
          <div className="flex gap-1.5">
            {['All', 'Beginner', 'Intermediate', 'Advanced'].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => {
                  setDiffFilter(d);
                  const nextList = d === 'All' ? PRACTICAL_EXERCISES : PRACTICAL_EXERCISES.filter((e) => e.difficulty === d);
                  if (nextList.length && !nextList.some((e) => e.id === selectedId)) {
                    selectExercise(nextList[0]);
                  }
                }}
                className={`px-3 py-1.5 rounded-[8px] text-xs font-medium border cursor-pointer ${
                  diffFilter === d
                    ? 'bg-[#8B5CF6] text-white border-[#8B5CF6]'
                    : 'bg-[#111827] text-[#94A3B8] border-[#273449]'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          {filtered.map((ex) => {
            const done = completedExercises.includes(ex.id);
            const active = ex.id === exercise.id;
            return (
              <button
                key={ex.id}
                type="button"
                onClick={() => selectExercise(ex)}
                className={`inline-flex items-center gap-2 px-3 py-2 rounded-[9px] text-xs font-medium border shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#172033] text-white border-[#8B5CF6]'
                    : 'bg-[#111827] text-[#94A3B8] border-[#273449]'
                }`}
              >
                {done && <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E]" />}
                <span>{ex.title}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <Card className="lg:col-span-4 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <Badge tone={exercise.difficulty === 'Beginner' ? 'success' : exercise.difficulty === 'Intermediate' ? 'blue' : 'purple'}>
                Day {exercise.dayNumber} · {exercise.difficulty}
              </Badge>
              {completedExercises.includes(exercise.id) && <Badge tone="success">Solved</Badge>}
            </div>
            <h2 className="text-lg font-bold text-[#F8FAFC]">{exercise.title}</h2>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">{exercise.problem}</p>
            <p className="text-xs text-[#94A3B8]">Constraints: {exercise.constraints}</p>

            <div className="space-y-2">
              {exercise.examples.map((ex, i) => (
                <div key={i} className="p-2.5 rounded-[8px] bg-[#0B1020] border border-[#273449] font-mono text-xs">
                  <div>Input: {ex.input}</div>
                  <div className="text-[#86EFAC]">Output: {ex.output}</div>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-[#273449] space-y-2">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setShowHints((v) => !v)}
                  className="text-xs text-[#F59E0B] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  {showHints ? 'Hide Hint' : 'Show Hint'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowSolution((v) => !v)}
                  className="text-xs text-[#3B82F6] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  {showSolution ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  {showSolution ? 'Hide Solution' : attempted ? 'View Solution' : 'Reveal Help'}
                </button>
              </div>
              {showHints && (
                <div className="p-2.5 rounded-[8px] bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-xs text-[#FDE68A]">
                  {exercise.hints.join(' ')}
                </div>
              )}
              {showSolution && (
                <div className="p-2.5 rounded-[8px] bg-[#3B82F6]/10 border border-[#3B82F6]/30 space-y-2">
                  <p className="text-xs text-[#CBD5E1]">{exercise.explanation}</p>
                  <pre className="text-[11px] font-mono text-[#93C5FD] overflow-x-auto">
                    {exercise.solutionCode}
                  </pre>
                </div>
              )}
            </div>
          </Card>

          <Card className="lg:col-span-5 flex flex-col overflow-hidden">
            <div className="px-4 py-2.5 bg-[#111827] border-b border-[#273449] flex items-center justify-between">
              <span className="text-xs font-mono text-[#94A3B8]">{exercise.functionName}.js</span>
              <div className="flex gap-2">
                <Button size="xs" variant="ghost" onClick={() => selectExercise(exercise)}>
                  <RotateCcw className="w-3 h-3" /> Reset
                </Button>
                <Button size="xs" variant="primary" onClick={runTests}>
                  <Play className="w-3 h-3 fill-current" /> Run Tests
                </Button>
              </div>
            </div>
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
              }}
            />
          </Card>

          <Card className="lg:col-span-3 p-5 space-y-3">
            <h3 className="text-sm font-semibold text-[#F8FAFC]">Test Results</h3>
            {errorMsg && (
              <div className="p-3 rounded-[8px] bg-[#EF4444]/15 border border-[#EF4444]/30 text-xs text-[#FCA5A5] font-mono">
                {errorMsg}
              </div>
            )}
            {!results ? (
              <p className="text-xs text-[#94A3B8]">
                Click Run Tests to evaluate {exercise.tests.length} automated test case(s).
              </p>
            ) : (
              <div className="space-y-2">
                {results.map((r, i) => (
                  <div
                    key={i}
                    className={`p-3 rounded-[9px] border text-xs space-y-1 ${
                      r.passed ? 'bg-[#22C55E]/10 border-[#22C55E]/30' : 'bg-[#EF4444]/10 border-[#EF4444]/30'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-[#F8FAFC]">{r.label}</span>
                      {r.passed ? (
                        <CheckCircle2 className="w-4 h-4 text-[#22C55E]" />
                      ) : (
                        <XCircle className="w-4 h-4 text-[#EF4444]" />
                      )}
                    </div>
                    <div className="font-mono text-[11px] text-[#CBD5E1]">
                      <div>Expected: {r.expected}</div>
                      <div>Actual: {r.actual}</div>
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
