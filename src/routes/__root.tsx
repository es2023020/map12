import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  ScrollRestoration,
} from "@tanstack/react-router";
import { type ReactNode } from "react";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { PasswordGate } from "@/components/PasswordGate";
import { Toaster } from "@/components/ui/sonner";

import appCss from "../styles.css?url";

const SITE_NAME = "Property Atlas";
const SITE_DESCRIPTION =
  "Property Atlas is a real estate intelligence platform for Egyptian brokers.";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error("[Route Error]", error);
  const router = useRouter();

  const errorMessage =
    error instanceof Error
      ? error.message
      : typeof error === "object" && error !== null && "message" in error
      ? String((error as any).message)
      : String(error || "Unknown error");

  const errorStack = error instanceof Error ? error.stack : undefined;

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>

        {errorMessage && errorMessage !== "Unknown error" && (
          <div className="mt-4 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-left">
            <p className="font-mono text-xs font-semibold text-destructive break-words">
              {errorMessage}
            </p>
            {errorStack && (
              <details className="mt-2 text-[10px] text-muted-foreground">
                <summary className="cursor-pointer hover:underline">Stack Trace</summary>
                <pre className="mt-1 max-h-36 overflow-auto whitespace-pre-wrap font-mono p-1 bg-black/5 rounded">
                  {errorStack}
                </pre>
              </details>
            )}
          </div>
        )}

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: `${SITE_NAME} — Egypt's property intelligence platform` },
      { name: "description", content: SITE_DESCRIPTION },
      { name: "robots", content: "index, follow" },
      {
        property: "og:title",
        content: `${SITE_NAME} — Real-estate intelligence for Egyptian brokers`,
      },
      { property: "og:description", content: SITE_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/logo.png" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: `${SITE_NAME} — Real-estate intelligence for Egyptian brokers`,
      },
      { name: "twitter:description", content: SITE_DESCRIPTION },
      { name: "twitter:image", content: "/logo.png" },
    ],
    links: [
      { rel: "canonical", href: "https://propertyatlas.vercel.app" },
      { rel: "alternate", hrefLang: "en", href: "https://propertyatlas.vercel.app" },
      { rel: "alternate", hrefLang: "ar", href: "https://propertyatlas.vercel.app" },
      { rel: "alternate", hrefLang: "x-default", href: "https://propertyatlas.vercel.app" },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&display=swap",
      },
      {
        rel: "stylesheet",
        href: "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Analytics />
        <SpeedInsights />
        <Scripts />
      </body>
    </html>
  );
}

import { useEffect } from "react";
import { useStore } from "@/lib/store";

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const user = useStore((s) => s.user);
  const incrementUserTimeSpent = useStore((s) => s.incrementUserTimeSpent);

  useEffect(() => {
    // One-time cleanup: if the old localStorage entry is bloated (>500 KB),
    // remove it so the app can rehydrate cleanly with the new partialize config.
    try {
      const raw = localStorage.getItem("property-atlas-broker") || localStorage.getItem("proptrack-broker");
      if (raw && raw.length > 500_000) {
        localStorage.removeItem("property-atlas-broker");
        localStorage.removeItem("proptrack-broker");
        console.info("[store] Cleared oversized localStorage entry — will rehydrate fresh.");
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (!user) return;

    // Track time spent: check every 15 seconds, increment if browser window is focused
    const interval = setInterval(() => {
      if (typeof document !== "undefined" && document.hasFocus()) {
        incrementUserTimeSpent(user.email, 15);
      }
    }, 15000);

    return () => clearInterval(interval);
  }, [user, incrementUserTimeSpent]);

  return (
    <QueryClientProvider client={queryClient}>
      <PasswordGate>
        <Outlet />
      </PasswordGate>
      <Toaster />
    </QueryClientProvider>
  );
}
