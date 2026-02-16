import React, { useState } from "react";
import {
  ChevronDown,
  Package,
  Shield,
  Truck,
  CreditCard,
  Clock,
  Pill,
  AlertCircle,
  Phone, // Added Phone import
  Mail, // Added Mail import
} from "lucide-react";
import { useTranslation } from "react-i18next";

export default function FaqPage() {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: t("faq.questions.safety"),
      answer: t("faq.answers.safety"),
      icon: <Shield size={20} className="text-blue-600" />,
    },
    {
      question: t("faq.questions.prescription"),
      answer: t("faq.answers.prescription"),
      icon: <Pill size={20} className="text-blue-600" />,
    },
    {
      question: t("faq.questions.deliveryTime"),
      answer: t("faq.answers.deliveryTime"),
      icon: <Truck size={20} className="text-blue-600" />,
    },
    {
      question: t("faq.questions.paymentMethods"),
      answer: t("faq.answers.paymentMethods"),
      icon: <CreditCard size={20} className="text-blue-600" />,
    },
    {
      question: t("faq.questions.returns"),
      answer: t("faq.answers.returns"),
      icon: <AlertCircle size={20} className="text-blue-600" />,
    },
    {
      question: t("faq.questions.emergencyDelivery"),
      answer: t("faq.answers.emergencyDelivery"),
      icon: <Clock size={20} className="text-blue-600" />,
    },
    {
      question: t("faq.questions.packaging"),
      answer: t("faq.answers.packaging"),
      icon: <Package size={20} className="text-blue-600" />,
    },
    {
      question: t("faq.questions.pharmacistConsult"),
      answer: t("faq.answers.pharmacistConsult"),
      icon: <Pill size={20} className="text-blue-600" />,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-12">
      <div className="max-w-4xl mx-auto px-4 rtl:mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black text-slate-900 mb-4">
            {t("faq.title")}
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            {t("faq.subtitle")}
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              dir={t("direction")}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-6 text-left flex items-center justify-between hover:bg-slate-50 transition-colors rtl:flex-row-reverse"
              >
                <div className="flex items-center gap-4 rtl:flex-row-reverse rtl:gap-4">
                  <div className="bg-blue-50 p-2 rounded-lg">{faq.icon}</div>
                  <h3 className="text-lg font-bold text-slate-800 text-start rtl:text-end">
                    {faq.question}
                  </h3>
                </div>
                <ChevronDown
                  size={20}
                  className={`text-slate-500 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-6 pb-6 rtl:pr-6 rtl:pl-6">
                  <div className="pl-14 border-l-2 border-blue-200 rtl:border-l-0 rtl:border-r-2 rtl:border-blue-200 rtl:pr-14 rtl:pl-0">
                    <p className="text-slate-600 leading-relaxed text-start rtl:text-end">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-slate-900 mb-4">
            {t("faq.contactTitle")}
          </h3>
          <p className="text-slate-600 mb-6">{t("faq.contactSubtitle")}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+963954961608"
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors"
            >
              <Phone size={18} />
              {t("faq.callUs")}: 0954961608
            </a>
            <a
              href="mailto:waleedktesh81@gmail.com"
              className="inline-flex items-center gap-2 border border-blue-600 text-blue-600 px-6 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors"
            >
              <Mail size={18} />
              {t("faq.emailUs")}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
