import { useCart } from "../context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import { Trash2, ArrowRight, ShoppingBasket, Plus, Minus } from "lucide-react";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, total, canAddToCart } =
    useCart();
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  const isAr = i18n.language === "ar";

  const handleRemove = (id, name) => {
    removeFromCart(id);
    toast.error(`${name} ${t("item_removed")}`, {
      icon: "🗑️",
      style: { borderRadius: "16px" },
    });
  };

  const handleIncrease = (item) => {
    if (!canAddToCart(item.id, 1)) {
      const productName = isAr
        ? item.name_ar || item.name
        : item.name_en || item.name;
      toast.error(
        `${t("max_quantity_reached") || "Maximum quantity reached for"} ${productName}`,
        {
          icon: "📦",
          style: {
            borderRadius: "16px",
            background: "#f59e0b",
            color: "#fff",
          },
        },
      );
      return;
    }
    updateQuantity(item.id, 1);
  };

  const handleDecrease = (item) => {
    if (item.quantity > 1) {
      updateQuantity(item.id, -1);
    } else {
      // If quantity is 1, show confirmation before removing
      if (
        window.confirm(
          t("remove_item_confirm") || "Remove this item from cart?",
        )
      ) {
        handleRemove(
          item.id,
          isAr ? item.name_ar || item.name : item.name_en || item.name,
        );
      }
    }
  };

  const handleCheckoutClick = (e) => {
    e.preventDefault();

    // Check if any items are out of stock
    const outOfStockItems = cart.filter((item) => {
      const products = JSON.parse(localStorage.getItem("products")) || [];
      const product = products.find((p) => p.id === item.id);
      return product && product.quantity === 0;
    });

    if (outOfStockItems.length > 0) {
      toast.error(
        t("some_items_out_of_stock") ||
          "Some items in your cart are out of stock. Please update your cart.",
        {
          icon: "⚠️",
          style: {
            borderRadius: "16px",
            background: "#ef4444",
            color: "#fff",
          },
        },
      );
      return;
    }

    toast(t("heading_checkout"), {
      icon: "🔐",
      style: { borderRadius: "16px", background: "#3b82f6", color: "#fff" },
    });
    setTimeout(() => navigate("/checkout"), 800);
  };

  if (cart.length === 0)
    return (
      <div className="text-center py-24 bg-white rounded-[40px] border border-slate-100 shadow-sm animate-in fade-in">
        <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
          <ShoppingBasket className="text-slate-300" size={40} />
        </div>
        <h2 className="text-3xl text-center font-bold text-slate-900">
          {t("cart_empty")}
        </h2>
        <p className="text-slate-500 text-center mt-2 mb-8 mx-auto max-w-md">
          {t("cart_empty_desc")}
        </p>
        <div className="text-center">
          <Link
            to="/store"
            className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 transition inline-block"
          >
            {t("browse_meds")}
          </Link>
        </div>
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in">
      <h1 className="text-4xl font-black mb-10 tracking-tight">
        {t("shopping_cart")}
      </h1>

      <div className="space-y-4">
        {cart.map((item) => {
          const canAddMore = canAddToCart(item.id, 1);
          const productName = isAr
            ? item.name_ar || item.name
            : item.name_en || item.name;

          return (
            <div
              key={item.id}
              className="bg-white p-6 rounded-[32px] border border-slate-100 flex items-center gap-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-24 h-24 bg-slate-50 rounded-2xl flex items-center justify-center p-2">
                <img
                  src={item.image}
                  className="w-full h-full object-contain"
                  alt={productName}
                />
              </div>

              <div className="flex-1">
                <h3 className="font-bold text-xl text-slate-900 mb-1">
                  {productName}
                </h3>
                <p className="text-blue-600 font-black text-lg">
                  ${item.price}
                </p>
                <p className="text-slate-500 text-sm mt-1">
                  {isAr
                    ? item.category_ar || item.category
                    : item.category_en || item.category}
                </p>
              </div>

              {/* Quantity Controls */}
              <div className="flex flex-col items-center gap-2">
                <div className="flex items-center gap-3 bg-slate-50 p-2 rounded-2xl">
                  <button
                    onClick={() => handleDecrease(item)}
                    className="w-8 h-8 flex items-center justify-center bg-white rounded-xl shadow-sm hover:text-blue-600 transition hover:bg-blue-50"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="font-black text-slate-900 w-6 text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => handleIncrease(item)}
                    disabled={!canAddMore}
                    className={`w-8 h-8 flex items-center justify-center rounded-xl shadow-sm transition ${
                      canAddMore
                        ? "bg-white hover:text-blue-600 hover:bg-blue-50"
                        : "bg-slate-200 text-slate-400 cursor-not-allowed"
                    }`}
                    title={
                      !canAddMore
                        ? t("max_quantity_reached") ||
                          "Maximum quantity reached"
                        : ""
                    }
                  >
                    <Plus size={16} />
                  </button>
                </div>
                {!canAddMore && (
                  <span className="text-xs text-amber-600 font-medium">
                    {t("max_reached") || "Max quantity"}
                  </span>
                )}
              </div>

              <div className="flex flex-col items-center gap-2">
                <button
                  onClick={() => handleRemove(item.id, productName)}
                  className="text-slate-300 hover:text-red-500 hover:bg-red-50 p-3 rounded-xl transition"
                  title={t("remove_item") || "Remove item"}
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-12 bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-xs mb-1">
            {t("total_amount")}
          </p>
          <p className="text-4xl font-black text-slate-900">
            ${total.toFixed(2)}
          </p>
          <p className="text-slate-400 text-sm mt-1">
            {cart.length} {t("items") || "items"}
          </p>
        </div>
        <button
          onClick={handleCheckoutClick}
          className="w-full md:w-auto bg-blue-600 text-white px-12 py-5 rounded-2xl font-black flex items-center justify-center gap-3 hover:bg-blue-700 transition shadow-xl shadow-blue-100 hover:-translate-y-1 active:scale-95"
        >
          {t("checkout_now")}
          <ArrowRight size={20} className="rtl:rotate-180" />
        </button>
      </div>
    </div>
  );
}
