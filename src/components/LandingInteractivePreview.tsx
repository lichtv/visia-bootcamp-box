import React, { useState } from 'react';
import {
  LayoutDashboard,
  Video,
  BookOpen,
  CheckCircle2,
  Clock,
  ExternalLink,
  Users,
  Award,
  Sparkles,
  Zap,
  Play,
  FileSpreadsheet,
  Mail,
  FolderGit2,
  Bot,
  HeartHandshake,
  ShieldAlert
} from 'lucide-react';
import { CourseInfo, Module, Student, Submission } from '../data/mockVisiaBootcampData';

interface LandingInteractivePreviewProps {
  courseInfo: CourseInfo;
  modules: Module[];
  students: Student[];
  submissions: Submission[];
  onNavigate: (view: 'SYLLABUS' | 'COORDINATOR_DASHBOARD' | 'LIVE_RUNNER') => void;
}

export const LandingInteractivePreview: React.FC<LandingInteractivePreviewProps> = ({
  courseInfo,
  modules,
  students,
  submissions,
  onNavigate
}) => {
  const [activeTab, setActiveTab] = useState<'COORDINATOR' | 'LIVE' | 'SYLLABUS' | 'AGENT_CARE'>('COORDINATOR');
  const [selectedStudentFilter, setSelectedStudentFilter] = useState<'ALL' | 'ACTIVE' | 'NEED_SUPPORT'>('ALL');
  const [simulatedTimer, setSimulatedTimer] = useState<number>(900); // 15:00 min
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);

  const filteredStudents = students.filter(s => {
    if (selectedStudentFilter === 'ALL') return true;
    return s.status === selectedStudentFilter;
  });

  const toggleTimer = () => {
    setIsTimerRunning(!isTimerRunning);
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="glass-panel" style={{ background: 'rgba(8, 12, 26, 0.95)', border: '1px solid rgba(99, 102, 241, 0.3)', padding: '2rem', borderRadius: '28px', marginTop: '3rem' }}>
      
      {/* Sandbox Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.75rem', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '1.25rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
            <span className="badge badge-indigo">INTERACTIVE DEMO SANDBOX</span>
            <span className="badge badge-emerald" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <span className="live-dot"></span> Live Interactive Engine
            </span>
          </div>
          <h2 style={{ fontSize: '1.65rem', fontWeight: 800 }}>
            Trải Nghiệm Trực Tiếp <span className="text-gradient">4 Phân Hệ Điều Hành</span> VISIA
          </h2>
        </div>

        {/* Tab Selector Buttons */}
        <div style={{ display: 'flex', gap: '0.4rem', background: 'rgba(15, 22, 45, 0.8)', padding: '0.35rem', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', flexWrap: 'wrap' }}>
          <button
            onClick={() => setActiveTab('COORDINATOR')}
            className={`btn ${activeTab === 'COORDINATOR' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '0.55rem 1.05rem', fontSize: '0.825rem', borderRadius: '12px' }}
          >
            <LayoutDashboard size={15} />
            <span>Bàn Điều Phối</span>
          </button>

          <button
            onClick={() => setActiveTab('LIVE')}
            className={`btn ${activeTab === 'LIVE' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '0.55rem 1.05rem', fontSize: '0.825rem', borderRadius: '12px' }}
          >
            <Video size={15} />
            <span>Live Stage & Timer</span>
          </button>

          <button
            onClick={() => setActiveTab('SYLLABUS')}
            className={`btn ${activeTab === 'SYLLABUS' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '0.55rem 1.05rem', fontSize: '0.825rem', borderRadius: '12px' }}
          >
            <BookOpen size={15} />
            <span>Lộ Trình Học</span>
          </button>

          <button
            onClick={() => setActiveTab('AGENT_CARE')}
            className={`btn ${activeTab === 'AGENT_CARE' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '0.55rem 1.05rem', fontSize: '0.825rem', borderRadius: '12px', background: activeTab === 'AGENT_CARE' ? 'linear-gradient(135deg, #a855f7 0%, #6366f1 100%)' : undefined }}
          >
            <Bot size={15} />
            <span>AI Care Mode</span>
          </button>
        </div>
      </div>

      {/* TAB CONTENT 1: COORDINATOR DASHBOARD PREVIEW */}
      {activeTab === 'COORDINATOR' && (
        <div className="animate-fade-in">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  onClick={() => setSelectedStudentFilter('ALL')}
                  className={`badge ${selectedStudentFilter === 'ALL' ? 'badge-indigo' : 'btn-secondary'}`}
                  style={{ cursor: 'pointer', padding: '0.4rem 0.85rem' }}
                >
                  Tất cả học viên ({students.length})
                </button>
                <button
                  onClick={() => setSelectedStudentFilter('ACTIVE')}
                  className={`badge ${selectedStudentFilter === 'ACTIVE' ? 'badge-emerald' : 'btn-secondary'}`}
                  style={{ cursor: 'pointer', padding: '0.4rem 0.85rem' }}
                >
                  Đang tích cực
                </button>
                <button
                  onClick={() => setSelectedStudentFilter('NEED_SUPPORT')}
                  className={`badge ${selectedStudentFilter === 'NEED_SUPPORT' ? 'badge-amber' : 'btn-secondary'}`}
                  style={{ cursor: 'pointer', padding: '0.4rem 0.85rem' }}
                >
                  Cần hỗ trợ
                </button>
              </div>

              <button
                onClick={() => onNavigate('COORDINATOR_DASHBOARD')}
                className="btn btn-secondary"
                style={{ fontSize: '0.8rem', padding: '0.45rem 0.9rem' }}
              >
                <span>Mở toàn bộ Bàn Điều Phối Full-screen</span>
                <ExternalLink size={14} />
              </button>
            </div>

            {/* Live Student List Preview */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
              {filteredStudents.map(student => (
                <div key={student.id} className="glass-panel" style={{ padding: '1.1rem', background: 'rgba(15, 22, 45, 0.65)', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '0.75rem' }}>
                    <img src={student.avatar} alt={student.name} style={{ width: '42px', height: '42px', borderRadius: '12px', objectFit: 'cover' }} />
                    <div style={{ flex: 1, overflow: 'hidden' }}>
                      <div style={{ fontWeight: 800, fontSize: '0.925rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{student.name}</div>
                      <div style={{ fontSize: '0.725rem', color: '#94a3b8', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{student.email}</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '0.6rem' }}>
                    <span>Điểm TB: <strong style={{ color: '#6366f1' }}>{student.scoreAvg}</strong></span>
                    <span>Chuyên cần: <strong style={{ color: '#10b981' }}>{student.attendanceRate}%</strong></span>
                    <span>Tiến độ: <strong style={{ color: '#06b6d4' }}>{student.completedLessons}/{student.totalLessons}</strong></span>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Submission Audit Alert Widget */}
            <div style={{ background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.12) 0%, rgba(6, 182, 212, 0.08) 100%)', border: '1px solid rgba(99, 102, 241, 0.3)', borderRadius: '18px', padding: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(99, 102, 241, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#818cf8' }}>
                  <FileSpreadsheet size={20} />
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '0.9rem' }}>Bài tập vừa nộp qua Google Drive Sync</div>
                  <div style={{ fontSize: '0.775rem', color: '#94a3b8' }}>{submissions[0]?.assignmentTitle} - bởi {submissions[0]?.studentName}</div>
                </div>
              </div>
              <span className="badge badge-emerald">✓ Đã chấm {submissions[0]?.score}/100</span>
            </div>

          </div>
        </div>
      )}

      {/* TAB CONTENT 2: LIVE SESSION RUNNER & TIMER PREVIEW */}
      {activeTab === 'LIVE' && (
        <div className="animate-fade-in">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', alignItems: 'center' }}>
              
              {/* Interactive Timer Simulator Widget */}
              <div style={{ background: '#04060e', border: '1px solid rgba(99, 102, 241, 0.3)', borderRadius: '22px', padding: '2rem', textAlign: 'center' }}>
                <div style={{ fontSize: '0.775rem', color: '#94a3b8', fontWeight: 700, marginBottom: '0.5rem', letterSpacing: '0.05em' }}>
                  ⏱ THỜI GIAN THẢO LUẬN NHÓM (BREAKOUT TIMER)
                </div>
                <div style={{ fontSize: '4.2rem', fontWeight: 900, fontFamily: 'JetBrains Mono', color: '#818cf8', lineHeight: 1.1, marginBottom: '1.25rem' }}>
                  {formatTimer(simulatedTimer)}
                </div>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem' }}>
                  <button
                    onClick={toggleTimer}
                    className={`btn ${isTimerRunning ? 'btn-secondary' : 'btn-primary'}`}
                    style={{ padding: '0.6rem 1.3rem', fontSize: '0.85rem' }}
                  >
                    <Play size={16} />
                    <span>{isTimerRunning ? 'Tạm Dừng' : 'Bắt Đầu Đếm'}</span>
                  </button>
                  <button
                    onClick={() => setSimulatedTimer(900)}
                    className="btn btn-secondary"
                    style={{ padding: '0.6rem 1rem', fontSize: '0.85rem' }}
                  >
                    Reset (15m)
                  </button>
                </div>
              </div>

              {/* Breakout Room Quick Hub */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <div style={{ fontWeight: 800, fontSize: '1.05rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Users size={18} style={{ color: '#06b6d4' }} />
                  <span>Phòng Thảo Luận Breakout (4 Nhóm)</span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  <div style={{ background: 'rgba(15, 22, 45, 0.8)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '0.85rem' }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#a5b4fc' }}>Nhóm 1: Prompt System</div>
                    <div style={{ fontSize: '0.725rem', color: '#94a3b8', marginTop: '0.2rem' }}>7 Học viên • Lead: Nguyễn Minh</div>
                  </div>

                  <div style={{ background: 'rgba(15, 22, 45, 0.8)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '0.85rem' }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#67e8f9' }}>Nhóm 2: Apps Script API</div>
                    <div style={{ fontSize: '0.725rem', color: '#94a3b8', marginTop: '0.2rem' }}>7 Học viên • Lead: Thu Hà</div>
                  </div>

                  <div style={{ background: 'rgba(15, 22, 45, 0.8)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '0.85rem' }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#6ee7b7' }}>Nhóm 3: AI Worker SOP</div>
                    <div style={{ fontSize: '0.725rem', color: '#94a3b8', marginTop: '0.2rem' }}>7 Học viên • Lead: Đức Hoàng</div>
                  </div>

                  <div style={{ background: 'rgba(15, 22, 45, 0.8)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '0.85rem' }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#fcd34d' }}>Nhóm 4: Multi-Agent Swarm</div>
                    <div style={{ fontSize: '0.725rem', color: '#94a3b8', marginTop: '0.2rem' }}>7 Học viên • Lead: Hoàng Yến</div>
                  </div>
                </div>

                <a
                  href={courseInfo.defaultMeetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-meet"
                  style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}
                >
                  <Video size={18} />
                  <span>Vào Phòng Google Meet Trực Tiếp</span>
                </a>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT 3: SYLLABUS ROADMAP PREVIEW */}
      {activeTab === 'SYLLABUS' && (
        <div className="animate-fade-in">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {modules.map((mod, idx) => (
              <div key={mod.id} className="glass-panel" style={{ padding: '1.25rem', background: 'rgba(15, 22, 45, 0.7)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
                  <div style={{ fontWeight: 800, fontSize: '1.05rem', color: '#ffffff' }}>
                    {mod.title}
                  </div>
                  <span className={`badge ${mod.status === 'COMPLETED' ? 'badge-emerald' : mod.status === 'IN_PROGRESS' ? 'badge-indigo' : 'badge-amber'}`}>
                    {mod.status === 'COMPLETED' ? '✓ Đã hoàn thành' : mod.status === 'IN_PROGRESS' ? '⚡ Đang diễn ra' : '⏳ Sắp diễn ra'}
                  </span>
                </div>

                <p style={{ fontSize: '0.825rem', color: '#94a3b8', marginBottom: '1rem' }}>
                  {mod.description}
                </p>

                {/* Lessons list snippet */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {mod.lessons.map(les => (
                    <div key={les.id} style={{ background: 'rgba(8, 12, 26, 0.6)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '0.75rem 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        <span className="badge badge-cyan" style={{ fontSize: '0.7rem' }}>{les.type}</span>
                        <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{les.title}</span>
                      </div>
                      <span style={{ fontSize: '0.75rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        <Clock size={12} /> {les.durationMinutes} phút
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB CONTENT 4: AI AGENT CARE MODE PREVIEW */}
      {activeTab === 'AGENT_CARE' && (
        <div className="animate-fade-in">
          <div style={{ background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.15) 0%, rgba(99, 102, 241, 0.1) 100%)', border: '1px solid rgba(168, 85, 247, 0.35)', borderRadius: '20px', padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '14px', background: 'rgba(168, 85, 247, 0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#e9d5ff' }}>
                  <Bot size={22} />
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '1.05rem', color: '#ffffff' }}>AI Agent Chăm Sóc Học Viên (24/7 Active)</div>
                  <div style={{ fontSize: '0.775rem', color: '#94a3b8' }}>Grounded FAQ + Empathy Tone + Human Escalation Engine</div>
                </div>
              </div>
              <span className="badge badge-purple">🎯 Milestone & Behavior Driven</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
              <div style={{ background: 'rgba(8, 12, 26, 0.7)', padding: '1rem', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ fontSize: '0.75rem', color: '#a5b4fc', fontWeight: 700 }}>QUY TRÌNH 7 NGÀY ĐẦU</div>
                <div style={{ fontSize: '0.85rem', color: '#ffffff', marginTop: '0.2rem' }}>Chào mừng, tháo gỡ rào cản, nhắc nộp bài tập 1 và tổng kết tuần tích cực.</div>
              </div>

              <div style={{ background: 'rgba(8, 12, 26, 0.7)', padding: '1rem', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ fontSize: '0.75rem', color: '#67e8f9', fontWeight: 700 }}>GROUNDED FAQ ONLY</div>
                <div style={{ fontSize: '0.85rem', color: '#ffffff', marginTop: '0.2rem' }}>Chỉ trả lời từ dữ liệu chuẩn đã duyệt. Tuyệt đối không tự bịa đặt chính sách.</div>
              </div>

              <div style={{ background: 'rgba(8, 12, 26, 0.7)', padding: '1rem', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ fontSize: '0.75rem', color: '#fda4af', fontWeight: 700 }}>HUMAN ESCALATION (6 QUY TẮC)</div>
                <div style={{ fontSize: '0.85rem', color: '#ffffff', marginTop: '0.2rem' }}>Tự động chuyển tiếp khi có khiếu nại, hoàn phí, sức khỏe hoặc bận việc bỏ học.</div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
