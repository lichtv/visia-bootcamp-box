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
  Zap,
  Sliders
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

  // Filters
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [studentFilter, setStudentFilter] = useState<'ALL' | 'ACTIVE' | 'NEED_SUPPORT' | 'TEAM_LEAD'>('ALL');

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
      `<p>Xin chào <b>${student.name}</b>,</p><p>Ban điều phối chương trình VISIA AI & Innovation Bootcamp gửi lời tuyên dương tới sự nỗ lực học tập của bạn.</p><p><b>Điểm trung bình hiện tại:</b> ${student.scoreAvg}/100<br/><b>Tỷ lệ tham gia:</b> ${student.attendanceRate}%</p><p>Hãy tiếp tục giữ vững phong độ và liên hệ Chuyên gia nếu cần trợ giúp nhé!</p>`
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

  const filteredStudents = students.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) || s.email.toLowerCase().includes(searchTerm.toLowerCase());
    if (!matchesSearch) return false;
    if (studentFilter === 'ACTIVE') return s.status === 'ACTIVE';
    if (studentFilter === 'NEED_SUPPORT') return s.status === 'NEED_SUPPORT';
    if (studentFilter === 'TEAM_LEAD') return s.role === 'TEAM_LEAD';
    return true;
  });

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      
      {/* Top Banner Alert */}
      {alertStatus.type && (
        <div
          className={`p-4 rounded-2xl border flex items-center justify-between transition-all ${
            alertStatus.type === 'success'
              ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300 shadow-lg shadow-emerald-500/10'
              : 'bg-rose-500/15 border-rose-500/30 text-rose-300 shadow-lg shadow-rose-500/10'
          }`}
        >
          <div className="flex items-center gap-3">
            {alertStatus.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            ) : (
              <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0" />
            )}
            <span className="text-xs md:text-sm font-semibold">{alertStatus.msg}</span>
          </div>
          <button
            onClick={() => setAlertStatus({ type: null, msg: '' })}
            className="text-xs font-bold opacity-70 hover:opacity-100 text-white px-2 py-1 rounded bg-white/10"
          >
            Đóng
          </button>
        </div>
      )}

      {/* Header & Quick Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-3">
            <span className="badge badge-indigo">Executive Control Tower</span>
            <span className="badge badge-cyan">Cohorts #04</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading mt-1">
            Trung Tâm Điều Phối <span className="text-gradient">VISIA Bootcamp</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
            Điều hành toàn diện: Đánh giá bài tập, gửi thông báo tự động qua Gmail API, tạo lịch Google Meet và quản lý sĩ số học viên thời gian thực.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => {
              setRecipientEmail(students.map(s => s.email).join(', '));
              setEmailSubject('[VISIA Bootcamp] Thông báo chung từ Ban điều phối');
              setEmailContent('<p>Chào toàn thể học viên Bootcamp,</p><p>Ban điều phối trân trọng thông báo...</p>');
              setIsGmailModalOpen(true);
            }}
            className="btn-gmail text-xs py-2.5 px-4 shadow-lg"
          >
            <Mail className="w-4 h-4" />
            <span>Phát Email Gmail API</span>
          </button>

          <button
            onClick={onRefreshData}
            className="btn-secondary text-xs py-2.5 px-4"
            title="Đồng bộ dữ liệu thời gian thực từ Google Sheet"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Đồng bộ Live Sheet</span>
          </button>
        </div>
      </div>

      {/* Cohort Overview Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Metric 1 */}
        <div className="glass-panel p-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-all"></div>
          <div className="flex items-center justify-between relative z-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Sĩ số Lớp học</p>
              <h3 className="text-3xl font-black text-white mt-1 font-heading">{students.length} <span className="text-sm font-normal text-slate-400">Học viên</span></h3>
              <p className="text-xs text-emerald-400 mt-2 font-medium flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{activeStudents} tích cực ({Math.round((activeStudents/students.length)*100)}%)</span>
              </p>
            </div>
            <div className="w-13 h-13 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
              <Users className="w-7 h-7" />
            </div>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="glass-panel p-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl group-hover:bg-amber-500/20 transition-all"></div>
          <div className="flex items-center justify-between relative z-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Chờ Chấm Điểm</p>
              <h3 className="text-3xl font-black text-amber-400 mt-1 font-heading">{pendingSubmissions.length} <span className="text-sm font-normal text-slate-400">Bài nộp</span></h3>
              <p className="text-xs text-amber-300/80 mt-2 font-medium flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                <span>Cần Chuyên gia đánh giá</span>
              </p>
            </div>
            <div className="w-13 h-13 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
              <FileCheck className="w-7 h-7" />
            </div>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="glass-panel p-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-all"></div>
          <div className="flex items-center justify-between relative z-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Tỷ lệ Hoàn thành</p>
              <h3 className="text-3xl font-black text-cyan-400 mt-1 font-heading">{courseInfo.completionRate}%</h3>
              <p className="text-xs text-cyan-300/80 mt-2 font-medium flex items-center gap-1">
                <Zap className="w-3.5 h-3.5" />
                <span>Tiến độ chương trình đạt chuẩn</span>
              </p>
            </div>
            <div className="w-13 h-13 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
              <Award className="w-7 h-7" />
            </div>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="glass-panel p-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 rounded-full blur-2xl group-hover:bg-rose-500/20 transition-all"></div>
          <div className="flex items-center justify-between relative z-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Cảnh báo Học tập</p>
              <h3 className="text-3xl font-black text-rose-400 mt-1 font-heading">{supportStudents} <span className="text-sm font-normal text-slate-400">Học viên</span></h3>
              <p className="text-xs text-rose-400 mt-2 font-medium flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Cần Mentor đồng hành 1-1</span>
              </p>
            </div>
            <div className="w-13 h-13 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400 group-hover:scale-110 transition-transform">
              <AlertTriangle className="w-7 h-7" />
            </div>
          </div>
        </div>

      </div>

      {/* Main Grid: Evaluation Desk + Student Roster Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left 7 Cols: Evaluation & Submission Desk */}
        <div className="lg:col-span-7 space-y-6">
          
          <div className="glass-panel p-6 sm:p-7">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                  <FileCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white font-heading">Bàn Chấm Bài & Đánh Giá Học Viên</h3>
                  <p className="text-xs text-slate-400">Xem bài làm trên Google Drive & đồng bộ nhận xét về Google Sheet</p>
                </div>
              </div>

              <span className="badge badge-amber">{pendingSubmissions.length} bài chờ chấm</span>
            </div>

            {submissions.length === 0 ? (
              <p className="text-sm text-slate-400 py-12 text-center">Chưa có bài nộp nào trong hệ thống.</p>
            ) : (
              <div className="space-y-4">
                {submissions.map((sub) => (
                  <div
                    key={sub.id}
                    className={`p-5 rounded-2xl border transition-all ${
                      sub.status === 'PENDING_REVIEW'
                        ? 'bg-gradient-to-r from-indigo-950/40 to-[#12192f] border-indigo-500/40 shadow-lg shadow-indigo-950/30'
                        : 'bg-[#12192f]/40 border-white/5 opacity-85 hover:opacity-100'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white text-sm">{sub.studentName}</span>
                          <span className="text-xs text-slate-400">({sub.studentEmail})</span>
                        </div>
                        <p className="text-xs font-semibold text-indigo-300 mt-1">{sub.assignmentTitle}</p>
                        <p className="text-[11px] text-slate-400 mt-0.5">Thơi gian nộp: {sub.submittedAt}</p>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <a
                          href={sub.driveFileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary text-xs py-2 px-3.5"
                          title="Xem tệp nộp bài trên Google Drive"
                        >
                          <ExternalLink className="w-3.5 h-3.5 text-indigo-400" />
                          <span>Google Drive</span>
                        </a>

                        {sub.status === 'PENDING_REVIEW' ? (
                          <button
                            onClick={() => {
                              setSelectedSubmission(sub);
                              setGradeScore(92);
                              setGradeFeedback('Bài làm xuất sắc! Cấu trúc logic bài tập đáp ứng đầy đủ yêu cầu của Chuyên gia.');
                            }}
                            className="btn-primary text-xs py-2 px-4 shadow-md"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Chấm bài</span>
                          </button>
                        ) : (
                          <div className="text-right">
                            <span className="badge badge-emerald font-black text-sm">{sub.score}/100 đ</span>
                            <p className="text-[10px] text-slate-400 mt-0.5">Đã gửi nhận xét</p>
                          </div>
                        )}
                      </div>
                    </div>

                    {sub.feedback && (
                      <div className="mt-3.5 p-3 rounded-xl bg-black/40 border border-white/5 text-xs text-slate-300">
                        <span className="text-indigo-400 font-semibold">Nhận xét Chuyên gia: </span>
                        {sub.feedback}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Ecosystem Hub */}
          <div className="glass-panel p-6 bg-gradient-to-br from-indigo-950/40 via-purple-950/20 to-cyan-950/40 border-indigo-500/30">
            <h3 className="text-sm font-bold text-white mb-1 flex items-center gap-2 font-heading">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span>Tác Vụ Tự Động Hóa Google Ecosystem</span>
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Kích hoạt phát email hàng loạt qua Gmail API, tạo phòng họp Google Meet và xem thư mục tài liệu Google Drive.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                onClick={() => {
                  setRecipientEmail(students.map(s => s.email).join(', '));
                  setEmailSubject('[VISIA Bootcamp] Nhắc nhở nộp bài tập chuẩn bị cho Live Session');
                  setEmailContent('<p>Chào các bạn học viên,</p><p>Hạn nộp bài tập Module 2 đang đến gần. Vui lòng nộp file qua link Google Drive trước 18:00 hôm nay!</p>');
                  setIsGmailModalOpen(true);
                }}
                className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-rose-500/40 text-left transition-all group"
              >
                <Mail className="w-6 h-6 text-rose-400 mb-2 group-hover:scale-110 transition-transform" />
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
                className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-emerald-500/40 text-left transition-all group"
              >
                <Video className="w-6 h-6 text-emerald-400 mb-2 group-hover:scale-110 transition-transform" />
                <h4 className="text-xs font-bold text-white">Tạo Google Meet</h4>
                <p className="text-[11px] text-slate-400 mt-0.5">Khởi tạo ngay link họp trực tuyến</p>
              </button>

              <a
                href={courseInfo.driveFolderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-cyan-500/40 text-left transition-all group block"
              >
                <GraduationCap className="w-6 h-6 text-cyan-400 mb-2 group-hover:scale-110 transition-transform" />
                <h4 className="text-xs font-bold text-white">Google Drive Hub</h4>
                <p className="text-[11px] text-slate-400 mt-0.5">Thư mục bài giảng & tài nguyên</p>
              </a>
            </div>
          </div>

        </div>

        {/* Right 5 Cols: Student Roster Matrix & Filter */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="glass-panel p-6 sm:p-7">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-white font-heading">Danh Sách Học Viên</h3>
                <p className="text-xs text-slate-400">{students.length} Học viên đăng ký chính thức</p>
              </div>
              <span className="badge badge-indigo">{filteredStudents.length} Hiển thị</span>
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-4 text-xs border-b border-white/5">
              <button
                onClick={() => setStudentFilter('ALL')}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                  studentFilter === 'ALL'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white/5 text-slate-400 hover:text-white'
                }`}
              >
                Tất cả ({students.length})
              </button>
              <button
                onClick={() => setStudentFilter('ACTIVE')}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                  studentFilter === 'ACTIVE'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white/5 text-slate-400 hover:text-white'
                }`}
              >
                Tích cực ({activeStudents})
              </button>
              <button
                onClick={() => setStudentFilter('NEED_SUPPORT')}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                  studentFilter === 'NEED_SUPPORT'
                    ? 'bg-rose-600 text-white'
                    : 'bg-white/5 text-slate-400 hover:text-white'
                }`}
              >
                Cần hỗ trợ ({supportStudents})
              </button>
            </div>

            {/* Search Input */}
            <div className="relative mb-4">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Tìm kiếm theo tên hoặc email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="glass-input text-xs pl-10"
              />
            </div>

            {/* Student List */}
            <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
              {filteredStudents.map((std) => (
                <div
                  key={std.id}
                  className="p-3.5 rounded-2xl bg-[#12192f]/60 border border-white/5 hover:border-indigo-500/40 transition-all flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={std.avatar}
                      alt={std.name}
                      className="w-10 h-10 rounded-xl object-cover border border-white/10 group-hover:scale-105 transition-transform"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white group-hover:text-indigo-300 transition-colors">
                          {std.name}
                        </span>
                        {std.role === 'TEAM_LEAD' && (
                          <span className="badge badge-amber text-[10px] py-0 px-1.5">Trưởng nhóm</span>
                        )}
                        {std.status === 'NEED_SUPPORT' && (
                          <span className="badge badge-rose text-[10px] py-0 px-1.5">Hỗ trợ</span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-400">{std.email}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <div className="text-right">
                      <span className="text-xs font-bold text-indigo-300">{std.scoreAvg} đ</span>
                      <p className="text-[10px] text-slate-400">{std.attendanceRate}% tham gia</p>
                    </div>

                    <button
                      onClick={() => openMailModalForStudent(std)}
                      className="p-2 rounded-xl bg-white/5 hover:bg-rose-500/20 hover:text-rose-300 text-slate-400 transition-all"
                      title="Gửi Email Gmail cá nhân hóa"
                    >
                      <Mail className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>

      {/* Evaluation Grading Modal */}
      {selectedSubmission && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-panel max-w-lg w-full p-6 sm:p-8 animate-fade-in border-indigo-500/40">
            <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
              <h3 className="text-lg font-bold text-white font-heading">Đánh Giá & Chấm Bài Học Viên</h3>
              <button
                onClick={() => setSelectedSubmission(null)}
                className="text-slate-400 hover:text-white text-xs font-bold"
              >
                Đóng ✕
              </button>
            </div>

            <p className="text-xs text-slate-300 mb-4">
              Học viên: <strong className="text-white">{selectedSubmission.studentName}</strong> ({selectedSubmission.studentEmail})
            </p>

            <form onSubmit={handleGradeSubmit} className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-slate-300">
                    Điểm số đánh giá
                  </label>
                  <span className="text-sm font-black text-indigo-400">{gradeScore}/100 đ</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={gradeScore}
                  onChange={(e) => setGradeScore(Number(e.target.value))}
                  className="w-full accent-indigo-500 bg-slate-800 rounded-lg cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Nhận xét chuyên sâu từ Chuyên gia VISIA
                </label>
                <textarea
                  rows={4}
                  value={gradeFeedback}
                  onChange={(e) => setGradeFeedback(e.target.value)}
                  className="glass-input text-xs"
                  placeholder="Điểm mạnh, lỗi cần khắc phục và định hướng ứng dụng..."
                  required
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="notifyGmail"
                  checked={notifyViaGmail}
                  onChange={(e) => setNotifyViaGmail(e.target.checked)}
                  className="rounded border-white/20 bg-slate-900 text-indigo-600 focus:ring-indigo-500 w-4 h-4"
                />
                <label htmlFor="notifyGmail" className="text-xs text-slate-300 font-medium">
                  Tự động phát thông báo kết quả chấm bài qua Gmail API
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3">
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
                  {isSubmittingGrade ? 'Đang lưu...' : 'Lưu Điểm & Gửi Email'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Gmail Custom Mailer Modal */}
      {isGmailModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-panel max-w-xl w-full p-6 sm:p-8 animate-fade-in border-rose-500/40">
            <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-rose-400" />
                <h3 className="text-lg font-bold text-white font-heading">Trình Gửi Gmail Tự Động Apps Script</h3>
              </div>
              <button
                onClick={() => setIsGmailModalOpen(false)}
                className="text-slate-400 hover:text-white text-xs font-bold"
              >
                Đóng ✕
              </button>
            </div>

            <form onSubmit={handleSendCustomEmail} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Địa chỉ Email người nhận
                </label>
                <input
                  type="text"
                  value={recipientEmail}
                  onChange={(e) => setRecipientEmail(e.target.value)}
                  placeholder="Email học viên hoặc danh sách email phân cách bởi dấu phẩy..."
                  className="glass-input text-xs"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Tiêu đề Email (Subject)
                </label>
                <input
                  type="text"
                  value={emailSubject}
                  onChange={(e) => setEmailSubject(e.target.value)}
                  className="glass-input text-xs"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Nội dung Email (Định dạng HTML)
                </label>
                <textarea
                  rows={6}
                  value={emailContent}
                  onChange={(e) => setEmailContent(e.target.value)}
                  className="glass-input font-mono text-xs"
                  required
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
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
                  <span>{isSendingEmail ? 'Đang gửi qua Gmail API...' : 'Phát Email Ngay'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
