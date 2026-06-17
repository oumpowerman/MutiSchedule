import { RealtimeAlert } from '../types';
import { 
  Bell, 
  CheckCircle2, 
  AlertTriangle, 
  Info, 
  Sparkles, 
  X,
  Trash2,
  Clock
} from 'lucide-react';

interface AlertsPanelProps {
  alerts: RealtimeAlert[];
  onMarkRead: (id: string) => void;
  onClearAll: () => void;
  triggerNotification: (title: string, message: string, type: 'success' | 'warning' | 'info' | 'ai') => void;
  setTab: (tab: string) => void;
}

export default function AlertsPanel({ 
  alerts, 
  onMarkRead, 
  onClearAll, 
  triggerNotification,
  setTab
}: AlertsPanelProps) {
  
  // Icon style picker
  const getAlertStyle = (type: string) => {
    switch (type) {
      case 'success': 
        return { icon: CheckCircle2, bg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' };
      case 'warning': 
        return { icon: AlertTriangle, bg: 'bg-amber-500/10 text-amber-400 border-amber-500/20' };
      case 'ai': 
        return { icon: Sparkles, bg: 'bg-indigo-500/10 text-indigo-400 border-indigo-550/20' };
      default: 
        return { icon: Info, bg: 'bg-blue-500/10 text-blue-400 border-blue-550/20' };
    }
  };

  return (
    <div className="flex-1 overflow-y-auto bg-slate-900 p-8 text-slate-100 font-sans">
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-rose-500 uppercase tracking-widest block mb-1">
            REALTIME ALERTS
          </span>
          <h1 className="text-2xl font-bold text-white mb-2">บันทึกการแจ้งเตือนแบบเรียลไทม์</h1>
          <p className="text-sm text-slate-400">
            ติดตามจังหวะความสำเร็จของกระแสการดันโพสต์ และสัญญาณแคมเปญข้ามเครือข่ายพร้อมกัน
          </p>
        </div>

        {alerts.length > 0 && (
          <button
            onClick={onClearAll}
            className="text-xs text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700 bg-slate-950 py-2.5 px-4 rounded-xl flex items-center gap-1.5 transition-all self-start md:self-auto"
            id="clear-all-alerts-btn"
          >
            <Trash2 className="w-4 h-4 text-red-400" />
            ล้างบันทึกแจ้งเตือนทั้งหมด
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* Core alert items */}
        <div className="xl:col-span-2 space-y-4">
          {alerts.length > 0 ? (
            <div className="space-y-3.5">
              {alerts.map((alert) => {
                const det = getAlertStyle(alert.type);
                const Icon = det.icon;
                return (
                  <div
                    key={alert.id}
                    onClick={() => {
                      if (!alert.read) onMarkRead(alert.id);
                    }}
                    className={`p-4 rounded-xl border flex items-start justify-between gap-4 transition-all cursor-pointer ${
                      alert.read 
                        ? 'bg-slate-950/40 border-slate-900 opacity-60 hover:opacity-80' 
                        : 'bg-slate-950 border-rose-500/15 shadow-md shadow-rose-950/10'
                    }`}
                  >
                    <div className="flex gap-3.5">
                      <div className={`p-2 rounded-xl mt-0.5 ${det.bg}`}>
                        <Icon className="w-4.5 h-4.5" />
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className={`text-sm font-bold ${alert.read ? 'text-slate-300' : 'text-white'}`}>
                            {alert.title}
                          </h3>
                          {!alert.read && (
                            <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                          )}
                        </div>
                        <p className="text-xs text-slate-400 leading-relaxed font-sans max-w-xl">
                          {alert.message}
                        </p>
                        <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-mono pt-1">
                          <Clock className="w-3 h-3" />
                          {new Date(alert.timestamp).toLocaleTimeString('th-TH')} น. วันนี้
                        </div>
                      </div>
                    </div>

                    {!alert.read && (
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          onMarkRead(alert.id);
                        }}
                        className="text-[10px] bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-850 px-2.5 py-1 rounded-lg font-bold"
                        id={`mark-read-btn-${alert.id}`}
                      >
                        อ่านแล้ว
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="py-24 border-2 border-dashed border-slate-850 rounded-2xl flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center text-slate-500 mb-4 border border-slate-800">
                <Bell className="w-5 h-5" />
              </div>
              <span className="text-sm font-bold text-slate-300">
                ไม่มีข้อความแจ้งเตือนใหม่
              </span>
              <p className="text-xs text-slate-500 max-w-[240px] mt-2 leading-relaxed">
                ระบบสแตนด์บายตรวจดูเสมอ เมื่อโพสต์พับลิชข้ามซีกอัลกอริทึม ระบบจะดักสัญญาณแจ้งที่นี่ทันที
              </p>
            </div>
          )}
        </div>

        {/* Right Pane showcasing status guidelines */}
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-850">
              <Sparkles className="w-4.5 h-4.5 text-rose-500" />
              <h3 className="text-sm font-bold text-white">ระบบจัดการการสตรีมพรีเมียม</h3>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              การแจ้งเตือนทั้งหมดได้รับการปรับเทียบสัญญาณเรียบ เพื่อไม่ให้คุณพลาดกลไก "ดันโพสต์" ของทุกบัญชีดังนี้:
            </p>

            <ul className="space-y-3 font-sans text-xs text-slate-400 list-none pl-0">
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 font-bold">✓ สัญญาณบอทดันโพส</span>
                <span>ตรวจสอบพฤติกรรมการแชร์ของเพจ Facebook, แฮกแฮชแท็ก Tiktok เพื่อดันโพสต์</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-400 font-bold">✨ การวิเคราะห์ทองคำ</span>
                <span>เสนอแนะความมีปฏิสัมพันธ์เมื่อ AI พบช่องความเคลื่อนไหวจากกระแสหิมะในสังคมไทย</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-400 font-bold">⚠️ ปัญหาการลิ้งก์สัญญาณ</span>
                <span>แจ้งทันควันเมื่อ Token ตัวแพลตฟอร์มปลายทางต้องการการยืนยันตัวตนใหม่เพื่อสิทธิ์ความปลอดภัยสูงสุด</span>
              </li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
}
