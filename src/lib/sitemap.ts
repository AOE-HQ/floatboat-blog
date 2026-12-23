import { buildSitemapXml } from "@openblog/core";

import type { BlogLocale } from "@/config/i18n";
import { SUPPORTED_LOCALES } from "@/config/i18n";
import { getAllPosts } from "@/lib/posts";
import { createLocaleSiteHelpers } from "@/lib/locale-site";
import { siteHelpers } from "@/lib/openblog-config";
import { PERSONA_SLUGS } from "@/lib/use-cases/persona-pages";
import { FEATURED_SKILLS, skillPath } from "@/lib/skills/featured-skills";
import { skillCategoryPath, SKILL_CATEGORY_SLUGS } from "@/lib/skills/skill-categories";
import { PUBLISHER_PROFILE_HANDLES, publisherProfilePath } from "@/lib/skills/publisher-profiles";
import { PROJECTS, projectPath } from "@/lib/projects/project-pages";
import { blogPageCount, blogPagePath } from "@/lib/blog-library";
import { MODEL_SLUGS, modelPath } from "@/lib/models/model-pages";
import { CORE_FEATURE_SLUGS, featurePath } from "@/lib/landing/core-feature-pages";

function extractUrlEntries(xml: string): string {
  const match = xml.match(/<urlset[^>]*>([\s\S]*)<\/urlset>/);
  return match?.[1]?.trim() ?? "";
}

/** Merge en + zh sitemap entries into one urlset (Alignify-style bilingual URLs). */
export function buildCombinedSitemapXml(): string {
  const bodies = SUPPORTED_LOCALES.map((locale: BlogLocale) => {
    const posts = getAllPosts(locale);
    const helpers =
      locale === "en" ? siteHelpers : createLocaleSiteHelpers(locale);
    return extractUrlEntries(buildSitemapXml(posts, helpers));
  }).filter(Boolean);

  const personaPages = PERSONA_SLUGS.flatMap((slug) => [
    `https://floatboat.ai/use-cases/${slug}`,
    `https://floatboat.ai/zh/use-cases/${slug}`,
  ]).concat(["https://floatboat.ai/use-cases", "https://floatboat.ai/zh/use-cases"]).map((url) => `<url><loc>${url}</loc></url>`).join("\n");

  const skillPages = [
    "https://floatboat.ai/skills-marketplace",
    "https://floatboat.ai/zh/skills-marketplace",
    `https://floatboat.ai${skillCategoryPath("en")}`,
    `https://floatboat.ai${skillCategoryPath("zh")}`,
    ...SKILL_CATEGORY_SLUGS.flatMap((slug) => [
      `https://floatboat.ai${skillCategoryPath("en", slug)}`,
      `https://floatboat.ai${skillCategoryPath("zh", slug)}`,
    ]),
    ...PUBLISHER_PROFILE_HANDLES.flatMap((handle) => [
      `https://floatboat.ai${publisherProfilePath("en", handle)}`,
      `https://floatboat.ai${publisherProfilePath("zh", handle)}`,
    ]),
    ...FEATURED_SKILLS.flatMap(({ authorHandle, slug }) => [
      `https://floatboat.ai${skillPath("en", authorHandle, slug)}`,
      `https://floatboat.ai${skillPath("zh", authorHandle, slug)}`,
    ]),
    ...PROJECTS.flatMap(({ author, slug }) => [
      `https://floatboat.ai${projectPath("en", author, slug)}`,
      `https://floatboat.ai${projectPath("zh", author, slug)}`,
    ]),
  ].map((url) => `<url><loc>${url}</loc></url>`).join("\n");

  const blogPagination = SUPPORTED_LOCALES.flatMap(locale =>
    Array.from({ length: blogPageCount(locale) - 1 }, (_, i) =>
      `<url><loc>https://floatboat.ai${blogPagePath(locale, i + 2)}</loc></url>`),
  ).join("\n");

  const productPages = SUPPORTED_LOCALES.flatMap(locale => [
    locale === "zh" ? "/zh/code-to-video" : "/code-to-video",
    modelPath(locale),
    ...MODEL_SLUGS.map(slug => modelPath(locale, slug)),
    ...CORE_FEATURE_SLUGS.map(slug => featurePath(locale, slug)),
  ]).map(path => `<url><loc>${siteHelpers.absoluteUrl(path)}</loc></url>`).join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${bodies.join("\n")}
${blogPagination}
${productPages}
<url><loc>https://floatboat.ai/blog/guides</loc></url>
<url><loc>https://floatboat.ai/zh/blog/guides</loc></url>
${personaPages}
${skillPages}
</urlset>`;
}
