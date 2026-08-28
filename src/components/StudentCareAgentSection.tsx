import React, { useState } from 'react';
import {
  Bot,
  HeartHandshake,
  Calendar,
  HelpCircle,
  ShieldAlert,
  Sparkles,
  CheckCircle2,
  Copy,
  Check,
  Send,
  AlertTriangle,
  UserCheck,
  Zap,
  Clock,
  ArrowRight,
  ShieldCheck,
  FileText,
  Users,
  MessageSquare,
  ChevronRight,
  LifeBuoy
} from 'lucide-react';
import { CourseInfo } from '../data/mockVisiaBootcampData';

interface StudentCareAgentSectionProps {
  courseInfo: CourseInfo;
}

export const StudentCareAgentSection: React.FC<StudentCareAgentSectionProps> = ({ courseInfo }) => {
  const [activeTab, setActiveTab] = useState<'ONBOARDING' | 'DATA_GROUPS' | 'CHAT_SIMULATOR' | 'PROMPT_SPEC' | 'CHECKLIST'>('ONBOARDING');
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const [activeDataTab, setActiveDataTab] = useState<'COURSE' | 'JOURNEY' | 'FAQ' | 'TONE' | 'ESCALATION'>('COURSE');
  const [copiedPrompt, setCopiedPrompt] = useState<boolean>(false);
  
  // Chat Simulator State
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'STUDENT' | 'AGENT'; text: string; isEscalated?: boolean; time?: string }>>([
    {
      sender: 'AGENT',
      text: `Xin chào bạn! Mình là AI Agent Chăm Sóc Học Viên của chương trình ${courseInfo.title}. Rất vui được đồng hành cùng bạn trong hành trình học tập sắp tới! 👋`,
      time: '10:00'
    }
  ]);
  const [customInputText, setCustomInputText] = useState<string>('');

  // Checklist State
  const [checkedItems, setCheckedItems] = useState<{ [key: string]: boolean }>({
    item1: true,
    item2: true,
    item3: true,
    item4: true,
    item5: true,
    item6: true
  });

  const masterPromptText = `Bạn là AI Agent chăm sóc học viên của ${courseInfo.title}.
Mục tiêu của bạn là giúp học viên bắt đầu thuận lợi, hiểu bước tiếp theo và nhận được hỗ trợ đúng lúc.
Chỉ sử dụng dữ liệu khóa học và quy trình được cung cấp.

THÔNG TIN KHÓA HỌC:
- Tên khóa học: ${courseInfo.title} (${courseInfo.cohort})
- Lịch học: Khai giảng ${courseInfo.startDate}, kết thúc ${courseInfo.endDate}
- Google Meet: ${courseInfo.defaultMeetUrl}
- Google Drive Tài liệu: ${courseInfo.driveFolderUrl}
- Mã Google Classroom: ${courseInfo.classroomCode}

CÂU HỎI THƯỜNG GẶP (APPROVED FAQ):
- Cách nộp bài: Nộp qua link Google Drive trong phân hệ Lộ Trình Học.
- Hạn nộp bài: Xem từng bài tập trong Module.
- Khi gặp sự cố kỹ thuật: Liên hệ Kỹ thuật viên qua Zalo/Email hỗ trợ.

TRẠNG THÁI HỌC VIÊN:
[NGÀY THAM GIA, MỤC TIÊU, CÁC MỐC ĐÃ HOÀN THÀNH VÀ KHÓ KHĂN]

Khi tương tác, hãy:
- Xác định học viên đang ở mốc nào
- Chỉ gửi thông tin liên quan đến bước tiếp theo
- Viết ngắn gọn, ấm áp và không phán xét
- Đưa ra tối đa một hành động chính trong mỗi tin nhắn
- Không nhắc lại nếu học viên đã hoàn thành
- Hỏi lại khi thiếu dữ liệu
- Chuyển cho người phụ trách khi gặp tình huống ngoài phạm vi (hoàn phí, khiếu nại, sự cố chưa có FAQ, nguy cơ bỏ học)

Không tự tạo lịch học, chính sách, kết quả hoặc thông tin cá nhân. Không yêu cầu dữ liệu không cần thiết.`;

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(masterPromptText);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2500);
  };

  const handleSendPresetQuery = (type: 'FAQ_ASSIGNMENT' | 'ESCALATION_REFUND' | 'INACTIVE_SUPPORT') => {
    if (type === 'FAQ_ASSIGNMENT') {
      const studentMsg = "Cho em hỏi hạn nộp bài tập 1 và link tài liệu ở đâu ạ?";
      const agentMsg = `Bài tập 1 (System Prompting) có hạn nộp vào ngày 05/09/2026. Bạn có thể truy cập toàn bộ Slide và Thư mục tài liệu tại Google Drive của lớp: ${courseInfo.driveFolderUrl} nhé! Trải nghiệm xem tài liệu có gặp khó khăn gì cứ nhắn mình hỗ trợ nha! ✨`;
      setChatMessages(prev => [
        ...prev,
        { sender: 'STUDENT', text: studentMsg, time: '10:02' },
        { sender: 'AGENT', text: agentMsg, time: '10:02' }
      ]);
    } else if (type === 'ESCALATION_REFUND') {
      const studentMsg = "Mấy hôm nay gia đình em có việc bận đột xuất nên muốn xin hoàn phí khóa học...";
      const agentMsg = `Mình rất tiếc khi biết gia đình bạn đang có việc bận đột xuất! 💖 Vấn đề yêu cầu hoàn phí hoặc tạm hoãn bảo lưu khóa học nằm ngoài phạm vi xử lý tự động của AI. Mình đã chuyển ngay yêu cầu này sang cho Chuyên viên Quản lý Lớp học (Human Support) để liên hệ trực tiếp hỗ trợ bạn tốt nhất nhé!`;
      setChatMessages(prev => [
        ...prev,
        { sender: 'STUDENT', text: studentMsg, time: '10:05' },
        { sender: 'AGENT', text: agentMsg, isEscalated: true, time: '10:05' }
      ]);
    } else if (type === 'INACTIVE_SUPPORT') {
      const studentMsg = "Mấy hôm nay em bận quá chưa kịp làm bài tập 1, thấy mông quạnh quá...";
      const agentMsg = `Hoàn toàn hiểu được mà bạn ơi! Đừng áp lực nhé, việc bận đột xuất là rất bình thường. Hôm nay bạn chỉ cần dành ra 15 phút đọc lại phần Ví dụ Role - Context trong Slide là đã có bước khởi động rất tuyệt vời rồi. Cần hỗ trợ phần nào cứ nhắn mình nha! 🌱`;
      setChatMessages(prev => [
        ...prev,
        { sender: 'STUDENT', text: studentMsg, time: '10:08' },
        { sender: 'AGENT', text: agentMsg, time: '10:08' }
      ]);
    }
  };

  const handleSendCustomMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customInputText.trim()) return;

    const userText = customInputText;
    setCustomInputText('');

    const newStudentMsg = { sender: 'STUDENT' as const, text: userText, time: 'Vừa xong' };
    
    // Auto respond based on keywords
    let replyText = `Cảm ơn bạn đã chia sẻ! AI Agent đã ghi nhận thông tin và sẵn sàng hỗ trợ bạn theo đúng quy chuẩn khóa học ${courseInfo.title}.`;
    let isEscalated = false;

    if (userText.toLowerCase().includes('hoàn phí') || userText.toLowerCase().includes('khiếu nại') || userText.toLowerCase().includes('bỏ học')) {
      replyText = `Mình hiểu vấn đề này rất quan trọng với bạn. Vì đây là trường hợp nhạy cảm, mình đã tự động chuyển tiếp cuộc hội thoại này cho Giáo viên/Quản lý lớp học để hỗ trợ riêng cho bạn ngay. 🚨`;
      isEscalated = true;
    } else if (userText.toLowerCase().includes('lịch') || userText.toLowerCase().includes('meet')) {
      replyText = `Lịch học live masterclass diễn ra vào 19:30 hàng tuần trên Google Meet: ${courseInfo.defaultMeetUrl}. Bạn nhớ đánh dấu lịch nhé! ✨`;
    }

    setChatMessages(prev => [
      ...prev,
      newStudentMsg,
      { sender: 'AGENT', text: replyText, isEscalated, time: 'Vừa xong' }
    ]);
  };

  const onboardingDaysData = [
    {
      day: 1,
      title: 'Chào mừng & Xác nhận truy cập',
      focus: 'Xác nhận khóa học, hướng dẫn đăng nhập Google Classroom & Drive',
      message: `Chào mừng bạn gia nhập ${courseInfo.title}! 🚀 Đây là link vào Google Classroom và Thư mục tài liệu Drive. Bạn đã truy cập thành công chưa?`,
      rule: 'Chỉ gửi sau khi đăng ký thành công. Kèm link hỗ trợ kỹ thuật.'
    },
    {
      day: 2,
      title: 'Hỏi mục tiêu & Tháo gỡ khó khăn',
      focus: 'Xác định kỳ vọng ban đầu và tháo gỡ rào cản kỹ thuật',
      message: `Mục tiêu lớn nhất của bạn khi tham gia Bootcamp mùa này là gì? Nếu có vướng mắc về công cụ, nhắn ngay cho mình nhé!`,
      rule: 'Không gửi lại nếu học viên đã tương tác ở Ngày 1.'
    },
    {
      day: 3,
      title: 'Kiểm tra nhận tài liệu & Lịch học',
      focus: 'Đảm bảo học viên đã xem lịch Google Meet & tải slide Module 1',
      message: `Buổi Live Masterclass sắp diễn ra trên Google Meet. Bạn đã lưu lịch học và tải slide Module 1 chưa?`,
      rule: 'Chỉ nhắc trước buổi học 24 tiếng.'
    },
    {
      day: 4,
      title: 'Nhắc nhiệm vụ & Hạn nộp bài tập 1',
      focus: 'Nhắc mốc nộp Bài tập 1 với hành động cụ thể',
      message: `Hạn nộp Bài tập 1 là 05/09. Bạn chỉ cần nộp bộ System Prompt theo mẫu tại cổng Drive này nhé!`,
      rule: 'Không nhắc nếu học viên đã nộp bài thành công.'
    },
    {
      day: 5,
      title: 'Hỏi thăm rào cản tiến độ',
      focus: 'Đồng cảm và hỏi phần nào đang gây khó khăn nhất',
      message: `Phần nào trong Module 1 đang khiến bạn khó bắt đầu nhất? Nhắn cho mình để mình gợi ý bước khởi động nhỏ 15 phút nhé!`,
      rule: 'Giọng điệu ấm áp, không gây áp lực hoặc phán xét.'
    },
    {
      day: 6,
      title: 'Ghi nhận tiến bộ & Đề xuất bước nhỏ',
      focus: 'Khích lệ tinh thần học viên dựa trên kết quả bài tập/điểm danh',
      message: `Chúc mừng bạn đã hoàn thành bài thực hành Apps Script! Bước tiếp theo cực thú vị: Đóng gói SOP cho AI Worker.`,
      rule: 'Cá nhân hóa dựa trên mốc đã hoàn thành.'
    },
    {
      day: 7,
      title: 'Tổng kết Tuần 1 & Xác định mốc tiếp theo',
      focus: 'Giúp học viên nhìn lại chặng đường 7 ngày và chuẩn bị Tuần 2',
      message: `Tuyệt vời! Bạn đã vượt qua Tuần 1 thành công. Hãy sẵn sàng cho Module 2: Autonomous AI Workers & Multi-Agent Swarm! 🔥`,
      rule: 'Tổng kết tích cực và định hướng mốc kế tiếp.'
    }
  ];

  return (
    <div className="glass-panel" style={{ background: 'rgba(8, 12, 28, 0.95)', border: '1px solid rgba(168, 85, 247, 0.35)', borderRadius: '28px', padding: '2.5rem', marginTop: '3.5rem' }}>
      
      {/* Module Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '2rem', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '1.5rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
            <span className="badge badge-purple" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Bot size={14} /> AI STUDENT CARE ENGINE
            </span>
            <span className="badge badge-emerald">
              <HeartHandshake size={14} /> 100% Chăm Sóc Chu Đáo
            </span>
          </div>
          <h2 style={{ fontSize: '2.1rem', fontWeight: 900, fontFamily: 'Outfit' }}>
            Phân Hệ AI Agent <span className="text-gradient">Chăm Sóc & Đồng Hành Học Viên</span>
          </h2>
          <p style={{ fontSize: '0.95rem', color: '#94a3b8', maxWidth: '750px', marginTop: '0.4rem', lineHeight: 1.65 }}>
            Giải quyết triệt để rào cản tâm lý & kỹ thuật trong 7 ngày đầu. Đảm bảo không học viên nào bị bỏ quên nhờ AI Agent chăm sóc ấm áp, tự động hóa thông minh và cơ chế chuyển tiếp con người (Human Escalation) chính xác.
          </p>
        </div>

        {/* Action Tabs Selector */}
        <div style={{ display: 'flex', gap: '0.4rem', background: 'rgba(15, 22, 45, 0.85)', padding: '0.35rem', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', flexWrap: 'wrap' }}>
          <button
            onClick={() => setActiveTab('ONBOARDING')}
            className={`btn ${activeTab === 'ONBOARDING' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '0.55rem 1.05rem', fontSize: '0.825rem', borderRadius: '12px' }}
          >
            <Calendar size={15} />
            <span>Quy Trình 7 Ngày</span>
          </button>

          <button
            onClick={() => setActiveTab('DATA_GROUPS')}
            className={`btn ${activeTab === 'DATA_GROUPS' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '0.55rem 1.05rem', fontSize: '0.825rem', borderRadius: '12px' }}
          >
            <FileText size={15} />
            <span>5 Nhóm Dữ Liệu</span>
          </button>

          <button
            onClick={() => setActiveTab('CHAT_SIMULATOR')}
            className={`btn ${activeTab === 'CHAT_SIMULATOR' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '0.55rem 1.05rem', fontSize: '0.825rem', borderRadius: '12px' }}
          >
            <MessageSquare size={15} />
            <span>Live Chat Demo</span>
          </button>

          <button
            onClick={() => setActiveTab('PROMPT_SPEC')}
            className={`btn ${activeTab === 'PROMPT_SPEC' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '0.55rem 1.05rem', fontSize: '0.825rem', borderRadius: '12px' }}
          >
            <Bot size={15} />
            <span>Prompt Mẫu</span>
          </button>

          <button
            onClick={() => setActiveTab('CHECKLIST')}
            className={`btn ${activeTab === 'CHECKLIST' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '0.55rem 1.05rem', fontSize: '0.825rem', borderRadius: '12px' }}
          >
            <ShieldCheck size={15} />
            <span>Audit Safety</span>
          </button>
        </div>
      </div>

      {/* SECTION 1: 7-DAY ONBOARDING TIMELINE */}
      {activeTab === 'ONBOARDING' && (
        <div className="animate-fade-in">
          <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>📌 Quy Trình Chăm Sóc 7 Ngày Đầu (Milestone & Behavior Driven)</h3>
              <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Chọn từng ngày để xem nội dung tin nhắn tự động và quy tắc gửi thông báo tránh phán xét / spam.</p>
            </div>
            <span className="badge badge-cyan">⚡ 0% Spam - Chỉ gửi khi đến mốc</span>
          </div>

          {/* Timeline Days Picker */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.5rem', marginBottom: '1.75rem' }}>
            {onboardingDaysData.map(item => (
              <button
                key={item.day}
                onClick={() => setSelectedDay(item.day)}
                style={{
                  padding: '0.85rem 0.5rem',
                  borderRadius: '14px',
                  border: selectedDay === item.day ? '1px solid #a855f7' : '1px solid rgba(255,255,255,0.08)',
                  background: selectedDay === item.day ? 'linear-gradient(135deg, rgba(168, 85, 247, 0.25) 0%, rgba(99, 102, 241, 0.15) 100%)' : 'rgba(15, 22, 45, 0.6)',
                  color: selectedDay === item.day ? '#ffffff' : '#94a3b8',
                  cursor: 'pointer',
                  textAlign: 'center',
                  transition: 'all 0.25s ease'
                }}
              >
                <div style={{ fontSize: '0.725rem', fontWeight: 800, textTransform: 'uppercase' }}>NGÀY</div>
                <div style={{ fontSize: '1.4rem', fontWeight: 900, fontFamily: 'Outfit' }}>0{item.day}</div>
              </button>
            ))}
          </div>

          {/* Selected Day Detail Box */}
          {(() => {
            const currentData = onboardingDaysData.find(d => d.day === selectedDay)!;
            return (
              <div className="glass-panel" style={{ background: 'rgba(15, 22, 45, 0.8)', border: '1px solid rgba(168, 85, 247, 0.3)', padding: '1.75rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span className="badge badge-purple" style={{ fontSize: '0.85rem', padding: '0.4rem 0.85rem' }}>
                      NGÀY {currentData.day}: {currentData.title}
                    </span>
                  </div>
                  <span className="badge badge-indigo">🎯 Focus: {currentData.focus}</span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.25rem' }}>
                  <div style={{ background: 'rgba(8, 12, 26, 0.7)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '1.25rem' }}>
                    <div style={{ fontSize: '0.775rem', fontWeight: 800, color: '#a5b4fc', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <MessageSquare size={14} /> Mẫu Tin Nhắn Agent Gửi Cho Học Viên:
                    </div>
                    <div style={{ fontSize: '0.95rem', color: '#f8fafc', fontStyle: 'italic', background: 'rgba(99, 102, 241, 0.1)', padding: '1rem', borderRadius: '12px', borderLeft: '4px solid #a855f7' }}>
                      "{currentData.message}"
                    </div>
                  </div>

                  <div style={{ background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.25)', borderRadius: '16px', padding: '1rem' }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#6ee7b7', marginBottom: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Zap size={14} /> Quy Tắc Kích Hoạt & Giới Hạn Tần Suất:
                    </div>
                    <div style={{ fontSize: '0.825rem', color: '#cbd5e1' }}>
                      {currentData.rule} (Cho phép học viên tự tùy chọn hoặc tắt thông báo bất kỳ lúc nào).
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}

        </div>
      )}

      {/* SECTION 2: 5 DATA GROUPS ARCHITECTURE MATRIX */}
      {activeTab === 'DATA_GROUPS' && (
        <div className="animate-fade-in">
          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>📂 5 Nhóm Dữ Liệu Cần Chuẩn Bị Cho AI Agent Chăm Sóc</h3>
            <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Đảm bảo Agent hoạt động chính xác 100%, không bị tự suy đoán thông tin sai lệch.</p>
          </div>

          {/* Sub-tabs selector */}
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
            <button
              onClick={() => setActiveDataTab('COURSE')}
              className={`badge ${activeDataTab === 'COURSE' ? 'badge-indigo' : 'btn-secondary'}`}
              style={{ cursor: 'pointer', padding: '0.55rem 1rem', fontSize: '0.8rem' }}
            >
              1. Thông Tin Khóa Học
            </button>
            <button
              onClick={() => setActiveDataTab('JOURNEY')}
              className={`badge ${activeDataTab === 'JOURNEY' ? 'badge-cyan' : 'btn-secondary'}`}
              style={{ cursor: 'pointer', padding: '0.55rem 1rem', fontSize: '0.8rem' }}
            >
              2. Hành Trình Học Viên
            </button>
            <button
              onClick={() => setActiveDataTab('FAQ')}
              className={`badge ${activeDataTab === 'FAQ' ? 'badge-emerald' : 'btn-secondary'}`}
              style={{ cursor: 'pointer', padding: '0.55rem 1rem', fontSize: '0.8rem' }}
            >
              3. Approved FAQ
            </button>
            <button
              onClick={() => setActiveDataTab('TONE')}
              className={`badge ${activeDataTab === 'TONE' ? 'badge-purple' : 'btn-secondary'}`}
              style={{ cursor: 'pointer', padding: '0.55rem 1rem', fontSize: '0.8rem' }}
            >
              4. Giọng Điệu Chăm Sóc
            </button>
            <button
              onClick={() => setActiveDataTab('ESCALATION')}
              className={`badge ${activeDataTab === 'ESCALATION' ? 'badge-rose' : 'btn-secondary'}`}
              style={{ cursor: 'pointer', padding: '0.55rem 1rem', fontSize: '0.8rem' }}
            >
              5. Quy Tắc Escalation (Con Người)
            </button>
          </div>

          {/* Data content panel */}
          <div className="glass-panel" style={{ background: 'rgba(15, 22, 45, 0.8)', padding: '1.75rem' }}>
            {activeDataTab === 'COURSE' && (
              <div>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#a5b4fc', marginBottom: '1rem' }}>1. Thông Tin Cấu Hình Khóa Học (Course Standard Knowledge)</h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                  <div style={{ background: 'rgba(8, 12, 26, 0.6)', padding: '1rem', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 700 }}>MỤC TIÊU CHƯƠNG TRÌNH</div>
                    <div style={{ fontSize: '0.875rem', color: '#ffffff', marginTop: '0.2rem' }}>Thực chiến AI Prompting, Multi-Agent Swarms & Google Workspace Automation.</div>
                  </div>
                  <div style={{ background: 'rgba(8, 12, 26, 0.6)', padding: '1rem', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 700 }}>KÊNH TRUY CẬP LỚP</div>
                    <div style={{ fontSize: '0.875rem', color: '#06b6d4', marginTop: '0.2rem' }}>Google Meet Live & Google Classroom Portal.</div>
                  </div>
                  <div style={{ background: 'rgba(8, 12, 26, 0.6)', padding: '1rem', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 700 }}>MỐC BÀI TẬP CỐT LÕI</div>
                    <div style={{ fontSize: '0.875rem', color: '#10b981', marginTop: '0.2rem' }}>Bài tập 1-4 hàng tuần & Capstone Graduation Pitch.</div>
                  </div>
                </div>
              </div>
            )}

            {activeDataTab === 'JOURNEY' && (
              <div>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#67e8f9', marginBottom: '1rem' }}>2. Các Mốc Thời Điểm Cần Hỗ Trợ (Student Onboarding Touchpoints)</h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem' }}>
                  <span className="badge badge-indigo">✓ Sau khi đăng ký thành công</span>
                  <span className="badge badge-cyan">✓ Trước buổi học đầu tiên 24h</span>
                  <span className="badge badge-purple">✓ Sau mỗi buổi học Masterclass</span>
                  <span className="badge badge-amber">✓ Trước hạn nộp bài 12h</span>
                  <span className="badge badge-rose">✓ Khi học viên chưa hoạt động 3 ngày</span>
                  <span className="badge badge-emerald">✓ Khi hoàn thành mốc bài tập</span>
                </div>
              </div>
            )}

            {activeDataTab === 'FAQ' && (
              <div>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#6ee7b7', marginBottom: '1rem' }}>3. Nguồn FAQ Được Phê Duyệt (Grounded Knowledge Only)</h4>
                <p style={{ fontSize: '0.85rem', color: '#cbd5e1', marginBottom: '1rem' }}>
                  Agent chỉ trả lời chính xác dựa trên nguồn thông tin đã được duyệt. Nếu chưa có dữ liệu, Agent phải thẳng thắn thông báo và chuyển cho Giáo viên phụ trách thay vì tự suy đoán bừa bãi.
                </p>
                <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)', padding: '1rem', borderRadius: '14px', fontSize: '0.85rem' }}>
                  🛡️ <strong>Nguyên tắc bảo vệ kiến thức</strong>: Không bịa đặt chính sách hoàn phí, không tự tạo thông tin cá nhân, không phát biểu ngoài tài liệu chính thức.
                </div>
              </div>
            )}

            {activeDataTab === 'TONE' && (
              <div>
                <h4 style={{ fontSize: '1.1rem', fontWeight 800, color: '#e9d5ff', marginBottom: '1rem' }}>4. Chuẩn Mực Giọng Điệu Chăm Sóc (Empathy Tone Guidelines)</h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div style={{ background: 'rgba(8, 12, 26, 0.6)', padding: '1rem', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ fontWeight: 800, color: '#10b981', marginBottom: '0.3rem' }}>✓ NÊN LÀM</div>
                    <ul style={{ fontSize: '0.825rem', color: '#cbd5e1', paddingLeft: '1.2rem', lineHeight: 1.7 }}>
                      <li>Ấm áp, tôn trọng, đồng cảm sâu sắc.</li>
                      <li>Viết ngắn gọn, dễ hiểu (dưới 3 câu).</li>
                      <li>Khuyến khích bằng hành động nhỏ cụ thể (ví dụ 15 phút).</li>
                    </ul>
                  </div>
                  <div style={{ background: 'rgba(8, 12, 26, 0.6)', padding: '1rem', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ fontWeight: 800, color: '#f43f5e', marginBottom: '0.3rem' }}>❌ KHÔNG NÊN LÀM</div>
                    <ul style={{ fontSize: '0.825rem', color: '#cbd5e1', paddingLeft: '1.2rem', lineHeight: 1.7 }}>
                      <li>Tạo cảm giác học viên bị giám sát.</li>
                      <li>Phán xét khi học viên chậm tiến độ.</li>
                      <li>Gửi tin nhắn quá dài gây ngợp.</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeDataTab === 'ESCALATION' && (
              <div>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fda4af', marginBottom: '1rem' }}>5. 6 Quy Tắc Chuyển Tiếp Cho Con Người (Human Escalation Triggers)</h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '0.85rem' }}>
                  <div style={{ background: 'rgba(244, 63, 94, 0.1)', border: '1px solid rgba(244, 63, 94, 0.3)', padding: '0.9rem', borderRadius: '14px', fontSize: '0.825rem' }}>
                    🚨 <strong>Trường hợp 1</strong>: Khiếu nại hoặc yêu cầu hoàn phí / bảo lưu.
                  </div>
                  <div style={{ background: 'rgba(244, 63, 94, 0.1)', border: '1px solid rgba(244, 63, 94, 0.3)', padding: '0.9rem', borderRadius: '14px', fontSize: '0.825rem' }}>
                    💳 <strong>Trường hợp 2</strong>: Gặp sự cố thanh toán / hóa đơn.
                  </div>
                  <div style={{ background: 'rgba(244, 63, 94, 0.1)', border: '1px solid rgba(244, 63, 94, 0.3)', padding: '0.9rem', borderRadius: '14px', fontSize: '0.825rem' }}>
                    🛠️ <strong>Trường hợp 3</strong>: Báo lỗi kỹ thuật chưa có FAQ xử lý.
                  </div>
                  <div style={{ background: 'rgba(244, 63, 94, 0.1)', border: '1px solid rgba(244, 63, 94, 0.3)', padding: '0.9rem', borderRadius: '14px', fontSize: '0.825rem' }}>
                    🏥 <strong>Trường hợp 4</strong>: Chia sẻ vấn đề sức khỏe / hoàn cảnh nhạy cảm.
                  </div>
                  <div style={{ background: 'rgba(244, 63, 94, 0.1)', border: '1px solid rgba(244, 63, 94, 0.3)', padding: '0.9rem', borderRadius: '14px', fontSize: '0.825rem' }}>
                    📉 <strong>Trường hợp 5</strong>: Có nguy cơ bỏ học và cần trao đổi sâu.
                  </div>
                  <div style={{ background: 'rgba(244, 63, 94, 0.1)', border: '1px solid rgba(244, 63, 94, 0.3)', padding: '0.9rem', borderRadius: '14px', fontSize: '0.825rem' }}>
                    🧑‍🏫 <strong>Trường hợp 6</strong>: Học viên chủ động yêu cầu gặp trực tiếp Giáo viên.
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SECTION 3: LIVE AI CARE CHAT SIMULATOR */}
      {activeTab === 'CHAT_SIMULATOR' && (
        <div className="animate-fade-in">
          <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>💬 Live Chat Demo - AI Agent Chăm Sóc Học Viên</h3>
              <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Thử nghiệm trực tiếp các tình huống tương tác thực tế với AI Agent.</p>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <span className="badge badge-emerald">Online Agent</span>
              <span className="badge badge-indigo">Human Escalation Ready</span>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
            {/* Quick Preset Test Buttons */}
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <button
                onClick={() => handleSendPresetQuery('FAQ_ASSIGNMENT')}
                className="btn btn-secondary"
                style={{ fontSize: '0.775rem', padding: '0.45rem 0.85rem', borderRadius: '10px' }}
              >
                ❓ Test 1: Hỏi hạn nộp & link bài tập (FAQ)
              </button>

              <button
                onClick={() => handleSendPresetQuery('ESCALATION_REFUND')}
                className="btn btn-secondary"
                style={{ fontSize: '0.775rem', padding: '0.45rem 0.85rem', borderRadius: '10px', borderColor: 'rgba(244, 63, 94, 0.4)', color: '#fda4af' }}
              >
                🚨 Test 2: Xin hoàn phí / Bảo lưu (Trigger Escalation)
              </button>

              <button
                onClick={() => handleSendPresetQuery('INACTIVE_SUPPORT')}
                className="btn btn-secondary"
                style={{ fontSize: '0.775rem', padding: '0.45rem 0.85rem', borderRadius: '10px' }}
              >
                🌱 Test 3: Học viên hoang mang bận việc (Chăm sóc ấm áp)
              </button>
            </div>

            {/* Chat Box Container */}
            <div style={{ background: '#04060f', border: '1px solid rgba(99, 102, 241, 0.3)', borderRadius: '22px', padding: '1.5rem', display: 'flex', flexDirection: 'column', height: '420px' }}>
              <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem', paddingRight: '0.5rem' }}>
                {chatMessages.map((msg, index) => (
                  <div
                    key={index}
                    style={{
                      alignSelf: msg.sender === 'STUDENT' ? 'flex-end' : 'flex-start',
                      maxWidth: '82%',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: msg.sender === 'STUDENT' ? 'flex-end' : 'flex-start'
                    }}
                  >
                    <div style={{ fontSize: '0.7rem', color: '#64748b', marginBottom: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      {msg.sender === 'STUDENT' ? 'Học viên' : 'AI Agent Chăm Sóc'} • {msg.time}
                    </div>

                    <div
                      style={{
                        background: msg.sender === 'STUDENT' ? 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)' : 'rgba(18, 26, 52, 0.95)',
                        border: msg.sender === 'STUDENT' ? 'none' : '1px solid rgba(255, 255, 255, 0.1)',
                        color: '#ffffff',
                        padding: '0.85rem 1.15rem',
                        borderRadius: msg.sender === 'STUDENT' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                        fontSize: '0.875rem',
                        lineHeight: 1.55,
                        boxShadow: '0 4px 15px rgba(0,0,0,0.3)'
                      }}
                    >
                      {msg.text}
                    </div>

                    {msg.isEscalated && (
                      <div style={{ marginTop: '0.4rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem', background: 'rgba(244, 63, 94, 0.2)', border: '1px solid rgba(244, 63, 94, 0.4)', color: '#fda4af', fontSize: '0.725rem', fontWeight: 700, padding: '0.25rem 0.65rem', borderRadius: '999px' }}>
                        <ShieldAlert size={13} /> 🚨 ĐÃ TỰ ĐỘNG CHUYỂN TIẾP CHO CHUYÊN VIÊN HỖ TRỢ (HUMAN ESCALATED)
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Chat Input Bar */}
              <form onSubmit={handleSendCustomMessage} style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '1rem' }}>
                <input
                  type="text"
                  placeholder="Nhập câu hỏi thử nghiệm cho AI Agent chăm sóc..."
                  value={customInputText}
                  onChange={(e) => setCustomInputText(e.target.value)}
                  className="glass-input"
                  style={{ flex: 1 }}
                />
                <button type="submit" className="btn btn-primary" style={{ padding: '0.75rem 1.25rem' }}>
                  <Send size={16} />
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 4: PROMPT SPEC VIEWER & COPY */}
      {activeTab === 'PROMPT_SPEC' && (
        <div className="animate-fade-in">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>📜 Master System Prompt Mẫu (Chuẩn Hóa Cho AI Agent Chăm Sóc)</h3>
              <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Dán System Prompt này vào Gemini / Apps Script API để vận hành Agent.</p>
            </div>
            <button
              onClick={handleCopyPrompt}
              className={`btn ${copiedPrompt ? 'btn-meet' : 'btn-primary'}`}
              style={{ fontSize: '0.85rem', padding: '0.6rem 1.2rem' }}
            >
              {copiedPrompt ? <Check size={16} /> : <Copy size={16} />}
              <span>{copiedPrompt ? 'Đã Sao Chép!' : 'Sao Chép Prompt Mẫu'}</span>
            </button>
          </div>

          <pre style={{ background: '#04060f', border: '1px solid rgba(99, 102, 241, 0.3)', borderRadius: '18px', padding: '1.5rem', color: '#a5b4fc', fontSize: '0.825rem', fontFamily: 'JetBrains Mono', whitespace: 'pre-wrap', lineHeight: 1.6, maxHeight: '380px', overflowY: 'auto' }}>
            {masterPromptText}
          </pre>
        </div>
      )}

      {/* SECTION 5: SAFETY AUDIT CHECKLIST */}
      {activeTab === 'CHECKLIST' && (
        <div className="animate-fade-in">
          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>✅ Checklist Kiểm Tra An Toàn Trước Khi Vận Hành (Pre-flight Audit)</h3>
            <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Đảm bảo tuân thủ đầy đủ 6 tiêu chí minh bạch & bảo vệ quyền lợi học viên.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.85rem' }}>
            {[
              { id: 'item1', title: '1. Minh bạch giao tiếp', desc: 'Học viên có biết mình đang trò chuyện với AI Agent không?' },
              { id: 'item2', title: '2. Lưu trữ tối giản', desc: 'Chỉ lưu trữ các dữ liệu tiến độ thực sự cần thiết cho khóa học.' },
              { id: 'item3', title: '3. Phân quyền dữ liệu', desc: 'Xác định rõ ai có quyền truy cập dữ liệu và nhật ký hội thoại.' },
              { id: 'item4', title: '4. Cơ chế gặp người thật', desc: 'Học viên luôn có nút yêu cầu kết nối trực tiếp với Chuyên viên/Giáo viên.' },
              { id: 'item5', title: '5. Quyền dừng nhận tin', desc: 'Cho phép học viên dễ dàng chọn hoặc tắt thông báo nhắc nhở.' },
              { id: 'item6', title: '6. Kích hoạt Escalation chuẩn xác', desc: 'Agent nhận biết đúng tình huống nhạy cảm/hoàn phí để chuyển giao con người.' }
            ].map(item => (
              <div
                key={item.id}
                onClick={() => setCheckedItems(prev => ({ ...prev, [item.id]: !prev[item.id] }))}
                style={{
                  background: checkedItems[item.id] ? 'rgba(16, 185, 129, 0.12)' : 'rgba(15, 22, 45, 0.6)',
                  border: checkedItems[item.id] ? '1px solid rgba(16, 185, 129, 0.35)' : '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '16px',
                  padding: '1.1rem 1.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease'
                }}
              >
                <div style={{ width: '24px', height: '24px', borderRadius: '8px', background: checkedItems[item.id] ? '#10b981' : 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff' }}>
                  {checkedItems[item.id] && <Check size={16} />}
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '0.925rem', color: checkedItems[item.id] ? '#ffffff' : '#94a3b8' }}>{item.title}</div>
                  <div style={{ fontSize: '0.8rem', color: checkedItems[item.id] ? '#6ee7b7' : '#64748b', marginTop: '0.15rem' }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
