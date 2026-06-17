import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Initialize GoogleGenAI client (safe backend proxy)
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
} else {
  console.warn("WARNING: GEMINI_API_KEY is not defined in the environment. AI capabilities will be simulated.");
}

// In-memory sessions store for Resumable Upload simulation
const uploadSessions: Record<string, any> = {};

// REST API Endpoints First
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", aiEnabled: !!ai });
});

// Pillars 1 & 2: Initiate GCS Resumable Upload & Signed URL Acquisition
app.post("/api/upload/initiate", (req, res) => {
  try {
    const { fileName, fileSize, contentType } = req.body;
    if (!fileName || !fileSize) {
      return res.status(400).json({ error: "fileName and fileSize are required" });
    }

    const sessionId = "gcs_session_" + Math.random().toString(36).substring(2, 10);
    // Create simulated GCS Signed Resumable URL
    const mockSignedUrl = `https://storage.googleapis.com/khotjeng-premium-streams/raw_uploads/${sessionId}/${encodeURIComponent(fileName)}?upload_id=resumable_gcs_id_${sessionId}`;

    uploadSessions[sessionId] = {
      fileName,
      fileSize,
      contentType: contentType || "video/mp4",
      uploadedBytes: 0,
      totalChunks: Math.ceil(fileSize / (8 * 1024 * 1024)), // 8MB chunk standard
      status: "initiated",
      transcodeStatus: "pending",
      transcodeProgress: 0,
      createdAt: new Date().toISOString()
    };

    res.json({
      success: true,
      sessionId,
      signedUrl: mockSignedUrl,
      chunkSize: 8 * 1024 * 1024,
      totalChunks: uploadSessions[sessionId].totalChunks,
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Pillar 2: GCS Resumable Upload Chunk update
app.post("/api/upload/chunk", (req, res) => {
  try {
    const { sessionId, chunkIndex, bytesSent } = req.body;
    const session = uploadSessions[sessionId];
    if (!session) {
      return res.status(404).json({ error: "Upload session not found" });
    }

    session.uploadedBytes = Math.min(session.fileSize, session.uploadedBytes + bytesSent);
    
    if (session.uploadedBytes >= session.fileSize) {
      session.status = "uploaded";
    } else {
      session.status = "uploading";
    }

    res.json({
      success: true,
      uploadedBytes: session.uploadedBytes,
      status: session.status,
      percentage: ((session.uploadedBytes / session.fileSize) * 100).toFixed(1)
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Pillar 2: Query uploaded bytes offset (For network drop recoveries)
app.get("/api/upload/status/:sessionId", (req, res) => {
  try {
    const { sessionId } = req.params;
    const session = uploadSessions[sessionId];
    if (!session) {
      return res.status(404).json({ error: "Upload session not found" });
    }
    res.json({
      success: true,
      uploadedBytes: session.uploadedBytes,
      fileSize: session.fileSize,
      status: session.status
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Pillar 3: Trigger Serverless Background Transcoding
app.post("/api/transcode/initiate", (req, res) => {
  try {
    const { sessionId } = req.body;
    const session = uploadSessions[sessionId];
    if (!session) {
      return res.status(404).json({ error: "Upload session not found" });
    }

    session.transcodeStatus = "processing";
    session.transcodeProgress = 0;

    res.json({
      success: true,
      status: "processing"
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Pillar 3: Query Transcoder progress (simulating background pub/sub logs)
app.get("/api/transcode/status/:sessionId", (req, res) => {
  try {
    const { sessionId } = req.params;
    const session = uploadSessions[sessionId];
    if (!session) {
      return res.status(404).json({ error: "Upload session not found" });
    }

    if (session.transcodeStatus === "processing") {
      // Advance progress slowly on each status poll
      const increment = Math.floor(Math.random() * 15) + 15; // 15-30%
      session.transcodeProgress = Math.min(100, session.transcodeProgress + increment);
      
      const logs = [
        "🎰 Cloud Storage Event Trigger: new file landing detected...",
        "⚡ Provisioning auto-scaling Serverless Transcoder Docker Node...",
        "🛠️ Injecting custom FFmpeg filter rules: aspect validation & frame optimization...",
        "📹 Encoding 1080p adaptive bitrate stream (H.264 High Profile 60fps)...",
        "📱 Encoding 720p medium bitrate stream (Instagram/TikTok friendly)...",
        "📟 Encoding 480p compact stream (For low-bandwidth connections)...",
        "⛓️ Assembling HLS Master Index Playlist (.m3u8 Master Manifest)...",
        "🚀 Broadcasting playlist fragments to dynamic CDN Cloud Edge locations...",
        "🎉 Transcode complete! Adaptive HLS Streaming output generated successfully."
      ];

      // Pick log message according to current progress
      const logIdx = Math.min(logs.length - 1, Math.floor((session.transcodeProgress / 100) * logs.length));
      session.transcodeCurrentLog = logs[logIdx];

      if (session.transcodeProgress >= 100) {
        session.transcodeStatus = "completed";
      }
    }

    res.json({
      success: true,
      progress: session.transcodeProgress,
      status: session.transcodeStatus,
      currentLog: session.transcodeCurrentLog || "🎉 Transcode complete! Adaptive HLS Streaming output generated successfully.",
      masterPlaylistUrl: `https://cdn.khotjeng.com/streams/${sessionId}/master.m3u8`,
      encodedVariations: [
        { resolution: "1085p (FHD)", codec: "H.264 / AAC", rate: "4.5 Mbps" },
        { resolution: "720p (HD)", codec: "H.264 / AAC", rate: "2.1 Mbps" },
        { resolution: "480p (SD)", codec: "H.264 / AAC", rate: "750 Kbps" }
      ]
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Post Analysis API using Gemini (Translates content/caption, drafts multiple variations, analyzes hashtags, scores post)
app.post("/api/analyze-post", async (req, res) => {
  try {
    const { title, content, category, platforms } = req.body;

    if (!content) {
      return res.status(400).json({ error: "Content is required" });
    }

    if (!ai) {
      // Graceful Simulation if No Key
      return res.json({
        suggestedHashtags: ["#โปรโมทแบรนด์", "#การตลาดสร้างสรรค์", "#คอนเทนต์ครีเอเตอร์"],
        bestTimeText: "เวลาจำลองที่ดีที่สุดหลังจากวิเคราะห์: 18:00 น. วันนี้ (ช่วงเย็นมีส่วนร่วมสูงสุด 85%)",
        score: 78,
        captionFeedback: "ข้อความกระชับดีแล้ว แต่แนะนำให้เพิ่มสัญลักษณ์อีโมจิและการเชิญชวนแสดงความคิดเห็น (Call to Action) ในส่วนท้ายเพื่อกระตุ้น Engagement ในแพลตฟอร์มต่าง ๆ",
        platformVariations: {
          facebook: `✨ ${content}\n\n💬 ร่วมแสดงความคิดเห็นด้านล่างกันได้เลยนะคะ! #คอนเทนต์ #ครีเอเตอร์`,
          instagram: `📸 ${content}\n.\n.\n#HashtagOfTheDay #SocialHub`,
          youtube: `🎥 ${title || "คลิปใหม่"}\n\n${content}\n\nอย่าลืมกด Subscribe กันด้วยนะ!`,
          tiktok: `🔥 ${content} #trend #fyp`,
          x: `${content.substring(0, 200)}... #viral`
        }
      });
    }

    const platformLabels = (platforms || ["facebook"]).join(", ");

    const systemInstruction = `You are an expert Social Media Specialist specializing in Thai social media content optimization, engagement maxing (boosting/ดันโพสต์), and multi-platform distribution.
Develop clear Thai platform-specific variants of the user's caption for: ${platformLabels}.
Also render an engagement score out of 100, suggest hashtags, find the best posting time, and provide actionable textual feedback.`;

    const prompt = `Title: ${title || "No Title"}
Category: ${category || "General"}
Target Platforms: ${platformLabels}
Content (Caption):
"""
${content}
"""`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            suggestedHashtags: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of 3 to 6 matching high-performing Thai/English hashtags related to the content."
            },
            bestTimeText: {
              type: Type.STRING,
              description: "A specific Thai recommendation text of the best time to post, considering platform traffic patterns."
            },
            score: {
              type: Type.INTEGER,
              description: "An optimization engagement rate score from 10 to 100."
            },
            captionFeedback: {
              type: Type.STRING,
              description: "Detailed feedback in Thai highlighting strengths and improvement points for boosting engagement."
            },
            platformVariations: {
              type: Type.OBJECT,
              properties: {
                facebook: { type: Type.STRING },
                instagram: { type: Type.STRING },
                youtube: { type: Type.STRING },
                tiktok: { type: Type.STRING },
                x: { type: Type.STRING }
              },
              description: "Optimized writing variations tailored specifically for the styles of Facebook, Instagram, YouTube, TikTok, and X."
            }
          },
          required: ["suggestedHashtags", "bestTimeText", "score", "captionFeedback", "platformVariations"]
        }
      }
    });

    const resultText = response.text || "{}";
    const data = JSON.parse(resultText);
    res.json(data);

  } catch (error: any) {
    console.error("Gemini analysis error:", error);
    res.status(500).json({ error: error.message || "Failed to analyze post content" });
  }
});

// IA Caption Generator API
app.post("/api/generate-caption", async (req, res) => {
  try {
    const { brief, tone, category } = req.body;

    if (!brief) {
      return res.status(400).json({ error: "Prompt/brief is required" });
    }

    if (!ai) {
      // Mock generated capture
      return res.json({
        caption: `✨ ผลิตภัณฑ์ใหม่ต้อนรับความสุข! 💖\n\nพร้อมเติมเต็มวันของคุณให้มีพลังและสร้างความประทับใจไปกับเราแล้ววันนี้ สนใจรายละเอียดเพิ่มเติมทักแชทได้เลยค่ะ!\n\n🏷️ #พรีเมียม #โปรโมชั่น #คุ้มค่า`
      });
    }

    const systemInstruction = `You are a premium Thai copywriter. Write a highly persuasive, premium social media caption in Thai based on the user's brief, tone (e.g., professional, friendly, casual, luxury, energetic), and campaign category. Format with nice spacing and appropriate emojis.`;
    const prompt = `Brief: ${brief}\nTone: ${tone || "friendly"}\nCategory: ${category || "General"}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.8
      }
    });

    const caption = response.text || "";
    res.json({ caption: caption.trim() });

  } catch (error: any) {
    console.error("Gemini generation error:", error);
    res.status(500).json({ error: error.message || "Failed to generate caption" });
  }
});

// Configure Vite middleware or serve static content
const isProd = process.env.NODE_ENV === "production";

async function setupVite() {
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development middleware mounted successfully.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Production static files serving routing initialized.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express Server running on http://localhost:${PORT}`);
  });
}

setupVite().catch((err) => {
  console.error("Vite initialization failed:", err);
});
