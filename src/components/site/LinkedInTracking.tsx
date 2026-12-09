import { useEffect, useRef } from "react";
import { useRouterState } from "@tanstack/react-router";
import { canTrack, onConsentChange } from "@/lib/consent";
import { LINKEDIN_FRAME_HTML, linkedinPageUrl } from "@/lib/linkedin";

export function LinkedInTracking() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const sync = useRef<(() => void) | null>(null);

  useEffect(() => {
    let frame: HTMLIFrameElement | null = null;
    let ready = false;
    let disposed = false;
    let revision = 0;
    let lastUrl: string | null = null;

    const stop = () => {
      frame?.remove();
      frame = null;
      ready = false;
      lastUrl = null;
    };

    const reconcile = async () => {
      const current = ++revision;
      const permitted = await canTrack("advertising");
      if (disposed || current !== revision) return;
      const url = linkedinPageUrl(window.location.href);
      if (!permitted || !url) { stop(); return; }
      if (!frame) {
        frame = document.createElement("iframe");
        frame.title = "LinkedIn advertising measurement";
        frame.hidden = true;
        frame.setAttribute("sandbox", "allow-scripts");
        frame.referrerPolicy = "no-referrer";
        frame.srcdoc = LINKEDIN_FRAME_HTML;
        document.body.appendChild(frame);
      }
      if (ready && url !== lastUrl) {
        lastUrl = url;
        frame.contentWindow?.postMessage({ type: "bookista-page", url }, "*");
      }
    };

    const onMessage = (event: MessageEvent) => {
      if (!frame || event.source !== frame.contentWindow || event.data?.type !== "bookista-linkedin-ready") return;
      ready = true;
      void reconcile();
    };
    window.addEventListener("message", onMessage);
    const unsubscribe = onConsentChange(() => { void reconcile(); });
    // Also recheck GPC on returning to an open tab.
    window.addEventListener("focus", reconcile);
    sync.current = () => { void reconcile(); };
    void reconcile();
    return () => {
      disposed = true;
      revision++;
      sync.current = null;
      unsubscribe();
      window.removeEventListener("message", onMessage);
      window.removeEventListener("focus", reconcile);
      stop();
    };
  }, []);

  useEffect(() => { sync.current?.(); }, [pathname]);
  return null;
}