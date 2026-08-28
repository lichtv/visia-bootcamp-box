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
  ShieldCheck
} from 'lucide-react';
import { CourseInfo } from '../data/mockVisiaBootcampData';

interface LandingHeroProps {
  courseInfo: CourseInfo;
  onNavigate: (view: 'SYLLABUS' | 'COORDINATOR_DASHBOARD' | 'LIVE_RUNNER') => void;
}

export const LandingHero: React.FC<LandingHeroProps> = ({
  courseInfo,
  onNavigate
}) => {
  return (
    <div className="animate-fade-in" style={{ paddingBottom: '3rem' }}>
      
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-grid">
          <div>
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
              <span className="badge badge-indigo">VISIA BOOTCAMP BOX 2026</span>
              <span className="badge badge-cyan">{courseInfo.cohort}</span>
              <span className="badge badge-emerald">Vercel + Google Ecosystem</span>
            </div>

            <h1 className="hero-headline font-heading">
              Hệ Thống Quản Trị & <span className="text-gradient">Điều Phối Bootcamp</span> VISIA
            </h1>

            <p className="hero-subheadline">
              {courseInfo.tagline}. Tích hợp thời gian thực với hệ sinh thái <strong>Google Sheets, Gmail API, Google Meet và Google Classroom</strong>.
            </p>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button
                onClick={() => onNavigate('COORDINATOR_DASHBOARD')}
                className="btn btn-primary"
                style={{ padding: '0.85rem 1.75rem', fontSize: '0.95rem' }}
              >
                <LayoutDashboard size={18} />
                <span>Vào Trung Tâm Điều Phối</span>
                <ArrowRight size={16} />
              </button>

              <button
                onClick={() => onNavigate('SYLLABUS')}
                className="btn btn-secondary"
                style={{ padding: '0.85rem 1.75rem', fontSize: '0.95rem' }}
              >
                <BookOpen size={18} />
                <span>Xem Lộ Trình Học Tập</span>
              </button>
            </div>
          </div>

          {/* Quick Metrics Showcase */}
          <div className="glass-panel" style={{ background: 'rgba(12, 17, 36, 0.85)', padding: '2rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Sparkles size={18} style={{ color: '#6366f1' }} />
              <span>Chỉ Số Cohort Trực Tiếp</span>
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ background: 'rgba(255,255,255,0.04)', padding: '1rem', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600 }}>SĨ SỐ HỌC VIÊN</div>
                <div style={{ fontSize: '1.85rem', fontWeight: 900, color: '#ffffff', fontFamily: 'Outfit' }}>{courseInfo.totalStudents}</div>
                <div style={{ fontSize: '0.7rem', color: '#10b981', marginTop: '0.2rem' }}>✓ 100% Điểm danh</div>
              </div>

              <div style={{ background: 'rgba(255,255,255,0.04)', padding: '1rem', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600 }}>TỶ LỆ HOÀN THÀNH</div>
                <div style={{ fontSize: '1.85rem', fontWeight: 900, color: '#06b6d4', fontFamily: 'Outfit' }}>{courseInfo.completionRate}%</div>
                <div style={{ fontSize: '0.7rem', color: '#06b6d4', marginTop: '0.2rem' }}>★ Đạt chuẩn VISIA</div>
              </div>
            </div>

            <div style={{ background: 'rgba(99, 102, 241, 0.12)', border: '1px solid rgba(99, 102, 241, 0.3)', padding: '1rem', borderRadius: '14px' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#a5b4fc', marginBottom: '0.25rem' }}>
                🔗 Google Apps Script Live API
              </div>
              <div style={{ fontSize: '0.75rem', color: '#cbd5e1' }}>
                Đồng bộ 2 chiều giữa Vercel Web App và Google Sheet CMS chỉ trong 0.2s.
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Feature Cards Grid */}
      <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1.5rem', fontFamily: 'Outfit' }}>
        Các Phân Hệ Điều Hành Tích Hợp
      </h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
        
        {/* Card 1 */}
        <div className="glass-panel" style={{ cursor: 'pointer' }} onClick={() => onNavigate('COORDINATOR_DASHBOARD')}>
          <div style={{ width: '48px', height: '48px', borderRadius: '16px', background: 'rgba(99, 102, 241, 0.15)', border: '1px solid rgba(99, 102, 241, 0.3)', display: 'flex', alignItems: 'center', justifyCenter: 'center', color: '#818cf8', marginBottom: '1.25rem' }}>
            <LayoutDashboard size={24} />
          </div>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '0.5rem' }}>Bàn Điều Phối Chuyên Gia</h3>
          <p style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: 1.6 }}>
            Quản lý sĩ số lớp, chấm điểm bài tập cá nhân / nhóm, ghi nhận xét chuyên sâu và theo dõi danh sách học viên thời gian thực.
          </p>
        </div>

        {/* Card 2 */}
        <div className="glass-panel" style={{ cursor: 'pointer' }} onClick={() => onNavigate('LIVE_RUNNER')}>
          <div style={{ width: '48px', height: '48px', borderRadius: '16px', background: 'rgba(16, 185, 129, 0.15)', border: '1px solid rgba(16, 185, 129, 0.3)', display: 'flex', alignItems: 'center', justifyCenter: 'center', color: '#34d399', marginBottom: '1.25rem' }}>
            <Video size={24} />
          </div>
          <h3 style={{ fontSize: '1.15rem', fontWeight 800, marginBottom: '0.5rem' }}>Live Session Stage & Meet</h3>
          <p style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: 1.6 }}>
            Kích hoạt ngay phòng họp Google Meet, đếm thời gian thảo luận thực hành (Timer) và phân chia nhóm Breakout Room tự động.
          </p>
        </div>

        {/* Card 3 */}
        <div className="glass-panel" style={{ cursor: 'pointer' }} onClick={() => onNavigate('SYLLABUS')}>
          <div style={{ width: '48px', height: '48px', borderRadius: '16px', background: 'rgba(6, 182, 212, 0.15)', border: '1px solid rgba(6, 182, 212, 0.3)', display: 'flex', alignItems: 'center', justifyCenter: 'center', color: '#38bdf8', marginBottom: '1.25rem' }}>
            <BookOpen size={24} />
          </div>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '0.5rem' }}>Bản Đồ Lộ Trình Học Tập</h3>
          <p style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: 1.6 }}>
            Kế thừa cấu trúc modular của course-in-a-box, tích hợp slide Google Presentation, video ghi hình và cổng nộp bài Google Drive.
          </p>
        </div>

        {/* Card 4 */}
        <div className="glass-panel">
          <div style={{ width: '48px', height: '48px', borderRadius: '16px', background: 'rgba(234, 67, 53, 0.15)', border: '1px solid rgba(234, 67, 53, 0.3)', display: 'flex', alignItems: 'center', justifyCenter: 'center', color: '#f87171', marginBottom: '1.25rem' }}>
            <Mail size={24} />
          </div>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '0.5rem' }}>Gmail Auto-Notifier</h3>
          <p style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: 1.6 }}>
            Tự động hóa phát email thông báo hạn nộp bài tập, kết quả chấm bài và thông báo toàn lớp trực tiếp qua MailApp API trong Apps Script.
          </p>
        </div>

      </div>

    </div>
  );
};
