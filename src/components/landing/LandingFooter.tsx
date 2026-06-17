interface LandingFooterProps {
  portId?: string;
  statusText?: string;
  lang?: 'th' | 'en';
}

export default function LandingFooter({ portId = '3000', statusText = 'READY', lang = 'th' }: LandingFooterProps) {
  const isEn = lang === 'en';

  return (
    <footer className="text-center md:text-left relative z-10 pt-8 mt-8 border-t border-white/[0.05] flex flex-col md:flex-row justify-between items-center gap-4">
      <p className="text-slate-500 text-[10px] font-sans font-medium">
        {isEn 
          ? '© 2026 Khotjeng Tech space systems Co, Ltd. All rights reserved. Supported with Firebase ABAC Framework.' 
          : '© 2026 Khotjeng Tech space systems Co, Ltd. All rights reserved. Supported with Firebase ABAC Framework.'}
      </p>
      <div className="flex items-center gap-4 text-slate-500 text-[10px] font-mono">
        <span>PORT ID: {portId}</span>
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
          {statusText}
        </span>
      </div>
    </footer>
  );
}
