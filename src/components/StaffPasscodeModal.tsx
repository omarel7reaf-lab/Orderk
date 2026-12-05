import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Crown, 
  Utensils, 
  Users, 
  Sparkles, 
  X, 
  LogIn, 
  Receipt,
  Building2,
  Lock,
  Eye,
  EyeOff,
  AlertCircle
} from 'lucide-react';
import { playChime } from '../utils/sound';
import { MASTER_STAFF_PASSCODE } from './AuthScreen';

interface StaffPasscodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onQuickStaffLogin?: () => void;
}

export const StaffPasscodeModal: React.FC<StaffPasscodeModalProps> = ({
  isOpen,
  onClose,
  onQuickStaffLogin
}) => {
  const [passcode, setPasscode] = useState('');
  const [showPasscode, setShowPasscode] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const clean = passcode.trim();
    if (!clean) {
      playChime('bump');
      setErrorMessage('⚠️ يرجى كتابة الرمز المتعارف عليه من 8 أرقام للدخول.');
      return;
    }

    // Check for custom override code (if owner changed it)
    const overrideCode = localStorage.getItem('orderk_master_passcode_override');
    const effectiveCode = overrideCode || MASTER_STAFF_PASSCODE;

    if (clean !== effectiveCode) {
      playChime('bump');
      setErrorMessage('❌ كلمة المرور غير صحيحة! لا يمكن فتح صفحة صاحب الموقع والإدارة إلا بالرمز المعتمد.');
      setPasscode('');
      return;
    }

    // Passcode is 100% correct!
    playChime('success');
    setPasscode('');
    setErrorMessage('');
    onClose();
    onQuickStaffLogin?.();
  };

  const staffRoles = [
    { title: 'صاحب المطعم / الموقع', icon: Crown, color: 'text-amber-400', desc: 'متابعة الأرباح والبيانات والتقارير المالية المباشرة' },
    { title: 'مدير عام (General Manager)', icon: ShieldCheck, color: 'text-rose-400', desc: 'التحكم الشامل بجميع الصلاحيات وإدارة العمليات' },
    { title: 'مشرف وردية (Shift Supervisor)', icon: Users, color: 'text-cyan-400', desc: 'إدارة وتوزيع الطاولات وإشراف صالة الطعام' },
    { title: 'رئيس طهاة (Head Chef)', icon: Utensils, color: 'text-emerald-400', desc: 'استلام التذاكر عبر شاشة المطبخ KDS وتجهيز الأطباق' },
    { title: 'كاشير رئيسي (Head Cashier)', icon: Receipt, color: 'text-purple-400', desc: 'تسجيل طلبات POS وإصدار الفواتير وتسوية الحسابات' },
  ];

  return (
    <div className="fixed inset-0 z-[120] bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 select-none overflow-y-auto animate-in fade-in duration-200">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Container */}
      <div className="w-full max-w-md my-auto rounded-3xl bg-[#0b0e26] border border-amber-500/40 p-5 sm:p-7 shadow-2xl relative z-10 space-y-5 animate-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition"
          title="إغلاق والعودة"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-400 text-slate-950 shadow-lg shadow-amber-500/30 ring-4 ring-amber-500/20">
            <Lock className="w-7 h-7 stroke-[2.2]" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-black text-white">
              التحقق الأمني لدخول صفحة صاحب الموقع
            </h2>
            <p className="text-xs text-slate-300 mt-1">
              يجب إدخال الرمز المتعارف عليه (8 أرقام) للوصول لبيانات ولوحة صاحب المطعم
            </p>
          </div>
        </div>

        {/* Form: Must enter 8-digit passcode */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                <Crown className="w-3.5 h-3.5 text-amber-400" />
                <span>الرمز المتعارف عليه لصاحب الموقع (8 أرقام):</span>
              </label>
              <button
                type="button"
                onClick={() => setShowPasscode(prev => !prev)}
                className="text-[10px] text-slate-400 hover:text-white flex items-center gap-1 transition"
              >
                {showPasscode ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                <span>{showPasscode ? 'إخفاء' : 'إظهار'}</span>
              </button>
            </div>

            <div className="relative">
              <Lock className="w-4 h-4 text-amber-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type={showPasscode ? 'text' : 'password'}
                inputMode="numeric"
                maxLength={8}
                required
                autoFocus
                value={passcode}
                onChange={(e) => {
                  setPasscode(e.target.value.replace(/\D/g, '').slice(0, 8));
                  setErrorMessage('');
                }}
                placeholder="أدخل الرمز المتعارف عليه (8 أرقام)"
                className="w-full bg-[#14183d] text-amber-200 font-mono tracking-widest text-center rounded-2xl px-4 py-3 text-base border border-amber-500/40 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 shadow-inner"
              />
            </div>

            <div className="flex justify-between items-center text-[10px] text-slate-400 px-1">
              <span>* لن تتمكن من الدخول إلا بالرمز الصحيح المعتمد</span>
              <span className="font-mono text-amber-300">{passcode.length} / 8 خانات</span>
            </div>
          </div>

          {/* Error message */}
          {errorMessage && (
            <div className="p-3 rounded-2xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs text-center flex items-center justify-center gap-2 animate-in shake">
              <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
              <span className="font-semibold">{errorMessage}</span>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-400 hover:brightness-110 active:scale-98 text-slate-950 font-black text-xs shadow-xl shadow-amber-500/30 flex items-center justify-center gap-2 transition"
          >
            <LogIn className="w-4 h-4 stroke-[2.5]" />
            <span>تأكيد الرمز ودخول صفحة صاحب الموقع ➔</span>
          </button>
        </form>

        {/* Roles Allowed */}
        <div className="pt-2 border-t border-white/[0.08] space-y-2">
          <span className="text-[11px] font-bold text-slate-300 block text-center">
            صلاحيات ومسؤوليات الإدارة وطاقم العمل:
          </span>
          <div className="grid grid-cols-2 gap-2 text-[10px]">
            {staffRoles.slice(0, 4).map((role, idx) => {
              const Icon = role.icon;
              return (
                <div key={idx} className="p-2 rounded-xl bg-[#121638] border border-white/[0.04] flex items-center gap-2">
                  <Icon className={`w-3.5 h-3.5 ${role.color} flex-shrink-0`} />
                  <span className="font-bold text-slate-200 truncate">{role.title}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Return Button */}
        <div className="pt-1 flex justify-center">
          <button
            onClick={onClose}
            className="py-2 px-5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white text-xs font-semibold transition"
          >
            العودة لقائمة الطعام
          </button>
        </div>
      </div>
    </div>
  );
};