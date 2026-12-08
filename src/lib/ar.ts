import { useRouterState } from "@tanstack/react-router";

// The Arabic pages have Arabic bodies but shared chrome. This holds the labels the
// chrome needs and the rules for moving between an English page and its Arabic twin.
const LABELS: Record<string, string> = {
  Map: "الخريطة",
  Projects: "المشاريع",
  Destinations: "المناطق",
  Calculator: "الحاسبة",
  Compare: "المقارنة",
  Announcements: "الإعلانات",
  Developers: "المطوّرون",
  Pricing: "الأسعار",
  About: "من نحن",
  Contact: "اتصل بنا",
  Broker: "الوسيط",
  Agent: "المندوب",
  "Developer Portal": "بوابة المطوّر",
  More: "المزيد",
  "Sign in": "تسجيل الدخول",
  "Sign out": "تسجيل الخروج",
  "My account": "حسابي",
  Favorites: "المفضلة",
  Explore: "استكشف",
  "Interactive Map": "الخريطة التفاعلية",
  "All Projects": "كل المشاريع",
  "For Brokers": "للوسطاء",
  Dashboard: "لوحة التحكم",
  Leads: "العملاء المحتملون",
  "Sign in to access": "سجّل الدخول للوصول",
  Company: "الشركة",
  "For Agencies": "للوكالات",
  "For Developers": "للمطوّرين",
  "Talk to us on WhatsApp": "تحدّث معنا على واتساب",
  "Unit Sizing & Availability": "المساحات والتوافر",
  "Unit Types": "أنواع وحدات",
  "Unit Type": "نوع وحدة",
  "Project price range": "نطاق أسعار المشروع",
  "Click any unit type below to view full details": "اضغط على أي نوع وحدة لعرض التفاصيل",
  "View Unit Details": "عرض تفاصيل الوحدة",
  "Average Price": "متوسط السعر",
  Range: "النطاق",
  "10% Down Payment": "مقدم 10%",
  "Est. Monthly (8Y)": "القسط الشهري التقديري (8 سنوات)",
  "Calculate Payment": "احسب القسط",
  "Unit categories": "فئات الوحدات",
  "Entry price": "سعر الدخول",
  "Max size": "أقصى مساحة",
  "Data as of": "البيانات حتى",
  "Request Live Price List": "اطلب قائمة الأسعار المتاحة",
  "Close modal": "إغلاق",
  "Unit starting price": "سعر بداية الوحدة",
  DP: "مقدم",
  "/mo": "/شهر",
  "BUA / Unit Area": "المساحة / مساحة الوحدة",
  "Garden / Unit Type": "الحديقة / نوع الوحدة",
  "Finishing Type": "نوع التشطيب",
  "Delivery Timeline": "موعد التسليم",
  "Available Units": "الوحدات المتاحة",
  "Payment Terms": "شروط السداد",
  "Open Live Mortgage & Installment Calculator": "افتح حاسبة التمويل والأقساط",
  "Register Interest for this Unit": "سجّل اهتمامك بهذه الوحدة",
  "Speak with Property Representative": "تحدّث مع ممثل العقار",
  "Size not on sheet": "المساحة غير مدرجة",
  Phase: "المرحلة",
  "type-level": "سعر إرشادي",
  "not specific units": "ليست وحدات محددة",
  "not a specific unit": "ليست وحدة محددة",
  beds: "غرف",
};

export function useArabic(): boolean {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return isArabicPath(pathname);
}

/** Arabic counting: 1 singular, 2 dual, 3-10 plural, 11-99 singular accusative. */
export function arCount(
  n: number,
  forms: { one: string; two: string; few: string; many: string },
): string {
  const abs = Math.abs(Math.trunc(n));
  if (abs === 1) return forms.one;
  if (abs === 2) return forms.two;
  if (abs >= 3 && abs <= 10) return forms.few;
  return forms.many;
}

export function arLabel(english: string): string {
  return LABELS[english] ?? english;
}

export function isArabicPath(pathname: string): boolean {
  return pathname === "/ar" || pathname.startsWith("/ar/");
}

// Arabic twins exist for the home page, a project, a destination, a developer and a
// comparison. Anything else lands on the Arabic home page rather than a 404.
const AR_TWINS = [/^\/projects\/[^/]+$/, /^\/destinations\/[^/]+$/, /^\/developers\/[^/]+$/, /^\/compare\/[^/]+$/];

export function languageSwitchTarget(pathname: string): string {
  if (isArabicPath(pathname)) {
    const rest = pathname.replace(/^\/ar(?=\/|$)/, "");
    return rest === "" ? "/" : rest;
  }
  if (pathname === "/") return "/ar";
  if (AR_TWINS.some((re) => re.test(pathname))) return `/ar${pathname}`;
  return "/ar";
}
