import { CloudLightning } from 'lucide-react';

interface FeatureCardProps {
  title: string;
  description: string;
}

function FeatureCard({ title, description }: FeatureCardProps) {
  return (
    <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-left hover:border-indigo-500/10 transition-all duration-300">
      <span className="text-indigo-400 font-bold block">{title}</span>
      <span className="text-slate-500 leading-tight block">{description}</span>
    </div>
  );
}

interface LandingHeroProps {
  lang?: 'th' | 'en';
}

export default function LandingHero({ lang = 'th' }: LandingHeroProps) {
  const isEn = lang === 'en';

  return (
    <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
      <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/[0.04] border border-white/5 rounded-full text-indigo-300 text-xs font-semibold">
        <CloudLightning className="w-3.5 h-3.5 animate-bounce" />
        {isEn ? 'Enterprise Ready - 100% Real API Cloud' : 'ระบบจัดการจริง พร้อมใช้งาน 100%'}
      </div>
      
      <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-none text-slate-100 font-sans">
        {isEn ? (
          <>
            Bring Transparency to <br />
            <span className="bg-gradient-to-r from-indigo-400 via-indigo-300 to-rose-450 bg-clip-text text-transparent leading-tight block mt-2">
              Every Stream in One Click
            </span>
          </>
        ) : (
          <>
            ส่องสว่างความโปร่งใส <br />
            <span className="bg-gradient-to-r from-indigo-400 via-indigo-300 to-rose-450 bg-clip-text text-transparent leading-tight block mt-2">
              ควบคุมทุกโซเชียลในคลิกเดียว
            </span>
          </>
        )}
      </h2>

      <p className="text-slate-400 text-sm leading-relaxed max-w-xl mx-auto lg:mx-0">
        {isEn
          ? 'Sign in with your enterprise credentials to instantly coordinate, organize categories, schedule streams and cross-post to TikTok, Facebook, IG, YouTube, and X. Powered by real-time gold-hour AI estimation.'
          : 'ลงชื่อเข้าใช้ด้วยสิทธิ์ของคุณเพื่อเข้าไปตัดกระแส จัดการแคมเปญ จัดหมวดหมู่คอนเทนต์ และตั้งเวลาโพสต์ของเพจต่างๆ ทั้ง TikTok, Facebook, IG, YouTube, และ X ประมวลผลจากระบบประเมินชั่วโมงทองคำของ AI สด'}
      </p>

      <div className="grid grid-cols-2 gap-4 max-w-md mx-auto lg:mx-0 pt-4 font-sans text-xs">
        <FeatureCard 
          title={isEn ? "100% Real Cloud Sync" : "100% Real API ready"} 
          description={isEn 
            ? "Real-time sync to reliable live workspace environments." 
            : "จำเล่าสตรีมโพสต์จริง แดชบอร์ดอ้างอิงตรงช่องแบรนด์สิทธิ์"} 
        />
        <FeatureCard 
          title={isEn ? "Secure Auth Storage" : "Firebase Secure DB"} 
          description={isEn 
            ? "Secure partitioned attributes managed safely under Google credentials." 
            : "เก็บรักษาประวัติ ข้อมูลและโพสต์ดราฟต์ไว้ใต้เมลของคุณอย่างเข้มงวด"} 
        />
      </div>
    </div>
  );
}
