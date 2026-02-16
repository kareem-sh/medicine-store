import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";

export default function ProductCard({ product }) {
  const { addToCart, canAddToCart } = useCart();
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";

  const isOutOfStock = product.quantity === 0;
  const canAdd = !isOutOfStock && canAddToCart(product.id, 1);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();

    const productName = isAr ? product.name_ar : product.name_en;

    if (isOutOfStock) {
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

    if (!canAdd) {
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

  return (
    <div
      className={`bg-white rounded-[35px] p-5 border border-slate-100 transition-all duration-500 group ${
        isOutOfStock
          ? "opacity-70"
          : "hover:shadow-2xl hover:shadow-blue-900/10"
      }`}
    >
      {/* IMAGE SECTION */}
      <div className="relative h-52 rounded-[28px] overflow-hidden mb-5 bg-slate-50 flex items-center justify-center p-4">
        <Link to={`/medicine/${product.id}`} className="block w-full h-full">
          <img
            src={product.image}
            alt={isAr ? product.name_ar : product.name_en}
            className={`w-full h-full object-contain transition duration-700 ${
              isOutOfStock ? "" : "group-hover:scale-110"
            }`}
            onError={(e) => {
              e.currentTarget.src = "/images/placeholder.png";
            }}
          />
        </Link>

        {/* OUT OF STOCK OVERLAY */}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-slate-900/20 rounded-[28px] flex items-center justify-center pointer-events-none">
            <span className="bg-slate-700 text-white px-4 py-2 rounded-full font-bold text-sm">
              {t("out_of_stock") || "Out of Stock"}
            </span>
          </div>
        )}

        {/* QUICK ADD BUTTON */}
        {!isOutOfStock && (
          <button
            onClick={handleQuickAdd}
            disabled={!canAdd}
            className={`absolute bottom-4 ltr:right-4 rtl:left-4 p-3.5 rounded-2xl shadow-xl transition-all active:scale-95 ${
              !canAdd
                ? "bg-amber-500 text-white hover:scale-110"
                : "bg-blue-600 text-white hover:bg-slate-900 hover:scale-110"
            }`}
            title={
              !canAdd
                ? t("max_quantity_reached") || "Maximum quantity reached"
                : t("add_to_cart")
            }
          >
            <Plus size={22} strokeWidth={3} />
          </button>
        )}
      </div>

      {/* PRODUCT INFO */}
      <Link to={`/medicine/${product.id}`} className="space-y-1 block">
        <h3
          className={`font-bold text-lg line-clamp-1 transition duration-300 ${
            isOutOfStock
              ? "text-slate-500"
              : "text-slate-800 group-hover:text-blue-600"
          }`}
        >
          {isAr ? product.name_ar : product.name_en}
        </h3>

        <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">
          {isAr ? product.category_ar : product.category_en}
        </p>

        <div className="pt-2 flex items-baseline gap-1">
          <span
            className={`text-sm font-bold ${
              isOutOfStock ? "text-slate-400" : "text-blue-600"
            }`}
          >
            $
          </span>
          <span
            className={`text-2xl font-black tracking-tight ${
              isOutOfStock ? "text-slate-400" : "text-slate-900"
            }`}
          >
            {product.price}
          </span>
        </div>
      </Link>
    </div>
  );
}
