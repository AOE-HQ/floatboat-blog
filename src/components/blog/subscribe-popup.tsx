"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";

import {
  AUTH_CHANNEL,
  EMAIL_PATTERN,
  GOOGLE_RETURN_PARAM,
  SESSION_SHOWN,
  SESSION_STARTED,
  SIGNED_IN_PAGE,
  STORAGE_DISMISSED,
  STORAGE_SUBSCRIBED,
  SUBSCRIBE_COPY,
  consentHref,
  downloadHref,
  googleSignInAvailable,
  googleSignInUrl,
  isBlogPath,
  markSubscribed,
  popupAllowed,
  popupDelayLeft,
  sendSubscribeEvent,
  signedIn,
  subscribe,
  type SubscribeLocale,
} from "@/lib/blog-subscribe";

type Phase = "form" | "google" | "success";
type ErrorKey = "email" | "rateLimited" | "google" | "generic";

function readNumber(storage: Storage, key: string): number {
  return Number(storage.getItem(key) ?? 0) || 0;
}

// a phone or tablet: a popup window there is a new tab that may never show,
// so this tab goes to Google and comes back
function touchFirst() {
  return window.matchMedia?.("(hover: none) and (pointer: coarse)").matches ?? false;
}

/**
 * Substack-style subscribe dialog for first-time blog readers. Opens after
 * 5 seconds on blog pages (counted across in-blog navigation), once per
 * visit, never for signed-in or subscribed readers, and stays away for 14
 * days after it is closed. Left: subscribe by email or Google. Right: what
 * Floatboat is, with "Try for free" going to the download page.
 */
export function BlogSubscribePopup({ locale }: { locale: SubscribeLocale }) {
  const pathname = usePathname() ?? "/";
  const copy = SUBSCRIBE_COPY[locale];
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState<Phase>("form");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<ErrorKey | null>(null);
  const [email, setEmail] = useState("");
  const emailRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef(pathname);
  useEffect(() => {
    pathRef.current = pathname;
  }, [pathname]);

  const show = useCallback((initial: Phase = "form") => {
    try {
      window.sessionStorage.setItem(SESSION_SHOWN, "1");
    } catch {
      // storage unavailable: it may show once more this visit
    }
    setPhase(initial);
    setOpen(true);
    sendSubscribeEvent("subscribe_popup_view", { phase: initial });
  }, []);

  const succeed = useCallback((method: "email" | "google") => {
    markSubscribed();
    setError(null);
    setBusy(false);
    setPhase("success");
    sendSubscribeEvent("subscribe_success", { method });
  }, []);

  // Google brought this tab back (phones): finish the subscription here
  const finishGoogle = useCallback(async () => {
    setBusy(true);
    const result = await subscribe({ locale, source: "blog_popup_google", pagePath: pathRef.current });
    if (result.ok) {
      succeed("google");
    } else {
      setBusy(false);
      setPhase("form");
      setError("google");
    }
  }, [locale, succeed]);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.get(GOOGLE_RETURN_PARAM) === "google") {
      url.searchParams.delete(GOOGLE_RETURN_PARAM);
      window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
      void Promise.resolve().then(() => {
        show("google");
        void finishGoogle();
      });
      return;
    }

    let gate;
    let startedAt = Date.now();
    try {
      const stored = readNumber(window.sessionStorage, SESSION_STARTED);
      if (stored) startedAt = stored;
      else window.sessionStorage.setItem(SESSION_STARTED, String(startedAt));
      gate = {
        now: Date.now(),
        subscribedAt: readNumber(window.localStorage, STORAGE_SUBSCRIBED),
        dismissedAt: readNumber(window.localStorage, STORAGE_DISMISSED),
        shownThisVisit: window.sessionStorage.getItem(SESSION_SHOWN) === "1",
      };
    } catch {
      return; // no storage: we could not remember a dismissal, so stay quiet
    }
    if (!popupAllowed(gate)) return;

    let cancelled = false;
    const timer = window.setTimeout(async () => {
      if (cancelled || !isBlogPath(pathRef.current)) return;
      if (await signedIn()) return;
      if (!cancelled) show();
    }, popupDelayLeft(startedAt, Date.now()));
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
    // runs once per page load; the layout keeps it mounted across navigation
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const close = useCallback(() => {
    if (phase !== "success") {
      try {
        window.localStorage.setItem(STORAGE_DISMISSED, String(Date.now()));
      } catch {
        // storage unavailable
      }
      sendSubscribeEvent("subscribe_popup_close", { phase });
    }
    setOpen(false);
  }, [phase]);

  // Escape closes; focus starts on the email field and stays in the dialog
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    window.setTimeout(() => {
      (emailRef.current ?? dialogRef.current)?.focus();
    }, 0);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]):not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      previous?.focus?.();
    };
  }, [open, close]);

  // the Google popup reports over a BroadcastChannel (Google's COOP cuts
  // window.opener); coming back to this tab also re-checks the session
  useEffect(() => {
    if (!open || phase !== "google" || busy) return;
    let channel: BroadcastChannel | null = null;
    const onSignedIn = () => void finishGoogle();
    try {
      channel = new BroadcastChannel(AUTH_CHANNEL);
      channel.onmessage = (event) => {
        if (event.data?.type === "signed-in") onSignedIn();
      };
    } catch {
      // no BroadcastChannel: the focus check below still works
    }
    const onFocus = async () => {
      if (await signedIn()) onSignedIn();
    };
    window.addEventListener("focus", onFocus);
    return () => {
      channel?.close();
      window.removeEventListener("focus", onFocus);
    };
  }, [open, phase, busy, finishGoogle]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = email.trim();
    if (!EMAIL_PATTERN.test(value)) {
      setError("email");
      return;
    }
    const website = String(new FormData(event.currentTarget).get("website") ?? "");
    setBusy(true);
    setError(null);
    sendSubscribeEvent("subscribe_submit", { method: "email" });
    const result = await subscribe({
      email: value,
      locale,
      source: "blog_popup",
      pagePath: pathRef.current,
      website,
    });
    if (result.ok) return succeed("email");
    setBusy(false);
    setError(result.error === "signIn" ? "generic" : result.error);
  }

  async function onGoogle() {
    setError(null);
    sendSubscribeEvent("subscribe_submit", { method: "google" });
    const here = pathRef.current;
    if (touchFirst()) {
      setBusy(true);
      const back = `${SIGNED_IN_PAGE}?back=${encodeURIComponent(here)}`;
      const target = await googleSignInUrl(back, consentHref(locale, back));
      if (target) {
        window.location.href = target;
        return;
      }
      setBusy(false);
      setError("google");
      return;
    }
    // open the window inside the click, then point it at Google
    const popup = window.open("about:blank", "fb-blog-google", "popup,width=480,height=680");
    const callback = `${SIGNED_IN_PAGE}?popup=1`;
    setBusy(true);
    const target = await googleSignInUrl(callback, consentHref(locale, callback));
    setBusy(false);
    if (!target) {
      popup?.close();
      setError("google");
      return;
    }
    if (!popup) {
      // popups blocked: the same sign-in in this tab
      const back = `${SIGNED_IN_PAGE}?back=${encodeURIComponent(here)}`;
      const inTab = await googleSignInUrl(back, consentHref(locale, back));
      if (inTab) window.location.href = inTab;
      else setError("google");
      return;
    }
    popup.location.href = target;
    setPhase("google");
  }

  if (!open) return null;

  // the dialog only renders in the browser (open starts false), so this is safe
  const googleOk = googleSignInAvailable(navigator.userAgent ?? "");
  const titleId = "blog-subscribe-title";
  const heading = phase === "success" ? copy.successTitle : copy.title;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/40 p-0 backdrop-blur-[2px] sm:items-center sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close();
      }}
      data-testid="blog-subscribe-popup"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="relative grid max-h-[92vh] w-full overflow-y-auto rounded-t-[24px] bg-[var(--ob-color-bg)] shadow-2xl outline-none sm:max-w-[820px] sm:rounded-[24px] md:grid-cols-[1.15fr_1fr]"
      >
        <button
          type="button"
          onClick={close}
          aria-label={copy.close}
          className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full text-[var(--ob-color-muted)] transition-colors hover:bg-black/[0.06] hover:text-[var(--ob-color-text)]"
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

        <section className="flex flex-col justify-center px-6 pt-7 pb-5 sm:px-10 sm:py-12">
          <h2
            id={titleId}
            className="pr-8 font-serif text-[24px] leading-tight font-medium tracking-[-0.01em] text-[var(--ob-color-text)] sm:text-[30px]"
          >
            {heading}
          </h2>

          {phase === "success" ? (
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--ob-color-muted)]" role="status">
              {copy.successBody}
            </p>
          ) : (
            <>
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--ob-color-muted)]">{copy.body}</p>

              <form className="mt-6 flex flex-col gap-3" onSubmit={onSubmit} noValidate>
                <label className="sr-only" htmlFor="blog-subscribe-email">
                  {copy.emailLabel}
                </label>
                {/* honeypot: hidden from people, bots fill it in */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="absolute -left-[9999px] h-px w-px opacity-0"
                />
                <input
                  ref={emailRef}
                  id="blog-subscribe-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (error) setError(null);
                  }}
                  placeholder={copy.placeholder}
                  aria-invalid={error === "email"}
                  aria-describedby={error ? "blog-subscribe-error" : undefined}
                  disabled={busy}
                  className="min-h-12 w-full rounded-full border border-[var(--ob-color-border-strong)] bg-white px-5 text-[15px] text-[var(--ob-color-text)] placeholder:text-[var(--ob-color-muted)]/60 focus:border-[var(--ob-color-text)]/30 focus:ring-2 focus:ring-[var(--ob-color-text)]/15 focus:outline-none disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--ob-color-text)] px-6 text-[15px] font-medium text-[var(--ob-color-bg)] transition hover:opacity-90 disabled:opacity-60"
                >
                  {busy && phase === "form" ? copy.subscribing : copy.subscribe}
                </button>

                {error ? (
                  <p id="blog-subscribe-error" role="alert" className="text-sm text-[#b42318]">
                    {copy.errors[error]}
                  </p>
                ) : null}
              </form>

              {googleOk ? (
                <>
                  <p className="my-3 text-center text-xs text-[var(--ob-color-muted)]" aria-hidden="true">
                    {copy.or}
                  </p>
                  <button
                    type="button"
                    onClick={() => void onGoogle()}
                    disabled={busy}
                    className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full border border-[var(--ob-color-border-strong)] bg-white px-6 text-[15px] font-medium text-[var(--ob-color-text)] transition hover:bg-black/[0.03] disabled:opacity-60"
                    data-testid="blog-subscribe-google"
                  >
                    <GoogleMark />
                    {phase === "google" ? copy.googleWaiting : copy.google}
                  </button>
                  <p className="mt-2 text-center text-xs text-[var(--ob-color-muted)]">{copy.googleNote}</p>
                </>
              ) : null}

              <div className="mt-6 flex items-center justify-between gap-4 text-xs text-[var(--ob-color-muted)]">
                <span>{copy.finePrint}</span>
                <button
                  type="button"
                  onClick={close}
                  className="shrink-0 underline-offset-4 hover:text-[var(--ob-color-text)] hover:underline"
                >
                  {copy.later}
                </button>
              </div>
            </>
          )}
        </section>

        <aside className="flex flex-col justify-center gap-4 bg-[#f7efd9] px-6 py-6 sm:gap-5 sm:px-10 sm:py-12 md:rounded-r-[24px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/blog/brand/floatboat-logo.svg" alt={copy.aside.name} width={108} height={32} className="h-8 w-auto self-start" />
          <p className="text-[15px] leading-relaxed text-[var(--ob-color-text)] sm:text-base">{copy.aside.pitch}</p>
          <ul className="hidden flex-col gap-2 text-sm text-[var(--ob-color-text)]/80 sm:flex">
            {copy.aside.points.map((point) => (
              <li key={point} className="flex items-center gap-2">
                <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="m5 10.5 3 3 7-7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {point}
              </li>
            ))}
          </ul>
          <div>
            <a
              href={downloadHref(locale)}
              onClick={() => sendSubscribeEvent("cta_click", { cta: "download" })}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#f7d68b] px-6 text-[15px] font-semibold text-[#1b1a18] no-underline shadow-sm transition hover:bg-[#f3c96a]"
              data-testid="blog-subscribe-download"
            >
              {copy.aside.cta}
              <span aria-hidden="true">→</span>
            </a>
            <p className="mt-2 text-center text-xs text-[var(--ob-color-muted)]">{copy.aside.ctaNote}</p>
          </div>
        </aside>
      </div>
    </div>
  );
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 48 48" width="18" height="18" aria-hidden>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}
