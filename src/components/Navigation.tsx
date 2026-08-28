import React, { useState } from 'react';
import {
  LayoutDashboard,
  BookOpen,
  Video,
  Settings,
  Database,
  GraduationCap,
  Sparkles,
  Menu,
  X,
  ExternalLink
} from 'lucide-react';
import { CourseInfo } from '../data/mockVisiaBootcampData';

export type ViewMode = 'SYLLABUS' | 'COORDINATOR_DASHBOARD' | 'LIVE_RUNNER';

interface NavigationProps {
  currentView: ViewMode;
  onViewChange: (view: ViewMode) => void;
  courseInfo: CourseInfo;
  isConnected: boolean;
  onOpenSetupModal: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  currentView,
  onViewChange,
  courseInfo,
  isConnected,
  onOpenSetupModal
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = (view: ViewMode) => {
    onViewChange(view);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#070913]/90 backdrop-blur-xl border-b border-white/10 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
        
        {/* Brand & Logo */}
        <div className="flex items-center gap-3">
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 rounded-2xl blur opacity-60 group-hover:opacity-100 transition duration-300"></div>
            <div className="relative w-11 h-11 bg-[#0e1326] rounded-2xl flex items-center justify-center border border-white/10">
              <GraduationCap className="w-6 h-6 text-indigo-400" />
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg md:text-xl font-bold text-white font-heading tracking-tight">
                VISIA <span className="text-gradient">Bootcamp Box</span>
              </h1>
              <span className="badge badge-indigo hidden sm:inline-flex">{courseInfo.cohort}</span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium hidden md:block">
              Vercel Frontend + Google Ecosystem Backend (Sheets • Gmail • Meet • Classroom)
            </p>
          </div>
        </div>

        {/* Desktop View Switcher Tabs */}
        <nav className="hidden lg:flex items-center gap-1.5 bg-[#0e1326]/80 p-1.5 rounded-2xl border border-white/10 shadow-inner">
          <button
            onClick={() => handleNavClick('COORDINATOR_DASHBOARD')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition-all duration-200 ${
              currentView === 'COORDINATOR_DASHBOARD'
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-600/30'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Điều phối Chuyên gia</span>
          </button>

          <button
            onClick={() => handleNavClick('LIVE_RUNNER')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition-all duration-200 ${
              currentView === 'LIVE_RUNNER'
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-600/30'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Video className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span>Live Session & Meet</span>
          </button>

          <button
            onClick={() => handleNavClick('SYLLABUS')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition-all duration-200 ${
              currentView === 'SYLLABUS'
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-600/30'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Lộ trình Học</span>
          </button>
        </nav>

        {/* Right Controls & Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={onOpenSetupModal}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
              isConnected
                ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/20'
                : 'bg-amber-500/10 text-amber-300 border-amber-500/30 hover:bg-amber-500/20'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${isConnected ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`}></span>
            <span className="hidden sm:inline">{isConnected ? 'Google LIVE' : 'Chế độ Demo'}</span>
            <Settings className="w-3.5 h-3.5 opacity-70" />
          </button>

          <a
            href={courseInfo.defaultMeetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-meet text-xs py-2 px-3.5 hidden sm:inline-flex"
            title="Mở Google Meet trực tiếp"
          >
            <Video className="w-4 h-4" />
            <span>Google Meet</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white lg:hidden"
            aria-label="Toggle Navigation Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#0e1326] border-b border-white/10 px-4 py-4 space-y-2 animate-fade-in">
          <button
            onClick={() => handleNavClick('COORDINATOR_DASHBOARD')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-left ${
              currentView === 'COORDINATOR_DASHBOARD'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-300 hover:bg-white/5'
            }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            <span>Điều phối Chuyên gia (Control Tower)</span>
          </button>

          <button
            onClick={() => handleNavClick('LIVE_RUNNER')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-left ${
              currentView === 'LIVE_RUNNER'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-300 hover:bg-white/5'
            }`}
          >
            <Video className="w-5 h-5 text-emerald-400" />
            <span>Live Session & Google Meet</span>
          </button>

          <button
            onClick={() => handleNavClick('SYLLABUS')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-left ${
              currentView === 'SYLLABUS'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-300 hover:bg-white/5'
            }`}
          >
            <BookOpen className="w-5 h-5" />
            <span>Lộ trình Học & Bài tập</span>
          </button>
        </div>
      )}
    </header>
  );
};
