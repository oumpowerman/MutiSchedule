import { useState } from 'react';
import { PostDraft } from '../types';
import { 
  Calendar as CalendarIcon, 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  Facebook, 
  Instagram, 
  Youtube, 
  Twitter, 
  Smartphone, 
  Sparkles,
  Search,
  Plus
} from 'lucide-react';

interface CalendarViewProps {
  posts: PostDraft[];
  setTab: (tab: string) => void;
}

export default function CalendarView({ posts, setTab }: CalendarViewProps) {
  // Calendar month state focused on June 2026 (matching 2026 current time context)
  const [currentYear] = useState(2026);
  const [currentMonth] = useState(5); // June is 5 (0-indexed)
  const [selectedPost, setSelectedPost] = useState<PostDraft | null>(null);

  const monthNamesThai = [
    'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
    'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
  ];

  const daysOfWeekThai = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'];

  // June 2026 starts on Monday (1)
  // Total days in June is 30
  const totalDays = 30;
  const startDayOffset = 1; // 1 = Monday (matching standard calendar offset)

  // Generate date fields for grid loop
  const calendarDays = [];
  for (let i = 0; i < startDayOffset; i++) {
    calendarDays.push(null); // blank paddings
  }
  for (let day = 1; day <= totalDays; day++) {
    calendarDays.push(day);
  }

  // Get posts falling on a specific day of June 2026
  const getPostsOnDay = (day: number) => {
    return posts.filter(post => {
      const date = new Date(post.scheduledAt);
      return (
        date.getFullYear() === currentYear &&
        date.getMonth() === currentMonth &&
        date.getDate() === day
      );
    });
  };

  // UI mapping for platforms icons in small circles
  const getPlatformSmallIcon = (plat: string) => {
    switch (plat) {
      case 'facebook': return <Facebook className="w-2.5 h-2.5 text-blue-400" />;
      case 'instagram': return <Instagram className="w-2.5 h-2.5 text-pink-400" />;
      case 'youtube': return <Youtube className="w-2.5 h-2.5 text-red-400" />;
      case 'tiktok': return <Smartphone className="w-2.5 h-2.5 text-emerald-400" />;
      case 'x': return <Twitter className="w-2.5 h-2.5 text-slate-300" />;
      default: return null;
    }
  };

  return (
    <div className="flex-1 overflow-y-auto bg-slate-50 p-8 text-slate-800 font-sans">
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-indigo-600 uppercase tracking-widest block mb-1">
            CONTENT SCHEDULER
          </span>
          <h1 className="text-2xl font-bold text-slate-900 mb-2 font-sans">ปฏิทินวางแผนการตั้งเวลา</h1>
          <p className="text-sm text-slate-550">
            สเก็ตดิวและตรวจแนวทางคลังเนื้อหาวายร้ายพรีเมียมทั้งหมดของคุณแบบรายเดือน
          </p>
        </div>

        <button
          onClick={() => setTab('composer')}
          className="bg-indigo-600 hover:bg-indigo-700 font-semibold text-xs py-2.5 px-4 rounded-xl text-white flex items-center gap-1.5 transition-all self-start md:self-auto cursor-pointer shadow-lg shadow-indigo-650/10"
          id="calendar-add-post-btn"
        >
          <Plus className="w-4.5 h-4.5" />
          เขียนโพสต์เพิ่มตั้งเวลา 📝
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* Left calendars grid mapping */}
        <div className="xl:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <CalendarIcon className="w-5 h-5 text-indigo-600" />
              <span className="text-base font-bold text-slate-900 font-sans">
                {monthNamesThai[currentMonth]} {currentYear}
              </span>
            </div>
            {/* Nav button indicators */}
            <div className="flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-xl p-0.5">
              <button className="p-1 px-2.5 hover:bg-slate-100 rounded-lg text-slate-500 hover:text-slate-800 transition-colors cursor-pointer">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 px-2 font-mono">
                TODAY (08 มิ.ย.)
              </span>
              <button className="p-1 px-2.5 hover:bg-slate-100 rounded-lg text-slate-500 hover:text-slate-800 transition-colors cursor-pointer">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Days labels */}
          <div className="grid grid-cols-7 gap-2 text-center text-xs font-bold text-slate-500 mb-3 border-b border-slate-100 pb-2 font-sans">
            {daysOfWeekThai.map((d, idx) => (
              <div key={idx} className={idx === 0 || idx === 6 ? 'text-indigo-600' : ''}>
                {d}
              </div>
            ))}
          </div>

          {/* June 2026 Calendar days grid loop */}
          <div className="grid grid-cols-7 gap-2 min-h-[380px]">
            {calendarDays.map((day, idx) => {
              if (day === null) {
                return <div key={`blank-${idx}`} className="bg-slate-50 rounded-xl" />;
              }

              const dayPosts = getPostsOnDay(day);
              const isToday = day === 8; // June 8th matching current time context!

              return (
                <div
                  key={`day-${day}`}
                  className={`bg-slate-50 border hover:bg-slate-100/70 transition-colors p-2 rounded-xl flex flex-col justify-between min-h-[75px] cursor-pointer ${
                    isToday 
                      ? 'border-indigo-600 shadow-sm bg-indigo-50/10' 
                      : 'border-slate-200'
                  }`}
                  onClick={() => {
                    if (dayPosts.length > 0) setSelectedPost(dayPosts[0]);
                  }}
                >
                  <div className="flex justify-between items-baseline font-mono">
                    <span className={`text-[11px] font-bold ${isToday ? 'text-indigo-605 font-semibold' : 'text-slate-400'}`}>
                      {day}
                    </span>
                    {isToday && (
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse" />
                    )}
                  </div>

                  <div className="space-y-1 mt-1 flex-1 flex flex-col justify-end">
                    {dayPosts.map((post) => (
                      <div
                        key={post.id}
                        className={`text-[9px] px-1.5 py-1 rounded truncate flex items-center justify-between gap-1 border font-medium ${
                          post.status === 'scheduled'
                            ? 'bg-amber-55/60 text-amber-800 border-amber-250/70'
                            : 'bg-emerald-55/60 text-emerald-800 border-emerald-250/70'
                        }`}
                        title={post.title}
                      >
                        <span className="truncate flex-1 font-sans">{post.title}</span>
                        <div className="flex shrink-0">
                          {post.platforms.slice(0, 2).map(p => (
                            <span key={p} className="p-0.5 rounded-full bg-slate-200/55 ml-0.5">
                              {getPlatformSmallIcon(p)}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right selected visual post details block */}
        <div className="xl:col-span-4 space-y-6">
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 pb-3 border-b border-slate-150 mb-4">
                <Sparkles className="w-4.5 h-4.5 text-indigo-600" />
                <h3 className="text-sm font-bold text-slate-900 font-sans">รายละเอียดสเก็ตดิวที่สตรีมตรวจอยู่</h3>
              </div>

              {selectedPost ? (
                <div className="space-y-5">
                  {/* Status Banner */}
                  <div className="flex items-center justify-between">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono leading-none font-semibold ${
                      selectedPost.status === 'scheduled'
                        ? 'bg-amber-50 text-amber-700 border border-amber-200/70'
                        : 'bg-emerald-55 text-emerald-700 border border-emerald-200/70'
                    }`}>
                      ● {selectedPost.status === 'scheduled' ? 'ตั้งเวลารอลงเวลาพีก' : 'เผยแพร่สมบูรณ์แบบข้ามช่องทาง'}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      ID: {selectedPost.id}
                    </span>
                  </div>

                  {/* Title info */}
                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-450 font-semibold block uppercase font-sans">
                      แคมเปญ / หัวข้อ (Campaign)
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 font-sans">
                      {selectedPost.title}
                    </h4>
                  </div>

                  {/* Media / Video Cover visualization */}
                  {(selectedPost.mediaUrl || selectedPost.coverUrl) && (
                    <div className="space-y-1.5">
                      <span className="text-[10px] text-slate-450 font-semibold block uppercase font-sans">
                        ไฟล์วิดีโอและภาพปกที่อัปโหลด (Media & Cover)
                      </span>
                      <div className="relative aspect-video bg-black rounded-xl overflow-hidden border border-slate-200 shadow-sm flex items-center justify-center">
                        {selectedPost.coverUrl ? (
                          <img 
                            src={selectedPost.coverUrl} 
                            alt="Video Cover Preview" 
                            className="w-full h-full object-cover"
                          />
                        ) : selectedPost.mediaUrl ? (
                          <video 
                            src={selectedPost.mediaUrl} 
                            className="w-full h-full object-cover"
                            controls
                          />
                        ) : null}
                        
                        {/* Overlay badges */}
                        <div className="absolute bottom-2 left-2 right-2 flex gap-1">
                          {selectedPost.mediaUrl && (
                            <span className="px-1.5 py-0.5 bg-indigo-650/90 text-white text-[8px] font-mono font-bold rounded">
                              🎬 VIDEO SUCCESS
                            </span>
                          )}
                          {selectedPost.coverUrl && (
                            <span className="px-1.5 py-0.5 bg-emerald-650/95 text-white text-[8px] font-mono font-bold rounded">
                              🖼️ CUSTOM COVER
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Content preview */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] text-slate-450 font-semibold block uppercase font-sans">
                      แคปชั่นตัวประโยค (Caption preview)
                    </span>
                    <p className="text-xs text-slate-655 leading-relaxed bg-slate-50 border border-slate-200 p-4 rounded-xl max-h-40 overflow-y-auto scrollbar-thin font-sans">
                      {selectedPost.content}
                    </p>
                  </div>

                  {/* Platform networks indicator */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] text-slate-455 font-semibold block uppercase font-sans">
                      แพลตฟอร์มปลายทางร่วม (Target Networks)
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedPost.platforms.map(p => (
                        <span 
                          key={p} 
                          className="px-2 py-1 rounded-lg bg-slate-50 border border-slate-200 text-slate-600 text-[10.5px] uppercase font-bold flex items-center gap-1.5"
                        >
                          {getPlatformSmallIcon(p)}
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Timing hours */}
                  <div className="space-y-1 bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-center justify-between">
                    <span className="text-[11px] text-slate-550 flex items-center gap-1 font-sans">
                      <Clock className="w-3.5 h-3.5 text-indigo-600" />
                      ชั่วโมงสเก็ตดิวลงจริง:
                    </span>
                    <span className="text-xs font-semibold font-mono text-indigo-705">
                      {new Date(selectedPost.scheduledAt).toLocaleString('th-TH', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })} น.
                    </span>
                  </div>

                  {/* Boost auto bumping indication status */}
                  {selectedPost.pushBoost && (
                    <div className="text-[10px] bg-indigo-50 border border-indigo-150 text-indigo-700 p-3 rounded-xl font-semibold font-sans">
                      🚀 ได้รับการเปิดใช้ "ดันโพสต์อัตโนมัติ" ในทุกช่องทางสตรีมสด
                    </div>
                  )}

                  {/* AI Advice highlight */}
                  {selectedPost.aiOptimization && (
                    <div className="space-y-1 bg-indigo-50/50 border border-indigo-150 p-3.5 rounded-xl font-sans">
                      <span className="text-[10px] text-indigo-600 font-bold uppercase block tracking-wide">
                        ความเข้มปะทะยอดวิว AI (Engage optimization)
                      </span>
                      <p className="text-[11px] text-slate-600 leading-relaxed mt-1">
                        👉 {selectedPost.aiOptimization.captionFeedback}
                      </p>
                    </div>
                  )}

                </div>
              ) : (
                <div className="py-24 px-4 border border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-center">
                  <div className="w-11 h-11 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 mb-3 border border-slate-200">
                    <Search className="w-4.5 h-4.5" />
                  </div>
                  <span className="text-xs font-bold text-slate-700 font-sans">
                    ยังไม่ได้เลือกโพสต์วิเคราะห์
                  </span>
                  <p className="text-[10px] text-slate-450 max-w-[200px] mt-1.5 leading-relaxed font-sans">
                    คลิกเลือกโพสต์จากสัญลักษณ์บนวันในปฏิทิน เพื่อชมรายงานผลและปรับแต่ง
                  </p>
                </div>
              )}
            </div>

            {/* Calendar Advice line banner */}
            <div className="text-[10px] text-slate-450 leading-relaxed border-t border-slate-100 pt-4 mt-6 font-sans">
              * ข้อมูลอ้างอิงตรงกับเขตเวลาประเทศไทย (ICT) เผยแพร่ตามจังหวะเวลาพีกของฐานลูกค้า
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
