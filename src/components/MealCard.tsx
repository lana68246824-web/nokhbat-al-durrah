import React from 'react';
import { Star, Plus, Minus, MessageSquare, Check, Sparkles } from 'lucide-react';
import { Meal, MealReview } from '../types';
import { formatCurrency } from '../utils/numberUtils';

interface MealCardProps {
  meal: Meal;
  reviews: MealReview[];
  cartQuantity: number;
  onAddToCart: (meal: Meal) => void;
  onUpdateCartQuantity: (mealId: string, quantity: number) => void;
  onOpenReviews: (meal: Meal) => void;
  isDisabled: boolean;
}

export const MealCard: React.FC<MealCardProps> = ({
  meal,
  reviews,
  cartQuantity,
  onAddToCart,
  onUpdateCartQuantity,
  onOpenReviews,
  isDisabled
}) => {
  const mealReviews = reviews.filter(r => r.mealId === meal.id);
  const avgRating = mealReviews.length > 0
    ? (mealReviews.reduce((sum, r) => sum + r.rating, 0) / mealReviews.length).toFixed(1)
    : '5.0';

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-amber-200/70 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
      <div>
        {/* Meal Image Container */}
        <div className="relative aspect-video w-full overflow-hidden bg-amber-100">
          <img
            src={meal.imageUrl}
            alt={meal.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

          {/* Category Tag */}
          <span className="absolute top-3 right-3 bg-amber-950/80 backdrop-blur-md text-amber-200 text-xs font-bold px-2.5 py-1 rounded-lg border border-amber-600/40 shadow-sm">
            {meal.category}
          </span>

          {/* Rating Badge */}
          <button
            onClick={() => onOpenReviews(meal)}
            className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-md text-amber-950 text-xs font-bold px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-md hover:bg-amber-50 transition-colors cursor-pointer"
          >
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
            <span>{avgRating}</span>
            <span className="text-slate-400 font-normal">({mealReviews.length})</span>
          </button>

          {!meal.isAvailable && (
            <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-[2px] flex items-center justify-center">
              <span className="bg-rose-600 text-white font-bold px-3 py-1.5 rounded-lg text-xs shadow-lg">
                غير متوفر حالياً
              </span>
            </div>
          )}
        </div>

        {/* Content Details */}
        <div className="p-4 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-bold text-slate-800 text-base leading-snug font-['Tajawal',sans-serif] group-hover:text-amber-700 transition-colors">
              {meal.title}
            </h3>
          </div>

          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
            {meal.description}
          </p>
        </div>
      </div>

      {/* Footer Price & Actions */}
      <div className="p-4 pt-0 space-y-3">
        <div className="flex items-center justify-between border-t border-slate-100 pt-3">
          <div>
            <span className="text-[10px] text-slate-400 block font-medium">السعر</span>
            <span className="text-lg font-extrabold text-amber-900 font-mono">
              {formatCurrency(meal.price)}
            </span>
          </div>

          <button
            onClick={() => onOpenReviews(meal)}
            className="text-xs text-amber-700 hover:text-amber-900 font-medium flex items-center gap-1 bg-amber-50 hover:bg-amber-100 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>التقييمات</span>
          </button>
        </div>

        {/* Cart Controls */}
        {cartQuantity > 0 ? (
          <div className="flex items-center justify-between bg-amber-50 border border-amber-300 rounded-xl p-1">
            <button
              onClick={() => onUpdateCartQuantity(meal.id, cartQuantity + 1)}
              disabled={isDisabled || !meal.isAvailable}
              className="w-8 h-8 rounded-lg bg-amber-600 hover:bg-amber-700 text-white flex items-center justify-center font-bold transition-colors disabled:opacity-50 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
            <span className="font-bold text-amber-950 px-2 font-mono text-sm">
              {cartQuantity} بالسلّة
            </span>
            <button
              onClick={() => onUpdateCartQuantity(meal.id, cartQuantity - 1)}
              className="w-8 h-8 rounded-lg bg-amber-200 hover:bg-amber-300 text-amber-900 flex items-center justify-center font-bold transition-colors cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button
            onClick={() => onAddToCart(meal)}
            disabled={isDisabled || !meal.isAvailable}
            className="w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-bold py-2.5 px-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 text-xs sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98] cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>إضافة إلى السلة</span>
          </button>
        )}
      </div>
    </div>
  );
};
