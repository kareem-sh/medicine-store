import React from "react"; // تم تصحيح Import إلى import
import {
  Truck,
  Clock,
  MapPin,
  Shield,
  Package,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

export default function ShippingPolicyPage() {
  const shippingOptions = [
    {
      name: "شحن عادي (بين المحافظات)",
      time: "2 - 4 أيام عمل",
      price: "$2.00",
      icon: <Truck size={24} />,
      features: [
        "توصيل عبر شركات الشحن المحلية",
        "تأمين على الطرود الحساسة",
        "خدمة التوصيل للمكتب أو المنزل",
      ],
    },
    {
      name: "شحن سريع (ضمن المحافظة)",
      time: "خلال 24 ساعة",
      price: "$1.00",
      icon: <Clock size={24} />,
      features: [
        "توصيل فوري عبر دراجات نارية",
        "أولوية في التجهيز",
        "خدمة الدفع عند الاستلام",
      ],
    },
    {
      name: "شحن طارئ (أدوية ومستلزمات)",
      time: "خلال ساعتين",
      price: "$3.50",
      icon: <AlertCircle size={24} />,
      features: [
        "تتبع حي لموقع المندوب",
        "نقل مبرد للأدوية الحساسة",
        "متوفر على مدار 24 ساعة",
      ],
    },
  ];

  const coverageAreas = [
    { city: "دمشق وريفها", delivery: "توصيل يومي" },
    { city: "حلب", delivery: "توصيل يومي" },
    { city: "حمص وحماة", delivery: "توصيل يومي" },
    { city: "اللاذقية وطرطوس", delivery: "توصيل يومي" },
    { city: "السويداء ودرعا", delivery: "3 مرات أسبوعياً" },
    { city: "المحافظات الشرقية", delivery: "حسب توفر الطرق" },
  ];

  return (
    <div
      className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-12"
      dir="rtl"
    >
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
            <Truck size={32} className="text-blue-600" />
          </div>
          <h1 className="text-4xl font-black text-slate-900 mb-4">
            سياسة الشحن والتوصيل في سوريا
          </h1>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            نحن نضمن وصول طلباتكم إلى كافة المحافظات السورية بأمان ودقة عالية،
            مع مراعاة ظروف الشحن اللوجستية.
          </p>
        </div>

        {/* Shipping Options */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {shippingOptions.map((option, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-blue-50 rounded-lg">{option.icon}</div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">
                    {option.name}
                  </h3>
                  <p className="text-blue-600 font-bold">{option.price}</p>
                </div>
              </div>
              <p className="text-slate-600 mb-4 font-medium">
                مدة التوصيل: {option.time}
              </p>
              <ul className="space-y-2">
                {option.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-slate-700"
                  >
                    <CheckCircle
                      size={18}
                      className="text-green-500 flex-shrink-0 mt-0.5"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {/* Coverage Areas */}
        <div className="bg-white rounded-2xl border border-slate-200 p-8 mb-12">
          <div className="flex items-center gap-3 mb-6">
            <MapPin size={24} className="text-blue-600" />
            <h2 className="text-2xl font-bold text-slate-900">
              مناطق التغطية في سوريا
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {coverageAreas.map((area, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-blue-50 transition-colors"
              >
                <span className="font-bold text-slate-800">{area.city}</span>
                <span className="text-slate-600 text-sm">{area.delivery}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Important Notes */}
        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-8">
          <div className="flex items-start gap-4">
            <AlertCircle
              size={24}
              className="text-blue-600 flex-shrink-0 mt-1"
            />
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                ملاحظات هامة للشحن الداخلي
              </h3>
              <ul className="space-y-2 text-slate-700 list-disc list-inside">
                <li>
                  يتم تسعير الخدمات بالدولار وتُدفع بما يعادلها حسب سعر الصرف
                  المتفق عليه.
                </li>
                <li>
                  يجب إبراز الهوية الشخصية عند استلام الطرود من مكاتب الشحن.
                </li>
                <li>
                  نحن غير مسؤولين عن التأخير الناتج عن الحواجز أو إغلاق الطرق
                  الدولية.
                </li>
                <li>
                  يرجى التأكد من سلامة الطرد قبل مغادرة مندوب التوصيل أو مكتب
                  الشحن.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="mt-12 text-center">
          <h3 className="text-2xl font-bold text-slate-900 mb-4">
            هل لديك استفسار عن شحنتك؟
          </h3>
          <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
            فريق خدمة العملاء متواجد لمساعدتكم في تتبع شحناتكم بين المحافظات.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <div className="bg-white border border-slate-200 rounded-xl p-4 min-w-[200px]">
              <div className="font-bold text-slate-900 mb-1">ساعات العمل</div>
              <div className="text-slate-600">9:00 صباحاً - 6:00 مساءً</div>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4 min-w-[200px]">
              <div className="font-bold text-slate-900 mb-1">
                الدعم الفني (واتساب)
              </div>
              <div className="text-slate-600" dir="ltr">
                +963 954961608
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
