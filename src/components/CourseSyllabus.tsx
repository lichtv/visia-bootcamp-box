import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  FileText,
  Video,
  ChevronRight,
  ExternalLink,
  Upload,
  Sparkles,
  PlayCircle,
  GraduationCap
} from 'lucide-react';
import { CourseInfo, Module, Lesson } from '../data/mockVisiaBootcampData';

interface CourseSyllabusProps {
  courseInfo: CourseInfo;
  modules: Module[];
}

export const CourseSyllabus: React.FC<CourseSyllabusProps> = ({
  courseInfo,
  modules
}) => {
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState<boolean>(false);
  const [driveFileUrl, setDriveFileUrl] = useState<string>('');
  const [submitSuccess, setSubmitSuccess] = useState<boolean>(false);

  const totalLessons = modules.reduce((acc, m) => acc + m.lessons.length, 0);

  const handleSubmitHomework = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitSuccess(true);
    setTimeout(() => {
      setSubmitSuccess(false);
      setIsSubmitModalOpen(false);
      setDriveFileUrl('');
    }, 2000);
  };

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      
      {/* Hero Banner */}
      <div className="glass-panel p-6 sm:p-10 bg-gradient-to-r from-indigo-950/80 via-[#0e1326] to-purple-950/80 border-indigo-500/40 relative overflow-hidden shimmer-border">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3 max-w-2xl">
            <span className="badge badge-indigo">Lộ Trình Đào Tạo VISIA Bootcamp</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
              {courseInfo.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              {courseInfo.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-2">
              <span className="flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-indigo-400" />
                {modules.length} Modules • {totalLessons} Bài học thực chiến
              </span>
              <span className="flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-cyan-400" />
                Google Classroom: <strong className="text-white font-mono">{courseInfo.classroomCode}</strong>
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3 shrink-0">
            <a
              href={courseInfo.driveFolderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-xs py-2.5 px-5 justify-center shadow-lg"
            >
              <ExternalLink className="w-4 h-4 text-indigo-400" />
              <span>Thư Mục Bài Giảng Google Drive</span>
            </a>

            <a
              href={courseInfo.defaultMeetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-meet text-xs py-2.5 px-5 justify-center shadow-lg"
            >
              <Video className="w-4 h-4" />
              <span>Phòng Google Meet Trực Tuyến</span>
            </a>
          </div>
        </div>
      </div>

      {/* Curriculum Modules Cards */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white font-heading">Danh Mục Modules & Bài Học</h3>
            <p className="text-xs text-slate-400">Nhấn vào từng bài học để mở tài nguyên Google Drive / Slides và nộp bài tập</p>
          </div>
        </div>

        {modules.map((mod, modIdx) => (
          <div key={mod.id} className="glass-panel p-6 sm:p-7 border-white/10 hover:border-indigo-500/30 transition-all">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-4 border-b border-white/10">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-indigo-500/20 text-indigo-400 font-black text-xs flex items-center justify-center border border-indigo-500/30">
                    0{modIdx + 1}
                  </span>
                  <h4 className="text-lg font-bold text-white font-heading">{mod.title}</h4>
                </div>
                <p className="text-xs text-slate-400 mt-1 pl-9">{mod.description}</p>
              </div>
              <span className={`badge shrink-0 self-start sm:self-center ${
                mod.status === 'COMPLETED' ? 'badge-emerald' : mod.status === 'IN_PROGRESS' ? 'badge-cyan' : 'badge-amber'
              }`}>
                {mod.status === 'COMPLETED' ? 'Đã hoàn thành' : mod.status === 'IN_PROGRESS' ? 'Đang diễn ra' : 'Sắp ra mắt'}
              </span>
            </div>

            {/* Lesson List */}
            <div className="space-y-3">
              {mod.lessons.map((les) => (
                <div
                  key={les.id}
                  onClick={() => setSelectedLesson(les)}
                  className="p-4 rounded-2xl bg-[#12192f]/60 border border-white/5 hover:border-indigo-500/40 hover:bg-[#12192f] cursor-pointer transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 group"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 group-hover:scale-105 transition-transform shrink-0">
                      {les.type === 'LIVE_MASTERCLASS' ? (
                        <Video className="w-5 h-5 text-emerald-400" />
                      ) : les.type === 'HANDS_ON' ? (
                        <Sparkles className="w-5 h-5 text-cyan-400" />
                      ) : (
                        <BookOpen className="w-5 h-5 text-indigo-400" />
                      )}
                    </div>

                    <div>
                      <h5 className="text-sm font-bold text-white group-hover:text-indigo-300 transition-colors">
                        {les.title}
                      </h5>
                      <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400 mt-1">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-slate-500" />
                          {les.durationMinutes} phút
                        </span>
                        {les.assignmentTitle && (
                          <span className="text-amber-400 font-semibold flex items-center gap-1">
                            <FileText className="w-3 h-3" />
                            Hạn nộp: {les.assignmentDueDate}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end md:self-center">
                    {les.slideUrl && (
                      <span className="badge badge-indigo text-[10px]">Slides</span>
                    )}
                    {les.recordingUrl && (
                      <span className="badge badge-emerald text-[10px]">Video Rec</span>
                    )}
                    <button className="p-2 rounded-xl bg-white/5 group-hover:bg-indigo-600 text-slate-300 group-hover:text-white transition-all">
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Lesson Detail Modal */}
      {selectedLesson && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-panel max-w-2xl w-full p-6 sm:p-8 animate-fade-in max-h-[90vh] overflow-y-auto border-indigo-500/40">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
              <div>
                <span className="badge badge-indigo">{selectedLesson.type}</span>
                <h3 className="text-xl font-bold text-white font-heading mt-1">{selectedLesson.title}</h3>
              </div>
              <button
                onClick={() => setSelectedLesson(null)}
                className="text-slate-400 hover:text-white text-xs font-bold"
              >
                Đóng ✕
              </button>
            </div>

            <div className="space-y-5 text-xs sm:text-sm text-slate-300">
              <div className="whitespace-pre-line bg-black/40 p-4 sm:p-5 rounded-2xl border border-white/5 font-sans leading-relaxed">
                {selectedLesson.contentMarkdown}
              </div>

              {/* Resource Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {selectedLesson.slideUrl && (
                  <a
                    href={selectedLesson.slideUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary text-xs justify-center py-2.5"
                  >
                    <FileText className="w-4 h-4 text-indigo-400" />
                    <span>Xem Google Presentation Slides</span>
                  </a>
                )}
                {selectedLesson.recordingUrl && (
                  <a
                    href={selectedLesson.recordingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary text-xs justify-center py-2.5"
                  >
                    <PlayCircle className="w-4 h-4 text-emerald-400" />
                    <span>Xem Video Recording (Google Drive)</span>
                  </a>
                )}
              </div>

              {/* Assignment Box */}
              {selectedLesson.assignmentTitle && (
                <div className="mt-6 p-5 rounded-2xl bg-gradient-to-r from-indigo-950/60 to-purple-950/50 border border-indigo-500/30">
                  <h4 className="text-sm font-bold text-indigo-300 mb-1 font-heading">
                    {selectedLesson.assignmentTitle}
                  </h4>
                  <p className="text-xs text-slate-400 mb-4">
                    Hạn nộp bài: <strong className="text-amber-400 font-bold">{selectedLesson.assignmentDueDate}</strong>
                  </p>

                  <button
                    onClick={() => setIsSubmitModalOpen(true)}
                    className="btn-primary text-xs py-2.5 px-5 shadow-lg"
                  >
                    <Upload className="w-4 h-4" />
                    <span>Nộp Tệp Bài Tập Qua Google Drive</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Homework Submission Modal */}
      {isSubmitModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-panel max-w-md w-full p-6 sm:p-8 animate-fade-in border-indigo-500/40">
            <h3 className="text-lg font-bold text-white font-heading mb-2">Nộp Bài Tập Học Viên</h3>
            <p className="text-xs text-slate-400 mb-5">
              Dán đường dẫn tệp Google Drive / Docs / Sheet đã mở quyền truy cập cho Chuyên gia VISIA.
            </p>

            {submitSuccess ? (
              <div className="p-5 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-bold text-center py-6">
                ✓ Nộp bài tập thành công! Kết quả đã ghi nhận vào Google Sheet.
              </div>
            ) : (
              <form onSubmit={handleSubmitHomework} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Google Drive File Link
                  </label>
                  <input
                    type="url"
                    value={driveFileUrl}
                    onChange={(e) => setDriveFileUrl(e.target.value)}
                    placeholder="https://drive.google.com/file/d/..."
                    className="glass-input text-xs"
                    required
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsSubmitModalOpen(false)}
                    className="btn-secondary text-xs"
                  >
                    Hủy
                  </button>
                  <button type="submit" className="btn-primary text-xs">
                    Xác Nhận Nộp Bài
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
