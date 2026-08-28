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
  Share2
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
    title: 'Live Session: Tự động hóa Doanh nghiệp với AI Workers',
    startTime: '19:30',
    endTime: '21:30',
    meetUrl: defaultMeetUrl,
    speaker: 'Chuyên gia VISIA',
    status: 'LIVE_NOW',
    agenda: [
      '19:30 - 19:45: Warm-up & Khai mạc buổi học',
      '19:45 - 20:30: Hướng dẫn kỹ thuật thiết kế AI Agent Workflows',
      '20:30 - 21:00: Thực hành chia nhóm Breakout Room',
      '21:00 - 21:30: Q&A và Chốt bài tập về nhà'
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
      
      {/* Session Hero Banner */}
      <div className="glass-panel p-6 md:p-8 bg-gradient-to-br from-indigo-950/60 via-[#131b2e] to-cyan-950/60 border-indigo-500/30 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="badge badge-emerald animate-pulse flex items-center gap-1">
                <Video className="w-3.5 h-3.5" />
                <span>TRỰC TIẾP LIVE SESSION</span>
              </span>
              <span className="text-xs text-slate-400">Giảng viên: {currentSession.speaker}</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white font-heading">
              {currentSession.title}
            </h2>
            <p className="text-xs md:text-sm text-slate-300 mt-2 max-w-2xl">
              Hệ thống hỗ trợ Chuyên gia điều phối nhịp độ buổi học, phòng họp Google Meet, bộ đếm thời gian thực hành và ghi chú trực tiếp.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <a
              href={currentSession.meetUrl || defaultMeetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-meet text-sm py-3 px-6 justify-center shadow-lg shadow-emerald-600/30 text-base font-bold"
            >
              <Video className="w-5 h-5" />
              <span>VÀO PHÒNG GOOGLE MEET</span>
              <ExternalLink className="w-4 h-4 opacity-80" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Grid: Timer & Agenda vs Notes & Breakout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Cols: Timer & Agenda Checklist */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Practice Timer */}
          <div className="glass-panel p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-indigo-400" />
                <h3 className="text-lg font-bold text-white">Bộ Đếm Thời gian Thực hành (Timer)</h3>
              </div>
              <span className="text-xs text-slate-400">Điều phối thời gian học viên thảo luận</span>
            </div>

            <div className="flex flex-col items-center justify-center py-6 bg-black/30 rounded-2xl border border-white/5">
              <div className="text-6xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-400 to-emerald-400 font-mono tracking-wider">
                {formatTime(timerSeconds)}
              </div>

              <div className="flex items-center gap-3 mt-6">
                <button
                  onClick={() => setIsTimerRunning(!isTimerRunning)}
                  className={`btn-primary text-xs py-2 px-5 ${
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
                  className="btn-secondary text-xs py-2 px-4"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Đặt lại (25p)</span>
                </button>

                <div className="flex items-center gap-1 ml-2">
                  <button
                    onClick={() => setTimerSeconds(5 * 60)}
                    className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-[11px] text-slate-300"
                  >
                    5p
                  </button>
                  <button
                    onClick={() => setTimerSeconds(15 * 60)}
                    className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-[11px] text-slate-300"
                  >
                    15p
                  </button>
                  <button
                    onClick={() => setTimerSeconds(30 * 60)}
                    className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-[11px] text-slate-300"
                  >
                    30p
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Live Session Agenda Checklist */}
          <div className="glass-panel p-6">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <CheckSquare className="w-5 h-5 text-indigo-400" />
              <span>Kịch bản Agenda Buổi học (Coordinator Checklist)</span>
            </h3>

            <div className="space-y-3">
              {currentSession.agenda.map((item, idx) => {
                const isDone = completedAgenda.includes(idx);
                return (
                  <div
                    key={idx}
                    onClick={() => toggleAgendaItem(idx)}
                    className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between gap-3 ${
                      isDone
                        ? 'bg-emerald-950/20 border-emerald-500/30 text-slate-400 line-through'
                        : 'bg-[#131b2e]/60 border-white/5 text-white hover:border-indigo-500/30'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {isDone ? (
                        <CheckSquare className="w-5 h-5 text-emerald-400 shrink-0" />
                      ) : (
                        <Square className="w-5 h-5 text-slate-500 shrink-0" />
                      )}
                      <span className="text-sm font-medium">{item}</span>
                    </div>
                    {isDone && <span className="badge badge-emerald text-[10px]">Đã xong</span>}
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right Col: Live Notes & Breakout Allocator */}
        <div className="space-y-6">
          
          {/* Live Coordinator Notes */}
          <div className="glass-panel p-6">
            <h3 className="text-md font-bold text-white mb-2 flex items-center gap-2">
              <FileText className="w-4 h-4 text-cyan-400" />
              <span>Sổ tay Ghi chú Trực tiếp</span>
            </h3>
            <p className="text-xs text-slate-400 mb-3">
              Lưu lại câu hỏi hay của học viên, vấn đề phát sinh hoặc nhắc nhở sau buổi học.
            </p>

            <textarea
              rows={8}
              value={liveNotes}
              onChange={(e) => setLiveNotes(e.target.value)}
              placeholder="Ghi chú trực tiếp trong quá trình điều phối buổi học tại đây..."
              className="glass-input text-xs"
            />
          </div>

          {/* Quick Breakout Room Assistant */}
          <div className="glass-panel p-6 bg-gradient-to-b from-indigo-950/30 to-[#131b2e]">
            <h3 className="text-md font-bold text-white mb-2 flex items-center gap-2">
              <Users className="w-4 h-4 text-indigo-400" />
              <span>Phân chia Nhóm Google Meet Breakout</span>
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Phân bổ 28 học viên vào 5 nhóm làm bài tập thực hành.
            </p>

            <div className="space-y-2">
              <div className="p-2.5 rounded-lg bg-white/5 border border-white/5 flex items-center justify-between text-xs">
                <span className="text-slate-300 font-medium">Nhóm 1 (Tối ưu Prompt)</span>
                <span className="text-indigo-400 font-bold">6 Học viên</span>
              </div>
              <div className="p-2.5 rounded-lg bg-white/5 border border-white/5 flex items-center justify-between text-xs">
                <span className="text-slate-300 font-medium">Nhóm 2 (Google Sheets GAS)</span>
                <span className="text-indigo-400 font-bold">6 Học viên</span>
              </div>
              <div className="p-2.5 rounded-lg bg-white/5 border border-white/5 flex items-center justify-between text-xs">
                <span className="text-slate-300 font-medium">Nhóm 3 (Auto-Gmail & Meet)</span>
                <span className="text-indigo-400 font-bold">5 Học viên</span>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
