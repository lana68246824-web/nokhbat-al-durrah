import React, { useState } from 'react';
import { Search, Utensils, ShoppingBag, Sparkles, Filter } from 'lucide-react';
import { Meal, MealReview, CartItem, FulfillmentDetails, PromoBannerConfig } from '../types';
import { MealCard } from './MealCard';
import { PromoBannerView } from './PromoBannerView';
import { formatCurrency } from '../utils/numberUtils';

interface CustomerViewProps {
  meals: Meal[];
  categories: string[];
  reviews: MealReview[];
  cart: CartItem[];
  fulfillment: FulfillmentDetails | null;
  promoBanner: PromoBannerConfig;
  isOpenStatus: { isOpen: boolean; reason?: string };
  onAddToCart: (meal: Meal) => void;
  onUpdateCartQuantity: (mealId: string, quantity: number) => void;
  onOpenReviews: (meal: Meal) => void;
  onOpenCart: () => void;
  onOpenFulfillmentModal: () => void;
}

export const CustomerView: React.FC<CustomerViewProps> = ({
  meals,
  categories,
  reviews,
  cart,
  fulfillment,
  promoBanner,
  isOpenStatus,
  onAddToCart,
  onUpdateCartQuantity,
  onOpenReviews,
  onOpenCart,
  onOpenFulfillmentModal
}) => {
  const [selectedCategory, setSelectedCategory] = useState('الكل');
  const [searchQuery, setSearchQuery] = useState('');

  const displayCategories = ['الكل', ...categories];

  const cartTotalItems = cart.reduce((s, i) => s + i.quantity, 0);
  const cartSubtotal = cart.reduce((s, i) => s + i.meal.price * i.quantity, 0);

  const filteredMeals = meals.filter(meal => {
    const matchesCategory = selectedCategory === 'الكل' || meal.category === selectedCategory;
    const matchesSearch = meal.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          meal.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-amber-50/40 pb-28">
      {/* Promo Banner */}
      <PromoBannerView promo={promoBanner} />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Search & Categories Navigation */}
        <div className="space-y-4">
          {/* Search Bar */}
          <div className="relative max-w-xl mx-auto">
            <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-amber-700">
              <Search className="w-5 h-5" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن وجبتك المفضلة (مشويات، مكبوس، مقبلات...)"
              className="w-full pr-11 pl-4 py-3 bg-white border border-amber-200 rounded-2xl shadow-sm text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 font-['Cairo',sans-serif] text-right"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-xs text-slate-400 hover:text-slate-600"
              >
                مسح
              </button>
            )}
          </div>

          {/* Categories Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none justify-start sm:justify-center">
            {displayCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-amber-900 text-amber-100 shadow-md scale-105'
                    : 'bg-white text-slate-700 border border-amber-200/80 hover:bg-amber-50 hover:border-amber-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Meals Menu Grid */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-extrabold text-slate-800 font-['Tajawal',sans-serif] flex items-center gap-2">
              <Utensils className="w-5 h-5 text-amber-700" />
              <span>{selectedCategory === 'الكل' ? 'جميع المأكولات والوجبات' : selectedCategory}</span>
              <span className="text-xs text-slate-400 font-normal">({filteredMeals.length} أصناف)</span>
            </h2>
          </div>

          {filteredMeals.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-amber-200 shadow-sm space-y-3">
              <Utensils className="w-12 h-12 text-amber-300 mx-auto" />
              <p className="font-bold text-slate-700 text-base">لم يتم العثور على وجبات مطابقة</p>
              <p className="text-xs text-slate-400">جرّب البحث باسم أكلة أخرى أو تصفح قسم آخر</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filteredMeals.map((meal) => {
                const itemInCart = cart.find(i => i.meal.id === meal.id);
                return (
                  <MealCard
                    key={meal.id}
                    meal={meal}
                    reviews={reviews}
                    cartQuantity={itemInCart ? itemInCart.quantity : 0}
                    onAddToCart={onAddToCart}
                    onUpdateCartQuantity={onUpdateCartQuantity}
                    onOpenReviews={onOpenReviews}
                    isDisabled={!isOpenStatus.isOpen}
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Floating Sticky Mobile Cart Bar */}
      {cartTotalItems > 0 && (
        <div className="fixed bottom-4 inset-x-4 z-20 max-w-lg mx-auto sm:hidden animate-bounce-short">
          <button
            onClick={onOpenCart}
            className="w-full bg-gradient-to-r from-amber-600 to-amber-800 text-white font-extrabold py-3.5 px-5 rounded-2xl shadow-2xl flex items-center justify-between border-2 border-amber-400 cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <span className="bg-amber-950 text-amber-300 text-xs px-2.5 py-1 rounded-full font-mono">
                {cartTotalItems} أصناف
              </span>
              <span className="text-sm font-['Tajawal',sans-serif]">عرض سلة الطلبات</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-mono text-base font-black text-amber-200">{formatCurrency(cartSubtotal)}</span>
              <ShoppingBag className="w-5 h-5 text-amber-200" />
            </div>
          </button>
        </div>
      )}
    </main>
  );
};
