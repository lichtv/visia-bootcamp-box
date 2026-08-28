import React, { useState } from 'react';
import {
  Database,
  CheckCircle2,
  Copy,
  ExternalLink,
  RefreshCw,
  Sparkles,
  AlertCircle,
  FileCode2,
  Mail,
  Video,
  GraduationCap
} from 'lucide-react';
import { GoogleSheetService } from '../services/googleSheetService';

interface GoogleEcosystemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConnected: () => void;
}

export const GoogleEcosystemModal: React.FC<GoogleEcosystemModalProps> = ({
  isOpen,
  onClose,
  onConnected
}) => {
  const [gasUrlInput, setGasUrlInput] = useState<string>(GoogleSheetService.getGasUrl());
  const [isTesting, setIsTesting] = useState<boolean>(false);
  const [testResult, setTestResult] = useState<{ success: boolean; msg: string } | null>(null);
  const [isCopied, setIsCopied] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleTestConnection = async () => {
    setIsTesting(true);
    GoogleSheetService.setGasUrl(gasUrlInput);
    const result = await GoogleSheetService.pingBackend();
    setIsTesting(false);
    setTestResult({ success: result.success, msg: result.message });
    if (result.success) {
      onConnected();
    }
  };

  const handleCopyScriptCode = () => {
    const gasCode = `// VISIA BOOTCAMP BOX - GOOGLE APPS SCRIPT BACKEND
function doGet(e) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var action = e.parameter.action || 'get_all';
  if (action === 'ping') return jsonResponse({ status: 'ok', message: 'VISIA Backend Operational' });
  return jsonResponse({
    status: 'success',
    data: {
      course: getSheetDataAsObjects(ss, 'Course_Info'),
      modules: getSheetDataAsObjects(ss, 'Modules'),
      students: getSheetDataAsObjects(ss, 'Students'),
      submissions: getSheetDataAsObjects(ss, 'Submissions')
    }
  });
}
function doPost(e) {
  var postData = JSON.parse(e.postData.contents);
  if (postData.action === 'send_gmail_alert') {
    MailApp.sendEmail({ to: postData.recipientEmail, subject: postData.subject, htmlBody: postData.htmlBody, name: 'VISIA Coordinator' });
    return jsonResponse({ status: 'success', message: 'Mail sent via Gmail API' });
  }
  return jsonResponse({ status: 'error', message: 'Unknown action' });
}
function jsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
function getSheetDataAsObjects(ss, name) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) return [];
  var data = sheet.getDataRange().getValues();
  if (data.length <= 1) return [];
  var headers = data[0], res = [];
  for (var i = 1; i < data.length; i++) {
    var obj = {}; for (var j = 0; j < headers.length; j++) obj[headers[j]] = data[i][j];
    res.push(obj);
  }
  return res;
}`;
    navigator.clipboard.writeText(gasCode);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="glass-panel max-w-2xl w-full p-6 md:p-8 animate-fade-in max-h-[90vh] overflow-y-auto">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Google Ecosystem Setup Wizard</h3>
              <p className="text-xs text-slate-400">Kết nối Vercel Frontend với Google Sheets, Gmail & Google Meet</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white text-xs font-semibold"
          >
            Đóng ✕
          </button>
        </div>

        {/* Step-by-Step Instructions */}
        <div className="space-y-6">
          
          {/* Step 1 */}
          <div className="p-4 rounded-xl bg-[#131b2e]/60 border border-white/5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-indigo-400">BƯỚC 1: Khởi tạo Google Apps Script Code</span>
              <button
                onClick={handleCopyScriptCode}
                className="btn-secondary text-[11px] py-1 px-3"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{isCopied ? 'Đã sao chép!' : 'Copy mã Google Apps Script'}</span>
              </button>
            </div>
            <p className="text-xs text-slate-300">
              Mở Google Sheet của chương trình Bootcamp -&gt; Vào <strong>Extensions (Tiện ích mở rộng)</strong> -&gt; <strong>Apps Script</strong> -&gt; Dán đoạn mã nguồn đã copy.
            </p>
          </div>

          {/* Step 2 */}
          <div className="p-4 rounded-xl bg-[#131b2e]/60 border border-white/5 space-y-2">
            <span className="text-xs font-bold text-cyan-400">BƯỚC 2: Triển khai dưới dạng Web App (Deploy)</span>
            <p className="text-xs text-slate-300">
              Nhấn nút <strong>Deploy</strong> (Triển khai) -&gt; Select <strong>Web App</strong>:
            </p>
            <ul className="text-xs text-slate-400 list-disc pl-5 space-y-1">
              <li><strong>Execute as:</strong> Me (Địa chỉ Gmail của bạn)</li>
              <li><strong>Who has access:</strong> Anyone (Bất kỳ ai)</li>
            </ul>
          </div>

          {/* Step 3 */}
          <div className="p-4 rounded-xl bg-indigo-950/40 border border-indigo-500/30 space-y-3">
            <span className="text-xs font-bold text-emerald-400">BƯỚC 3: Dán Web App URL & Kiểm tra kết nối</span>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Google Apps Script Web App URL
              </label>
              <input
                type="url"
                value={gasUrlInput}
                onChange={(e) => setGasUrlInput(e.target.value)}
                placeholder="https://script.google.com/macros/s/.../exec"
                className="glass-input text-xs"
              />
            </div>

            <button
              onClick={handleTestConnection}
              disabled={isTesting}
              className="btn-primary text-xs w-full justify-center"
            >
              <RefreshCw className={`w-4 h-4 ${isTesting ? 'animate-spin' : ''}`} />
              <span>{isTesting ? 'Đang kiểm tra kết nối...' : 'Kiểm tra & Lưu Kết nối Google Sheet'}</span>
            </button>

            {testResult && (
              <div
                className={`p-3 rounded-lg border text-xs flex items-center gap-2 ${
                  testResult.success
                    ? 'bg-emerald-500/20 border-emerald-500/30 text-emerald-300'
                    : 'bg-rose-500/20 border-rose-500/30 text-rose-300'
                }`}
              >
                {testResult.success ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                )}
                <span>{testResult.msg}</span>
              </div>
            )}
          </div>

          {/* Google Ecosystem Integrated Capabilities */}
          <div className="pt-2">
            <h4 className="text-xs font-bold text-slate-300 mb-2">Các tiện ích đã được kích hoạt sẵn:</h4>
            <div className="grid grid-cols-3 gap-2 text-[11px]">
              <div className="p-2 rounded-lg bg-white/5 text-center text-slate-300 flex items-center justify-center gap-1">
                <Mail className="w-3.5 h-3.5 text-rose-400" />
                <span>Gmail MailApp API</span>
              </div>
              <div className="p-2 rounded-lg bg-white/5 text-center text-slate-300 flex items-center justify-center gap-1">
                <Video className="w-3.5 h-3.5 text-emerald-400" />
                <span>Google Meet Auto</span>
              </div>
              <div className="p-2 rounded-lg bg-white/5 text-center text-slate-300 flex items-center justify-center gap-1">
                <GraduationCap className="w-3.5 h-3.5 text-cyan-400" />
                <span>Google Classroom</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
