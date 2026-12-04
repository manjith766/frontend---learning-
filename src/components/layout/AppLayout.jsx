import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Map,
  CalendarDays,
  BookOpen,
  Code2,
  Dumbbell,
  Trophy,
  ClipboardCheck,
  FolderKanban,
  Briefcase,
  Bookmark,
  BarChart3,
  Settings,
  Flame,
  Search,
  Menu,
  X,
  Sun,
  Moon,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

const SIDEBAR_GROUPS = [
  {
    label: 'Learn',
    items: [
      { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { to: '/roadmap', label: '30-Day Roadmap', icon: Map },
      { to: '/curriculum', label: 'Week Curriculum', icon: CalendarDays },
      { to: '/day/1', label: 'Daily Lesson', icon: BookOpen, matchPrefix: '/day' },
    ],
  },
  {
    label: 'Practice',
    items: [
      { to: '/playground', label: 'Playground IDE', icon: Code2 },
      { to: '/exercises', label: 'Exercises', icon: Dumbbell },
      { to: '/challenges', label: 'Challenges', icon: Trophy },
      { to: '/quizzes', label: 'Quizzes', icon: ClipboardCheck },
    ],
  },
  {
    label: 'Build & Master',
    items: [
      { to: '/projects', label: 'Projects (10)', icon: FolderKanban },
      { to: '/interview', label: 'Interview Prep', icon: Briefcase },
      { to: '/notes', label: 'Notes & Bookmarks', icon: Bookmark },
      { to: '/analytics', label: 'Analytics', icon: BarChart3 },
      { to: '/settings', label: 'Settings', icon: Settings },
    ],
  },
];

const MODES = ['Beginner', 'Intermediate', 'Advanced'];

export default function AppLayout({ children, fullBleed = false }) {
  const { learningMode, setLearningMode, streakDays, currentDay, theme, toggleTheme } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    navigate(`/roadmap?q=${encodeURIComponent(q)}`);
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-[#0B1020] text-[#F8FAFC] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-[256px] shrink-0 bg-[#111827] border-r border-[#273449] sticky top-0 h-screen">
        <div className="h-16 px-5 flex items-center border-b border-[#273449]">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-[9px] bg-gradient-to-br from-[#8B5CF6] to-[#3B82F6] flex items-center justify-center text-white">
              <Code2 className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-sm text-[#F8FAFC] block">CodeMaster</span>
              <span className="text-[11px] text-[#94A3B8] block -mt-0.5">30-Day JS & React</span>
            </div>
          </Link>
        </div>

        <nav className="flex-1 p-3 space-y-4 overflow-y-auto" aria-label="Workspace navigation">
          {SIDEBAR_GROUPS.map((group) => (
            <div key={group.label} className="space-y-1">
              <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                {group.label}
              </p>
              {group.items.map((item) => {
                const Icon = item.icon;
                const targetTo = item.to === '/day/1' ? `/day/${currentDay || 1}` : item.to;
                return (
                  <NavLink
                    key={item.to}
                    to={targetTo}
                    className={({ isActive }) =>
                      `flex items-center gap-2.5 px-3 py-2 rounded-[9px] text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#8B5CF6]/15 text-[#F8FAFC] border border-[#8B5CF6]/40'
                          : 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#172033] border border-transparent'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#8B5CF6]' : ''}`} />
                        <span className="truncate">{item.label}</span>
                      </>
                    )}
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="p-3 border-t border-[#273449]">
          <div className="p-3 rounded-[12px] bg-[#172033] border border-[#273449]">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-medium text-[#94A3B8]">Local Streak</span>
              <Flame className="w-4 h-4 text-[#F59E0B]" />
            </div>
            <p className="text-lg font-bold text-[#F8FAFC]">{streakDays} Day{streakDays === 1 ? '' : 's'}</p>
            <p className="text-[11px] text-[#94A3B8]">Saved in this browser</p>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-black/70"
          onClick={() => setSidebarOpen(false)}
        >
          <aside
            className="w-64 h-full bg-[#111827] border-r border-[#273449] p-4 flex flex-col overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#273449]">
              <Link to="/" className="flex items-center gap-2" onClick={() => setSidebarOpen(false)}>
                <div className="w-8 h-8 rounded-[8px] bg-[#8B5CF6] flex items-center justify-center text-white">
                  <Code2 className="w-4 h-4" />
                </div>
                <span className="font-bold text-sm text-[#F8FAFC]">CodeMaster</span>
              </Link>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="p-1.5 text-[#94A3B8] hover:text-white cursor-pointer"
                aria-label="Close navigation"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="mt-4 space-y-4 flex-1">
              {SIDEBAR_GROUPS.map((group) => (
                <div key={group.label} className="space-y-1">
                  <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    {group.label}
                  </p>
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const targetTo = item.to === '/day/1' ? `/day/${currentDay || 1}` : item.to;
                    return (
                      <NavLink
                        key={item.to}
                        to={targetTo}
                        onClick={() => setSidebarOpen(false)}
                        className={({ isActive }) =>
                          `flex items-center gap-3 px-3 py-2 rounded-[9px] text-sm font-medium ${
                            isActive ? 'bg-[#8B5CF6]/20 text-white' : 'text-[#94A3B8] hover:text-white'
                          }`
                        }
                      >
                        <Icon className="w-4 h-4" />
                        {item.label}
                      </NavLink>
                    );
                  })}
                </div>
              ))}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-16 bg-[#0B1020]/95 backdrop-blur-sm border-b border-[#273449] px-4 sm:px-6 flex items-center justify-between gap-3 sticky top-0 z-30">
          <div className="flex items-center gap-3 flex-1 max-w-md">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-[8px] bg-[#111827] border border-[#273449] text-[#94A3B8] hover:text-white cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="w-4 h-4" />
            </button>
            <form onSubmit={handleSearch} className="relative flex-1 hidden sm:block">
              <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search any topic across Days 1–40..."
                className="w-full pl-9 pr-3 py-1.5 text-sm bg-[#111827] border border-[#273449] rounded-[8px] text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#8B5CF6] focus:outline-none"
              />
            </form>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Three Learning Modes Switcher */}
            <div
              className="flex items-center bg-[#111827] border border-[#273449] rounded-[9px] p-0.5 text-xs"
              role="group"
              aria-label="Learning mode"
            >
              {MODES.map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setLearningMode(mode)}
                  className={`px-2.5 py-1 rounded-[7px] transition-colors cursor-pointer ${
                    learningMode === mode
                      ? 'bg-[#8B5CF6] text-white font-medium'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="p-2 rounded-[8px] bg-[#111827] border border-[#273449] text-[#94A3B8] hover:text-[#F8FAFC] cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-[#F59E0B]" /> : <Moon className="w-4 h-4 text-[#8B5CF6]" />}
            </button>

            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#172033] border border-[#273449] text-xs font-medium text-[#F59E0B]">
              <Flame className="w-3.5 h-3.5" />
              <span>{streakDays}d</span>
            </div>
          </div>
        </header>

        <main
          className={`flex-1 pb-20 lg:pb-8 ${
            fullBleed ? '' : 'px-4 sm:px-6 py-6 max-w-[1440px] w-full mx-auto'
          }`}
        >
          {children}
        </main>

        {/* Mobile Bottom Navigation */}
        <nav
          className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#111827]/95 backdrop-blur-md border-t border-[#273449] grid grid-cols-5 h-16"
          aria-label="Mobile navigation"
        >
          {[
            { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
            { to: '/roadmap', label: 'Roadmap', icon: Map },
            { to: `/day/${currentDay || 1}`, label: 'Lesson', icon: BookOpen },
            { to: '/playground', label: 'IDE', icon: Code2 },
            { to: '/projects', label: 'Projects', icon: FolderKanban },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center gap-1 text-[11px] font-medium ${
                    isActive ? 'text-[#8B5CF6]' : 'text-[#94A3B8]'
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
