import { useState } from "react";
import { Search, X, ShoppingCart } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import { useProducts } from "../hooks/useProducts";

export default function Store() {
  const { t, i18n } = useTranslation();
  const [searchQuery, setSearchQuery] = useState("");
  const { addToCart, canAddToCart } = useCart();
  const { products, isLoading } = useProducts();
  const { search } = useLocation();
  const navigate = useNavigate();

  const isAr = i18n.language === "ar";

  const queryParams = new URLSearchParams(search);
  const categoryFilter = queryParams.get("category");

  const handleQuickAdd = (p, e) => {
    if (e) e.stopPropagation();

    // Check if product is out of stock
    if (p.quantity === 0) {
      const productName = isAr ? p.name_ar : p.name_en;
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
    if (!canAddToCart(p.id, 1)) {
      const productName = isAr ? p.name_ar : p.name_en;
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

    const added = addToCart(p);
    if (added) {
      const productName = isAr ? p.name_ar : p.name_en;
      toast.success(`${productName} ${t("added_to_cart")}`, {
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

  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name_en.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.name_ar.includes(searchQuery);

    const matchesCategory = categoryFilter
      ? p.category_en === categoryFilter || p.category_ar === categoryFilter
      : true;

    return matchesSearch && matchesCategory;
  });

  const clearCategory = () => navigate("/store");

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-10 pb-20 animate-in fade-in duration-500">
      {/* Header & Search Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-1">
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight leading-tight">
            {categoryFilter
              ? t(categoryFilter)
              : t("all_medicines", "All Medicines")}
          </h1>
          {categoryFilter && (
            <button
              onClick={clearCategory}
              className="flex items-center gap-1.5 text-xs text-blue-600 font-bold hover:text-blue-700 transition-colors uppercase tracking-wider"
            >
              <X size={14} strokeWidth={3} />{" "}
              {t("clear_filter", "Clear Filter")}
            </button>
          )}
        </div>

        <div className="relative w-full md:w-[450px] group">
          <Search
            className="absolute start-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors"
            size={20}
          />
          <input
            type="text"
            placeholder={t(
              "search_placeholder",
              "Search for medicines, vitamins...",
            )}
            className="w-full ps-12 pe-5 py-4 rounded-[22px] border border-slate-200 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all shadow-sm font-medium text-sm md:text-base placeholder:text-slate-400"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {filteredProducts.map((p) => {
            const isOutOfStock = p.quantity === 0;
            const canAdd = !isOutOfStock && canAddToCart(p.id, 1);

            return (
              <div
                key={p.id}
                className={`bg-white rounded-[40px] border border-slate-100 overflow-hidden group transition-all duration-500 relative ${
                  isOutOfStock ? "" : "hover:shadow-2xl hover:shadow-blue-500/5"
                }`}
              >
                {/* Wrap out of stock card content in Link */}
                {isOutOfStock ? (
                  <Link to={`/medicine/${p.id}`} className="block h-full">
                    <div className="relative p-5">
                      <div className="h-56 w-full rounded-[30px] bg-slate-50 overflow-hidden flex items-center justify-center p-6">
                        <img
                          src={p.image}
                          alt={isAr ? p.name_ar : p.name_en}
                          className="max-h-full max-w-full object-contain transition duration-700"
                        />
                        {/* Out of Stock Overlay - EXACT SAME as Home page */}
                        <div className="absolute inset-4 bg-slate-900/20 rounded-[30px] flex items-center justify-center">
                          <span className="bg-slate-700 text-white px-4 py-2 rounded-full font-bold text-sm">
                            {t("out_of_stock") || "Out of Stock"}
                          </span>
                        </div>
                      </div>
                      {/* Category Badge */}
                      <div className="absolute top-8 start-8 bg-white/95 backdrop-blur-sm px-3.5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500 shadow-sm border border-slate-100">
                        {isAr ? p.category_ar : p.category_en}
                      </div>
                    </div>

                    <div className="p-7 pt-0">
                      <h3
                        className={`text-base md:text-lg font-bold truncate mb-1 tracking-tight text-slate-500`}
                      >
                        {isAr ? p.name_ar : p.name_en}
                      </h3>
                      <div className="flex justify-between items-center mt-6">
                        <div className="flex flex-col">
                          <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider">
                            {t("price")}
                          </span>
                          <span className="text-xl md:text-2xl font-black tracking-tighter text-slate-400">
                            ${p.price}
                          </span>
                        </div>
                        {/* No "View Details" button for out of stock */}
                      </div>
                    </div>
                  </Link>
                ) : (
                  /* In-stock card content */
                  <>
                    {/* Floating Add Button */}
                    <button
                      onClick={(e) => handleQuickAdd(p, e)}
                      disabled={!canAdd}
                      className={`absolute top-5 end-5 z-10 p-3.5 rounded-2xl backdrop-blur-md transition-all duration-300 shadow-xl translate-y-2 group-hover:translate-y-0 ${
                        canAdd
                          ? "bg-white/90 text-slate-900 opacity-0 group-hover:opacity-100 hover:bg-slate-900 hover:text-white"
                          : "bg-amber-500 text-white opacity-100"
                      }`}
                      title={
                        canAdd
                          ? t("add_to_cart")
                          : t("max_quantity_reached") ||
                            "Maximum quantity reached"
                      }
                    >
                      <ShoppingCart size={20} />
                    </button>

                    <div className="relative p-5">
                      <Link
                        to={`/medicine/${p.id}`}
                        className="h-56 w-full rounded-[30px] bg-slate-50 overflow-hidden flex items-center justify-center p-6 block"
                      >
                        <img
                          src={p.image}
                          alt={isAr ? p.name_ar : p.name_en}
                          className="max-h-full max-w-full object-contain transition duration-700 group-hover:scale-110"
                        />
                      </Link>
                      {/* Category Badge */}
                      <div className="absolute top-8 start-8 bg-white/95 backdrop-blur-sm px-3.5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500 shadow-sm border border-slate-100">
                        {isAr ? p.category_ar : p.category_en}
                      </div>
                    </div>

                    <div className="p-7 pt-0">
                      <Link to={`/medicine/${p.id}`}>
                        <h3 className="text-base md:text-lg font-bold text-slate-800 truncate mb-1 tracking-tight">
                          {isAr ? p.name_ar : p.name_en}
                        </h3>
                      </Link>
                      <div className="flex justify-between items-center mt-6">
                        <div className="flex flex-col">
                          <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider">
                            {t("price")}
                          </span>
                          <span className="text-xl md:text-2xl font-black text-blue-600 tracking-tighter">
                            ${p.price}
                          </span>
                        </div>
                        <Link
                          to={`/medicine/${p.id}`}
                          className="bg-slate-900 text-white px-5 py-3 rounded-2xl text-xs md:text-sm font-bold hover:bg-blue-600 transition-all shadow-lg shadow-slate-200 active:scale-95"
                        >
                          {t("details", "View Details")}
                        </Link>
                      </div>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        /* Empty State */
        <div className="text-center py-32 bg-white rounded-[50px] border-2 border-dashed border-slate-100">
          <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Search className="text-slate-300" size={40} />
          </div>
          <p className="text-slate-800 font-bold text-xl tracking-tight">
            {t("no_results", "No medicines found")}
          </p>
          <p className="text-slate-400 text-sm mt-1">
            {t("try_adjusting", "Try adjusting your search or filters")}
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              clearCategory();
            }}
            className="bg-blue-50 text-blue-600 px-8 py-3 rounded-2xl font-bold mt-6 hover:bg-blue-600 hover:text-white transition-all active:scale-95"
          >
            {t("reset_filters", "Reset Filters")}
          </button>
        </div>
      )}
    </div>
  );
}
