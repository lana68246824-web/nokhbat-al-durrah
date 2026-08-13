import React, { useState, useEffect } from 'react';
import { Truck, Store, Phone, MapPin, User, Check, X, AlertCircle, Info } from 'lucide-react';
import { FulfillmentDetails, FulfillmentType, DeliveryConfig } from '../types';
import { normalizeArabicNumerals, cleanPhoneNumber, formatCurrency } from '../utils/numberUtils';
import { getNeighborhoodRule } from '../utils/deliveryUtils';

interface FulfillmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentDetails: FulfillmentDetails | null;
  onSave: (details: FulfillmentDetails) => void;
  deliveryConfig: DeliveryConfig;
  isMandatory?: boolean;
}

export const FulfillmentModal: React.FC<FulfillmentModalProps> = ({
  isOpen,
  onClose,
  currentDetails,
  onSave,
  deliveryConfig,
  isMandatory = false
}) => {
  const [type, setType] = useState<FulfillmentType>(currentDetails?.type || 'delivery');
  const [phone, setPhone] = useState<string>(currentDetails?.phone || '');
  const [neighborhood, setNeighborhood] = useState<string>(currentDetails?.neighborhood || '');
  const [recipientName, setRecipientName] = useState<string>(currentDetails?.recipientName || '');
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (currentDetails) {
      setType(currentDetails.type);
      setPhone(currentDetails.phone || '');
      setNeighborhood(currentDetails.neighborhood || '');
      setRecipientName(currentDetails.recipientName || '');
    }
  }, [currentDetails, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanedPhone = cleanPhoneNumber(phone);

    if (type === 'delivery') {
      if (!cleanedPhone || cleanedPhone.length < 8) {
        setError('يرجى إدخال رقم جوال صحيح للتواصل والتوصيل');
        return;
      }
      if (!neighborhood.trim()) {
        setError('يرجى كتابة اسم الحي يدوياً');
        return;
      }

      onSave({
        type: 'delivery',
        phone: cleanedPhone,
        neighborhood: neighborhood.trim()
      });
    } else {
      if (!recipientName.trim()) {
        setError('يرجى كتابة اسم المستلم');
        return;
      }
      if (!cleanedPhone || cleanedPhone.length < 8) {
        setError('يرجى إدخال رقم جوال المستلم لإرسال الإشعار عند الجاهزية');
        return;
      }

      onSave({
        type: 'pickup',
        phone: cleanedPhone,
        recipientName: recipientName.trim()
      });
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-amber-950/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl border border-amber-200 max-w-lg w-full p-6 relative overflow-hidden text-right">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-amber-100 mb-5">
          <div className="flex items-center gap-2">
            <div className="bg-amber-100 p-2 rounded-xl text-amber-800">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800">حدد طريقة استلام الطلب</h2>
              <p className="text-xs text-slate-500 font-medium">اختر التوصيل أو الاستلام المباشر من الفرع</p>
            </div>
          </div>
          {!isMandatory && (
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Option Selector Cards */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => { setType('delivery'); setError(''); }}
              className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all cursor-pointer ${
                type === 'delivery'
                  ? 'border-amber-600 bg-amber-50/80 text-amber-900 shadow-sm'
                  : 'border-slate-200 bg-slate-50/50 text-slate-600 hover:border-amber-300'
              }`}
            >
              <Truck className={`w-7 h-7 ${type === 'delivery' ? 'text-amber-600' : 'text-slate-400'}`} />
              <span className="font-bold text-sm">توصيل للعنوان</span>
              <span className="text-[11px] text-slate-500 font-normal">إلى باب منزلك</span>
            </button>

            <button
              type="button"
              onClick={() => { setType('pickup'); setError(''); }}
              className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all cursor-pointer ${
                type === 'pickup'
                  ? 'border-amber-600 bg-amber-50/80 text-amber-900 shadow-sm'
                  : 'border-slate-200 bg-slate-50/50 text-slate-600 hover:border-amber-300'
              }`}
            >
              <Store className={`w-7 h-7 ${type === 'pickup' ? 'text-amber-600' : 'text-slate-400'}`} />
              <span className="font-bold text-sm">استلام من الفرع</span>
              <span className="text-[11px] text-slate-500 font-normal">بدون رسوم توصيل</span>
            </button>
          </div>

          {error && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 p-3 rounded-xl text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
              <span>{error}</span>
            </div>
          )}

          {/* Form Fields for Delivery */}
          {type === 'delivery' && (
            <div className="space-y-4 bg-slate-50 p-4 rounded-xl border border-slate-200/80">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-amber-600" />
                  رقم الجوال للتواصل
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(normalizeArabicNumerals(e.target.value))}
                  placeholder="مثال: 0551234567"
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 text-right dir-rtl font-mono"
                  dir="ltr"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-600" />
                  اسم الحي (كتابة يدوية)
                </label>
                <input
                  type="text"
                  value={neighborhood}
                  onChange={(e) => setNeighborhood(e.target.value)}
                  placeholder="اكتب اسم حيك يدوياً (مثال: حي الياسمين، حي النفل)"
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 text-right"
                  required
                />
                
                {/* Live Delivery Rule Calculation */}
                {(() => {
                  const rule = getNeighborhoodRule(neighborhood, deliveryConfig);
                  return (
                    <div className="mt-2 p-2.5 rounded-xl border bg-amber-50/80 border-amber-200 text-xs space-y-1.5">
                      {!rule.isDeliveryAvailable ? (
                        <p className="font-bold text-rose-700 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>التوصيل متوقف حالياً لـ ({rule.matchedRuleName || neighborhood}) بقرار الإدارة.</span>
                        </p>
                      ) : (
                        <div className="space-y-1 text-amber-950 font-medium">
                          <div className="flex flex-wrap items-center justify-between gap-1">
                            <span>الحد الأدنى للطلب: <strong className="font-mono text-amber-900 font-bold">{formatCurrency(rule.minOrder)}</strong></span>
                            <span>رسوم التوصيل العادية: <strong className="font-mono text-amber-900 font-bold">{formatCurrency(rule.deliveryFee)}</strong></span>
                          </div>
                          {deliveryConfig.freeDeliveryThreshold > 0 && (
                            <div className="text-[11px] text-emerald-800 font-bold border-t border-amber-200/80 pt-1 flex items-center justify-between">
                              <span>حد التوصيل المجاني (مجاناً 🚀):</span>
                              <span className="font-mono text-emerald-900 font-extrabold">{formatCurrency(deliveryConfig.freeDeliveryThreshold)}</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })()}
              </div>
            </div>
          )}

          {/* Form Fields for Branch Pickup */}
          {type === 'pickup' && (
            <div className="space-y-4 bg-slate-50 p-4 rounded-xl border border-slate-200/80">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-amber-600" />
                  اسم المستلم بالكامل
                </label>
                <input
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="أدخل اسم الشخص الذي سيستلم الطلب من الفرع"
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 text-right"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-amber-600" />
                  رقم جوال المستلم
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(normalizeArabicNumerals(e.target.value))}
                  placeholder="مثال: 0551234567"
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 text-right font-mono"
                  dir="ltr"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-bold py-3 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Check className="w-5 h-5" />
            <span>حفظ الخيار والمتابعة</span>
          </button>
        </form>
      </div>
    </div>
  );
};
