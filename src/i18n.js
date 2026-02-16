import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

const resources = {
  en: {
    translation: {
      // Direction for RTL/LTR
      direction: "ltr",

      // Navbar & General
      home: "Home",
      store: "Store",
      pharmacists: "Pharmacists",
      profile: "Profile",
      login: "Login",
      signup: "Sign Up",
      Saidality: "Saidality",

      // Home Page
      shop_by_category: "Shop by Category",
      select_department: "Select a department to start shopping",
      view_all: "View All Products",
      need_advice: "Need Advice?",
      consult_doctors: "Consult Our Doctors.",
      certified_experts: "Certified Experts",
      pharmacist_desc:
        "Licensed pharmacists are ready to help you via WhatsApp. Click here to see our team.",
      meet_experts: "Meet Our Experts",
      best_selling: "Best Selling Medicines",
      buy_now: "Buy Now",

      // Categories
      pain_relief: "Pain Relief",
      supplements: "Supplements",
      first_aid: "First Aid",
      personal_care: "Personal Care",
      pain_relief_phrase: "Fast comfort when you need it most",
      supplements_phrase: "Boost your daily vitality and energy",
      first_aid_phrase: "Be prepared for life's little accidents",
      personal_care_phrase: "Look and feel your best every day",
      baby_care_phrase: "Gentle care for your little ones",
      default_phrase: "Quality healthcare for you",

      // Slider
      slide1_title: "Healthcare at Your Doorstep",
      slide1_desc: "Get 20% off on your first order of vitamins.",
      slide2_title: "Essential Care Products",
      slide2_desc: "Trusted by over 10,000+ happy customers.",

      // Search & Products
      all_medicines: "All Medicines",
      search_placeholder: "Search for medicines, vitamins...",

      // Pharmacists
      our_pharmacists: "Our Pharmacists",
      pharmacist_subtitle: "Professional medical advice is just a click away.",
      consult_now: "Consult Now",
      chat_on_whatsapp: "Chat on WhatsApp",
      loading_experts: "Loading Experts...",
      whatsapp_message:
        "Hello Dr. {{name}}, I am a customer from MediStore and I have a question.",

      // Cart Page
      shopping_cart: "Shopping Cart",
      cart_empty: "Your cart is empty",
      cart_empty_desc: "Looks like you haven't added any medicines yet.",
      browse_meds: "Browse Medicines",
      total_amount: "Total Amount",
      checkout_now: "Checkout Now",
      item_removed: "removed from cart",
      heading_checkout: "Heading to secure checkout...",
      confirm_purchase: "Confirm Purchase",
      save_to_profile: "Save to profile",

      // Profile Page
      profile_title: "Profile",
      edit_profile: "Edit Profile",
      logout: "Logout",
      full_name: "Full Name",
      password: "Password",
      shipping_address: "Shipping Address",
      save: "Save",
      cancel: "Cancel",
      recent_orders: "Recent Orders",
      no_orders: "You haven't placed any orders yet.",
      order_id: "Order",
      click_details: "Click for details",
      default_address: "Default Address",
      no_address: "No address provided. Edit profile to update.",
      status_verified: "Status Verified",
      verified_desc:
        "Your medical profile is verified. You can now access fast-track checkout.",
      order_summary: "Order Summary",
      items_purchased: "Items Purchased",
      shipping_to: "Shipping To",
      login_required: "Please Log In to view your profile",
      go_to_login: "Go to Login",

      // Auth Pages
      login_welcome: "Welcome Back",
      email_label: "Email Address",
      password_label: "Password",
      login_btn: "Log In",
      no_account: "Don't have an account?",
      register_link: "Register",
      invalid_credentials: "Invalid email or password",

      register_title: "Create Account",
      register_subtitle: "Join our medical community today.",
      full_name_placeholder: "Full Name",
      email_placeholder: "Email Address",
      password_placeholder: "Password",
      optional_label: "Optional",
      address_placeholder: "Shipping Address",
      signup_btn: "Sign Up",
      already_have_account: "Already have an account?",
      login_link: "Login",

      // Footer
      footer_desc:
        "Providing high-quality medicines and healthcare products directly to your doorstep with care and safety.",
      quick_links: "Quick Links",
      support: "Support",
      newsletter: "Newsletter",
      newsletter_desc: "Subscribe for latest updates.",
      all_rights: "© 2025 Saidality. All rights reserved.",
      faq: "FAQ",
      shipping_policy: "Shipping Policy",
      returns: "Returns",
      contact_us: "Contact Us",
      out_of_stock: "Out of Stock",
      max_quantity_reached: "Maximum quantity reached",
      in_stock: "in stock",
      save_address: "Save this address to my profile",
      some_items_out_of_stock:
        "Some items in your cart are out of stock. Please update your cart.",
      remove_item_confirm: "Remove this item from cart?",
      remove_item: "Remove item",
      subtotal: "Subtotal",
      items: "items",
      max_reached: "Max quantity",

      checkout: "Checkout",
      payment_method: "Payment Method",
      cash_on_delivery: "Cash on Delivery",
      credit_card: "Credit Card",
      card_holder_name: "Card Holder Name",
      secure_encrypted: "Payments are secure and encrypted",
      pay: "Pay",
      processing_payment: "Processing Payment...",
      verifying_payment: "Verifying Card Details...",
      invalid_card_number: "Invalid Card Number",
      invalid_expiry: "Invalid Expiry Date",
      invalid_cvc: "CVC Required",

      // FAQ Page
      "faq.title": "Frequently Asked Questions",
      "faq.subtitle":
        "Find answers to common questions about ordering medicines, delivery, prescriptions, and more.",
      "faq.questions.safety": "Is it safe to buy medicines online?",
      "faq.questions.prescription": "How do I know if I need a prescription?",
      "faq.questions.deliveryTime": "How long does delivery take?",
      "faq.questions.paymentMethods": "What payment methods do you accept?",
      "faq.questions.returns": "Can I return medicines if I change my mind?",
      "faq.questions.emergencyDelivery": "Do you offer emergency delivery?",
      "faq.questions.packaging": "How are medicines packaged for delivery?",
      "faq.questions.pharmacistConsult":
        "Can I speak to a pharmacist before ordering?",

      "faq.answers.safety":
        "Yes, absolutely. Saidality is a licensed online pharmacy registered with the Ministry of Health. All our medicines are sourced directly from certified manufacturers and distributors. We follow strict quality control procedures and ensure all products are stored under proper conditions.",
      "faq.answers.prescription":
        "Prescription-only medicines are clearly marked with a 'Rx' symbol. For these medications, you'll need to upload a valid prescription from a licensed doctor during checkout. Over-the-counter (OTC) medicines can be purchased directly without a prescription.",
      "faq.answers.deliveryTime":
        "Standard delivery: 24-48 hours in major cities. Express delivery: 4-6 hours (available in select areas). Remote areas: 3-5 business days. Delivery times may vary during weekends and public holidays.",
      "faq.answers.paymentMethods":
        "We accept Visa, MasterCard, MADA, Apple Pay, Google Pay, bank transfers, and cash on delivery (available for orders under 500 SAR). All online payments are secured with SSL encryption.",
      "faq.answers.returns":
        "For patient safety, we cannot accept returns of prescription medicines once they leave our pharmacy. However, unopened OTC products in their original packaging can be returned within 7 days of delivery. See our full Returns Policy for details.",
      "faq.answers.emergencyDelivery":
        "Yes, we offer emergency delivery within 2 hours for critical medicines in major cities. This service is available 24/7. Please call our emergency hotline: 9200 12345 for urgent requests.",
      "faq.answers.packaging":
        "All medicines are packaged in temperature-controlled boxes when needed. We use discreet packaging for privacy. Instructions for storage are included with each delivery.",
      "faq.answers.pharmacistConsult":
        "Yes! Our licensed pharmacists are available 24/7 via live chat, phone (9200 12345), or video consultation. You can ask about drug interactions, side effects, or proper usage at no additional cost.",

      "faq.contactTitle": "Still have questions?",
      "faq.contactSubtitle":
        "Our customer support team is here to help you 24/7",
      "faq.callUs": "Call Us",
      "faq.emailUs": "Email Us",

      // Shipping Policy Page
      "shipping.title": "Shipping & Delivery Policy",
      "shipping.subtitle":
        "Fast, reliable, and temperature-controlled delivery for all your medical needs",

      "shipping.options.standard": "Standard Delivery",
      "shipping.options.express": "Express Delivery",
      "shipping.options.emergency": "Emergency Delivery",

      "shipping.times.standard": "24-48 hours in major cities",
      "shipping.times.express": "4-6 hours in selected areas",
      "shipping.times.emergency": "2 hours for critical medicines",

      "shipping.prices.standard": "FREE on orders above 200 SAR",
      "shipping.prices.express": "20 SAR",
      "shipping.prices.emergency": "50 SAR",

      "shipping.features.tracking": "Live order tracking",
      "shipping.features.insurance": "Insurance included",
      "shipping.features.regularHours": "Regular delivery hours (9AM-9PM)",
      "shipping.features.priority": "Priority handling",
      "shipping.features.extendedHours": "Extended hours (7AM-11PM)",
      "shipping.features.realTimeTracking": "Real-time GPS tracking",
      "shipping.features.pharmacistDelivery": "Pharmacist-assisted delivery",
      "shipping.features.temperatureControlled":
        "Temperature-controlled packaging",

      "shipping.coverageTitle": "Coverage Areas",

      "shipping.cities.riyadh": "Riyadh",
      "shipping.cities.jeddah": "Jeddah",
      "shipping.cities.dammam": "Dammam",
      "shipping.cities.mecca": "Mecca",
      "shipping.cities.medina": "Medina",
      "shipping.cities.other": "Other Cities",

      "shipping.delivery.riyadh": "24-48 hours",
      "shipping.delivery.jeddah": "24-48 hours",
      "shipping.delivery.dammam": "24-48 hours",
      "shipping.delivery.mecca": "24-48 hours",
      "shipping.delivery.medina": "24-48 hours",
      "shipping.delivery.other": "3-5 business days",

      "shipping.importantTitle": "Important Notes",
      "shipping.notes.prescription":
        "Prescription medicines require ID verification upon delivery",
      "shipping.notes.temperature":
        "Temperature-sensitive medicines are delivered in special packaging",
      "shipping.notes.deliveryHours":
        "Delivery available 24/7 for emergency orders",
      "shipping.notes.contactInfo":
        "Ensure your contact information is correct for smooth delivery",

      "shipping.contactTitle": "Need Help with Delivery?",
      "shipping.contactSubtitle":
        "Our delivery support team is available to assist you",
      "shipping.supportHours": "Customer Support",
      "shipping.supportTime": "24/7",
      "shipping.emergency": "Emergency Line",

      // Returns Page
      "returns.title": "Returns & Refunds Policy",
      "returns.subtitle": "Our commitment to your satisfaction and safety",

      "returns.returnableTitle": "What Can Be Returned",
      "returns.nonReturnableTitle": "What Cannot Be Returned",

      "returns.categories.otc": "Over-the-Counter (OTC) Products",
      "returns.categories.equipment": "Medical Equipment",

      "returns.items.vitamins": "Vitamins & Supplements",
      "returns.items.firstAid": "First Aid Supplies",
      "returns.items.skinCare": "Skin Care Products",
      "returns.items.babyCare": "Baby Care Products",
      "returns.items.thermometers": "Thermometers",
      "returns.items.bloodPressure": "Blood Pressure Monitors",
      "returns.items.inhalers": "Inhalers & Nebulizers",
      "returns.items.firstAidKits": "First Aid Kits",

      "returns.conditions.unopened": "Unopened and sealed",
      "returns.conditions.within7Days": "Within 7 days of delivery",
      "returns.conditions.originalPackaging": "Original packaging intact",
      "returns.conditions.unused": "Unused and in working condition",
      "returns.conditions.within14Days": "Within 14 days of delivery",
      "returns.conditions.allParts": "All parts and accessories included",

      "returns.includes": "Includes",
      "returns.conditions": "Conditions for Return",

      "returns.nonReturnable.prescription":
        "Prescription medicines (for safety reasons)",
      "returns.nonReturnable.opened": "Opened or used products",
      "returns.nonReturnable.perishable":
        "Perishable items (vaccines, insulin, etc.)",
      "returns.nonReturnable.personal":
        "Personal care items (toothbrushes, thermometers used)",
      "returns.nonReturnable.damaged": "Products damaged by customer misuse",

      "returns.note": "Important Note",
      "returns.safetyNotice":
        "For your safety and in compliance with health regulations, we cannot accept returns of prescription medicines once they have left our pharmacy.",

      "returns.processTitle": "Return Process",
      "returns.process.step1": "Request Return",
      "returns.process.desc1":
        "Initiate return request from your order history or contact our support team",
      "returns.process.time1": "Within 7 days of delivery",

      "returns.process.step2": "Pickup & Inspection",
      "returns.process.desc2":
        "Our team will schedule a pickup and inspect the product",
      "returns.process.time2": "1-2 business days",

      "returns.process.step3": "Refund Processed",
      "returns.process.desc3":
        "Refund issued to original payment method once inspection is complete",
      "returns.process.time3": "3-5 business days",

      "returns.contactTitle": "Need Help with a Return?",
      "returns.contactSubtitle":
        "Contact our returns department for assistance",
      "returns.supportHours": "Returns Department: Sun-Thu, 8AM-6PM",
      "returns.startReturn": "Start Return Request",

      // Contact Page (shared with Returns)
      "contact.title": "Contact Us",
      "contact.subtitle": "We're here to help 24/7",
      "contact.support": "Customer Support",
      "contact.emergency": "Emergency Medical Line",
      "contact.email": "Email",
      "contact.phone": "Phone",
      "contact.hours": "Hours",
      "contact.address": "Address",
      "contact.addressValue": "Al Olaya District, Riyadh 12211, Saudi Arabia",
      "contact.formTitle": "Send us a Message",
      "contact.name": "Your Name",
      "contact.emailPlaceholder": "Your Email",
      "contact.subject": "Subject",
      "contact.message": "Message",
      "contact.send": "Send Message",
      "contact.success": "Message sent successfully!",
      "contact.error": "Please fill in all fields",
    },
  },
  ar: {
    translation: {
      // Direction for RTL/LTR
      direction: "rtl",

      // Navbar & General
      home: "الرئيسية",
      store: "المتجر",
      pharmacists: "الصيادلة",
      profile: "الملف الشخصي",
      login: "تسجيل الدخول",
      signup: "إنشاء حساب",
      Saidality: "صيدليتي",
      out_of_stock: "غير متوفر في المخزون",
      max_quantity_reached: "Maximum quantity reached",
      in_stock: "in stock",

      // Home Page
      shop_by_category: "تسوق حسب الفئة",
      select_department: "اختر القسم لبدء التسوق",
      view_all: "عرض جميع المنتجات",
      need_advice: "هل تحتاج إلى نصيحة؟",
      consult_doctors: "استشر أطباءنا.",
      certified_experts: "خبراء معتمدون",
      pharmacist_desc:
        "صيادلة مرخصون مستعدون لمساعدتك عبر الواتساب. اضغط هنا لرؤية فريقنا.",
      meet_experts: "قابل خبرائنا",
      best_selling: "الأدوية الأكثر مبيعاً",
      buy_now: "اشتري الآن",

      // Categories
      pain_relief: "مسكنات الألم",
      supplements: "المكملات الغذائية",
      first_aid: "الإسعافات الأولية",
      personal_care: "العناية الشخصية",
      pain_relief_phrase: "راحة سريعة عندما تكون في أمس الحاجة إليها",
      supplements_phrase: "عزز حيويتك وطاقتك اليومية",
      first_aid_phrase: "كن مستعداً لحوادث الحياة الصغيرة",
      personal_care_phrase: "تألق بأفضل مظهر وشعور كل يوم",
      baby_care_phrase: "رعاية لطيفة لطفلك",
      default_phrase: "رعاية صحية عالية الجودة لك",

      // Slider
      slide1_title: "الرعاية الصحية عند باب منزلك",
      slide1_desc: "احصل على خصم 20% على طلبك الأول من الفيتامينات.",
      slide2_title: "منتجات العناية الأساسية",
      slide2_desc: "موثوق به من قبل أكثر من 10,000 عميل سعيد.",

      // Search & Products
      all_medicines: "جميع الأدوية",
      search_placeholder: "ابحث عن الأدوية، الفيتامينات...",

      // Pharmacists
      our_pharmacists: "صيادلتنا",
      pharmacist_subtitle: "نصيحة طبية احترافية على بعد نقرة واحدة منك.",
      consult_now: "استشر الآن",
      chat_on_whatsapp: "تحدث عبر واتساب",
      loading_experts: "جاري التحميل...",
      whatsapp_message:
        "مرحباً دكتور {{name}}، أنا عميل من صيدليتي ولديه استفسار.",

      // Cart Page
      shopping_cart: "سلة التسوق",
      cart_empty: "سلة التسوق فارغة",
      cart_empty_desc: "يبدو أنك لم تقم بإضافة أي أدوية بعد.",
      browse_meds: "تصفح الأدوية",
      total_amount: "إجمالي المبلغ",
      checkout_now: "اتمام الشراء",
      item_removed: "تمت إزالته من السلة",
      heading_checkout: "جاري الانتقال للدفع الآمن...",
      confirm_purchase: "تأكيد عملية الشراء",
      save_to_profile: "حفظ العنوان في الملف الشخصي",

      // Profile Page
      profile_title: "الملف الشخصي",
      edit_profile: "تعديل الملف",
      logout: "تسجيل الخروج",
      full_name: "الاسم الكامل",
      password: "كلمة المرور",
      shipping_address: "عنوان الشحن",
      save: "حفظ",
      cancel: "إلغاء",
      recent_orders: "الطلبات الأخيرة",
      no_orders: "لم تقم بإجراء أي طلبات بعد.",
      order_id: "طلب",
      click_details: "انقر للتفاصيل",
      default_address: "العنوان الافتراضي",
      no_address: "لم يتم توفير عنوان. عدل الملف الشخصي للتحديث.",
      status_verified: "الحالة موثقة",
      verified_desc: "ملفك الطبي موثق. يمكنك الآن الوصول إلى الدفع السريع.",
      order_summary: "ملخص الطلب",
      items_purchased: "المنتجات المشتراة",
      shipping_to: "الشحن إلى",
      login_required: "يرجى تسجيل الدخول لعرض ملفك الشخصي",
      go_to_login: "الذهاب لتسجيل الدخول",

      // Auth Pages
      login_welcome: "مرحباً بك مجدداً",
      email_label: "البريد الإلكتروني",
      password_label: "كلمة المرور",
      login_btn: "تسجيل الدخول",
      no_account: "ليس لديك حساب؟",
      register_link: "إنشاء حساب جديد",
      invalid_credentials: "البريد الإلكتروني أو كلمة المرور غير صحيحة",

      register_title: "إنشاء حساب",
      register_subtitle: "انضم إلى مجتمعنا الطبي اليوم.",
      full_name_placeholder: "الاسم الكامل",
      email_placeholder: "البريد الإلكتروني",
      password_placeholder: "كلمة المرور",
      optional_label: "اختياري",
      address_placeholder: "عنوان الشحن",
      signup_btn: "إنشاء الحساب",
      already_have_account: "لديك حساب بالفعل؟",
      login_link: "تسجيل الدخول",
      save_address: "حفظ هذا العنوان في ملفي الشخصي",
      some_items_out_of_stock:
        "بعض العناصر في سلة التسوق نفدت. يرجى تحديث سلة التسوق الخاصة بك.",

      // Footer
      footer_desc:
        "توفير أدوية ومنتجات رعاية صحية عالية الجودة مباشرة إلى باب منزلك بكل عناية وأمان.",
      quick_links: "روابط سريعة",
      support: "الدعم الفني",
      newsletter: "النشرة الإخبارية",
      newsletter_desc: "اشترك للحصول على آخر التحديثات.",
      all_rights: "© 2025 صيدليتي. جميع الحقوق محفوظة.",
      faq: "الأسئلة الشائعة",
      shipping_policy: "سياسة الشحن",
      returns: "سياسة الاسترجاع",
      contact_us: "اتصل بنا",
      remove_item_confirm: "إزالة هذا العنصر من السلة؟",
      remove_item: "إزالة العنصر",
      subtotal: "المجموع الجزئي",
      items: "عناصر",
      max_reached: "الحد الأقصى",

      checkout: "اتمام الشراء",
      payment_method: "طريقة الدفع",
      cash_on_delivery: "الدفع عند الاستلام",
      credit_card: "بطاقة ائتمان",
      card_holder_name: "اسم حامل البطاقة",
      secure_encrypted: "المدفوعات آمنة ومشفرة",
      pay: "دفع",
      processing_payment: "جاري معالجة الدفع...",
      verifying_payment: "جاري التحقق من البطاقة...",
      invalid_card_number: "رقم البطاقة غير صحيح",
      invalid_expiry: "تاريخ الانتهاء غير صحيح",
      invalid_cvc: "رمز الأمان مطلوب",
      // FAQ Page
      "faq.title": "الأسئلة الشائعة",
      "faq.subtitle":
        "ابحث عن إجابات للأسئلة الشائعة حول طلب الأدوية والتوصيل والوصفات الطبية والمزيد",
      "faq.questions.safety": "هل شراء الأدوية عبر الإنترنت آمن؟",
      "faq.questions.prescription": "كيف أعرف إذا كنت أحتاج إلى وصفة طبية؟",
      "faq.questions.deliveryTime": "كم تستغرق مدة التوصيل؟",
      "faq.questions.paymentMethods": "ما هي طرق الدفع التي تقبلونها؟",
      "faq.questions.returns": "هل يمكنني إرجاع الأدوية إذا غيرت رأيي؟",
      "faq.questions.emergencyDelivery": "هل تقدمون خدمة التوصيل الطارئ؟",
      "faq.questions.packaging": "كيف يتم تغليف الأدوية للتوصيل؟",
      "faq.questions.pharmacistConsult": "هل يمكنني التحدث مع صيدلي قبل الطلب؟",

      "faq.answers.safety":
        "نعم، بالتأكيد. صيدليتي هي صيدلية مرخصة عبر الإنترنت مسجلة في وزارة الصحة. جميع أدويتنا مصدرها مباشرة من الشركات المصنعة والموردين المعتمدين. نتبع إجراءات صارمة لمراقبة الجودة وضمان تخزين جميع المنتجات في ظل الظروف المناسبة.",
      "faq.answers.prescription":
        "يتم وضع علامة واضحة على الأدوية التي تتطلب وصفة طبية برمز 'Rx'. لهذه الأدوية، ستحتاج إلى تحميل وصفة طبية سارية من طبيب مرخص أثناء عملية الدفع. يمكن شراء الأدوية التي لا تحتاج إلى وصفة طبية مباشرة بدون وصفة.",
      "faq.answers.deliveryTime":
        "التوصيل العادي: 24-48 ساعة في المدن الرئيسية. التوصيل السريع: 4-6 ساعات (متوفر في مناطق مختارة). المناطق النائية: 3-5 أيام عمل. قد تختلف أوقات التوصيل خلال عطلات نهاية الأسبوع والعطلات الرسمية.",
      "faq.answers.paymentMethods":
        "نقبل فيزا، ماستركارد، مدى، أبل باي، جوجل باي، التحويلات البنكية، والدفع عند الاستلام (متاح للطلبات أقل من 500 ريال). جميع المدفوعات عبر الإنترنت مؤمنة بتشفير SSL.",
      "faq.answers.returns":
        "لسلامة المريض، لا يمكننا قبول إرجاع الأدوية التي تتطلب وصفة طبية بمجرد خروجها من صيدليتنا. ومع ذلك، يمكن إرجاع منتجات الأدوية التي لا تحتاج وصفة طبية غير المفتوحة في تغليفها الأصلي خلال 7 أيام من التوصيل. انظر سياسة الإرجاع الكاملة للحصول على التفاصيل.",
      "faq.answers.emergencyDelivery":
        "نعم، نقدم خدمة التوصيل الطارئ خلال ساعتين للأدوية الحرجة في المدن الرئيسية. هذه الخدمة متاحة على مدار الساعة. يرجى الاتصال بخط الطوارئ: 9200 12345 للطلبات العاجلة.",
      "faq.answers.packaging":
        "يتم تغليف جميع الأدوية في صناديق مبردة عند الحاجة. نستخدم تغليفاً غير ظاهر للخصوصية. يتم تضمين تعليمات التخزين مع كل توصيل.",
      "faq.answers.pharmacistConsult":
        "نعم! صيادلتنا المرخصون متاحون على مدار الساعة عبر الدردشة المباشرة أو الهاتف (9200 12345) أو الاستشارة عبر الفيديو. يمكنك الاستفسار عن تفاعلات الأدوية أو الآثار الجانبية أو الاستخدام السليم دون أي رسوم إضافية.",

      "faq.contactTitle": "لا زالت لديك أسئلة؟",
      "faq.contactSubtitle":
        "فريق دعم العملاء لدينا موجود لمساعدتك على مدار الساعة",
      "faq.callUs": "اتصل بنا",
      "faq.emailUs": "راسلنا عبر البريد",

      // Shipping Policy Page
      "shipping.title": "سياسة الشحن والتوصيل",
      "shipping.subtitle":
        "توصيل سريع وموثوق ومحكم درجة الحرارة لجميع احتياجاتك الطبية",

      "shipping.options.standard": "التوصيل العادي",
      "shipping.options.express": "التوصيل السريع",
      "shipping.options.emergency": "التوصيل الطارئ",

      "shipping.times.standard": "24-48 ساعة في المدن الرئيسية",
      "shipping.times.express": "4-6 ساعات في مناطق مختارة",
      "shipping.times.emergency": "ساعتان للأدوية الحرجة",

      "shipping.prices.standard": "مجاناً للطلبات فوق 200 ريال",
      "shipping.prices.express": "20 ريال",
      "shipping.prices.emergency": "50 ريال",

      "shipping.features.tracking": "تتبع الطلب مباشرة",
      "shipping.features.insurance": "تأمين مضمن",
      "shipping.features.regularHours": "ساعات توصيل عادية (9 صباحاً-9 مساءً)",
      "shipping.features.priority": "معالجة أولوية",
      "shipping.features.extendedHours": "ساعات عمل ممتدة (7 صباحاً-11 مساءً)",
      "shipping.features.realTimeTracking": "تتبع GPS فوري",
      "shipping.features.pharmacistDelivery": "توصيل بمساعدة صيدلي",
      "shipping.features.temperatureControlled": "تغليف محكم درجة الحرارة",

      "shipping.coverageTitle": "المناطق المغطاة",

      "shipping.cities.riyadh": "الرياض",
      "shipping.cities.jeddah": "جدة",
      "shipping.cities.dammam": "الدمام",
      "shipping.cities.mecca": "مكة المكرمة",
      "shipping.cities.medina": "المدينة المنورة",
      "shipping.cities.other": "مدن أخرى",

      "shipping.delivery.riyadh": "24-48 ساعة",
      "shipping.delivery.jeddah": "24-48 ساعة",
      "shipping.delivery.dammam": "24-48 ساعة",
      "shipping.delivery.mecca": "24-48 ساعة",
      "shipping.delivery.medina": "24-48 ساعة",
      "shipping.delivery.other": "3-5 أيام عمل",

      "shipping.importantTitle": "ملاحظات هامة",
      "shipping.notes.prescription":
        "الأدوية التي تتطلب وصفة طبية تحتاج إلى التحقق من الهوية عند التوصيل",
      "shipping.notes.temperature":
        "يتم توصيل الأدوية الحساسة لدرجة الحرارة في تغليف خاص",
      "shipping.notes.deliveryHours":
        "التوصيل متاح على مدار الساعة للطلبات الطارئة",
      "shipping.notes.contactInfo":
        "تأكد من صحة معلومات الاتصال الخاصة بك للتوصيل السلس",

      "shipping.contactTitle": "هل تحتاج مساعدة في التوصيل؟",
      "shipping.contactSubtitle": "فريق دعم التوصيل لدينا متاح لمساعدتك",
      "shipping.supportHours": "دعم العملاء",
      "shipping.supportTime": "على مدار الساعة",
      "shipping.emergency": "خط الطوارئ",

      // Returns Page
      "returns.title": "سياسة الإرجاع والاسترداد",
      "returns.subtitle": "التزامنا برضاك وسلامتك",

      "returns.returnableTitle": "ما يمكن إرجاعه",
      "returns.nonReturnableTitle": "ما لا يمكن إرجاعه",

      "returns.categories.otc": "المنتجات التي لا تحتاج وصفة طبية",
      "returns.categories.equipment": "المعدات الطبية",

      "returns.items.vitamins": "الفيتامينات والمكملات الغذائية",
      "returns.items.firstAid": "لوازم الإسعافات الأولية",
      "returns.items.skinCare": "منتجات العناية بالبشرة",
      "returns.items.babyCare": "منتجات العناية بالرضع",
      "returns.items.thermometers": "الترمومترات",
      "returns.items.bloodPressure": "أجهزة قياس ضغط الدم",
      "returns.items.inhalers": "البخاخات والنيبوليزر",
      "returns.items.firstAidKits": "حقائب الإسعافات الأولية",

      "returns.conditions.unopened": "غير مفتوحة ومختومة",
      "returns.conditions.within7Days": "خلال 7 أيام من التوصيل",
      "returns.conditions.originalPackaging": "التغليف الأصلي سليم",
      "returns.conditions.unused": "غير مستخدمة وبحالة عمل جيدة",
      "returns.conditions.within14Days": "خلال 14 يوم من التوصيل",
      "returns.conditions.allParts": "جميع الأجزاء والملحقات موجودة",

      "returns.includes": "يشمل",
      "returns.conditions": "شروط الإرجاع",

      "returns.nonReturnable.prescription":
        "الأدوية التي تتطلب وصفة طبية (لأسباب السلامة)",
      "returns.nonReturnable.opened": "المنتجات المفتوحة أو المستخدمة",
      "returns.nonReturnable.perishable":
        "المواد القابلة للتلف (اللقاحات، الإنسولين، إلخ)",
      "returns.nonReturnable.personal":
        "مواد العناية الشخصية (فرشاة الأسنان، الترمومترات المستخدمة)",
      "returns.nonReturnable.damaged":
        "المنتجات التالفة بسبب سوء استخدام العميل",

      "returns.note": "ملاحظة هامة",
      "returns.safetyNotice":
        "لسلامتك وامتثالاً للوائح الصحية، لا يمكننا قبول إرجاع الأدوية التي تتطلب وصفة طبية بمجرد خروجها من صيدليتنا.",

      "returns.processTitle": "عملية الإرجاع",
      "returns.process.step1": "طلب الإرجاع",
      "returns.process.desc1":
        "ابدأ طلب الإرجاع من سجل طلباتك أو اتصل بفريق الدعم",
      "returns.process.time1": "خلال 7 أيام من التوصيل",

      "returns.process.step2": "الاستلام والتفتيش",
      "returns.process.desc2": "سوف يحدد فريقنا موعد الاستلام ويتفقد المنتج",
      "returns.process.time2": "1-2 يوم عمل",

      "returns.process.step3": "معالجة الاسترداد",
      "returns.process.desc3":
        "يتم استرداد المبلغ إلى طريقة الدفع الأصلية بعد اكتمال التفتيش",
      "returns.process.time3": "3-5 أيام عمل",

      "returns.contactTitle": "هل تحتاج مساعدة في الإرجاع؟",
      "returns.contactSubtitle": "اتصل بقسم الإرجاع لدينا للحصول على المساعدة",
      "returns.supportHours": "قسم الإرجاع: الأحد-الخميس، 8 صباحاً-6 مساءً",
      "returns.startReturn": "ابدأ طلب الإرجاع",

      // Contact Page (shared with Returns)
      "contact.title": "اتصل بنا",
      "contact.subtitle": "نحن هنا لمساعدتك على مدار الساعة",
      "contact.support": "دعم العملاء",
      "contact.emergency": "خط الطوارئ الطبي",
      "contact.email": "البريد الإلكتروني",
      "contact.phone": "الهاتف",
      "contact.hours": "ساعات العمل",
      "contact.address": "العنوان",
      "contact.addressValue":
        "حي العليا، الرياض 12211، المملكة العربية السعودية",
      "contact.formTitle": "أرسل لنا رسالة",
      "contact.name": "اسمك",
      "contact.emailPlaceholder": "بريدك الإلكتروني",
      "contact.subject": "الموضوع",
      "contact.message": "الرسالة",
      "contact.send": "إرسال الرسالة",
      "contact.success": "تم إرسال الرسالة بنجاح!",
      "contact.error": "يرجى ملء جميع الحقول",
    },
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "en",
    interpolation: { escapeValue: false },
    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
    },
  });

i18n.on("languageChanged", (lng) => {
  document.documentElement.lang = lng;
  document.documentElement.dir = lng === "ar" ? "rtl" : "ltr";
  document.documentElement.style.fontFamily =
    lng === "ar" ? "'Alexandria', sans-serif" : "'Alexandria', sans-serif";
});

// Set initial direction
document.documentElement.dir = i18n.language === "ar" ? "rtl" : "ltr";
document.documentElement.lang = i18n.language;

export default i18n;
