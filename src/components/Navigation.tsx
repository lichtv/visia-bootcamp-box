import React from 'react';
import {
  LayoutDashboard,
  BookOpen,
  Video,
  Settings,
  Database,
  Sparkles,
  Home,
  ShieldCheck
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
        <div className="brand-section" onClick={() => onViewChange('LANDING')}>
          <div className="brand-logo-badge">
            <Sparkles size={22} className="animate-pulse-glow" style={{ color: '#818cf8' }} />
          </div>
          <div>
            <div className="brand-title">
              VISIA <span className="text-gradient">Bootcamp Box</span>
            </div>
            <div className="brand-subtitle font-mono" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <span style={{ color: '#6366f1' }}>Vercel</span>
              <span style={{ opacity: 0.4 }}>•</span>
              <span style={{ color: '#06b6d4' }}>Google Ecosystem</span>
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
            style={{ cursor: 'pointer', padding: '0.55rem 0.95rem', transition: 'all 0.25s ease' }}
            title="Cấu hình Google Sheet API Backend"
          >
            {isConnected ? (
              <span className="live-dot"></span>
            ) : (
              <Database size={14} />
            )}
            <span>{isConnected ? 'Google Sheet LIVE' : 'Chế độ Demo'}</span>
            <Settings size={13} style={{ opacity: 0.75, marginLeft: '0.1rem' }} />
          </button>

          <a
            href={courseInfo.defaultMeetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-meet"
            style={{ fontSize: '0.825rem', padding: '0.55rem 1.1rem' }}
          >
            <Video size={16} />
            <span>Google Meet</span>
          </a>
        </div>

      </div>
    </header>
  );
};
