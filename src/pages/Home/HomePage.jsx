import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Play,
  ArrowRight,
  Code2,
  Layers,
  Trophy,
  Sparkles,
  CheckCircle2,
  Terminal,
  Briefcase,
  BookOpen,
} from 'lucide-react';
import PublicLayout from '../../components/layout/PublicLayout';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import SandboxedPreview from '../../components/editor/SandboxedPreview';
import { WEEKS_META, ALL_TOPICS } from '../../data/curriculum';
import { REAL_WORLD_PROJECTS } from '../../data/projects/projectsData';
import { useApp } from '../../context/AppContext';

const HERO_STARTER = {
  html: `<div id="app">\n  <h2>Day 1: JavaScript Live</h2>\n  <p id="msg">Click Run JS to execute in browser!</p>\n</div>`,
  css: `body { font-family: Inter, sans-serif; padding: 18px; background: #0b1020; color: #f8fafc; }\nh2 { color: #8b5cf6; margin: 0 0 8px; }`,
  js: `const roadmap = ["JS Core", "DOM & Async", "React", "Real-Time"];\nconst el = document.getElementById("msg");\nel.textContent = "Tracks: " + roadmap.join(" → ");\nconsole.log("Ready to learn", roadmap.length, "weeks!");`,
};

export default function HomePage() {
  const navigate = useNavigate();
  const { loadIntoPlayground, learningMode, setLearningMode } = useApp();
  const [heroTab, setHeroTab] = useState('js');
  const [heroCode, setHeroCode] = useState(HERO_STARTER);
  const [runKey, setRunKey] = useState(1);

  return (
    <PublicLayout>
      {/* Hero */}
      <section className="border-b border-[#273449]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="purple">
                <Sparkles className="w-3.5 h-3.5" />
                100% Frontend-Only · No Account Needed
              </Badge>
              <Badge tone="blue">{ALL_TOPICS.length} Structured Topics</Badge>
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#F8FAFC] leading-[1.12]">
              From First Line of Code to{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6]">
                Real-World Developer.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#94A3B8] max-w-xl leading-relaxed">
              Master JavaScript and React across a complete 30-day roadmap (plus Days 31–40 advanced
              track) with Beginner, Intermediate, and Advanced modes, a live Monaco Playground,
              automated exercises, 10 projects, and interview prep.
            </p>

            {/* Quick Mode Selector */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-[#94A3B8]">Choose explanation depth:</span>
              {['Beginner', 'Intermediate', 'Advanced'].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setLearningMode(m)}
                  className={`px-3 py-1 rounded-full border cursor-pointer transition-colors ${
                    learningMode === m
                      ? 'bg-[#8B5CF6] text-white border-[#8B5CF6]'
                      : 'bg-[#111827] text-[#94A3B8] border-[#273449] hover:text-white'
                  }`}
                >
                  {m} Mode
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button size="lg" variant="primary" onClick={() => navigate('/day/1')}>
                Start Learning (Day 1)
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button size="lg" variant="secondary" onClick={() => navigate('/roadmap')}>
                Explore 30-Day Roadmap
              </Button>
              <Button
                size="lg"
                variant="ghost"
                onClick={() => {
                  loadIntoPlayground({ title: 'Welcome Sandbox', mode: 'js', ...heroCode });
                  navigate('/playground');
                }}
              >
                <Terminal className="w-4 h-4 text-[#3B82F6]" />
                Playground
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2 text-xs text-[#94A3B8]">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#22C55E]" />
                Zero Sign-Up Required
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#22C55E]" />
                10 Real-World Projects
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#22C55E]" />
                Local Browser Progress
              </span>
            </div>
          </div>

          {/* Interactive Hero IDE */}
          <div className="lg:col-span-6">
            <div className="bg-[#111827] border border-[#273449] rounded-[16px] overflow-hidden shadow-2xl">
              <div className="px-4 py-2.5 bg-[#172033] border-b border-[#273449] flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  {['js', 'html', 'css'].map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setHeroTab(tab)}
                      className={`px-3 py-1 rounded-[7px] text-xs font-mono uppercase cursor-pointer ${
                        heroTab === tab
                          ? 'bg-[#0B1020] text-[#F8FAFC] border border-[#273449]'
                          : 'text-[#94A3B8] hover:text-white'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <Button size="xs" variant="primary" onClick={() => setRunKey((k) => k + 1)}>
                    <Play className="w-3 h-3 fill-current" />
                    Run
                  </Button>
                  <Button
                    size="xs"
                    variant="ghost"
                    onClick={() => {
                      loadIntoPlayground({ title: 'Hero Sandbox', mode: 'js', ...heroCode });
                      navigate('/playground');
                    }}
                  >
                    Full IDE →
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 h-[300px]">
                <textarea
                  value={heroCode[heroTab]}
                  onChange={(e) => setHeroCode((p) => ({ ...p, [heroTab]: e.target.value }))}
                  spellCheck={false}
                  aria-label="Hero live editor"
                  className="w-full h-full p-4 bg-[#0B1020] text-[#E2E8F0] font-mono text-xs leading-relaxed resize-none border-b sm:border-b-0 sm:border-r border-[#273449] focus:outline-none"
                />
                <div className="h-full p-2 bg-[#0B1020]">
                  <SandboxedPreview
                    html={heroCode.html}
                    css={heroCode.css}
                    js={heroCode.js}
                    runKey={runKey}
                    runId="hero-live"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Week + Bonus Curriculum Overview */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <Badge tone="blue" className="mb-2">Structured Learning Journey</Badge>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
              Complete 30-Day JavaScript & React Roadmap
            </h2>
          </div>
          <Link to="/curriculum" className="text-sm font-medium text-[#8B5CF6] hover:underline inline-flex items-center gap-1">
            View Week-Wise Curriculum <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {WEEKS_META.map((w) => (
            <Card
              key={w.week}
              hover
              className="p-6 flex flex-col justify-between space-y-4 cursor-pointer"
              onClick={() => navigate(`/day/${w.days[0]}`)}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <Badge tone={w.color}>{w.week === 5 ? 'Bonus Days 31–40' : `Week ${w.week}`}</Badge>
                  <span className="text-xs text-[#94A3B8]">
                    Days {w.days[0]}–{w.days[w.days.length - 1]}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-[#F8FAFC] mb-2">{w.title}</h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed">{w.subtitle}</p>
              </div>
              <div className="pt-3 border-t border-[#273449] flex items-center justify-between text-xs">
                <span className="text-[#CBD5E1] truncate pr-2">Capstone: {w.capstoneProject}</span>
                <span className="text-[#8B5CF6] font-semibold shrink-0">Open →</span>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Learning Loop & Projects */}
      <section className="bg-[#111827]/70 border-y border-[#273449] py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 space-y-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: BookOpen, title: '3 Learning Modes', desc: 'Switch smoothly between Beginner, Intermediate, and Advanced depth without losing progress.' },
              { icon: Code2, title: 'JS + React Playground', desc: 'Monaco Editor with isolated HTML/CSS/JS and JSX/React browser execution plus console.' },
              { icon: Trophy, title: 'Exercises & Quizzes', desc: 'Automated test runners, dry runs, code-output drills, and debugging challenges.' },
              { icon: Briefcase, title: 'Interview & Projects', desc: '10 guided real-world project workspaces plus categorized interview prep questions.' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} className="p-5 space-y-3">
                  <div className="w-10 h-10 rounded-[10px] bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 flex items-center justify-center text-[#8B5CF6]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-semibold text-[#F8FAFC]">{item.title}</h3>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">{item.desc}</p>
                </Card>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-[#F8FAFC]">10 Guided Project Workspaces</h2>
              <p className="text-sm text-[#94A3B8]">
                From Unit Converter and Expense Tracker to Weather Explorer, Chat Simulation, and Collaborative Kanban Board.
              </p>
            </div>
            <Button variant="secondary" onClick={() => navigate('/projects')}>
              <Layers className="w-4 h-4 text-[#8B5CF6]" />
              Browse All {REAL_WORLD_PROJECTS.length} Projects
            </Button>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
