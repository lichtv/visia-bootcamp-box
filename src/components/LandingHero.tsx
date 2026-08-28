import React from 'react';
import {
  Sparkles,
  BookOpen,
  LayoutDashboard,
  Video,
  Database,
  Mail,
  GraduationCap,
  Award,
  Users,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Zap,
  Globe,
  FileSpreadsheet,
  Cpu,
  Layers,
  CheckCircle,
  FolderGit2,
  Bot,
  HeartHandshake
} from 'lucide-react';
import { CourseInfo, Module, Student, Submission } from '../data/mockVisiaBootcampData';
import { LandingInteractivePreview } from './LandingInteractivePreview';
import { StudentCareAgentSection } from './StudentCareAgentSection';

interface LandingHeroProps {
  courseInfo: CourseInfo;
  modules?: Module[];
  students?: Student[];
  submissions?: Submission[];
  onNavigate: (view: 'SYLLABUS' | 'COORDINATOR_DASHBOARD' | 'LIVE_RUNNER') => void;
}

export const LandingHero: React.FC<LandingHeroProps> = ({
  courseInfo,
  modules = [],
  students = [],
  submissions = [],
  onNavigate
}) => {
  return (
    <div className="animate-fade-in" style={{ paddingBottom: '4rem' }}>
      
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-grid">
          <div>
            <div style={{ display: 'flex', gap: '0.6rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
              <span className="badge badge-indigo" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Sparkles size={13} /> VISIA BOOTCAMP BOX 2026
              </span>
              <span className="badge badge-cyan">{courseInfo.cohort}</span>
              <span className="badge badge-purple" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Bot size={13} /> AI Agent Student Care Engine
              </span>
            </div>

            <h1 className="hero-headline font-heading">
              Hệ Thống Quản Trị & <br />
              <span className="text-gradient">Điều Phối Bootcamp</span> VISIA
            </h1>

            <p className="hero-subheadline">
              {courseInfo.tagline}. Nền tảng chuyên dụng tích hợp thời gian thực với hệ sinh thái <strong>Google Sheets, Gmail API, Google Meet và AI Agent Chăm Sóc Học Viên 24/7</strong>.
            </p>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
              <button
                onClick={() => onNavigate('COORDINATOR_DASHBOARD')}
                className="btn btn-primary"
                style={{ padding: '0.9rem 1.85rem', fontSize: '0.95rem' }}
              >
                <LayoutDashboard size={18} />
                <span>Vào Trung Tâm Điều Phối</span>
                <ArrowRight size={16} />
              </button>

              <button
                onClick={() => onNavigate('SYLLABUS')}
                className="btn btn-secondary"
                style={{ padding: '0.9rem 1.85rem', fontSize: '0.95rem' }}
              >
                <BookOpen size={18} />
                <span>Xem Lộ Trình Học Tập</span>
              </button>
            </div>

            {/* Micro Ecosystem Badges */}
            <div className="ecosystem-grid">
              <div className="ecosystem-chip">
                <FileSpreadsheet size={18} style={{ color: '#10b981' }} />
                <span>Google Sheets CMS</span>
              </div>
              <div className="ecosystem-chip">
                <Bot size={18} style={{ color: '#a855f7' }} />
                <span>AI Student Care</span>
              </div>
              <div className="ecosystem-chip">
                <Mail size={18} style={{ color: '#ea4335' }} />
                <span>Gmail Auto-Notifier</span>
              </div>
              <div className="ecosystem-chip">
                <Video size={18} style={{ color: '#00c853' }} />
                <span>Meet Live Timer</span>
              </div>
            </div>

          </div>

          {/* Quick Metrics & Live Showcase Panel */}
          <div className="glass-panel" style={{ background: 'rgba(10, 15, 32, 0.9)', padding: '2.25rem', border: '1px solid rgba(99, 102, 241, 0.35)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Sparkles size={20} style={{ color: '#818cf8' }} className="animate-pulse-glow" />
                <span>Chỉ Số Cohort Trực Tiếp</span>
              </h3>
              <span className="badge badge-emerald">
                <span className="live-dot"></span> Active Live
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ background: 'rgba(18, 26, 52, 0.7)', padding: '1.15rem', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ fontSize: '0.725rem', color: '#94a3b8', fontWeight: 700, letterSpacing: '0.05em' }}>SĨ SỐ HỌC VIÊN</div>
                <div style={{ fontSize: '2.1rem', fontWeight: 900, color: '#ffffff', fontFamily: 'Outfit', lineHeight: 1.15, marginTop: '0.2rem' }}>
                  {courseInfo.totalStudents}
                </div>
                <div style={{ fontSize: '0.725rem', color: '#10b981', marginTop: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <CheckCircle2 size={13} /> 100% Điểm danh
                </div>
              </div>

              <div style={{ background: 'rgba(18, 26, 52, 0.7)', padding: '1.15rem', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ fontSize: '0.725rem', color: '#94a3b8', fontWeight: 700, letterSpacing: '0.05em' }}>HOÀN THÀNH</div>
                <div style={{ fontSize: '2.1rem', fontWeight: 900, color: '#06b6d4', fontFamily: 'Outfit', lineHeight: 1.15, marginTop: '0.2rem' }}>
                  {courseInfo.completionRate}%
                </div>
                <div style={{ fontSize: '0.725rem', color: '#06b6d4', marginTop: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <Award size={13} /> Đạt chuẩn VISIA
                </div>
              </div>
            </div>

            <div style={{ background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.16) 0%, rgba(6, 182, 212, 0.1) 100%)', border: '1px solid rgba(168, 85, 247, 0.35)', padding: '1.1rem', borderRadius: '16px' }}>
              <div style={{ fontSize: '0.825rem', fontWeight: 800, color: '#e9d5ff', marginBottom: '0.3rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Bot size={16} /> AI Agent Student Care Active
              </div>
              <div style={{ fontSize: '0.775rem', color: '#cbd5e1', lineHeight: 1.5 }}>
                Đồng hành 7 ngày đầu, nhắc mốc bài tập, tháo gỡ vướng mắc và tự động chuyển giao con người (Escalated).
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Interactive Sandbox Embedded directly on Landing Page */}
      <LandingInteractivePreview
        courseInfo={courseInfo}
        modules={modules}
        students={students}
        submissions={submissions}
        onNavigate={onNavigate}
      />

      {/* DEDICATED STUDENT CARE AGENT SECTION */}
      <StudentCareAgentSection courseInfo={courseInfo} />

      {/* Feature Cards Grid (Các Phân Hệ Điều Hành Tích Hợp) */}
      <div style={{ marginTop: '4rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <span className="badge badge-purple" style={{ marginBottom: '0.5rem' }}>CORE ARCHITECTURE</span>
          <h2 style={{ fontSize: '2.1rem', fontWeight: 900, fontFamily: 'Outfit' }}>
            Các Phân Hệ Điều Hành <span className="text-gradient">Đồng Bộ Thời Gian Thực</span>
          </h2>
          <p style={{ fontSize: '0.95rem', color: '#94a3b8', maxWidth: '600px', margin: '0.5rem auto 0' }}>
            Được thiết kế chuẩn hóa cho Chuyên gia Điều phối, Giảng viên và Học viên trong hệ sinh thái Bootcamp VISIA 2026.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '1.5rem' }}>
          
          {/* Card 1 */}
          <div className="feature-card glass-card-interactive" onClick={() => onNavigate('COORDINATOR_DASHBOARD')}>
            <div className="icon-box" style={{ background: 'rgba(99, 102, 241, 0.18)', border: '1px solid rgba(99, 102, 241, 0.35)', color: '#818cf8' }}>
              <LayoutDashboard size={26} />
            </div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '0.6rem' }}>Bàn Điều Phối Chuyên Gia</h3>
            <p style={{ fontSize: '0.875rem', color: '#94a3b8', lineHeight: 1.6 }}>
              Quản lý sĩ số lớp, chấm điểm bài tập cá nhân / nhóm, ghi nhận xét chuyên sâu và theo dõi danh sách học viên thời gian thực.
            </p>
            <div style={{ marginTop: '1.25rem', fontSize: '0.8rem', fontWeight: 700, color: '#818cf8', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <span>Truy cập Bàn Điều Phối</span> <ArrowRight size={14} />
            </div>
          </div>

          {/* Card 2 */}
          <div className="feature-card glass-card-interactive" onClick={() => onNavigate('LIVE_RUNNER')}>
            <div className="icon-box" style={{ background: 'rgba(16, 185, 129, 0.18)', border: '1px solid rgba(16, 185, 129, 0.35)', color: '#34d399' }}>
              <Video size={26} />
            </div>
            <h3 style={{ fontSize: '1.2rem', fontWeight 800, marginBottom: '0.6rem' }}>Live Session Stage & Meet</h3>
            <p style={{ fontSize: '0.875rem', color: '#94a3b8', lineHeight: 1.6 }}>
              Kích hoạt ngay phòng họp Google Meet, đếm thời gian thảo luận thực hành (Timer) và phân chia nhóm Breakout Room tự động.
            </p>
            <div style={{ marginTop: '1.25rem', fontSize: '0.8rem', fontWeight 700, color: '#34d399', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <span>Mở Live Session Stage</span> <ArrowRight size={14} />
            </div>
          </div>

          {/* Card 3 */}
          <div className="feature-card glass-card-interactive" onClick={() => onNavigate('SYLLABUS')}>
            <div className="icon-box" style={{ background: 'rgba(6, 182, 212, 0.18)', border: '1px solid rgba(6, 182, 212, 0.35)', color: '#38bdf8' }}>
              <BookOpen size={26} />
            </div>
            <h3 style={{ fontSize: '1.2rem', fontWeight 800, marginBottom: '0.6rem' }}>Bản Đồ Lộ Trình Học Tập</h3>
            <p style={{ fontSize: '0.875rem', color: '#94a3b8', lineHeight: 1.6 }}>
              Kế thừa cấu trúc modular của course-in-a-box, tích hợp slide Google Presentation, video ghi hình và cổng nộp bài Google Drive.
            </p>
            <div style={{ marginTop: '1.25rem', fontSize: '0.8rem', fontWeight 700, color: '#38bdf8', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <span>Xem Lộ Trình Modular</span> <ArrowRight size={14} />
            </div>
          </div>

          {/* Card 4 */}
          <div className="feature-card">
            <div className="icon-box" style={{ background: 'rgba(168, 85, 247, 0.18)', border: '1px solid rgba(168, 85, 247, 0.35)', color: '#e9d5ff' }}>
              <Bot size={26} />
            </div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '0.6rem' }}>AI Agent Chăm Sóc Học Viên</h3>
            <p style={{ fontSize: '0.875rem', color: '#94a3b8', lineHeight: 1.6 }}>
              Tự động hóa đồng hành 7 ngày đầu, nhắc mốc bài tập, tháo gỡ vướng mắc và tự động chuyển giao con người (Human Escalated).
            </p>
            <div style={{ marginTop: '1.25rem', fontSize: '0.8rem', fontWeight: 700, color: '#e9d5ff', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <span>Human Escalation Ready</span>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Conversion Banner */}
      <div className="glass-panel" style={{ marginTop: '4rem', background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.22) 0%, rgba(168, 85, 247, 0.15) 50%, rgba(6, 182, 212, 0.2) 100%)', border: '1px solid rgba(99, 102, 241, 0.4)', borderRadius: '28px', padding: '3rem 2rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '1rem' }}>
          Sẵn Sàng Cho <span className="text-gradient">Bootcamp Cohort Tiếp Theo?</span>
        </h2>
        <p style={{ fontSize: '1rem', color: '#cbd5e1', maxWidth: '640px', margin: '0 auto 2rem', lineHeight: 1.6 }}>
          Hệ thống điều phối VISIA Bootcamp Box giúp bạn vận hành toàn bộ chương trình đào tạo chuyên sâu kết hợp AI Agent Chăm Sóc 24/7.
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <button
            onClick={() => onNavigate('COORDINATOR_DASHBOARD')}
            className="btn btn-primary"
            style={{ padding: '0.9rem 2rem', fontSize: '0.95rem' }}
          >
            <LayoutDashboard size={18} />
            <span>Mở Bàn Điều Phối Chuyên Gia</span>
          </button>
          <a
            href={courseInfo.defaultMeetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-meet"
            style={{ padding: '0.9rem 2rem', fontSize: '0.95rem' }}
          >
            <Video size={18} />
            <span>Tham Gia Phòng Google Meet</span>
          </a>
        </div>
      </div>

    </div>
  );
};
