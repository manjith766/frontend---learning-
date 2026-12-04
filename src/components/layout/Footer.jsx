import React from 'react';
import { Link } from 'react-router-dom';
import { Code2 } from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-[#0B1020] border-t border-[#273449] py-12 px-4 sm:px-6">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-[9px] bg-gradient-to-br from-[#8B5CF6] to-[#3B82F6] flex items-center justify-center text-white">
              <Code2 className="w-4 h-4" />
            </div>
            <span className="font-bold text-[#F8FAFC] text-base">CodeMaster Academy</span>
          </div>
          <p className="text-sm text-[#94A3B8] leading-relaxed">
            From First Line of Code to Real-World Developer. 100% browser-based JavaScript and
            React education with zero accounts or paywalls.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[#F8FAFC] mb-3">
            Curriculum
          </h4>
          <ul className="space-y-2 text-sm text-[#94A3B8]">
            <li><Link to="/roadmap" className="hover:text-[#F8FAFC]">30-Day Roadmap</Link></li>
            <li><Link to="/curriculum" className="hover:text-[#F8FAFC]">Week-Wise Curriculum</Link></li>
            <li><Link to="/day/1" className="hover:text-[#F8FAFC]">Day 1: JS Fundamentals</Link></li>
            <li><Link to="/day/15" className="hover:text-[#F8FAFC]">Day 15: React Intro</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[#F8FAFC] mb-3">
            Practice & Build
          </h4>
          <ul className="space-y-2 text-sm text-[#94A3B8]">
            <li><Link to="/playground" className="hover:text-[#F8FAFC]">Coding Playground</Link></li>
            <li><Link to="/exercises" className="hover:text-[#F8FAFC]">Practical Exercises</Link></li>
            <li><Link to="/challenges" className="hover:text-[#F8FAFC]">Coding Challenges</Link></li>
            <li><Link to="/projects" className="hover:text-[#F8FAFC]">Real-World Projects</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[#F8FAFC] mb-3">
            Tools & Mastery
          </h4>
          <ul className="space-y-2 text-sm text-[#94A3B8]">
            <li><Link to="/quizzes" className="hover:text-[#F8FAFC]">Quiz & Assessment</Link></li>
            <li><Link to="/interview" className="hover:text-[#F8FAFC]">Interview Preparation</Link></li>
            <li><Link to="/analytics" className="hover:text-[#F8FAFC]">Progress Analytics</Link></li>
            <li><Link to="/notes" className="hover:text-[#F8FAFC]">Notes & Bookmarks</Link></li>
          </ul>
        </div>
      </div>
      <div className="max-w-[1440px] mx-auto mt-10 pt-6 border-t border-[#273449] flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-[#94A3B8]">
        <span>© {CURRENT_YEAR} CodeMaster Academy. Frontend-Only Educational Platform.</span>
        <span>Progress stored locally in your browser · No account required</span>
      </div>
    </footer>
  );
}
