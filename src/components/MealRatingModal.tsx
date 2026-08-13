import React, { useState } from 'react';
import { Star, X, Send, User, MessageSquare, AlertCircle } from 'lucide-react';
import { Meal, MealReview } from '../types';

interface MealRatingModalProps {
  meal: Meal | null;
  reviews: MealReview[];
  isOpen: boolean;
  onClose: () => void;
  onSubmitReview: (review: { mealId: string; userName: string; rating: number; comment: string }) => void;
}

export const MealRatingModal: React.FC<MealRatingModalProps> = ({
  meal,
  reviews,
  isOpen,
  onClose,
  onSubmitReview
}) => {
  const [userName, setUserName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [hoverRating, setHoverRating] = useState(0);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  if (!isOpen || !meal) return null;

  const mealReviews = reviews.filter(r => r.mealId === meal.id);
  const avgRating = mealReviews.length > 0
    ? (mealReviews.reduce((sum, r) => sum + r.rating, 0) / mealReviews.length).toFixed(1)
    : '5.0';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!userName.trim()) {
      setError('يرجى كتابة اسمك');
      return;
    }
    if (!comment.trim()) {
      setError('يرجى تعبئة نص التقييم والملاحظة');
      return;
    }

    onSubmitReview({
      mealId: meal.id,
      userName: userName.trim(),
      rating,
      comment: comment.trim()
    });

    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      setComment('');
      setUserName('');
      setRating(5);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-amber-950/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl border border-amber-200 max-w-lg w-full max-h-[90vh] flex flex-col overflow-hidden text-right">
        {/* Header */}
        <div className="bg-amber-950 text-amber-50 p-4 flex items-center justify-between border-b border-amber-800">
          <div className="flex items-center gap-3">
            <img src={meal.imageUrl} alt={meal.title} className="w-12 h-12 rounded-xl object-cover border border-amber-700" />
            <div>
              <h2 className="font-bold text-base text-amber-100">{meal.title}</h2>
              <div className="flex items-center gap-1.5 text-xs text-amber-300">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>متوسط التقييم: {avgRating} من 5</span>
                <span>({mealReviews.length} تقييمات)</span>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-amber-300 hover:text-white p-1.5 rounded-lg hover:bg-amber-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-5 overflow-y-auto space-y-6 flex-1">
          {/* Submit Rating Form */}
          <div className="bg-amber-50/80 p-4 rounded-xl border border-amber-200 space-y-3">
            <h3 className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
              <MessageSquare className="w-4 h-4 text-amber-700" />
              أضف تقييمك ورأيك لهذه الوجبة
            </h3>

            {success ? (
              <div className="bg-emerald-100 border border-emerald-300 text-emerald-800 p-3 rounded-xl text-xs font-bold text-center">
                شكراً لك! تم نشر تقييمك بنجاح.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                {error && (
                  <div className="bg-rose-50 border border-rose-200 text-rose-700 p-2.5 rounded-lg text-xs flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
                    <span>{error}</span>
                  </div>
                )}

                {/* Star selection */}
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">حدد عدد النجوم</label>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="p-1 focus:outline-none transition-transform hover:scale-125 cursor-pointer"
                      >
                        <Star
                          className={`w-7 h-7 ${
                            star <= (hoverRating || rating)
                              ? 'fill-amber-400 text-amber-500'
                              : 'text-slate-300'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="text-xs font-bold text-amber-900 mr-2">{rating} من 5 نجوم</span>
                  </div>
                </div>

                <div>
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    placeholder="اسمك الكريم"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="اكتب ملاحظاتك عن جودة الطعم، التقديم، والنظافة..."
                    rows={2}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-amber-700 hover:bg-amber-800 text-white font-bold py-2 px-3 rounded-lg text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>إرسال التقييم</span>
                </button>
              </form>
            )}
          </div>

          {/* Existing Reviews List */}
          <div>
            <h3 className="font-bold text-slate-800 text-sm mb-3">
              آراء ومراجعات الزبائن ({mealReviews.length})
            </h3>

            {mealReviews.length === 0 ? (
              <p className="text-xs text-slate-400 text-center py-6 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                لا توجد تقييمات لهذه الوجبة بعد. كن أول من يشارك رأيه!
              </p>
            ) : (
              <div className="space-y-3">
                {mealReviews.map((rev) => (
                  <div key={rev.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-amber-200 text-amber-900 flex items-center justify-center text-xs font-bold">
                          {rev.userName.charAt(0)}
                        </div>
                        <span className="font-bold text-xs text-slate-800">{rev.userName}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`w-3 h-3 ${s <= rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed font-normal">{rev.comment}</p>
                    <span className="text-[10px] text-slate-400 block font-mono">{rev.date}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
