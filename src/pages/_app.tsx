import "@/styles/globals.css";

import Cookie from "@/cookie";
import type { ThemeType } from "@/interfaces";
import {
  cancelPendingPageTransition,
  fadePageIfNeeded,
} from "@/lib/view-transition";
import AppProvider from "@/providers/app-provider";
import type { AppProps } from "next/app";
import { useRouter } from "next/router";
import { useEffect, useRef } from "react";

const isThemeType = (value: string): value is ThemeType =>
  value === "light" || value === "dark";

export default function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleStorage(event: StorageEvent) {
      if (event.key !== "theme" || !event.newValue) return;
      if (!isThemeType(event.newValue)) return;
      window.__setTheme?.(event.newValue);
    }

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  useEffect(() => {
    let pathname = window.location.pathname;
    let fade: AbortController | undefined;
    const handleComplete = (url: string) => {
      const nextPath = new URL(url, window.location.href).pathname;
      if (nextPath === pathname) return;
      pathname = nextPath;
      fade?.abort();
      fade = new AbortController();
      if (contentRef.current) {
        fadePageIfNeeded(contentRef.current, pathname, fade.signal);
      }
    };

    router.events.on("routeChangeStart", cancelPendingPageTransition);
    router.events.on("routeChangeComplete", handleComplete);

    return () => {
      fade?.abort();
      router.events.off("routeChangeStart", cancelPendingPageTransition);
      router.events.off("routeChangeComplete", handleComplete);
    };
  }, [router.events]);

  return (
    <AppProvider contentRef={contentRef}>
      <Component {...pageProps} />
      <Cookie />
    </AppProvider>
  );
}
