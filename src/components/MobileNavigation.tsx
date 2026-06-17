import { useState } from 'react';
import { 
  Menu, 
  X, 
  LayoutDashboard, 
  Film, 
  Calendar, 
  Users, 
  Bell, 
  Database, 
  FolderOpen, 
  LogOut, 
  LogIn, 
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { SocialAccount } from '../types';

interface MobileNavigationProps {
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

export default function MobileNavigation({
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
}: MobileNavigationProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const groups = Array.from(new Set(accounts.map(acc => acc.channelGroup)));

  // Core navigation tabs
  const navItems = [
    { id: 'dashboard', label: 'แดชบอร์ด', icon: LayoutDashboard },
    { id: 'composer', label: 'ลงคลิป/โพสต์', icon: Film },
    { id: 'calendar', label: 'ปฏิทิน', icon: Calendar },
    { id: 'accounts', label: 'บัญชี', icon: Users },
  ];

  return (
    <div className="md:hidden block shrink-0 font-sans select-none">
      {/* 1. Dynamic Top Navigation Bar */}
      <header className="h-16 bg-slate-900 border-b border-slate-800 px-4 flex items-center justify-between fixed top-0 left-0 right-0 z-40">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsDrawerOpen(true)}
            className="p-2 -ml-1 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all active:scale-95 cursor-pointer"
            aria-label="Open workspace settings"
          >
            <Menu className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-1.5 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-lg">
            <FolderOpen className="w-3.5 h-3.5 text-indigo-400" />
            <span className="text-xs font-bold text-indigo-300 max-w-[120px] truncate">
              {activeGroup}
            </span>
          </div>
        </div>

        {/* Right side: Bell & Brand logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setTab('alerts')}
            className={`relative p-2 rounded-xl text-slate-400 hover:text-white transition-all active:scale-95 cursor-pointer ${
              currentTab === 'alerts' ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/35' : 'bg-transparent'
            }`}
          >
            <Bell className="w-4.5 h-4.5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
            )}
          </button>

          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
        </div>
      </header>

      {/* 2. Slide-out Navigation & Profile settings Drawer Drawer Overlay */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden font-sans">
          {/* Backdrop blur overlay */}
          <div 
            onClick={() => setIsDrawerOpen(false)}
            className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm transition-opacity"
          />

          {/* Actual lateral drawer */}
          <div className="absolute inset-y-0 left-0 max-w-xs w-full bg-slate-900 shadow-2xl flex flex-col z-50 border-r border-slate-800">
            {/* Drawer header */}
            <div className="p-5 border-b border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-sm font-bold text-white block">แบรนด์สแปนเนล</span>
                <span className="text-[10px] text-slate-400">สลับสิทธิ์การจัดการและเชื่อมระบบ</span>
              </div>
              <button 
                onClick={() => setIsDrawerOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Profile Workspace selection */}
            <div className="p-4 mx-4 my-3 rounded-2xl bg-slate-950 border border-slate-800/80">
              <label className="text-[9px] uppercase tracking-wider text-slate-400 font-bold block mb-1.5">
                เลือกกลุ่มธุรกิจ / แคมเปญ
              </label>
              <div className="relative">
                <select 
                  value={activeGroup} 
                  onChange={(e) => {
                    setActiveGroup(e.target.value);
                    setIsDrawerOpen(false);
                  }}
                  className="w-full bg-slate-950 hover:bg-slate-900 text-xs text-slate-200 py-2.5 px-3 rounded-xl border border-slate-800 focus:border-indigo-500/50 focus:outline-none cursor-pointer transition-all pr-8 appearance-none font-medium"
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
                  <ChevronRight className="w-3 h-3 rotate-90" />
                </div>
              </div>

              <div className="mt-2.5 flex items-center justify-between text-[10px] text-slate-450 font-mono">
                <span>ช่องทางที่เชื่อมต่อ:</span>
                <span className="text-indigo-400 font-bold">
                  {accounts.filter(a => a.channelGroup === activeGroup).length} ช่องทาง
                </span>
              </div>
            </div>

            {/* Middle options Scroll scope */}
            <div className="flex-1 overflow-y-auto px-4 py-2 space-y-4">
              {/* Cloud Database Logs & Status widget */}
              <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-300 font-medium flex items-center gap-1.5">
                    <Database className="w-3.5 h-3.5 text-indigo-400" />
                    Cloud Space db
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                </div>
                <p className="text-[10px] text-slate-500 leading-normal">
                  {isFirebaseActive 
                    ? 'สิทธิ์เชื่อมต่อ Firebase เรียลไทม์สมบูรณ์ มั่นคง ปลอดภัยตามมาตรฐานสากล'
                    : 'ทำงานบนโหมดจำลอง Sandbox ข้อมูลจะบันทึกแบบ Local ภายในเครื่อง'}
                </p>
              </div>
            </div>

            {/* Bottom Profile info / controls */}
            <div className="p-4 border-t border-slate-800 bg-slate-950/90 flex items-center justify-between">
              <div className="flex items-center gap-2.5 min-w-0">
                <img 
                  src={currentUser?.photoURL || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"} 
                  alt="User avatar" 
                  className="w-8 h-8 rounded-full ring-2 ring-indigo-500/30"
                />
                <div className="min-w-0">
                  <span className="text-xs font-semibold text-slate-200 block truncate leading-tight">
                    {currentUser?.displayName || currentUser?.email || 'นักวางแผนทดสอบ'}
                  </span>
                  <span className="text-[9px] text-indigo-400 block font-mono">
                    {currentUser ? 'Cloud Verified 用户' : 'Sandbox (Guest)'}
                  </span>
                </div>
              </div>

              {currentUser ? (
                <button 
                  onClick={() => {
                    onLogout();
                    setIsDrawerOpen(false);
                  }}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-slate-800/50 transition-colors cursor-pointer"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              ) : (
                <button 
                  onClick={() => {
                    onLogin();
                    setIsDrawerOpen(false);
                  }}
                  className="p-1.5 rounded-lg text-indigo-400 hover:text-indigo-300 hover:bg-slate-800/50 transition-colors cursor-pointer"
                  title="Cloud Sync"
                >
                  <LogIn className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 3. Easy-To-Reach Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 h-16 bg-slate-900 border-t border-slate-800 z-40 flex items-center justify-around px-2 pb-safe shadow-xl">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`flex-1 flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl transition-all duration-200 relative cursor-pointer ${
                isActive ? 'text-indigo-400 font-bold' : 'text-slate-450 hover:text-slate-300'
              }`}
            >
              <div className={`p-1 rounded-lg ${
                isActive ? 'bg-indigo-500/10 text-indigo-400' : 'text-slate-450'
              }`}>
                <Icon className="w-4.5 h-4.5" />
              </div>
              <span className="text-[10px] tracking-wide block truncate">{item.label}</span>
              {isActive && (
                <div className="absolute top-0 w-8 h-0.5 bg-indigo-500 rounded-full" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Safe Area Spacer to push layout content up when navbar is active */}
      <div className="h-16" />
    </div>
  );
}
