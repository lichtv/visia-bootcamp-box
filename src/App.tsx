import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Navigation, ViewMode } from './components/Navigation';
import { LandingHero } from './components/LandingHero';
import { CoordinatorDashboard } from './components/CoordinatorDashboard';
import { LiveSessionRunner } from './components/LiveSessionRunner';
import { CourseSyllabus } from './components/CourseSyllabus';
import { GoogleEcosystemModal } from './components/GoogleEcosystemModal';
import { GoogleSheetService } from './services/googleSheetService';
import {
  CourseInfo,
  Module,
  Student,
  Submission,
  LiveSession,
  MOCK_COURSE_INFO,
  MOCK_MODULES,
  MOCK_STUDENTS,
  MOCK_SUBMISSIONS,
  MOCK_LIVE_SESSIONS
} from './data/mockVisiaBootcampData';

export const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewMode>('LANDING');
  const [isConnected, setIsConnected] = useState<boolean>(GoogleSheetService.isConnected());
  const [isSetupModalOpen, setIsSetupModalOpen] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // State data
  const [courseInfo, setCourseInfo] = useState<CourseInfo>(MOCK_COURSE_INFO);
  const [modules, setModules] = useState<Module[]>(MOCK_MODULES);
  const [students, setStudents] = useState<Student[]>(MOCK_STUDENTS);
  const [submissions, setSubmissions] = useState<Submission[]>(MOCK_SUBMISSIONS);
  const [liveSessions, setLiveSessions] = useState<LiveSession[]>(MOCK_LIVE_SESSIONS);

  const loadAllData = async () => {
    setIsLoading(true);
    const res = await GoogleSheetService.fetchAllData();
    setCourseInfo(res.courseInfo);
    setModules(res.modules);
    setStudents(res.students);
    setSubmissions(res.submissions);
    setLiveSessions(res.liveSessions);
    setIsConnected(res.isLive);
    setIsLoading(false);
  };

  useEffect(() => {
    loadAllData();
  }, []);

  const handleTriggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#04060f] text-slate-100 selection:bg-indigo-500 selection:text-white">
      {/* Top Header Navigation */}
      <Navigation
        currentView={currentView}
        onViewChange={setCurrentView}
        courseInfo={courseInfo}
        isConnected={isConnected}
        onOpenSetupModal={() => setIsSetupModalOpen(true)}
      />

      {/* Main Content Area */}
      <main style={{ flex: 1, maxWidth: '1280px', width: '100%', margin: '0 auto', padding: '2.5rem 1.5rem' }}>
        {isLoading ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '6rem 0', gap: '1rem' }}>
            <div style={{ width: '48px', height: '48px', border: '4px solid #6366f1', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
            <p style={{ fontSize: '0.9rem', color: '#94a3b8' }}>Đang nạp dữ liệu VISIA Bootcamp System...</p>
          </div>
        ) : (
          <>
            {currentView === 'LANDING' && (
              <LandingHero
                courseInfo={courseInfo}
                modules={modules}
                students={students}
                submissions={submissions}
                onNavigate={(v) => setCurrentView(v)}
              />
            )}

            {currentView === 'COORDINATOR_DASHBOARD' && (
              <CoordinatorDashboard
                courseInfo={courseInfo}
                students={students}
                submissions={submissions}
                liveSessions={liveSessions}
                onRefreshData={loadAllData}
              />
            )}

            {currentView === 'LIVE_RUNNER' && (
              <LiveSessionRunner
                sessions={liveSessions}
                defaultMeetUrl={courseInfo.defaultMeetUrl}
              />
            )}

            {currentView === 'SYLLABUS' && (
              <CourseSyllabus
                courseInfo={courseInfo}
                modules={modules}
              />
            )}
          </>
        )}
      </main>

      {/* Setup Wizard Modal */}
      <GoogleEcosystemModal
        isOpen={isSetupModalOpen}
        onClose={() => setIsSetupModalOpen(false)}
        onConnected={() => {
          setIsSetupModalOpen(false);
          loadAllData();
          handleTriggerConfetti();
        }}
      />

      {/* Footer */}
      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.08)', padding: '2rem 0', background: '#02040a', fontSize: '0.825rem', color: '#64748b' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <p style={{ color: '#94a3b8', fontWeight: 600 }}>© 2026 VISIA Bootcamp Box • Phân bản Tùy biến cho Chuyên gia Điều phối</p>
            <p style={{ fontSize: '0.75rem', color: '#475569', marginTop: '0.2rem' }}>Tích hợp tự động Google Sheets, Gmail API, Meet, Classroom & Drive</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <span className="badge badge-indigo">Vercel Ready</span>
            <span style={{ opacity: 0.3 }}>•</span>
            <span className="badge badge-emerald">Google Ecosystem Backend</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
