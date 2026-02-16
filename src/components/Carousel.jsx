import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

export default function Carousel() {
  const { t, i18n } = useTranslation();
  const [current, setCurrent] = useState(0);
  const isAr = i18n.language === "ar";

  const slides = [
    {
      title: t("slide1_title", "Healthcare at Your Doorstep"),
      desc: t("slide1_desc", "Get 20% off on your first order of vitamins."),
      bg: "bg-blue-600",
      img: "images/laptop.jpg",
    },
    {
      title: t("slide2_title", "Essential Care Products"),
      desc: t("slide2_desc", "Trusted by over 10,000+ happy customers."),
      bg: "bg-emerald-600",
      img: "images/germs.jpg",
    },
  ];

  useEffect(() => {
    const timer = setInterval(
      () => setCurrent((s) => (s === slides.length - 1 ? 0 : s + 1)),
      6000,
    );
    return () => clearInterval(timer);
  }, [slides.length]);

  // RTL Logic: In Arabic, the slider moves positive X, in English negative X
  const translateValue = isAr ? current * 100 : -(current * 100);

  return (
    <div className="relative h-[450px] md:h-[500px] w-full overflow-hidden rounded-[50px] mt-6 shadow-2xl shadow-blue-900/10">
      <div
        className="flex h-full transition-transform duration-1000 ease-out"
        style={{ transform: `translateX(${translateValue}%)` }}
      >
        {slides.map((s, i) => (
          <div
            key={i}
            className={`min-w-full h-full ${s.bg} flex flex-col md:flex-row items-center px-10 md:px-20 text-white gap-10`}
          >
            <div className="w-full md:w-1/2 space-y-6 text-center md:text-start mt-10 md:mt-0">
              <h1 className="text-4xl md:text-4xl font-black leading-[1.5] animate-in fade-in slide-in-from-bottom-4 duration-700">
                {s.title}
              </h1>
              <p className="text-lg md:text-xl opacity-90 font-medium animate-in fade-in slide-in-from-bottom-6 duration-1000">
                {s.desc}
              </p>
              <a href="/store">
                <button className="bg-white cursor-pointer text-slate-900 px-10 py-4 rounded-2xl font-black text-lg hover:bg-blue-50 transition active:scale-95 shadow-xl">
                  {t("buy_now", "Shop Now")}
                </button>
              </a>
            </div>

            <div className="w-full md:w-1/2 h-64 md:h-80 relative animate-in zoom-in-95 duration-1000">
              <img
                src={s.img}
                className="w-full h-full object-cover rounded-[40px] shadow-2xl border-4 border-white/10"
                alt="Healthcare banner"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Simplified Indicators (Navigation via clicks) */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 bg-black/10 backdrop-blur-md px-4 py-2 rounded-full">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2 transition-all duration-500 rounded-full ${
              current === i
                ? "w-10 bg-white"
                : "w-2 bg-white/40 hover:bg-white/60"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
