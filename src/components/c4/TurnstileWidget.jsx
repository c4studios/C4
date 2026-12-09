import { useEffect, useRef } from 'react';
import { PRERENDER } from '@/lib/hydration';

const SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY;

/* Cloudflare's script loads here, only when a page or panel with a form that
   uses the widget mounts and a site key is set. The prerender skips it, so no
   static page ships the script or a rendered widget. Until 9 Dec 2026
   index.html loaded it on every page, so every visitor's browser fetched it
   from Cloudflare even though production has no site key and the widget never
   rendered (site issue 91). The privacy page's cookies section describes this
   behaviour; change both together. */
const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

function loadTurnstileScript() {
  if (window.turnstile || document.querySelector('script[data-turnstile-api]')) return;
  const script = document.createElement('script');
  script.src = SCRIPT_SRC;
  script.async = true;
  script.dataset.turnstileApi = '';
  document.head.appendChild(script);
}

/* theme: Turnstile's own light/dark/auto. Pages that sit the widget on paper
   inside a dark page (the C4Site enquiry slip) pass light. */
export default function TurnstileWidget({ onToken, onExpire, theme = 'auto' }) {
  const containerRef = useRef(null);
  const widgetIdRef = useRef(null);
  const callbacksRef = useRef({ onToken, onExpire });
  callbacksRef.current = { onToken, onExpire };

  useEffect(() => {
    if (PRERENDER || !SITE_KEY || !containerRef.current) return;

    loadTurnstileScript();

    let cancelled = false;
    let timerId;

    function tryRender() {
      if (cancelled || !containerRef.current) return;
      if (!window.turnstile) {
        timerId = setTimeout(tryRender, 200);
        return;
      }

      widgetIdRef.current = window.turnstile.render(containerRef.current, {
        sitekey: SITE_KEY,
        callback: (token) => callbacksRef.current.onToken?.(token),
        'expired-callback': () => callbacksRef.current.onExpire?.(),
        theme,
      });
    }

    tryRender();

    return () => {
      cancelled = true;
      clearTimeout(timerId);
      if (widgetIdRef.current != null) {
        try { window.turnstile.remove(widgetIdRef.current); } catch { /* noop */ }
        widgetIdRef.current = null;
      }
    };
  }, []);

  if (!SITE_KEY) return null;

  return <div ref={containerRef} />;
}
