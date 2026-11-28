"use client";

import { useEffect, useState } from "react";

import { clearAnalyticsStorage, readConsent } from "@/lib/consent";

import { ConsentBanner } from "./consent-banner";

/** The footer's Cookie settings button carries this attribute. */
export const COOKIE_SETTINGS_ATTR = "data-cookie-settings";

// Imported directly: `next/dynamic` added about 5 KB to every page's first
// script, more than the banner itself (28 November 2026).

type Open = { opener: HTMLElement | null; request: number };

/**
 * Decides when the cookie banner appears. Kept tiny, because it is in every
 * page's first script.
 *
 * - With no stored choice, the banner opens on the visitor's first touch,
 *   scroll, key press or pointer move: the same rule as analytics and the
 *   logo strip, and with no timer, since Lighthouse counts timed work as
 *   early. Rendered with hydration it took Lighthouse mobile on the homepage
 *   from 95 to 93, and at idle time to 94 (medians of five, same machine as
 *   `main`, 27 and 28 November 2026). Nothing loads without a yes, so a
 *   visitor who never moves loses nothing.
 * - Unless the choice is "accepted", `_ga*` and `ph_*` cookies and storage
 *   are cleared once the browser is idle, on every page.
 * - Cookie settings in the footer opens it at once.
 */
export function ConsentBannerHost({ privacyHref }: { privacyHref: string | null }) {
  const [open, setOpen] = useState<Open | null>(null);

  useEffect(() => {
    const firstMoves = ["pointerdown", "pointermove", "touchstart", "scroll", "keydown"] as const;
    const onFirstMove = () => {
      removeFirstMoves();
      setOpen((current) => current ?? { opener: null, request: 0 });
    };
    const removeFirstMoves = () => {
      for (const name of firstMoves) window.removeEventListener(name, onFirstMove);
    };

    const check = () => {
      const choice = readConsent();
      if (choice !== "accepted") clearAnalyticsStorage();
      if (!choice) {
        for (const name of firstMoves) window.addEventListener(name, onFirstMove, { passive: true });
      }
    };
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(check, { timeout: 3000 })
      : window.setTimeout(check, 1);

    const onClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const opener = target?.closest<HTMLElement>(`[${COOKIE_SETTINGS_ATTR}]`);
      if (opener) setOpen({ opener, request: Date.now() });
    };
    document.addEventListener("click", onClick);

    return () => {
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      removeFirstMoves();
      document.removeEventListener("click", onClick);
    };
  }, []);

  if (!open) return null;
  return (
    <ConsentBanner
      privacyHref={privacyHref}
      opener={open.opener}
      request={open.request}
      onClose={() => setOpen(null)}
    />
  );
}
