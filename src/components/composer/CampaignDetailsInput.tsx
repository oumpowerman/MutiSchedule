import React from 'react';

interface CampaignDetailsInputProps {
  title: string;
  setTitle: (t: string) => void;
  content: string;
  setContent: (c: string) => void;
}

export default function CampaignDetailsInput({
  title,
  setTitle,
  content,
  setContent
}: CampaignDetailsInputProps) {
  return (
    <div className="space-y-5" id="campaign-details-input-container">
      {/* Post Title */}
      <div>
        <label className="text-xs font-bold text-slate-700 block mb-2 font-sans" htmlFor="post-title">
          หัวข้อเพื่อการสเก็ตดิวงาน (Campaign Title) <span className="text-slate-400 font-normal">(ไม่พับลิชข้ามช่องทาง)</span>
        </label>
        <input
          type="text"
          id="post-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="เช่น: แคมเปญเฉลิมฉลองฤดูหนาว หรือ ปล่อยซีรีส์คลิปใหม่..."
          className="w-full bg-slate-50 border border-slate-205 border-slate-200 focus:border-indigo-500 focus:outline-none rounded-xl py-2.5 px-4 text-xs text-slate-800 font-sans transition-colors"
        />
      </div>

      {/* Post Content */}
      <div>
        <div className="flex justify-between items-baseline mb-2">
          <label className="text-xs font-bold text-slate-700 block font-sans" htmlFor="post-content">
            รูปประโยค / ข้อความแคปชั่น (Caption text) *
          </label>
          <span className="text-[10px] text-slate-450 font-mono">
            {content.length} อักขระ
          </span>
        </div>
        <textarea
          id="post-content"
          rows={6}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="พิมพ์แคปชั่นหลักที่นี่..."
          className="w-full bg-slate-50 border border-slate-205 border-slate-200 focus:border-indigo-500 focus:outline-none rounded-xl py-3 px-4 text-xs text-slate-800 leading-relaxed font-sans transition-colors"
          required
        />
      </div>
    </div>
  );
}
