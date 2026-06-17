import React, { useState, useRef } from 'react';
import { UploadCloud } from 'lucide-react';

interface VideoDropzoneProps {
  onFileSelect: (file: File) => void;
  triggerNotification: (title: string, message: string, type: 'success' | 'warning' | 'info' | 'ai') => void;
}

export default function VideoDropzone({ onFileSelect, triggerNotification }: VideoDropzoneProps) {
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.type.startsWith('video/')) {
        onFileSelect(droppedFile);
      } else {
        triggerNotification('❌ ไม่รองรับประเภทไฟล์', 'กรุณาอัปโหลดไฟล์วิดีโอเท่านั้น (MP4, MOV, WebM, etc.)', 'warning');
      }
    }
  };

  const selectFileManually = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onFileSelect(e.target.files[0]);
    }
  };

  return (
    <div 
      onDragEnter={handleDrag}
      onDragOver={handleDrag}
      onDragLeave={handleDrag}
      onDrop={handleDrop}
      onClick={() => fileInputRef.current?.click()}
      className={`border-2 border-dashed rounded-2xl py-8 px-5 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-350 min-h-[180px] ${
        dragActive 
          ? 'border-indigo-500 bg-indigo-50/40 shadow-inner' 
          : 'border-slate-200 bg-slate-50 hover:border-slate-350 hover:bg-slate-100'
      }`}
      id="video-dropzone"
    >
      <input 
        type="file" 
        ref={fileInputRef}
        onChange={selectFileManually}
        accept="video/*" 
        className="hidden"
      />
      <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-slate-400 border border-slate-150 shadow-sm mb-3">
        <UploadCloud className="w-6 h-6 text-indigo-500" />
      </div>
      <span className="text-xs font-bold text-slate-700 font-sans block mb-1">
        ลากและวางคลิปวิดีโอหลักที่นี่ 🍿
      </span>
      <p className="text-[10px] text-slate-400 max-w-[280px] leading-relaxed mx-auto font-sans">
        หรือคลิกเพื่อค้นหาและเลือกไฟล์จากเครื่อง (รองรับสูงสุด 1GB ด้วยผังสเกล 3 เสาหลัก: Direct Bucket Link, Resumable Chunking, และ Serverless Transcoding)
      </p>
    </div>
  );
}
