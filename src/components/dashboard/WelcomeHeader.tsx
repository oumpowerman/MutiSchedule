import { Film } from 'lucide-react';

interface WelcomeHeaderProps {
  activeGroup: string;
  setTab?: (tab: string) => void;
}

export default function WelcomeHeader({ activeGroup, setTab }: WelcomeHeaderProps) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 md:mb-8" id="dashboard-welcome-header">
      <div>
        <span className="text-xs font-semibold text-indigo-600 uppercase tracking-widest block mb-1">
          ANALYTICS INSIGHTS
        </span>
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 mb-1">
          แดชบอร์ดสถิติวิเคราะห์เชิงลึก
        </h1>
        <p className="text-xs text-slate-500">
          วิเคราะห์ประสิทธิผลการตั้งเวลาร่วม ดันยอด และการกระจายตัวข้ามโซเชียลมีเดียในกลุ่ม{' '}
          <span className="text-indigo-600 font-semibold px-2 py-0.5 rounded bg-indigo-50 border border-indigo-100 font-mono inline-block mt-0.5">
            {activeGroup}
          </span>
        </p>
      </div>

      {/* Actions and Status Panel */}
      <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
        {setTab && (
          <button
            onClick={() => setTab('composer')}
            className="flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition-all shadow-md shadow-indigo-650/10 cursor-pointer active:scale-95 w-full sm:w-auto shrink-0 select-none"
            id="dashboard-header-quick-post-btn"
          >
            <Film className="w-3.5 h-3.5 fill-white/10" />
            <span>🎥 ตั้งเวลาลงคลิปใหม่ (คลิกตรงนี้)</span>
          </button>
        )}

        {/* Real-Time Live Traffic Active Spark */}
        <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 shadow-sm w-full sm:w-auto justify-center sm:justify-start shrink-0">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping shrink-0" />
          <span className="text-[11px] font-medium text-slate-755 font-sans leading-none">
            AUTO-PUSH Engine Active
          </span>
        </div>
      </div>
    </div>
  );
}
