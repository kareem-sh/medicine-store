import { useState, useEffect } from "react";
import { MessageCircle, X, ShieldCheck, Loader2 } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Pharmacists() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";

  const [pharmacists, setPharmacists] = useState([]);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/pharmacists.json")
      .then((res) => res.json())
      .then((data) => {
        setPharmacists(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading pharmacists:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="animate-spin text-blue-600" size={40} />
          <p className="text-slate-500 font-bold text-sm md:text-base">
            {t("loading_experts", "Loading Experts...")}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-12 pb-20 max-w-7xl mx-auto px-4 pt-10 animate-in fade-in duration-700">
      <div className="text-center space-y-3">
        {/* Alexandria scaling: Reduced from text-5xl to text-3xl/4xl */}
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
          {t("our_pharmacists", "Our Pharmacists")}
        </h1>
        <p className="text-slate-500 max-w-xl mx-auto font-medium text-sm md:text-base">
          {t(
            "pharmacist_subtitle",
            "Professional medical advice is just a click away.",
          )}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {pharmacists.map((doc) => (
          <div
            key={doc.id}
            onClick={() => setSelectedDoc(doc)}
            className="bg-white rounded-[45px] p-5 border border-slate-100 hover:shadow-2xl hover:-translate-y-2 transition-all cursor-pointer group"
          >
            {/* Added aspect ratio container */}
            <div className="relative aspect-square rounded-[35px] overflow-hidden mb-6">
              <img
                src={doc.image}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                alt={isAr ? doc.name_ar : doc.name_en}
              />
              <div className="absolute top-4 end-4 bg-white/90 backdrop-blur-md p-2 rounded-full text-blue-600 shadow-lg">
                <ShieldCheck size={20} />
              </div>
            </div>
            {/* Dynamic Language Selection */}
            <h3 className="text-xl md:text-2xl font-black text-slate-800 group-hover:text-blue-600 transition-colors tracking-tight">
              {isAr ? doc.name_ar : doc.name_en}
            </h3>
            <p className="text-blue-600 font-bold mb-5 text-sm md:text-base">
              {isAr ? doc.specialty_ar : doc.specialty_en}
            </p>
            <div className="w-full py-3.5 bg-slate-900 text-white rounded-2xl font-bold group-hover:bg-blue-600 transition-all text-center text-sm">
              {t("consult_now", "Consult Now")}
            </div>
          </div>
        ))}
      </div>

      {/* Modal View */}
      {selectedDoc && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-[50px] max-w-2xl w-full p-8 md:p-10 relative shadow-2xl overflow-hidden">
            <button
              onClick={() => setSelectedDoc(null)}
              className="absolute top-6 end-6 p-3 hover:bg-slate-100 rounded-full transition-colors z-10"
            >
              <X size={24} />
            </button>

            <div className="flex flex-col md:flex-row gap-8 items-center">
              {/* Added aspect ratio to modal image */}
              <div className="relative aspect-square w-48 md:w-56">
                <img
                  src={selectedDoc.image}
                  className="w-full h-full rounded-[40px] object-cover shadow-2xl border-4 border-white"
                  alt={isAr ? selectedDoc.name_ar : selectedDoc.name_en}
                />
              </div>
              <div className="space-y-5 flex-1 text-center md:text-start">
                <div>
                  <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-1 tracking-tight">
                    {isAr ? selectedDoc.name_ar : selectedDoc.name_en}
                  </h2>
                  <span className="inline-block bg-blue-100 text-blue-600 px-4 py-1 rounded-full font-bold text-[10px] md:text-xs uppercase tracking-widest">
                    {isAr ? selectedDoc.specialty_ar : selectedDoc.specialty_en}
                  </span>
                </div>

                <p className="text-slate-600 leading-relaxed font-medium text-sm md:text-base">
                  {isAr ? selectedDoc.bio_ar : selectedDoc.bio_en}
                </p>

                <a
                  href={`https://wa.me/${selectedDoc.phone}?text=${encodeURIComponent(
                    isAr
                      ? `مرحباً دكتور ${selectedDoc.name_ar}، أنا عميل من متجر ميدي ستور ولدي استفسار.`
                      : `Hello Dr. ${selectedDoc.name_en}, I am a customer from MediStore and I have a question.`,
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-[20px] font-bold hover:bg-[#128C7E] hover:scale-[1.03] transition-all shadow-xl shadow-green-200 w-full text-sm md:text-base"
                >
                  <MessageCircle size={22} />{" "}
                  {t("chat_on_whatsapp", "Chat on WhatsApp")}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
