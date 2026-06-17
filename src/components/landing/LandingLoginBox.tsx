import { Check, Eye, Lock } from 'lucide-react';
import { useState } from 'react';

interface LandingLoginBoxProps {
  onLogin: () => void;
  onGuestAccess: () => void;
  lang?: 'th' | 'en';
}

export default function LandingLoginBox({ onLogin, onGuestAccess, lang = 'th' }: LandingLoginBoxProps) {
  const [agreedToTerms, setAgreedToTerms] = useState(true);
  const isEn = lang === 'en';

  const bullets = isEn 
    ? [
        'Isolate metrics by multiple subgroups and channels',
        'AI gold hours recommendations & engagement forecasts',
        'Interactive campaign planning calendars'
      ]
    : [
        'สลับกลุ่มแคมเปญย่อย ดูสถิติแยกกันได้อิสระ',
        'ใช้ AI Optimization แนะนำชั่วโมงทองคำและแฮชแท็ก',
        'ปฏิทินแบบ Interactive จัดการสิทธิ์การตัดแต่งข้ามเดือน'
      ];

  return (
    <div className="lg:col-span-5 bg-white/[0.03] border border-white/[0.07] p-8 md:p-10 rounded-3xl shadow-2xl relative">
      <div className="absolute top-0 right-0 p-3 bg-indigo-500/10 text-indigo-400 rounded-bl-2xl rounded-tr-3xl text-[9px] font-mono font-bold tracking-widest border-l border-b border-indigo-500/20">
        ENTERPRISE ABAC
      </div>

      <div className="space-y-6">
        <div>
          <span className="text-[10px] font-bold tracking-widest text-indigo-400 uppercase block mb-1">
            {isEn ? 'SECURE AUTH' : 'SECURE PORTAL'}
          </span>
          <h3 className="text-xl font-bold text-white font-sans">
            {isEn ? 'Sign In to Live Cloud' : 'ลงชื่อเข้าใช้งานระบบจริง'}
          </h3>
          <p className="text-slate-400 text-xs mt-1.5 leading-relaxed">
            {isEn 
              ? 'Connect securely via verified Google OAuth protocols governed by Sandbox safety rules.'
              : 'เชื่อมต่อผ่าน Google OAuth ที่ได้รับการรับรองความปลอดภัยตามมาตรฐาน Attribute-Based Sandbox'}
          </p>
        </div>

        {/* Bulletspec points */}
        <div className="space-y-2.5">
          {bullets.map((txt, index) => (
            <div key={index} className="flex items-start gap-2.5 text-xs text-slate-300">
              <Check className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
              <span>{txt}</span>
            </div>
          ))}
        </div>

        {/* Scalable PDPA / Privacy policy check toggle */}
        <div className="pt-2 border-t border-white/[0.05]">
          <label className="flex items-start gap-2 text-[11px] text-slate-400 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={agreedToTerms}
              onChange={(e) => setAgreedToTerms(e.target.checked)}
              className="mt-0.5 rounded border-white/10 bg-white/5 text-indigo-600 focus:ring-0 focus:ring-offset-0 cursor-pointer"
            />
            <span>
              {isEn 
                ? 'I agree with the terms and security parameters outlined in the Sandbox (Consent and ABAC).' 
                : 'ฉันตกลงยอมรับเงื่อนไขความปลอดภัยและการดูแลรักษาข้อมูลส่วนบุคคลตามเงื่อนไข (PDPA Consent)'}
            </span>
          </label>
        </div>

        {/* Dynamic call to action */}
        <div className="space-y-3 pt-1">
          <button
            onClick={onLogin}
            disabled={!agreedToTerms}
            className={`w-full text-xs font-bold py-3.5 px-4 rounded-xl transition-all shadow-xl justify-center flex items-center gap-2 cursor-pointer border ${
              agreedToTerms 
                ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/15 border-indigo-500' 
                : 'bg-slate-800 text-slate-500 border-slate-700 pointer-events-none'
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            {isEn ? 'Authenticate with Google Account' : 'เข้าสู่ระบบปลอดภัยด้วย Google Account 🔑'}
          </button>

          <button
            onClick={onGuestAccess}
            className="w-full bg-transparent hover:bg-white/[0.03] text-slate-400 hover:text-white text-xs font-extrabold py-3 px-4 rounded-xl transition-all justify-center flex items-center gap-1.5 cursor-pointer border border-white/5 active:bg-white/5"
          >
            <Eye className="w-4 h-4" />
            {isEn ? 'Try Offline Guest Sandbox Mode' : 'ข้ามไปลองใช้งานโหมดจำลอง (Guest Sandbox Mode)'}
          </button>
        </div>
      </div>
    </div>
  );
}
