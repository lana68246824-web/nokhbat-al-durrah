import React from 'react';
import { X, Clock, CheckCircle2, Truck, Store, AlertCircle, ShoppingBag, MessageSquare } from 'lucide-react';
import { Order, OrderStatus } from '../types';
import { formatCurrency } from '../utils/numberUtils';
import { getAdminWhatsAppUrl } from '../utils/notificationUtils';

interface CustomerOrdersModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
  adminPhone?: string;
}

export const CustomerOrdersModal: React.FC<CustomerOrdersModalProps> = ({
  isOpen,
  onClose,
  orders,
  adminPhone = '0551565085'
}) => {
  if (!isOpen) return null;

  const getStatusBadge = (status: OrderStatus, type: Order['fulfillmentType']) => {
    switch (status) {
      case 'pending':
        return <span className="bg-amber-100 text-amber-900 border border-amber-300 px-2.5 py-1 rounded-full text-xs font-bold">بانتظار التأكيد</span>;
      case 'preparing':
        return <span className="bg-blue-100 text-blue-900 border border-blue-300 px-2.5 py-1 rounded-full text-xs font-bold animate-pulse">جاري التحضير بالمطبخ 🍳</span>;
      case 'ready_for_pickup':
        return <span className="bg-emerald-100 text-emerald-900 border border-emerald-300 px-2.5 py-1 rounded-full text-xs font-bold">جاهز للاستلام من الفرع 🛍️</span>;
      case 'ready_for_delivery':
        return <span className="bg-emerald-100 text-emerald-900 border border-emerald-300 px-2.5 py-1 rounded-full text-xs font-bold">خرج للتوصيل مع المندوب 🛵</span>;
      case 'completed':
        return <span className="bg-slate-100 text-slate-700 border border-slate-300 px-2.5 py-1 rounded-full text-xs font-bold">تم التسليم بنجاح</span>;
      case 'cancelled':
        return <span className="bg-rose-100 text-rose-800 border border-rose-300 px-2.5 py-1 rounded-full text-xs font-bold">تم إلغاء الطلب</span>;
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-amber-950/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl border border-amber-200 max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden text-right">
        <div className="bg-amber-950 text-amber-50 p-4 flex items-center justify-between border-b border-amber-800">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-amber-400" />
            <h2 className="font-bold text-lg font-['Tajawal',sans-serif]">سجل ومتابعة طلباتي</h2>
          </div>
          <button
            onClick={onClose}
            className="text-amber-300 hover:text-white p-1 rounded-lg hover:bg-amber-900 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-4 flex-1">
          {orders.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto" />
              <p className="text-slate-500 font-bold text-sm">لم تقم بتقديم أي طلبات بعد</p>
            </div>
          ) : (
            orders.map((ord) => (
              <div key={ord.id} className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-3 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
                  <div>
                    <span className="font-bold text-sm text-slate-800 font-mono">{ord.id}</span>
                    <span className="text-[11px] text-slate-400 block">{new Date(ord.createdAt).toLocaleString('ar-SA')}</span>
                  </div>
                  <div>{getStatusBadge(ord.status, ord.fulfillmentType)}</div>
                </div>

                {/* Items */}
                <div className="space-y-1">
                  {ord.items.map((it, idx) => (
                    <div key={idx} className="flex justify-between text-xs text-slate-700">
                      <span>• {it.meal.title} x {it.quantity}</span>
                      <span className="font-mono font-bold">{formatCurrency(it.meal.price * it.quantity)}</span>
                    </div>
                  ))}
                </div>

                {/* Details */}
                <div className="flex flex-wrap items-center justify-between pt-2 border-t border-slate-200 text-xs text-slate-600 gap-2">
                  <div className="flex items-center gap-2">
                    {ord.fulfillmentType === 'delivery' ? (
                      <span className="flex items-center gap-1 text-emerald-700 font-bold">
                        <Truck className="w-3.5 h-3.5" /> توصيل حي: {ord.neighborhood}
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-amber-700 font-bold">
                        <Store className="w-3.5 h-3.5" /> استلام فرع - المستلم: {ord.recipientName}
                      </span>
                    )}
                  </div>
                  <div className="font-extrabold text-amber-950 font-mono text-sm">
                    المجموع: {formatCurrency(ord.total)}
                  </div>
                </div>

                {/* WhatsApp Admin Notification Action */}
                <a
                  href={getAdminWhatsAppUrl(ord, adminPhone)}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-200" />
                  <span>📱 إرسال إشعار الطلب للواتساب الإدارة</span>
                </a>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
