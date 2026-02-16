import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useTranslation } from "react-i18next";
import {
  User,
  Package,
  MapPin,
  History,
  Edit2,
  Save,
  X,
  LogOut,
  ChevronRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const { user, logout, updateUser } = useAuth();
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    password: user?.password || "",
    address: user?.address || "",
  });

  const [selectedOrder, setSelectedOrder] = useState(null);
  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  if (!user) {
    return (
      <div className="text-center py-20 animate-in fade-in duration-500">
        <h2 className="text-xl md:text-2xl font-bold text-slate-400">
          {t("login_required")}
        </h2>
        <button
          onClick={() => navigate("/login")}
          className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold mt-6 hover:bg-blue-700 transition active:scale-95"
        >
          {t("go_to_login")}
        </button>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateUser(formData);
    setIsEditing(false);
  };

  // Get product name based on current language
  const getProductName = (product) => {
    if (!product) return "";
    return isAr
      ? product.name_ar || product.name || product.name_en || ""
      : product.name_en || product.name || "";
  };

  // Get category name based on current language
  const getCategoryName = (product) => {
    if (!product) return "";
    return isAr
      ? product.category_ar || product.category || product.category_en || ""
      : product.category_en || product.category || "";
  };

  // Helper function to safely get order items
  const getOrderItems = (order) => {
    if (!order) return [];
    // Handle different possible structures
    if (Array.isArray(order.items)) {
      return order.items;
    } else if (order.items && typeof order.items === "object") {
      // If items is an object, convert to array
      return Object.values(order.items);
    } else if (Array.isArray(order.products)) {
      return order.products;
    } else if (order.products && typeof order.products === "object") {
      return Object.values(order.products);
    } else if (Array.isArray(order.cart)) {
      return order.cart;
    }
    return [];
  };

  // Helper function to safely format total
  const formatTotal = (total) => {
    if (total === undefined || total === null) return "0.00";

    // Convert to number if it's a string
    const num = typeof total === "string" ? parseFloat(total) : total;

    // Check if it's a valid number
    if (isNaN(num)) return "0.00";

    return num.toFixed(2);
  };

  // Helper function to safely get order ID - using order index for fallback
  const getOrderId = (order, index) => {
    return (
      order?.id || order?.orderId || `ORD-${String(index).padStart(3, "0")}`
    );
  };

  // Helper function to safely get order date
  const getOrderDate = (order) => {
    return order?.date || order?.orderDate || "Unknown date";
  };

  // Calculate total from items if total is not available
  const calculateOrderTotal = (order) => {
    // First try to use the order's total
    if (order.total !== undefined && order.total !== null) {
      return formatTotal(order.total);
    }
    if (order.amount !== undefined && order.amount !== null) {
      return formatTotal(order.amount);
    }
    if (order.price !== undefined && order.price !== null) {
      return formatTotal(order.price);
    }

    // Calculate from items
    const items = getOrderItems(order);
    const calculatedTotal = items.reduce((sum, item) => {
      const itemPrice = parseFloat(item.price || item.cost || 0);
      const itemQuantity = parseInt(item.quantity || 1);
      return sum + itemPrice * itemQuantity;
    }, 0);

    return calculatedTotal.toFixed(2);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500 pb-20 px-4 pt-10">
      {/* 1. Header Section */}
      <div className="bg-white p-8 md:p-12 rounded-[50px] border border-slate-100 flex flex-col md:flex-row items-center gap-8 shadow-sm relative overflow-hidden">
        <div className="h-24 w-24 md:h-28 md:w-28 bg-blue-100 rounded-[40px] flex items-center justify-center text-blue-600 shrink-0 shadow-inner">
          <User size={isAr ? 48 : 54} />
        </div>

        <div className="flex-1 text-center md:text-start z-10">
          {!isEditing ? (
            <>
              <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
                {user.name}
              </h1>
              <p className="text-slate-500 font-medium text-base md:text-lg">
                {user.email}
              </p>
              <div className="flex gap-4 justify-center md:justify-start mt-6">
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center gap-2 text-xs md:text-sm font-bold bg-slate-100 px-6 py-3 rounded-2xl hover:bg-slate-200 transition-all active:scale-95"
                >
                  <Edit2 size={16} /> {t("edit_profile")}
                </button>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-xs md:text-sm font-bold bg-red-50 text-red-600 px-6 py-3 rounded-2xl hover:bg-red-100 transition-all active:scale-95"
                >
                  <LogOut size={16} /> {t("logout")}
                </button>
              </div>
            </>
          ) : (
            <form onSubmit={handleSave} className="w-full max-w-lg space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-start">
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase ms-1 tracking-widest">
                    {t("full_name")}
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase ms-1 tracking-widest">
                    {t("password")}
                  </label>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) =>
                      setFormData({ ...formData, password: e.target.value })
                    }
                    className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  />
                </div>
              </div>
              <div className="space-y-1 text-start">
                <label className="text-[10px] font-black text-slate-400 uppercase ms-1 tracking-widest">
                  {t("shipping_address")}
                </label>
                <textarea
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                  className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  rows="2"
                />
              </div>
              <div className="flex gap-3 pt-2 justify-center md:justify-start">
                <button
                  type="submit"
                  className="flex items-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-2xl font-black hover:bg-blue-700 shadow-xl shadow-blue-200 transition-all active:scale-95"
                >
                  <Save size={18} /> {t("save")}
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="flex items-center gap-2 bg-slate-200 text-slate-700 px-8 py-3 rounded-2xl font-black hover:bg-slate-300 transition-all"
                >
                  <X size={18} /> {t("cancel")}
                </button>
              </div>
            </form>
          )}
        </div>
        <div
          className={`absolute -top-20 ${isAr ? "-left-20" : "-right-20"} w-80 h-80 bg-blue-50 rounded-full blur-[100px] opacity-60`}
        ></div>
      </div>

      {/* 2. Main Content Grid */}
      <div className="grid md:grid-cols-3 gap-8">
        {/* Order History */}
        <div className="md:col-span-2 space-y-6">
          <h2 className="text-xl md:text-2xl font-black flex items-center gap-3 text-slate-800">
            <History className="text-blue-600" /> {t("recent_orders")}
          </h2>

          {orders.length === 0 ? (
            <div className="bg-white p-12 md:p-16 rounded-[40px] border-2 border-dashed border-slate-200 text-center text-slate-400">
              <Package size={64} className="mx-auto mb-4 opacity-10" />
              <p className="font-bold text-sm md:text-base">{t("no_orders")}</p>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order, index) => {
                const orderItems = getOrderItems(order);
                const itemCount = orderItems.length;
                const orderId = getOrderId(order, index);
                const orderDate = getOrderDate(order);
                const orderTotal = calculateOrderTotal(order);

                return (
                  <div
                    key={orderId}
                    onClick={() => setSelectedOrder(order)}
                    className="bg-white p-5 md:p-6 rounded-[32px] border border-slate-100 flex justify-between items-center shadow-sm hover:shadow-xl hover:border-blue-200 transition-all cursor-pointer group"
                  >
                    <div className="flex items-center gap-5">
                      <div className="h-14 w-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                        <Package size={24} />
                      </div>
                      <div className="text-start">
                        <p className="font-black text-slate-900 text-base md:text-lg">
                          {t("order_id")} #{orderId}
                        </p>
                        <p className="text-xs text-slate-500 font-medium mb-1">
                          {orderDate}
                        </p>
                        {/* Show medicine names and quantities */}
                        {itemCount > 0 ? (
                          <div className="flex flex-wrap gap-2 mt-2">
                            {orderItems.slice(0, 3).map((item, idx) => (
                              <span
                                key={idx}
                                className="bg-blue-50 text-blue-700 text-[10px] font-bold px-3 py-1 rounded-full inline-flex items-center gap-1"
                              >
                                {getProductName(item)} ×{item.quantity || 1}
                              </span>
                            ))}
                            {itemCount > 3 && (
                              <span className="bg-slate-100 text-slate-600 text-[10px] font-bold px-3 py-1 rounded-full">
                                +{itemCount - 3} more
                              </span>
                            )}
                          </div>
                        ) : (
                          <span className="text-[10px] text-slate-400 font-medium">
                            No items in this order
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-end hidden sm:block">
                        <p className="text-xl font-black text-blue-600">
                          ${orderTotal}
                        </p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                          {itemCount} {t("items") || "items"}
                        </p>
                      </div>
                      <ChevronRight
                        className={`text-slate-300 transition-transform ${isAr ? "rotate-180 group-hover:-translate-x-1" : "group-hover:translate-x-1"}`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm text-start">
            <h3 className="font-black text-base md:text-lg mb-4 flex items-center gap-2 text-slate-800 uppercase tracking-tight">
              <MapPin size={20} className="text-blue-600" />{" "}
              {t("default_address")}
            </h3>
            <p className="text-slate-600 text-xs md:text-sm leading-relaxed font-medium bg-slate-50 p-4 rounded-2xl border border-slate-100">
              {user.address || t("no_address")}
            </p>
          </div>

          <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 p-8 rounded-[40px] text-white shadow-xl shadow-emerald-100 text-start">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-white/20 p-2 rounded-lg backdrop-blur-md">
                <ShieldCheckIcon />
              </div>
              <h3 className="font-black uppercase tracking-widest text-[10px]">
                {t("status_verified")}
              </h3>
            </div>
            <p className="text-emerald-50 text-xs md:text-sm font-medium leading-relaxed">
              {t("verified_desc")}
            </p>
          </div>
        </div>
      </div>

      {/* 3. ORDER SUMMARY MODAL */}
      {selectedOrder && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white rounded-[40px] md:rounded-[50px] max-w-lg w-full p-8 md:p-10 relative shadow-2xl overflow-hidden border border-white/20">
            <button
              onClick={() => setSelectedOrder(null)}
              className="absolute top-8 end-8 p-2 hover:bg-slate-100 rounded-full transition-all"
            >
              <X size={24} className="text-slate-400" />
            </button>

            <div className="space-y-8 text-start">
              <div className="space-y-1">
                <span className="text-blue-600 font-black text-xs uppercase tracking-[0.2em]">
                  {t("order_summary")}
                </span>
                <h2 className="text-2xl md:text-3xl font-black text-slate-900">
                  {t("items_purchased")}
                </h2>
                <p className="text-slate-400 text-[10px] md:text-xs font-bold">
                  {t("order_id")}: #
                  {getOrderId(
                    selectedOrder,
                    orders.findIndex((o) => o === selectedOrder),
                  )}{" "}
                  • {getOrderDate(selectedOrder)}
                </p>
              </div>

              <div className="max-h-[300px] md:max-h-[320px] overflow-y-auto pe-2 space-y-4 no-scrollbar">
                {getOrderItems(selectedOrder).map((item, idx) => {
                  const itemPrice = parseFloat(item.price || item.cost || 0);
                  const itemQuantity = parseInt(item.quantity || 1);
                  const itemSubtotal = (itemPrice * itemQuantity).toFixed(2);

                  return (
                    <div
                      key={idx}
                      className="flex items-center gap-5 bg-slate-50/80 p-4 rounded-3xl border border-slate-100 transition-all hover:bg-white"
                    >
                      <div className="h-14 w-14 bg-white rounded-2xl flex items-center justify-center border border-slate-200 shrink-0 shadow-sm overflow-hidden">
                        <img
                          src={item.image || item.img || ""}
                          alt={getProductName(item)}
                          className="h-10 w-10 object-contain"
                          onError={(e) => {
                            e.target.src =
                              'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="%23999" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>';
                          }}
                        />
                      </div>
                      <div className="flex-1 min-w-0 text-start">
                        <p className="font-black text-slate-800 text-xs md:text-sm truncate uppercase tracking-tight">
                          {getProductName(item)}
                        </p>
                        <div className="flex items-center gap-4 mt-1">
                          <p className="text-[9px] md:text-[10px] text-blue-500 font-black uppercase tracking-widest">
                            {getCategoryName(item)}
                          </p>
                          <span className="text-[9px] md:text-[10px] bg-blue-100 text-blue-700 font-bold px-2 py-1 rounded-full">
                            ×{itemQuantity}
                          </span>
                        </div>
                      </div>
                      <div className="text-end">
                        <p className="font-black text-slate-900 text-base md:text-lg">
                          ${itemPrice.toFixed(2)}
                        </p>
                        <p className="text-[9px] text-slate-400 font-bold">
                          ${itemSubtotal}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-6 border-t border-slate-100 space-y-4">
                <div className="flex justify-between items-start text-sm">
                  <span className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">
                    {t("shipping_to")}
                  </span>
                  <span className="text-slate-900 font-bold text-end max-w-[200px] text-xs">
                    {selectedOrder.shippedTo ||
                      selectedOrder.address ||
                      user.address ||
                      t("no_address")}
                  </span>
                </div>
                <div className="flex justify-between items-center bg-blue-600 p-6 rounded-3xl text-white shadow-xl shadow-blue-100">
                  <div className="text-start">
                    <span className="text-xs md:text-sm font-black uppercase tracking-widest opacity-80">
                      {t("total_amount")}
                    </span>
                    <p className="text-[10px] opacity-70">
                      {getOrderItems(selectedOrder).length}{" "}
                      {t("items") || "items"}
                    </p>
                  </div>
                  <span className="text-2xl md:text-3xl font-black">
                    ${calculateOrderTotal(selectedOrder)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const ShieldCheckIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);
