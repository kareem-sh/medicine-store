import { Link } from "react-router-dom";
import { ShoppingCart, User, Pill, Languages } from "lucide-react"; // Added Languages icon
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useTranslation } from "react-i18next"; // 1. Import translation hook

export default function Navbar() {
  const { cart } = useCart();
  const { user } = useAuth();
  const { t, i18n } = useTranslation(); // 2. Destructure t and i18n

  const toggleLanguage = () => {
    const newLang = i18n.language === "en" ? "ar" : "en";
    i18n.changeLanguage(newLang);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo - Note the use of 'gap-2' which works for both RTL/LTR */}
        <Link
          to="/"
          className="flex items-center font-alexandria gap-2 text-blue-600 font-black text-2xl"
        >
          <Pill size={32} /> <span>{t("Saidality")}</span>
        </Link>

        {/* Center Links - Translated */}
        <div className="hidden md:flex gap-8 font-bold text-slate-500">
          <Link to="/" className="hover:text-blue-600 transition">
            {t("home", "Home")}
          </Link>
          <Link to="/store" className="hover:text-blue-600 transition">
            {t("store", "Store")}
          </Link>
          <Link to="/pharmacists" className="hover:text-blue-600 transition">
            {t("pharmacists", "Pharmacists")}
          </Link>
          {user && (
            <Link to="/profile" className="hover:text-blue-600 transition">
              {t("profile", "Profile")}
            </Link>
          )}
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-3">
          {/* Language Switcher Button */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-2 p-2 px-3 text-slate-600 hover:bg-blue-50 hover:text-blue-600 rounded-xl transition-all border border-transparent hover:border-blue-100"
          >
            <Languages size={20} />
            <span className="text-xs font-black uppercase">
              {i18n.language === "en" ? "AR" : "EN"}
            </span>
          </button>

          {/* Cart Icon */}
          <Link
            to="/cart"
            className="relative p-2.5 text-slate-600 hover:bg-slate-100 rounded-xl transition"
          >
            <ShoppingCart size={22} />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-white">
                {cart.length}
              </span>
            )}
          </Link>

          {/* Auth Section - Use 'ps' and 'pe' instead of 'pl' and 'pr' */}
          {user ? (
            <Link
              to="/profile"
              className="flex items-center gap-2 p-1 pe-4 bg-slate-50 rounded-full border border-slate-100 hover:bg-slate-100 transition"
            >
              <div className="bg-blue-600 p-1.5 rounded-full text-white">
                <User size={18} />
              </div>
              <span className="text-sm font-bold text-slate-700">
                {user.name.split(" ")[0]}
              </span>
            </Link>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="hidden sm:flex items-center gap-2 text-sm font-bold text-slate-600 px-4 py-2 hover:text-blue-600 transition"
              >
                {t("login", "Login")}
              </Link>
              <Link
                to="/register"
                className="bg-slate-900 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-blue-600 transition shadow-lg shadow-slate-200 hover:shadow-blue-100"
              >
                {t("signup", "Sign Up")}
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
