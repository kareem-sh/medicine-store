import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";

// Components
import Carousel from "../components/Carousel";
import CategorySlider from "../components/CategorySlider";

// Context & Hooks
import { useCart } from "../context/CartContext";
import { useProducts } from "../hooks/useProducts";

// Import banner images
const painReliefImage = "/images/pain-relife.jpg";
const supplementsImage = "/images/Supplement.jpeg";
const firstAidImage = "/images/First-Aid.jpeg";
const personalCareImage = "/images/SkinCare.jpeg";
const pharmacistBannerImage = "/images/homepag.jpg";

export default function Home() {
  const { t, i18n } = useTranslation();
  const { addToCart, canAddToCart } = useCart();
  const { products: allProducts, isLoading } = useProducts();

  const [currentCategoryIndex, setCurrentCategoryIndex] = useState(0);

  const isAr = i18n.language === "ar";

  // Derived state - compute bestSellers directly from allProducts
  const bestSellers = allProducts.slice(0, 8);

  // 1. Banner categories mapped to English keys for logic and t() for display
  const bannerCategories = [
    {
      name: t("pain_relief"),
      key: "Pain Relief",
      image: painReliefImage,
      color: "from-red-500/20 to-red-600/40",
    },
    {
      name: t("supplements"),
      key: "Supplements",
      image: supplementsImage,
      color: "from-blue-500/20 to-blue-600/40",
    },
    {
      name: t("first_aid"),
      key: "First Aid",
      image: firstAidImage,
      color: "from-green-500/20 to-green-600/40",
    },
    {
      name: t("personal_care"),
      key: "Personal Care",
      image: personalCareImage,
      color: "from-purple-500/20 to-purple-600/40",
    },
  ];

  // 2. Logic for the Dynamic Category Slider using category_en as the unique key
  const availableCategories = [
    ...new Set(allProducts.map((p) => p.category_en)),
  ];
  const currentCategoryKey = availableCategories[currentCategoryIndex];
  const sliderProducts = allProducts.filter(
    (p) => p.category_en === currentCategoryKey,
  );

  const handleAddToCart = (product) => {
    // Check if product is out of stock
    if (product.quantity === 0) {
      const productName = isAr ? product.name_ar : product.name_en;
      toast.error(`${productName} ${t("out_of_stock") || "is out of stock"}`, {
        icon: "⚠️",
        style: {
          borderRadius: "16px",
          background: "#ef4444",
          color: "#fff",
          fontFamily: "Alexandria, sans-serif",
        },
      });
      return;
    }

    // Check if can add to cart
    if (!canAddToCart(product.id, 1)) {
      const productName = isAr ? product.name_ar : product.name_en;
      toast.error(
        `${t("max_quantity_reached") || "Maximum quantity reached for"} ${productName}`,
        {
          icon: "📦",
          style: {
            borderRadius: "16px",
            background: "#f59e0b",
            color: "#fff",
            fontFamily: "Alexandria, sans-serif",
          },
        },
      );
      return;
    }

    const added = addToCart(product);
    if (added) {
      const productName = isAr ? product.name_ar : product.name_en;
      toast.success(`${productName} ${t("cart_added")}`, {
        icon: "🛒",
        style: {
          borderRadius: "16px",
          background: "#1e293b",
          color: "#fff",
          fontFamily: "Alexandria, sans-serif",
        },
      });
    }
  };

  useEffect(() => {
    if (availableCategories.length === 0) return;
    const interval = setInterval(() => {
      setCurrentCategoryIndex((prev) =>
        prev === availableCategories.length - 1 ? 0 : prev + 1,
      );
    }, 5000);
    return () => clearInterval(interval);
  }, [availableCategories.length]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-24 pb-24 animate-in fade-in duration-700">
      <Carousel />

      {/* 2. Top Banner Categories Section */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
              {t("shop_by_category")}
            </h2>
            <p className="text-slate-500 font-medium mt-1 text-sm md:text-base">
              {t("select_department")}
            </p>
          </div>
          <Link
            to="/store"
            className="text-blue-600 font-bold text-sm md:text-base flex items-center gap-1 hover:underline group"
          >
            {t("view_all")}{" "}
            <ArrowRight
              size={18}
              className="rtl:rotate-180 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform"
            />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bannerCategories.map((cat) => (
            <Link
              key={cat.key}
              to={`/store?category=${encodeURIComponent(cat.key)}`}
              className="group relative h-52 rounded-[40px] overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-500"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition duration-700"
              />
              <div
                className={`absolute inset-0 bg-gradient-to-b ${cat.color} group-hover:opacity-90 transition-opacity`}
              />

              <div className="absolute inset-0 flex items-center justify-center px-4">
                <span className="bg-white/95 backdrop-blur-md px-6 py-2.5 rounded-full font-bold text-slate-800 shadow-lg group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 text-sm md:text-base tracking-tight text-center">
                  {cat.name}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Category Slider */}
      <div className="max-w-7xl mx-auto px-4">
        <CategorySlider
          products={sliderProducts}
          categories={availableCategories}
          currentIndex={currentCategoryIndex}
          onPrev={() =>
            setCurrentCategoryIndex((prev) =>
              prev === 0 ? availableCategories.length - 1 : prev - 1,
            )
          }
          onNext={() =>
            setCurrentCategoryIndex((prev) =>
              prev === availableCategories.length - 1 ? 0 : prev + 1,
            )
          }
          addToCart={handleAddToCart}
        />
      </div>

      {/* 4. Pharmacist Banner */}
      <section className="max-w-7xl mx-auto px-4">
        <Link to="/pharmacists">
          <div className="relative h-80 md:h-128 rounded-[60px] overflow-hidden group shadow-2xl shadow-blue-500/10">
            <img
              src={pharmacistBannerImage}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-1000"
              alt="pharmacist advice"
            />
            <div
              className={`absolute inset-0 flex items-center ${isAr ? "bg-gradient-to-l from-blue-950 via-blue-900/60 to-transparent" : "bg-gradient-to-r from-blue-950 via-blue-900/60 to-transparent"}`}
            >
              <div className="p-10 md:p-20 max-w-2xl space-y-6">
                <div className="flex items-center gap-2 text-blue-400 font-normal uppercase tracking-[0.2em] text-sm md:text-lg">
                  <Sparkles size={26} /> {t("certified_experts")}
                </div>
                <h2 className="text-4xl md:text-5xl font-black text-white leading-[1.5]">
                  {t("need_advice")} <br />
                  <span className="text-blue-400">{t("consult_doctors")}</span>
                </h2>
                <p className="text-blue-100 text-lg md:text-xl font-medium max-w-md">
                  {t("pharmacist_desc")}
                </p>
                <div className="inline-flex items-center gap-3 bg-white text-blue-900 px-8 py-4 rounded-2xl text-lg font-black group-hover:bg-blue-500 group-hover:text-white transition-all shadow-xl">
                  {t("meet_experts")}{" "}
                  <ArrowRight size={20} className="rtl:rotate-180" />
                </div>
              </div>
            </div>
          </div>
        </Link>
      </section>

      {/* 5. Best Sellers Section */}
      <section className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-black text-slate-900 mb-10 tracking-tight text-center md:text-start">
          {t("best_selling")}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {bestSellers.map((product) => {
            const isOutOfStock = product.quantity === 0;
            const canAdd = !isOutOfStock && canAddToCart(product.id, 1);

            return (
              <div
                key={product.id}
                className="bg-white rounded-[40px] p-7 border border-slate-100 hover:shadow-2xl transition-all duration-500 group relative"
              >
                <div className="relative h-56 rounded-3xl overflow-hidden mb-6 bg-slate-50 flex items-center justify-center p-6">
                  <Link
                    to={`/medicine/${product.id}`}
                    className="w-full h-full flex items-center justify-center"
                  >
                    <img
                      src={product.image}
                      className={`max-h-full object-contain transition duration-500 ${
                        isOutOfStock ? "" : "group-hover:scale-110"
                      }`}
                      alt={isAr ? product.name_ar : product.name_en}
                      onError={(e) => {
                        // Fallback image if product image fails to load
                        e.target.src =
                          "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 24 24' fill='none' stroke='%23cbd5e1' stroke-width='1' stroke-linecap='round' stroke-linejoin='round'><rect x='3' y='3' width='18' height='18' rx='2' ry='2'/><circle cx='8.5' cy='8.5' r='1.5'/><polyline points='21 15 16 10 5 21'/></svg>";
                      }}
                    />
                  </Link>
                  {/* Out of Stock Overlay */}
                  {isOutOfStock && (
                    <div className="absolute inset-0 bg-slate-900/20 rounded-3xl flex items-center justify-center">
                      <span className="bg-slate-700 text-white px-4 py-2 rounded-full font-bold text-sm">
                        {t("out_of_stock") || "Out of Stock"}
                      </span>
                    </div>
                  )}
                </div>

                <Link to={`/medicine/${product.id}`} className="block">
                  <h3
                    className={`font-bold text-xl mb-1 ${
                      isOutOfStock
                        ? "text-slate-500"
                        : "text-slate-800 hover:text-blue-600 transition duration-300"
                    }`}
                  >
                    {isAr ? product.name_ar : product.name_en}
                  </h3>
                  <p className="text-slate-400 font-medium text-sm mb-6">
                    {isAr ? product.category_ar : product.category_en}
                  </p>
                </Link>

                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">
                      {t("price")}
                    </span>
                    <span
                      className={`text-2xl font-black ${
                        isOutOfStock ? "text-slate-400" : "text-blue-600"
                      }`}
                    >
                      ${product.price}
                    </span>
                  </div>
                  {/* Show button only if not out of stock */}
                  {!isOutOfStock && (
                    <button
                      onClick={() => handleAddToCart(product)}
                      disabled={!canAdd}
                      className={`px-6 py-3 rounded-2xl font-bold transition-all active:scale-95 ${
                        !canAdd
                          ? "bg-slate-300 text-slate-500 cursor-not-allowed"
                          : "bg-slate-900 text-white hover:bg-blue-600"
                      }`}
                    >
                      {!canAdd
                        ? t("max_reached") || "Max Reached"
                        : t("buy_now")}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
