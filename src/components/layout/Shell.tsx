import type { ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import { isArabicPath } from "@/lib/ar";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export function Shell({ children, noFooter }: { children: ReactNode; noFooter?: boolean }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const ar = isArabicPath(pathname);
  return (
    <div lang={ar ? "ar" : "en"} dir={ar ? "rtl" : "ltr"} className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      {!noFooter && <Footer />}
    </div>
  );
}
