import React, { useState } from 'react';
import { SocialAccount, PostDraft } from '../types';
import AiPromptGenerator from './composer/AiPromptGenerator';
import ComposerForm from './composer/ComposerForm';
import AiOptimizationReport from './composer/AiOptimizationReport';

interface ComposerViewProps {
  accounts: SocialAccount[];
  activeGroup: string;
  onPostCreated: (post: PostDraft) => void;
  triggerNotification: (title: string, message: string, type: 'success' | 'warning' | 'info' | 'ai') => void;
}

export default function ComposerView({ 
  accounts, 
  activeGroup, 
  onPostCreated, 
  triggerNotification 
}: ComposerViewProps) {
  // Key state to reset clean form hierarchies on successful submit
  const [formResetKey, setFormResetKey] = useState(0);

  // Post inputs states
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<'promotion' | 'engagement' | 'knowledge' | 'lifestyle'>('engagement');
  const [scheduledAt, setScheduledAt] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(18, 0, 0, 0);
    return tomorrow.toISOString().substring(0, 16); // format for datetime-local
  });
  const [selectedPlatforms, setSelectedPlatforms] = useState<Array<'facebook' | 'instagram' | 'youtube' | 'tiktok' | 'x'>>(['facebook', 'instagram']);
  const [pushBoost, setPushBoost] = useState(true);

  // AI Generation inputs states
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiTone, setAiTone] = useState('friendly');
  const [isGeneratingCaption, setIsGeneratingCaption] = useState(false);

  // Analysis results state
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiOptimization, setAiOptimization] = useState<PostDraft['aiOptimization'] | null>(null);

  // Video and Cover states
  const [mediaUrl, setMediaUrl] = useState<string | undefined>(undefined);
  const [coverUrl, setCoverUrl] = useState<string | undefined>(undefined);

  // Large file chunked upload progress tracking states
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [uploadStatusMsg, setUploadStatusMsg] = useState<string>('');
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [uploadFileName, setUploadFileName] = useState<string>('');

  const handleUploadProgress = (progress: number, statusMsg: string, uploading: boolean, fileName: string) => {
    setUploadProgress(progress);
    setUploadStatusMsg(statusMsg);
    setIsUploading(uploading);
    setUploadFileName(fileName);
  };

  const handleApplyVideoSuggestions = (suggestedTitle: string, suggestedTags: string[]) => {
    setTitle(suggestedTitle);
    const hashtagStr = suggestedTags.join(' ');
    setContent(prev => {
      if (prev.includes(suggestedTags[0])) return prev;
      return prev ? `${prev}\n\n${hashtagStr}` : hashtagStr;
    });
  };

  // Filter accounts belonging to selected profile channel group
  const activeGroupAccounts = accounts.filter(acc => acc.channelGroup === activeGroup);

  // Handle platform toggle
  const handleTogglePlatform = (platform: 'facebook' | 'instagram' | 'youtube' | 'tiktok' | 'x') => {
    if (selectedPlatforms.includes(platform)) {
      if (selectedPlatforms.length > 1) {
        setSelectedPlatforms(selectedPlatforms.filter(p => p !== platform));
      }
    } else {
      setSelectedPlatforms([...selectedPlatforms, platform]);
    }
  };

  // Generate Caption from brief via Gemini AI server proxy
  const handleGenerateAICaption = async () => {
    if (!aiPrompt.trim()) return;

    setIsGeneratingCaption(true);
    try {
      const res = await fetch('/api/generate-caption', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          brief: aiPrompt,
          tone: aiTone,
          category: category
        })
      });

      if (!res.ok) throw new Error('API server error');
      const data = await res.json();
      if (data.caption) {
        setContent(data.caption);
        triggerNotification('🤖 AI สรุปเรียบร้อย!', 'จัดวางแคปชั่นพรีเมียมในช่องความเรียงของคุณเรียบร้อยแล้วค่ะ', 'ai');
      }
    } catch (err: any) {
      console.error(err);
      triggerNotification('❌ ไม่สามารถเจนห้องความ AI ได้', 'กำลังทำงานในระบบจำลองแทน', 'warning');
      // Fallback local simulated caption
      setContent(`✨ ผลิตภัณฑ์ตระการตาในหมวด ${category} ตอบรับทุกสไตล์การใช้ชีวิตสุดลงตัว 💖\n\nพร้อมเปิดตัวและปฏิวัติทุกการใช้งาน สนใจข้อมูลทักอินบ็อกซ์ได้ทันที!\n\n🏷️ #พรีเมียม #ความลงตัว #คู่ค้าที่ดีที่สุด`);
    } finally {
      setIsGeneratingCaption(false);
    }
  };

  // Detailed AI Optimization Analysis via Gemini API
  const handleAnalyzePost = async () => {
    if (!content.trim()) return;

    setIsAnalyzing(true);
    try {
      const res = await fetch('/api/analyze-post', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          content,
          category,
          platforms: selectedPlatforms
        })
      });

      if (!res.ok) throw new Error('API analysis server error');
      const data = await res.json();
      setAiOptimization(data);
      triggerNotification('⚡ การวิเคราะห์ประสิทธิภาพเสร็จสมบูรณ์', `วิเคราะห์ให้สอดคล้องกับพฤติกรรมผู้ไทยพรีเมียม คาดเดาคะแนน Engagement อยู่ที่ ${data.score}%`, 'ai');
    } catch (err: any) {
      console.error(err);
      triggerNotification('⚠️ การวิเคราะห์ขัดข้องชั่วคราว', 'ประมวลผลจำลองการให้คะแนนสไตล์ไทยแทน', 'warning');
      // Simulated fallback
      setAiOptimization({
        suggestedHashtags: ['#ครีเอเตอร์ไทย', '#ดันกระแส', '#สไตล์พรีเมียม'],
        bestTimeText: 'อังคาร ช่วงเวลา 18:00 น. และ 20:30 น. (อัตราความสนใจสูงสุด)',
        score: 82,
        captionFeedback: 'ข้อความกระชับกำลังดีและมีความทันสมัย ทว่าเพื่อเพิ่มกระแสการสตรีมข้ามช่อง ควรพิจารณาใส่ลิงก์หลักหรือพอยต์ดึงดูดใจไว้ช่วงบรรทัดแรก'
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Submit and schedule post draft structure
  const handleSubmitPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) {
      triggerNotification('⚠️ ข้อมูลไม่ครบถ้วน', 'กรุณากรอกรูปประโยคหรือรายละเอียดแคปชั่นก่อนจะทำการตั้งเวลาเผยแพร่ค่ะ', 'warning');
      return;
    }

    const matchingAccount = activeGroupAccounts.find(acc => selectedPlatforms.includes(acc.platform)) || activeGroupAccounts[0];

    const newPost: PostDraft = {
      id: `post-${Date.now()}`,
      title: title || 'ไม่ต้องตั้งหัวข้อ',
      content: content,
      mediaUrl: mediaUrl,
      coverUrl: coverUrl,
      platforms: selectedPlatforms,
      scheduledAt: new Date(scheduledAt).toISOString(),
      status: 'scheduled',
      category: category,
      accountId: matchingAccount?.id || 'acc-fb-1',
      pushBoost: pushBoost,
      aiOptimization: aiOptimization || undefined
    };

    onPostCreated(newPost);
    triggerNotification('📅 ตั้งเวลาลงเสร็จสมบูรณ์', `ตั้งเวลาโพสต์ลงในอีก ${selectedPlatforms.join(', ')} ในกลุ่ม ${activeGroup} เรียบร้อยแล้ว`, 'success');

    // Clean inputs and reset draft state
    setTitle('');
    setContent('');
    setAiPrompt('');
    setAiOptimization(null);
    setMediaUrl(undefined);
    setCoverUrl(undefined);
    setUploadProgress(0);
    setUploadStatusMsg('');
    setIsUploading(false);
    setUploadFileName('');
    setFormResetKey(prev => prev + 1); // Trigger visual reset on all sub-forms
  };

  return (
    <div className="flex-1 overflow-y-auto bg-slate-50 p-8 text-slate-800 font-sans">
      <div className="mb-8">
        <span className="text-xs font-semibold text-indigo-600 uppercase tracking-widest block mb-1">
          CREATOR STUDIO
        </span>
        <h1 className="text-2xl font-bold text-slate-900 mb-2 font-sans">ผลิตโพสต์ & ปรับเนื้อหาผ่านคลังพลัง AI</h1>
        <p className="text-sm text-slate-550">
          ผสานกำลังความพรีเมียมของระบบวิเคราะห์และแต่งสรรค์ประโยคให้โดนใจในรูปแบบฉบับของคนไทย
        </p>
      </div>

      {/* Dynamic Global Large File Chunked Upload Banner */}
      {isUploading && (
        <div className="mb-6 p-5 bg-gradient-to-r from-indigo-900 via-slate-900 to-indigo-950 text-white rounded-2xl shadow-lg border border-indigo-500/25 animate-fadeIn" id="chunked-upload-global-progress">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-300 animate-pulse relative">
                <span className="absolute inline-flex h-2 w-2 rounded-full bg-emerald-400 opacity-75 animate-ping top-1 right-1" />
                <svg className="w-5 h-5 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">ระบบอัปโหลดไฟล์เสาที่ 2 (Chunked Resumable Uploading)</span>
                  <span className="bg-indigo-500/20 text-indigo-300 text-[9px] px-1.5 py-0.5 rounded font-mono font-semibold">เรียลไทม์</span>
                </div>
                <h3 className="text-xs font-semibold text-slate-100 truncate max-w-[280px] md:max-w-md mt-0.5">
                  ชื่อไฟล์คลิป: <span className="font-mono text-indigo-200">{uploadFileName || 'วิดีโอผลิตใหม่'}</span>
                </h3>
              </div>
            </div>

            <div className="flex items-baseline gap-1 self-end md:self-center">
              <span className="text-xl font-extrabold font-mono text-indigo-200">{uploadProgress}</span>
              <span className="text-[10px] font-bold text-indigo-400">%</span>
            </div>
          </div>

          {/* Smooth custom interactive progress slider bar */}
          <div className="relative w-full h-2.5 bg-slate-850 rounded-full overflow-hidden border border-slate-750">
            <div 
              className="absolute top-0 bottom-0 left-0 bg-gradient-to-r from-indigo-500 via-indigo-400 to-emerald-400 rounded-full transition-all duration-300 shadow-[0_0_8px_rgba(99,102,241,0.5)]"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>

          <div className="mt-2.5 flex items-center justify-between text-[10px] font-mono text-slate-400">
            <div className="flex items-center gap-1.5 truncate max-w-[85%]">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-ping shrink-0" />
              <span className="truncate">{uploadStatusMsg || 'กำลังย่อยชิ้นสตรีมและส่งไปยังคลาวด์บักเก็ต...'}</span>
            </div>
            <span className="shrink-0 text-indigo-400 font-semibold">{uploadProgress < 100 ? 'กำลังประมวลผลเซกเมนต์...' : 'ถ่ายโอนเสร็จสิ้น!'}</span>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* Left Side: Creative & Editor Modules */}
        <div className="xl:col-span-7 space-y-6">
          <AiPromptGenerator 
            aiPrompt={aiPrompt}
            setAiPrompt={setAiPrompt}
            aiTone={aiTone}
            setAiTone={setAiTone}
            isGeneratingCaption={isGeneratingCaption}
            onGenerate={handleGenerateAICaption}
            category={category}
          />

          <ComposerForm 
            key={formResetKey}
            title={title}
            setTitle={setTitle}
            content={content}
            setContent={setContent}
            category={category}
            setCategory={setCategory}
            scheduledAt={scheduledAt}
            setScheduledAt={setScheduledAt}
            selectedPlatforms={selectedPlatforms}
            onTogglePlatform={handleTogglePlatform}
            pushBoost={pushBoost}
            setPushBoost={setPushBoost}
            isAnalyzing={isAnalyzing}
            onAnalyze={handleAnalyzePost}
            onSubmit={handleSubmitPost}
            setMediaUrl={setMediaUrl}
            setCoverUrl={setCoverUrl}
            triggerNotification={triggerNotification}
            onApplyVideoSuggestions={handleApplyVideoSuggestions}
            onUploadProgress={handleUploadProgress}
          />
        </div>

        {/* Right Side: Deep Insights & AI Optimization */}
        <div className="xl:col-span-5">
          <AiOptimizationReport aiOptimization={aiOptimization} />
        </div>
      </div>
    </div>
  );
}
