import { 
  createContext, 
  useContext, 
  useState, 
  useEffect, 
  ReactNode 
} from 'react';
import { SocialAccount, PostDraft, RealtimeAlert } from '../types';
import { useAuth } from './AuthContext';
import { 
  INITIAL_ACCOUNTS, 
  INITIAL_POSTS, 
  INITIAL_ALERTS, 
  MOCK_DASHBOARD_METRIC 
} from '../mockData';
import { 
  subscribeToAccounts,
  subscribeToPosts,
  subscribeToAlerts,
  addSocialAccount,
  removeSocialAccount,
  addPostDraft,
  addRealtimeAlert,
  updateAlertRead,
  clearAllUserAlerts
} from '../lib/dbService';

export interface ToastInfo {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'warning' | 'info' | 'ai';
}

interface WorkspaceContextType {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  activeGroup: string;
  setActiveGroup: (group: string) => void;
  posts: PostDraft[];
  accounts: SocialAccount[];
  alerts: RealtimeAlert[];
  unreadAlertsCount: number;
  activeToast: ToastInfo | null;
  setActiveToast: (toast: ToastInfo | null) => void;
  triggerNotification: (title: string, message: string, type: 'success' | 'warning' | 'info' | 'ai') => void;
  handlePostCreated: (post: PostDraft) => Promise<void>;
  handleAddAccount: (acc: SocialAccount) => Promise<void>;
  handleRemoveAccount: (id: string) => Promise<void>;
  handleMarkAlertRead: (id: string) => Promise<void>;
  handleClearAllAlerts: () => Promise<void>;
  showSandboxFallback: boolean;
  setShowSandboxFallback: (val: boolean) => void;
}

const WorkspaceContext = createContext<WorkspaceContextType | undefined>(undefined);

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const { currentUser } = useAuth();
  const [showSandboxFallback, setShowSandboxFallback] = useState(false);
  const [currentTab, setCurrentTab] = useState<string>('dashboard');
  const [activeGroup, setActiveGroup] = useState<string>('กลุ่มหลัก (Main Brand)');

  // Main list states
  const [posts, setPosts] = useState<PostDraft[]>(INITIAL_POSTS);
  const [accounts, setAccounts] = useState<SocialAccount[]>(INITIAL_ACCOUNTS);
  const [alerts, setAlerts] = useState<RealtimeAlert[]>(INITIAL_ALERTS);

  // Floating toast notification banner
  const [activeToast, setActiveToast] = useState<ToastInfo | null>(null);

  // Inform context users when auth state transitions
  useEffect(() => {
    if (currentUser) {
      setShowSandboxFallback(false);
      triggerNotification(
        '🔑 เข้าสู่ระบบระบบจริงสำเร็จ (Cloud Logged)', 
        `ยินดีต้อนรับกลับค่ะคุณ ${currentUser.displayName || currentUser.email} ข้อมูลทุกแพลตฟอร์มของคุณเชื่อมต่อเรียลไทม์แล้ว`, 
        'success'
      );
    }
  }, [currentUser]);

  // Reactive data subscription: Firestore Real-time DB vs Offline LocalStorage Mode
  useEffect(() => {
    if (!currentUser) {
      // Local sandbox offline syncing
      const savedPosts = localStorage.getItem('khotjeng_posts');
      const savedAccs = localStorage.getItem('khotjeng_accounts');
      const savedAlrts = localStorage.getItem('khotjeng_alerts');
      
      if (savedPosts) setPosts(JSON.parse(savedPosts));
      else setPosts(INITIAL_POSTS);

      if (savedAccs) setAccounts(JSON.parse(savedAccs));
      else setAccounts(INITIAL_ACCOUNTS);

      if (savedAlrts) setAlerts(JSON.parse(savedAlrts));
      else setAlerts(INITIAL_ALERTS);

      return;
    }

    // Active Firestore cloud subscribers block for persistent operations.
    const unsubAccs = subscribeToAccounts(currentUser.uid, (data) => {
      setAccounts(data);
    });
    const unsubPosts = subscribeToPosts(currentUser.uid, (data) => {
      setPosts(data);
    });
    const unsubAlerts = subscribeToAlerts(currentUser.uid, (data) => {
      setAlerts(data);
    });

    return () => {
      unsubAccs();
      unsubPosts();
      unsubAlerts();
    };
  }, [currentUser]);

  // Local sync mechanisms back to storage during sandbox iterations
  useEffect(() => {
    if (!currentUser) {
      localStorage.setItem('khotjeng_posts', JSON.stringify(posts));
    }
  }, [posts, currentUser]);

  useEffect(() => {
    if (!currentUser) {
      localStorage.setItem('khotjeng_accounts', JSON.stringify(accounts));
    }
  }, [accounts, currentUser]);

  useEffect(() => {
    if (!currentUser) {
      localStorage.setItem('khotjeng_alerts', JSON.stringify(alerts));
    }
  }, [alerts, currentUser]);

  // Universal alerting generator
  const triggerNotification = (
    title: string, 
    message: string, 
    type: 'success' | 'warning' | 'info' | 'ai'
  ) => {
    const id = `toast-${Date.now()}`;
    
    // Set active toast banner
    setActiveToast({ id, title, message, type });

    // Instantly append to current alert panel records
    const newAlert: Omit<RealtimeAlert, 'userId'> = {
      id: `alert-${Date.now()}-${Math.floor(Math.random() * 1050)}`,
      type,
      title,
      message,
      timestamp: new Date().toISOString(),
      read: false
    };

    if (currentUser) {
      addRealtimeAlert(currentUser.uid, newAlert);
    } else {
      setAlerts(prev => [newAlert as RealtimeAlert, ...prev]);
    }

    // Dismiss toast bar after 5.5s
    setTimeout(() => {
      setActiveToast((current) => current?.id === id ? null : current);
    }, 5500);
  };

  // State mutators (supporting cloud vs local runtime context matching)
  const handlePostCreated = async (newPost: PostDraft) => {
    if (currentUser) {
      await addPostDraft(currentUser.uid, newPost);
    } else {
      setPosts(prev => [newPost, ...prev]);
    }
  };

  const handleAddAccount = async (newAcc: SocialAccount) => {
    if (currentUser) {
      await addSocialAccount(currentUser.uid, newAcc);
    } else {
      setAccounts(prev => [...prev, newAcc]);
    }
  };

  const handleRemoveAccount = async (id: string) => {
    if (currentUser) {
      await removeSocialAccount(id);
    } else {
      setAccounts(prev => prev.filter(acc => acc.id !== id));
    }
  };

  const handleMarkAlertRead = async (id: string) => {
    if (currentUser) {
      await updateAlertRead(id, true);
    } else {
      setAlerts(prev => prev.map(a => a.id === id ? { ...a, read: true } : a));
    }
  };

  const handleClearAllAlerts = async () => {
    if (currentUser) {
      await clearAllUserAlerts(currentUser.uid, alerts.map(a => a.id));
    } else {
      setAlerts([]);
    }
  };

  const unreadAlertsCount = alerts.filter(a => !a.read).length;

  return (
    <WorkspaceContext.Provider value={{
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
    }}>
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext);
  if (context === undefined) {
    throw new Error('useWorkspace must be used within a WorkspaceProvider');
  }
  return context;
}
