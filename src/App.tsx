import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Navigation, ViewMode } from './components/Navigation';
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
  const [currentView, setCurrentView] = useState<ViewMode>('COORDINATOR_DASHBOARD');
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
    <div className="min-h-screen flex flex-col bg-[#0b0f19] text-slate-100 selection:bg-indigo-500 selection:text-white">
      {/* Top Header Navigation */}
      <Navigation
        currentView={currentView}
        onViewChange={setCurrentView}
        courseInfo={courseInfo}
        isConnected={isConnected}
        onOpenSetupModal={() => setIsSetupModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 lg:px-8 py-6 md:py-8">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-24 space-y-4">
            <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-sm text-slate-400">Đang tải dữ liệu VISIA Bootcamp System...</p>
          </div>
        ) : (
          <>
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
      <footer className="border-t border-white/5 py-6 bg-[#0b0f19]/90 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 VISIA Bootcamp Box • Phân bản tùy biến từ course-in-a-box dành cho Chuyên gia Điều phối</p>
          <div className="flex items-center gap-4">
            <span className="text-slate-400">Vercel Ready</span>
            <span>•</span>
            <span className="text-slate-400">Google Ecosystem Backend</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
