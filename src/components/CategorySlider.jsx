import React, { useMemo } from "react";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";

const categoryStyles = {
  "Pain Relief": {
    phraseKey: "pain_relief_phrase",
    color: "bg-red-600",
    accent: "text-red-100",
  },
  "Supplements": {
    phraseKey: "supplements_phrase",
    color: "bg-blue-600",
    accent: "text-blue-100",
  },
  "First Aid": {
    phraseKey: "first_aid_phrase",
    color: "bg-green-600",
    accent: "text-green-100",
  },
  "Personal Care": {
    phraseKey: "personal_care_phrase",
    color: "bg-purple-600",
    accent: "text-purple-100",
  },
  "Baby Care": {
    phraseKey: "baby_care_phrase",
    color: "bg-orange-500",
    accent: "text-orange-100",
  },
  "default": {
    phraseKey: "default_phrase",
    color: "bg-slate-900",
    accent: "text-slate-100",
  }
};

export default function CategorySlider({
  products,
  categories,
  currentIndex,
  onPrev,
  onNext,
  addToCart
}) {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";

  const currentCategoryKey = categories[currentIndex] || "default";
  const style = categoryStyles[currentCategoryKey] || categoryStyles.default;

  const displayedProducts = useMemo(() => {
    return [...products]
      .sort(() => Math.random() - 0.5)
      .slice(0, 4);
  }, [products]);

  return (
    <div className="overflow-hidden py-4">
      <section
        key={currentIndex}
        className={`${style.color} rounded-[50px] p-8 md:p-12 shadow-2xl transition-all duration-700
        animate-in fade-in ${isAr ? 'slide-in-from-left-20' : 'slide-in-from-right-20'} zoom-in-95`}
      >
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
          <div>
            {/* Reduced from text-sm to text-[11px] / text-xs */}
            <div className={`flex items-center gap-2 ${style.accent} font-bold mb-1 uppercase tracking-[0.15em] text-[18px] md:text-md opacity-90`}>
              <Sparkles size={22} />
              {displayedProducts.length > 0
                ? (isAr ? displayedProducts[0].category_ar : displayedProducts[0].category_en)
                : t(currentCategoryKey)
              }
            </div>
            {/* Reduced from 4xl to 3xl */}
            <h2 className="text-2xl md:text-3xl font-black text-white leading-tight tracking-tight">
              {t(style.phraseKey)}
            </h2>
          </div>

          <div className="flex gap-3">
            <button
              onClick={isAr ? onNext : onPrev}
              className="p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all border border-white/20 backdrop-blur-md"
            >
              <ChevronLeft size={20} className="rtl:rotate-180" />
            </button>
            <button
              onClick={isAr ? onPrev : onNext}
              className="p-3 rounded-full bg-white text-slate-900 hover:scale-110 transition-all shadow-xl"
            >
              <ChevronRight size={20} className="rtl:rotate-180" />
            </button>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {displayedProducts.map((product, i) => (
            <div
              key={product.id}
              style={{ animationDelay: `${i * 150}ms` }}
              className="group bg-white/25 backdrop-blur-xl border border-white/20 p-5 rounded-[35px]
              hover:bg-white/35 transition-all duration-500 animate-in fade-in slide-in-from-bottom-6 shadow-xl"
            >
              <div className="h-40 bg-white rounded-3xl mb-4 p-4 flex items-center justify-center shadow-md group-hover:scale-[1.02] transition-transform">
                <img
                  src={product.image}
                  className="max-h-full object-contain"
                  alt={isAr ? product.name_ar : product.name_en}
                />
              </div>

              {/* Reduced from text-lg to text-base */}
              <h4 className="text-white font-bold text-base truncate mb-0.5">
                {isAr ? product.name_ar : product.name_en}
              </h4>

              {/* Reduced from text-xl to text-lg */}
              <p className={`${style.accent} font-black mb-4 text-lg tracking-tight`}>
                ${product.price}
              </p>

              <button
                onClick={() => addToCart(product)}
                className="w-full py-3 bg-white text-slate-900 rounded-2xl font-bold text-sm shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                {t('buy_now')}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
