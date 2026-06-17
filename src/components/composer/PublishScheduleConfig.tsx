import React from 'react';

interface PublishScheduleConfigProps {
  category: 'promotion' | 'engagement' | 'knowledge' | 'lifestyle';
  setCategory: (cat: 'promotion' | 'engagement' | 'knowledge' | 'lifestyle') => void;
  scheduledAt: string;
  setScheduledAt: (time: string) => void;
}

export default function PublishScheduleConfig({
  category,
  setCategory,
  scheduledAt,
  setScheduledAt
}: PublishScheduleConfigProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5" id="publish-schedule-config-container">
      {/* Category selection */}
      <div>
        <label className="text-xs font-bold text-slate-700 block mb-2 font-sans" htmlFor="post-category">
          หมวดหมู่เนื้อหา (Category)
        </label>
        <select
          id="post-category"
          value={category}
          onChange={(e) => setCategory(e.target.value as any)}
          className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:outline-none rounded-xl py-2.5 px-3 text-xs text-slate-700 cursor-pointer font-medium font-sans transition-colors"
        >
          <option value="promotion">โปรโมชั่น / การค้าขาย (Promotion)</option>
          <option value="engagement">สร้างปฏิสัมพันธ์ส่วนร่วม (Engagement)</option>
          <option value="knowledge">ข้อมูลความรู้ / ข้อเท็จจริง (Knowledge)</option>
          <option value="lifestyle">เบื้องหลังสไตล์ / ไลฟ์สไตล์ (Lifestyle)</option>
        </select>
      </div>

      {/* Date scheduler */}
      <div>
        <label className="text-xs font-bold text-slate-700 block mb-2 font-sans" htmlFor="post-schedule-time">
          ตั้งเวลาเผยแพร่ (Publish Schedule Hour)
        </label>
        <input
          type="datetime-local"
          id="post-schedule-time"
          value={scheduledAt}
          onChange={(e) => setScheduledAt(e.target.value)}
          className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:outline-none rounded-xl py-2.5 px-3.5 text-xs text-slate-700 font-sans cursor-pointer transition-colors"
        />
      </div>
    </div>
  );
}
