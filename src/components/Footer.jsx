import {
  Pill,
  Facebook,
  Twitter,
  Instagram,
  Mail,
  Phone,
  MessageCircle,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";

  const whatsappNumber = "963954961608";
  const defaultMessage = isAr
    ? "مرحباً، أود الاستفسار عن خدماتكم"
    : "Hello, I'd like to inquire about your services";

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(defaultMessage)}`;

  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8 mt-24 rounded-t-[40px] font-alexandria">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 mb-12">
        {/* Brand Section */}
        <div className="space-y-6 text-start rtl:text-end">
          <div className="flex items-center gap-3 text-blue-400 font-black text-2xl rtl:flex-row-reverse">
            <Pill size={32} className={isAr ? "-scale-x-100" : ""} />
            <span className="tracking-tight">Saidality</span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed font-medium">
            {t("footer_desc")}
          </p>
          <div className="flex gap-4 rtl:flex-row-reverse">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-blue-400 transition"
            >
              <Facebook size={20} />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-pink-400 transition"
            >
              <Instagram size={20} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="text-start rtl:text-end">
          <h3 className="font-black text-lg mb-6 text-white uppercase tracking-wider">
            {t("quick_links")}
          </h3>
          <ul className="space-y-3 text-slate-400 font-bold text-sm">
            <li>
              <Link to="/" className="hover:text-blue-400 transition block">
                {t("home")}
              </Link>
            </li>
            <li>
              <Link
                to="/store"
                className="hover:text-blue-400 transition block"
              >
                {t("store")}
              </Link>
            </li>
            <li>
              <Link
                to="/profile"
                className="hover:text-blue-400 transition block"
              >
                {t("profile")}
              </Link>
            </li>
            <li>
              <Link to="/cart" className="hover:text-blue-400 transition block">
                {t("shopping_cart")}
              </Link>
            </li>
            <li>
              <Link
                to="/pharmacists"
                className="hover:text-blue-400 transition block"
              >
                {t("pharmacists")}
              </Link>
            </li>
          </ul>
        </div>

        {/* Support Section */}
        <div className="text-start rtl:text-end">
          <h3 className="font-black text-lg mb-6 text-white uppercase tracking-wider">
            {t("support")}
          </h3>
          <ul className="space-y-3 text-slate-400 font-bold text-sm">
            <li>
              <Link to="/faq" className="hover:text-blue-400 transition block">
                {t("faq")}
              </Link>
            </li>
            <li>
              <Link
                to="/shipping-policy"
                className="hover:text-blue-400 transition block"
              >
                {t("shipping_policy")}
              </Link>
            </li>
            <li>
              <Link
                to="/returns"
                className="hover:text-blue-400 transition block"
              >
                {t("returns")}
              </Link>
            </li>
            <li>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-400 transition block"
              >
                {t("contact_us")}
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter & Contact Section */}
        <div className="text-start rtl:text-end">
          <h3 className="font-black text-lg mb-6 text-white uppercase tracking-wider">
            {t("newsletter")}
          </h3>
          <p className="text-slate-400 text-sm mb-6 font-medium">
            {t("newsletter_desc")}
          </p>
          <div className="flex bg-slate-800/50 p-1.5 rounded-2xl border border-slate-700/50 focus-within:border-blue-500 transition-all rtl:flex-row-reverse">
            <input
              type="email"
              placeholder={t("email_placeholder")}
              className="bg-transparent px-4 py-2 w-full outline-none text-sm font-bold placeholder:text-slate-600 rtl:text-end"
            />
            <button className="bg-blue-600 p-3 rounded-xl hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/20 transition-all active:scale-95">
              <Mail size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="border-t border-slate-800/50 pt-8 text-center text-slate-500 text-xs font-bold tracking-widest uppercase">
          {t("all_rights")}
        </div>
      </div>
    </footer>
  );
}
