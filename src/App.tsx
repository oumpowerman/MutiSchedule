import { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { WorkspaceProvider, useWorkspace } from './context/WorkspaceContext';
import { MOCK_DASHBOARD_METRIC } from './mockData';

// Subcomponents
import Sidebar from './components/Sidebar';
import MobileNavigation from './components/MobileNavigation';
import DashboardView from './components/DashboardView';
import ComposerView from './components/ComposerView';
import CalendarView from './components/CalendarView';
import AccountsView from './components/AccountsView';
import AlertsPanel from './components/AlertsPanel';
import LandingView from './components/LandingView';

import { 
  Bell, 
  CheckCircle2, 
  AlertTriangle, 
  Info, 
  X,
  FolderOpen,
  Sparkles
} from 'lucide-react';

// Unified scalable Wrapper App
export default function App() {
  return (
    <AuthProvider>
      <WorkspaceProvider>
        <AppContent />
      </WorkspaceProvider>
    </AuthProvider>
  );
}

// Highly elegant Inner Layout layer
function AppContent() {
  const { currentUser, login, logout } = useAuth();
  const {
    currentTab,
    setCurrentTab,
    activeGroup,
    setActiveGroup,
    posts,
    accounts,
    alerts,
    unreadAlertsCount,
    activeToast,
    setActiveToast,
    triggerNotification,
    handlePostCreated,
    handleAddAccount,
    handleRemoveAccount,
    handleMarkAlertRead,
    handleClearAllAlerts,
    showSandboxFallback,
    setShowSandboxFallback
  } = useWorkspace();

  const handleGoogleLogin = async () => {
    try {
      await login();
    } catch (err) {
      triggerNotification('❌ ข้อผิดพลาด', 'ไม่สามารถเชื่อมโยงบัญชี Google ได้ กรุณาลองใหม่อีกครั้ง', 'warning');
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      triggerNotification('🚪 ออกจากระบบสำเร็จ', 'ลงชื่อออกจากระบบเรียบร้อย กลับคืนสู่โหมดจำลอง Sandbox', 'info');
    } catch (error) {
      console.error(error);
    }
  };

  // Show luxury real-system landing login option first
  if (!currentUser && !showSandboxFallback) {
    return (
      <LandingView 
        onLogin={handleGoogleLogin} 
        onGuestAccess={() => setShowSandboxFallback(true)} 
      />
    );
  }

  return (
    <div className="flex h-screen bg-slate-50 text-slate-800 font-sans overflow-hidden select-none antialiased">
      {/* 1. Left hand premium sidebar coordinator */}
      <Sidebar 
        currentTab={currentTab}
        setTab={setCurrentTab}
        accounts={accounts}
        activeGroup={activeGroup}
        setActiveGroup={setActiveGroup}
        unreadCount={unreadAlertsCount}
        isFirebaseActive={currentUser !== null}
        currentUser={currentUser}
        onLogout={handleLogout}
        onLogin={handleGoogleLogin}
      />

      {/* Mobile Navigation coordinator */}
      <MobileNavigation
        currentTab={currentTab}
        setTab={setCurrentTab}
        accounts={accounts}
        activeGroup={activeGroup}
        setActiveGroup={setActiveGroup}
        unreadCount={unreadAlertsCount}
        isFirebaseActive={currentUser !== null}
        currentUser={currentUser}
        onLogout={handleLogout}
        onLogin={handleGoogleLogin}
      />

      {/* 2. Right hand main layout body */}
      <div className="flex-1 flex flex-col min-w-0 relative pt-16 pb-16 md:pt-0 md:pb-0">
        {/* Top universal Header pane */}
        <header className="hidden md:flex h-20 border-b border-slate-200 bg-white px-8 items-center justify-between shrink-0 font-sans">
          {/* Left info: Active profiling scope badge */}
          <div className="flex items-center gap-3.5">
            <span className="text-xs text-slate-400 font-medium flex items-center gap-1.5">
              <FolderOpen className="w-4 h-4 text-indigo-600" />
              แบรนด์ปัจจุบัน (Workspace):
            </span>
            <span className="bg-indigo-50 border border-indigo-100 text-indigo-600 font-bold text-xs py-1 px-3 rounded-lg flex items-center gap-1.5 font-sans">
              👑 {activeGroup}
            </span>
            {!currentUser && (
              <span className="px-2 py-0.5 rounded-md text-[9px] font-bold bg-amber-50 text-amber-700 border border-amber-200 animate-pulse">
                Sandbox Mode (Offline Local)
              </span>
            )}
          </div>

          {/* Right info: UTC clock, notifications bell indicator */}
          <div className="flex items-center gap-6">
            
            {/* Real-time UTC status log clock */}
            <div className="text-right hidden md:block select-none leading-none">
              <span className="text-[10px] text-slate-400 block uppercase tracking-wide">
                เวลาเซิร์ฟเวอร์หลัก (ICT Zone)
              </span>
              <span className="text-xs font-semibold text-slate-700 font-mono inline-block mt-1">
                {new Date().toLocaleDateString('th-TH', { 
                  day: 'numeric', 
                  month: 'short', 
                  year: 'numeric' 
                })}
              </span>
            </div>

            {/* Notification bell badge */}
            <button
              onClick={() => setCurrentTab('alerts')}
              className="relative p-2 rounded-xl bg-slate-50 border border-slate-200 hover:border-slate-300 hover:bg-slate-100 text-slate-500 hover:text-slate-700 transition-all cursor-pointer"
              id="notifications-bell-btn"
            >
              <Bell className="w-4.5 h-4.5" />
              {unreadAlertsCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-indigo-600 text-[10px] font-bold text-white flex items-center justify-center border-2 border-white">
                  {unreadAlertsCount}
                </span>
              )}
            </button>
          </div>
        </header>

        {/* Dynamic Inner Tab View */}
        <main className="flex-1 flex min-h-0 relative select-text">
          {currentTab === 'dashboard' && (
            <DashboardView 
              accounts={accounts}
              activeGroup={activeGroup}
              metric={MOCK_DASHBOARD_METRIC}
              setTab={setCurrentTab}
            />
          )}

          {currentTab === 'composer' && (
            <ComposerView 
              accounts={accounts}
              activeGroup={activeGroup}
              onPostCreated={handlePostCreated}
              triggerNotification={triggerNotification}
            />
          )}

          {currentTab === 'calendar' && (
            <CalendarView 
              posts={posts}
              setTab={setCurrentTab}
            />
          )}

          {currentTab === 'accounts' && (
            <AccountsView 
              accounts={accounts}
              activeGroup={activeGroup}
              setActiveGroup={setActiveGroup}
              onAddAccount={handleAddAccount}
              onRemoveAccount={handleRemoveAccount}
              triggerNotification={triggerNotification}
            />
          )}

          {currentTab === 'alerts' && (
            <AlertsPanel 
              alerts={alerts}
              onMarkRead={handleMarkAlertRead}
              onClearAll={handleClearAllAlerts}
              triggerNotification={triggerNotification}
              setTab={setCurrentTab}
            />
          )}
        </main>
      </div>

      {/* 3. Global Floating Action Toast Notification */}
      {activeToast && (
        <div className="fixed top-6 right-6 z-50 animate-slide-in font-sans">
          <div className="flex gap-3 bg-white border border-slate-200 p-4 rounded-2xl shadow-xl backdrop-blur-md max-w-sm relative">
            <button
              onClick={() => setActiveToast(null)}
              className="absolute top-3 right-3 text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>

            {/* Notification icons */}
            <div className="shrink-0 mt-0.5">
              {activeToast.type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
              {activeToast.type === 'warning' && <AlertTriangle className="w-5 h-5 text-amber-500" />}
              {activeToast.type === 'ai' && <Sparkles className="w-5 h-5 text-indigo-500 animate-pulse" />}
              {activeToast.type === 'info' && <Info className="w-5 h-5 text-blue-550" />}
            </div>

            {/* Notification messages */}
            <div className="pr-4 select-text text-slate-800">
              <h4 className="text-xs font-bold text-slate-900 leading-tight mb-1 font-sans">
                {activeToast.title}
              </h4>
              <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
                {activeToast.message}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
