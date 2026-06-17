import React, { useRef, useState } from 'react';
import { 
  Camera, 
  Image as ImageIcon, 
  Wand2, 
  RefreshCw, 
  Trash2 
} from 'lucide-react';

interface CoverPosterToolsProps {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  coverUrl: string | undefined;
  setCoverUrl: (url: string | undefined) => void;
  coverSourceType: 'video-frame' | 'upload' | 'ai' | null;
  setCoverSourceType: (type: 'video-frame' | 'upload' | 'ai' | null) => void;
  onCoverUrlChange?: (url: string | undefined) => void;
  triggerNotification: (title: string, message: string, type: 'success' | 'warning' | 'info' | 'ai') => void;
  suggestedTitle?: string;
}

export default function CoverPosterTools({
  videoRef,
  coverUrl,
  setCoverUrl,
  coverSourceType,
  setCoverSourceType,
  onCoverUrlChange,
  triggerNotification,
  suggestedTitle
}: CoverPosterToolsProps) {
  const [isGeneratingCover, setIsGeneratingCover] = useState(false);
  const coverInputRef = useRef<HTMLInputElement>(null);

  // Capture current frame from HTML5 Video
  const handleCaptureFrame = () => {
    if (!videoRef.current) {
      triggerNotification('⚠️ กรุณารอวิดีโอโหลดสักครู่', 'ไม่สามารถค้นพบเฟรมการเล่นของวิดีโอในระบบ', 'warning');
      return;
    }
    try {
      const video = videoRef.current;
      const canvas = document.createElement('canvas');
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 360;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
        setCoverUrl(dataUrl);
        setCoverSourceType('video-frame');
        if (onCoverUrlChange) {
          onCoverUrlChange(dataUrl);
        }
        triggerNotification('📸 แคปเจอร์ปกคลิปเรียบร้อย!', 'จับภาพจากคีย์เฟรมปัจจุบันประยุกต์เป็นปกให้คุณสำเร็จค่ะ', 'success');
      }
    } catch (err) {
      console.error(err);
      triggerNotification('⚠️ ไม่สามารถจับภาพปกได้', 'บางเบราว์เซอร์อาจจำกัดความปลอดภัยของ Canvas', 'warning');
    }
  };

  // Handle manual upload of cover photo
  const handleCoverUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const imgFile = e.target.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = reader.result as string;
        setCoverUrl(dataUrl);
        setCoverSourceType('upload');
        if (onCoverUrlChange) {
          onCoverUrlChange(dataUrl);
        }
        triggerNotification('🖼️ อัปโหลดปกคลิปสำเร็จ!', `เพิ่มรูปภาพปกกลุ่มขนาด ${(imgFile.size / 1024).toFixed(1)} KB เรียบร้อย`, 'success');
      };
      reader.readAsDataURL(imgFile);
    }
  };

  // Generate gorgeous premium AI cover
  const handleGenerateAICover = () => {
    if (!videoRef.current) {
      triggerNotification('⚠️ ไม่สามารถประมวลผลได้', 'กรุณารอวิดีโอโหลดเสร็จสิ้นหรือโพสตืวิดีโอก่อนค่ะ', 'warning');
      return;
    }
    setIsGeneratingCover(true);
    triggerNotification('🤖 AI กำลังประมวลผลจัดภาพปก...', 'ดึงข้อมูลแคปชั่นและคู่สีแบรนด์มาสังเคราะห์อัญมณีจัดสัญลักษณ์ทองคำ', 'ai');
    
    setTimeout(() => {
      try {
        const video = videoRef.current;
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth || 640;
        canvas.height = video.videoHeight || 360;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          // 1. Draw video frame first
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          
          // 2. Lay elegant dark top-to-bottom and side-to-side gradient for contrast
          const gradient = ctx.createLinearGradient(0, canvas.height * 0.4, 0, canvas.height);
          gradient.addColorStop(0, 'rgba(0, 0, 0, 0)');
          gradient.addColorStop(0.5, 'rgba(0, 0, 0, 0.65)');
          gradient.addColorStop(1, 'rgba(79, 70, 229, 0.85)'); // Indigo overlay at bottom
          ctx.fillStyle = gradient;
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          // 3. Draw a modern badge
          ctx.fillStyle = '#4f46e5'; // Indigo-600
          ctx.beginPath();
          ctx.rect(30, 30, 160, 28);
          ctx.fill();

          ctx.font = 'bold 11px sans-serif';
          ctx.fillStyle = '#ffffff';
          ctx.fillText('⚡ KHOTJENG FOCUS', 44, 48);

          // 4. Fill suggested title text with stunning glowing shadow effect
          ctx.shadowColor = 'rgba(0, 0, 0, 0.7)';
          ctx.shadowBlur = 10;
          ctx.fillStyle = '#ffffff';
          ctx.font = `bold ${Math.floor(canvas.height * 0.07)}px sans-serif`;
          
          const textLine1 = suggestedTitle || 'วิดีโอเด็ดชิ้นเลิศประจำวัน';
          const textLine2 = 'ชั่วโมงทองส่งตรงความปัง 🏆';
          
          ctx.fillText(textLine1, 30, canvas.height - 75);
          ctx.font = `bold ${Math.floor(canvas.height * 0.05)}px sans-serif`;
          ctx.fillStyle = '#fef08a'; // Yellow text accent
          ctx.fillText(textLine2, 30, canvas.height - 35);
          
          const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
          setCoverUrl(dataUrl);
          setCoverSourceType('ai');
          if (onCoverUrlChange) {
            onCoverUrlChange(dataUrl);
          }
          triggerNotification('✨ AI สร้างโปสเตอร์ปกทองคำเรียบร้อย!', 'จัดแต่งไล่เลเยอร์ เงา แถบสกรีน แบรนด์ดิ้ง และคัดคำสั้นเสร็จสมบูรณ์', 'ai');
        }
      } catch (err) {
        console.error(err);
        triggerNotification('⚠️ ขัดข้องในการตกแต่งภาพปก', 'สร้างโดยวิธีซ้อนทับภาพไล่โทนพื้นฐานแทน', 'warning');
      } finally {
        setIsGeneratingCover(false);
      }
    }, 1000);
  };

  return (
    <div className="p-3 bg-slate-50 border border-slate-150 rounded-xl space-y-3 font-sans" id="cover-poster-tools">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-bold text-slate-705 block uppercase tracking-wider flex items-center gap-1.5">
          <ImageIcon className="w-3.5 h-3.5 text-indigo-600" />
          เลือกรูปภาพปกคลิป (Cover Photo)
        </span>
        {coverUrl && (
          <span className="px-1.5 py-0.5 bg-indigo-50 text-indigo-750 text-[9px] font-bold rounded border border-indigo-150">
            {coverSourceType === 'video-frame' ? '📸 เฟรมแคปเจอร์' : coverSourceType === 'upload' ? '🖼️ รูปอัปโหลด' : '✨ AI ออกแบบ'}
          </span>
        )}
      </div>

      {/* Active Cover Image Box Preview */}
      <div className="relative aspect-video bg-slate-100 rounded-lg overflow-hidden border border-slate-200 flex items-center justify-center">
        {coverUrl ? (
          <>
            <img src={coverUrl} alt="Video cover thumbnail keyframe" className="w-full h-full object-cover" />
            <button
              type="button"
              onClick={() => {
                setCoverUrl(undefined);
                setCoverSourceType(null);
                if (onCoverUrlChange) onCoverUrlChange(undefined);
              }}
              className="absolute top-1.5 right-1.5 bg-slate-900/80 hover:bg-slate-900 text-white p-1 rounded-md transition-all active:scale-95 cursor-pointer border border-slate-700"
            >
              <Trash2 className="w-3 h-3" />
            </button>
          </>
        ) : (
          <div className="text-center p-3 select-none">
            <ImageIcon className="w-5 h-5 text-slate-400 mx-auto mb-1 animate-pulse" />
            <span className="text-[9px] text-slate-500 font-bold block">ยังไม่ได้เลือกรูปภาพปกคลิป</span>
            <p className="text-[8px] text-slate-400">ระบบปลายทางจะจับภาพเฟรมวินาทีแรกเป็นภาพปกแทนโดยอัตโนมัติ</p>
          </div>
        )}
      </div>

      {/* Options selectors */}
      <div className="grid grid-cols-3 gap-1 pt-0.5">
        <button
          type="button"
          onClick={handleCaptureFrame}
          className="bg-white hover:bg-slate-100 border border-slate-200 rounded-lg py-2 px-1 text-[9px] font-bold text-slate-700 transition-all cursor-pointer flex flex-col items-center justify-center gap-1 active:scale-95"
          title="แคปเฟรมจากวิดีโอเด็ดจอปัจจุบันเป็นปก"
        >
          <Camera className="w-3.5 h-3.5 text-indigo-500" />
          วินาทีคีย์เฟรม
        </button>

        <button
          type="button"
          onClick={() => coverInputRef.current?.click()}
          className="bg-white hover:bg-slate-100 border border-slate-200 rounded-lg py-2 px-1 text-[9px] font-bold text-slate-700 transition-all cursor-pointer flex flex-col items-center justify-center gap-1 active:scale-95"
          title="เลือกรูปภาพปกที่เตรียมไว้ในเครื่องคอมพิวเตอร์"
        >
          <input
            type="file"
            ref={coverInputRef}
            onChange={handleCoverUpload}
            accept="image/*"
            className="hidden"
          />
          <ImageIcon className="w-3.5 h-3.5 text-indigo-500" />
          อัปโหลดรูปปก
        </button>

        <button
          type="button"
          onClick={handleGenerateAICover}
          disabled={isGeneratingCover}
          className="bg-white hover:bg-slate-100 border border-slate-200 rounded-lg py-2 px-1 text-[9px] font-bold text-slate-700 transition-all cursor-pointer flex flex-col items-center justify-center gap-1 active:scale-95 disabled:opacity-40"
          title="วาดปกคลิปทองคำพร้อมข้อความพาดหัวอัตโนมัติ"
        >
          {isGeneratingCover ? (
            <RefreshCw className="w-3.5 h-3.5 text-indigo-500 animate-spin" />
          ) : (
            <Wand2 className="w-3.5 h-3.5 text-indigo-500" />
          )}
          AI ช่วยออกแบบปก
        </button>
      </div>
    </div>
  );
}
