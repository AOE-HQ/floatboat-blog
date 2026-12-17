import { executionPaths } from "./execution-review";
import data from "@/data/skills/skill-source-review.json";
import { z } from "zod";

const text = z.string().trim().min(1);
const sourceSchema = z.object({
  status: z.literal("approved"),
  repository: text,
  sourceUrl: z.string().url().endsWith("/SKILL.md"),
  sourceHttpStatus: z.literal(200),
  sourceNameMatches: z.literal(true),
  fork: z.literal(false),
  archived: z.literal(false),
  evidenceUrl: z.string().url(),
  checkedAt: text,
  catalogApproval: z.union([
    z.literal("existing-listing"),
    z.object({
      sourceTrust: text,
      taskValue: text,
      maintenance: text,
      executionPath: executionPaths,
      searchDemand: text,
      reason: text,
    }),
  ]).optional(),
});

export const legacyReferences = new Set<string>(data.policy.legacyReferences);

export function getVerifiedSkillReview(id: string, source: string) {
  const record = data.skills[id as keyof typeof data.skills];
  if (!record || record.status !== "approved" || record.sourceUrl !== source) return;
  return sourceSchema.parse(record);
}
