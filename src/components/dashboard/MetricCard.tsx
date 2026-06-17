import React from 'react';

interface MetricCardProps {
  id: string;
  title: string;
  value: string;
  growth?: string | number;
  subtext: string;
  icon: React.ComponentType<{ className?: string }>;
  isThemeColored?: boolean;
  iconColorClass?: string;
}

export default function MetricCard({
  id,
  title,
  value,
  growth,
  subtext,
  icon: Icon,
  isThemeColored = false,
  iconColorClass = 'text-indigo-600',
}: MetricCardProps) {
  if (isThemeColored) {
    return (
      <div 
        id={id}
        className="p-5 rounded-2xl bg-indigo-900 border border-indigo-800 text-white relative overflow-hidden shadow-lg shadow-indigo-600/10 group"
      >
        <div className="relative z-10">
          <div className="flex justify-between items-start text-indigo-250 mb-3">
            <span className="text-xs font-medium">{title}</span>
            <Icon className="w-4.5 h-4.5 text-indigo-300" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold font-mono tracking-tight text-white">
              {value}
            </span>
            {growth && (
              <span className="text-xs text-indigo-200 font-medium font-mono">
                {growth}
              </span>
            )}
          </div>
          <div className="text-[10px] text-indigo-300 mt-2">
            {subtext}
          </div>
        </div>
        <div className="absolute bottom-0 right-0 w-24 h-24 bg-indigo-850 rounded-full -mr-10 -mb-10 opacity-40"></div>
      </div>
    );
  }

  return (
    <div 
      id={id}
      className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 transition-all group relative overflow-hidden shadow-sm text-slate-800"
    >
      <div className="flex justify-between items-start text-slate-400 mb-3">
        <span className="text-xs font-medium">{title}</span>
        <Icon className={`w-4.5 h-4.5 ${iconColorClass}`} />
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-2xl font-bold font-mono tracking-tight text-slate-900">
          {value}
        </span>
        {growth && (
          <span className="text-xs text-emerald-500 font-medium font-mono">
            {growth}
          </span>
        )}
      </div>
      <div className="text-[10px] text-slate-450 mt-2">
        {subtext}
      </div>
    </div>
  );
}
