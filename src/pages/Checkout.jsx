import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";

export default function Checkout() {
  const { user, updateUser } = useAuth();
  const { total, cart, clearCart } = useCart();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const [address, setAddress] = useState(user?.address || "");
  const [_saveToProfile, setSaveToProfile] = useState(false); // Fixed unused var warning
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("cod");

  // --- Payment State ---
  const [cardData, setCardData] = useState({
    number: "",
    name: "",
    expiry: "",
    cvc: "",
  });

  const [cardMeta, setCardMeta] = useState({ name: "", length: 16, cvc: 3 });
  const [errors, setErrors] = useState({});

  const isAr = i18n.language === "ar";

  // --- 1. Helper: Card Network & Requirement Detection ---
  const detectCardMeta = (number) => {
    const n = number.replace(/\D/g, "");
    if (/^4/.test(n)) return { name: "Visa", length: 16, cvc: 3 };
    if (/^(5[1-5]|222[1-9]|22[3-9]|2[3-6]|27[01]|2720)/.test(n))
      return { name: "Mastercard", length: 16, cvc: 3 };
    if (/^3[47]/.test(n)) return { name: "Amex", length: 15, cvc: 4 };
    if (/^6(?:011|5|4[4-9])/.test(n))
      return { name: "Discover", length: 16, cvc: 3 };
    if (/^35(?:2[89]|[3-8][0-9])/.test(n))
      return { name: "JCB", length: 16, cvc: 3 };
    if (/^3(?:0[0-5]|[68][0-9])/.test(n))
      return { name: "Diners", length: 14, cvc: 3 };
    return { name: "", length: 16, cvc: 3 };
  };

  // --- 2. Helper: Luhn Algorithm (Real-world Validity Check) ---
  const isValidLuhn = (number) => {
    const cleanNum = number.replace(/\D/g, "");
    if (cleanNum.length < 13) return false;
    let sum = 0;
    for (let i = 0; i < cleanNum.length; i++) {
      let intVal = parseInt(cleanNum.substr(cleanNum.length - 1 - i, 1));
      if (i % 2 !== 0) {
        intVal *= 2;
        if (intVal > 9) intVal -= 9;
      }
      sum += intVal;
    }
    return sum % 10 === 0;
  };

  // --- 3. Helper: Strict Expiry Validation ---
  const checkExpiry = (expiry) => {
    if (!/^\d{2}\/\d{2}$/.test(expiry)) return false;
    const [month, year] = expiry.split("/").map((n) => parseInt(n, 10));
    if (month < 1 || month > 12) return false;

    const now = new Date();
    const currentMonth = now.getMonth() + 1;
    const currentYear = parseInt(now.getFullYear().toString().slice(-2), 10);

    if (year < currentYear) return false;
    if (year === currentYear && month < currentMonth) return false;
    return true;
  };

  // --- Function to update product quantities after purchase ---
  const updateProductQuantities = () => {
    try {
      // Get current products from localStorage
      const products = JSON.parse(localStorage.getItem("products")) || [];

      if (products.length === 0) {
        // If no products in localStorage, fetch from products.json
        fetch("/products.json")
          .then((res) => res.json())
          .then((allProducts) => {
            updateProductQuantitiesInArray(allProducts);
          })
          .catch(() => {
            console.warn("Could not fetch products.json");
          });
        return;
      }

      updateProductQuantitiesInArray(products);
    } catch (error) {
      console.error("Error updating product quantities:", error);
    }
  };

  const updateProductQuantitiesInArray = (products) => {
    const updatedProducts = [...products];

    // Reduce quantities for each item in cart
    cart.forEach((cartItem) => {
      const productIndex = updatedProducts.findIndex(
        (p) => p.id === cartItem.id,
      );
      if (productIndex !== -1) {
        // Reduce the quantity by the amount purchased
        const currentQuantity = updatedProducts[productIndex].quantity;
        const purchasedQuantity = cartItem.quantity;
        const newQuantity = Math.max(0, currentQuantity - purchasedQuantity);

        console.log(
          `Product ${cartItem.id}: ${currentQuantity} - ${purchasedQuantity} = ${newQuantity}`,
        );

        updatedProducts[productIndex] = {
          ...updatedProducts[productIndex],
          quantity: newQuantity,
        };
      } else {
        console.warn(`Product ${cartItem.id} not found in products array`);
      }
    });

    // Save updated products back to localStorage
    localStorage.setItem("products", JSON.stringify(updatedProducts));

    // Trigger a storage event to notify other components
    const event = new Event("storage");
    window.dispatchEvent(event);

    // Set a timestamp for when quantities were last updated
    localStorage.setItem("productQuantitiesUpdated", Date.now().toString());

    console.log("Product quantities updated successfully:", updatedProducts);
  };

  // --- Event Handlers ---
  const handleCardNumberChange = (e) => {
    const value = e.target.value.replace(/\D/g, "").substring(0, 19);
    const meta = detectCardMeta(value);
    setCardMeta(meta);

    // Dynamic formatting: Adds spaces every 4 digits
    const formatted = value.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
    setCardData({ ...cardData, number: formatted });
    if (errors.number) setErrors({ ...errors, number: null });
  };

  const handleExpiryChange = (e) => {
    let value = e.target.value.replace(/\D/g, "").substring(0, 4);
    if (value.length >= 2)
      value = `${value.substring(0, 2)}/${value.substring(2)}`;
    setCardData({ ...cardData, expiry: value });
    if (errors.expiry) setErrors({ ...errors, expiry: null });
  };

  const handleCheckout = (e) => {
    e.preventDefault();
    if (cart.length === 0) return toast.error(t("cart_empty"));

    // Check if any items in cart are out of stock before proceeding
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
            fontFamily: "Alexandria, sans-serif",
          },
        },
      );
      return;
    }

    if (paymentMethod === "card") {
      let newErrors = {};
      const cleanNum = cardData.number.replace(/\D/g, "");

      if (!isValidLuhn(cleanNum) || cleanNum.length !== cardMeta.length) {
        newErrors.number =
          t("invalid_card_number") ||
          `Invalid ${cardMeta.name || "Card"} Number`;
      }
      if (!checkExpiry(cardData.expiry)) {
        newErrors.expiry = t("card_expired") || "Expired/Invalid Date";
      }
      if (cardData.cvc.length !== cardMeta.cvc) {
        newErrors.cvc = t("invalid_cvc") || `Requires ${cardMeta.cvc} digits`;
      }
      if (cardData.name.trim().length < 3) {
        newErrors.name = t("invalid_name") || "Full Name Required";
      }

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        toast.error(t("check_payment_details") || "Invalid Payment Details");
        return;
      }
    }

    // --- Process Payment Simulation ---
    setIsProcessing(true);
    const loadingToast = toast.loading(t("processing"), {
      style: { borderRadius: "16px" },
    });

    // Save address to profile if checkbox was checked
    if (_saveToProfile && address !== user?.address) {
      updateUser({ address });
    }

    setTimeout(() => {
      // Update product quantities after successful checkout
      updateProductQuantities();

      const orderId = Math.floor(Math.random() * 100000);
      const orderDate = new Date().toLocaleString(isAr ? "ar-EG" : "en-US");

      const itemsList = cart
        .map(
          (item) =>
            `• ${isAr ? item.name_ar : item.name_en} (x${item.quantity})`,
        )
        .join("\n");
      const paymentStatus =
        paymentMethod === "card"
          ? `✅ PAID (${cardMeta.name} **** ${cardData.number.slice(-4)})`
          : "💵 CASH ON DELIVERY";

      const message = `*ORDER #${orderId}*\n${orderDate}\n\n*Payment:* ${paymentStatus}\n\n*Items:*\n${itemsList}\n\n*Total:* $${total.toFixed(2)}\n*Address:* ${address}`;

      const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];
      localStorage.setItem(
        "orders",
        JSON.stringify([
          {
            id: orderId,
            date: orderDate,
            items: cart,
            total: total.toFixed(2),
            paymentMethod,
          },
          ...existingOrders,
        ]),
      );

      toast.success(t("order_success"), { id: loadingToast });
      window.open(
        `https://wa.me/963954961608?text=${encodeURIComponent(message)}`,
        "_blank",
      );

      clearCart();
      setIsProcessing(false);
      navigate("/profile");
    }, 2500);
  };

  return (
    <div
      className="max-w-2xl mx-auto px-4 py-8 animate-in fade-in slide-in-from-bottom-4 duration-700"
      dir={isAr ? "rtl" : "ltr"}
    >
      <div className="bg-white rounded-[40px] p-8 md:p-12 border border-slate-100 shadow-2xl shadow-slate-200/50">
        <h1 className="text-4xl font-black mb-10 text-slate-900 tracking-tight text-center">
          {t("checkout") || "Checkout"}
        </h1>

        <form onSubmit={handleCheckout} className="space-y-8">
          {/* 📍 Shipping Address */}
          <div className="space-y-3">
            <label className="block font-black text-[11px] uppercase tracking-[0.2em] text-slate-400 ml-1">
              {t("shipping_address")}
            </label>
            <textarea
              required
              className="w-full p-6 rounded-[24px] bg-slate-50 border-2 border-transparent focus:border-blue-500 focus:bg-white transition-all min-h-[120px] text-slate-700 font-medium outline-none"
              placeholder={t("address_placeholder")}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              dir="auto"
            />

            {/* Save address checkbox - optional feature */}
            <div className="flex items-center gap-2 pt-2">
              <input
                type="checkbox"
                id="saveToProfile"
                checked={_saveToProfile}
                onChange={(e) => setSaveToProfile(e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
              />
              <label htmlFor="saveToProfile" className="text-sm text-slate-600">
                {t("save_address") || "Save this address to my profile"}
              </label>
            </div>
          </div>

          {/* 💳 Payment Methods */}
          <div className="space-y-5">
            <label className="block font-black text-[11px] uppercase tracking-[0.2em] text-slate-400 ml-1">
              {t("payment_method")}
            </label>
            <div className="grid grid-cols-2 gap-4">
              <PaymentOption
                active={paymentMethod === "cod"}
                onClick={() => setPaymentMethod("cod")}
                icon="💵"
                label={t("cash_on_delivery")}
                isAr={isAr}
              />
              <PaymentOption
                active={paymentMethod === "card"}
                onClick={() => setPaymentMethod("card")}
                icon="💳"
                label={t("credit_card")}
                isAr={isAr}
              />
            </div>

            {/* Strict Card Form */}
            {paymentMethod === "card" && (
              <div className="bg-slate-50 p-6 rounded-[32px] border border-slate-100 space-y-4 animate-in zoom-in-95 duration-300">
                <div className="relative">
                  <input
                    type="text"
                    placeholder={
                      isAr ? "٠٠٠٠ ٠٠٠٠ ٠٠٠٠ ٠٠٠٠" : "0000 0000 0000 0000"
                    }
                    value={cardData.number}
                    onChange={handleCardNumberChange}
                    className={`w-full bg-white p-4 rounded-2xl border ${errors.number ? "border-red-500" : "border-slate-200"} focus:ring-2 focus:ring-blue-500 outline-none font-mono text-lg tracking-wider`}
                    dir="ltr"
                  />
                  {cardMeta.name && (
                    <div
                      className={`absolute top-1/2 -translate-y-1/2 ${isAr ? "left-4 text-left" : "right-4 text-right"}`}
                      dir={isAr ? "rtl" : "ltr"}
                    >
                      <p className="text-[10px] font-black text-slate-400 uppercase leading-none">
                        {isAr ? "الشبكة" : "Network"}
                      </p>
                      <p className="text-sm font-black text-blue-600 leading-none mt-1">
                        {cardMeta.name}
                      </p>
                    </div>
                  )}
                  {errors.number && (
                    <p
                      className="text-red-500 text-[11px] mt-1 font-bold"
                      dir={isAr ? "rtl" : "ltr"}
                    >
                      {errors.number}
                    </p>
                  )}
                </div>

                <input
                  type="text"
                  placeholder={t("card_holder_name")}
                  value={cardData.name}
                  onChange={(e) =>
                    setCardData({ ...cardData, name: e.target.value })
                  }
                  className={`w-full bg-white p-4 rounded-2xl border ${errors.name ? "border-red-500" : "border-slate-200"} focus:ring-2 focus:ring-blue-500 outline-none`}
                  dir="auto"
                />

                <div className="grid grid-cols-2 gap-4">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="MM/YY"
                      value={cardData.expiry}
                      onChange={handleExpiryChange}
                      className={`w-full bg-white p-4 rounded-2xl border ${errors.expiry ? "border-red-500" : "border-slate-200"} focus:ring-2 focus:ring-blue-500 outline-none font-mono text-center`}
                      dir="ltr"
                    />
                    {errors.expiry && (
                      <p
                        className="text-red-500 text-[11px] mt-1 font-bold text-center"
                        dir={isAr ? "rtl" : "ltr"}
                      >
                        {errors.expiry}
                      </p>
                    )}
                  </div>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="CVC"
                      value={cardData.cvc}
                      onChange={(e) =>
                        setCardData({
                          ...cardData,
                          cvc: e.target.value
                            .replace(/\D/g, "")
                            .substring(0, cardMeta.cvc),
                        })
                      }
                      className={`w-full bg-white p-4 rounded-2xl border ${errors.cvc ? "border-red-500" : "border-slate-200"} focus:ring-2 focus:ring-blue-500 outline-none font-mono text-center`}
                      dir="ltr"
                    />
                    {errors.cvc && (
                      <p
                        className="text-red-500 text-[11px] mt-1 font-bold text-center"
                        dir={isAr ? "rtl" : "ltr"}
                      >
                        {errors.cvc}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 💰 Order Summary & Action */}
          <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <span className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">
                {t("total_to_pay")}
              </span>
              <p
                className="text-5xl font-black text-blue-600 leading-none mt-1"
                dir="ltr"
              >
                ${total.toFixed(2)}
              </p>
            </div>

            <button
              type="submit"
              disabled={isProcessing}
              className={`px-12 py-5 rounded-[24px] font-black text-lg transition-all shadow-xl active:scale-95 flex items-center justify-center min-w-[240px] w-full md:w-auto ${
                isProcessing
                  ? "bg-slate-100 text-slate-400"
                  : "bg-slate-950 text-white hover:bg-blue-600 hover:-translate-y-1"
              }`}
            >
              {isProcessing ? (
                <span className="animate-pulse text-center w-full">
                  {t("processing")}...
                </span>
              ) : (
                <span className="text-center w-full">
                  {t("confirm_purchase") || "Confirm Purchase"}
                </span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Sub-component for Payment Selection
function PaymentOption({ active, onClick, icon, label, isAr }) {
  return (
    <div
      onClick={onClick}
      className={`cursor-pointer rounded-[28px] p-5 border-2 flex flex-col items-center gap-2 transition-all duration-300 ${
        active
          ? "border-blue-600 bg-blue-50/50 text-blue-700 shadow-inner"
          : "border-slate-100 bg-white hover:border-slate-300"
      }`}
      dir={isAr ? "rtl" : "ltr"}
    >
      <span className="text-3xl">{icon}</span>
      <span className="font-black text-xs uppercase tracking-wider text-center">
        {label}
      </span>
    </div>
  );
}
