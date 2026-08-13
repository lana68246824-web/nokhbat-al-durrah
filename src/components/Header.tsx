import React from 'react';
import { ShoppingBag, Shield, Truck, Store, MapPin, User, Clock, UtensilsCrossed } from 'lucide-react';
import { FulfillmentDetails, CartItem } from '../types';
import { formatCurrency } from '../utils/numberUtils';

interface HeaderProps {
  fulfillment: FulfillmentDetails | null;
  onOpenFulfillmentModal: () => void;
  cart: CartItem[];
  onOpenCart: () => void;
  onOpenAdminLogin: () => void;
  onOpenOrdersHistory: () => void;
  orderCount: number;
  isOpenStatus: { isOpen: boolean; reason?: string };
}

export const Header: React.FC<HeaderProps> = ({
  fulfillment,
  onOpenFulfillmentModal,
  cart,
  onOpenCart,
  onOpenAdminLogin,
  onOpenOrdersHistory,
  orderCount,
  isOpenStatus
}) => {
  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.meal.price * item.quantity, 0);

  return (
    <header className="sticky top-0 z-30 bg-amber-950 text-amber-50 shadow-lg border-b border-amber-800/60 backdrop-blur-md">
      {/* Top micro-bar for status */}
      <div className="bg-amber-900/90 text-amber-200 text-xs px-4 py-1.5 flex flex-wrap justify-between items-center border-b border-amber-800/40">
        <div className="flex items-center gap-2">
          <span className={`inline-block w-2 h-2 rounded-full ${isOpenStatus.isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-rose-500'}`} />
          <span>
            {isOpenStatus.isOpen ? 'المطعم مفتوح الآن واستقبال الطلبات متاح' : 'المطعم مغلق حالياً'}
          </span>
        </div>

        <div className="flex items-center gap-4 text-xs font-medium">
          {orderCount > 0 && (
            <button
              onClick={onOpenOrdersHistory}
              className="text-amber-300 hover:text-amber-100 flex items-center gap-1 transition-colors underline underline-offset-4 cursor-pointer"
            >
              <Clock className="w-3.5 h-3.5" />
              <span>متابعة طلباتي ({orderCount})</span>
            </button>
          )}

          <button
            onClick={onOpenAdminLogin}
            className="flex items-center gap-1.5 bg-amber-800/80 hover:bg-amber-700 text-amber-100 px-2.5 py-0.5 rounded-full border border-amber-600/50 transition-all text-xs font-semibold hover:shadow-md cursor-pointer"
            id="admin-login-button"
          >
            <Shield className="w-3.5 h-3.5 text-amber-300" />
            <span>دخول الإدارة</span>
          </button>
        </div>
      </div>

      {/* Main Header Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
        {/* Brand / Logo */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-tr from-amber-600 via-amber-500 to-yellow-400 p-0.5 shadow-md flex items-center justify-center shrink-0">
            <div className="w-full h-full bg-amber-950 rounded-[14px] flex items-center justify-center text-amber-400">
              <UtensilsCrossed className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>
          </div>
          <div>
            <h1 className="text-lg sm:text-2xl font-extrabold tracking-tight text-amber-100 font-['Tajawal',sans-serif]">
              مطعم نخبة الدرة
            </h1>
            <p className="text-xs text-amber-300/80 font-medium hidden sm:block">
              أرقام الطعم الفاخر والمأكولات الشرقية الأصيلة
            </p>
          </div>
        </div>

        {/* Fulfillment Choice Indicator & Cart */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Fulfillment details pill */}
          <button
            onClick={onOpenFulfillmentModal}
            className="flex items-center gap-2 bg-amber-900/60 hover:bg-amber-900/90 text-amber-100 px-3 py-2 rounded-xl border border-amber-700/60 transition-all text-xs sm:text-sm cursor-pointer shadow-inner"
            title="تعديل خيار التوصيل أو الاستلام"
          >
            {fulfillment?.type === 'delivery' ? (
              <div className="flex items-center gap-1.5 text-amber-300">
                <Truck className="w-4 h-4 shrink-0 text-emerald-400" />
                <span className="font-semibold hidden xs:inline">توصيل:</span>
                <span className="max-w-[100px] sm:max-w-[140px] truncate font-bold text-amber-100">
                  {fulfillment.neighborhood || 'حدد الحي'}
                </span>
              </div>
            ) : fulfillment?.type === 'pickup' ? (
              <div className="flex items-center gap-1.5 text-amber-300">
                <Store className="w-4 h-4 shrink-0 text-amber-400" />
                <span className="font-semibold hidden xs:inline">استلام:</span>
                <span className="max-w-[100px] sm:max-w-[140px] truncate font-bold text-amber-100">
                  {fulfillment.recipientName || 'اسم المستلم'}
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 text-amber-300 font-bold">
                <MapPin className="w-4 h-4 text-amber-400 animate-bounce" />
                <span>اختر توصيل / استلام</span>
              </div>
            )}
            <span className="bg-amber-800 text-amber-200 text-[10px] px-2 py-0.5 rounded-md border border-amber-600/40 mr-1">
              تغيير
            </span>
          </button>

          {/* Cart Button */}
          <button
            onClick={onOpenCart}
            className="relative flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-amber-950 font-bold px-3.5 py-2 rounded-xl transition-all shadow-md active:scale-95 cursor-pointer"
            id="cart-button"
          >
            <ShoppingBag className="w-5 h-5 text-amber-950" />
            <div className="flex flex-col items-start leading-tight text-right hidden sm:flex">
              <span className="text-[11px] opacity-90">سلة الطلبات</span>
              <span className="text-xs font-black">{formatCurrency(cartSubtotal)}</span>
            </div>
            {cartItemsCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-rose-600 text-white font-black text-xs w-5 h-5 rounded-full flex items-center justify-center border-2 border-amber-950 shadow-md animate-scale">
                {cartItemsCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
