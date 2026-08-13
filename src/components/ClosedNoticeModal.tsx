import React from 'react';
import { Clock, AlertTriangle, X } from 'lucide-react';
import { OperatingConfig, DaySchedule } from '../types';

interface ClosedNoticeModalProps {
  isOpen: boolean;
  onClose: () => void;
  reason?: string;
  config: OperatingConfig;
}

export const ClosedNoticeModal: React.FC<ClosedNoticeModalProps> = ({
  isOpen,
  onClose,
  reason,
  config
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-amber-950/80 backdrop-blur-md animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl border border-rose-300 max-w-md w-full p-6 text-right relative overflow-hidden">
        <div className="w-16 h-16 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto mb-4 border-4 border-rose-50 shadow-inner">
          <AlertTriangle className="w-8 h-8" />
        </div>

        <h2 className="text-xl font-extrabold text-slate-800 text-center mb-2 font-['Tajawal',sans-serif]">
          المطعم مغلق حالياً
        </h2>

        <p className="text-xs text-slate-600 text-center bg-rose-50 p-3 rounded-xl border border-rose-200 leading-relaxed font-semibold mb-4">
          {reason || 'نعتذر منكم، المطعم خارج ساعات العمل الرسمية حالياً. يمكنك تصفح المنيو والاستئناف عند الفتح.'}
        </p>

        {/* Operating Hours Table */}
        <div className="space-y-1.5 text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200 mb-5">
          <h3 className="font-bold text-slate-800 mb-2 flex items-center gap-1.5 text-xs">
            <Clock className="w-3.5 h-3.5 text-amber-600" />
            أوقات العمل الرسمية:
          </h3>

          {(Object.values(config.schedules) as DaySchedule[]).map((sch) => (
            <div key={sch.dayName} className="flex items-center justify-between py-1 border-b border-slate-200/60 last:border-0">
              <span className="font-bold text-slate-700">{sch.dayName}:</span>
              {sch.isOpen ? (
                <span className="font-mono text-emerald-700 dir-ltr">
                  {sch.openTime} - {sch.closeTime}
                </span>
              ) : (
                <span className="text-rose-600 font-bold">مغلق</span>
              )}
            </div>
          ))}
        </div>

        <button
          onClick={onClose}
          className="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold py-2.5 px-4 rounded-xl text-xs transition-colors cursor-pointer"
        >
          فهمت ذلك، تصفح المنيو فقط
        </button>
      </div>
    </div>
  );
};
