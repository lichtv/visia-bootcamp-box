import React, { useState, useEffect } from 'react';
import {
  Video,
  Clock,
  Play,
  Pause,
  RotateCcw,
  CheckSquare,
  Square,
  ExternalLink,
  Users,
  FileText,
  Sparkles,
  Mic
} from 'lucide-react';
import { LiveSession } from '../data/mockVisiaBootcampData';

interface LiveSessionRunnerProps {
  sessions: LiveSession[];
  defaultMeetUrl: string;
}

export const LiveSessionRunner: React.FC<LiveSessionRunnerProps> = ({
  sessions,
  defaultMeetUrl
}) => {
  const currentSession = sessions[0] || {
    id: 'demo-live',
    title: 'Live Masterclass 03: Tích hợp Google Workspace & Auto-Gmail Workflows',
    startTime: '19:30',
    endTime: '21:30',
    meetUrl: defaultMeetUrl,
    speaker: 'Chuyên gia VISIA - Lê Trần Vũ',
    status: 'LIVE_NOW',
    agenda: [
      '19:30 - 19:45: Check-in, giao lưu và giải đáp thắc mắc tuần trước',
      '19:45 - 20:45: Hướng dẫn kỹ thuật thiết kế Google Sheet + Apps Script + Gmail API',
      '20:45 - 21:15: Thực hành chia nhóm Breakout Room dựng hệ thống tự động hóa',
      '21:15 - 21:30: Q&A và Giao bài tập cá nhân Module 2'
    ]
  };

  const [timerSeconds, setTimerSeconds] = useState<number>(25 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [completedAgenda, setCompletedAgenda] = useState<number[]>([]);
  const [liveNotes, setLiveNotes] = useState<string>('');

  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev - 1);
      }, 1000);
    } else if (timerSeconds === 0) {
      setIsTimerRunning(false);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timerSeconds]);

  const formatTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleAgendaItem = (idx: number) => {
    if (completedAgenda.includes(idx)) {
      setCompletedAgenda(completedAgenda.filter((i) => i !== idx));
    } else {
      setCompletedAgenda([...completedAgenda, idx]);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', paddingBottom: '3rem' }}>
      
      {/* Stage Hero Banner */}
      <div className="live-stage-hero">
        <div style={{ maxWidth: '650px' }}>
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
            <span className="badge badge-emerald">● TRỰC TIẾP LIVE MASTERCLASS</span>
            <span className="badge badge-indigo">
              <Mic size={14} />
              <span>{currentSession.speaker}</span>
            </span>
          </div>

          <h2 style={{ fontSize: '2rem', fontWeight: 900, fontFamily: 'Outfit', color: '#ffffff', lineHeight: 1.2 }}>
            {currentSession.title}
          </h2>
          <p style={{ fontSize: '0.9rem', color: '#cbd5e1', marginTop: '0.5rem' }}>
            Sân khấu điều hành trực tiếp dành cho Chuyên gia: Đếm giờ thực hành, quản lý kịch bản buổi học và phát Google Meet link tức thì.
          </p>
        </div>

        <div>
          <a
            href={currentSession.meetUrl || defaultMeetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-meet"
            style={{ padding: '1rem 1.75rem', fontSize: '1rem' }}
          >
            <Video size={20} />
            <span>VÀO PHÒNG GOOGLE MEET</span>
            <ExternalLink size={16} style={{ opacity: 0.8 }} />
          </a>
        </div>
      </div>

      {/* Main Grid */}
      <div className="dashboard-main-grid">
        
        {/* Left Column */}
        <div>
          {/* Practice Timer */}
          <div className="glass-panel" style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, fontFamily: 'Outfit', marginBottom: '0.25rem' }}>
              Bộ Đếm Thời Gian Thực Hành (Practice Timer)
            </h3>
            <p style={{ fontSize: '0.8rem', color: '#94a3b8', marginBottom: '1.25rem' }}>
              Điều phối nhịp độ thảo luận nhóm của học viên
            </p>

            <div className="timer-box">
              <div className="timer-display">{formatTime(timerSeconds)}</div>

              <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', marginTop: '1.5rem', flexWrap: 'wrap' }}>
                <button
                  onClick={() => setIsTimerRunning(!isTimerRunning)}
                  className="btn btn-primary"
                  style={{ background: isTimerRunning ? '#d97706' : '' }}
                >
                  {isTimerRunning ? <Pause size={16} /> : <Play size={16} />}
                  <span>{isTimerRunning ? 'Tạm dừng' : 'Bắt đầu đếm'}</span>
                </button>

                <button
                  onClick={() => {
                    setIsTimerRunning(false);
                    setTimerSeconds(25 * 60);
                  }}
                  className="btn btn-secondary"
                >
                  <RotateCcw size={16} />
                  <span>Đặt lại (25p)</span>
                </button>

                <div style={{ display: 'flex', gap: '0.35rem' }}>
                  <button onClick={() => setTimerSeconds(5 * 60)} className="btn btn-secondary" style={{ padding: '0.5rem 0.75rem', fontSize: '0.75rem' }}>5p</button>
                  <button onClick={() => setTimerSeconds(15 * 60)} className="btn btn-secondary" style={{ padding: '0.5rem 0.75rem', fontSize: '0.75rem' }}>15p</button>
                  <button onClick={() => setTimerSeconds(30 * 60)} className="btn btn-secondary" style={{ padding: '0.5rem 0.75rem', fontSize: '0.75rem' }}>30p</button>
                </div>
              </div>
            </div>
          </div>

          {/* Agenda Checklist */}
          <div className="glass-panel">
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, fontFamily: 'Outfit', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CheckSquare size={18} style={{ color: '#6366f1' }} />
              <span>Kịch Bản Agenda Buổi Học (Live Checklist)</span>
            </h3>

            <div>
              {currentSession.agenda.map((item, idx) => {
                const isDone = completedAgenda.includes(idx);
                return (
                  <div
                    key={idx}
                    onClick={() => toggleAgendaItem(idx)}
                    style={{
                      padding: '1rem',
                      borderRadius: '14px',
                      border: '1px solid rgba(255,255,255,0.08)',
                      background: isDone ? 'rgba(16, 185, 129, 0.1)' : 'rgba(12, 17, 34, 0.6)',
                      marginBottom: '0.75rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      color: isDone ? '#94a3b8' : '#ffffff',
                      textDecoration: isDone ? 'line-through' : 'none'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.875rem' }}>
                      {isDone ? <CheckSquare size={18} style={{ color: '#10b981' }} /> : <Square size={18} style={{ color: '#64748b' }} />}
                      <span>{item}</span>
                    </div>
                    {isDone && <span className="badge badge-emerald" style={{ fontSize: '0.65rem' }}>Đã xong</span>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div>
          {/* Notes */}
          <div className="glass-panel" style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, fontFamily: 'Outfit', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FileText size={16} style={{ color: '#06b6d4' }} />
              <span>Sổ Tay Ghi Chú Trực Tiếp</span>
            </h3>
            <p style={{ fontSize: '0.775rem', color: '#94a3b8', marginBottom: '0.85rem' }}>
              Lưu lại thắc mắc của học viên và các nhắc nhở sau buổi học.
            </p>
            <textarea
              rows={8}
              value={liveNotes}
              onChange={(e) => setLiveNotes(e.target.value)}
              placeholder="Ghi chú trực tiếp trong quá trình điều phối tại đây..."
              className="glass-input"
              style={{ fontSize: '0.8rem' }}
            />
          </div>

          {/* Breakout Allocator */}
          <div className="glass-panel" style={{ background: 'linear-gradient(180deg, rgba(99, 102, 241, 0.1) 0%, rgba(12, 17, 34, 0.7) 100%)' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, fontFamily: 'Outfit', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Users size={16} style={{ color: '#6366f1' }} />
              <span>Phân Chia Nhóm Google Meet Breakout</span>
            </h3>
            <p style={{ fontSize: '0.775rem', color: '#94a3b8', marginBottom: '1rem' }}>
              Phân bổ 28 học viên vào 4 nhóm làm bài tập thực hành.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div style={{ padding: '0.75rem 1rem', background: 'rgba(255,255,255,0.04)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.825rem' }}>
                <strong>Nhóm 1 (Tối ưu Prompt)</strong>
                <span className="badge badge-indigo">7 Học viên</span>
              </div>
              <div style={{ padding: '0.75rem 1rem', background: 'rgba(255,255,255,0.04)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.825rem' }}>
                <strong>Nhóm 2 (Google Sheets GAS)</strong>
                <span className="badge badge-indigo">7 Học viên</span>
              </div>
              <div style={{ padding: '0.75rem 1rem', background: 'rgba(255,255,255,0.04)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.825rem' }}>
                <strong>Nhóm 3 (Auto-Gmail & Meet)</strong>
                <span className="badge badge-indigo">7 Học viên</span>
              </div>
              <div style={{ padding: '0.75rem 1rem', background: 'rgba(255,255,255,0.04)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.825rem' }}>
                <strong>Nhóm 4 (AI Agent SOP)</strong>
                <span className="badge badge-indigo">7 Học viên</span>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
