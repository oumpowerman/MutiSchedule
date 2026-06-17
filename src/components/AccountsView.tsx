import React, { useState } from 'react';
import { SocialAccount } from '../types';
import { 
  Facebook, 
  Instagram, 
  Youtube, 
  Twitter, 
  Smartphone, 
  Plus, 
  Check, 
  TrendingUp, 
  Search, 
  FolderLock, 
  Lock,
  ChevronRight,
  Sparkles,
  Link2,
  Trash2
} from 'lucide-react';

interface AccountsViewProps {
  accounts: SocialAccount[];
  activeGroup: string;
  setActiveGroup: (group: string) => void;
  onAddAccount: (acc: SocialAccount) => void;
  onRemoveAccount: (id: string) => void;
  triggerNotification: (title: string, message: string, type: 'success' | 'warning' | 'info' | 'ai') => void;
}

export default function AccountsView({ 
  accounts, 
  activeGroup, 
  setActiveGroup, 
  onAddAccount, 
  onRemoveAccount,
  triggerNotification 
}: AccountsViewProps) {
  const [showConnectModal, setShowConnectModal] = useState(false);
  const [newPlatform, setNewPlatform] = useState<'facebook' | 'instagram' | 'youtube' | 'tiktok' | 'x'>('facebook');
  const [newName, setNewName] = useState('');
  const [newHandle, setNewHandle] = useState('');
  const [newGroup, setNewGroup] = useState('กลุ่มหลัก (Main Brand)');
  const [newFollowers, setNewFollowers] = useState(10000);

  // Group mappings
  const uniqueGroups = Array.from(new Set(accounts.map(acc => acc.channelGroup)));

  // Platform styling mapping
  const getPlatformDetails = (platform: string) => {
    switch (platform) {
      case 'facebook': return { name: 'Facebook Page', icon: Facebook, color: 'text-blue-500', bg: 'bg-blue-500/10 border-blue-500/20' };
      case 'instagram': return { name: 'Instagram Creator', icon: Instagram, color: 'text-pink-500', bg: 'bg-pink-500/10 border-pink-500/20' };
      case 'youtube': return { name: 'YouTube Channel', icon: Youtube, color: 'text-red-500', bg: 'bg-red-500/10 border-red-500/20' };
      case 'tiktok': return { name: 'TikTok Professional', icon: Smartphone, color: 'text-emerald-400', bg: 'bg-emerald-400/10 border-emerald-400/20' };
      case 'x': return { name: 'X Professional', icon: Twitter, color: 'text-slate-300', bg: 'bg-slate-300/10 border-slate-300/20' };
      default: return { name: 'Social Unit', icon: Link2, color: 'text-rose-500', bg: 'bg-rose-500/10 border-rose-500/20' };
    }
  };

  // Connect new social handle flow
  const handleConnectAccount = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newHandle.trim()) {
      alert('กรุณากรอกข้อมูลบัญชีให้ครบถ้วนก่อนเชื่อมต่อค่ะ');
      return;
    }

    const newAcc: SocialAccount = {
      id: `acc-${Date.now()}`,
      platform: newPlatform,
      name: newName,
      handle: newHandle.startsWith('@') ? newHandle : `@${newHandle}`,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80', // generic premium avatar
      followers: Number(newFollowers),
      channelGroup: newGroup,
      status: 'connected'
    };

    onAddAccount(newAcc);
    triggerNotification('🌐 เชื่อมโยงบัญชีสัมฤทธิ์ผล', `เชื่อมโยงบัญชี "${newName}" เรียบร้อยในกลุ่ม ${newGroup}`, 'success');
    
    // reset states
    setNewName('');
    setNewHandle('');
    setShowConnectModal(false);
  };

  const handleDeleteAccountLocal = (id: string, name: string) => {
    onRemoveAccount(id);
    triggerNotification('🗑️ สำรองลบสิทธิ์เชื่อมต่อ', `ตัดสิทธิ์การตั้งเวลาของบัญชี "${name}" ออกจากระบบเวิร์กสเปซเรียบร้อย`, 'info');
  };

  return (
    <div className="flex-1 overflow-y-auto bg-slate-50 p-8 text-slate-800 font-sans">
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-indigo-600 uppercase tracking-widest block mb-1 font-sans">
            NETWORK INTEGRATION
          </span>
          <h1 className="text-2xl font-bold text-slate-900 mb-2 font-sans">โครงสร้างสิทธิ์การจัดการบัญชี</h1>
          <p className="text-sm text-slate-500">
            เชื่อมพิกัดและสลับการตั้งเวลาข้ามแบรนด์ ช่องทางการตลาด หรือโปรไฟล์อื่นได้อิสระ
          </p>
        </div>

        <button
          onClick={() => setShowConnectModal(true)}
          className="bg-indigo-600 hover:bg-indigo-700 font-semibold text-xs py-2.5 px-4.5 rounded-xl text-white flex items-center gap-1.5 transition-all shadow-lg shadow-indigo-650/10 self-start md:self-auto cursor-pointer"
          id="add-account-trigger-btn"
        >
          <Plus className="w-4.5 h-4.5" />
          เชื่อมโยงบัญชีโซเชียลใหม่ 🌐
        </button>
      </div>

      {/* Main view content body */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* Account group details column list */}
        <div className="xl:col-span-2 space-y-6">
          <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
            <h2 className="text-sm font-bold text-slate-900 mb-2 font-sans">บัญชีทั้งหมดที่ระบบกำลังดูแลอยู่ (Connected Accounts List)</h2>
            <p className="text-xs text-slate-550 mb-6 leading-relaxed">
              สตรีมเวลาโพสต์และดันโพสต์อ้างอิงตรงตามสิทธิ์ Token ตรรกศาสตร์ความปลอดภัย
            </p>

            <div className="space-y-4">
              {accounts.map(acc => {
                const det = getPlatformDetails(acc.platform);
                const PlatformIcon = det.icon;
                const isSelectedGroup = acc.channelGroup === activeGroup;

                return (
                  <div 
                    key={acc.id}
                    className={`p-4 rounded-xl border flex items-center justify-between gap-4 transition-all ${
                      isSelectedGroup 
                        ? 'bg-indigo-50/20 border-indigo-200 shadow-sm' 
                        : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="relative">
                        <img 
                          src={acc.avatar} 
                          alt={acc.name} 
                          className="w-12 h-12 rounded-full border border-slate-100"
                        />
                        <div className={`absolute -bottom-1 -right-1 p-1 rounded-full ${det.bg} border-2 border-white`}>
                          <PlatformIcon className={`w-3.5 h-3.5 ${det.color}`} />
                        </div>
                      </div>

                      <div className="min-w-0 leading-tight font-sans">
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          <span className="text-sm font-bold text-slate-800 font-sans block truncate max-w-[200px]">
                            {acc.name}
                          </span>
                          <span className="text-[9px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 border border-slate-200 font-mono font-medium">
                            {acc.channelGroup}
                          </span>
                        </div>
                        <span className="text-[11px] text-slate-450 block font-mono">
                          {acc.handle}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-6 shrink-0">
                      <div className="text-right">
                        <span className="text-xs font-bold text-slate-800 block font-mono">
                          {acc.followers.toLocaleString()}
                        </span>
                        <span className="text-[10px] text-slate-450 font-medium block font-sans">
                          Followers
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {/* Selector indicator */}
                        {isSelectedGroup ? (
                          <span className="px-2.5 py-1 text-[9px] font-bold font-mono bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full flex items-center gap-1">
                            <Check className="w-3 h-3" /> ACTIVE GROUP
                          </span>
                        ) : (
                          <button
                            onClick={() => setActiveGroup(acc.channelGroup)}
                            className="text-[9px] text-indigo-600 font-bold hover:text-indigo-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 py-1.5 px-2.5 rounded-lg transition-all cursor-pointer"
                          >
                            SELECT GROUP
                          </button>
                        )}
                        {/* Delete capability */}
                        <button
                          onClick={() => handleDeleteAccountLocal(acc.id, acc.name)}
                          className="p-1.5 rounded-lg bg-slate-50 hover:bg-red-50 border border-slate-200 hover:border-red-200 text-slate-450 hover:text-red-650 transition-all cursor-pointer"
                          title="ตัดสิทธิ์การลงสัญญาณเชื่อมโยง"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Info pane showcasing group switching explanation */}
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-4 shadow-sm font-sans">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-150">
              <Sparkles className="w-4.5 h-4.5 text-indigo-600" />
              <h3 className="text-sm font-bold text-slate-900">ระบบสลับกลุ่มบัญชีอัจฉริยะ (Group Switcher Guide)</h3>
            </div>
            
            <p className="text-xs text-slate-500 leading-relaxed font-sans">
              แพลตฟอร์มพรีเมียมของเราจัดกลุ่มช่องทางโซเชียลตามแคมเปญหรือกลุ่มแบรนด์ดิ้งเพื่อความสะดวกสบายและเป็นระเบียบเรียบร้อยสูงสุด 💎
            </p>

            <div className="space-y-3 font-sans">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 space-y-1">
                <span className="text-indigo-600 font-bold block">1. เลือกหรือจัดกลุ่ม (Category Groups)</span>
                <span>เหมาะสำหรับแยกกลุ่มการจัดการ เช่น จัดกลุ่ม "กลุ่มหลัก" สำหรับดูสถิติตัวหลัก และกลุ่มแยก "บริการลูกค้า" สำหรับแนวทางแคมเปญย่อยโดยสิทธิ์จะไม่เกะกะร่วมกัน</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 space-y-1">
                <span className="text-indigo-600 font-bold block">2. วิเคราะห์เฉพาะกลุ่ม (Isolated Analytics View)</span>
                <span>เมื่อผู้ใช้ทำการคลิกสลับกลุ่มตัวแบรนด์ ทั้งแดชบอร์ดสถิติวิเคราะห์เชิงลึก เส้นกราฟ ปฏิทินตั้งเวลา และตัวเลือกสร้างโพสต์จะดัดแปลงให้รองรับแค่นั้นทันที</span>
              </div>
            </div>

            <div className="p-3.5 bg-indigo-50/50 rounded-xl border border-indigo-100 flex items-start gap-3 mt-4 text-[11px] text-indigo-750 leading-relaxed">
              <Lock className="w-4 h-4 shrink-0 mt-0.5 text-indigo-600" />
              <span>ความปลอดภัยสูงสุด: การเชื่อมต่อใช้ระบบเซิร์ฟเวอร์ proxy ข้ามเครื่องที่ปลอดภัย 100% สิทธิ์การเข้าถึงของคุณจะปลอดภัยไร้ความกังวลชั่วอายุนาน</span>
            </div>
          </div>
        </div>

      </div>

      {/* Connection simulator Modal window ("เชื่อมโยงพร้อมสเก็ตดิวแคมเปญใหม่") */}
      {showConnectModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-md overflow-hidden shadow-xl text-slate-800 font-sans">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <span className="text-sm font-bold text-slate-900 flex items-center gap-1.5 font-sans">
                <Plus className="w-4 h-4 text-indigo-600" />
                เชื่อมโยงช่องทางดักอัลกอริทึมชิ้นใหม่
              </span>
              <button 
                onClick={() => setShowConnectModal(false)}
                className="text-xs text-slate-400 hover:text-slate-600 font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleConnectAccount} className="p-6 space-y-4 font-sans">
              {/* Platforms choices */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-2">เลือกแพลตฟอร์มปลายทาง</label>
                <div className="grid grid-cols-5 gap-2">
                  {(['facebook', 'instagram', 'youtube', 'tiktok', 'x'] as const).map(plat => {
                    const det = getPlatformDetails(plat);
                    const PlatIcon = det.icon;
                    const isSel = newPlatform === plat;
                    return (
                      <button
                        key={plat}
                        type="button"
                        onClick={() => setNewPlatform(plat)}
                        className={`p-2.5 rounded-xl border flex flex-col items-center gap-1 transition-all cursor-pointer ${
                          isSel 
                            ? 'bg-indigo-50 border-indigo-500 text-indigo-700 font-bold' 
                            : 'bg-slate-50 border-slate-200 text-slate-500 hover:border-slate-350'
                        }`}
                      >
                        <PlatIcon className={`w-4 h-4 ${det.color}`} />
                        <span className="text-[9px] uppercase tracking-wide">{plat}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Name fields */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5" htmlFor="acc-name">ชื่อหน้าเพจ / ชื่อบัญชี (Name)</label>
                <input
                  type="text"
                  id="acc-name"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="เช่น: ขยี้ข่าวโซเชียลหลัก หรือ แบรนด์ย่อย..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-indigo-500 text-slate-800"
                  required
                />
              </div>

              {/* Handling handles */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5" htmlFor="acc-handle">แฮนเดิล / ลิงก์อ้างอิง (Handle)</label>
                <input
                  type="text"
                  id="acc-handle"
                  value={newHandle}
                  onChange={(e) => setNewHandle(e.target.value)}
                  placeholder="เช่น: @khotjeng.main หรือ TechGroup..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-indigo-500 text-slate-800 font-mono"
                  required
                />
              </div>

              {/* Group choices */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5" htmlFor="acc-group">จัดอยู่ในกลุ่มแคมเปญ (Group)</label>
                <select
                  id="acc-group"
                  value={newGroup}
                  onChange={(e) => setNewGroup(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-indigo-500 text-slate-800 cursor-pointer"
                >
                  <option value="กลุ่มหลัก (Main Brand)">📂 กลุ่มหลัก (Main Brand)</option>
                  <option value="ช่องรีวิวบันเทิง (Review Ent)">📂 ช่องรีวิวบันเทิง (Review Ent)</option>
                  <option value="บริการลูกค้า TechLab (Client Space)">📂 บริการลูกค้า TechLab (Client Space)</option>
                  <option value="กลุ่มเอเจนซี่ที่ปรึกษา (Advisory)">📂 กลุ่มเอเจนซี่ที่ปรึกษา (Advisory)</option>
                </select>
              </div>

              {/* Followers metric slider */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1" htmlFor="acc-followers">ผู้ติดตามเริ่มต้น (Followers Scale)</label>
                <div className="flex gap-3 items-center">
                  <input
                    type="range"
                    id="acc-followers"
                    min="1000"
                    max="1000000"
                    step="5000"
                    value={newFollowers}
                    onChange={(e) => setNewFollowers(Number(e.target.value))}
                    className="flex-1 cursor-pointer accent-indigo-600 text-xs bg-slate-100 rounded-lg"
                  />
                  <span className="text-xs font-bold font-mono text-indigo-700 min-w-[70px] text-right">
                    {newFollowers.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end gap-3.5">
                <button
                  type="button"
                  onClick={() => setShowConnectModal(false)}
                  className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-500 hover:text-slate-800 py-2 px-4 rounded-xl text-xs font-semibold transition-all cursor-pointer"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-5 rounded-xl text-xs transition-all shadow-md shadow-indigo-600/10 cursor-pointer"
                >
                  ตกลงเชื่อมต่อสด 🤝
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
