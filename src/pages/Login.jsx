import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LogIn } from "lucide-react";

export default function Login() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await login(email, password);
    if (result.success) {
      navigate("/profile");
    } else {
      setError(t('invalid_credentials'));
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 animate-in fade-in zoom-in-95 duration-500">
      <div className="bg-white p-8 md:p-12 rounded-[40px] shadow-2xl shadow-slate-200/50 border border-slate-100 w-full max-w-md relative overflow-hidden">

        {/* 1. Fixed Decorative Circle Position */}
        <div className={`absolute -top-10 ${isAr ? "-left-10" : "-right-10"} w-32 h-32 bg-blue-50 rounded-full blur-3xl opacity-60`}></div>

<div className="relative z-10">
  {/* Icon and Title Flex Container */}
  <div className="flex flex-col md:flex-row items-center md:items-end gap-4 mb-6">
    {/* The Icon Box */}
    <div className={`w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-200 shrink-0`}>
      <LogIn
        size={28}
        className={`transition-transform duration-300 ${isAr ? "-scale-x-100" : ""}`}
      />
    </div>

    {/* The Title */}
    <div className="text-center md:text-start">
      <h1 className="text-3xl md:text-3xl font-black text-slate-900 tracking-tight leading-none">
        {t('login_welcome')}
      </h1>
    </div>
  </div>

  <p className="text-slate-400 font-medium mb-8 text-center md:text-start text-sm leading-relaxed">
    {isAr ? "قم بتسجيل الدخول للوصول إلى حسابك" : "Please enter your details to sign in."}
  </p>

          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-2xl mb-6 text-sm font-bold border border-red-100 flex items-center gap-3">
              <span className="w-1.5 h-1.5 bg-red-600 rounded-full animate-pulse"></span>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5 text-start">
              <label className="block font-black text-slate-700 text-[16px] uppercase tracking-[0.15em] ms-1">
                {t('email_label')}
              </label>
              <input
                type="email"
                required
                placeholder="name@example.com"
                className="w-full p-4 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-bold text-slate-900"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="space-y-1.5 text-start">
              <label className="block font-black text-slate-700 text-[16px] uppercase tracking-[0.15em] ms-1">
                {t('password_label')}
              </label>
              <input
                type="password"
                required
                placeholder="••••••••"
                className="w-full p-4 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-bold text-slate-900"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-200 transition-all active:scale-95 flex items-center justify-center gap-2 mt-4 text-lg">
              {t('login_btn')}
            </button>
          </form>

          <p className="mt-8 text-center text-slate-500 font-medium text-sm">
            {t('no_account')}{" "}
            <Link to="/register" className="text-blue-600 font-black hover:underline decoration-2 underline-offset-4">
              {t('register_link')}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
