import { z } from "zod";

// Detail pages link to a repository root. Other evidence URLs may use any official domain.
export const githubRepositoryUrl = z.string().url().refine((value) => {
  if (!URL.canParse(value)) return false;
  const url = new URL(value);
  return url.origin === "https://github.com" && !url.username && !url.password
    && !url.search && !url.hash && /^\/[\w-]+\/[\w.-]+\/?$/.test(url.pathname);
}, "Expected a GitHub repository root");
