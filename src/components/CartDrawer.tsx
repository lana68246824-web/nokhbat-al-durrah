import React, { useState } from 'react';
import { ShoppingBag, X, Trash2, Plus, Minus, Truck, Store, CheckCircle, ArrowRight, FileText, AlertTriangle, AlertCircle, Sparkles } from 'lucide-react';
import { CartItem, FulfillmentDetails, DeliveryConfig } from '../types';
import { formatCurrency } from '../utils/numberUtils';
import { getNeighborhoodRule, calculateEffectiveDeliveryFee } from '../utils/deliveryUtils';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  fulfillment: FulfillmentDetails | null;
  deliveryConfig: DeliveryConfig;
  onUpdateQuantity: (mealId: string, quantity: number) => void;
  onClearCart: () => void;
  onOpenFulfillmentModal: () => void;
  onCheckout: (notes: string) => void;
  isOpenStatus: { isOpen: boolean; reason?: string };
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  fulfillment,
  deliveryConfig,
  onUpdateQuantity,
  onClearCart,
  onOpenFulfillmentModal,
  onCheckout,
  isOpenStatus
}) => {
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.meal.price * item.quantity, 0);

  // Delivery Rule Calculation
  const neighborhoodRule = getNeighborhoodRule(fulfillment?.neighborhood, deliveryConfig);
  const { fee: deliveryFee, isFreeDelivery } = calculateEffectiveDeliveryFee(
    subtotal,
    fulfillment?.type,
    neighborhoodRule.deliveryFee,
    deliveryConfig
  );

  const total = subtotal + deliveryFee;
  const vatIncluded = subtotal * 0.15; // 15% VAT breakdown info

  // Limits
  const isDelivery = fulfillment?.type === 'delivery';
  const minOrderLimit = neighborhoodRule.minOrder;
  const freeDeliveryThreshold = deliveryConfig.freeDeliveryThreshold || 0;

  const isBelowMinOrder = isDelivery && subtotal < minOrderLimit;
  const isDeliveryBlocked = isDelivery && !neighborhoodRule.isDeliveryAvailable;
  const remainingForMinOrder = minOrderLimit - subtotal;
  const remainingForFreeDelivery = freeDeliveryThreshold - subtotal;

  const handleConfirmOrder = () => {
    if (!fulfillment) {
      onOpenFulfillmentModal();
      return;
    }

    if (isDeliveryBlocked || isBelowMinOrder) {
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      onCheckout(notes);
      setIsSubmitting(false);
      setNotes('');
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-amber-950/70 backdrop-blur-sm animate-fade-in">
      <div className="absolute inset-0 cursor-pointer" onClick={onClose} />

      <div className="fixed inset-y-0 left-0 max-w-full flex pl-10 max-w-md w-full">
        <div className="w-full bg-white shadow-2xl flex flex-col justify-between overflow-y-auto text-right">
          {/* Cart Header */}
          <div className="bg-amber-950 text-amber-50 p-4 flex items-center justify-between border-b border-amber-800">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-amber-400" />
              <h2 className="font-bold text-lg font-['Tajawal',sans-serif]">سلة الطلبات</h2>
              <span className="bg-amber-800 text-amber-200 text-xs px-2 py-0.5 rounded-full font-mono">
                {cart.reduce((s, i) => s + i.quantity, 0)} أصناف
              </span>
            </div>

            <button
              onClick={onClose}
              className="text-amber-300 hover:text-white p-1 rounded-lg hover:bg-amber-900 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="p-4 flex-1 overflow-y-auto space-y-4">
            {!isOpenStatus.isOpen && (
              <div className="bg-rose-50 border border-rose-200 text-rose-800 p-3 rounded-xl text-xs font-semibold">
                ⚠️ المطعم مغلق حالياً. لا يمكنك تقديم طلبات جديدة حتى إعادة الفتح.
              </div>
            )}

            {/* Fulfillment Status Banner */}
            <div className="bg-amber-50 border border-amber-200 p-3.5 rounded-xl flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs">
                  {fulfillment?.type === 'delivery' ? (
                    <>
                      <Truck className="w-4 h-4 text-emerald-600 shrink-0" />
                      <div>
                        <span className="font-bold text-slate-800">توصيل للعنوان: </span>
                        <span className="text-amber-900 font-semibold">{fulfillment.neighborhood}</span>
                        <p className="text-[10px] text-slate-500">الجوال: {fulfillment.phone}</p>
                      </div>
                    </>
                  ) : fulfillment?.type === 'pickup' ? (
                    <>
                      <Store className="w-4 h-4 text-amber-600 shrink-0" />
                      <div>
                        <span className="font-bold text-slate-800">استلام من الفرع: </span>
                        <span className="text-amber-900 font-semibold">{fulfillment.recipientName}</span>
                        <p className="text-[10px] text-slate-500">الجوال: {fulfillment.phone}</p>
                      </div>
                    </>
                  ) : (
                    <span className="text-amber-900 font-bold">لم تكتمل بيانات التوصيل/الاستلام بعد</span>
                  )}
                </div>

                <button
                  onClick={onOpenFulfillmentModal}
                  className="text-xs bg-amber-200 hover:bg-amber-300 text-amber-950 font-bold px-2.5 py-1 rounded-lg transition-colors cursor-pointer shrink-0"
                >
                  تغيير
                </button>
              </div>

              {/* Delivery Rules Info Badges */}
              {isDelivery && (
                <div className="pt-2 border-t border-amber-200/70 space-y-1.5 text-[11px] text-amber-950">
                  <div className="flex items-center justify-between font-bold">
                    <span>الحد الأدنى للطلب ({neighborhoodRule.matchedRuleName || fulfillment?.neighborhood || 'العام'}):</span>
                    <span className="font-mono text-amber-900 font-extrabold">{formatCurrency(minOrderLimit)}</span>
                  </div>

                  {freeDeliveryThreshold > 0 && (
                    <div className="flex items-center justify-between font-bold text-emerald-900">
                      <span className="flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-emerald-600 shrink-0" />
                        حد التوصيل المجاني:
                      </span>
                      <span className="font-mono font-extrabold">{formatCurrency(freeDeliveryThreshold)}</span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Free Delivery Progress Bar */}
            {isDelivery && freeDeliveryThreshold > 0 && cart.length > 0 && (
              <div className={`p-3 rounded-xl border text-xs space-y-1.5 ${
                isFreeDelivery
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                  : 'bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200 text-slate-800'
              }`}>
                <div className="flex items-center justify-between font-bold">
                  {isFreeDelivery ? (
                    <span className="flex items-center gap-1.5 text-emerald-800">
                      <Sparkles className="w-4 h-4 text-emerald-600 animate-bounce" />
                      🎉 مبروك! طلبك تجاوز {formatCurrency(freeDeliveryThreshold)} وحصلت على توصيل مجاني!
                    </span>
                  ) : (
                    <>
                      <span>متبقي للحصول على توصيل مجاني:</span>
                      <span className="font-mono text-amber-900 font-extrabold">{formatCurrency(remainingForFreeDelivery)}</span>
                    </>
                  )}
                </div>

                {!isFreeDelivery && (
                  <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-emerald-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${Math.min(100, Math.max(0, (subtotal / freeDeliveryThreshold) * 100))}%` }}
                    />
                  </div>
                )}
              </div>
            )}

            {cart.length === 0 ? (
              <div className="text-center py-16 space-y-3">
                <ShoppingBag className="w-16 h-16 text-slate-300 mx-auto" />
                <p className="text-slate-500 font-bold text-sm">السلة فارغة حالياً</p>
                <p className="text-xs text-slate-400">تصفح المنيو وأضف وجباتك المفضلة</p>
              </div>
            ) : (
              <div className="space-y-3">
                {cart.map(({ meal, quantity }) => (
                  <div
                    key={meal.id}
                    className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200 gap-3"
                  >
                    <img
                      src={meal.imageUrl}
                      alt={meal.title}
                      className="w-14 h-14 rounded-lg object-cover shrink-0 border border-slate-200"
                    />

                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-xs text-slate-800 truncate">{meal.title}</h4>
                      <p className="text-xs text-amber-900 font-bold font-mono mt-0.5">
                        {formatCurrency(meal.price * quantity)}
                      </p>
                    </div>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-1.5 bg-white border border-slate-300 rounded-lg p-1 shrink-0">
                      <button
                        onClick={() => onUpdateQuantity(meal.id, quantity + 1)}
                        className="w-6 h-6 rounded bg-amber-100 hover:bg-amber-200 text-amber-900 flex items-center justify-center font-bold text-xs cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold font-mono px-1">{quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(meal.id, quantity - 1)}
                        className="w-6 h-6 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-xs cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}

                {/* Notes Input */}
                <div className="pt-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5 text-amber-700" />
                    ملاحظات خاصة بالطلب (اختياري)
                  </label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="مثال: بدون فلفل، زيادة كاتشب، تفعيل الاتصال عند الوصول..."
                    rows={2}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Bill Calculation & Checkout Footer */}
          {cart.length > 0 && (
            <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-3">
              {/* Detailed Bill Breakdown */}
              <div className="space-y-1.5 text-xs text-slate-600 bg-white p-3 rounded-xl border border-slate-200">
                <div className="flex justify-between">
                  <span>مجموع الوجبات:</span>
                  <span className="font-mono font-bold text-slate-800">{formatCurrency(subtotal)}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span>رسوم التوصيل:</span>
                  <span className="font-mono font-bold">
                    {fulfillment?.type === 'delivery' ? (
                      isFreeDelivery ? (
                        <span className="text-emerald-700 font-extrabold bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                          مجاناً 🎉
                        </span>
                      ) : (
                        <span className="text-slate-800">{formatCurrency(deliveryFee)}</span>
                      )
                    ) : (
                      <span className="text-slate-500">0.00 ر.س (استلام فرع)</span>
                    )}
                  </span>
                </div>

                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>ملاحظة: السعر يشمل ضريبة القيمة المضافة (15%):</span>
                  <span className="font-mono">{formatCurrency(vatIncluded)}</span>
                </div>

                <div className="border-t border-slate-200 pt-2 mt-2 flex justify-between text-base font-extrabold text-amber-950">
                  <span>المجموع النهائي:</span>
                  <span className="font-mono text-amber-800 text-lg">{formatCurrency(total)}</span>
                </div>
              </div>

              {/* Delivery Minimum Order Warning Banner */}
              {isDeliveryBlocked && (
                <div className="bg-rose-50 border border-rose-300 text-rose-800 p-3 rounded-xl text-xs space-y-1">
                  <div className="flex items-center gap-1.5 font-bold">
                    <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                    <span>التوصيل متوقف لهذا الحي</span>
                  </div>
                  <p className="text-[11px] text-rose-700 leading-relaxed font-semibold">
                    عذراً، التوصيل متوقف حالياً لـ ({neighborhoodRule.matchedRuleName || fulfillment?.neighborhood}) بقرار من إدارة المطعم.
                  </p>
                </div>
              )}

              {isBelowMinOrder && !isDeliveryBlocked && (
                <div className="bg-amber-50 border border-amber-300 text-amber-900 p-3 rounded-xl text-xs space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-amber-800">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>الطلب أقل من الحد الأدنى للطلب</span>
                  </div>
                  <p className="text-[11px] text-amber-900 leading-relaxed font-semibold">
                    الحد الأدنى لطلب التوصيل هو <strong className="font-mono">{formatCurrency(minOrderLimit)}</strong>. يرجى إضافة وجبات بقيمة <strong className="font-mono text-amber-800">{formatCurrency(remainingForMinOrder)}</strong> إضافية للتمكن من إتمام الطلب.
                  </p>
                </div>
              )}

              {/* Checkout Button */}
              <button
                onClick={handleConfirmOrder}
                disabled={!isOpenStatus.isOpen || isSubmitting || isBelowMinOrder || isDeliveryBlocked}
                className="w-full bg-gradient-to-r from-amber-600 via-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-bold py-3 px-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                <CheckCircle className="w-5 h-5 text-amber-200" />
                <span>
                  {isSubmitting
                    ? 'جاري تسجيل الطلب...'
                    : isDeliveryBlocked
                    ? 'التوصيل متوقف لهذا الحي'
                    : isBelowMinOrder
                    ? `أضف وجبات بقيمة ${formatCurrency(remainingForMinOrder)} إضافية`
                    : 'تأكيد وإرسال الطلب'}
                </span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
