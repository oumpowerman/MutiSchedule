import { useState } from 'react';
import LandingHeader from './landing/LandingHeader';
import LandingHero from './landing/LandingHero';
import LandingLoginBox from './landing/LandingLoginBox';
import LandingFooter from './landing/LandingFooter';

interface LandingViewProps {
  onLogin: () => void;
  onGuestAccess: () => void;
}

export default function LandingView({ onLogin, onGuestAccess }: LandingViewProps) {
  const [lang, setLang] = useState<'th' | 'en'>('th');

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-between p-6 md:p-12 text-slate-100 font-sans antialiased selection:bg-indigo-500/35 relative overflow-hidden">
      {/* Cosmic background effects */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-indigo-600/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />
      
      {/* 1. Header component layer */}
      <LandingHeader currentLang={lang} onLangChange={setLang} />

      {/* 2. Main content coordinates */}
      <main className="max-w-4xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center py-12 relative z-10">
        <LandingHero lang={lang} />
        <LandingLoginBox onLogin={onLogin} onGuestAccess={onGuestAccess} lang={lang} />
      </main>

      {/* 3. Footer specification block */}
      <LandingFooter portId="3000" statusText="READY" lang={lang} />
    </div>
  );
}
