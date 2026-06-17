import React, { useState, useEffect, useRef } from 'react';

interface UseVideoUploadProps {
  onMediaUrlChange: (url: string | undefined, metadata?: any) => void;
  triggerNotification: (title: string, message: string, type: 'success' | 'warning' | 'info' | 'ai') => void;
  runAiVideoAnalyzer: (vFile: File) => void;
  onCoverUrlChange?: (url: string | undefined) => void;
  onUploadProgress?: (progress: number, statusMsg: string, isUploading: boolean, fileName: string) => void;
}

export function useVideoUpload({
  onMediaUrlChange,
  triggerNotification,
  runAiVideoAnalyzer,
  onUploadProgress,
}: UseVideoUploadProps) {
  const [file, setFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatusMsg, setUploadStatusMsg] = useState('');
  const [mediaObjectUrl, setMediaObjectUrl] = useState<string | undefined>(undefined);
  const [isPlaying, setIsPlaying] = useState(false);
  const [aspectRatio, setAspectRatio] = useState<'vertical' | 'horizontal' | 'square' | 'unknown'>('unknown');

  // Enterprise 3-Pillar Upload States
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [signedUrl, setSignedUrl] = useState<string | null>(null);
  const [chunkSize, setChunkSize] = useState<number>(8 * 1024 * 1024); // 8MB
  const [totalChunks, setTotalChunks] = useState<number>(0);
  const [currentChunkIndex, setCurrentChunkIndex] = useState<number>(0);
  const [bytesUploaded, setBytesUploaded] = useState<number>(0);
  const [isNetworkGlitchActive, setIsNetworkGlitchActive] = useState<boolean>(false);
  const [uploadLogs, setUploadLogs] = useState<string[]>([]);

  // Pillar 3: Serverless Background Transcoding States
  const [transcodeProgress, setTranscodeProgress] = useState<number>(0);
  const [transcodeStatus, setTranscodeStatus] = useState<'idle' | 'processing' | 'completed' | 'failed'>('idle');
  const [transcodeLog, setTranscodeLog] = useState<string>('');
  const [encodedVariations, setEncodedVariations] = useState<any[]>([]);
  const [masterPlaylistUrl, setMasterPlaylistUrl] = useState<string | null>(null);

  // Refs to control flow
  const uploadTimerRef = useRef<NodeJS.Timeout | null>(null);
  const transcodeIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const bytesUploadedRef = useRef<number>(0);
  const currentChunkIndexRef = useRef<number>(0);
  const fileRef = useRef<File | null>(null);
  const sessionIdRef = useRef<string | null>(null);

  // Clean up timers on unmount
  useEffect(() => {
    return () => {
      if (uploadTimerRef.current) clearInterval(uploadTimerRef.current);
      if (transcodeIntervalRef.current) clearInterval(transcodeIntervalRef.current);
      if (mediaObjectUrl) {
        URL.revokeObjectURL(mediaObjectUrl);
      }
    };
  }, [mediaObjectUrl]);

  // Report upload progress to parent callback
  useEffect(() => {
    if (onUploadProgress) {
      onUploadProgress(uploadProgress, uploadStatusMsg, isUploading, file?.name || '');
    }
  }, [uploadProgress, uploadStatusMsg, isUploading, file, onUploadProgress]);

  // Handle video playback toggle
  const togglePlay = (videoRef: React.RefObject<HTMLVideoElement | null>) => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play()
          .then(() => setIsPlaying(true))
          .catch(() => triggerNotification('⚠️ ไม่สามารถเล่นวิดีโอได้', 'เบราว์เซอร์สกัดกั้นการเล่นอัตโนมัติ', 'warning'));
      }
    }
  };

  // Determine Aspect Ratio when video metadata loads
  const handleLoadedMetadata = (videoRef: React.RefObject<HTMLVideoElement | null>) => {
    if (videoRef.current) {
      const width = videoRef.current.videoWidth;
      const height = videoRef.current.videoHeight;
      const ratio = width / height;

      if (ratio < 0.9) {
        setAspectRatio('vertical');
      } else if (ratio > 1.1) {
        setAspectRatio('horizontal');
      } else {
        setAspectRatio('square');
      }
    }
  };

  // Helper to add custom timestamped logs
  const addLog = (msg: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setUploadLogs((prev) => [`[${timestamp}] ${msg}`, ...prev.slice(0, 30)]);
    setUploadStatusMsg(msg);
  };

  // Pillar 1: Initiate enterprise upload on backend & get Cloud Signed URL
  const initiateEnterpriseUpload = async (videoFile: File) => {
    try {
      setIsUploading(true);
      setUploadProgress(0);
      setBytesUploaded(0);
      setCurrentChunkIndex(0);
      setIsNetworkGlitchActive(false);
      setUploadLogs([]);
      setTranscodeStatus('idle');
      setTranscodeProgress(0);
      setMasterPlaylistUrl(null);

      // Save refs
      fileRef.current = videoFile;
      bytesUploadedRef.current = 0;
      currentChunkIndexRef.current = 0;

      addLog(`⚡ เสาหลักที่ 1: กำลังยิง API เจรจาขอสิทธิ์เขียนไฟล์ข้อมูลขนาดใหญ่ (${(videoFile.size / (1024 * 1024)).toFixed(1)} MB)...`);

      let res;
      try {
        res = await fetch('/api/upload/initiate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fileName: videoFile.name,
            fileSize: videoFile.size,
            contentType: videoFile.type || 'video/mp4'
          })
        });
      } catch (netErr: any) {
        throw new Error(`สัญญาณเชื่อมต่อกับคลาวด์ขาดหาย: กรุณาตรวจสอบ Wi-Fi หรืออินเทอร์เน็ตในการทำงาน (${netErr.message || 'Network disconnected'})`);
      }

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        const customMessage = errorData.error || errorData.message || `รหัสบริการขัดข้อง: HTTP ${res.status}`;
        throw new Error(customMessage);
      }

      const data = await res.json();
      if (data.success) {
        setSessionId(data.sessionId);
        sessionIdRef.current = data.sessionId;
        setSignedUrl(data.signedUrl);
        setChunkSize(data.chunkSize);
        setTotalChunks(data.totalChunks);

        addLog(`🔑 เสาหลักที่ 1: สำเร็จ! ได้รับใบรับรอง Signed URL ตรงสู่ Google Cloud Bucket:`);
        addLog(`🔗 URL: ${data.signedUrl.substring(0, 90)}...`);
        addLog(`📦 พร้อมเทคโนโลยี Resumable Chunking ขนาดชิ้นละ 8MB (จำแนกช่วงข้อมูลได้ ${data.totalChunks} Chunks)`);

        // Start emitting chunks
        startUploadingChunks(data.sessionId, videoFile, data.chunkSize, data.totalChunks);
      }
    } catch (err: any) {
      console.error(err);
      addLog(`❌ เกิดข้อผิดพลาดตั้งแต่วินาทีเตรียมการ: ${err.message}`);
      setIsUploading(false);
      triggerNotification('❌ ล้มเหลว', err.message, 'warning');
    }
  };

  // Pillar 2: Handle sequential sending of slices to cloud bucket simulated endpoints
  const startUploadingChunks = (
    sId: string, 
    videoFile: File, 
    cSize: number, 
    tChunks: number
  ) => {
    if (uploadTimerRef.current) clearInterval(uploadTimerRef.current);

    addLog(`🛫 เสาหลักที่ 2: เริ่มสตรีมไบต์วิดีโอแบบ Chunked Multiparts ตรงข้าม Node Gateway...`);

    uploadTimerRef.current = setInterval(async () => {
      // Check if network glitch was simulated during transition
      if (isNetworkGlitchActive) {
        if (uploadTimerRef.current) clearInterval(uploadTimerRef.current);
        return;
      }

      const chunkIdx = currentChunkIndexRef.current;
      if (chunkIdx >= tChunks) {
        // Complete!
        if (uploadTimerRef.current) clearInterval(uploadTimerRef.current);
        handleUploadFinished();
        return;
      }

      // Calculate byte boundaries
      const startByte = chunkIdx * cSize;
      const endByte = Math.min(videoFile.size, startByte + cSize);
      const currentChunkSize = endByte - startByte;

      addLog(`👉 กำลังส่งข้อมูลชิ้นที่ [${chunkIdx + 1}/${tChunks}] | ไบต์ที่ ${startByte} ถึง ${endByte}...`);

      try {
        let response;
        try {
          response = await fetch('/api/upload/chunk', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              sessionId: sId,
              chunkIndex: chunkIdx,
              bytesSent: currentChunkSize
            })
          });
        } catch (fetchErr: any) {
          throw new Error(`สัญญาณขาดหายทางกายภาพ (Link Loss): ${fetchErr.message || 'Physical stream interrupted'}`);
        }

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.error || errorData.message || `เกิดปัญหาส่งชิ้นข้อมูล (รหัสตอบกลับ: HTTP ${response.status})`);
        }

        const chunkResult = await response.json();
        if (chunkResult.success) {
          bytesUploadedRef.current = chunkResult.uploadedBytes;
          setBytesUploaded(chunkResult.uploadedBytes);

          const progressPercent = Math.min(100, Math.round((chunkResult.uploadedBytes / videoFile.size) * 100));
          setUploadProgress(progressPercent);

          currentChunkIndexRef.current = chunkIdx + 1;
          setCurrentChunkIndex(chunkIdx + 1);

          addLog(`✅ บันทึกชิ้นส่วนสำเร็จ! สถานะปัจจุบัน: ${chunkResult.status} (${progressPercent}%)`);

          if (chunkResult.status === 'uploaded' || progressPercent >= 100) {
            if (uploadTimerRef.current) clearInterval(uploadTimerRef.current);
            handleUploadFinished();
          }
        }
      } catch (err: any) {
        addLog(`⚠️ สัญญาณขาดหายกลางคัน! ${err.message}`);
        // Simulate immediate connection drop
        triggerNetworkGlitch();
      }
    }, 1100); // 1.1s intervals per chunk to simulate real rate and give user time to click disconnect!
  };

  // Trigger simulated network error (Simulating cellular network drops)
  const triggerNetworkGlitch = () => {
    setIsNetworkGlitchActive(true);
    if (uploadTimerRef.current) clearInterval(uploadTimerRef.current);
    addLog(`🚨 [ERR_CONNECTION_RESET] การเชื่อมต่อเครือข่ายขัดข้องช่วงคีย์ไบต์ที่ ${bytesUploadedRef.current}!`);
    addLog(`❗ สายหลุดจากเสาสตรีมมิ่ง... สถานะหยุดค้างที่ชิ้นที่ [${currentChunkIndexRef.current}/${totalChunks}] (${uploadProgress}%)`);
    triggerNotification(
      '📡 สัญญาณเครือข่ายขัดข้อง (Simulated Glitch)',
      'เนื่องจากเน็ตเวิร์กแกว่งหรือเครือข่าย 5G หลุดขัดข้องชั่วคราว การอัปโหลดจึงถูกระงับเพื่อรอกู้สถานะ',
      'warning'
    );
  };

  // Pillar 2: Query Cloud Storage for exact byte offset (Resumable State) and resume uploading
  const queryAndResumeUpload = async () => {
    const sId = sessionIdRef.current;
    if (!sId || !fileRef.current) {
      triggerNotification('⚠️ ไม่พบข้อมูลเซสชันหลัก', 'กรุณาอัปโหลดไฟล์ใหม่อีกครั้งค่ะ', 'warning');
      return;
    }

    addLog(`🔍 เสาหลักที่ 2: เริ่มกู้ผิวตรวจคลาวด์ สอบถามพิกัดไบต์ชิ้นส่วนล่าสุด (Querying GCS Offset)...`);
    
    try {
      let response;
      try {
        response = await fetch(`/api/upload/status/${sId}`);
      } catch (xhrErr: any) {
        throw new Error(`ไม่พบสัญญาณอินเทอร์เน็ตสำหรับการเชื่อมต่อกู้เซสชัน: ${xhrErr.message || 'Offline'}`);
      }

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || errorData.message || `สัญญาณติดต่อคลาวด์ขัดข้อง (HTTP ${response.status})`);
      }

      const statusResult = await response.json();
      if (statusResult.success) {
        const serverUploadedBytes = statusResult.uploadedBytes;
        bytesUploadedRef.current = serverUploadedBytes;
        setBytesUploaded(serverUploadedBytes);

        // Recalculate which chunk index match this byte size
        const resumedChunkIdx = Math.floor(serverUploadedBytes / chunkSize);
        currentChunkIndexRef.current = resumedChunkIdx;
        setCurrentChunkIndex(resumedChunkIdx);

        setIsNetworkGlitchActive(false);

        addLog(`🤝 กู้สถานะเสร็จสมบูรณ์! คลาวด์พบบันทึกที่เสร็จแล้ว ${serverUploadedBytes} ไบต์`);
        addLog(`📦 ดำเนินการอัปโหลดต่อทันทีข้ามจุดเดิมย้อนกลับไป Chunks #${resumedChunkIdx + 1} โดยไม่ต้องเริ่มจากศูนย์!`);

        triggerNotification(
          '🔌 ซิงค์อินเทอร์เน็ตกลับเข้าที่สำเร็จ!',
          `ประหยัดแบนด์วิดท์อย่างมหาศาล ระบบเชื่อมต่อและเริ่มอัปโหลดต่อจาก ${((serverUploadedBytes / fileRef.current.size) * 100).toFixed(0)}% โดยอัตโนมัติ`,
          'success'
        );

        // Resume transmission loops
        startUploadingChunks(sId, fileRef.current, chunkSize, totalChunks);
      }
    } catch (err: any) {
      addLog(`❌ ล้มเหลวในการดึงสถานะ: ${err.message}`);
      triggerNotification('❌ ดึงข้อมูลล้มเหลว', 'กรุณาลองกดเชื่อมต่อใหม่อีกครั้ง', 'warning');
    }
  };

  // Called when video upload state reaches 100%
  const handleUploadFinished = () => {
    setIsUploading(false);
    setUploadProgress(100);
    addLog(`🎉 เสาหลักที่ 1 & 2 สำเร็จ: ไฟล์ส่งตรงสู่ GCS Bucket ปรับขยาย CDN ตราสัญลักษณ์เรียบร้อย!`);

    if (fileRef.current && mediaObjectUrl) {
      onMediaUrlChange(mediaObjectUrl, {
        name: fileRef.current.name,
        size: (fileRef.current.size / (1024 * 1024)).toFixed(1) + ' MB',
        type: fileRef.current.type,
        resumableSession: sessionIdRef.current
      });

      triggerNotification(
        '🔥 อัปโหลด 3 เสาหลักสำเร็จสมบูรณ์!',
        `ส่งไฟล์และแยกส่วน Chunks ขนาด ${(fileRef.current.size / (1024 * 1024)).toFixed(1)} MB เรียบร้อย ปราศจากเกตเวย์คอขวด`,
        'success'
      );

      // Trigger AI description analyzer
      runAiVideoAnalyzer(fileRef.current);

      // Trigger Pillar 3: Serverless Background Transcoding
      startBackgroundTranscoding();
    }
  };

  // Pillar 3: Trigger Serverless Background Transcoding and poll progress
  const startBackgroundTranscoding = async () => {
    const sId = sessionIdRef.current;
    if (!sId) return;

    try {
      setTranscodeStatus('processing');
      setTranscodeProgress(0);
      setTranscodeLog('📡 กำลังส่งคลื่นวิทยุ Event Trigger ไดเรคคลาวด์เพื่อสั่งป้อนงานให้ Serverless Transcoder Node...');

      let initiateRes;
      try {
        initiateRes = await fetch('/api/transcode/initiate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sessionId: sId })
        });
      } catch (txInitErr: any) {
        throw new Error(`ระบบการส่งสัญญาณจัดตั้งถอดรหัสผิดพลาด: ${txInitErr.message || 'Transcoder Offline'}`);
      }

      if (!initiateRes.ok) {
        const errorData = await initiateRes.json().catch(() => ({}));
        throw new Error(errorData.error || errorData.message || `เซิร์ฟเวอร์ปฏิเสธการถอดรหัสวิดีโอ (HTTP ${initiateRes.status})`);
      }

      // Start looping and pulling the transcoder status in background
      if (transcodeIntervalRef.current) clearInterval(transcodeIntervalRef.current);
      
      transcodeIntervalRef.current = setInterval(async () => {
        try {
          let statusRes;
          try {
            statusRes = await fetch(`/api/transcode/status/${sId}`);
          } catch (pollErr: any) {
            throw new Error(`สัญญาณขาดช่วงระหว่างประมวลผลทรานส์โค้ดคลาวด์: ${pollErr.message}`);
          }

          if (!statusRes.ok) {
            const errorData = await statusRes.json().catch(() => ({}));
            throw new Error(errorData.error || errorData.message || `ระบบแปลงรหัสคืนค่าผิดพลาดกลับมา (HTTP ${statusRes.status})`);
          }

          const data = await statusRes.json();
          if (data.success) {
            setTranscodeProgress(data.progress);
            setTranscodeLog(data.currentLog);
            setEncodedVariations(data.encodedVariations || []);

            if (data.status === 'completed') {
              if (transcodeIntervalRef.current) clearInterval(transcodeIntervalRef.current);
              setTranscodeStatus('completed');
              setMasterPlaylistUrl(data.masterPlaylistUrl);
              triggerNotification(
                '🎬 เสาหลักที่ 3: ถอดรหัสคลาวด์สตรีมวิดีโอเสร็จสมบูรณ์',
                'ถอดรหัสบิตเรตแบบ Adaptive Streaming (HLS Formats สำหรับ 1080p, 720p, 480p) เสร็จสิ้นบน CDN พร้อมสตรีมมิ่ง!',
                'ai'
              );
            }
          }
        } catch (pollErr: any) {
          console.error(pollErr);
          setTranscodeLog(`⚠️ ขัดข้องในการติดต่อ Transcoding Agent: ${pollErr.message}`);
        }
      }, 1500); // Poll every 1.5s
    } catch (err: any) {
      console.error(err);
      setTranscodeLog(`❌ ข้อผิดพลาดในขั้นตอนสั่งงาน Serverless Worker: ${err.message}`);
      setTranscodeStatus('failed');
    }
  };

  const processVideoFile = (selectedFile: File) => {
    // 1. File size safety bounds check
    const limitBytes = 1024 * 1024 * 1024; // 1GB
    if (selectedFile.size > limitBytes) {
      triggerNotification(
        '⚠️ ปริมาตรไฟล์ใหญ่เกินอัตราที่กำหนด (1GB)',
        `ขนาดคลิปวิดีโอ "${selectedFile.name}" ทั้งหมด ${(selectedFile.size / (1024 * 1024)).toFixed(1)} MB มีความจุเกินขีดจำกัดความเร็ว 1GB`,
        'warning'
      );
      return;
    }

    // 2. Comprehensive type security layer to filter non-video binaries early
    const fileNameLower = selectedFile.name.toLowerCase();
    const isVideoMime = selectedFile.type && selectedFile.type.startsWith('video/');
    const isKnownVideoExtension = fileNameLower.endsWith('.mp4') || 
                                 fileNameLower.endsWith('.mov') || 
                                 fileNameLower.endsWith('.avi') || 
                                 fileNameLower.endsWith('.mkv') || 
                                 fileNameLower.endsWith('.webm') || 
                                 fileNameLower.endsWith('.3gp') || 
                                 fileNameLower.endsWith('.m4v');

    if (!isVideoMime && !isKnownVideoExtension) {
      triggerNotification(
        '📂 ได้รับรูปแบบไฟล์ที่ไม่สนับสนุน',
        `ไฟล์ "${selectedFile.name}" ไม่ผ่านเกณฑ์วินิจฉัยวิดีโอประเภทสากล กรุณาใช้นามสกุลไฟล์ยอดนิยมเช่น MP4, MOV, WEBM หรือ MKV`,
        'warning'
      );
      return;
    }

    setFile(selectedFile);
    if (mediaObjectUrl) {
      URL.revokeObjectURL(mediaObjectUrl);
    }

    const objUrl = URL.createObjectURL(selectedFile);
    setMediaObjectUrl(objUrl);
    
    // Auto initiate our enterprise 3-pillar method
    initiateEnterpriseUpload(selectedFile);
  };

  const clearAll = () => {
    if (uploadTimerRef.current) clearInterval(uploadTimerRef.current);
    if (transcodeIntervalRef.current) clearInterval(transcodeIntervalRef.current);
    setFile(null);
    setUploadProgress(0);
    setBytesUploaded(0);
    setCurrentChunkIndex(0);
    setIsUploading(false);
    setIsNetworkGlitchActive(false);
    setUploadLogs([]);
    setSessionId(null);
    setSignedUrl(null);
    setTranscodeStatus('idle');
    setTranscodeProgress(0);
    setTranscodeLog('');
    setEncodedVariations([]);
    setMasterPlaylistUrl(null);
    setIsPlaying(false);
    if (mediaObjectUrl) {
      URL.revokeObjectURL(mediaObjectUrl);
    }
    setMediaObjectUrl(undefined);
  };

  return {
    file,
    setFile,
    uploadProgress,
    isUploading,
    uploadStatusMsg,
    mediaObjectUrl,
    isPlaying,
    setIsPlaying,
    aspectRatio,
    setAspectRatio,
    processVideoFile,
    togglePlay,
    handleLoadedMetadata,
    clearAll,
    // Enterprise Extensions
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
  };
}
