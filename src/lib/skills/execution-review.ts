import { z } from "zod";

const text = z.string().trim().min(1);
export const executionPaths = z.array(z.object({
  host: text.refine((value) => value.toLowerCase() !== "auto", "Specify the host"),
  documentationUrl: z.string().url().regex(/^https?:\/\//),
  sourceUrl: z.string().url().regex(/^https:\/\/github\.com\/[^/]+\/[^/]+\/blob\/[^/]+\/.+/),
  setup: text,
  dependencies: text,
  permissions: text,
  input: text,
  invocation: text,
  expectedOutput: text,
  verification: text,
  // A source review establishes the expected workflow. A run records an observed outcome.
  testRun: z.object({
    date: z.string().date(),
    environment: text,
    result: text,
  }).optional(),
})).min(1);

export function validateExecutionPaths(
  repository: string,
  paths: z.infer<typeof executionPaths>,
  hosts: readonly string[] = [],
) {
  const prefix = `https://github.com/${repository.toLowerCase()}/blob/`;
  for (const path of paths) {
    if (!new URL(path.sourceUrl).href.toLowerCase().startsWith(prefix)) {
      throw new Error(`Execution evidence must reference ${repository}`);
    }
  }
  for (const host of hosts) {
    if (host !== "auto" && !paths.some((path) => path.host === host)) {
      throw new Error(`Missing execution evidence for ${repository} on ${host}`);
    }
  }
}
