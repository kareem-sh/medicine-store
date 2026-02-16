import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
import { ShoppingBag, ChevronLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";

export default function Details() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart();
  const { t, i18n } = useTranslation();

  const isAr = i18n.language === "ar";

  useEffect(() => {
    fetch("/products.json")
      .then((res) => res.json())
      .then((data) => setProduct(data.find((p) => p.id === parseInt(id))));
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;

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

    const added = addToCart(product);
    if (added) {
      const productName = isAr ? product.name_ar : product.name_en;
      toast.success(`${productName} ${t("added_to_cart")}`, {
        icon: "🛒",
        style: {
          borderRadius: "16px",
          background: "#1e293b",
          color: "#fff",
          fontFamily: "Alexandria, sans-serif",
        },
      });
    } else {
      // This happens when trying to add more than available quantity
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
    }
  };

  if (!product)
    return (
      <div className="p-20 text-center font-bold text-slate-400">
        {t("loading", "Loading...")}
      </div>
    );

  const isOutOfStock = product.quantity === 0;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Back Button */}
      <Link
        to="/store"
        className="inline-flex items-center gap-2 text-slate-500 mb-8 hover:text-blue-600 transition font-bold"
      >
        <ChevronLeft size={20} className="rtl:rotate-180" />{" "}
        {t("view_all", "Back to Store")}
      </Link>

      <div className="grid md:grid-cols-2 gap-12 bg-white p-6 md:p-10 rounded-[40px] shadow-sm border border-slate-100">
        {/* Product Image */}
        <div className="bg-slate-50 rounded-3xl p-8 flex items-center justify-center relative">
          <img
            src={product.image}
            className={`max-h-96 object-contain transition-transform duration-500 ${isOutOfStock ? "" : "hover:scale-105"}`}
            alt={isAr ? product.name_ar : product.name_en}
          />
          {/* Out of Stock Overlay on Image */}
          {isOutOfStock && (
            <div className="absolute inset-0 bg-slate-900/20 rounded-3xl flex items-center justify-center">
              <span className="bg-slate-700 text-white px-6 py-3 rounded-full font-bold text-lg">
                {t("out_of_stock") || "Out of Stock"}
              </span>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col justify-center">
          {/* Category Tag */}
          <span
            className={`px-4 py-1 rounded-full text-xs font-black w-fit uppercase mb-4 tracking-widest ${
              isOutOfStock
                ? "bg-slate-100 text-slate-500"
                : "bg-blue-50 text-blue-600"
            }`}
          >
            {isAr ? product.category_ar : product.category_en}
          </span>

          {/* Name */}
          <h1
            className={`text-4xl md:text-5xl font-black mb-4 leading-tight ${
              isOutOfStock ? "text-slate-500" : "text-slate-900"
            }`}
          >
            {isAr ? product.name_ar : product.name_en}
          </h1>

          {/* Stock Status Badge */}
          <div className="mb-4">
            <span
              className={`inline-block px-4 py-2 rounded-full text-sm font-bold ${
                isOutOfStock
                  ? "bg-red-100 text-red-700"
                  : product.quantity <= 10
                    ? "bg-amber-100 text-amber-700"
                    : "bg-green-100 text-green-700"
              }`}
            >
              {isOutOfStock
                ? t("out_of_stock") || "Out of Stock"
                : product.quantity <= 10
                  ? `${product.quantity} ${t("left") || "left only"}`
                  : `${product.quantity} ${t("in_stock") || "in stock"}`}
            </span>
          </div>

          {/* Price */}
          <div className="flex flex-col mb-6">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">
              {t("price")}
            </span>
            <p
              className={`text-3xl font-black ${
                isOutOfStock ? "text-slate-400" : "text-blue-600"
              }`}
            >
              ${product.price}
            </p>
          </div>

          {/* Description */}
          <p
            className={`leading-relaxed mb-8 text-lg font-medium ${
              isOutOfStock ? "text-slate-400" : "text-slate-500"
            }`}
          >
            {isAr ? product.description_ar : product.description_en}
          </p>

          {/* Add to Cart Button - REMOVED disabled attribute */}
          <button
            onClick={handleAddToCart}
            className={`flex items-center justify-center gap-3 py-5 rounded-2xl font-black text-lg transition active:scale-95 shadow-xl shadow-slate-200 ${
              isOutOfStock
                ? "bg-slate-300 text-slate-500 cursor-not-allowed"
                : "bg-slate-900 text-white hover:bg-blue-600"
            }`}
          >
            <ShoppingBag size={24} />
            {isOutOfStock
              ? t("out_of_stock") || "Out of Stock"
              : t("buy_now", "Add to Shopping Cart")}
          </button>
        </div>
      </div>
    </div>
  );
}
