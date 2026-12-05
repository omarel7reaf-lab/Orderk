import React, { useState } from 'react';
import { 
  TrendingUp, 
  Users, 
  Clock, 
  Utensils, 
  RefreshCw, 
  ArrowUpRight, 
  Flame, 
  DollarSign,
  Sparkles,
  Crown,
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';
import { NavView } from '../types/pos';
import { SafeImage } from '../components/SafeImage';
import { playChime } from '../utils/sound';

// Passcode change owner-only password (secret — only owner knows)
const OWNER_CHANGE_PASSWORD = 'OWNER@K2024';

interface DashboardViewProps {
  onNavigate: (view: NavView) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ onNavigate }) => {
  const [showPasscodeSection, setShowPasscodeSection] = useState(false);
  const [ownerPassword, setOwnerPassword] = useState('');
  const [ownerPasswordVerified, setOwnerPasswordVerified] = useState(false);
  const [showOwnerPwd, setShowOwnerPwd] = useState(false);
  const [newMasterCode, setNewMasterCode] = useState('');
  const [showNewCode, setShowNewCode] = useState(false);
  const [changeError, setChangeError] = useState('');
  const [changeSuccess, setChangeSuccess] = useState('');

  const handleVerifyOwnerPassword = () => {
    if (ownerPassword === OWNER_CHANGE_PASSWORD) {
      setOwnerPasswordVerified(true);
      setChangeError('');
      playChime('success');
    } else {
      setChangeError('❌ كلمة المرور الخاصة بصاحب الموقع غير صحيحة!');
      setOwnerPassword('');
      playChime('bump');
    }
  };

  const handleChangeMasterPasscode = () => {
    const code = newMasterCode.trim();
    if (!/^\d{8}$/.test(code)) {
      setChangeError('⚠️ الرمز الجديد يجب أن يكون 8 أرقام فقط!');
      playChime('bump');
      return;
    }
    // Store in localStorage so StaffPasscodeModal can read it
    localStorage.setItem('orderk_master_passcode_override', code);
    setChangeSuccess(`✅ تم تغيير الرمز المتعارف عليه بنجاح إلى: ${code}`);
    setChangeError('');
    setNewMasterCode('');
    setOwnerPasswordVerified(false);
    setOwnerPassword('');
    setShowPasscodeSection(false);
    playChime('success');
  };

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8 max-w-[1400px] mx-auto select-none">
      
      {/* ── 1. Clean, Spacious Executive Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-bold tracking-wider uppercase text-emerald-400 flex items-center gap-1">
              <Crown className="w-3.5 h-3.5 text-amber-400" />
              لوحة بيانات صاحب الموقع • تقرير الأداء المباشر
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            ملخص أداء وتشغيل OrderK Bistro
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            بيانات اليوم المباشرة • تم التحديث الآن
          </p>
        </div>

        {/* Refresh button */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => playChime('bump')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#121638] hover:bg-[#181f4a] border border-white/10 text-xs text-slate-200 transition active:scale-95 shadow-sm"
          >
            <RefreshCw className="w-3.5 h-3.5 text-coral-400" />
            <span>تحديث البيانات المباشرة</span>
          </button>
        </div>
      </div>

      {/* ── 2. Top 4 Executive KPI Cards (Airy & Spacious) ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Card 1: Gross Revenue */}
        <div className="p-6 rounded-3xl bg-[#0f1433] border border-white/[0.08] shadow-xl hover:border-coral-400/30 transition-all space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-400 font-bold uppercase tracking-wider">
            <span>إجمالي الإيرادات اليوم</span>
            <span className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
              <TrendingUp className="w-4 h-4" />
            </span>
          </div>
          <div className="text-3xl font-black text-white font-mono tracking-tight">
            28,450 <span className="text-sm font-sans font-bold text-slate-400">ج.م</span>
          </div>
          <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-xs text-slate-400">
            <span>الهدف اليومي: 32,000 ج.م</span>
            <span className="text-emerald-400 font-bold">+14.2% مقارنة بأمس</span>
          </div>
        </div>

        {/* Card 2: Estimated Net Profit */}
        <div className="p-6 rounded-3xl bg-[#0f1433] border border-white/[0.08] shadow-xl hover:border-emerald-400/30 transition-all space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-400 font-bold uppercase tracking-wider">
            <span>صافي الربح التقديري</span>
            <span className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
              <Sparkles className="w-4 h-4" />
            </span>
          </div>
          <div className="text-3xl font-black text-emerald-400 font-mono tracking-tight">
            20,180 <span className="text-sm font-sans font-bold text-slate-400">ج.م</span>
          </div>
          <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-xs text-slate-400">
            <span>متوسط هامش الربح</span>
            <span className="text-emerald-400 font-bold font-mono">71% صافي</span>
          </div>
        </div>

        {/* Card 3: Total Orders */}
        <div className="p-6 rounded-3xl bg-[#0f1433] border border-white/[0.08] shadow-xl hover:border-purple-400/30 transition-all space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-400 font-bold uppercase tracking-wider">
            <span>الطلبات المنجزة الليلة</span>
            <span className="p-2 rounded-xl bg-purple-500/10 text-purple-400">
              <Utensils className="w-4 h-4" />
            </span>
          </div>
          <div className="text-3xl font-black text-white font-mono tracking-tight">
            142 <span className="text-sm font-sans font-bold text-slate-400">طلب</span>
          </div>
          <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-xs text-slate-400">
            <span>118 تم تقديمها</span>
            <span className="text-coral-400 font-bold">14 قيد التحضير بالمطبخ</span>
          </div>
        </div>

        {/* Card 4: Floor Occupancy */}
        <div className="p-6 rounded-3xl bg-[#0f1433] border border-white/[0.08] shadow-xl hover:border-cyan-400/30 transition-all space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-400 font-bold uppercase tracking-wider">
            <span>نسبة إشغال الصالة</span>
            <span className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400">
              <Users className="w-4 h-4" />
            </span>
          </div>
          <div className="text-3xl font-black text-white font-mono tracking-tight">
            84% <span className="text-sm font-sans font-bold text-slate-400">(21/25 طاولة)</span>
          </div>
          <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-xs text-slate-400">
            <span>متوسط مكوث الطاولة</span>
            <span className="text-white font-bold">48 دقيقة</span>
          </div>
        </div>
      </div>

      {/* ── 4. Owner-Only: Change Master Passcode Section ── */}
      {/* ── 3. Middle Section: Clean Hourly Revenue Trend & Top 4 Dishes ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Hourly Trend Chart (Wide, Clean, Airy) */}
        <div className="lg:col-span-2 p-6 sm:p-7 rounded-3xl bg-[#0f1433] border border-white/[0.08] shadow-xl flex flex-col justify-between space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
                <span>توزيع المبيعات عبر ساعات العمل</span>
                <span className="px-2.5 py-0.5 text-[10px] font-bold rounded-full bg-coral-500/20 text-coral-300 border border-coral-500/30">
                  ساعات الذروة 🔥
                </span>
              </h2>
              <p className="text-xs text-slate-400 mt-1">توزيع الإيراد وعدد الطلبات من الساعة 12 ظهراً حتى منتصف الليل</p>
            </div>

            <div className="flex items-center gap-3 text-xs text-slate-300">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-coral-400" />
                المبيعات (ج.م)
              </span>
            </div>
          </div>

          {/* Bar Chart Representation */}
          <div className="pt-4 pb-2">
            <div className="h-48 flex items-end justify-between gap-2 sm:gap-3 px-2">
              {[
                { hour: '12:00', rev: '1,200', height: '24%' },
                { hour: '14:00', rev: '1,950', height: '36%' },
                { hour: '16:00', rev: '1,600', height: '30%' },
                { hour: '17:00', rev: '3,200', height: '56%' },
                { hour: '18:00', rev: '5,800', height: '94%', peak: true },
                { hour: '19:00', rev: '5,200', height: '86%', peak: true },
                { hour: '20:00', rev: '4,100', height: '68%' },
                { hour: '21:00', rev: '3,400', height: '54%' },
                { hour: '22:00', rev: '2,000', height: '38%' }
              ].map((bar, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                  <div 
                    className="w-full max-w-[42px] rounded-t-xl transition-all duration-300 group-hover:scale-105 relative flex items-end justify-center"
                    style={{ height: bar.height }}
                  >
                    <div className={`w-full h-full rounded-t-xl ${
                      bar.peak 
                        ? 'bg-gradient-to-t from-coral-500 to-[#ffa59b] shadow-lg shadow-coral-500/40' 
                        : 'bg-[#18204e] group-hover:bg-[#222c6b]'
                    }`} />
                    
                    {/* Tooltip */}
                    <div className="opacity-0 group-hover:opacity-100 pointer-events-none absolute -top-8 bg-[#07091a] text-white text-[10px] font-mono px-2 py-0.5 rounded-lg border border-white/10 whitespace-nowrap z-20 transition">
                      {bar.rev} ج.م
                    </div>
                  </div>
                  <span className={`text-[10px] font-mono ${bar.peak ? 'text-coral-300 font-bold' : 'text-slate-400'}`}>
                    {bar.hour}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs text-slate-400">
            <span>فترة العشاء هي الأعلى إيراداً (18:00 - 21:00)</span>
            <span className="font-bold text-emerald-400">متوسط قيمة الطلب: 200 ج.م</span>
          </div>
        </div>

        {/* Top 4 Signature Dishes Sold Tonight */}
        <div className="p-6 sm:p-7 rounded-3xl bg-[#0f1433] border border-white/[0.08] shadow-xl flex flex-col justify-between space-y-5">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-base font-bold text-white tracking-tight">أكثر الأطباق طلباً الليلة</h2>
                <p className="text-xs text-slate-400 mt-0.5">مرتبة بحجم الإيراد والمبيعات</p>
              </div>
              <Utensils className="w-4 h-4 text-coral-400" />
            </div>

            <div className="space-y-3">
              {[
                { rank: 1, name: 'Prime Dry-Aged Ribeye', sold: '38 وجبة', rev: '5,510 ج.م', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=120&auto=format&fit=crop&q=80' },
                { rank: 2, name: 'Truffle Tagliolini', sold: '46 وجبة', rev: '3,450 ج.م', img: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281292?w=120&auto=format&fit=crop&q=80' },
                { rank: 3, name: 'Wagyu Burger & Fries', sold: '42 وجبة', rev: '2,730 ج.م', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=120&auto=format&fit=crop&q=80' },
                { rank: 4, name: 'Truffle Mushroom Arancini', sold: '33 وجبة', rev: '1,254 ج.م', img: 'https://images.unsplash.com/photo-1541529086526-db283c563270?w=120&auto=format&fit=crop&q=80' }
              ].map((dish) => (
                <div key={dish.rank} className="flex items-center justify-between p-2.5 rounded-2xl bg-[#141a3d] border border-white/[0.04] transition group">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-coral-500 to-rose-400 text-white font-bold text-xs flex items-center justify-center flex-shrink-0">
                      {dish.rank}
                    </div>
                    <SafeImage 
                      src={dish.img} 
                      alt={dish.name}
                      className="w-10 h-10 rounded-xl object-cover flex-shrink-0 ring-1 ring-white/10" 
                    />
                    <div className="truncate">
                      <div className="text-xs font-bold text-white truncate">{dish.name}</div>
                      <div className="text-[10px] text-slate-400">{dish.sold}</div>
                    </div>
                  </div>

                  <div className="text-right flex-shrink-0 pl-2">
                    <div className="text-xs font-bold text-emerald-400 font-mono">{dish.rev}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button 
            onClick={() => onNavigate('menu-recipes')}
            className="w-full py-2.5 rounded-2xl bg-white/5 hover:bg-white/10 text-xs font-bold text-slate-200 hover:text-white transition flex items-center justify-center gap-1.5"
          >
            <span>عرض تفاصيل القائمة والوصفات</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-coral-400" />
          </button>
        </div>
      </div>

      {/* ── 4. Owner-Only: Change Master Passcode Section ── */}
      {/* ── 4. Owner-Only: Change Master Passcode Section ── */}
      <div className="p-5 sm:p-6 rounded-3xl bg-[#0d1030] border border-amber-500/20 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Crown className="w-4 h-4 text-amber-400" />
            <h2 className="text-sm font-bold text-white">إعدادات صاحب الموقع</h2>
          </div>
          <button
            onClick={() => { setShowPasscodeSection(p => !p); setChangeError(''); setChangeSuccess(''); setOwnerPasswordVerified(false); setOwnerPassword(''); setNewMasterCode(''); }}
            className="text-xs text-amber-400 hover:text-amber-300 font-bold transition flex items-center gap-1"
          >
            <Lock className="w-3 h-3" />
            {showPasscodeSection ? 'إخفاء' : 'تغيير الرمز المتعارف عليه'}
          </button>
        </div>

        {changeSuccess && (
          <div className="p-3 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span className="font-bold">{changeSuccess}</span>
          </div>
        )}

        {showPasscodeSection && (
          <div className="space-y-3 pt-2 border-t border-white/[0.06]">
            {!ownerPasswordVerified ? (
              <>
                <p className="text-xs text-slate-400">أدخل كلمة المرور الخاصة بصاحب الموقع للمتابعة:</p>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Lock className="w-4 h-4 text-amber-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type={showOwnerPwd ? 'text' : 'password'}
                      value={ownerPassword}
                      onChange={e => { setOwnerPassword(e.target.value); setChangeError(''); }}
                      placeholder="كلمة مرور صاحب الموقع السرية..."
                      className="w-full bg-[#141838] text-white text-xs rounded-xl pl-9 pr-10 py-2.5 border border-amber-500/30 focus:outline-none focus:border-amber-400"
                    />
                    <button
                      type="button"
                      onClick={() => setShowOwnerPwd(p => !p)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition"
                    >
                      {showOwnerPwd ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                  <button
                    onClick={handleVerifyOwnerPassword}
                    className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black transition active:scale-95"
                  >
                    تحقق
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>تم التحقق! أدخل الرمز الجديد (8 أرقام):</span>
                </div>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <input
                      type={showNewCode ? 'text' : 'password'}
                      inputMode="numeric"
                      maxLength={8}
                      value={newMasterCode}
                      onChange={e => { setNewMasterCode(e.target.value.replace(/\D/g, '').slice(0, 8)); setChangeError(''); }}
                      placeholder="الرمز الجديد (8 أرقام)"
                      className="w-full bg-[#141838] text-amber-200 font-mono tracking-widest text-center text-sm rounded-xl px-4 py-2.5 border border-amber-500/40 focus:outline-none focus:border-amber-400"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewCode(p => !p)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition"
                    >
                      {showNewCode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                  <button
                    onClick={handleChangeMasterPasscode}
                    disabled={newMasterCode.length !== 8}
                    className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-slate-950 text-xs font-black transition active:scale-95"
                  >
                    حفظ
                  </button>
                </div>
                <div className="text-[10px] text-slate-500 text-center">{newMasterCode.length} / 8 خانات</div>
              </>
            )}

            {changeError && (
              <div className="p-2.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{changeError}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};