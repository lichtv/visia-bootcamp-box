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
      
      {/* Course Hero & Introduction */}
      <div className="glass-panel p-6 md:p-8 bg-gradient-to-r from-indigo-950/70 via-[#131b2e] to-purple-950/70 border-indigo-500/30">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="badge badge-indigo">Lộ trình Đào tạo VISIA Bootcamp</span>
            <h2 className="text-2xl md:text-3xl font-bold text-white font-heading">
              {courseInfo.title}
            </h2>
            <p className="text-xs md:text-sm text-slate-300">
              {courseInfo.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-2">
              <span className="flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5 text-indigo-400" />
                {modules.length} Modules • {totalLessons} Bài học thực chiến
              </span>
              <span className="flex items-center gap-1">
                <GraduationCap className="w-3.5 h-3.5 text-cyan-400" />
                Classroom Code: <strong className="text-white font-mono">{courseInfo.classroomCode}</strong>
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2 shrink-0">
            <a
              href={courseInfo.driveFolderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-xs py-2 px-4 justify-center"
            >
              <ExternalLink className="w-4 h-4 text-indigo-400" />
              <span>Thư mục Bài giảng Google Drive</span>
            </a>

            <a
              href={courseInfo.defaultMeetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-meet text-xs py-2 px-4 justify-center"
            >
              <Video className="w-4 h-4" />
              <span>Phòng Học Trực Tuyến Google Meet</span>
            </a>
          </div>
        </div>
      </div>

      {/* Curriculum Modules Accordion / Cards */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-white font-heading">Danh mục Modules & Nội dung Đào tạo</h3>
          <span className="text-xs text-slate-400">Click vào bài học để xem chi tiết & nộp bài</span>
        </div>

        {modules.map((mod, modIdx) => (
          <div key={mod.id} className="glass-panel p-6 border-white/10 hover:border-indigo-500/30 transition-all">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-white/5">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-indigo-400">0{modIdx + 1}</span>
                  <h4 className="text-lg font-bold text-white">{mod.title}</h4>
                </div>
                <p className="text-xs text-slate-400 mt-1">{mod.description}</p>
              </div>
              <span className={`badge shrink-0 ${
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
                  className="p-4 rounded-xl bg-[#131b2e]/60 border border-white/5 hover:border-indigo-500/40 hover:bg-[#131b2e] cursor-pointer transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:scale-105 transition-transform">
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
                      <div className="flex items-center gap-3 text-[11px] text-slate-400 mt-0.5">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-slate-500" />
                          {les.durationMinutes} phút
                        </span>
                        {les.assignmentTitle && (
                          <span className="text-amber-400 font-medium flex items-center gap-1">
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
                    <button className="p-1.5 rounded-lg bg-white/5 group-hover:bg-indigo-600 text-slate-300 group-hover:text-white transition-all">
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
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel max-w-2xl w-full p-6 md:p-8 animate-fade-in max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
              <div>
                <span className="badge badge-indigo">{selectedLesson.type}</span>
                <h3 className="text-xl font-bold text-white mt-1">{selectedLesson.title}</h3>
              </div>
              <button
                onClick={() => setSelectedLesson(null)}
                className="text-slate-400 hover:text-white text-xs font-semibold"
              >
                Đóng ✕
              </button>
            </div>

            <div className="prose prose-invert max-w-none text-xs md:text-sm text-slate-300 space-y-4">
              <div className="whitespace-pre-line bg-black/30 p-4 rounded-xl border border-white/5">
                {selectedLesson.contentMarkdown}
              </div>

              {/* Resources & Slides Links */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {selectedLesson.slideUrl && (
                  <a
                    href={selectedLesson.slideUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary text-xs justify-center"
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
                    className="btn-secondary text-xs justify-center"
                  >
                    <PlayCircle className="w-4 h-4 text-emerald-400" />
                    <span>Xem Video Recording (Google Drive)</span>
                  </a>
                )}
              </div>

              {/* Assignment Box */}
              {selectedLesson.assignmentTitle && (
                <div className="mt-6 p-4 rounded-xl bg-indigo-950/40 border border-indigo-500/30">
                  <h4 className="text-sm font-bold text-indigo-300 mb-1">
                    {selectedLesson.assignmentTitle}
                  </h4>
                  <p className="text-xs text-slate-400 mb-3">
                    Hạn nộp: <strong className="text-amber-400">{selectedLesson.assignmentDueDate}</strong>
                  </p>

                  <button
                    onClick={() => setIsSubmitModalOpen(true)}
                    className="btn-primary text-xs py-2 px-4"
                  >
                    <Upload className="w-4 h-4" />
                    <span>Nộp Bài tập qua Google Drive</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Submit Homework Link Modal */}
      {isSubmitModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel max-w-md w-full p-6 animate-fade-in">
            <h3 className="text-lg font-bold text-white mb-2">Nộp Bài tập Bootcamp</h3>
            <p className="text-xs text-slate-400 mb-4">
              Dán đường dẫn tệp Google Drive / Docs / Sheet đã phân quyền cho Ban điều phối VISIA.
            </p>

            {submitSuccess ? (
              <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-semibold text-center py-6">
                ✓ Nộp bài tập thành công! Kết quả đã gửi tới Google Sheet.
              </div>
            ) : (
              <form onSubmit={handleSubmitHomework} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Google Drive File URL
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

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsSubmitModalOpen(false)}
                    className="btn-secondary text-xs"
                  >
                    Hủy
                  </button>
                  <button type="submit" className="btn-primary text-xs">
                    Xác nhận Nộp Bài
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
