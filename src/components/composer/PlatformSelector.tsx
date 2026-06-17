import React from 'react';
import { 
  Facebook, 
  Instagram, 
  Youtube, 
  Smartphone, 
  Twitter, 
  Zap, 
  Check 
} from 'lucide-react';

interface PlatformSelectorProps {
  selectedPlatforms: Array<'facebook' | 'instagram' | 'youtube' | 'tiktok' | 'x'>;
  onTogglePlatform: (platform: 'facebook' | 'instagram' | 'youtube' | 'tiktok' | 'x') => void;
}

export default function PlatformSelector({
  selectedPlatforms,
  onTogglePlatform
}: PlatformSelectorProps) {
  const platforms = ['facebook', 'instagram', 'youtube', 'tiktok', 'x'] as const;

  const platformLogoTag = (platform: string) => {
    switch (platform) {
      case 'facebook': return <Facebook className="w-5 h-5 text-blue-500" />;
      case 'instagram': return <Instagram className="w-5 h-5 text-pink-500" />;
      case 'youtube': return <Youtube className="w-5 h-5 text-red-500" />;
      case 'tiktok': return <Smartphone className="w-5 h-5 text-emerald-600" />;
      case 'x': return <Twitter className="w-5 h-5 text-slate-700" />;
      default: return <Zap className="w-5 h-5 text-indigo-600" />;
    }
  };

  return (
    <div>
      <label className="text-xs font-bold text-slate-700 block mb-2 font-sans">
        เป้าหมายการลงพร้อมกัน (Target Schedule Platforms)
      </label>
      <div className="flex flex-wrap gap-2">
        {platforms.map(platform => {
          const isSelected = selectedPlatforms.includes(platform);
          return (
            <button
              key={platform}
              type="button"
              onClick={() => onTogglePlatform(platform)}
              className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border transition-all text-xs select-none cursor-pointer ${
                isSelected 
                  ? 'bg-indigo-50 border-indigo-500 text-indigo-700 font-semibold' 
                  : 'bg-slate-50 border-slate-200 text-slate-500 hover:border-slate-350 hover:bg-slate-100'
              }`}
              id={`platform-select-btn-${platform}`}
            >
              {platformLogoTag(platform)}
              <span className="capitalize font-sans">{platform}</span>
              {isSelected && <Check className="w-3.5 h-3.5 text-indigo-600 ml-1" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
