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
  Plus,
  RefreshCw,
  Search,
  BookOpen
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
  // Modal & Tab state
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const [gradeScore, setGradeScore] = useState<number>(90);
  const [gradeFeedback, setGradeFeedback] = useState<string>('');
  const [notifyViaGmail, setNotifyViaGmail] = useState<boolean>(true);
  const [isSubmittingGrade, setIsSubmittingGrade] = useState<boolean>(false);

  // Gmail Custom Modal State
  const [isGmailModalOpen, setIsGmailModalOpen] = useState<boolean>(false);
  const [recipientEmail, setRecipientEmail] = useState<string>('');
  const [emailSubject, setEmailSubject] = useState<string>('[VISIA Bootcamp] Thông báo từ Ban điều phối');
  const [emailContent, setEmailContent] = useState<string>('');
  const [isSendingEmail, setIsSendingEmail] = useState<boolean>(false);
  const [alertStatus, setAlertStatus] = useState<{ type: 'success' | 'error' | null; msg: string }>({ type: null, msg: '' });

  // Search filter
  const [searchTerm, setSearchTerm] = useState<string>('');

  const activeStudents = students.filter(s => s.status === 'ACTIVE').length;
  const supportStudents = students.filter(s => s.status === 'NEED_SUPPORT').length;
  const pendingSubmissions = submissions.filter(s => s.status === 'PENDING_REVIEW');

  // Handle Grade Submit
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

  // Open Mail Modal for student
  const openMailModalForStudent = (student: Student) => {
    setRecipientEmail(student.email);
    setEmailSubject(`[VISIA Bootcamp] Cập nhật tiến độ học tập - ${student.name}`);
    setEmailContent(
      `<p>Xin chào <b>${student.name}</b>,</p><p>Ban điều phối chương trình VISIA AI & Innovation Bootcamp muốn gửi lời động viên tới bạn về tiến độ học tập hiện tại.</p><p><b>Điểm trung bình hiện tại:</b> ${student.scoreAvg}/100<br/><b>Tỷ lệ tham gia:</b> ${student.attendanceRate}%</p><p>Hãy tiếp tục giữ vững phong độ và liên hệ Chuyên gia nếu cần trợ giúp nhé!</p>`
    );
    setIsGmailModalOpen(true);
  };

  // Send Custom Email via Apps Script Gmail API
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

  const filteredStudents = students.filter(
    s => s.name.toLowerCase().includes(searchTerm.toLowerCase()) || s.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      
      {/* Top Banner Alert */}
      {alertStatus.type && (
        <div
          className={`p-4 rounded-xl border flex items-center justify-between transition-all ${
            alertStatus.type === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
              : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
          }`}
        >
          <div className="flex items-center gap-3">
            {alertStatus.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            ) : (
              <AlertTriangle className="w-5 h-5 text-rose-400" />
            )}
            <span className="text-sm font-medium">{alertStatus.msg}</span>
          </div>
          <button
            onClick={() => setAlertStatus({ type: null, msg: '' })}
            className="text-xs opacity-70 hover:opacity-100 text-white"
          >
            Đóng
          </button>
        </div>
      )}

      {/* Header & Quick Action */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white font-heading flex items-center gap-2">
            <span>Operational Control Tower</span>
            <span className="badge badge-indigo">Coordinator Mode</span>
          </h2>
          <p className="text-sm text-slate-400">
            Trung tâm điều phối chuyên sâu dành cho Chuyên gia VISIA: Chấm điểm bài tập, quản lý học viên và tự động hóa Gmail & Google Meet.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => {
              setRecipientEmail('');
              setEmailSubject('[VISIA Bootcamp] Thông báo chung tới toàn thể học viên');
              setEmailContent('<p>Kính gửi toàn thể học viên Bootcamp,</p><p>Ban điều phối trân trọng thông báo...</p>');
              setIsGmailModalOpen(true);
            }}
            className="btn-gmail text-xs"
          >
            <Mail className="w-4 h-4" />
            <span>Gửi Gmail Tự động</span>
          </button>

          <button
            onClick={onRefreshData}
            className="btn-secondary text-xs"
            title="Đồng bộ dữ liệu thời gian thực từ Google Sheet"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Đồng bộ Sheet</span>
          </button>
        </div>
      </div>

      {/* Cohort Overview Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-panel p-5 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-400">Sĩ số Học viên</p>
              <h3 className="text-3xl font-bold text-white mt-1 font-heading">{students.length}</h3>
              <p className="text-xs text-emerald-400 mt-1 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{activeStudents} đang học tích cực</span>
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <Users className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="glass-panel p-5 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-400">Chờ Chấm điểm</p>
              <h3 className="text-3xl font-bold text-amber-400 mt-1 font-heading">{pendingSubmissions.length}</h3>
              <p className="text-xs text-slate-400 mt-1">Bài tập cá nhân / nhóm</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <FileCheck className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="glass-panel p-5 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-400">Tỷ lệ Hoàn thành</p>
              <h3 className="text-3xl font-bold text-cyan-400 mt-1 font-heading">{courseInfo.completionRate}%</h3>
              <p className="text-xs text-cyan-400 mt-1">Tiến độ khóa học đạt chuẩn</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
              <Award className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="glass-panel p-5 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-400">Cảnh báo Học tập</p>
              <h3 className="text-3xl font-bold text-rose-400 mt-1 font-heading">{supportStudents}</h3>
              <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Cần Chuyên gia hỗ trợ</span>
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
              <AlertTriangle className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Homework Evaluation Desk + Student Roster */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Cols: Homework Grading & Submission Desk */}
        <div className="lg:col-span-2 space-y-6">
          
          <div className="glass-panel p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-indigo-400" />
                <h3 className="text-lg font-bold text-white">Bàn Đánh giá & Chấm bài Học viên</h3>
              </div>
              <span className="badge badge-amber">{pendingSubmissions.length} bài chờ chấm</span>
            </div>

            {submissions.length === 0 ? (
              <p className="text-sm text-slate-400 py-8 text-center">Chưa có bài nộp nào trong hệ thống.</p>
            ) : (
              <div className="space-y-4">
                {submissions.map((sub) => (
                  <div
                    key={sub.id}
                    className={`p-4 rounded-xl border transition-all ${
                      sub.status === 'PENDING_REVIEW'
                        ? 'bg-indigo-950/30 border-indigo-500/30 hover:border-indigo-500/60'
                        : 'bg-[#131b2e]/50 border-white/5 opacity-80'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-white text-sm">{sub.studentName}</span>
                          <span className="text-xs text-slate-400">({sub.studentEmail})</span>
                        </div>
                        <p className="text-xs font-medium text-indigo-300 mt-1">{sub.assignmentTitle}</p>
                        <p className="text-[11px] text-slate-500 mt-0.5">Thời gian nộp: {sub.submittedAt}</p>
                      </div>

                      <div className="flex items-center gap-2">
                        <a
                          href={sub.driveFileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary text-xs py-1 px-3"
                          title="Xem bài làm trên Google Drive"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Google Drive</span>
                        </a>

                        {sub.status === 'PENDING_REVIEW' ? (
                          <button
                            onClick={() => {
                              setSelectedSubmission(sub);
                              setGradeScore(90);
                              setGradeFeedback('Bài làm ấn tượng, đáp ứng đầy đủ tiêu chuẩn đề ra!');
                            }}
                            className="btn-primary text-xs py-1 px-3"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Chấm điểm</span>
                          </button>
                        ) : (
                          <div className="text-right">
                            <span className="badge badge-emerald font-bold text-xs">{sub.score}/100 đ</span>
                            <p className="text-[10px] text-slate-400 mt-0.5">Đã gửi nhận xét</p>
                          </div>
                        )}
                      </div>
                    </div>

                    {sub.feedback && (
                      <div className="mt-3 p-2.5 rounded-lg bg-black/30 border border-white/5 text-xs text-slate-300">
                        <span className="text-indigo-400 font-medium">Nhận xét của Chuyên gia: </span>
                        {sub.feedback}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Google Ecosystem Automations */}
          <div className="glass-panel p-6 bg-gradient-to-r from-indigo-950/40 via-purple-950/30 to-cyan-950/40 border-indigo-500/20">
            <h3 className="text-md font-bold text-white mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span>Tác vụ Tự động hóa Google Ecosystem</span>
            </h3>
            <p className="text-xs text-slate-300 mb-4">
              Tự động hóa thông báo Gmail, kích hoạt phòng họp Google Meet và tạo đồng bộ bài tập trên Google Classroom.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                onClick={() => {
                  setRecipientEmail(students.map(s => s.email).join(', '));
                  setEmailSubject('[VISIA Bootcamp] Nhắc nhở nộp bài tập chuẩn bị cho Live Session');
                  setEmailContent('<p>Chào các bạn học viên,</p><p>Hạn nộp bài tập Module 2 đang đến gần. Vui lòng nộp file qua link Google Drive trước 18:00 hôm nay!</p>');
                  setIsGmailModalOpen(true);
                }}
                className="p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-left transition-all group"
              >
                <Mail className="w-5 h-5 text-rose-400 mb-2 group-hover:scale-110 transition-transform" />
                <h4 className="text-xs font-bold text-white">Gmail Broadcast</h4>
                <p className="text-[11px] text-slate-400 mt-0.5">Gửi email hàng loạt qua Apps Script</p>
              </button>

              <button
                onClick={async () => {
                  const res = await GoogleSheetService.createGoogleMeet(
                    'Phòng Họp Tư Vấn Chuyên Gia VISIA',
                    new Date().toISOString(),
                    new Date(Date.now() + 3600000).toISOString()
                  );
                  setAlertStatus({ type: 'success', msg: `${res.message}: ${res.meetUrl}` });
                }}
                className="p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-left transition-all group"
              >
                <Video className="w-5 h-5 text-emerald-400 mb-2 group-hover:scale-110 transition-transform" />
                <h4 className="text-xs font-bold text-white">Tạo Google Meet</h4>
                <p className="text-[11px] text-slate-400 mt-0.5">Khởi tạo ngay link họp trực tuyến</p>
              </button>

              <a
                href={courseInfo.driveFolderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-left transition-all group block"
              >
                <GraduationCap className="w-5 h-5 text-cyan-400 mb-2 group-hover:scale-110 transition-transform" />
                <h4 className="text-xs font-bold text-white">Google Drive Hub</h4>
                <p className="text-[11px] text-slate-400 mt-0.5">Thư mục lưu trữ bài giảng & bài tập</p>
              </a>
            </div>
          </div>

        </div>

        {/* Right Col: Student Roster & Performance Matrix */}
        <div className="space-y-6">
          <div className="glass-panel p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white">Danh sách Lớp học</h3>
              <span className="badge badge-indigo">{students.length} Học viên</span>
            </div>

            {/* Search Input */}
            <div className="relative mb-4">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Tìm học viên theo tên/email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="glass-input text-xs pl-9"
              />
            </div>

            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
              {filteredStudents.map((std) => (
                <div
                  key={std.id}
                  className="p-3 rounded-xl bg-[#131b2e]/60 border border-white/5 hover:border-indigo-500/30 transition-all flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={std.avatar}
                      alt={std.name}
                      className="w-9 h-9 rounded-full object-cover border border-white/10"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white">{std.name}</span>
                        {std.role === 'TEAM_LEAD' && (
                          <span className="badge badge-amber text-[10px] py-0 px-1.5">Trưởng nhóm</span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-400">{std.email}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="text-right">
                      <span className="text-xs font-bold text-indigo-300">{std.scoreAvg} đ</span>
                      <p className="text-[10px] text-slate-500">{std.attendanceRate}% tham gia</p>
                    </div>

                    <button
                      onClick={() => openMailModalForStudent(std)}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-rose-500/20 hover:text-rose-300 text-slate-400 transition-all"
                      title="Gửi Email cá nhân hóa cho học viên"
                    >
                      <Mail className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Grading Modal Dialog */}
      {selectedSubmission && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel max-w-lg w-full p-6 animate-fade-in">
            <h3 className="text-lg font-bold text-white mb-1">Đánh giá Bài nộp Học viên</h3>
            <p className="text-xs text-slate-400 mb-4">
              Học viên: <strong className="text-white">{selectedSubmission.studentName}</strong> ({selectedSubmission.studentEmail})
            </p>

            <form onSubmit={handleGradeSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Điểm số (Thang điểm 100)
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={gradeScore}
                  onChange={(e) => setGradeScore(Number(e.target.value))}
                  className="glass-input"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Nhận xét chuyên sâu của Chuyên gia
                </label>
                <textarea
                  rows={4}
                  value={gradeFeedback}
                  onChange={(e) => setGradeFeedback(e.target.value)}
                  className="glass-input"
                  placeholder="Ghi nhận xét chi tiết, điểm mạnh và định hướng cải thiện..."
                  required
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="notifyGmail"
                  checked={notifyViaGmail}
                  onChange={(e) => setNotifyViaGmail(e.target.checked)}
                  className="rounded border-white/20 bg-slate-900 text-indigo-600 focus:ring-indigo-500"
                />
                <label htmlFor="notifyGmail" className="text-xs text-slate-300">
                  Tự động gửi email kết quả chấm bài tới học viên qua Gmail
                </label>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedSubmission(null)}
                  className="btn-secondary text-xs"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={isSubmittingGrade}
                  className="btn-primary text-xs"
                >
                  {isSubmittingGrade ? 'Đang lưu...' : 'Lưu Điểm & Đồng bộ Google Sheet'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Gmail Custom Mailer Modal Dialog */}
      {isGmailModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel max-w-xl w-full p-6 animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-rose-400" />
                <h3 className="text-lg font-bold text-white">Gửi Gmail Tự động qua Apps Script</h3>
              </div>
              <button
                onClick={() => setIsGmailModalOpen(false)}
                className="text-slate-400 hover:text-white text-xs"
              >
                Đóng
              </button>
            </div>

            <form onSubmit={handleSendCustomEmail} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Email người nhận (Recipient Email)
                </label>
                <input
                  type="text"
                  value={recipientEmail}
                  onChange={(e) => setRecipientEmail(e.target.value)}
                  placeholder="Hộp thư học viên hoặc danh sách phân cách bởi dấu phẩy..."
                  className="glass-input"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Tiêu đề Email (Subject)
                </label>
                <input
                  type="text"
                  value={emailSubject}
                  onChange={(e) => setEmailSubject(e.target.value)}
                  className="glass-input"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Nội dung Email (HTML Format)
                </label>
                <textarea
                  rows={6}
                  value={emailContent}
                  onChange={(e) => setEmailContent(e.target.value)}
                  className="glass-input font-mono text-xs"
                  required
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsGmailModalOpen(false)}
                  className="btn-secondary text-xs"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={isSendingEmail}
                  className="btn-gmail text-xs"
                >
                  <Send className="w-3.5 h-3.5" />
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
