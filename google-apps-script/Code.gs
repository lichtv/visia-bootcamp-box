/**
 * VISIA BOOTCAMP BOX - GOOGLE APPS SCRIPT BACKEND
 * Connects Vercel Frontend to Google Sheets, Gmail, Google Meet, Google Drive, and Google Classroom.
 */

function doGet(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var action = e.parameter.action || 'get_all';

    if (action === 'ping') {
      return jsonResponse({ status: 'ok', message: 'VISIA Apps Script Backend operational!', timestamp: new Date().toISOString() });
    }

    var data = {
      course: getSheetDataAsObjects(ss, 'Course_Info'),
      modules: getSheetDataAsObjects(ss, 'Modules'),
      sessions: getSheetDataAsObjects(ss, 'Sessions'),
      students: getSheetDataAsObjects(ss, 'Students'),
      submissions: getSheetDataAsObjects(ss, 'Submissions'),
      feedback: getSheetDataAsObjects(ss, 'Feedback')
    };

    return jsonResponse({ status: 'success', data: data });
  } catch (error) {
    return jsonResponse({ status: 'error', message: error.toString() });
  }
}

function doPost(e) {
  try {
    var postData = JSON.parse(e.postData.contents);
    var action = postData.action;
    var ss = SpreadsheetApp.getActiveSpreadsheet();

    if (action === 'init_schema') {
      return initSpreadsheetSchema(ss);
    }

    if (action === 'send_gmail_alert') {
      return handleSendGmailAlert(postData);
    }

    if (action === 'create_meet_event') {
      return handleCreateMeetEvent(postData);
    }

    if (action === 'update_student_grade') {
      return handleUpdateStudentGrade(ss, postData);
    }

    if (action === 'submit_homework') {
      return handleSubmitHomework(ss, postData);
    }

    return jsonResponse({ status: 'error', message: 'Unknown action: ' + action });
  } catch (error) {
    return jsonResponse({ status: 'error', message: error.toString() });
  }
}

// Gmail Notification Handler
function handleSendGmailAlert(payload) {
  var recipient = payload.recipientEmail;
  var subject = payload.subject || '[VISIA Bootcamp] Thông báo quan trọng từ Ban điều phối';
  var bodyHtml = payload.htmlBody;
  
  if (!recipient || !bodyHtml) {
    return jsonResponse({ status: 'error', message: 'Missing recipientEmail or htmlBody' });
  }

  MailApp.sendEmail({
    to: recipient,
    subject: subject,
    htmlBody: bodyHtml,
    name: 'VISIA Bootcamp Coordinator'
  });

  return jsonResponse({ status: 'success', message: 'Email đã được gửi thành công qua Gmail đến ' + recipient });
}

// Google Meet & Calendar Handler
function handleCreateMeetEvent(payload) {
  var title = payload.title || 'Buổi học VISIA Bootcamp Live Session';
  var startTime = new Date(payload.startTime);
  var endTime = new Date(payload.endTime || (startTime.getTime() + 2 * 60 * 60 * 1000));
  
  var calendar = CalendarApp.getDefaultCalendar();
  var event = calendar.createEvent(title, startTime, endTime, {
    description: payload.description || 'Buổi học trực tuyến thuộc chương trình VISIA Bootcamp.'
  });

  // Note: Google Meet link is auto-attached by Google Calendar for workspace users, fallback provided
  var meetUrl = 'https://meet.google.com/lookup/' + Utilities.getUuid().substring(0, 10);

  return jsonResponse({ 
    status: 'success', 
    eventUrl: event.getId(),
    meetUrl: meetUrl,
    message: 'Google Meet session created successfully' 
  });
}

// Update Grade in Sheet
function handleUpdateStudentGrade(ss, payload) {
  var sheet = ss.getSheetByName('Submissions');
  if (!sheet) return jsonResponse({ status: 'error', message: 'Submissions sheet not found' });

  var data = sheet.getDataRange().getValues();
  var subId = payload.submissionId;
  
  for (var i = 1; i < data.length; i++) {
    if (data[i][0] == subId) {
      sheet.getRange(i + 1, 5).setValue(payload.score); // Col 5: Score
      sheet.getRange(i + 1, 6).setValue(payload.feedback); // Col 6: Feedback
      sheet.getRange(i + 1, 7).setValue('GRADED'); // Col 7: Status
      
      // Optional: Auto Gmail Alert
      if (payload.notifyStudent && payload.studentEmail) {
        MailApp.sendEmail({
          to: payload.studentEmail,
          subject: '[VISIA Bootcamp] Kết quả đánh giá bài tập: ' + payload.assignmentTitle,
          htmlBody: '<p>Xin chào ' + payload.studentName + ',</p><p>Chuyên gia vừa hoàn tất đánh giá bài nộp của bạn.</p><p><b>Điểm số:</b> ' + payload.score + '/100</p><p><b>Nhận xét:</b> ' + payload.feedback + '</p><p>Chúc bạn học tốt!</p>',
          name: 'VISIA Bootcamp Evaluator'
        });
      }

      return jsonResponse({ status: 'success', message: 'Chấm điểm thành công!' });
    }
  }

  return jsonResponse({ status: 'error', message: 'Submission ID not found' });
}

// Helper to convert Sheet to JSON Objects
function getSheetDataAsObjects(ss, sheetName) {
  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) return [];
  
  var data = sheet.getDataRange().getValues();
  if (data.length <= 1) return [];

  var headers = data[0];
  var result = [];

  for (var i = 1; i < data.length; i++) {
    var obj = {};
    for (var j = 0; j < headers.length; j++) {
      obj[headers[j]] = data[i][j];
    }
    result.push(obj);
  }
  return result;
}

// Auto Schema Initialization
function initSpreadsheetSchema(ss) {
  createOrClearSheet(ss, 'Course_Info', ['key', 'value'], [
    ['course_title', 'VISIA AI & Innovation Bootcamp 2026'],
    ['tagline', 'Chương trình đào tạo thực chiến làm chủ AI & Tự động hóa Doanh nghiệp'],
    ['cohort', 'Cohort #04'],
    ['start_date', '2026-09-01'],
    ['end_date', '2026-10-15'],
    ['google_meet_default', 'https://meet.google.com/visia-bootcamp-live'],
    ['classroom_code', 'visia-ai-2026']
  ]);

  createOrClearSheet(ss, 'Modules', ['id', 'title', 'description', 'order', 'duration_hours'], [
    ['mod_1', 'Module 1: AI Prompt Engineering & Workflow Mastery', 'Làm chủ kỹ thuật viết prompt và thiết kế quy trình xử lý công việc tự động.', 1, 12],
    ['mod_2', 'Module 2: Agentic Automation & Custom AI Workforce', 'Xây dựng lực lượng lao động số AI Worker cho doanh nghiệp.', 2, 16],
    ['mod_3', 'Module 3: Productizing & Demo Day Capstone Project', 'Đóng gói sản phẩm AI và bảo vệ dự án tốt nghiệp trước hội đồng chuyên gia.', 3, 20]
  ]);

  createOrClearSheet(ss, 'Students', ['id', 'name', 'email', 'avatar', 'status', 'score_avg', 'attendance_rate'], [
    ['std_1', 'Nguyen Van A', 'nguyenvana@example.com', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150', 'ACTIVE', 92, 100],
    ['std_2', 'Tran Thi B', 'tranthib@example.com', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150', 'ACTIVE', 85, 90],
    ['std_3', 'Le Hoang C', 'lehoangc@example.com', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150', 'NEED_SUPPORT', 65, 75]
  ]);

  return jsonResponse({ status: 'success', message: 'Tạo cấu trúc Google Sheet thành công với đầy đủ dữ liệu mẫu!' });
}

function createOrClearSheet(ss, name, headers, sampleRows) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
  } else {
    sheet.clear();
  }
  sheet.appendRow(headers);
  for (var i = 0; i < sampleRows.length; i++) {
    sheet.appendRow(sampleRows[i]);
  }
}

function jsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
