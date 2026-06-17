import { 
  Facebook, 
  Instagram, 
  Youtube, 
  Twitter, 
  Smartphone, 
  Zap 
} from 'lucide-react';
import { SocialAccount } from '../../types';

interface ChannelNetworkStatusProps {
  activeGroupAccounts: SocialAccount[];
}

export default function ChannelNetworkStatus({ activeGroupAccounts }: ChannelNetworkStatusProps) {
  // Format numbers custom local helper
  const formatNum = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(2) + ' ล้านคน';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'k';
    }
    return num.toLocaleString();
  };

  // Helper icons and styles for platform tags
  const getPlatformIconAndClass = (platform: string) => {
    switch (platform) {
      case 'facebook':
        return { icon: Facebook, color: 'text-blue-500', bg: 'bg-blue-500/10 border-blue-500/20' };
      case 'instagram':
        return { icon: Instagram, color: 'text-pink-500', bg: 'bg-pink-500/10 border-pink-500/20' };
      case 'youtube':
        return { icon: Youtube, color: 'text-red-500', bg: 'bg-red-500/10 border-red-500/20' };
      case 'tiktok':
        return { icon: Smartphone, color: 'text-emerald-400', bg: 'bg-emerald-400/10 border-emerald-400/20' }; // Smartphone represents TikTok content beautifully
      case 'x':
        return { icon: Twitter, color: 'text-slate-300', bg: 'bg-slate-300/10 border-slate-300/20' };
      default:
        return { icon: Zap, color: 'text-rose-500', bg: 'bg-rose-500/10 border-rose-500/20' };
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-sm text-slate-800" id="dashboard-channel-network-status">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-sm sm:text-base font-bold text-slate-900 font-sans">
            สถานะการลงและเชื่อมโยงช่องทาง (Active Channel Network Status)
          </h3>
          <p className="text-xs text-slate-500 font-sans">
            รายชื่อเครือข่ายบัญชีที่กำลังจับตาดูและประสานพิกัดลงเวลาปัจจุบัน
          </p>
        </div>
        <button 
          className="text-xs text-indigo-600 font-semibold hover:text-indigo-700 hover:bg-indigo-50 bg-white border border-slate-200 py-1.5 px-3.5 rounded-xl shadow-sm transition-all cursor-pointer w-full sm:w-auto"
          id="manage-chan-quick-btn"
        >
          ปรับแต่งสิทธิ์
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {activeGroupAccounts.map((acc) => {
          const style = getPlatformIconAndClass(acc.platform);
          const PlatformIcon = style.icon;
          return (
            <div 
              key={acc.id}
              className="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-50/50 border border-slate-155 hover:border-slate-300 hover:bg-slate-50 transition-all cursor-pointer group"
            >
              <div className="relative">
                <img 
                  src={acc.avatar} 
                  alt={acc.name} 
                  className="w-10 h-10 rounded-full border border-slate-200"
                />
                <div className={`absolute -bottom-1 -right-1 p-0.5 rounded-full ${style.bg} border-2 border-white`}>
                  <PlatformIcon className={`w-3 h-3 ${style.color}`} />
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <span className="text-xs font-semibold text-slate-800 block truncate leading-tight group-hover:text-indigo-600 transition-colors">
                  {acc.name}
                </span>
                <span className="text-[10px] text-slate-440 font-mono block">
                  {acc.handle}
                </span>
              </div>

              <div className="text-right shrink-0">
                <span className="text-xs font-bold text-slate-900 block">
                  {formatNum(acc.followers)}
                </span>
                <span className="text-[9px] text-emerald-600 font-medium tracking-wide">
                  {acc.status === 'connected' ? '● เชื่อมต่อสด' : '○ หลุดการเชื่อมต่อ'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
