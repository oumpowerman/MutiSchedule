import React from 'react';
import { TrendingUp } from 'lucide-react';

interface PushBoostToggleProps {
  pushBoost: boolean;
  setPushBoost: (boost: boolean) => void;
}

export default function PushBoostToggle({
  pushBoost,
  setPushBoost
}: PushBoostToggleProps) {
  return (
    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between" id="push-boost-toggle-container">
      <div className="flex items-start gap-3">
        <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600 mt-0.5">
          <TrendingUp className="w-4 h-4" />
        </div>
        <div>
          <span className="text-xs font-bold text-slate-800 block">
            เปิดระบบดันโพสต์ข้ามช่องทาง (Algorithmic Multi-Push Auto Bump) ✨
          </span>
          <span className="text-[10px] text-slate-500 block mt-0.5 leading-relaxed">
            ระบบจะช่วยกระตุ้นอัลกอริทึมแต่ละโซเชียล ยิงบอททดสอบเพื่อขยายการมองเห็นสูงขึ้นเป็น 2 เท่า
          </span>
        </div>
      </div>

      {/* Switch toggle control */}
      <label className="relative inline-flex items-center cursor-pointer select-none">
        <input 
          type="checkbox" 
          checked={pushBoost} 
          onChange={(e) => setPushBoost(e.target.checked)}
          className="sr-only peer"
          id="push-boost-toggle"
        />
        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-400 after:border-slate-450 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600 peer-checked:after:bg-white" />
      </label>
    </div>
  );
}
