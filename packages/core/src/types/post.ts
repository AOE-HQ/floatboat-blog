import { z } from "zod";

import type { ResolvedFeatures } from "../config/types";
import type { FaqItem } from "../content/article-sections";
import type { FinalCta } from "../content/final-cta";
import type { TldrContent } from "../content/tldr";

export const postFrontmatterBaseSchema = z.object({
  contentType: z.enum(["article", "guide"]).optional().default("article"),
  title: z.string().min(1),
  description: z.string().min(80).max(320),
  seoTitle: z.string().trim().min(1).optional(),
  seoDescription: z.string().trim().min(1).max(320).optional(),
  slug: z
    .string()
    .min(1)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "slug must be kebab-case"),
  date: z.string().min(1),
  updated: z.string().optional(),
  author: z.string().min(1).optional(),
  category: z.string().min(1).optional(),
  categories: z.array(z.string().min(1)).min(1).optional(),
  tags: z.array(z.string()).optional().default([]),
  draft: z.boolean().optional().default(false),
  /** Independent featured image URL (preferred for OG / list cards) */
  cover: z.union([z.string().url(), z.string().startsWith("/")]).optional(),
  /** Optional TL;DR in frontmatter (legacy flat string). Prefer ## TL;DR in body. */
  tldr: z.string().min(40).max(320).optional(),
});

export function createPostFrontmatterSchema(features: ResolvedFeatures) {
  return postFrontmatterBaseSchema.superRefine((data, ctx) => {
    if (features.categories && !data.category) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "category is required when features.categories is enabled",
        path: ["category"],
      });
    }

    if (data.categories) {
      const slugs = data.categories.map(categoryToSlug);
      if (data.categories[0] !== data.category || slugs.some((slug) => !slug) || new Set(slugs).size !== slugs.length) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "categories must start with category and have unique, non-empty slugs",
          path: ["categories"],
        });
      }
    }

    if (features.authors && !data.author) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "author is required when features.authors is enabled",
        path: ["author"],
      });
    }
  });
}

const allFeaturesEnabled: ResolvedFeatures = {
  categories: true,
  tags: true,
  authors: true,
  rss: true,
};

/** Default schema with all features enabled (backward compatible). */
export const postFrontmatterSchema = createPostFrontmatterSchema(allFeaturesEnabled);

export type PostFrontmatter = z.infer<typeof postFrontmatterBaseSchema>;

export function validatePostFrontmatter(data: unknown, features: ResolvedFeatures) {
  return createPostFrontmatterSchema(features).safeParse(data);
}

export interface PostMeta {
  contentType?: "article" | "guide";
  slug: string;
  title: string;
  description: string;
  /** Search copy is distinct from the article heading and reading-card summary. */
  seoTitle?: string;
  seoDescription?: string;
  date: string;
  updated?: string;
  author?: string;
  category?: string;
  categorySlug?: string;
  categories?: string[];
  tags: string[];
  draft: boolean;
  readingMinutes: number;
  /** Explicit cover from frontmatter `cover` */
  cover?: string;
  /** Resolved image: frontmatter cover, else first body image */
  coverImage?: string;
  /** TL;DR block parsed from ## TL;DR section in body */
  tldr?: TldrContent;
  /** FAQ items from faq-data.json sidecar */
  faq?: FaqItem[];
  /** Final CTA from final-cta-data.json sidecar */
  finalCta?: FinalCta;
}

export interface Post extends PostMeta {
  content: string;
}

export interface BlogIndexData {
  featured: PostMeta | null;
  latest: PostMeta[];
  byCategory: Record<string, PostMeta[]>;
  categories: { slug: string; name: string; count: number }[];
  articleCount: number;
}

export interface AdjacentPosts {
  prev: PostMeta | null;
  next: PostMeta | null;
}

export function categoryToSlug(category: string): string {
  return category
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function getPostCategories(post: Pick<PostMeta, "category" | "categorySlug" | "categories">) {
  if (post.categories) {
    return post.categories.map((name) => ({ name, slug: categoryToSlug(name) }));
  }
  return post.categorySlug ? [{ name: post.category ?? post.categorySlug, slug: post.categorySlug }] : [];
}

export function tagToSlug(tag: string): string {
  return categoryToSlug(tag);
}

/** Author names that do not transliterate to an ASCII slug (e.g. Chinese pen names). */
const AUTHOR_SLUG_OVERRIDES = new Map<string, string>([["别捏猪耳朵", "bie-nie-zhu-er-duo"]]);

export function authorToSlug(author: string): string {
  return AUTHOR_SLUG_OVERRIDES.get(author.trim()) ?? categoryToSlug(author);
}
