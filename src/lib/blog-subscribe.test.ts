import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  DISMISS_SILENCE_MS,
  SUBSCRIBE_COPY,
  consentHref,
  downloadHref,
  googleSignInAvailable,
  isBlogPath,
  popupAllowed,
  popupDelayLeft,
} from "./blog-subscribe";

const now = Date.UTC(2026, 11, 11);
const fresh = { now, subscribedAt: 0, dismissedAt: 0, shownThisVisit: false };

describe("blog subscribe popup gate", () => {
  it("shows for a new reader", () => {
    assert.equal(popupAllowed(fresh), true);
  });

  it("never shows again after subscribing", () => {
    assert.equal(popupAllowed({ ...fresh, subscribedAt: now - 365 * 86_400_000 }), false);
  });

  it("stays quiet for 14 days after a close, then may show again", () => {
    assert.equal(popupAllowed({ ...fresh, dismissedAt: now - DISMISS_SILENCE_MS + 60_000 }), false);
    assert.equal(popupAllowed({ ...fresh, dismissedAt: now - DISMISS_SILENCE_MS - 1 }), true);
  });

  it("shows at most once per visit", () => {
    assert.equal(popupAllowed({ ...fresh, shownThisVisit: true }), false);
  });

  it("counts the 5 seconds from the start of the visit", () => {
    assert.equal(popupDelayLeft(now, now), 5_000);
    assert.equal(popupDelayLeft(now - 3_000, now), 2_000);
    assert.equal(popupDelayLeft(now - 9_000, now), 0);
  });
});

describe("blog subscribe paths and links", () => {
  it("only treats blog pages as blog paths", () => {
    for (const path of ["/blog", "/blog/what-is-gemini-agent", "/zh/blog", "/zh/blog/category/guides"]) {
      assert.equal(isBlogPath(path), true, path);
    }
    for (const path of ["/", "/agent-workspace", "/zh/models/claude", "/blog/sitemap.xml", "/blogger"]) {
      assert.equal(isBlogPath(path), false, path);
    }
  });

  it("sends Try for free to the localized download page with its placement", () => {
    assert.equal(
      downloadHref("en"),
      "https://floatboat.ai/download/success?from=blog-subscribe-popup&download_placement=blog_subscribe_popup",
    );
    assert.ok(downloadHref("zh").startsWith("https://floatboat.ai/zh/download/success?"));
  });

  it("routes a new Google account through the main site's consent page", () => {
    const href = consentHref("zh", "/blog/signed-in.html?popup=1");
    assert.ok(href.startsWith("/zh/consent?"));
    const params = new URLSearchParams(href.split("?")[1]);
    assert.equal(params.get("callbackUrl"), "/blog/signed-in.html?popup=1");
    assert.equal(params.get("provider"), "google");
  });

  it("hides Google sign-in inside in-app browsers", () => {
    assert.equal(googleSignInAvailable("Mozilla/5.0 (Macintosh) Chrome/131 Safari/537.36"), true);
    assert.equal(googleSignInAvailable("Mozilla/5.0 (iPhone) Instagram 300.0"), false);
    assert.equal(googleSignInAvailable("Mozilla/5.0 (Linux; Android 14; wv) MicroMessenger/8.0"), false);
  });
});

describe("blog subscribe copy", () => {
  type Tree = { [key: string]: string | string[] | Tree };
  const keys = (tree: Tree, prefix = ""): string[] =>
    Object.entries(tree).flatMap(([key, value]) =>
      typeof value === "object" && !Array.isArray(value) ? keys(value, `${prefix}${key}.`) : [`${prefix}${key}`],
    );

  it("has the same keys and no empty strings in every locale", () => {
    const en = keys(SUBSCRIBE_COPY.en as unknown as Tree).sort();
    const zh = keys(SUBSCRIBE_COPY.zh as unknown as Tree).sort();
    assert.deepEqual(zh, en);
    for (const locale of ["en", "zh"] as const) {
      const flat = JSON.stringify(SUBSCRIBE_COPY[locale]);
      assert.ok(!flat.includes('""'), `${locale} has an empty string`);
    }
    assert.equal(SUBSCRIBE_COPY.en.aside.points.length, SUBSCRIBE_COPY.zh.aside.points.length);
  });

  it("keeps the requested product line and CTA", () => {
    assert.equal(
      SUBSCRIBE_COPY.zh.aside.pitch,
      "Floatboat 是装在你电脑上的 AI 同事：它读得懂你本机的文件和日程，到点自己把活干完，你只需要验收结果。",
    );
    assert.equal(SUBSCRIBE_COPY.en.aside.cta, "Try for free");
  });
});
