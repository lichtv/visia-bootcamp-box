import React from 'react';
import {
  LayoutDashboard,
  BookOpen,
  Video,
  Settings,
  Database,
  ExternalLink,
  GraduationCap,
  Sparkles,
  Mail,
  Users
} from 'lucide-react';
import { CourseInfo } from '../data/mockVisiaBootcampData';

export type ViewMode = 'SYLLABUS' | 'COORDINATOR_DASHBOARD' | 'LIVE_RUNNER' | 'ROSTER';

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
  return (
    <header className="sticky top-0 z-40 bg-[#0b0f19]/80 backdrop-blur-md border-b border-white/10 px-4 lg:px-8 py-3 transition-all">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Brand & Title */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-400 p-[2px] flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <div className="w-full h-full bg-[#0b0f19] rounded-[10px] flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-indigo-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold text-white tracking-tight font-heading">
                {courseInfo.title}
              </h1>
              <span className="badge badge-indigo">{courseInfo.cohort}</span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              VISIA Bootcamp Box • Vercel Frontend + Google Ecosystem Backend
            </p>
          </div>
        </div>

        {/* View Switcher Tabs */}
        <nav className="flex items-center gap-1 bg-[#131b2e] p-1.5 rounded-xl border border-white/5 shadow-inner overflow-x-auto max-w-full">
          <button
            onClick={() => onViewChange('SYLLABUS')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs md:text-sm font-medium transition-all ${
              currentView === 'SYLLABUS'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30 font-semibold'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Lộ trình Học</span>
          </button>

          <button
            onClick={() => onViewChange('COORDINATOR_DASHBOARD')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs md:text-sm font-medium transition-all ${
              currentView === 'COORDINATOR_DASHBOARD'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30 font-semibold'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Điều phối Chuyên gia</span>
          </button>

          <button
            onClick={() => onViewChange('LIVE_RUNNER')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs md:text-sm font-medium transition-all ${
              currentView === 'LIVE_RUNNER'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30 font-semibold'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Video className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span>Live Session & Meet</span>
          </button>
        </nav>

        {/* Action Controls & Google Backend Status */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={onOpenSetupModal}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
              isConnected
                ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/20'
                : 'bg-amber-500/10 text-amber-300 border-amber-500/30 hover:bg-amber-500/20'
            }`}
          >
            <Database className="w-3.5 h-3.5" />
            <span>{isConnected ? 'Google Sheet LIVE' : 'Chế độ Demo Standalone'}</span>
            <Settings className="w-3.5 h-3.5 opacity-70" />
          </button>

          <a
            href={courseInfo.defaultMeetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-meet hidden lg:inline-flex text-xs py-1.5"
            title="Mở nhanh Google Meet"
          >
            <Video className="w-3.5 h-3.5" />
            <span>Google Meet</span>
          </a>
        </div>

      </div>
    </header>
  );
};
