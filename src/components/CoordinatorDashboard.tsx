import React, { useState } from 'react';
import {
  Users,
  CheckCircle2,
  AlertTriangle,
  Mail,
  GraduationCap,
  FileCheck,
  Send,
  ExternalLink,
  Video,
  Clock,
  Award,
  Sparkles,
  RefreshCw,
  Search,
  BookOpen,
  Filter,
  Check,
  Zap
} from 'lucide-react';
import {
  CourseInfo,
  Student,
  Submission,
  LiveSession
} from '../data/mockVisiaBootcampData';
import { GoogleSheetService } from '../services/googleSheetService';

interface CoordinatorDashboardProps {
  courseInfo: CourseInfo;
  students: Student[];
  submissions: Submission[];
  liveSessions: LiveSession[];
  onRefreshData: () => void;
}

export const CoordinatorDashboard: React.FC<CoordinatorDashboardProps> = ({
  courseInfo,
  students,
  submissions,
  liveSessions,
  onRefreshData
}) => {
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const [gradeScore, setGradeScore] = useState<number>(90);
  const [gradeFeedback, setGradeFeedback] = useState<string>('');
  const [notifyViaGmail, setNotifyViaGmail] = useState<boolean>(true);
  const [isSubmittingGrade, setIsSubmittingGrade] = useState<boolean>(false);

  const [isGmailModalOpen, setIsGmailModalOpen] = useState<boolean>(false);
  const [recipientEmail, setRecipientEmail] = useState<string>('');
  const [emailSubject, setEmailSubject] = useState<string>('[VISIA Bootcamp] Thông báo từ Ban điều phối');
  const [emailContent, setEmailContent] = useState<string>('');
  const [isSendingEmail, setIsSendingEmail] = useState<boolean>(false);
  const [alertStatus, setAlertStatus] = useState<{ type: 'success' | 'error' | null; msg: string }>({ type: null, msg: '' });

  const [searchTerm, setSearchTerm] = useState<string>('');
  const [studentFilter, setStudentFilter] = useState<'ALL' | 'ACTIVE' | 'NEED_SUPPORT' | 'TEAM_LEAD'>('ALL');

  const activeStudents = students.filter(s => s.status === 'ACTIVE').length;
  const supportStudents = students.filter(s => s.status === 'NEED_SUPPORT').length;
  const pendingSubmissions = submissions.filter(s => s.status === 'PENDING_REVIEW');

  const handleGradeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSubmission) return;

    setIsSubmittingGrade(true);
    const result = await GoogleSheetService.gradeSubmission(
      selectedSubmission.id,
      gradeScore,
      gradeFeedback,
      selectedSubmission.studentEmail,
      selectedSubmission.studentName,
      selectedSubmission.assignmentTitle,
      notifyViaGmail
    );

    setIsSubmittingGrade(false);
    if (result.success) {
      setAlertStatus({ type: 'success', msg: result.message });
      setSelectedSubmission(null);
      onRefreshData();
    } else {
      setAlertStatus({ type: 'error', msg: result.message });
    }
  };

  const openMailModalForStudent = (student: Student) => {
    setRecipientEmail(student.email);
    setEmailSubject(`[VISIA Bootcamp] Cập nhật tiến độ học tập - ${student.name}`);
    setEmailContent(
      `<p>Xin chào <b>${student.name}</b>,</p><p>Ban điều phối chương trình VISIA AI & Innovation Bootcamp gửi lời tuyên dương tới sự nỗ lực học tập của bạn.</p><p><b>Điểm trung bình hiện tại:</b> ${student.scoreAvg}/100<br/><b>Tỷ lệ tham gia:</b> ${student.attendanceRate}%</p><p>Hãy tiếp tục giữ vững phong độ và liên hệ Chuyên gia nếu cần trợ giúp nhé!</p>`
    );
    setIsGmailModalOpen(true);
  };

  const handleSendCustomEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSendingEmail(true);
    const result = await GoogleSheetService.sendGmailAlert(recipientEmail, emailSubject, emailContent);
    setIsSendingEmail(false);
    
    if (result.success) {
      setAlertStatus({ type: 'success', msg: result.message });
      setIsGmailModalOpen(false);
    } else {
      setAlertStatus({ type: 'error', msg: result.message });
    }
  };

  const filteredStudents = students.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) || s.email.toLowerCase().includes(searchTerm.toLowerCase());
    if (!matchesSearch) return false;
    if (studentFilter === 'ACTIVE') return s.status === 'ACTIVE';
    if (studentFilter === 'NEED_SUPPORT') return s.status === 'NEED_SUPPORT';
    if (studentFilter === 'TEAM_LEAD') return s.role === 'TEAM_LEAD';
    return true;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', paddingBottom: '3rem' }}>
      
      {/* Top Banner Alert */}
      {alertStatus.type && (
        <div
          style={{
            padding: '1rem 1.25rem',
            borderRadius: '16px',
            border: `1px solid ${alertStatus.type === 'success' ? 'rgba(16, 185, 129, 0.4)' : 'rgba(244, 63, 94, 0.4)'}`,
            background: alertStatus.type === 'success' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(244, 63, 94, 0.15)',
            color: alertStatus.type === 'success' ? '#6ee7b7' : '#fda4af',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {alertStatus.type === 'success' ? <CheckCircle2 size={20} /> : <AlertTriangle size={20} />}
            <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{alertStatus.msg}</span>
          </div>
          <button
            onClick={() => setAlertStatus({ type: null, msg: '' })}
            style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#ffffff', padding: '0.25rem 0.6rem', borderRadius: '6px', cursor: 'pointer', fontSize: '0.75rem' }}
          >
            Đóng
          </button>
        </div>
      )}

      {/* Header & Quick Actions */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
        <div>
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <span className="badge badge-indigo">Executive Control Tower</span>
            <span className="badge badge-cyan">{courseInfo.cohort}</span>
          </div>
          <h2 style={{ fontSize: '2rem', fontWeight: 900, fontFamily: 'Outfit', color: '#ffffff' }}>
            Trung Tâm Điều Phối <span className="text-gradient">VISIA Bootcamp</span>
          </h2>
          <p style={{ fontSize: '0.9rem', color: '#94a3b8', marginTop: '0.35rem', maxWidth: '650px' }}>
            Điều hành toàn diện: Đánh giá bài tập, gửi thông báo tự động qua Gmail API, tạo lịch Google Meet và quản lý sĩ số học viên thời gian thực.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button
            onClick={() => {
              setRecipientEmail(students.map(s => s.email).join(', '));
              setEmailSubject('[VISIA Bootcamp] Thông báo chung từ Ban điều phối');
              setEmailContent('<p>Chào toàn thể học viên Bootcamp,</p><p>Ban điều phối trân trọng thông báo...</p>');
              setIsGmailModalOpen(true);
            }}
            className="btn btn-gmail"
          >
            <Mail size={16} />
            <span>Phát Email Gmail API</span>
          </button>

          <button onClick={onRefreshData} className="btn btn-secondary" title="Đồng bộ dữ liệu từ Google Sheet">
            <RefreshCw size={16} />
            <span>Đồng bộ Live Sheet</span>
          </button>
        </div>
      </div>

      {/* Cohort Overview Metrics Grid */}
      <div className="metrics-grid">
        
        {/* Metric 1 */}
        <div className="metric-card">
          <div>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>SĨ SỐ LỚP HỌC</div>
            <div className="metric-val" style={{ color: '#ffffff' }}>{students.length} <span style={{ fontSize: '0.9rem', color: '#94a3b8', fontWeight: 400 }}>Học viên</span></div>
            <div style={{ fontSize: '0.75rem', color: '#10b981', marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <CheckCircle2 size={14} />
              <span>{activeStudents} đang học tích cực ({Math.round((activeStudents/students.length)*100)}%)</span>
            </div>
          </div>
          <div style={{ width: '48px', height: '48px', borderRadius: '16px', background: 'rgba(99, 102, 241, 0.15)', border: '1px solid rgba(99, 102, 241, 0.3)', display: 'flex', alignItems: 'center', justifyCenter: 'center', color: '#818cf8' }}>
            <Users size={24} />
          </div>
        </div>

        {/* Metric 2 */}
        <div className="metric-card">
          <div>
            <div style={{ fontSize: '0.75rem', fontWeight 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>CHỜ CHẤM ĐIỂM</div>
            <div className="metric-val" style={{ color: '#f59e0b' }}>{pendingSubmissions.length} <span style={{ fontSize: '0.9rem', color: '#94a3b8', fontWeight: 400 }}>Bài nộp</span></div>
            <div style={{ fontSize: '0.75rem', color: '#fcd34d', marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Clock size={14} />
              <span>Cần Chuyên gia đánh giá</span>
            </div>
          </div>
          <div style={{ width: '48px', height: '48px', borderRadius: '16px', background: 'rgba(245, 158, 11, 0.15)', border: '1px solid rgba(245, 158, 11, 0.3)', display: 'flex', alignItems: 'center', justifyCenter: 'center', color: '#fcd34d' }}>
            <FileCheck size={24} />
          </div>
        </div>

        {/* Metric 3 */}
        <div className="metric-card">
          <div>
            <div style={{ fontSize: '0.75rem', fontWeight 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>TỶ LỆ HOÀN THÀNH</div>
            <div className="metric-val" style={{ color: '#06b6d4' }}>{courseInfo.completionRate}%</div>
            <div style={{ fontSize: '0.75rem', color: '#67e8f9', marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Zap size={14} />
              <span>Tiến độ chương trình đạt chuẩn</span>
            </div>
          </div>
          <div style={{ width: '48px', height: '48px', borderRadius: '16px', background: 'rgba(6, 182, 212, 0.15)', border: '1px solid rgba(6, 182, 212, 0.3)', display: 'flex', alignItems: 'center', justifyCenter: 'center', color: '#67e8f9' }}>
            <Award size={24} />
          </div>
        </div>

        {/* Metric 4 */}
        <div className="metric-card">
          <div>
            <div style={{ fontSize: '0.75rem', fontWeight 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>CẢNH BÁO HỌC TẬP</div>
            <div className="metric-val" style={{ color: '#f43f5e' }}>{supportStudents} <span style={{ fontSize: '0.9rem', color: '#94a3b8', fontWeight: 400 }}>Học viên</span></div>
            <div style={{ fontSize: '0.75rem', color: '#fda4af', marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <AlertTriangle size={14} />
              <span>Cần Mentor hỗ trợ 1-1</span>
            </div>
          </div>
          <div style={{ width: '48px', height: '48px', borderRadius: '16px', background: 'rgba(244, 63, 94, 0.15)', border: '1px solid rgba(244, 63, 94, 0.3)', display: 'flex', alignItems: 'center', justifyCenter: 'center', color: '#fda4af' }}>
            <AlertTriangle size={24} />
          </div>
        </div>

      </div>

      {/* Main Dashboard Grid */}
      <div className="dashboard-main-grid">
        
        {/* Left Column: Submissions & Evaluation Desk */}
        <div>
          <div className="glass-panel" style={{ marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, fontFamily: 'Outfit' }}>Bàn Chấm Bài & Đánh Giá Học Viên</h3>
                <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Xem bài làm trên Google Drive & đồng bộ nhận xét về Google Sheet</p>
              </div>
              <span className="badge badge-amber">{pendingSubmissions.length} chờ chấm</span>
            </div>

            {submissions.length === 0 ? (
              <p style={{ fontSize: '0.9rem', color: '#94a3b8', textAlign: 'center', padding: '3rem 0' }}>Chưa có bài nộp nào trong hệ thống.</p>
            ) : (
              <div>
                {submissions.map((sub) => (
                  <div key={sub.id} className={`submission-card ${sub.status === 'PENDING_REVIEW' ? 'pending' : ''}`}>
                    <div className="submission-row">
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <strong style={{ fontSize: '0.95rem', color: '#ffffff' }}>{sub.studentName}</strong>
                          <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>({sub.studentEmail})</span>
                        </div>
                        <div style={{ fontSize: '0.825rem', fontWeight: 600, color: '#a5b4fc', marginTop: '0.2rem' }}>{sub.assignmentTitle}</div>
                        <div style={{ fontSize: '0.725rem', color: '#64748b', marginTop: '0.2rem' }}>Thời gian nộp: {sub.submittedAt}</div>
                      </div>

                      <div style={{ display: 'flex', itemsAlign: 'center', gap: '0.5rem' }}>
                        <a href={sub.driveFileUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ fontSize: '0.75rem', padding: '0.4rem 0.85rem' }}>
                          <ExternalLink size={14} style={{ color: '#818cf8' }} />
                          <span>Google Drive</span>
                        </a>

                        {sub.status === 'PENDING_REVIEW' ? (
                          <button
                            onClick={() => {
                              setSelectedSubmission(sub);
                              setGradeScore(92);
                              setGradeFeedback('Bài làm xuất sắc! Cấu trúc logic bài tập đáp ứng đầy đủ yêu cầu của Chuyên gia.');
                            }}
                            className="btn btn-primary"
                            style={{ fontSize: '0.75rem', padding: '0.4rem 0.95rem' }}
                          >
                            <Sparkles size={14} />
                            <span>Chấm bài</span>
                          </button>
                        ) : (
                          <div style={{ textAlign: 'right' }}>
                            <span className="badge badge-emerald" style={{ fontSize: '0.85rem' }}>{sub.score}/100 đ</span>
                            <div style={{ fontSize: '0.7rem', color: '#94a3b8', marginTop: '0.2rem' }}>Đã nhận xét</div>
                          </div>
                        )}
                      </div>
                    </div>

                    {sub.feedback && (
                      <div style={{ background: 'rgba(0,0,0,0.4)', padding: '0.75rem 1rem', borderRadius: '12px', fontSize: '0.8rem', color: '#cbd5e1', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <span style={{ color: '#818cf8', fontWeight: 700 }}>Nhận xét Chuyên gia: </span>
                        {sub.feedback}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Student Roster Matrix */}
        <div>
          <div className="glass-panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, fontFamily: 'Outfit' }}>Danh Sách Học Viên</h3>
                <p style={{ fontSize: '0.775rem', color: '#94a3b8' }}>{students.length} Học viên chính thức</p>
              </div>
              <span className="badge badge-indigo">{filteredStudents.length} Hiển thị</span>
            </div>

            {/* Filter Pills */}
            <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '1rem', overflowX: 'auto', paddingBottom: '0.35rem' }}>
              <button
                onClick={() => setStudentFilter('ALL')}
                style={{ padding: '0.35rem 0.75rem', borderRadius: '8px', border: 'none', background: studentFilter === 'ALL' ? '#6366f1' : 'rgba(255,255,255,0.05)', color: '#ffffff', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer' }}
              >
                Tất cả ({students.length})
              </button>
              <button
                onClick={() => setStudentFilter('ACTIVE')}
                style={{ padding: '0.35rem 0.75rem', borderRadius: '8px', border: 'none', background: studentFilter === 'ACTIVE' ? '#10b981' : 'rgba(255,255,255,0.05)', color: '#ffffff', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer' }}
              >
                Tích cực ({activeStudents})
              </button>
              <button
                onClick={() => setStudentFilter('NEED_SUPPORT')}
                style={{ padding: '0.35rem 0.75rem', borderRadius: '8px', border: 'none', background: studentFilter === 'NEED_SUPPORT' ? '#f43f5e' : 'rgba(255,255,255,0.05)', color: '#ffffff', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer' }}
              >
                Cần hỗ trợ ({supportStudents})
              </button>
            </div>

            {/* Search Input */}
            <div style={{ position: 'relative', marginBottom: '1rem' }}>
              <Search size={16} style={{ position: 'absolute', left: '12px', top: '12px', color: '#94a3b8' }} />
              <input
                type="text"
                placeholder="Tìm học viên theo tên/email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="glass-input"
                style={{ paddingLeft: '2.4rem', fontSize: '0.8rem' }}
              />
            </div>

            {/* Student List */}
            <div style={{ maxHeight: '480px', overflowY: 'auto' }}>
              {filteredStudents.map((std) => (
                <div key={std.id} className="student-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <img src={std.avatar} alt={std.name} className="avatar-img" />
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <strong style={{ fontSize: '0.85rem', color: '#ffffff' }}>{std.name}</strong>
                        {std.role === 'TEAM_LEAD' && <span className="badge badge-amber" style={{ fontSize: '0.65rem', padding: '0.1rem 0.4rem' }}>Trưởng nhóm</span>}
                        {std.status === 'NEED_SUPPORT' && <span className="badge badge-rose" style={{ fontSize: '0.65rem', padding: '0.1rem 0.4rem' }}>Hỗ trợ</span>}
                      </div>
                      <div style={{ fontSize: '0.725rem', color: '#94a3b8' }}>{std.email}</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '0.825rem', fontWeight: 800, color: '#a5b4fc' }}>{std.scoreAvg} đ</div>
                      <div style={{ fontSize: '0.68rem', color: '#64748b' }}>{std.attendanceRate}% tham gia</div>
                    </div>

                    <button
                      onClick={() => openMailModalForStudent(std)}
                      style={{ background: 'rgba(255,255,255,0.06)', border: 'none', color: '#f43f5e', padding: '0.45rem', borderRadius: '8px', cursor: 'pointer' }}
                      title="Gửi Email Gmail cá nhân hóa"
                    >
                      <Mail size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>

      {/* Grading Modal */}
      {selectedSubmission && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', paddingBottom: '0.75rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>Đánh Giá & Chấm Bài Học Viên</h3>
              <button onClick={() => setSelectedSubmission(null)} style={{ background: 'none', border: 'none', color: '#94a3b8', fontSize: '0.9rem', cursor: 'pointer' }}>Đóng ✕</button>
            </div>

            <p style={{ fontSize: '0.85rem', color: '#cbd5e1', marginBottom: '1.25rem' }}>
              Học viên: <strong style={{ color: '#ffffff' }}>{selectedSubmission.studentName}</strong> ({selectedSubmission.studentEmail})
            </p>

            <form onSubmit={handleGradeSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.85rem' }}>
                  <label>Điểm số đánh giá</label>
                  <strong style={{ color: '#818cf8' }}>{gradeScore}/100 đ</strong>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={gradeScore}
                  onChange={(e) => setGradeScore(Number(e.target.value))}
                  style={{ width: '100%', accentColor: '#6366f1', cursor: 'pointer' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', display: 'block', marginBottom: '0.4rem' }}>Nhận xét chuyên sâu từ Chuyên gia VISIA</label>
                <textarea
                  rows={4}
                  value={gradeFeedback}
                  onChange={(e) => setGradeFeedback(e.target.value)}
                  className="glass-input"
                  required
                />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input
                  type="checkbox"
                  id="notifyGmail"
                  checked={notifyViaGmail}
                  onChange={(e) => setNotifyViaGmail(e.target.checked)}
                  style={{ accentColor: '#6366f1', width: '16px', height: '16px' }}
                />
                <label htmlFor="notifyGmail" style={{ fontSize: '0.825rem', color: '#cbd5e1' }}>
                  Tự động phát thông báo kết quả chấm bài qua Gmail API
                </label>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
                <button type="button" onClick={() => setSelectedSubmission(null)} className="btn btn-secondary">Hủy</button>
                <button type="submit" disabled={isSubmittingGrade} className="btn btn-primary">
                  {isSubmittingGrade ? 'Đang lưu...' : 'Lưu Điểm & Gửi Email'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Gmail Modal */}
      {isGmailModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', paddingBottom: '0.75rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Mail size={18} style={{ color: '#ea4335' }} />
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>Trình Gửi Gmail Tự Động Apps Script</h3>
              </div>
              <button onClick={() => setIsGmailModalOpen(false)} style={{ background: 'none', border: 'none', color: '#94a3b8', fontSize: '0.9rem', cursor: 'pointer' }}>Đóng ✕</button>
            </div>

            <form onSubmit={handleSendCustomEmail} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ fontSize: '0.85rem', display: 'block', marginBottom: '0.4rem' }}>Email người nhận</label>
                <input
                  type="text"
                  value={recipientEmail}
                  onChange={(e) => setRecipientEmail(e.target.value)}
                  className="glass-input"
                  required
                />
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', display: 'block', marginBottom: '0.4rem' }}>Tiêu đề Email</label>
                <input
                  type="text"
                  value={emailSubject}
                  onChange={(e) => setEmailSubject(e.target.value)}
                  className="glass-input"
                  required
                />
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', display: 'block', marginBottom: '0.4rem' }}>Nội dung Email (Định dạng HTML)</label>
                <textarea
                  rows={6}
                  value={emailContent}
                  onChange={(e) => setEmailContent(e.target.value)}
                  className="glass-input"
                  style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.8rem' }}
                  required
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
                <button type="button" onClick={() => setIsGmailModalOpen(false)} className="btn btn-secondary">Hủy</button>
                <button type="submit" disabled={isSendingEmail} className="btn btn-gmail">
                  <Send size={16} />
                  <span>{isSendingEmail ? 'Đang gửi qua Gmail...' : 'Phát Email Ngay'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
