import React from 'react';
import {
  LayoutDashboard,
  BookOpen,
  Video,
  Settings,
  Database,
  GraduationCap,
  Sparkles,
  Home
} from 'lucide-react';
import { CourseInfo } from '../data/mockVisiaBootcampData';

export type ViewMode = 'LANDING' | 'COORDINATOR_DASHBOARD' | 'LIVE_RUNNER' | 'SYLLABUS';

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
    <header className="site-header">
      <div className="header-container">
        
        {/* Brand Section */}
        <div className="brand-section">
          <div className="brand-logo-badge">
            <GraduationCap size={24} />
          </div>
          <div>
            <div className="brand-title">
              VISIA <span className="text-gradient">Bootcamp Box</span>
            </div>
            <div className="brand-subtitle font-mono">
              Vercel Frontend • Google Ecosystem Backend
            </div>
          </div>
        </div>

        {/* Nav Tabs Group */}
        <nav className="nav-tabs-group">
          <button
            onClick={() => onViewChange('LANDING')}
            className={`nav-tab-btn ${currentView === 'LANDING' ? 'active' : ''}`}
          >
            <Home size={16} />
            <span>Trang chủ</span>
          </button>

          <button
            onClick={() => onViewChange('COORDINATOR_DASHBOARD')}
            className={`nav-tab-btn ${currentView === 'COORDINATOR_DASHBOARD' ? 'active' : ''}`}
          >
            <LayoutDashboard size={16} />
            <span>Điều phối Chuyên gia</span>
          </button>

          <button
            onClick={() => onViewChange('LIVE_RUNNER')}
            className={`nav-tab-btn ${currentView === 'LIVE_RUNNER' ? 'active' : ''}`}
          >
            <Video size={16} style={{ color: '#10b981' }} />
            <span>Live Session & Meet</span>
          </button>

          <button
            onClick={() => onViewChange('SYLLABUS')}
            className={`nav-tab-btn ${currentView === 'SYLLABUS' ? 'active' : ''}`}
          >
            <BookOpen size={16} />
            <span>Lộ trình Học</span>
          </button>
        </nav>

        {/* Action Controls */}
        <div className="header-actions">
          <button
            onClick={onOpenSetupModal}
            className={`badge ${isConnected ? 'badge-emerald' : 'badge-amber'}`}
            style={{ cursor: 'pointer', padding: '0.5rem 0.85rem' }}
          >
            <Database size={14} />
            <span>{isConnected ? 'Google Sheet LIVE' : 'Chế độ Demo'}</span>
            <Settings size={14} style={{ opacity: 0.7 }} />
          </button>

          <a
            href={courseInfo.defaultMeetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-meet"
            style={{ fontSize: '0.8rem', padding: '0.5rem 1rem' }}
          >
            <Video size={16} />
            <span>Google Meet</span>
          </a>
        </div>

      </div>
    </header>
  );
};
