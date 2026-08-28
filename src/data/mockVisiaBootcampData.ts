export interface CourseInfo {
  title: string;
  tagline: string;
  cohort: string;
  startDate: string;
  endDate: string;
  defaultMeetUrl: string;
  classroomCode: string;
  driveFolderUrl: string;
  totalStudents: number;
  completionRate: number;
}

export interface Lesson {
  id: string;
  title: string;
  durationMinutes: number;
  type: 'LECTURE' | 'HANDS_ON' | 'LIVE_MASTERCLASS' | 'PITCH';
  contentMarkdown: string;
  slideUrl?: string;
  recordingUrl?: string;
  assignmentTitle?: string;
  assignmentDueDate?: string;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  order: number;
  status: 'COMPLETED' | 'IN_PROGRESS' | 'UPCOMING';
  lessons: Lesson[];
}

export interface Student {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'STUDENT' | 'TEAM_LEAD';
  status: 'ACTIVE' | 'NEED_SUPPORT' | 'GRADUATED';
  scoreAvg: number;
  attendanceRate: number;
  completedLessons: number;
  totalLessons: number;
}

export interface Submission {
  id: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  lessonId: string;
  assignmentTitle: string;
  driveFileUrl: string;
  submittedAt: string;
  score?: number;
  feedback?: string;
  status: 'PENDING_REVIEW' | 'GRADED' | 'REVISION_REQUESTED';
}

export interface LiveSession {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  meetUrl: string;
  agenda: string[];
  speaker: string;
  status: 'UPCOMING' | 'LIVE_NOW' | 'FINISHED';
  driveSlidesUrl?: string;
}

export const MOCK_COURSE_INFO: CourseInfo = {
  title: 'VISIA AI & Innovation Bootcamp 2026',
  tagline: 'Chương trình đào tạo thực chiến làm chủ AI, Agentic Workforce & Tự động hóa Doanh nghiệp',
  cohort: 'Cohort #04 (Mùa Thu 2026)',
  startDate: '2026-09-01',
  endDate: '2026-10-15',
  defaultMeetUrl: 'https://meet.google.com/vis-bootcamp-live',
  classroomCode: 'visia-ai-master-2026',
  driveFolderUrl: 'https://drive.google.com/drive/folders/visia-bootcamp-2026',
  totalStudents: 28,
  completionRate: 86.4
};

export const MOCK_MODULES: Module[] = [
  {
    id: 'mod-1',
    title: 'Module 1: AI Prompt Engineering & Workflow Architecture',
    description: 'Thiết lập tư duy thiết kế hệ thống AI, viết prompt nâng cao và xây dựng sơ đồ tự động hóa công việc.',
    order: 1,
    status: 'COMPLETED',
    lessons: [
      {
        id: 'les-101',
        title: 'Khai phá sức mạnh LLM & Phương pháp System Prompting',
        durationMinutes: 90,
        type: 'LIVE_MASTERCLASS',
        contentMarkdown: `### Nội dung cốt lõi
1. Định nghĩa cấu trúc System Prompt theo chuẩn **ROLE - CONTEXT - TASK - CONSTRAINT - OUTPUT**.
2. Kỹ thuật Few-Shot Prompting để kiểm soát đầu ra chính xác 99%.
3. Tích hợp Markdown & JSON Schema vào câu lệnh điều khiển.`,
        slideUrl: 'https://docs.google.com/presentation/d/demo-slide-1',
        recordingUrl: 'https://drive.google.com/file/d/demo-rec-1/view',
        assignmentTitle: 'Bài tập 1: Viết 3 bộ System Prompt tối ưu quy trình tạo nội dung Marketing',
        assignmentDueDate: '2026-09-05'
      },
      {
        id: 'les-102',
        title: 'Thực hành kết nối Google Sheets với Gemini API qua Apps Script',
        durationMinutes: 120,
        type: 'HANDS_ON',
        contentMarkdown: `### Hướng dẫn thực hành
- Tạo Google Sheet quản lý dữ liệu.
- Viết mã Google Apps Script gọi Gemini API tự động xử lý hàng loạt văn bản.
- Trích xuất dữ liệu structured JSON từ phản hồi AI.`,
        slideUrl: 'https://docs.google.com/presentation/d/demo-slide-2',
        recordingUrl: 'https://drive.google.com/file/d/demo-rec-2/view',
        assignmentTitle: 'Bài tập 2: Tạo Google Sheet tự động tóm tắt đánh giá khách hàng',
        assignmentDueDate: '2026-09-08'
      }
    ]
  },
  {
    id: 'mod-2',
    title: 'Module 2: Autonomous AI Workers & Multi-Agent Swarm',
    description: 'Tạo lập lực lượng lao động số AI Worker cho từng phòng ban (Marketing, Sales, Customer Success, R&D).',
    order: 2,
    status: 'IN_PROGRESS',
    lessons: [
      {
        id: 'les-201',
        title: 'Thiết kế AI Worker chuyên biệt cho Doanh nghiệp',
        durationMinutes: 105,
        type: 'LIVE_MASTERCLASS',
        contentMarkdown: `### Mục tiêu buổi học
- Xác định KPIs và quy chuẩn hoạt động (SOP) cho AI Worker.
- Phân quyền dữ liệu và bảo mật thông tin nội bộ.
- Xây dựng quy trình phối hợp giữa nhân sự thật và AI Worker.`,
        slideUrl: 'https://docs.google.com/presentation/d/demo-slide-3',
        recordingUrl: 'https://drive.google.com/file/d/demo-rec-3/view',
        assignmentTitle: 'Bài tập 3: Đóng gói SOP & Agent Spec cho AI Customer Success Worker',
        assignmentDueDate: '2026-09-15'
      },
      {
        id: 'les-202',
        title: 'Tích hợp Google Workspace & Auto-Gmail Workflows',
        durationMinutes: 120,
        type: 'HANDS_ON',
        contentMarkdown: `### Nội dung kỹ thuật
- Tự động hóa gửi mail phản hồi khách hàng bằng Gmail API + Apps Script.
- Quản lý dữ liệu file tài liệu trên Google Drive tự động.`,
        assignmentTitle: 'Bài tập 4: Xây dựng hệ thống tự động trả lời Email tư vấn',
        assignmentDueDate: '2026-09-20'
      }
    ]
  },
  {
    id: 'mod-3',
    title: 'Module 3: Capstone Demo Day & Graduation Pitch',
    description: 'Hoàn thiện giải pháp AI thực chiến và báo cáo trước Hội đồng chuyên gia VISIA.',
    order: 3,
    status: 'UPCOMING',
    lessons: [
      {
        id: 'les-301',
        title: 'Hoàn thiện dự án Tốt nghiệp & Pitching Workshop',
        durationMinutes: 120,
        type: 'PITCH',
        contentMarkdown: `### Báo cáo Tốt nghiệp
- Trình bày Demo hệ thống AI trong thực tế doanh nghiệp.
- Nhận phản hồi đánh giá trực tiếp từ các Chuyên gia VISIA.`,
        assignmentTitle: 'Dự án Tốt nghiệp: Nộp Slide báo cáo & Video Demo Hệ thống AI',
        assignmentDueDate: '2026-10-10'
      }
    ]
  }
];

export const MOCK_STUDENTS: Student[] = [
  {
    id: 'std-101',
    name: 'Nguyễn Văn Minh',
    email: 'nguyenminh.visia@gmail.com',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    role: 'TEAM_LEAD',
    status: 'ACTIVE',
    scoreAvg: 94.5,
    attendanceRate: 100,
    completedLessons: 4,
    totalLessons: 5
  },
  {
    id: 'std-102',
    name: 'Trần Thị Thu Hà',
    email: 'thuha.tran@techcorp.vn',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150',
    role: 'STUDENT',
    status: 'ACTIVE',
    scoreAvg: 88.0,
    attendanceRate: 95,
    completedLessons: 4,
    totalLessons: 5
  },
  {
    id: 'std-103',
    name: 'Phạm Đức Hoàng',
    email: 'duchoang.p@startup.io',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    role: 'STUDENT',
    status: 'NEED_SUPPORT',
    scoreAvg: 68.5,
    attendanceRate: 75,
    completedLessons: 2,
    totalLessons: 5
  },
  {
    id: 'std-104',
    name: 'Lê Hoàng Yến',
    email: 'hoangyen.le@innovate.vn',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    role: 'STUDENT',
    status: 'ACTIVE',
    scoreAvg: 91.0,
    attendanceRate: 100,
    completedLessons: 4,
    totalLessons: 5
  }
];

export const MOCK_SUBMISSIONS: Submission[] = [
  {
    id: 'sub-201',
    studentId: 'std-101',
    studentName: 'Nguyễn Văn Minh',
    studentEmail: 'nguyenminh.visia@gmail.com',
    lessonId: 'les-101',
    assignmentTitle: 'Bài tập 1: Viết 3 bộ System Prompt tối ưu quy trình tạo nội dung Marketing',
    driveFileUrl: 'https://drive.google.com/file/d/minh-sub-1/view',
    submittedAt: '2026-09-04 14:30',
    score: 95,
    feedback: 'Prompt thiết kế rất chặt chẽ, áp dụng cấu trúc Role - Constraint xuất sắc!',
    status: 'GRADED'
  },
  {
    id: 'sub-202',
    studentId: 'std-103',
    studentName: 'Phạm Đức Hoàng',
    studentEmail: 'duchoang.p@startup.io',
    lessonId: 'les-102',
    assignmentTitle: 'Bài tập 2: Tạo Google Sheet tự động tóm tắt đánh giá khách hàng',
    driveFileUrl: 'https://drive.google.com/file/d/hoang-sub-2/view',
    submittedAt: '2026-09-09 22:15',
    score: 70,
    feedback: 'Mã Apps Script gọi API thành công nhưng chưa bắt lỗi khi Gemini trả về kết quả rỗng.',
    status: 'GRADED'
  },
  {
    id: 'sub-203',
    studentId: 'std-102',
    studentName: 'Trần Thị Thu Hà',
    studentEmail: 'thuha.tran@techcorp.vn',
    lessonId: 'les-201',
    assignmentTitle: 'Bài tập 3: Đóng gói SOP & Agent Spec cho AI Customer Success Worker',
    driveFileUrl: 'https://drive.google.com/file/d/ha-sub-3/view',
    submittedAt: '2026-09-15 18:00',
    status: 'PENDING_REVIEW'
  }
];

export const MOCK_LIVE_SESSIONS: LiveSession[] = [
  {
    id: 'sess-01',
    title: 'Live Masterclass 03: Tích hợp Google Workspace & Auto-Gmail Workflows',
    startTime: '2026-09-18 19:30',
    endTime: '2026-09-18 21:30',
    meetUrl: 'https://meet.google.com/vis-bootcamp-live',
    speaker: 'Chuyên gia VISIA - Lê Trần Vũ',
    status: 'UPCOMING',
    agenda: [
      '19:30 - 19:45: Check-in, giao lưu và giải đáp câu hỏi tuần trước',
      '19:45 - 20:45: Hướng dẫn kết nối Google Sheet + Apps Script + Gmail API',
      '20:45 - 21:15: Thực hành dựng hệ thống gửi mail nhận xét bài tập tự động',
      '21:15 - 21:30: Tổng kết và giao bài tập cá nhân Module 2'
    ],
    driveSlidesUrl: 'https://docs.google.com/presentation/d/session-3-slides'
  },
  {
    id: 'sess-02',
    title: 'Live Masterclass 02: Thiết kế AI Worker chuyên biệt cho Doanh nghiệp',
    startTime: '2026-09-11 19:30',
    endTime: '2026-09-11 21:30',
    meetUrl: 'https://meet.google.com/vis-bootcamp-live',
    speaker: 'Chuyên gia VISIA',
    status: 'FINISHED',
    agenda: [
      'Tổng quan về kiến trúc AI Agent & Multi-Agent Swarm',
      'Thực hành đóng gói SOP cho AI Worker'
    ],
    driveSlidesUrl: 'https://docs.google.com/presentation/d/session-2-slides'
  }
];
