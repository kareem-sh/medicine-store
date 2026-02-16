import React from "react";
import {
  RefreshCw,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  Package,
  Shield,
  Phone,
  Mail, // Added Mail import
} from "lucide-react";
import { useTranslation } from "react-i18next";

export default function ReturnsPage() {
  const { t } = useTranslation();

  const returnableItems = [
    {
      category: t("returns.categories.otc"),
      items: [
        t("returns.items.vitamins"),
        t("returns.items.firstAid"),
        t("returns.items.skinCare"),
        t("returns.items.babyCare"),
      ],
      conditions: [
        t("returns.conditions.unopened"),
        t("returns.conditions.within7Days"),
        t("returns.conditions.originalPackaging"),
      ],
      icon: <Package size={20} />,
    },
    {
      category: t("returns.categories.equipment"),
      items: [
        t("returns.items.thermometers"),
        t("returns.items.bloodPressure"),
        t("returns.items.inhalers"),
        t("returns.items.firstAidKits"),
      ],
      conditions: [
        t("returns.conditions.unused"),
        t("returns.conditions.within14Days"),
        t("returns.conditions.allParts"),
      ],
      icon: <Shield size={20} />,
    },
  ];

  const nonReturnableItems = [
    t("returns.nonReturnable.prescription"),
    t("returns.nonReturnable.opened"),
    t("returns.nonReturnable.perishable"),
    t("returns.nonReturnable.personal"),
    t("returns.nonReturnable.damaged"),
  ];

  const processSteps = [
    {
      step: t("returns.process.step1"),
      description: t("returns.process.desc1"),
      time: t("returns.process.time1"),
      icon: <Clock size={20} />,
    },
    {
      step: t("returns.process.step2"),
      description: t("returns.process.desc2"),
      time: t("returns.process.time2"),
      icon: <RefreshCw size={20} />,
    },
    {
      step: t("returns.process.step3"),
      description: t("returns.process.desc3"),
      time: t("returns.process.time3"),
      icon: <CheckCircle size={20} />,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
            <RefreshCw size={32} className="text-blue-600" />
          </div>
          <h1 className="text-4xl font-black text-slate-900 mb-4">
            {t("returns.title")}
          </h1>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            {t("returns.subtitle")}
          </p>
        </div>

        {/* What Can Be Returned */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <CheckCircle className="text-green-600" />
            <span className="text-start rtl:text-end">
              {t("returns.returnableTitle")}
            </span>
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {returnableItems.map((category, index) => (
              <div
                key={index}
                className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-md transition-shadow"
                dir={t("direction")}
              >
                <div className="flex items-center gap-3 mb-4 rtl:flex-row-reverse">
                  <div className="p-2 bg-green-50 rounded-lg">
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 text-start rtl:text-end">
                    {category.category}
                  </h3>
                </div>

                <div className="mb-4">
                  <h4 className="font-bold text-slate-700 mb-2 text-start rtl:text-end">
                    {t("returns.includes")}
                  </h4>
                  <ul className="space-y-1">
                    {category.items.map((item, idx) => (
                      <li
                        key={idx}
                        className="text-slate-600 flex items-start gap-2 rtl:flex-row-reverse"
                      >
                        <div className="w-1 h-1 bg-green-500 rounded-full mt-2" />
                        <span className="text-start rtl:text-end">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-slate-700 mb-2 text-start rtl:text-end">
                    {t("returns.conditions")}
                  </h4>
                  <ul className="space-y-1">
                    {category.conditions.map((condition, idx) => (
                      <li
                        key={idx}
                        className="text-sm text-slate-600 flex items-start gap-2 rtl:flex-row-reverse"
                      >
                        <AlertTriangle
                          size={14}
                          className="text-amber-500 flex-shrink-0 mt-0.5"
                        />
                        <span className="text-start rtl:text-end">
                          {condition}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* What Cannot Be Returned */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <XCircle className="text-red-600" />
            <span className="text-start rtl:text-end">
              {t("returns.nonReturnableTitle")}
            </span>
          </h2>
          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <ul className="space-y-3">
              {nonReturnableItems.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 p-3 bg-red-50 rounded-lg rtl:flex-row-reverse"
                  dir={t("direction")}
                >
                  <XCircle
                    size={18}
                    className="text-red-500 flex-shrink-0 mt-0.5"
                  />
                  <span className="text-slate-700 text-start rtl:text-end">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
              <p
                className="text-slate-700 text-start rtl:text-end"
                dir={t("direction")}
              >
                <strong>{t("returns.note")}:</strong>{" "}
                {t("returns.safetyNotice")}
              </p>
            </div>
          </div>
        </div>

        {/* Return Process */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            {t("returns.processTitle")}
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {processSteps.map((step, index) => (
              <div
                key={index}
                className="bg-white border border-slate-200 rounded-2xl p-6 relative"
                dir={t("direction")}
              >
                <div className="absolute -top-3 -right-3 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                  {index + 1}
                </div>
                <div className="flex items-center gap-3 mb-4 rtl:flex-row-reverse">
                  <div className="p-2 bg-blue-50 rounded-lg">{step.icon}</div>
                  <h3 className="text-lg font-bold text-slate-900 text-start rtl:text-end">
                    {step.step}
                  </h3>
                </div>
                <p className="text-slate-600 mb-3 text-start rtl:text-end">
                  {step.description}
                </p>
                <div className="text-sm text-blue-600 font-bold text-start rtl:text-end">
                  {step.time}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact & Support Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="lg:w-2/3" dir={t("direction")}>
              <h2 className="text-2xl font-bold mb-4 text-start rtl:text-end">
                {t("returns.contactTitle")}
              </h2>
              <p className="text-blue-100 mb-2 text-start rtl:text-end">
                {t("returns.contactSubtitle")}
              </p>
              <div className="flex flex-wrap gap-4 mt-4">
                <div className="flex items-center gap-2 rtl:flex-row-reverse">
                  <Phone size={18} />
                  <span>9200 12345</span>
                </div>
                <div className="flex items-center gap-2 rtl:flex-row-reverse">
                  <Mail size={18} />
                  <span>returns@saidality.com</span>
                </div>
                <div className="flex items-center gap-2 rtl:flex-row-reverse">
                  <Clock size={18} />
                  <span>{t("returns.supportHours")}</span>
                </div>
              </div>
            </div>
            <div className="lg:w-1/3 text-center">
              <button className="bg-white text-blue-600 font-bold px-8 py-3 rounded-xl hover:bg-blue-50 transition-colors">
                {t("returns.startReturn")}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
