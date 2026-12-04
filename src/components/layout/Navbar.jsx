import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Code2, Menu, X, Play, Settings, Sun, Moon } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Button from '../common/Button';

const NAV_LINKS = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/roadmap', label: '30-Day Roadmap' },
  { to: '/playground', label: 'Playground' },
  { to: '/projects', label: 'Projects' },
  { to: '/interview', label: 'Interview Prep' },
];

const MODES = ['Beginner', 'Intermediate', 'Advanced'];

export default function Navbar() {
  const { learningMode, setLearningMode, currentDay, theme, toggleTheme } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 h-16 bg-[#0B1020]/90 backdrop-blur-md border-b border-[#273449]">
      <div className="max-w-[1440px] mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-9 h-9 rounded-[10px] bg-gradient-to-br from-[#8B5CF6] to-[#3B82F6] flex items-center justify-center text-white shadow-md shadow-[#8B5CF6]/20">
            <Code2 className="w-5 h-5" />
          </div>
          <div className="leading-tight">
            <span className="font-bold text-[#F8FAFC] text-base tracking-tight block">
              CodeMaster
            </span>
            <span className="text-[11px] font-medium text-[#94A3B8] block -mt-0.5">
              Academy
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `px-3 py-2 text-sm font-medium rounded-[8px] transition-colors ${
                  isActive
                    ? 'bg-[#172033] text-[#F8FAFC] border border-[#273449]'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#111827]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <div className="flex items-center bg-[#111827] border border-[#273449] rounded-[9px] p-0.5 text-xs">
            {MODES.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setLearningMode(m)}
                className={`px-2.5 py-1 rounded-[7px] transition-colors cursor-pointer ${
                  learningMode === m
                    ? 'bg-[#8B5CF6] text-white font-medium'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                {m}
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

          <Button size="sm" variant="primary" onClick={() => navigate(`/day/${currentDay || 1}`)}>
            <Play className="w-3.5 h-3.5 fill-current" />
            Start Learning
          </Button>
        </div>

        <button
          type="button"
          className="md:hidden p-2 rounded-[8px] text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#172033] cursor-pointer"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#111827] border-b border-[#273449] px-4 py-3 space-y-2">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-[8px] text-sm font-medium ${
                  isActive ? 'bg-[#172033] text-[#F8FAFC]' : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="pt-2 border-t border-[#273449] flex flex-wrap gap-1.5">
            {MODES.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setLearningMode(m)}
                className={`flex-1 py-1.5 rounded-[8px] text-xs font-medium border cursor-pointer ${
                  learningMode === m
                    ? 'bg-[#8B5CF6] text-white border-[#8B5CF6]'
                    : 'bg-[#0B1020] text-[#94A3B8] border-[#273449]'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
          <Button
            size="sm"
            variant="primary"
            className="w-full"
            onClick={() => {
              setMobileOpen(false);
              navigate('/day/1');
            }}
          >
            Start Day 1
          </Button>
          <Link
            to="/settings"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 px-3 py-2 text-xs text-[#94A3B8]"
          >
            <Settings className="w-3.5 h-3.5" /> Learning Settings
          </Link>
        </div>
      )}
    </header>
  );
}
