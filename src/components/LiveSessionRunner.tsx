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
  Zap,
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

  // Timer state
  const [timerSeconds, setTimerSeconds] = useState<number>(25 * 60); // 25 min default timer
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
    <div className="space-y-8 animate-fade-in pb-12">
      
      {/* Stage Hero Banner */}
      <div className="glass-panel p-6 sm:p-10 bg-gradient-to-br from-indigo-950/80 via-[#0e1326] to-cyan-950/80 border-indigo-500/40 relative overflow-hidden shimmer-border">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="badge badge-emerald animate-pulse flex items-center gap-1.5 py-1 px-3">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                <span>TRỰC TIẾP LIVE MASTERCLASS</span>
              </span>
              <span className="badge badge-indigo flex items-center gap-1">
                <Mic className="w-3.5 h-3.5" />
                <span>{currentSession.speaker}</span>
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black text-white font-heading tracking-tight leading-tight">
              {currentSession.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
              Sân khấu điều hành trực tiếp dành cho Chuyên gia: Đếm giờ thực hành, quản lý kịch bản buổi học và phát Google Meet link tức thì.
            </p>
          </div>

          <div className="shrink-0">
            <a
              href={currentSession.meetUrl || defaultMeetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-meet text-sm py-4 px-7 justify-center shadow-2xl text-base font-extrabold"
            >
              <Video className="w-6 h-6" />
              <span>VÀO PHÒNG GOOGLE MEET</span>
              <ExternalLink className="w-4 h-4 opacity-80" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Grid: Timer & Agenda vs Notes & Breakout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left 7 Cols: Timer & Agenda Checklist */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Practice Timer */}
          <div className="glass-panel p-6 sm:p-8">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white font-heading">Bộ Đếm Thời Gian Thực Hành (Practice Timer)</h3>
                  <p className="text-xs text-slate-400">Điều phối nhịp độ thảo luận nhóm của học viên</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center py-8 px-4 bg-gradient-to-b from-black/60 to-[#070913] rounded-2xl border border-white/10 shadow-inner">
              <div className="text-6xl sm:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-400 to-emerald-400 font-mono tracking-widest drop-shadow-2xl">
                {formatTime(timerSeconds)}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
                <button
                  onClick={() => setIsTimerRunning(!isTimerRunning)}
                  className={`btn-primary text-xs sm:text-sm py-2.5 px-6 ${
                    isTimerRunning ? 'bg-amber-600 hover:bg-amber-700' : ''
                  }`}
                >
                  {isTimerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>{isTimerRunning ? 'Tạm dừng' : 'Bắt đầu đếm'}</span>
                </button>

                <button
                  onClick={() => {
                    setIsTimerRunning(false);
                    setTimerSeconds(25 * 60);
                  }}
                  className="btn-secondary text-xs sm:text-sm py-2.5 px-5"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Đặt lại (25p)</span>
                </button>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setTimerSeconds(5 * 60)}
                    className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-xs text-slate-300 font-bold"
                  >
                    5p
                  </button>
                  <button
                    onClick={() => setTimerSeconds(15 * 60)}
                    className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-xs text-slate-300 font-bold"
                  >
                    15p
                  </button>
                  <button
                    onClick={() => setTimerSeconds(30 * 60)}
                    className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-xs text-slate-300 font-bold"
                  >
                    30p
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Live Session Agenda Checklist */}
          <div className="glass-panel p-6 sm:p-7">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2 font-heading">
              <CheckSquare className="w-5 h-5 text-indigo-400" />
              <span>Kịch Bản Agenda Buổi Học (Live Checklist)</span>
            </h3>

            <div className="space-y-3">
              {currentSession.agenda.map((item, idx) => {
                const isDone = completedAgenda.includes(idx);
                return (
                  <div
                    key={idx}
                    onClick={() => toggleAgendaItem(idx)}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between gap-3 ${
                      isDone
                        ? 'bg-emerald-950/20 border-emerald-500/30 text-slate-400 line-through'
                        : 'bg-[#12192f]/60 border-white/5 text-white hover:border-indigo-500/40'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {isDone ? (
                        <CheckSquare className="w-5 h-5 text-emerald-400 shrink-0" />
                      ) : (
                        <Square className="w-5 h-5 text-slate-500 shrink-0" />
                      )}
                      <span className="text-xs sm:text-sm font-semibold">{item}</span>
                    </div>
                    {isDone && <span className="badge badge-emerald text-[10px]">Đã xong</span>}
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right 5 Cols: Live Notes & Breakout Allocator */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Live Coordinator Notes */}
          <div className="glass-panel p-6">
            <h3 className="text-md font-bold text-white mb-2 flex items-center gap-2 font-heading">
              <FileText className="w-4 h-4 text-cyan-400" />
              <span>Sổ Tay Ghi Chú Trực Tiếp</span>
            </h3>
            <p className="text-xs text-slate-400 mb-3">
              Lưu lại thắc mắc của học viên, các ý tưởng hay và nhắc nhở sau buổi học.
            </p>

            <textarea
              rows={8}
              value={liveNotes}
              onChange={(e) => setLiveNotes(e.target.value)}
              placeholder="Ghi chú trực tiếp trong quá trình điều phối tại đây..."
              className="glass-input text-xs"
            />
          </div>

          {/* Quick Breakout Room Assistant */}
          <div className="glass-panel p-6 bg-gradient-to-b from-indigo-950/40 to-[#12192f]">
            <h3 className="text-md font-bold text-white mb-2 flex items-center gap-2 font-heading">
              <Users className="w-4 h-4 text-indigo-400" />
              <span>Phân Chia Nhóm Google Meet Breakout</span>
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Phân bổ 28 học viên vào 4 nhóm làm bài tập thực hành.
            </p>

            <div className="space-y-2.5">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs">
                <span className="text-slate-200 font-bold">Nhóm 1 (Tối ưu Prompt)</span>
                <span className="badge badge-indigo">7 Học viên</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs">
                <span className="text-slate-200 font-bold">Nhóm 2 (Google Sheets GAS)</span>
                <span className="badge badge-indigo">7 Học viên</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs">
                <span className="text-slate-200 font-bold">Nhóm 3 (Auto-Gmail & Meet)</span>
                <span className="badge badge-indigo">7 Học viên</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs">
                <span className="text-slate-200 font-bold">Nhóm 4 (AI Agent SOP)</span>
                <span className="badge badge-indigo">7 Học viên</span>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
