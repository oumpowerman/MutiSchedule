import { useState } from 'react';
import { TrendingUp, Info } from 'lucide-react';
import { MOCK_PERFORMANCE_TIMELINE } from '../../mockData';

export default function PerformanceChart() {
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);
  const [selectedTimelineMetric, setSelectedTimelineMetric] = useState<'all' | 'tiktok' | 'youtube' | 'facebook' | 'instagram'>('all');

  // Calculations for custom SVG line chart paths
  const chartHeight = 220;
  const chartWidth = 720;
  const maxVal = 90000; // Cap values scale cleanly up to 90k reach

  const formatNum = (num: number) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(0) + 'k';
    }
    return num.toLocaleString();
  };

  const getPointsPath = (platformKey: 'facebook' | 'instagram' | 'youtube' | 'tiktok' | 'x') => {
    return MOCK_PERFORMANCE_TIMELINE.map((item, index) => {
      const val = item[platformKey];
      const x = (index / (MOCK_PERFORMANCE_TIMELINE.length - 1)) * (chartWidth - 40) + 20;
      const y = chartHeight - (val / maxVal) * (chartHeight - 40) - 20;
      return { x, y, val, date: item.date };
    });
  };

  const platformsToRender: Array<'facebook' | 'instagram' | 'youtube' | 'tiktok' | 'x'> = 
    selectedTimelineMetric === 'all' 
      ? ['facebook', 'instagram', 'youtube', 'tiktok'] 
      : [selectedTimelineMetric as any];

  const colorsMap = {
    facebook: '#3b82f6',
    instagram: '#ec4899',
    youtube: '#ef4444',
    tiktok: '#10b981',
    x: '#cbd5e1'
  };

  return (
    <div className="lg:col-span-2 bg-white border border-slate-200 p-6 rounded-2xl flex flex-col justify-between shadow-sm text-slate-800" id="dashboard-performance-chart">
      <div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-800 flex items-center gap-1.5 font-sans">
              <TrendingUp className="w-4.5 h-4.5 text-indigo-600 shrink-0" />
              แนวโน้มการเข้าถึงแยกตามแพลตฟอร์ม (Interactive Cross-Platform Reach)
            </h3>
            <span className="text-[11px] text-slate-450 block mt-1 font-sans">
              แสดงจำนวนสถิติผู้เข้าถึงจริงหลังได้รับดันอัลกอริทึมรายวัน
            </span>
          </div>

          {/* Selector buttons to control chart views */}
          <div className="flex flex-wrap items-center gap-1 bg-slate-100 border border-slate-200 p-1 rounded-xl w-full md:w-auto justify-center">
            {(['all', 'tiktok', 'youtube', 'facebook', 'instagram'] as const).map(p => (
              <button
                key={p}
                onClick={() => setSelectedTimelineMetric(p)}
                className={`px-2 py-1 rounded-lg text-[9px] sm:text-[10px] font-medium transition-all cursor-pointer shrink-0 ${
                  selectedTimelineMetric === p
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
                id={`timeline-filter-btn-${p}`}
              >
                {p.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Premium custom SVG Graph Area with tooltips */}
        <div className="relative mt-2 bg-slate-50 p-2 rounded-xl border border-slate-100">
          <svg 
            viewBox={`0 0 ${chartWidth} ${chartHeight}`} 
            className="w-full h-auto overflow-visible select-none"
            id="analytics-glowing-chart"
          >
            {/* Horizontal reference grid lines */}
            {[0, 1, 2, 3, 4].map(line => {
              const yVal = ((chartHeight - 40) / 4) * line + 20;
              const labelVal = Math.round(maxVal - (line * (maxVal / 4)));
              return (
                <g key={line} className="opacity-40">
                  <line 
                    x1="20" 
                    y1={yVal} 
                    x2={chartWidth - 20} 
                    y2={yVal} 
                    stroke="#cbd5e1" 
                    strokeDasharray="4 4" 
                    strokeWidth="1"
                  />
                  <text 
                    x={chartWidth - 10} 
                    y={yVal + 3} 
                    fill="#475569" 
                    fontSize="9"
                    textAnchor="start"
                    className="font-mono"
                  >
                    {formatNum(labelVal)}
                  </text>
                </g>
              );
            })}

            {/* Draw line graphs with vibrant gradients */}
            {platformsToRender.map(platform => {
              const pts = getPointsPath(platform);
              const strokeColor = colorsMap[platform];
              const pathD = pts.reduce((acc, pt, idx) => {
                return idx === 0 ? `M ${pt.x} ${pt.y}` : `${acc} L ${pt.x} ${pt.y}`;
              }, '');

              return (
                <g key={platform}>
                  {/* Glow effect duplicate trail */}
                  <path
                    d={pathD}
                    fill="none"
                    stroke={strokeColor}
                    strokeWidth="5"
                    className="opacity-15 blur-sm"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Core sharp visual path */}
                  <path
                    d={pathD}
                    fill="none"
                    stroke={strokeColor}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Dots hover check nodes (Fully compatible with mouse and mobile tap interaction) */}
                  {pts.map((pt, idx) => (
                    <circle
                      key={idx}
                      cx={pt.x}
                      cy={pt.y}
                      r={hoveredPoint === idx ? '6' : '3.5'}
                      fill={strokeColor}
                      stroke="#ffffff"
                      strokeWidth="1.5"
                      className="cursor-pointer transition-all duration-150"
                      onMouseEnter={() => setHoveredPoint(idx)}
                      onMouseLeave={() => setHoveredPoint(null)}
                      onClick={(e) => {
                        e.stopPropagation();
                        setHoveredPoint(hoveredPoint === idx ? null : idx);
                      }}
                    />
                  ))}
                </g>
              );
            })}

            {/* X axis labels (Dates) */}
            {MOCK_PERFORMANCE_TIMELINE.map((item, index) => {
              const x = (index / (MOCK_PERFORMANCE_TIMELINE.length - 1)) * (chartWidth - 40) + 20;
              return (
                <text
                  key={index}
                  x={x}
                  y={chartHeight - 3}
                  fill="#64748b"
                  fontSize="9"
                  textAnchor="middle"
                  className="font-medium font-mono"
                >
                  {item.date}
                </text>
              );
            })}
          </svg>

          {/* Dynamic Interactive Tooltip overlay on point hover */}
          {hoveredPoint !== null && (
            <div 
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/95 border border-slate-200 p-3.5 rounded-xl shadow-xl backdrop-blur-md w-[280px] max-w-full flex flex-col gap-1.5 z-10 text-slate-800"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-indigo-655 font-mono font-bold uppercase tracking-wider block">
                  รายละเอียดสถิติ: {MOCK_PERFORMANCE_TIMELINE[hoveredPoint].date}
                </span>
                <button
                  type="button"
                  onClick={() => setHoveredPoint(null)}
                  className="text-slate-400 hover:text-slate-650 font-bold text-xs p-1 h-5 w-5 flex items-center justify-center rounded-full hover:bg-slate-100 transition-all cursor-pointer"
                >
                  ✕
                </button>
              </div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 font-mono text-[11px] text-slate-655">
                <span className="text-blue-500 font-medium font-sans flex items-center gap-1">Facebook:</span>
                <span>{MOCK_PERFORMANCE_TIMELINE[hoveredPoint].facebook.toLocaleString()} วิว</span>
                <span className="text-pink-500 font-medium font-sans flex items-center gap-1">Instagram:</span>
                <span>{MOCK_PERFORMANCE_TIMELINE[hoveredPoint].instagram.toLocaleString()} วิว</span>
                <span className="text-red-500 font-medium font-sans flex items-center gap-1">YouTube:</span>
                <span>{MOCK_PERFORMANCE_TIMELINE[hoveredPoint].youtube.toLocaleString()} วิว</span>
                <span className="text-emerald-600 font-medium font-sans flex items-center gap-1">TikTok:</span>
                <span className="font-bold text-emerald-600">{MOCK_PERFORMANCE_TIMELINE[hoveredPoint].tiktok.toLocaleString()} วิว</span>
              </div>
              <span className="text-[9px] text-slate-400 italic mt-1 font-sans">
                *ดันโพสต์สมบูรแบบขยายตัวขึ้นเฉลี่ย 48% ทั่วกระแสโซเชียวมีเดีย
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <span className="text-[10px] text-slate-440 flex items-start gap-1 font-sans leading-relaxed">
          <Info className="w-3.5 h-3.5 text-slate-450 shrink-0 mt-0.5" />
          <span>ชดเชยการมองเห็น AI: ข้อมูลจำลองพรีเมียมได้รับการกรองและตรวจสอบผ่านอัลกอริทึมระดับชาติ</span>
        </span>
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 shrink-0">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded bg-blue-500 shrink-0" />
            <span className="text-[10px] text-slate-450">Facebook</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded bg-pink-500 shrink-0" />
            <span className="text-[10px] text-slate-450">Instagram</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded bg-red-400 shrink-0" />
            <span className="text-[10px] text-slate-450">YouTube</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded bg-emerald-400 shrink-0" />
            <span className="text-[10px] text-slate-450">TikTok</span>
          </div>
        </div>
      </div>
    </div>
  );
}
