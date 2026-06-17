import React from 'react';
import { Sparkles } from 'lucide-react';

interface VideoAiAnalyzerProps {
  isAnalyzing: boolean;
  analysisResult: {
    aspectRatioFeedback: string;
    suggestedTitle: string;
    recommendedPlatforms: string[];
    suggestedTags: string[];
    potentialScore: number;
  } | null;
  onApplySuggestions?: (title: string, tags: string[]) => void;
}

export default function VideoAiAnalyzer({
  isAnalyzing,
  analysisResult,
  onApplySuggestions
}: VideoAiAnalyzerProps) {
  if (isAnalyzing) {
    return (
      <div className="p-12 border-2 border-dashed border-slate-150 rounded-xl flex flex-col items-center justify-center text-center" id="video-ai-analyzer-loading">
        <span className="w-5 h-5 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin mb-2" />
        <span className="text-[11px] text-slate-500 font-bold font-sans">
          AI กำลังวิเคราะห์คุณสมบัติและถอดสัดส่วน...
        </span>
      </div>
    );
  }

  if (!analysisResult) return null;

  return (
    <div className="p-4 bg-slate-50 border border-slate-150 rounded-xl space-y-3 font-sans animate-fade-in" id="video-ai-analyzer-report">
      {/* AI banner */}
      <div className="flex items-center justify-between pb-2 border-b border-slate-150">
        <div className="flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-indigo-600 animate-pulse" />
          <span className="text-[10px] font-bold text-slate-700 uppercase tracking-wider">
            AI Video Optimization Analyst
          </span>
        </div>
        <div className="px-2 py-0.5 bg-indigo-500/10 text-indigo-700 rounded text-[9px] font-bold">
          Score: {analysisResult.potentialScore}/100 🏆
        </div>
      </div>

      <div className="space-y-2">
        <div className="text-[10px] leading-relaxed">
          🗣️ <strong className="text-slate-700 font-semibold">ข้อเสนอแนะโครงสร้าง:</strong>
          <p className="text-slate-500 text-[10px] mt-0.5 pl-4 bg-white p-2 rounded border border-slate-100 leading-normal">
            {analysisResult.aspectRatioFeedback}
          </p>
        </div>

        <div className="text-[10px] leading-relaxed">
          🎯 <strong className="text-slate-700 font-semibold">ช่องทางแนะนำพิเศษ:</strong>
          <div className="flex flex-wrap gap-1 mt-1 pl-4">
            {analysisResult.recommendedPlatforms.map((plat) => (
              <span key={plat} className="px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 text-[9px] font-bold">
                {plat}
              </span>
            ))}
          </div>
        </div>

        {/* Core copy suggestions */}
        <div className="space-y-1.5 pt-1.5 border-t border-slate-150">
          <span className="text-[10px] font-bold text-slate-600 block">
            💡 แฮชแท็กสตรีมยอดนิยมแนะนำ (Suggested Hashtags):
          </span>
          <div className="flex flex-wrap gap-1">
            {analysisResult.suggestedTags.map((tag) => (
              <span key={tag} className="px-2 py-0.5 bg-white border border-slate-200 text-slate-600 rounded text-[9px] font-medium scale-95 origin-left">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {onApplySuggestions && (
          <div className="flex gap-2 pt-2 border-t border-slate-150">
            <button
              type="button"
              onClick={() => onApplySuggestions(analysisResult.suggestedTitle, analysisResult.suggestedTags)}
              className="flex-1 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-700 text-[10px] font-bold py-2.5 px-3 rounded-xl border border-indigo-200 transition-all cursor-pointer flex items-center justify-center gap-1.5 active:scale-95 select-none"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-600 animate-pulse" />
              ใช้ข้อเสนอแนะชื่อเรื่องและแฮชแท็กทันที! ⚡
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
