import { SocialAccount, PostDraft, RealtimeAlert, DashboardMetric } from './types';

export const INITIAL_ACCOUNTS: SocialAccount[] = [
  {
    id: 'acc-fb-1',
    platform: 'facebook',
    name: 'Khotjeng Creator Space',
    handle: '@khotjeng.creator',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    followers: 124500,
    channelGroup: 'กลุ่มหลัก (Main Brand)',
    status: 'connected'
  },
  {
    id: 'acc-ig-1',
    platform: 'instagram',
    name: 'Khotjeng Studio Tech',
    handle: '@khotjeng.studio',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    followers: 89300,
    channelGroup: 'กลุ่มหลัก (Main Brand)',
    status: 'connected'
  },
  {
    id: 'acc-yt-1',
    platform: 'youtube',
    name: 'Khotjeng Tech Channel',
    handle: 'Khotjeng Studio',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    followers: 320000,
    channelGroup: 'กลุ่มหลัก (Main Brand)',
    status: 'connected'
  },
  {
    id: 'acc-tt-1',
    platform: 'tiktok',
    name: 'Khotjeng รีวิวโปร',
    handle: '@khotjeng.tiktok',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
    followers: 472000,
    channelGroup: 'ช่องรีวิวบันเทิง (Review Ent)',
    status: 'connected'
  },
  {
    id: 'acc-x-1',
    platform: 'x',
    name: 'Khotjeng Update',
    handle: '@khotjeng_x',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    followers: 15400,
    channelGroup: 'ช่องรีวิวบันเทิง (Review Ent)',
    status: 'connected'
  },
  // Secondary Group accounts for Switch Account capability
  {
    id: 'acc-fb-2',
    platform: 'facebook',
    name: 'TechLab Thailand',
    handle: '@techlab.th',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    followers: 45200,
    channelGroup: 'บริการลูกค้า TechLab (Client Space)',
    status: 'connected'
  },
  {
    id: 'acc-ig-2',
    platform: 'instagram',
    name: 'TechLab Official',
    handle: '@techlab_official',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80',
    followers: 28100,
    channelGroup: 'บริการลูกค้า TechLab (Client Space)',
    status: 'connected'
  }
];

export const INITIAL_POSTS: PostDraft[] = [
  {
    id: 'post-1',
    title: 'เผยเทคโนโลยีการตั้งเวลา AI อัจฉริยะ',
    content: 'เบื้องหลังการตั้งเวลาลงคอนเทนต์อัตโนมัติที่ช่วยดันยอดแชร์พุ่งถึง 10 เท่า! วันนี้โปรแกรมระบบใหม่มาตอบโจทย์คนอยากดันทุกโซเชียลมีเดียในคลิกเดียวแล้วครับ ตัวช่วยนี้วิเคราะห์หาชั่วโมงทองคำแบบเจาะลึกสุดๆ สะดวกกว่าเดิมเยอะ!',
    platforms: ['facebook', 'instagram', 'x'],
    scheduledAt: '2026-06-09T18:00:20.000Z',
    status: 'scheduled',
    category: 'promotion',
    accountId: 'acc-fb-1',
    pushBoost: true,
    aiOptimization: {
      suggestedHashtags: ['#ระบบตั้งเวลา', '#AIการตลาด', '#ครีเอเตอร์ไทย', '#ดันโพสต์อัตโนมัติ'],
      bestTimeText: 'อังคาร เวลา 18:00 น. (ช่วงหลังเลิกงาน ทราฟฟิกสูงสุดสัปดาห์)',
      score: 94,
      captionFeedback: 'หัวข้อดึงดูดกระแสการแชร์ดีมาก มี Call to action และแฮชแท็กที่ตรงกับกลุ่มครีเอเตอร์เรียบร้อย รวมถึงโครงสร้างช่วยประหยัดเวลาอ่านได้ดี',
      platformVariations: {
        facebook: 'เบื้องหลังการตั้งเวลาลงคอนเทนต์อัตโนมัติที่ช่วยดันยอดแชร์พุ่งถึง 10 เท่า! ตัวช่วยระบบอัจฉริยะมาตอบโจทย์คนอยากโตเร็วแล้วครับ ✨ 💻 ชมข้อมูลเชิงลึกในรูปภาพคอมเมนต์แรกเลยน้า 👇 #ระบบตั้งเวลา #AIการตลาด',
        instagram: 'เบื้องหลังการตั้งเวลาลงคอนเทนต์ที่ช่วยดันยอดแชร์พุ่ง 10 เท่า! 📈 ตัวช่วยเสริมพลังคัดเลือกชั่วโมงทองคำให้โดยเฉพาะ 👑\n.\n.\n#AI #socialmediaanalytics #creators',
        x: 'เบื้องหลังตั้งชั่วโมงโพสต์ดันยอดแชร์พุ่ง 10x! 🚀 ตอบโจทย์คนอยากโตทุกช่องทาง ถอดสูตรสำเร็จส่งถึงหน้าจอคุณแล้ว #AIการตลาด'
      }
    }
  },
  {
    id: 'post-2',
    title: '5 เคล็ดลับอัญเชิญยอดไลก์ผ่านสถิติ TikTok',
    content: 'สรุป 5 เทคนิคเข้าใจง่ายสุดพรีเมียมจากคลังข้อมูล Analytics ที่คนทำคลิปสั้นต้องรู้ รู้จักเวลาตื่นของผู้ชม วิเคราะห์ช่วงความสนใจ 3 วินาทีแรก และดันอัตโนมัติตามคลื่นความฮิต ส่งต่อความสำเร็จแบบเรียลไทม์!',
    platforms: ['tiktok', 'instagram'],
    scheduledAt: '2026-06-10T20:30:00.000Z',
    status: 'draft',
    category: 'knowledge',
    accountId: 'acc-tt-1',
    pushBoost: false
  },
  {
    id: 'post-3',
    title: 'สตรีมสดเทคนิคเจาะกลุ่มผู้ใช้งานไทยแบบเจาะลึก',
    content: 'Live สดเทคนิคไขคำตอบเรื่องเจาะกลุ่มตลาดสื่อไทย เจอกันเสาร์นี้ บรรยากาศพรีเมียมพร้อมเนื้อหาเจาะลึก 📊✨',
    platforms: ['youtube', 'facebook'],
    scheduledAt: '2026-06-08T15:00:00.000Z',
    status: 'published',
    category: 'engagement',
    accountId: 'acc-yt-1',
    pushBoost: true,
    aiOptimization: {
      suggestedHashtags: ['#ไลฟ์สดสถิติ', '#เจาะตลาดไทย', '#วิจัยผู้ชม', '#ครีเอเตอร์เมนทอร์'],
      bestTimeText: 'เสาร์ เวลา 15:00 น. (อัตราการเข้าชมจากผู้เรียนรู้เรื่องเทคโนโลยีสูงสุด)',
      score: 88,
      captionFeedback: 'ข้อความมีความเป็นตัวตนสูง แต่เพิ่มกระตุ้นปุ่มเตือนการสตรีมเพื่อให้แฟนคลับตั้งเวลาแจ้งเตือนง่ายขึ้น',
      platformVariations: {
        facebook: 'Live สดด่วน! สัมมนาหัวข้อใหม่ เจาะตลาดสิทธิพิเศษผู้ใช้ไทย เสาร์นี้บ่ายสามโมงตรง ดันทุกเทคโนโลยีที่ต้องตระหนัก พิมพ์สนใจใต้คอมเมนต์ไว้ได้เลยครับ 🎉',
        youtube: 'สัมมนาวิเคราะห์หัวข้อ: เจาะลึกตลาดเครื่องมือสื่อไทย 📊 เจอกันบ่ายสามโมงนี้นะครับ อย่าลืมกระดิ่งแจ้งเตือน!'
      }
    }
  }
];

export const INITIAL_ALERTS: RealtimeAlert[] = [
  {
    id: 'alert-1',
    type: 'success',
    title: 'ดันโพสต์สำเร็จ (Push Successful)',
    message: 'โพสต์ "สตรีมสดเทคนิคเจาะกลุ่มผู้ใช้งานไทย..." ได้รับการกระตุ้นและดันอัลกอริทึมใน Facebook และ YouTube เรียบร้อยแล้ว ยอด Engagement พุ่งขึ้น 24%',
    timestamp: '2026-06-08T19:30:00Z',
    read: false
  },
  {
    id: 'alert-2',
    type: 'ai',
    title: '💡 คําแนะนำการตั้งเวลาจาก AI',
    message: 'เวลาทองคำใหม่ถูกประเมินสําหรับบัญชี "Khotjeng Studio Tech" ในวันพรุ่งนี้คือช่วงเวลา 19:15 น. แนะนำตั้งค่าลงโพสต์เพื่อชนกับช่วงพีกของกระแสไอที',
    timestamp: '2026-06-08T18:45:00Z',
    read: false
  },
  {
    id: 'alert-3',
    type: 'warning',
    title: '⚠️ โพสต์รออนุมัติสื่อนำเข้า',
    message: 'โพสต์ "5 เคล็ดลับอัญเชิญยอดไลก์..." ยังไม่เสร็จสมบูรณ์ เพื่อประสิทธิภาพสูงสุดกรุณาวิเคราะห์ข้อความด้วยระบบ AI ก่อนตั้งเวลาลงแพลตฟอร์ม Tiktok',
    timestamp: '2026-06-08T17:10:00Z',
    read: true
  }
];

export const MOCK_DASHBOARD_METRIC: DashboardMetric = {
  totalFollowers: 1021200,
  followersGrowth: 14.8,
  totalReach: 3450900,
  reachGrowth: 28.3,
  avgEngagement: 8.4,
  engagementGrowth: 4.2,
  postsCount: 154
};

// Advanced Performance Timeline Data
export const MOCK_PERFORMANCE_TIMELINE = [
  { date: '01 มิ.ย.', facebook: 4200, instagram: 3100, youtube: 12000, tiktok: 25000, x: 1200 },
  { date: '02 มิ.ย.', facebook: 5100, instagram: 3500, youtube: 14500, tiktok: 28000, x: 1300 },
  { date: '03 มิ.ย.', facebook: 4800, instagram: 4200, youtube: 13800, tiktok: 34000, x: 1100 },
  { date: '04 มิ.ย.', facebook: 6200, instagram: 4900, youtube: 16100, tiktok: 39000, x: 1700 },
  { date: '05 มิ.ย.', facebook: 7500, instagram: 6100, youtube: 18400, tiktok: 49500, x: 2100 },
  { date: '06 มิ.ย.', facebook: 8200, instagram: 6800, youtube: 20200, tiktok: 63000, x: 2400 },
  { date: '07 มิ.ย.', facebook: 9400, instagram: 7900, youtube: 22000, tiktok: 78000, x: 2800 }
];

// Content Category engagement stats
export const CATEGORY_STATS = [
  { name: 'โปรโมชั่น (Promotion)', value: 45, color: '#f59e0b' },
  { name: 'สร้างความสัมพันธ์ (Engagement)', value: 30, color: '#ec4899' },
  { name: 'ให้ความรู้ (Knowledge)', value: 15, color: '#3b82f6' },
  { name: 'ไลฟ์สไตล์ (Lifestyle)', value: 10, color: '#10b981' }
];
