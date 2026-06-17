import { Sparkles } from 'lucide-react';
import { DashboardMetric } from '../../types';
import { CATEGORY_STATS } from '../../mockData';

interface CategoryDistributionProps {
  metric: DashboardMetric;
}

export default function CategoryDistribution({ metric }: CategoryDistributionProps) {
  return (
    <div className="bg-white border border-slate-200 p-6 rounded-2xl flex flex-col justify-between shadow-sm text-slate-800" id="dashboard-category-distribution">
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 font-sans">
            <Sparkles className="w-4 h-4 text-indigo-600 animate-pulse" />
            สัดส่วนการลงเนื้อหา (Category Distribution)
          </h3>
        </div>
        <p className="text-[11px] text-slate-500 mb-6 font-sans">
          เทียบตามประเภทของแคมเปญ เพื่อความเหมาะสมของการดูแลความสัมพันธ์แฟนคลับ
        </p>

        {/* Custom Pie-donut visual bar representation */}
        <div className="space-y-4 font-sans">
          {CATEGORY_STATS.map((category) => (
            <div key={category.name} className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-slate-700 font-medium flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: category.color }} />
                  {category.name}
                </span>
                <span className="text-slate-550 font-mono font-semibold">
                  {category.value}% ({Math.round((metric.postsCount * category.value) / 100)} โพสต์)
                </span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200">
                <div 
                  className="h-full rounded-full transition-all duration-1000" 
                  style={{ 
                    backgroundColor: category.color,
                    width: `${category.value}%` 
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-150 mt-6 text-[10px] text-slate-500 leading-relaxed font-sans">
        📢 <strong className="text-indigo-600 font-semibold">คำแนะนำ AI:</strong> โพสต์หมวดหมู่ <strong className="text-slate-800">สร้างความสัมพันธ์ (Engagement)</strong> บนช่องทาง Tiktok มีอัตราเพิ่มยอดวิวเฉลี่ยสูงกว่ากลุ่มโปรโมชั่นเกือบ 2.5 เท่า แนะนำปรับความสัดส่วนเพิ่มเป็น 35%
      </div>
    </div>
  );
}
