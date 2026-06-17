export interface SocialAccount {
  id: string;
  platform: 'facebook' | 'instagram' | 'youtube' | 'tiktok' | 'x';
  name: string;
  handle: string;
  avatar: string;
  followers: number;
  channelGroup: string;
  status: 'connected' | 'disconnected';
}

export interface PostDraft {
  id: string;
  title: string;
  content: string;
  mediaUrl?: string;
  coverUrl?: string;
  platforms: ('facebook' | 'instagram' | 'youtube' | 'tiktok' | 'x')[];
  scheduledAt: string; // ISO String
  status: 'draft' | 'scheduled' | 'published' | 'failed';
  category: 'promotion' | 'engagement' | 'knowledge' | 'lifestyle';
  accountId: string; // ID of the SocialAccount
  pushBoost: boolean; // "ดันโพสต์" status (auto-bump/promote)
  aiOptimization?: {
    suggestedHashtags: string[];
    bestTimeText: string;
    score: number; // 0 - 100
    captionFeedback: string;
    platformVariations?: {
      facebook?: string;
      instagram?: string;
      youtube?: string;
      tiktok?: string;
      x?: string;
    };
  };
}

export interface RealtimeAlert {
  id: string;
  type: 'success' | 'warning' | 'info' | 'ai';
  title: string;
  message: string;
  timestamp: string; // ISO String
  read: boolean;
}

export interface DashboardMetric {
  totalFollowers: number;
  followersGrowth: number; // percentage
  totalReach: number;
  reachGrowth: number;
  avgEngagement: number;
  engagementGrowth: number;
  postsCount: number;
}
