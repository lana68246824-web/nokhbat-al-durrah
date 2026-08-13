import React, { useState } from 'react';
import { Shield, Lock, Phone, ArrowLeft, AlertCircle, CheckCircle2 } from 'lucide-react';
import { AdminSecurityConfig } from '../types';
import { normalizeArabicNumerals, cleanPhoneNumber } from '../utils/numberUtils';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: AdminSecurityConfig;
  onSuccessLogin: () => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  config,
  onSuccessLogin
}) => {
  const [phoneInput, setPhoneInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanedInputPhone = cleanPhoneNumber(phoneInput);
    const normalizedEnteredPassword = normalizeArabicNumerals(passwordInput);

    if (!cleanedInputPhone) {
      setError('يرجى إدخال رقم الجوال المصرح له بالإدارة');
      return;
    }

    if (!normalizedEnteredPassword) {
      setError('يرجى إدخال كلمة المرور');
      return;
    }

    setIsLoading(true);

    // Normalize all authorized phones for comparison
    const normalizedAuthorizedPhones = config.authorizedPhones.map(p => cleanPhoneNumber(p));

    const isPhoneAuthorized = normalizedAuthorizedPhones.some(p => p === cleanedInputPhone);
    const isPasswordCorrect = normalizedEnteredPassword === normalizeArabicNumerals(config.password);

    if (isPhoneAuthorized && isPasswordCorrect) {
      // Instant transition upon successful authentication
      setTimeout(() => {
        setIsLoading(false);
        setPhoneInput('');
        setPasswordInput('');
        onSuccessLogin();
      }, 100);
    } else {
      setIsLoading(false);
      if (!isPhoneAuthorized) {
        setError('عذراً، رقم الجوال هذا غير مصرح له بالدخول كمدير');
      } else {
        setError('كلمة المرور غير صحيحة');
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-amber-950/85 backdrop-blur-md animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl border border-amber-300 max-w-md w-full p-6 text-right relative overflow-hidden">
        {/* Decorative Top Accent */}
        <div className="h-2 bg-gradient-to-r from-amber-600 via-amber-500 to-amber-700 -mx-6 -mt-6 mb-6" />

        <div className="flex items-center justify-between pb-4 border-b border-amber-100 mb-5">
          <div className="flex items-center gap-3">
            <div className="bg-amber-100 p-2.5 rounded-xl text-amber-900 shadow-sm">
              <Shield className="w-6 h-6 text-amber-700" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-800 font-['Tajawal',sans-serif]">
                دخول لوحة الإدارة
              </h2>
              <p className="text-xs text-slate-500">مطعم نخبة الدرة - نظام الإدارة المعتمد</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          {error && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 p-3 rounded-xl text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-amber-600" />
              رقم جوال المدير المصرح
            </label>
            <input
              type="text"
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value)}
              placeholder=""
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500 font-mono text-right dir-rtl"
              autoFocus
            />
            <p className="text-[11px] text-slate-400 mt-1">
              * يدعم الأرقام باللغة العربية (٠٥٥...) أو الإنجليزية (055...)
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-amber-600" />
              كلمة المرور
            </label>
            <input
              type="password"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              placeholder="أدخل كلمة المرور الخاصة بالإدارة"
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500 text-right font-mono"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-amber-700 via-amber-800 to-amber-900 hover:from-amber-800 hover:to-amber-950 text-white font-bold py-3 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-sm mt-2 cursor-pointer disabled:opacity-50"
            id="admin-submit-login"
          >
            {isLoading ? (
              <span>جاري التحقق والتحويل...</span>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4 text-amber-300" />
                <span>دخول تلقائي للوحة التحكم</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
