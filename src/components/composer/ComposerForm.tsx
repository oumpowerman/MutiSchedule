import React from 'react';
import { Clock, Send } from 'lucide-react';
import VideoStudioBox from '../VideoStudioBox';
import PlatformSelector from './PlatformSelector';
import CampaignDetailsInput from './CampaignDetailsInput';
import PublishScheduleConfig from './PublishScheduleConfig';
import PushBoostToggle from './PushBoostToggle';

interface ComposerFormProps {
  key?: any;
  title: string;
  setTitle: (t: string) => void;
  content: string;
  setContent: (c: string) => void;
  category: 'promotion' | 'engagement' | 'knowledge' | 'lifestyle';
  setCategory: (cat: 'promotion' | 'engagement' | 'knowledge' | 'lifestyle') => void;
  scheduledAt: string;
  setScheduledAt: (time: string) => void;
  selectedPlatforms: Array<'facebook' | 'instagram' | 'youtube' | 'tiktok' | 'x'>;
  onTogglePlatform: (platform: 'facebook' | 'instagram' | 'youtube' | 'tiktok' | 'x') => void;
  pushBoost: boolean;
  setPushBoost: (boost: boolean) => void;
  isAnalyzing: boolean;
  onAnalyze: () => void;
  onSubmit: (e: React.FormEvent) => void;
  setMediaUrl: (url: string | undefined) => void;
  setCoverUrl: (url: string | undefined) => void;
  triggerNotification: (title: string, message: string, type: 'success' | 'warning' | 'info' | 'ai') => void;
  onApplyVideoSuggestions: (suggestedTitle: string, suggestedTags: string[]) => void;
  onUploadProgress?: (progress: number, statusMsg: string, isUploading: boolean, fileName: string) => void;
}

export default function ComposerForm({
  title,
  setTitle,
  content,
  setContent,
  category,
  setCategory,
  scheduledAt,
  setScheduledAt,
  selectedPlatforms,
  onTogglePlatform,
  pushBoost,
  setPushBoost,
  isAnalyzing,
  onAnalyze,
  onSubmit,
  setMediaUrl,
  setCoverUrl,
  triggerNotification,
  onApplyVideoSuggestions,
  onUploadProgress
}: ComposerFormProps) {
  return (
    <div className="space-y-6" id="composer-form-root">
      {/* Universal Video Publishing Hub Video Upload Studio component */}
      <VideoStudioBox 
        onMediaUrlChange={setMediaUrl} 
        onCoverUrlChange={setCoverUrl}
        triggerNotification={triggerNotification}
        onApplySuggestions={onApplyVideoSuggestions}
        onUploadProgress={onUploadProgress}
        selectedPlatforms={selectedPlatforms}
        activeCaption={content}
      />

      <form onSubmit={onSubmit} className="p-6 rounded-2xl bg-white border border-slate-200 space-y-5 shadow-sm text-slate-800" id="main-campaign-form">
        
        {/* Modular Component 1: Campaign details (Title & Caption text box) */}
        <CampaignDetailsInput 
          title={title}
          setTitle={setTitle}
          content={content}
          setContent={setContent}
        />

        {/* Modular Component 2: Platform Selection picker */}
        <PlatformSelector 
          selectedPlatforms={selectedPlatforms}
          onTogglePlatform={onTogglePlatform}
        />

        {/* Modular Component 3: Category classification and scheduled date inputs */}
        <PublishScheduleConfig 
          category={category}
          setCategory={setCategory}
          scheduledAt={scheduledAt}
          setScheduledAt={setScheduledAt}
        />

        {/* Modular Component 4: Dynamic push boost algorithmic auto-boost toggle */}
        <PushBoostToggle 
          pushBoost={pushBoost}
          setPushBoost={setPushBoost}
        />

        {/* Form control action trigger buttons */}
        <div className="flex justify-between items-center gap-4 pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={onAnalyze}
            disabled={isAnalyzing || !content.trim()}
            className="bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-800 border border-slate-200 py-2.5 px-4 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-40"
            id="analyze-insight-btn"
          >
            {isAnalyzing ? (
              <span className="w-3.5 h-3.5 border-2 border-slate-500 border-t-transparent rounded-full animate-spin" />
            ) : (
              <Clock className="w-4 h-4" />
            )}
            วิเคราะห์โครงสร้างโพสต์เชิงลึก
          </button>

          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-600/10 font-bold py-2.5 px-6 rounded-xl text-xs transition-all flex items-center gap-2 shrink-0 cursor-pointer"
            id="submit-schedule-btn"
          >
            <Send className="w-4 h-4" />
            เสร็จสิ้นบันทึกการตั้งเวลา 📅
          </button>
        </div>
      </form>
    </div>
  );
}
