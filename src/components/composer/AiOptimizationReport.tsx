import React from 'react';
import { Sparkles, Wand2, AlertCircle } from 'lucide-react';
import { PostDraft } from '../../types';

interface AiOptimizationReportProps {
  aiOptimization: PostDraft['aiOptimization'] | null;
}

export default function AiOptimizationReport({ aiOptimization }: AiOptimizationReportProps) {
  return (
    <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-6 flex flex-col justify-between shadow-sm">
      <div className="space-y-4">
        <div className="flex justify-between items-center pb-3 border-b border-slate-150">
          <span className="text-xs font-bold uppercase text-slate-700 flex items-center gap-1.5 font-sans">
            <Sparkles className="w-4.5 h-4.5 text-indigo-600" />
            รายงานผลวิเคราะห์ AI ประสิทธิภาพรายโพสต์
          </span>
          <span className="text-[10px] text-slate-450 font-mono">
            Gemini-3.5-flash
          </span>
        </div>

        {aiOptimization ? (
          <div className="space-y-5 font-sans">
            {/* Score indicator bar */}
            <div className="p-4.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-4">
              <div>
                <span className="text-[10px] text-indigo-600 font-bold uppercase block tracking-wider font-sans">
                  คาดการณ์ความมีปฏิสัมพันธ์ (Engagement Rate)
                </span>
                <p className="text-slate-600 text-xs mt-1 leading-relaxed">
                  โครงสร้างโพสต์สอดคล้องกับพฤติกรรมคนไทยสูงมาก
                </p>
              </div>

              <div className="relative shrink-0 flex items-center justify-center">
                <svg className="w-16 h-16 transform -rotate-90">
                  <circle cx="32" cy="32" r="26" stroke="#f1f5f9" strokeWidth="4.5" fill="transparent" />
                  <circle cx="32" cy="32" r="26" stroke="#4f46e5" strokeWidth="4.5" fill="transparent" 
                    strokeDasharray={2 * Math.PI * 26}
                    strokeDashoffset={2 * Math.PI * 26 * (1 - aiOptimization.score / 100)}
                    strokeLinecap="round"
                  />
                </svg>
                <span className="absolute text-sm font-bold font-mono text-indigo-700">
                  {aiOptimization.score}%
                </span>
              </div>
            </div>

            {/* Feedbacks on Content */}
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-slate-700 block">
                ความคิดเห็นจากผู้เชี่ยวชาญ AI (Caption Feedback):
              </span>
              <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 border border-slate-150 p-3.5 rounded-xl">
                💡 {aiOptimization.captionFeedback}
              </p>
            </div>

            {/* Best posting hours */}
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-slate-700 block">
                ชั่วโมงทองคำทองคำในการโพส (Golden traffic timings):
              </span>
              <p className="text-xs text-indigo-700 leading-relaxed bg-indigo-50/50 border border-indigo-150 p-3.5 rounded-xl font-medium">
                ⏰ {aiOptimization.bestTimeText}
              </p>
            </div>

            {/* Suggested hashtags lists */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-700 block">
                แฮชแท็กแนะเพื่อขยายการสืบค้น (Suggested Hashtags):
              </span>
              <div className="flex flex-wrap gap-1.5">
                {aiOptimization.suggestedHashtags.map((tag) => (
                  <span 
                    key={tag} 
                    className="px-2.5 py-1 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-655 text-[10px] font-semibold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Platform variations accordion */}
            {aiOptimization.platformVariations && (
              <div className="space-y-2 pt-2 border-t border-slate-150">
                <span className="text-xs font-bold text-slate-700 block">
                  ข้อความดัดแปลงเฉพาะตัวแพลตฟอร์ม (Tailored Platform Variants):
                </span>
                <div className="space-y-2 max-h-52 overflow-y-auto scrollbar-thin pr-1">
                  {Object.entries(aiOptimization.platformVariations).map(([plat, txt]) => {
                    if (!txt) return null;
                    return (
                      <div key={plat} className="p-3 bg-slate-50 rounded-xl border border-slate-150">
                        <span className="text-[10px] font-bold text-indigo-600 uppercase mb-1 block font-mono">
                          {plat.toUpperCase()} STYLE
                        </span>
                        <p className="text-[11px] text-slate-600 whitespace-pre-wrap leading-relaxed">
                          {txt}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

          </div>
        ) : (
          <div className="py-12 px-6 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-center">
            <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 border border-slate-200 mb-3">
              <Wand2 className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-slate-700 font-sans">
              ยังไม่มีข้อมูลรายงานการวิเคราะห์
            </span>
            <p className="text-[11px] text-slate-450 max-w-[240px] mt-1.5 leading-relaxed font-sans">
              กรอกข้อมูลคำแคปชั่นและเป้าหมายในด้านซ้าย จากนั้นกด <strong className="text-slate-700 font-medium">"วิเคราะห์โครงสร้างโพสต์เชิงลึก"</strong> เพื่อปลดล็อกคำแนะนำ AI ทันที
            </p>
          </div>
        )}
      </div>

      {/* Quick tips */}
      <div className="mt-8 p-4 bg-slate-50 border border-slate-150 rounded-xl flex items-start gap-3 text-[10px] text-slate-500 leading-relaxed font-sans">
        <AlertCircle className="w-4.5 h-4.5 text-indigo-500 shrink-0 mt-0.5" />
        <div>
          📢 <strong className="text-slate-700 font-semibold">ข้อมูลคำแนะนำ AI เพิ่มเติม:</strong> ระบบวิเคราะห์จะเทียบพฤติกรรมการแชร์ของประชาชนไทยในช่วงเวลาพีก เช่น ตอนพึ่งรับเงินดาวน์ หรือขณะที่หัวสตรีมสดพุ่งขึ้น แบรนด์ระดับพรีเมียมจะได้เปรียบสูงสุด
        </div>
      </div>
    </div>
  );
}
