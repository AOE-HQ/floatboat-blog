// Blog subscription: the 5-second popup and the inline newsletter form.
// The blog has no accounts or database of its own. On floatboat.ai the main
// site (aoe-backend) answers on the same origin, so these calls go straight
// to it, the same way floatboat-ads signs visitors in
// (shipany-sites floatboat-ads/src/lib/auth/main-auth.ts):
// - email: POST /api/blog/subscribe stores the address (no account needed)
// - Google: better-auth's /api/auth/sign-in/social hands out the Google URL;
//   the callback lands on /blog/signed-in.html, and the page then subscribes
//   the account's own email (POST /api/blog/subscribe without an email).

export type SubscribeLocale = "en" | "zh";

export type SubscribeSource = "blog_popup" | "blog_popup_google" | "blog_inline";

/** Main-site origin for API calls; empty means this origin (production). */
export const MAIN_API_BASE = (process.env.NEXT_PUBLIC_MAIN_API_BASE ?? "").replace(/\/$/, "");

export const SUBSCRIBE_ENDPOINT = `${MAIN_API_BASE}/api/blog/subscribe`;
export const AUTH_BASE = `${MAIN_API_BASE}/api/auth`;

/** Return page for Google sign-in, served from public/blog/. */
export const SIGNED_IN_PAGE = "/blog/signed-in.html";
export const AUTH_CHANNEL = "fb-blog-auth";
/** Query flag the return page adds when Google brought this tab back. */
export const GOOGLE_RETURN_PARAM = "blog_subscribe";

export const POPUP_DELAY_MS = 5_000;
export const DISMISS_SILENCE_MS = 14 * 24 * 60 * 60 * 1000;

export const STORAGE_SUBSCRIBED = "fb_blog_subscribed_at";
export const STORAGE_DISMISSED = "fb_blog_subscribe_dismissed_at";
/** sessionStorage: when this visit started, so client navigation keeps counting. */
export const SESSION_STARTED = "fb_blog_visit_started_at";
/** sessionStorage: the popup already showed in this visit. */
export const SESSION_SHOWN = "fb_blog_subscribe_shown";

export type PopupGate = {
  now: number;
  subscribedAt: number;
  dismissedAt: number;
  shownThisVisit: boolean;
};

/** Whether the popup may show at all (before the sign-in check). */
export function popupAllowed(gate: PopupGate): boolean {
  if (gate.subscribedAt > 0) return false;
  if (gate.shownThisVisit) return false;
  if (gate.dismissedAt > 0 && gate.now - gate.dismissedAt < DISMISS_SILENCE_MS) return false;
  return true;
}

/** Milliseconds left before the popup opens, counting from the visit start. */
export function popupDelayLeft(visitStartedAt: number, now: number): number {
  const elapsed = Math.max(0, now - visitStartedAt);
  return Math.max(0, POPUP_DELAY_MS - elapsed);
}

/** Blog pages only: the popup never opens on product pages or the sitemap. */
export function isBlogPath(pathname: string): boolean {
  return /^\/(?:zh\/)?blog(?:\/(?!sitemap\.xml)[^?#]*)?$/.test(pathname);
}

export function downloadHref(locale: SubscribeLocale): string {
  const prefix = locale === "zh" ? "/zh" : "";
  return `https://floatboat.ai${prefix}/download/success?from=blog-subscribe-popup&download_placement=blog_subscribe_popup`;
}

/** Where better-auth sends a new account that must accept the terms first. */
export function consentHref(locale: SubscribeLocale, callbackUrl: string): string {
  const params = new URLSearchParams({ callbackUrl, provider: "google" });
  return `${locale === "zh" ? "/zh" : ""}/consent?${params}`;
}

// In-app browsers (Facebook, Instagram, WeChat, LINE, TikTok, Android
// WebView…) are refused by Google's sign-in page; offer email only there.
const IN_APP_BROWSER =
  /FBAN|FBAV|FB_IAB|Instagram|MicroMessenger|WeChat|Line\/|TikTok|musical_ly|Bytedance|LinkedInApp|Snapchat|Pinterest|; wv\)/i;

export function googleSignInAvailable(userAgent: string): boolean {
  return !IN_APP_BROWSER.test(userAgent);
}

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type SubscribeCopy = {
  title: string;
  body: string;
  emailLabel: string;
  placeholder: string;
  subscribe: string;
  subscribing: string;
  or: string;
  google: string;
  googleWaiting: string;
  googleNote: string;
  finePrint: string;
  later: string;
  close: string;
  successTitle: string;
  successBody: string;
  errors: {
    email: string;
    rateLimited: string;
    google: string;
    generic: string;
  };
  aside: {
    name: string;
    pitch: string;
    points: string[];
    cta: string;
    ctaNote: string;
  };
};

export const SUBSCRIBE_COPY: Record<SubscribeLocale, SubscribeCopy> = {
  en: {
    title: "One practical AI workflow, every week",
    body: "Short notes on the agent workflows our team actually uses. Each one is ready to try the same day.",
    emailLabel: "Email address",
    placeholder: "you@example.com",
    subscribe: "Subscribe",
    subscribing: "Subscribing…",
    or: "or",
    google: "Continue with Google",
    googleWaiting: "Finish with Google in the window that opened…",
    googleNote: "Google also sets up your free Floatboat account.",
    finePrint: "One email a week. No ads. Unsubscribe anytime.",
    later: "Not now",
    close: "Close",
    successTitle: "You're subscribed",
    successBody: "The next note arrives this week. Want to try it before then? Floatboat is free to download.",
    errors: {
      email: "Enter a valid email address.",
      rateLimited: "Too many tries. Please wait a few minutes.",
      google: "Google sign-in didn't finish. Try again, or use your email.",
      generic: "That didn't go through. Please try again.",
    },
    aside: {
      name: "Floatboat",
      pitch:
        "Floatboat is an AI coworker that lives on your computer: it understands your local files and calendar, gets the work done on time by itself, and all you do is review the result.",
      points: ["Works with your local files", "Runs on your calendar", "You just review"],
      cta: "Try for free",
      ctaNote: "Mac & Windows",
    },
  },
  zh: {
    title: "每周一封，讲透一个 AI 工作法",
    body: "把我们团队真正在用的 Agent 工作流写成短文，读完当天就能用上。",
    emailLabel: "邮箱地址",
    placeholder: "you@example.com",
    subscribe: "订阅",
    subscribing: "正在订阅…",
    or: "或",
    google: "使用 Google 继续",
    googleWaiting: "请在新打开的窗口里完成 Google 登录…",
    googleNote: "用 Google 继续会同时开通你的免费 Floatboat 账号。",
    finePrint: "每周一封，不发广告，随时可退订。",
    later: "先不用",
    close: "关闭",
    successTitle: "订阅好了",
    successBody: "下一封这周就到。想先上手试试？Floatboat 可以免费下载。",
    errors: {
      email: "请输入有效的邮箱地址。",
      rateLimited: "尝试次数太多，请过几分钟再试。",
      google: "Google 登录没有完成，可以再试一次，或者直接填邮箱。",
      generic: "没有提交成功，请再试一次。",
    },
    aside: {
      name: "Floatboat",
      pitch:
        "Floatboat 是装在你电脑上的 AI 同事：它读得懂你本机的文件和日程，到点自己把活干完，你只需要验收结果。",
      points: ["读得懂本机文件", "按日程到点开工", "你只管验收"],
      cta: "免费试用",
      ctaNote: "支持 Mac 和 Windows",
    },
  },
};

export type SubscribeResult =
  | { ok: true; alreadySubscribed: boolean }
  | { ok: false; error: "email" | "rateLimited" | "signIn" | "generic" };

/** Calls the main site's subscribe API. Omit email to use the signed-in account. */
export async function subscribe(input: {
  email?: string;
  locale: SubscribeLocale;
  source: SubscribeSource;
  pagePath: string;
  website?: string;
}): Promise<SubscribeResult> {
  let response: Response;
  try {
    response = await fetch(SUBSCRIBE_ENDPOINT, {
      method: "POST",
      headers: { "content-type": "application/json" },
      credentials: "include",
      cache: "no-store",
      body: JSON.stringify(input),
    });
  } catch {
    return { ok: false, error: "generic" };
  }
  if (response.ok) {
    const json = (await response.json().catch(() => null)) as
      | { data?: { alreadySubscribed?: boolean } }
      | null;
    return { ok: true, alreadySubscribed: Boolean(json?.data?.alreadySubscribed) };
  }
  if (response.status === 400) return { ok: false, error: "email" };
  if (response.status === 429) return { ok: false, error: "rateLimited" };
  if (response.status === 401) return { ok: false, error: "signIn" };
  return { ok: false, error: "generic" };
}

/** Whether the visitor is signed in on the main site. Unknown counts as no. */
export async function signedIn(): Promise<boolean> {
  try {
    const response = await fetch(`${AUTH_BASE}/get-session`, {
      credentials: "include",
      cache: "no-store",
    });
    if (!response.ok) return false;
    const json = (await response.json().catch(() => null)) as { user?: { id?: string } } | null;
    return Boolean(json?.user?.id);
  } catch {
    return false;
  }
}

/** better-auth's Google URL; the browser goes there in a popup or this tab. */
export async function googleSignInUrl(callbackURL: string, errorCallbackURL: string): Promise<string | null> {
  try {
    const response = await fetch(`${AUTH_BASE}/sign-in/social`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      credentials: "include",
      cache: "no-store",
      body: JSON.stringify({ provider: "google", callbackURL, errorCallbackURL, disableRedirect: true }),
    });
    if (!response.ok) return null;
    const json = (await response.json().catch(() => null)) as { url?: string } | null;
    return json?.url ?? null;
  } catch {
    return null;
  }
}

export function markSubscribed() {
  try {
    window.localStorage.setItem(STORAGE_SUBSCRIBED, String(Date.now()));
  } catch {
    // storage unavailable: the popup may show again next visit
  }
}

const EVENT_ENDPOINT =
  process.env.NEXT_PUBLIC_ATTRIBUTION_WEB_EVENT_URL ?? "https://floatboat.ai/api/analytics/events";

/** Same collector and gate as the other blog popups (cta-popup.tsx). */
export function sendSubscribeEvent(eventName: string, params: Record<string, string> = {}) {
  if (process.env.NEXT_PUBLIC_ATTRIBUTION_WEB_EVENTS_ENABLED !== "true") return;
  const anonymous = document.cookie.match(/(?:^|;\s*)fb_anon_id=([^;]+)/);
  const payload = JSON.stringify({
    event_name: eventName,
    event_time_client: new Date().toISOString(),
    params: { placement: "blog_subscribe_popup", ...params },
    context: {
      page_url: window.location.href,
      page_path: window.location.pathname,
      referrer: document.referrer || "",
      anonymous_id: anonymous ? decodeURIComponent(anonymous[1]) : "",
    },
  });
  try {
    if (navigator.sendBeacon?.(EVENT_ENDPOINT, new Blob([payload], { type: "application/json" }))) return;
  } catch {
    // fall through to fetch
  }
  void fetch(EVENT_ENDPOINT, {
    method: "POST",
    body: payload,
    headers: { "content-type": "application/json" },
    keepalive: true,
    credentials: "include",
  }).catch(() => {});
}
