import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { UserPlus } from "lucide-react";

export default function Register() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
  });
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = register(
      formData.name,
      formData.email,
      formData.password,
      formData.address
    );

    if (result.success) {
      navigate("/profile");
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 animate-in fade-in zoom-in-95 duration-500">
      <div className="bg-white p-8 md:p-12 rounded-[40px] shadow-2xl shadow-slate-200/50 border border-slate-100 w-full max-w-md relative overflow-hidden">

        {/* Decorative Background Element */}
        <div className={`absolute -top-10 ${isAr ? "-left-10" : "-right-10"} w-32 h-32 bg-blue-50 rounded-full blur-3xl opacity-60`}></div>

        <div className="relative z-10">
          {/* Header with Icon near Title */}
          <div className="flex flex-col md:flex-row items-center md:items-end gap-4 mb-2">
            <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-200 shrink-0">
              <UserPlus size={26} className={isAr ? "-scale-x-100" : ""} />
            </div>
            <div className="text-center md:text-start">
              <h1 className="text-3xl md:text-3xl font-black text-slate-900 tracking-tight leading-none mb-3">
                {t('register_title')}
              </h1>
            </div>
          </div>

          <p className="text-slate-400 font-medium mb-8 text-center md:text-start text-sm leading-relaxed">
            {t('register_subtitle')}
          </p>

          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-2xl mb-6 text-sm font-bold border border-red-100 flex items-center gap-3">
              <span className="w-1.5 h-1.5 bg-red-600 rounded-full animate-pulse"></span>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder={t('full_name_placeholder')}
              required
              className="w-full p-4 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-bold text-slate-900 text-start"
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />

            <input
              type="email"
              placeholder={t('email_placeholder')}
              required
              className="w-full p-4 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-bold text-slate-900 text-start"
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />

            <input
              type="password"
              placeholder={t('password_placeholder')}
              required
              className="w-full p-4 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-bold text-slate-900 text-start"
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />

            <div className="pt-2 text-start">
              <label className="text-[10px] font-black text-slate-400 ms-1 uppercase tracking-widest">
                {t('optional_label')}
              </label>
              <textarea
                placeholder={t('address_placeholder')}
                className="w-full p-4 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none resize-none transition-all font-bold text-slate-900 text-start"
                rows="2"
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              />
            </div>

            <button className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black hover:bg-slate-800 transition shadow-xl active:scale-95 flex items-center justify-center gap-2 mt-2">
              {t('signup_btn')}
            </button>
          </form>

          <p className="mt-8 text-center text-slate-500 font-medium text-sm">
            {t('already_have_account')}{" "}
            <Link to="/login" className="text-blue-600 font-black hover:underline decoration-2 underline-offset-4">
              {t('login_link')}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
