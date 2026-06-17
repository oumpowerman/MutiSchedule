import React, { useState, useRef } from 'react';
import { 
  Play, 
  Pause, 
  Film, 
  Check, 
  Trash2,
  Wifi,
  WifiOff,
  Terminal as TerminalIcon,
  Cpu,
  RotateCw,
  AlertTriangle,
  Sparkles,
  Smartphone,
  Facebook,
  Instagram,
  Youtube,
  Twitter,
  ChevronDown,
  ChevronUp,
  Heart,
  MessageCircle,
  Bookmark,
  Share2,
  Volume2
} from 'lucide-react';
import { useVideoUpload } from '../hooks/useVideoUpload';
import VideoDropzone from './video-studio/VideoDropzone';
import CoverPosterTools from './video-studio/CoverPosterTools';
import VideoAiAnalyzer from './video-studio/VideoAiAnalyzer';

interface VideoStudioBoxProps {
  onMediaUrlChange: (url: string | undefined, metadata?: any) => void;
  triggerNotification: (title: string, message: string, type: 'success' | 'warning' | 'info' | 'ai') => void;
  onApplySuggestions?: (title: string, tags: string[]) => void;
  onCoverUrlChange?: (url: string | undefined) => void;
  onUploadProgress?: (progress: number, statusMsg: string, isUploading: boolean, fileName: string) => void;
  selectedPlatforms?: Array<'facebook' | 'instagram' | 'youtube' | 'tiktok' | 'x'>;
  activeCaption?: string;
}

export default function VideoStudioBox({ 
  onMediaUrlChange, 
  triggerNotification, 
  onApplySuggestions, 
  onCoverUrlChange,
  onUploadProgress,
  selectedPlatforms = ['facebook', 'instagram'],
  activeCaption = ''
}: VideoStudioBoxProps) {
  // Video Cover / Thumbnail States
  const [coverUrl, setCoverUrl] = useState<string | undefined>(undefined);
  const [coverSourceType, setCoverSourceType] = useState<'video-frame' | 'upload' | 'ai' | null>(null);

  // Active Preview Platform Tab for Phone Simulator
  const [activePreviewTab, setActivePreviewTab] = useState<'tiktok' | 'instagram' | 'youtube' | 'facebook'>('tiktok');

  // Collapsible Advanced Sandbox / Dev Controls
  const [showDevControls, setShowDevControls] = useState(false);

  // AI Video Analysis States
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<{
    aspectRatioFeedback: string;
    suggestedTitle: string;
    recommendedPlatforms: string[];
    suggestedTags: string[];
    potentialScore: number;
  } | null>(null);

  const videoRef = useRef<HTMLVideoElement>(null);

  // AI Video Properties Analyzer simulating server-side insight compilation
  const runAiVideoAnalyzer = (vFile: File) => {
    setIsAnalyzing(true);
    
    setTimeout(() => {
      let isVertical = false;
      if (videoRef.current) {
        isVertical = videoRef.current.videoHeight > videoRef.current.videoWidth;
      } else {
        isVertical = vFile.name.toLowerCase().includes('reel') || 
                     vFile.name.toLowerCase().includes('tiktok') || 
                     vFile.name.toLowerCase().includes('short');
      }

      const cleanName = vFile.name.replace(/\.[^/.]+$/, "").replace(/[_-]/g, " ");
      const horizontalPlatforms = ['YouTube Long-form 📺', 'Facebook Feed 🔵', 'X Video Feed 🐦'];
      const verticalPlatforms = ['TikTok Shorts 📱', 'Instagram Reels 📸', 'YouTube Shorts ⚡'];
      const suggestedTitle = `คลิปพิเศษ: ${cleanName.charAt(0).toUpperCase() + cleanName.slice(1)}`;
      const positiveTags = isVertical 
        ? ['#คลิปสั้น', '#ขยี้ประเด็น', '#คลาสแฟชั่น', '#สตูดิโอไทย', '#Tiktokนิสต์']
        : ['#โปรดักชั่นจัดเต็ม', '#สาระดีๆ', '#บันทึกความรู้', '#วิดีโอไทยเกรดA', '#KhotjengSocial'];

      setAnalysisResult({
        aspectRatioFeedback: isVertical 
          ? 'หน้าจอทรงสูงแนวตั้ง (9:16) เหมาะสมสุดใจกับระบบสตรีมแนวตั้งแบบปัดฟีดเร็ว' 
          : 'หน้าจอกว้างแนวนอน (16:9) ดึงอรรถรสแบบภาพยนตร์ คมชัดตระการตาสูงสุด',
        suggestedTitle: suggestedTitle,
        recommendedPlatforms: isVertical ? verticalPlatforms : horizontalPlatforms,
        suggestedTags: positiveTags,
        potentialScore: isVertical ? 96 : 91
      });

      setIsAnalyzing(false);
      triggerNotification(
        '🤖 AI วิเคราะห์คุณสมบัติแล้ว!',
        'คลิปวิดีโอนี้เข้าเกณฑ์สตรีมกระแสพรีเมียม กดใช้ข้อเสนอได้ด้านล่างค่ะ',
        'ai'
      );
    }, 1200);
  };

  // Wire up our custom upload & video controls hook
  const {
    file,
    uploadProgress,
    isUploading,
    uploadStatusMsg,
    mediaObjectUrl,
    isPlaying,
    aspectRatio,
    processVideoFile,
    togglePlay,
    handleLoadedMetadata,
    clearAll,
    sessionId,
    signedUrl,
    totalChunks,
    currentChunkIndex,
    bytesUploaded,
    isNetworkGlitchActive,
    uploadLogs,
    triggerNetworkGlitch,
    queryAndResumeUpload,
    transcodeProgress,
    transcodeStatus,
    transcodeLog,
    encodedVariations,
    masterPlaylistUrl
  } = useVideoUpload({
    onMediaUrlChange,
    triggerNotification,
    runAiVideoAnalyzer,
    onUploadProgress,
  });

  const handleClear = () => {
    clearAll();
    setAnalysisResult(null);
    setCoverUrl(undefined);
    setCoverSourceType(null);
    if (onCoverUrlChange) {
      onCoverUrlChange(undefined);
    }
  };

  // Utility to determine active platform pipeline state text
  const getPipelineStatus = (platformKey: string) => {
    const isSelected = selectedPlatforms.includes(platformKey as any);
    if (!isSelected) return { label: 'ไม่ได้เลือก', colorClass: 'text-slate-400 bg-slate-100 border-slate-200' };

    if (!file) return { label: 'เตรียมพร้อม', colorClass: 'text-slate-500 bg-slate-50 border-slate-150' };

    if (isUploading) {
      return { 
        label: `กำลังอัปโหลด... ${uploadProgress}%`, 
        colorClass: 'text-indigo-600 bg-indigo-50 border-indigo-200 animate-pulse' 
      };
    }

    if (transcodeStatus === 'processing') {
      return { 
        label: `กำลังแปลงรูปแบบ... ${transcodeProgress}%`, 
        colorClass: 'text-amber-600 bg-amber-50 border-amber-200 animate-pulse' 
      };
    }

    if (transcodeStatus === 'completed') {
      return { 
        label: 'ออนไลน์แล้ว! (Ready)', 
        colorClass: 'text-emerald-600 bg-emerald-50 border-emerald-200 font-bold' 
      };
    }

    return { label: 'กำลังวิเคราะห์วีดีโอ...', colorClass: 'text-indigo-500 bg-indigo-50' };
  };

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-md space-y-6 text-slate-800" id="video-studio-box-v2">
      {/* Header section with high-contrast beautiful layout */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg">
              <Film className="w-5 h-5" />
            </span>
            <h2 className="text-sm font-extrabold text-slate-900 uppercase tracking-widest font-sans">
              Universal Video Publishing Hub
            </h2>
          </div>
          <p className="text-[10px] text-slate-500 mt-1 font-sans">
            อัปโหลดวิดีโอเพียงครั้งเดียว เครื่องมือจะกระจาย และปรับสัดส่วนเพื่อเผยแพร่ไปทุกแพลตฟอร์มอย่างง่ายดาย
          </p>
        </div>
        
        {file && (
          <button 
            type="button"
            onClick={handleClear}
            className="flex items-center gap-1.5 text-rose-500 hover:text-rose-600 hover:bg-rose-50 px-3 py-1.5 rounded-xl text-[10px] font-bold border border-rose-200 cursor-pointer transition-all active:scale-95 select-none"
          >
            <Trash2 className="w-3.5 h-3.5" />
            นำไฟล์ออก
          </button>
        )}
      </div>

      {/* Main Drag & Drop Zone when NO file selected */}
      {!file ? (
        <VideoDropzone 
          onFileSelect={processVideoFile} 
          triggerNotification={triggerNotification} 
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Panel: The Multi-platform Live Device Simulator (Phone Frame UI) */}
          <div className="lg:col-span-5 flex flex-col items-center space-y-4">
            
            {/* Live Device Simulator Banner */}
            <div className="w-full text-center">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-55 bg-indigo-50 text-indigo-750 text-[10px] font-bold border border-indigo-150">
                <Smartphone className="w-3.5 h-3.5 animate-bounce" />
                จำลองหน้าฟีดจริง (Real Live Preview Frame)
              </span>
              <p className="text-[9px] text-slate-450 mt-1 leading-normal">
                กดสลับแบนด์เพื่อดูหน้าตาวิดีโอและแคปชั่นของคุณบนฟีดแพลตฟอร์มต่างๆ ทันที
              </p>
            </div>

            {/* Platform Previews Switch Tab Pills */}
            <div className="w-full bg-slate-100 p-1 rounded-2xl flex gap-1 border border-slate-200">
              <button
                type="button"
                onClick={() => setActivePreviewTab('tiktok')}
                className={`flex-1 flex items-center justify-center gap-1 py-2 px-1 text-[9px] font-bold rounded-xl transition-all ${
                  activePreviewTab === 'tiktok'
                    ? 'bg-black text-white shadow-md'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                TikTok
              </button>
              <button
                type="button"
                onClick={() => setActivePreviewTab('instagram')}
                className={`flex-1 flex items-center justify-center gap-1 py-2 px-1 text-[9px] font-bold rounded-xl transition-all ${
                  activePreviewTab === 'instagram'
                    ? 'bg-gradient-to-r from-pink-500 to-amber-500 text-white shadow-md'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                Reels
              </button>
              <button
                type="button"
                onClick={() => setActivePreviewTab('youtube')}
                className={`flex-1 flex items-center justify-center gap-1 py-1 px-1 text-[9px] font-bold rounded-xl transition-all ${
                  activePreviewTab === 'youtube'
                    ? 'bg-red-600 text-white shadow-md'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                Shorts
              </button>
              <button
                type="button"
                onClick={() => setActivePreviewTab('facebook')}
                className={`flex-1 flex items-center justify-center gap-1 py-1 px-1 text-[9px] font-bold rounded-xl transition-all ${
                  activePreviewTab === 'facebook'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                Facebook
              </button>
            </div>

            {/* Smart Phone Viewport Mockup */}
            <div className="relative w-full max-w-[270px] aspect-[9/16] bg-slate-950 rounded-[36px] border-[6px] border-slate-800 shadow-2xl overflow-hidden flex flex-col justify-between select-none">
              
              {/* Phone Camera Notch Overlay */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-4 bg-black rounded-full z-40 flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-slate-900 rounded-full ml-auto mr-4" />
              </div>

              {/* Dynamic Video Rendered Block inside phone */}
              <div className="absolute inset-0 z-10 bg-slate-900 flex items-center justify-center">
                {mediaObjectUrl ? (
                  <video 
                    ref={videoRef}
                    src={mediaObjectUrl}
                    onClick={() => togglePlay(videoRef)}
                    onLoadedMetadata={() => handleLoadedMetadata(videoRef)}
                    className={`w-full h-full object-cover cursor-pointer ${
                      activePreviewTab === 'facebook' ? 'max-h-[60%] border-y border-slate-800' : ''
                    }`}
                    loop
                    playsInline
                    muted
                  />
                ) : (
                  <div className="text-center p-4">
                    <Film className="w-8 h-8 text-slate-700 mx-auto mb-2 animate-bounce" />
                    <span className="text-[10px] text-slate-500 font-bold">รอวิดีโออัปโหลด...</span>
                  </div>
                )}

                {/* Overlaid minimal play/pause indicator when paused */}
                <button 
                  type="button"
                  onClick={() => togglePlay(videoRef)}
                  className="absolute inset-0 bg-black/20 hover:bg-black/10 flex items-center justify-center transition-all opacity-100 z-20 cursor-pointer"
                >
                  {!isPlaying && (
                    <div className="w-11 h-11 rounded-full bg-white/95 text-slate-900 flex items-center justify-center shadow-lg transform transition-transform hover:scale-105">
                      <Play className="w-4.5 h-4.5 fill-slate-900 ml-0.5" />
                    </div>
                  )}
                </button>
              </div>

              {/* === PREVIEW SIMULATOR OVERLAYS === */}

              {/* TIKTOK STYLE */}
              {activePreviewTab === 'tiktok' && (
                <div className="absolute inset-0 z-30 pointer-events-none flex flex-col justify-between p-3 pb-4 pt-8 bg-gradient-to-b from-black/45 via-transparent to-black/60">
                  <div className="flex justify-between items-center text-white/50 text-[8px] font-sans">
                    <span>🔴 Live Feed</span>
                    <div className="flex gap-2 font-bold text-white">
                      <span className="border-b-2 border-white pb-0.5">กำลังติดตาม</span>
                      <span className="opacity-60">สำหรับคุณ</span>
                    </div>
                    <svg className="w-3.5 h-3.5 opacity-60 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                  </div>

                  {/* Right side floating icons like real TikTok */}
                  <div className="absolute right-2.5 bottom-16 flex flex-col items-center gap-3.5 text-white z-40">
                    <div className="relative">
                      <div className="w-8 h-8 rounded-full bg-slate-800 border border-white flex items-center justify-center text-[10px] font-bold text-white shadow-md">
                        👑
                      </div>
                      <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-rose-500 rounded-full w-3.5 h-3.5 text-[8px] flex items-center justify-center font-bold text-white">+</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <Heart className="w-6 h-6 fill-white drop-shadow" />
                      <span className="text-[7px] font-semibold mt-0.5 font-mono">245K</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <MessageCircle className="w-6 h-6 fill-white drop-shadow" />
                      <span className="text-[7px] font-semibold mt-0.5 font-mono">1.8K</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <Bookmark className="w-6 h-6 fill-white drop-shadow" />
                      <span className="text-[7px] font-semibold mt-0.5 font-mono">8.9M</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <Share2 className="w-6 h-6 fill-white drop-shadow" />
                      <span className="text-[7px] font-semibold mt-0.5 font-mono">15.4K</span>
                    </div>
                  </div>

                  {/* Bottom details */}
                  <div className="w-[80%] text-white text-[9px] space-y-1 mt-auto">
                    <p className="font-bold text-[10px] flex items-center gap-1 drop-shadow-md">
                      @khotjeng_studio <span className="px-1 py-0.5 bg-indigo-600 rounded text-[6px] font-sans">แบรนด์</span>
                    </p>
                    <p className="text-[8px] leading-relaxed line-clamp-3 text-slate-100 drop-shadow-sm font-sans">
                      {activeCaption || 'ยังไม่ได้ระบุแคปชั่น แคปชั่นการสเก็ตดิวงานหลักจะมาขึ้นโชว์หน้าฟีดที่นี่ตามแอดริซจริง...'}
                    </p>
                    <p className="text-[8px] font-medium text-indigo-300 flex items-center gap-1">
                      <Volume2 className="w-3 h-3 text-indigo-300 animate-pulse" />
                      เสียงต้นฉบับ - Khotjeng Studio
                    </p>
                  </div>
                </div>
              )}

              {/* INSTAGRAM REELS STYLE */}
              {activePreviewTab === 'instagram' && (
                <div className="absolute inset-0 z-30 pointer-events-none flex flex-col justify-between p-3.5 pb-4 pt-8 bg-gradient-to-t from-black/55 via-transparent to-black/25">
                  <div className="flex justify-between items-center text-white text-[10px] font-bold">
                    <span>Reels</span>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /></svg>
                  </div>

                  {/* Right side Reels actions */}
                  <div className="absolute right-2.5 bottom-16 flex flex-col items-center gap-3.5 text-white z-40">
                    <div className="flex flex-col items-center">
                      <Heart className="w-5.5 h-5.5 text-white drop-shadow" />
                      <span className="text-[7px] mt-0.5 font-mono">189K</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <MessageCircle className="w-5.5 h-5.5 text-white drop-shadow" />
                      <span className="text-[7px] mt-0.5 font-mono">942</span>
                    </div>
                    <svg className="w-5.5 h-5.5 text-white drop-shadow" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                    <svg className="w-4.5 h-4.5 text-white drop-shadow" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" /></svg>
                    <div className="w-5 h-5 border border-white rounded bg-slate-800 animate-spin" />
                  </div>

                  {/* Reels details */}
                  <div className="w-[80%] text-white text-[9px] space-y-1.5 mt-auto">
                    <div className="flex items-center gap-1.5">
                      <div className="w-5.5 h-5.5 rounded-full bg-slate-800 border border-white/50 text-[7px] flex items-center justify-center">👑</div>
                      <span className="font-bold">khotjeng_studio</span>
                      <span className="border border-white/40 text-[6px] px-1 rounded">ติดตาม</span>
                    </div>
                    <p className="text-[8px] leading-normal font-sans line-clamp-2 opacity-95">
                      {activeCaption || 'พิมพ์แคปชั่นหลักในฟอร์มเพื่อซิงค์มาแสดงที่เสมือนจริงตัวเล่นตัวอย่างนี้ค่ะ...'}
                    </p>
                    <div className="flex items-center gap-1 text-[7px] bg-black/30 w-fit p-1 rounded backdrop-blur-md">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span>ต้นฉบับดนตรีหลัก • Instagram</span>
                    </div>
                  </div>
                </div>
              )}

              {/* YOUTUBE SHORTS STYLE */}
              {activePreviewTab === 'youtube' && (
                <div className="absolute inset-0 z-30 pointer-events-none flex flex-col justify-between p-3.5 pb-4 pt-8 bg-gradient-to-t from-black/50 via-transparent to-black/25">
                  <div className="flex justify-between items-center text-white text-[10px] uppercase font-bold">
                    <span>⚡ Shorts</span>
                    <svg className="w-4.5 h-4.5 opacity-80" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                  </div>

                  {/* YouTube Shorts Buttons */}
                  <div className="absolute right-2 bottom-12 flex flex-col items-center gap-4 text-white z-40">
                    <div className="flex flex-col items-center">
                      <svg className="w-5.5 h-5.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2" /></svg>
                      <span className="text-[7px] mt-0.5">85K</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <svg className="w-5.5 h-5.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14H5.236a2 2 0 01-1.789-2.894l3.5-7A2 2 0 018.737 3h4.017c.163 0 .326.02.485.06L17 4m-7 10v5a2 2 0 002 2h.095c.5 0 .905-.405.905-.905 0-.714.211-1.412.608-2.006L17 13V4m-7 10h2m7-10h2a2 2 0 012 2v6a2 2 0 01-2 2h-2" /></svg>
                      <span className="text-[7px] mt-0.5">ไม่ชอบ</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <MessageCircle className="w-5.5 h-5.5 text-white" />
                      <span className="text-[7px] mt-0.5">380</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <Share2 className="w-5.5 h-5.5 text-white" />
                      <span className="text-[7px] mt-0.5">แชร์</span>
                    </div>
                    <div className="w-6 h-6 rounded-full border border-white shadow bg-slate-900" />
                  </div>

                  {/* Metadata overlay */}
                  <div className="w-[80%] text-white text-[9px] space-y-1.5 mt-auto">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[10px]">@KhotjengStudio</span>
                      <span className="bg-red-650 bg-red-600 text-white font-bold text-[7px] py-1 px-2.5 rounded-full uppercase tracking-wide">Subscribe</span>
                    </div>
                    <p className="text-[8px] leading-relaxed line-clamp-2">
                      {activeCaption || 'ชื่อหัวข้อสตรีมและแฮชแท็กจะจำลองที่มุมตรงข้ามนี้เมื่อกรอกจริง...'}
                    </p>
                  </div>
                </div>
              )}

              {/* FACEBOOK FEED STYLE */}
              {activePreviewTab === 'facebook' && (
                <div className="absolute inset-x-0 bottom-0 top-0 z-30 pointer-events-none flex flex-col justify-between pt-8 pb-3 bg-white text-slate-800">
                  {/* Top Feed Author segment */}
                  <div className="px-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-slate-200 border border-slate-350 text-xs flex items-center justify-center font-bold">
                        👑
                      </div>
                      <div>
                        <span className="text-[9px] font-bold text-slate-900 block leading-tight">Khotjeng Studio (แบรนด์สตรีม)</span>
                        <span className="text-[7px] text-slate-400 block mt-0.5">1 ชม. • 🌏 ประชาชนสาธารณะ</span>
                      </div>
                    </div>
                    <svg className="w-3.5 h-3.5 text-slate-400" fill="currentColor" viewBox="0 0 24 24"><path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zm8 0a2 2 0 11-4 0 2 2 0 014 0zm8 0a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                  </div>

                  {/* Body Text */}
                  <div className="px-3 py-1.5">
                    <p className="text-[8.5px] leading-relaxed text-slate-800 line-clamp-3 font-sans">
                      {activeCaption || 'รายละเอียดแคปชั่นจะซ้อนทับอยู่ด้านใต้วีดโอนี้เพื่อตอบรับหน้าฟีดสไลด์ข่าวของเฟสบุ๊ก...'}
                    </p>
                  </div>

                  {/* Video slot is middle (automatically rendered by video tag class) */}
                  <div className="flex-1" />

                  {/* FB Engagement bar */}
                  <div className="px-3 border-t border-slate-100 pt-2 flex justify-between text-[7.5px] font-bold text-slate-500 font-sans mt-auto">
                    <span className="flex items-center gap-1">💙👍 ถูกใจ</span>
                    <span className="flex items-center gap-1">💬 แสดงความเห็น</span>
                    <span className="flex items-center gap-1">➡️ เผยแพร่แชร์</span>
                  </div>
                </div>
              )}

            </div>

            {/* Video metadata detailed parameters */}
            <div className="w-full">
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-[10px] font-sans space-y-2">
                <div className="flex justify-between text-slate-500">
                  <span>ชื่อสื่ออัปโหลด:</span>
                  <strong className="text-slate-800 font-mono truncate max-w-[130px]">{file.name}</strong>
                </div>
                <div className="flex justify-between text-slate-500 border-t border-slate-100 pt-2">
                  <span>ปริมาตรข้อมูล:</span>
                  <strong className="text-slate-800">{(file.size / (1024 * 1024)).toFixed(2)} MB</strong>
                </div>
                <div className="flex justify-between text-slate-500 border-t border-slate-100 pt-2">
                  <span>ตรวจจับสัดส่วน (Aspect):</span>
                  <strong className="bg-indigo-50 text-indigo-700 py-0.5 px-2 rounded-md font-bold uppercase tracking-wider text-[8px] border border-indigo-100">
                    {aspectRatio}
                  </strong>
                </div>
              </div>
            </div>

            {/* Interactive Thumbnail custom selector widget */}
            <div className="w-full">
              <CoverPosterTools 
                videoRef={videoRef}
                coverUrl={coverUrl}
                setCoverUrl={setCoverUrl}
                coverSourceType={coverSourceType}
                setCoverSourceType={setCoverSourceType}
                onCoverUrlChange={onCoverUrlChange}
                triggerNotification={triggerNotification}
                suggestedTitle={analysisResult?.suggestedTitle}
              />
            </div>

          </div>

          {/* Right Panel: Delivery Pipeline status & Professional details */}
          <div className="lg:col-span-7 space-y-5">
            
            {/* Proud To Present: Universal Multi-Publish Delivery Pipeline */}
            <div className="border border-indigo-150 bg-gradient-to-br from-indigo-50/40 via-indigo-50/10 to-white rounded-3xl p-5 space-y-4 shadow-sm font-sans">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-extrabold text-indigo-600 uppercase tracking-widest block">
                    DISTRIBUTION PIPELINE ENGINE
                  </span>
                  <h3 className="text-xs font-extrabold text-slate-900 mt-0.5">
                    🚀 ท่อกระจายสัญญาญผลงานมัลติแพลตฟอร์ม
                  </h3>
                </div>
                <span className="text-[9px] bg-indigo-100 text-indigo-700 py-0.5 px-2 rounded-full font-bold font-mono">
                  Multi-Cast Stream
                </span>
              </div>

              <div className="space-y-2.5">
                {/* 5 Social Networks Pipeline Statuses */}
                {[
                  { key: 'facebook', label: 'Facebook Reels / Feed', desc: 'ตั้งเวลาออโต้อัปโหลดส่งตรงสู่กลุ่มเป้าหมายเชิงรุก', logo: <Facebook className="w-4 h-4 text-blue-500" /> },
                  { key: 'instagram', label: 'Instagram Reels', desc: 'ยัดคีย์เฟรมและแอดแต่งหน้าปกสวยเก๋โดนใจคนรุ่นใหม่', logo: <Instagram className="w-4 h-4 text-pink-500" /> },
                  { key: 'youtube', label: 'YouTube Shorts', desc: 'สร้างอัลกอริทึมวิทยุสากลประมวลผลด่วนบิตเรต Adaptive', logo: <Youtube className="w-4 h-4 text-red-500" /> },
                  { key: 'tiktok', label: 'TikTok Shorts', desc: 'ส่งผ่านช่องกระตุ้นการมองเห็นคูณ 2 สูงสุดจากแฮชแท็กทอง', logo: <Smartphone className="w-4 h-4 text-emerald-600" /> },
                  { key: 'x', label: 'X Video Post (Twitter)', desc: 'ยิงสัญญาณกระชับความตรงไปตรงมาโพสต์ด่วนกระแสไวรัส', logo: <Twitter className="w-4 h-4 text-slate-800" /> }
                ].map((social) => {
                  const isSelected = selectedPlatforms.includes(social.key as any);
                  const status = getPipelineStatus(social.key);
                  return (
                    <div 
                      key={social.key} 
                      className={`flex flex-col md:flex-row md:items-center justify-between gap-2.5 p-3.5 rounded-2xl border transition-all ${
                        isSelected 
                          ? 'bg-white border-slate-205 border-slate-200 shadow-sm' 
                          : 'bg-slate-50/50 border-slate-100 opacity-60'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`p-2.5 rounded-xl border ${
                          isSelected ? 'bg-slate-50 border-slate-200' : 'bg-slate-100 border-slate-150'
                        }`}>
                          {social.logo}
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-bold text-slate-800">{social.label}</span>
                            {isSelected ? (
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                            ) : (
                              <span className="text-[8px] text-slate-400 font-medium bg-slate-100 px-1 rounded">ไม่ได้ทำงาน</span>
                            )}
                          </div>
                          <p className="text-[10px] text-slate-400 mt-0.5 leading-normal">{social.desc}</p>
                        </div>
                      </div>

                      <div className={`text-[9px] font-bold font-mono py-1 px-3 rounded-lg border w-fit font-sans ${status.colorClass}`}>
                        {status.label}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Pillar 2 & Transfer Status overview block */}
            <div className="bg-white border border-slate-250 border-slate-200 rounded-3xl p-5 space-y-4 shadow-sm" id="uploader-progress-unified">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block">
                    DATA TRANSPORT ENGINE
                  </span>
                  <h3 className="text-xs font-extrabold text-slate-800 mt-0.5">
                    🛰️ ระบบสัญญาณการขนส่งและสำรองข้อมูลบิต
                  </h3>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-xs font-bold font-mono text-indigo-600">{uploadProgress}%</span>
                  <span className="text-[9px] text-slate-400">อัปโหลด</span>
                </div>
              </div>

              {/* Progress Bar Container */}
              <div className="relative w-full h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-150 shadow-inner">
                <div 
                  className={`absolute top-0 bottom-0 left-0 rounded-full transition-all duration-300 ${
                    isNetworkGlitchActive 
                      ? 'bg-amber-400 animate-pulse' 
                      : uploadProgress >= 100 
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-400' 
                      : 'bg-gradient-to-r from-indigo-500 to-indigo-600'
                  }`} 
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>

              {/* Active Transfer Details Line */}
              <div className="flex items-center gap-2 px-3 py-2 border border-slate-150 bg-slate-50 text-[9px] font-mono text-slate-500 rounded-xl leading-relaxed">
                <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse shrink-0" />
                <span className="truncate"><strong>รายละเอียดการโอนย้าย:</strong> {uploadStatusMsg || 'กำลังจัดแบ่งพาร์ทและอัปชิ้นเกตเลเยอร์สถิติใหม่...'}</span>
              </div>
            </div>

            {/* Modularized AI Video Optimization Analytics Component */}
            <div className="w-full">
              <VideoAiAnalyzer 
                isAnalyzing={isAnalyzing}
                analysisResult={analysisResult}
                onApplySuggestions={onApplySuggestions}
              />
            </div>

            {/* == DEV ADVANCED CONTROLS DRAWER / ACCORDION == */}
            <div className="border border-slate-200 rounded-3xl overflow-hidden shadow-sm" id="advanced-sandbox-console">
              <button
                type="button"
                onClick={() => setShowDevControls(!showDevControls)}
                className="w-full bg-slate-50 hover:bg-slate-100/80 px-5 py-4 flex items-center justify-between text-slate-700 transition-all cursor-pointer font-sans select-none border-b border-slate-100"
              >
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-slate-550 animate-spin" />
                  <span className="text-xs font-extrabold text-slate-700 uppercase tracking-widest leading-none">
                    วิเคราะห์เจาะลึกวิศวกรรมเบื้องหลัง (Dev Sandboxed Analytics)
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[8px] bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full font-bold">
                    Sandbox Tools
                  </span>
                  {showDevControls ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </div>
              </button>

              {showDevControls && (
                <div className="p-5 bg-slate-950 text-slate-350 space-y-4 font-mono text-[10px] animate-fade-in-down border-t border-slate-900 leading-relaxed">
                  
                  {/* Visualizer of the 3 Pillars */}
                  <div className="border border-slate-800 bg-slate-900/60 rounded-2xl p-4 space-y-3">
                    <span className="text-[10px] font-bold text-slate-200 block uppercase tracking-wide flex items-center gap-2">
                      <TerminalIcon className="w-3.5 h-3.5 text-indigo-400" />
                      ผังอัดสัญญาณสเกล 3 เสาหลัก (3-Pillar Technical Specifications)
                    </span>

                    <div className="grid grid-cols-3 gap-2 text-center text-slate-300">
                      <div className={`p-2.5 rounded-xl border text-center space-y-1 ${
                        sessionId ? 'bg-slate-900 border-indigo-500/30 text-indigo-300' : 'bg-slate-900/40 border-slate-800 text-slate-500'
                      }`}>
                        <span className="text-[9px] font-bold block text-white/90">เสาที่ 1: Direct Link</span>
                        <div className="text-[8px] leading-tight opacity-75 font-mono">
                          {sessionId ? '🔓 Multi-Part OK' : '⌛ รอขอสิทธิ์'}
                        </div>
                      </div>

                      <div className={`p-2.5 rounded-xl border text-center space-y-1 ${
                        isNetworkGlitchActive
                          ? 'bg-slate-900 border-amber-500/40 text-amber-300'
                          : uploadProgress >= 100
                          ? 'bg-slate-900 border-emerald-500/30 text-emerald-300'
                          : isUploading
                          ? 'bg-slate-900 border-indigo-500/50 text-indigo-200 animate-pulse'
                          : 'bg-slate-900/40 border-slate-800 text-slate-500'
                      }`}>
                        <span className="text-[9px] font-bold block text-white/90">เสาที่ 2: Resumable</span>
                        <div className="text-[8px] leading-tight opacity-75 font-mono">
                          {isNetworkGlitchActive ? '🚨 เน็ตเวิร์คหลุด' : uploadProgress >= 100 ? '✅ ส่งเสร็จสมบูรณ์' : isUploading ? '🚀 กำลังยิง Chunks...' : '⌛ รอร่าง'}
                        </div>
                      </div>

                      <div className={`p-2.5 rounded-xl border text-center space-y-1 ${
                        transcodeStatus === 'completed'
                          ? 'bg-slate-900 border-emerald-500/30 text-emerald-300'
                          : transcodeStatus === 'processing'
                          ? 'bg-slate-900 border-indigo-500/40 text-indigo-200 animate-pulse'
                          : 'bg-slate-900/40 border-slate-800 text-slate-500'
                      }`}>
                        <span className="text-[9px] font-bold block text-white/90">เสาที่ 3: Transcode</span>
                        <div className="text-[8px] leading-tight opacity-75 font-mono">
                          {transcodeStatus === 'completed' ? '🎬 HLS Stream OK' : transcodeStatus === 'processing' ? '⚙️ โอนยืดบิตเรต' : '⌛ รอคลิกอินเซฟ'}
                        </div>
                      </div>
                    </div>

                    {sessionId && (
                      <div className="bg-black/30 p-2.5 rounded-xl border border-slate-800 text-[8.5px] leading-normal space-y-1">
                        <div className="flex justify-between text-slate-400">
                          <span>GCS Resumable Session ID:</span>
                          <strong className="text-slate-200 select-all">{sessionId}</strong>
                        </div>
                        <div className="text-slate-500 overflow-x-auto whitespace-nowrap scrollbar-thin">
                          <span className="font-bold text-slate-400">Signed Direct Target:</span> {signedUrl}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Byte specifications */}
                  <div className="grid grid-cols-2 gap-2 text-[9.5px]">
                    <div className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl">
                      <span className="text-slate-500 block text-[8px] uppercase">ความก้าวหน้าหน่วยไบต์ (Offset)</span>
                      <strong className="text-slate-200 text-[10px] mt-0.5 block">
                        {(bytesUploaded / (1024 * 1024)).toFixed(1)} / {(file.size / (1024 * 1024)).toFixed(1)} MB
                      </strong>
                    </div>
                    <div className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl">
                      <span className="text-slate-500 block text-[8px] uppercase">จำนวนคลาวด์พาร์ท (Sequence)</span>
                      <strong className="text-slate-200 text-[10px] mt-0.5 block">
                        Part {currentChunkIndex} / {totalChunks} Chunks
                      </strong>
                    </div>
                  </div>

                  {/* Simulated Glitch triggers */}
                  {isUploading && !isNetworkGlitchActive && (
                    <button
                      type="button"
                      onClick={triggerNetworkGlitch}
                      className="w-full bg-amber-950/40 hover:bg-amber-950/60 text-amber-300 text-[10px] font-bold py-2.5 px-3 rounded-xl border border-amber-800/40 transition-all cursor-pointer flex items-center justify-center gap-1.5 active:scale-95"
                      title="จำลองเครือข่ายหลุดเพื่อสาธิตความยืดหยุ่นและการจดจำพิกัดส่งไฟล์ตอู่"
                    >
                      <WifiOff className="w-3.5 h-3.5 text-amber-400" />
                      จำลองสายอินเทอร์เน็ตหลุดหลงทิศ (Disconnect Connection) 🛸
                    </button>
                  )}

                  {isNetworkGlitchActive && (
                    <div className="space-y-2">
                      <div className="flex gap-2.5 bg-orange-950/20 p-3 rounded-xl border border-orange-900/30 text-amber-400">
                        <AlertTriangle className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                        <p className="text-[9px] leading-normal font-sans">
                          <strong>ซิมเน็ตออฟไลน์ออนบอร์ด!</strong> วิดีโอหยุดทำงานค้างข้ามเฟรม ข้อมูลทั้งหมดก่อนหน้าไม่สูญหายและถูกเซฟไว้ในเซสชันคลาวด์พิกัดเดิมได้อย่างปลอดภัยสูงสุด (Resumable Block Verified)
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={queryAndResumeUpload}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold py-2.5 px-3 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 active:scale-95 shadow-lg"
                      >
                        <RotateCw className="w-3.5 h-3.5 text-white animate-spin" />
                        สอบถาม GCS Offset และสวมอัปต่อทันที (Resequence Upload) 🔗
                      </button>
                    </div>
                  )}

                  {/* Serverless Terminal log console */}
                  {transcodeStatus !== 'idle' && (
                    <div className="border border-slate-850 bg-slate-950 p-3.5 rounded-2xl space-y-2">
                      <div className="flex items-center justify-between text-[8px] text-slate-500 border-b border-slate-900 pb-2">
                        <div className="flex items-center gap-1.5">
                          <TerminalIcon className="w-3.5 h-3.5 text-indigo-400" />
                          <span className="text-green-400 font-bold uppercase tracking-wide">Serverless Transcoder Terminal Console</span>
                        </div>
                        <span>gcs_worker_pool</span>
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-indigo-400 font-bold text-[8.5px]">
                          <span>🎯 โคเด็คแปลงสตรีมมิ่ง: Adaptive Bitrate HLS</span>
                          <span>{transcodeProgress}%</span>
                        </div>

                        {/* Terminal mini progress bar */}
                        <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden">
                          <div className="h-full bg-green-500" style={{ width: `${transcodeProgress}%` }} />
                        </div>

                        <p className="text-green-400 bg-black/40 border border-slate-900 p-2.5 rounded text-[8px] leading-relaxed break-all">
                          $ tail -f /var/log/transcoder.log<br />
                          <span className="block text-indigo-300 mt-1 animate-pulse">{transcodeLog}</span>
                        </p>
                      </div>

                      {/* Transcode master link completed */}
                      {transcodeStatus === 'completed' && masterPlaylistUrl && (
                        <div className="pt-2 border-t border-slate-900 space-y-2 text-slate-300">
                          <div className="p-2 bg-emerald-950/20 border border-emerald-900/30 text-emerald-400 rounded-lg text-[8.5px]">
                            <span className="font-bold flex items-center gap-1 font-sans">
                              <Check className="w-3 h-3 block" />
                              Master Adaptive Stream (HLS Playlist) Ready!
                            </span>
                            <div className="mt-1.5 bg-black/40 text-slate-400 p-1 rounded text-[8px] select-all truncate font-mono">
                              {masterPlaylistUrl}
                            </div>
                          </div>

                          <div className="space-y-1">
                            <span className="text-slate-500 text-[8px] uppercase tracking-wider block font-sans">คลาวด์ CDN เผยแพร่ความละเอียดแล้ว:</span>
                            <div className="grid grid-cols-3 gap-1.5">
                              {encodedVariations.map((v) => (
                                <div key={v.resolution} className="p-1 bg-slate-900 border border-slate-800 text-center rounded text-[8px]">
                                  <span className="font-bold text-white block">{v.resolution}</span>
                                  <span className="text-slate-500 font-mono italic block text-[7px]">{v.rate}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Trace handshake logs */}
                  {uploadLogs.length > 0 && (
                    <div className="space-y-1.5">
                      <span className="text-slate-500 text-[8px] uppercase font-bold tracking-wider"> handshakes logs (Client-Storage Handshake Tracer): </span>
                      <div className="p-3 bg-black/40 border border-slate-900 text-[8px] leading-relaxed text-slate-400 max-h-32 overflow-y-auto rounded-xl scrollbar-thin space-y-1">
                        {uploadLogs.map((logStr, i) => (
                          <div key={i} className="whitespace-pre-wrap">{logStr}</div>
                        ))}
                      </div>
                    </div>
                  )}

                </div>
              )}
            </div>

          </div>

        </div>
      )}
    </div>
  );
}
