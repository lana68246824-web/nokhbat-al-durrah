import React from 'react';
import { Sparkles, Megaphone } from 'lucide-react';
import { PromoBannerConfig } from '../types';

interface PromoBannerViewProps {
  promo: PromoBannerConfig;
}

export const PromoBannerView: React.FC<PromoBannerViewProps> = ({ promo }) => {
  if (!promo || !promo.isEnabled) return null;

  return (
    <div className="bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 text-amber-950 px-4 py-3 shadow-md relative overflow-hidden border-b border-amber-400/50">
      <div className="absolute -right-8 -top-8 w-24 h-24 bg-white/20 rounded-full blur-xl pointer-events-none" />
      <div className="absolute -left-8 -bottom-8 w-24 h-24 bg-amber-900/20 rounded-full blur-xl pointer-events-none" />

      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 relative z-10">
        <div className="flex items-center gap-3 sm:gap-4 flex-1">
          {promo.imageUrl ? (
            <div className="relative shrink-0">
              <img
                src={promo.imageUrl}
                alt={promo.title}
                className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl object-cover border-2 border-amber-200/80 shadow-md"
                referrerPolicy="no-referrer"
              />
            </div>
          ) : (
            <div className="bg-amber-950/10 p-2.5 rounded-xl shrink-0">
              <Megaphone className="w-5 h-5 text-amber-950 animate-bounce" />
            </div>
          )}

          <div className="space-y-0.5">
            <h2 className="text-sm sm:text-base font-extrabold tracking-tight text-amber-950 font-['Tajawal',sans-serif] flex items-center gap-1.5">
              <span>{promo.title}</span>
              <Sparkles className="w-4 h-4 text-amber-900 shrink-0 inline-block" />
            </h2>
            <p className="text-xs sm:text-sm text-amber-900 font-semibold leading-relaxed">
              {promo.subtitle}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
