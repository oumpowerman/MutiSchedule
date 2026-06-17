import { Sparkles } from 'lucide-react';
import { useState } from 'react';

interface LandingHeaderProps {
  currentLang?: 'th' | 'en';
  onLangChange?: (lang: 'th' | 'en') => void;
}

export default function LandingHeader({ currentLang = 'th', onLangChange }: LandingHeaderProps) {
  const [lang, setLang] = useState<'th' | 'en'>(currentLang);

  const handleLangToggle = (selected: 'th' | 'en') => {
    setLang(selected);
    if (onLangChange) {
      onLangChange(selected);
    }
  };

  return (
    <header className="flex flex-col sm:flex-row justify-between items-center gap-4 relative z-10 self-stretch w-full mb-6 sm:mb-0">
      <div className="flex items-center gap-3 self-center md:self-start">
        <div className="w-11 h-11 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-xl shadow-indigo-600/20">
          <Sparkles className="w-6 h-6 text-white animate-pulse" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent leading-none">
            Khotjeng Social Workspace
          </h1>
          <span className="text-[10px] text-indigo-400 font-bold block uppercase tracking-wider mt-1.5 font-sans">
            CROSS-PLATFORM MULTICAST PUBLISHER & SCHEDULER
          </span>
        </div>
      </div>

      {/* Scalable Multi-language triggers / Settings block */}
      <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 p-1 rounded-xl text-xs font-medium">
        <button
          onClick={() => handleLangToggle('th')}
          className={`px-3 py-1.5 rounded-lg transition-all ${
            lang === 'th' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-100'
          }`}
        >
          ไทย
        </button>
        <button
          onClick={() => handleLangToggle('en')}
          className={`px-3 py-1.5 rounded-lg transition-all ${
            lang === 'en' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-100'
          }`}
        >
          EN
        </button>
      </div>
    </header>
  );
}
