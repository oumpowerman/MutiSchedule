import { 
  LayoutDashboard, 
  Film, 
  Calendar, 
  Users, 
  Bell, 
  Sparkles, 
  ChevronRight,
  Database,
  RefreshCw,
  LogOut,
  LogIn,
  FolderOpen
} from 'lucide-react';
import { SocialAccount } from '../types';

interface SidebarProps {
  currentTab: string;
  setTab: (tab: string) => void;
  accounts: SocialAccount[];
  activeGroup: string;
  setActiveGroup: (group: string) => void;
  unreadCount: number;
  isFirebaseActive: boolean;
  currentUser: any | null;
  onLogout: () => void;
  onLogin: () => void;
}

export default function Sidebar({
  currentTab,
  setTab,
  accounts,
  activeGroup,
  setActiveGroup,
  unreadCount,
  isFirebaseActive,
  currentUser,
  onLogout,
  onLogin
}: SidebarProps) {
  // Extract unique channel groups for profile account switching
  const groups = Array.from(new Set(accounts.map(acc => acc.channelGroup)));

  const menuItems = [
    { id: 'dashboard', label: 'แผงควบคุมหลัก', desc: 'วิเคราะห์ข้อมูลเชิงลึก 📊', icon: LayoutDashboard },
    { id: 'composer', label: 'สร้างคลิป & โพสต์ใหม่', desc: 'อัปโหลดคลิป & วางแผน AI ✨', icon: Film },
    { id: 'calendar', label: 'ปฏิทินตั้งเวลา', desc: 'ดูแลคลังคอนเทนต์รายเดือน 📅', icon: Calendar },
    { id: 'accounts', label: 'การจัดการบัญชี', desc: 'เชื่อมต่อ & ดูแลทุกช่องทาง 🌐', icon: Users },
  ];

  return (
    <aside className="hidden md:flex w-80 bg-slate-900 border-r border-slate-800 text-slate-100 flex-col h-screen shrink-0 font-sans">
      {/* Platform Branding Header */}
      <div className="p-6 border-b border-slate-800/80 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Sparkles className="w-5 h-5 text-white animate-pulse" />
          </div>
          <div>
            <span className="text-lg font-semibold tracking-tight block bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
              Khotjeng Social
            </span>
            <span className="text-xs text-indigo-400 font-medium tracking-wide">
              CROSS-PLATFORM PRO v4.1
            </span>
          </div>
        </div>
      </div>

      {/* Account Profile Switcher ("สามารถ switch account ไปดูช่องอื่นได้ด้วย") */}
      <div className="p-4 mx-4 my-3 rounded-2xl bg-slate-950/45 border border-slate-800/80">
        <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block mb-2 px-1">
          สลับกลุ่มโปรไฟล์ / แบรนด์ดิ้ง
        </label>
        <div className="relative">
          <select 
            value={activeGroup} 
            onChange={(e) => setActiveGroup(e.target.value)}
            className="w-full bg-slate-950 hover:bg-slate-900 text-xs text-slate-200 py-2.5 px-3 rounded-xl border border-slate-800/90 focus:border-indigo-500/50 focus:outline-none cursor-pointer transition-all pr-8 appearance-none font-medium"
            id="group-switcher-select"
          >
            {groups.length > 0 ? (
              groups.map(grp => (
                <option key={grp} value={grp}>
                  📂 {grp}
                </option>
              ))
            ) : (
              <option value="กลุ่มหลัก (Main Brand)">📂 กลุ่มหลัก (Main Brand)</option>
            )}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-400">
            <ChevronRight className="w-3.5 h-3.5 rotate-90" />
          </div>
        </div>

        {/* Selected group info status */}
        <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400 px-1 font-mono">
          <span className="flex items-center gap-1">
            <FolderOpen className="w-3 h-3 text-indigo-400" />
            บัญชีที่ใช้งานอยู่:
          </span>
          <span className="text-indigo-400 font-semibold">
            {accounts.filter(a => a.channelGroup === activeGroup).length} ช่องทาง
          </span>
        </div>
      </div>

      {/* Primary Navigation Options */}
      <nav className="flex-1 px-4 py-3 space-y-1 overflow-y-auto">
        <div className="text-[10px] uppercase font-bold tracking-widest text-slate-500 px-2 py-1.5 block">
          เมนูการจัดการหลัก
        </div>

        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`w-full text-left flex items-center gap-3.5 px-3.5 py-3 rounded-xl transition-all duration-350 select-none group relative cursor-pointer ${
                isActive 
                  ? 'bg-gradient-to-r from-indigo-500/15 via-indigo-500/5 to-transparent text-indigo-400 font-medium border border-indigo-500/20 shadow-md shadow-indigo-950/20'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 border border-transparent'
              }`}
              id={`sidebar-item-${item.id}`}
            >
              <div className={`p-1.5 rounded-lg transition-transform group-hover:scale-105 duration-300 ${
                isActive ? 'text-indigo-400 bg-indigo-500/10' : 'text-slate-400 group-hover:text-slate-200 bg-slate-950/60'
              }`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <span className="text-sm block">{item.label}</span>
                <span className="text-[10px] text-slate-500 group-hover:text-slate-400 block truncate">
                  {item.desc}
                </span>
              </div>
              {isActive && (
                <div className="w-1.5 h-6 rounded-full bg-indigo-500 absolute -left-0.5" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Cloud Connectivity Status Notification Panel */}
      <div className="p-4 m-4 rounded-2xl bg-gradient-to-b from-slate-950 to-slate-950/60 border border-slate-800/80 flex flex-col gap-2 font-sans text-xs">
        <div className="flex items-center justify-between">
          <span className="text-slate-400 flex items-center gap-1">
            <Database className="w-3.5 h-3.5 text-indigo-400" />
            ระบบฐานข้อมูล Cloud
          </span>
          <span className={`px-2 py-0.5 rounded-full text-[9px] font-mono leading-none ${
            isFirebaseActive 
              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
              : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
          }`}>
            ● {isFirebaseActive ? 'FIREBASE SECURE' : 'LOCAL CACHE'}
          </span>
        </div>
        <p className="text-slate-500 text-[10px] leading-relaxed">
          {isFirebaseActive 
            ? 'ประสานข้อมูลของคุณกับโมดูลคลาวด์แบบเรียลไทม์ ตรวจสอบความปลอดภัยด้วย Attribute-Based Access Control 🔐'
            : 'ข้อมูลสำรองจำลองชั่วคราวบน Local Cache เท่านั้น คุณสามารถเชื่อมระบบเซิร์ฟเวอร์จริงได้ทุกเมื่อ'}
        </p>
      </div>

      {/* Connected Network Channels Info Footer */}
      <div className="p-4 border-t border-slate-800/65 flex items-center justify-between bg-slate-950/80">
        <div className="flex items-center gap-3 min-w-0">
          <div className="relative shrink-0">
            <img 
              src={currentUser?.photoURL || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"} 
              alt="User avatar" 
              className="w-9 h-9 rounded-full ring-2 ring-indigo-500/40"
            />
            <div className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-slate-950 ${currentUser ? 'bg-indigo-500' : 'bg-slate-500'}`} />
          </div>
          <div className="min-w-0">
            <span className="text-xs font-semibold text-slate-200 block truncate leading-tight">
              {currentUser?.displayName || currentUser?.email || 'นักวางแผนทดสอบ'}
            </span>
            <span className="text-[10px] text-indigo-400 block font-mono truncate">
              {currentUser ? 'ผู้ใช้คลาวด์ยืนยัน 🚀' : 'โหมด Sandbox ดั้งเดิม'}
            </span>
          </div>
        </div>

        {currentUser ? (
          <button 
            onClick={onLogout}
            title="ออกจากระบบ"
            className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-slate-800/50 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        ) : (
          <button 
            onClick={onLogin}
            title="เชื่อมระบบคลาวด์จริง"
            className="p-1.5 rounded-lg text-indigo-400 hover:text-indigo-300 hover:bg-slate-800/50 transition-colors cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
          </button>
        )}
      </div>
    </aside>
  );
}
