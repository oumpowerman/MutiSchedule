import { SocialAccount, DashboardMetric } from '../types';
import WelcomeHeader from './dashboard/WelcomeHeader';
import MetricsGrid from './dashboard/MetricsGrid';
import PerformanceChart from './dashboard/PerformanceChart';
import CategoryDistribution from './dashboard/CategoryDistribution';
import ChannelNetworkStatus from './dashboard/ChannelNetworkStatus';

interface DashboardViewProps {
  accounts: SocialAccount[];
  activeGroup: string;
  metric: DashboardMetric;
  setTab?: (tab: string) => void;
}

export default function DashboardView({ accounts, activeGroup, metric, setTab }: DashboardViewProps) {
  // Filter accounts within currently chosen profiling channel group
  const activeGroupAccounts = accounts.filter(acc => acc.channelGroup === activeGroup);

  // Group stats calculations
  const totalFollowersInGroup = activeGroupAccounts.reduce((sum, acc) => sum + acc.followers, 0);

  return (
    <div className="flex-1 overflow-y-auto bg-slate-50 border-none p-4 sm:p-6 md:p-8 font-sans scrollbar-thin text-slate-850">
      {/* Top Welcome Title with active indicator */}
      <WelcomeHeader activeGroup={activeGroup} setTab={setTab} />

      {/* Numerical Metrics Cards Grid Row */}
      <MetricsGrid metric={metric} totalFollowersInGroup={totalFollowersInGroup} />

      {/* Main Core Analytics Charts Screen Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Dynamic Analytics Curve panel (Custom glowing Chart) */}
        <PerformanceChart />

        {/* Content type category distribution donut analytics panel */}
        <CategoryDistribution metric={metric} />
      </div>

      {/* Multi-Channel Connection lists panel */}
      <ChannelNetworkStatus activeGroupAccounts={activeGroupAccounts} />
    </div>
  );
}
