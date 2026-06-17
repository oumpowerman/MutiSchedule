import { Users, Eye, MessageSquare, Calendar } from 'lucide-react';
import { DashboardMetric } from '../../types';
import MetricCard from './MetricCard';

interface MetricsGridProps {
  metric: DashboardMetric;
  totalFollowersInGroup: number;
}

export default function MetricsGrid({ metric, totalFollowersInGroup }: MetricsGridProps) {
  // Format numbers to pleasant Thai abbreviations or standard commas (preserving original calculations precisely)
  const formatNum = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(2) + ' ล้านคน';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'k';
    }
    return num.toLocaleString();
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8" id="dashboard-metrics-grid">
      {/* Followers Card */}
      <MetricCard 
        id="metric-card-followers"
        title="กลุ่มผู้ติดตามสะสม (Followers)"
        value={formatNum(totalFollowersInGroup || metric.totalFollowers)}
        growth={`+${metric.followersGrowth}%`}
        subtext="คำนวณจากทุกบัญชีที่ใช้งาน ณ ขณะนี้"
        icon={Users}
        iconColorClass="text-indigo-600"
      />

      {/* Total Reach Card */}
      <MetricCard 
        id="metric-card-reach"
        title="การเข้าถึงรวม (Weekly Reach)"
        value={formatNum(metric.totalReach)}
        growth={`+${metric.reachGrowth}%`}
        subtext="ขยายตัวขึ้นอย่างรวดเร็วหลังเปิดตั้งเวลาความสุขพีก"
        icon={Eye}
        iconColorClass="text-blue-500"
      />

      {/* Engagement Rate Card */}
      <MetricCard 
        id="metric-card-engagement"
        title="อัตราการมีส่วนร่วมเฉลี่ย"
        value={`${metric.avgEngagement}%`}
        growth={`+${metric.engagementGrowth}%`}
        subtext="ยอดดันโพสต์ (Auto-Bump) ช่วยเพิ่มขึ้นเฉลี่ย 1.8x"
        icon={MessageSquare}
        iconColorClass="text-indigo-500"
      />

      {/* Active Posts Card */}
      <MetricCard 
        id="metric-card-posts"
        title="โพสต์ทั้งหมดในเดือนนี้"
        value={`${metric.postsCount} โพสต์`}
        growth="เสร็จสิ้น 91%"
        subtext="เฉลี่ย 5 โพสต์ต่อแพลตฟอร์มต่อสัปดาห์"
        icon={Calendar}
        isThemeColored={true}
      />
    </div>
  );
}
