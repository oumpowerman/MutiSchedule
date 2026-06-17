import React from 'react';
import { Sparkles, Wand2 } from 'lucide-react';

interface AiPromptGeneratorProps {
  aiPrompt: string;
  setAiPrompt: (prompt: string) => void;
  aiTone: string;
  setAiTone: (tone: string) => void;
  isGeneratingCaption: boolean;
  onGenerate: () => void;
  category: string;
}

export default function AiPromptGenerator({
  aiPrompt,
  setAiPrompt,
  aiTone,
  setAiTone,
  isGeneratingCaption,
  onGenerate,
  category
}: AiPromptGeneratorProps) {
  const tones = [
    { id: 'friendly', label: 'เป็นกันเอง 😊' },
    { id: 'creative', label: 'ตื่นเต้นมีพลัง ⚡' },
    { id: 'luxury', label: 'เรียบหรูพรีเมียม ✨' },
    { id: 'professional', label: 'เป็นวิชาการ 📊' }
  ];

  return (
    <div className="p-5 rounded-2xl bg-white border border-slate-250 relative overflow-hidden shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        <Sparkles className="w-5 h-5 text-indigo-600" />
        <h2 className="text-sm font-bold text-slate-900 font-sans">ครีเอทีฟแคปชั่นด่วนด้วยระบบพลัง Gemini AI</h2>
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          value={aiPrompt}
          onChange={(e) => setAiPrompt(e.target.value)}
          placeholder="เขียนสรุปสั้นๆ เช่น: โปรโมทน้ำยาทำน้ำดื่มพรีเมี่ยมต้อนรับฤดูหนาวแชร์คูปองลด 25%..."
          className="flex-1 text-xs bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:outline-none py-2.5 px-3.5 rounded-xl text-slate-800 placeholder-slate-400 font-sans"
          id="ai-prompt-input"
        />
        <button
          type="button"
          onClick={onGenerate}
          disabled={isGeneratingCaption || !aiPrompt.trim()}
          className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-xs py-2 px-4 rounded-xl text-white font-semibold transition-all shrink-0 flex items-center gap-1.5 shadow-sm shadow-indigo-650/10 cursor-pointer"
          id="ai-generate-btn"
        >
          {isGeneratingCaption ? (
            <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <Wand2 className="w-4.5 h-4.5" />
          )}
          ยกร่างแคปชั่น
        </button>
      </div>

      {/* Tone selection segment */}
      <div className="mt-3 flex items-center gap-3 font-sans">
        <span className="text-[10px] text-slate-500 font-medium">สไตล์น้ำเสียง (Tone):</span>
        <div className="flex flex-wrap gap-1.5">
          {tones.map(tone => (
            <button
              key={tone.id}
              type="button"
              onClick={() => setAiTone(tone.id)}
              className={`px-2.5 py-1.5 rounded-lg text-[10px] border transition-all ${
                aiTone === tone.id
                  ? 'bg-indigo-50 text-indigo-700 border-indigo-200 font-semibold shadow-sm'
                  : 'bg-slate-50 text-slate-500 border-slate-200 hover:border-slate-350 hover:bg-slate-100'
              }`}
            >
              {tone.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
