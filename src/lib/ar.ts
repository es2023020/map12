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
};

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
