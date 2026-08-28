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
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', paddingBottom: '3rem' }}>
      
      {/* Hero Banner */}
      <div className="hero-section">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div>
            <span className="badge badge-indigo" style={{ marginBottom: '0.75rem' }}>LỘ TRÌNH ĐÀO TẠO VISIA BOOTCAMP</span>
            <h2 style={{ fontSize: '2.25rem', fontWeight: 900, fontFamily: 'Outfit', color: '#ffffff', marginBottom: '0.5rem' }}>
              {courseInfo.title}
            </h2>
            <p style={{ fontSize: '0.95rem', color: '#cbd5e1', maxWidth: '650px', marginBottom: '1rem' }}>
              {courseInfo.tagline}
            </p>

            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', fontSize: '0.8rem', color: '#94a3b8' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <BookOpen size={16} style={{ color: '#818cf8' }} />
                {modules.length} Modules • {totalLessons} Bài học thực chiến
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <GraduationCap size={16} style={{ color: '#06b6d4' }} />
                Classroom Code: <strong style={{ color: '#ffffff', fontFamily: 'JetBrains Mono' }}>{courseInfo.classroomCode}</strong>
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <a href={courseInfo.driveFolderUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              <ExternalLink size={16} style={{ color: '#818cf8' }} />
              <span>Thư Mục Google Drive</span>
            </a>

            <a href={courseInfo.defaultMeetUrl} target="_blank" rel="noopener noreferrer" className="btn btn-meet">
              <Video size={16} />
              <span>Phòng Google Meet</span>
            </a>
          </div>
        </div>
      </div>

      {/* Modules List */}
      <div>
        <h3 style={{ fontSize: '1.35rem', fontWeight: 800, fontFamily: 'Outfit', marginBottom: '1.25rem' }}>
          Danh Mục Modules & Bài Học
        </h3>

        {modules.map((mod, modIdx) => (
          <div key={mod.id} className="module-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span style={{ width: '32px', height: '32px', borderRadius: '10px', background: 'rgba(99, 102, 241, 0.2)', color: '#818cf8', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem' }}>
                    0{modIdx + 1}
                  </span>
                  <h4 style={{ fontSize: '1.15rem', fontWeight: 800, fontFamily: 'Outfit' }}>{mod.title}</h4>
                </div>
                <p style={{ fontSize: '0.825rem', color: '#94a3b8', marginTop: '0.35rem', paddingLeft: '2.5rem' }}>{mod.description}</p>
              </div>

              <span className={`badge ${mod.status === 'COMPLETED' ? 'badge-emerald' : mod.status === 'IN_PROGRESS' ? 'badge-cyan' : 'badge-amber'}`}>
                {mod.status === 'COMPLETED' ? 'Đã hoàn thành' : mod.status === 'IN_PROGRESS' ? 'Đang diễn ra' : 'Sắp ra mắt'}
              </span>
            </div>

            {/* Lessons */}
            <div>
              {mod.lessons.map((les) => (
                <div key={les.id} onClick={() => setSelectedLesson(les)} className="lesson-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: 'rgba(99, 102, 241, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#818cf8' }}>
                      {les.type === 'LIVE_MASTERCLASS' ? <Video size={20} style={{ color: '#10b981' }} /> : <BookOpen size={20} />}
                    </div>

                    <div>
                      <strong style={{ fontSize: '0.9rem', color: '#ffffff' }}>{les.title}</strong>
                      <div style={{ display: 'flex', gap: '1rem', fontSize: '0.75rem', color: '#94a3b8', marginTop: '0.2rem' }}>
                        <span><Clock size={12} style={{ display: 'inline', marginRight: '3px' }} />{les.durationMinutes} phút</span>
                        {les.assignmentTitle && <span style={{ color: '#fcd34d', fontWeight: 600 }}>Hạn nộp: {les.assignmentDueDate}</span>}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {les.slideUrl && <span className="badge badge-indigo">Slides</span>}
                    {les.recordingUrl && <span className="badge badge-emerald">Video Rec</span>}
                    <button style={{ background: 'rgba(255,255,255,0.06)', border: 'none', color: '#ffffff', padding: '0.5rem', borderRadius: '10px', cursor: 'pointer' }}>
                      <ChevronRight size={16} />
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
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '680px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', paddingBottom: '0.75rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <div>
                <span className="badge badge-indigo">{selectedLesson.type}</span>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginTop: '0.35rem' }}>{selectedLesson.title}</h3>
              </div>
              <button onClick={() => setSelectedLesson(null)} style={{ background: 'none', border: 'none', color: '#94a3b8', fontSize: '0.9rem', cursor: 'pointer' }}>Đóng ✕</button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', fontSize: '0.875rem', color: '#cbd5e1' }}>
              <div style={{ background: 'rgba(0,0,0,0.4)', padding: '1.25rem', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', whiteSpace: 'pre-line', lineHeight: 1.6 }}>
                {selectedLesson.contentMarkdown}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem' }}>
                {selectedLesson.slideUrl && (
                  <a href={selectedLesson.slideUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ justifyContent: 'center' }}>
                    <FileText size={16} style={{ color: '#818cf8' }} />
                    <span>Xem Slides (Google Docs)</span>
                  </a>
                )}
                {selectedLesson.recordingUrl && (
                  <a href={selectedLesson.recordingUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ justifyContent: 'center' }}>
                    <PlayCircle size={16} style={{ color: '#10b981' }} />
                    <span>Xem Video Recording (Drive)</span>
                  </a>
                )}
              </div>

              {selectedLesson.assignmentTitle && (
                <div style={{ background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(168, 85, 247, 0.1) 100%)', border: '1px solid rgba(99, 102, 241, 0.3)', padding: '1.25rem', borderRadius: '16px' }}>
                  <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#a5b4fc', marginBottom: '0.25rem' }}>{selectedLesson.assignmentTitle}</h4>
                  <p style={{ fontSize: '0.8rem', color: '#94a3b8', marginBottom: '1rem' }}>Hạn nộp: <strong style={{ color: '#fcd34d' }}>{selectedLesson.assignmentDueDate}</strong></p>

                  <button onClick={() => setIsSubmitModalOpen(true)} className="btn btn-primary">
                    <Upload size={16} />
                    <span>Nộp Bài Tập Qua Google Drive</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Submission Link Modal */}
      {isSubmitModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '0.5rem' }}>Nộp Bài Tập Học Viên</h3>
            <p style={{ fontSize: '0.825rem', color: '#94a3b8', marginBottom: '1.25rem' }}>
              Dán đường dẫn tệp Google Drive / Docs / Sheet đã mở quyền cho Chuyên gia VISIA.
            </p>

            {submitSuccess ? (
              <div style={{ background: 'rgba(16, 185, 129, 0.2)', border: '1px solid rgba(16, 185, 129, 0.4)', color: '#6ee7b7', padding: '1.5rem', borderRadius: '16px', textAlign: 'center', fontWeight: 700, fontSize: '0.85rem' }}>
                ✓ Nộp bài tập thành công! Kết quả đã lưu vào Google Sheet.
              </div>
            ) : (
              <form onSubmit={handleSubmitHomework} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <label style={{ fontSize: '0.85rem', display: 'block', marginBottom: '0.4rem' }}>Google Drive File URL</label>
                  <input
                    type="url"
                    value={driveFileUrl}
                    onChange={(e) => setDriveFileUrl(e.target.value)}
                    placeholder="https://drive.google.com/file/d/..."
                    className="glass-input"
                    required
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
                  <button type="button" onClick={() => setIsSubmitModalOpen(false)} className="btn btn-secondary">Hủy</button>
                  <button type="submit" className="btn btn-primary">Xác Nhận Nộp Bài</button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
