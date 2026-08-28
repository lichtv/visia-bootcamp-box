import {
  MOCK_COURSE_INFO,
  MOCK_MODULES,
  MOCK_STUDENTS,
  MOCK_SUBMISSIONS,
  MOCK_LIVE_SESSIONS,
  CourseInfo,
  Module,
  Student,
  Submission,
  LiveSession
} from '../data/mockVisiaBootcampData';

const STORAGE_KEY_GAS_URL = 'visia_bootcamp_gas_url';

export class GoogleSheetService {
  private static gasUrl: string = localStorage.getItem(STORAGE_KEY_GAS_URL) || '';

  public static getGasUrl(): string {
    return this.gasUrl;
  }

  public static setGasUrl(url: string): void {
    this.gasUrl = url.trim();
    if (this.gasUrl) {
      localStorage.setItem(STORAGE_KEY_GAS_URL, this.gasUrl);
    } else {
      localStorage.removeItem(STORAGE_KEY_GAS_URL);
    }
  }

  public static isConnected(): boolean {
    return Boolean(this.gasUrl && this.gasUrl.startsWith('https://script.google.com/'));
  }

  // Ping Backend
  public static async pingBackend(): Promise<{ success: boolean; message: string }> {
    if (!this.isConnected()) {
      return { success: false, message: 'Chưa cấu hình Google Apps Script Web App URL.' };
    }

    try {
      const response = await fetch(`${this.gasUrl}?action=ping`);
      const data = await response.json();
      if (data.status === 'ok') {
        return { success: true, message: 'Kết nối thành công tới Google Sheet API Backend!' };
      }
      return { success: false, message: data.message || 'Lỗi phản hồi từ Google Backend.' };
    } catch (err: any) {
      return { success: false, message: 'Không thể truy cập Apps Script Web App. Hãy kiểm tra lại phân quyền Web App (Anyone).' };
    }
  }

  // Fetch All Bootcamp Data
  public static async fetchAllData(): Promise<{
    courseInfo: CourseInfo;
    modules: Module[];
    students: Student[];
    submissions: Submission[];
    liveSessions: LiveSession[];
    isLive: boolean;
  }> {
    if (!this.isConnected()) {
      return {
        courseInfo: MOCK_COURSE_INFO,
        modules: MOCK_MODULES,
        students: MOCK_STUDENTS,
        submissions: MOCK_SUBMISSIONS,
        liveSessions: MOCK_LIVE_SESSIONS,
        isLive: false
      };
    }

    try {
      const response = await fetch(`${this.gasUrl}?action=get_all`);
      const result = await response.json();
      
      if (result.status === 'success' && result.data) {
        return {
          courseInfo: result.data.course || MOCK_COURSE_INFO,
          modules: result.data.modules && result.data.modules.length > 0 ? result.data.modules : MOCK_MODULES,
          students: result.data.students && result.data.students.length > 0 ? result.data.students : MOCK_STUDENTS,
          submissions: result.data.submissions && result.data.submissions.length > 0 ? result.data.submissions : MOCK_SUBMISSIONS,
          liveSessions: result.data.sessions && result.data.sessions.length > 0 ? result.data.sessions : MOCK_LIVE_SESSIONS,
          isLive: true
        };
      }
    } catch (err) {
      console.warn('Lỗi kết nối Google Sheets Live Backend, chuyển sang Mock Data Engine:', err);
    }

    return {
      courseInfo: MOCK_COURSE_INFO,
      modules: MOCK_MODULES,
      students: MOCK_STUDENTS,
      submissions: MOCK_SUBMISSIONS,
      liveSessions: MOCK_LIVE_SESSIONS,
      isLive: false
    };
  }

  // Send Gmail Alert via Apps Script API
  public static async sendGmailAlert(
    recipientEmail: string,
    subject: string,
    htmlBody: string
  ): Promise<{ success: boolean; message: string }> {
    if (!this.isConnected()) {
      // Simulate Gmail send in demo mode
      console.log(`[Demo Gmail Sim] Sent to ${recipientEmail} | Subject: ${subject}`);
      return {
        success: true,
        message: `[Demo Mode] Email giả lập đã được gửi tới ${recipientEmail}. Đã ghi log hệ thống!`
      };
    }

    try {
      const response = await fetch(this.gasUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'send_gmail_alert',
          recipientEmail,
          subject,
          htmlBody
        })
      });

      const res = await response.json();
      if (res.status === 'success') {
        return { success: true, message: res.message };
      }
      return { success: false, message: res.message || 'Lỗi gửi Gmail.' };
    } catch (err: any) {
      return { success: false, message: 'Lỗi mạng khi gọi Gmail API: ' + err.toString() };
    }
  }

  // Update Grade in Google Sheet
  public static async gradeSubmission(
    submissionId: string,
    score: number,
    feedback: string,
    studentEmail?: string,
    studentName?: string,
    assignmentTitle?: string,
    notifyStudent: boolean = true
  ): Promise<{ success: boolean; message: string }> {
    if (!this.isConnected()) {
      return {
        success: true,
        message: `[Demo Mode] Đã chấm điểm ${score}/100 cho bài nộp #${submissionId}!`
      };
    }

    try {
      const response = await fetch(this.gasUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'update_student_grade',
          submissionId,
          score,
          feedback,
          studentEmail,
          studentName,
          assignmentTitle,
          notifyStudent
        })
      });

      const res = await response.json();
      return { success: res.status === 'success', message: res.message };
    } catch (err: any) {
      return { success: false, message: 'Lỗi đồng bộ Google Sheet: ' + err.toString() };
    }
  }

  // Create Google Meet Live Session
  public static async createGoogleMeet(
    title: string,
    startTime: string,
    endTime: string
  ): Promise<{ success: boolean; meetUrl: string; message: string }> {
    if (!this.isConnected()) {
      const fakeUrl = `https://meet.google.com/visia-${Math.random().toString(36).substring(2, 8)}`;
      return {
        success: true,
        meetUrl: fakeUrl,
        message: `[Demo Mode] Đã khởi tạo phòng Google Meet thành công: ${fakeUrl}`
      };
    }

    try {
      const response = await fetch(this.gasUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'create_meet_event',
          title,
          startTime,
          endTime
        })
      });
      const res = await response.json();
      return {
        success: res.status === 'success',
        meetUrl: res.meetUrl || 'https://meet.google.com/',
        message: res.message
      };
    } catch (err: any) {
      return {
        success: false,
        meetUrl: 'https://meet.google.com/',
        message: 'Lỗi gọi Google Calendar API: ' + err.toString()
      };
    }
  }
}
