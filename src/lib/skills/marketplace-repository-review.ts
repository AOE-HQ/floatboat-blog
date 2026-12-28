import { executionPaths, validateExecutionPaths } from "./execution-review";
import { getVerifiedSkillReview } from "./skill-source-review";
import data from "@/data/skills/marketplace-repository-review.json";
import { z } from "zod";

const text = z.string().trim().min(1);
const repositoryReview = z.object({
  checkedAt: z.string().date(),
  repositories: z.record(z.object({
    stars: z.number().int().nonnegative(),
    fork: z.boolean(),
    archived: z.boolean(),
    private: z.boolean(),
    projectBackgroundReason: z.string().trim().min(1).optional(),
    projectApproval: z.discriminatedUnion("scope", [
      z.object({ scope: z.literal("existing-listing") }),
      z.object({
        scope: z.literal("vertical-agent-project"),
        reviewedAt: z.string().date(),
        reason: text,
        userRequest: text,
        evidence: z.array(z.string().url()).min(2),
        hosts: z.array(z.enum(["cursor", "codex", "mcp-client", "claude-code"])).min(1),
      }),
      z.object({
        scope: z.literal("reviewed-project"),
        reviewedAt: z.string().date(),
        resourceKind: z.literal("standalone-software").optional(),
        softwareEvidence: text.optional(),
        officialIdentity: text,
        maintenance: text,
        taskValue: text,
        executionPath: executionPaths,
        searchDemand: text,
        reason: text,
        evidence: z.array(z.string().url()).min(1),
        hosts: z.array(text).min(1),
      }),
    ]).optional(),
  })),
}).parse(data);

for (const [repository, review] of Object.entries(repositoryReview.repositories)) {
  const approval = review.projectApproval;
  if (approval?.scope === "reviewed-project") {
    // Keep earlier reviews intact until the next assessment.
    if (approval.reviewedAt >= "2026-12-28" && (!approval.resourceKind || !approval.softwareEvidence)) {
      throw new Error(`Missing standalone software review for ${repository}`);
    }
    validateExecutionPaths(repository, approval.executionPath, approval.hosts);
  }
}

/** Review the resource's own repository, never its publisher's representative repository. */
export function isMarketplaceRepository(source: string, kind: "project" | "skill", skillId?: string) {
  const url = new URL(source);
  const [owner, repository] = url.pathname.split("/").filter(Boolean);
  if (url.hostname !== "github.com" || !owner || !repository) return false;
  const key = `${owner}/${repository.replace(/\.git$/i, "")}`.toLowerCase();
  const review = repositoryReview.repositories[key];
  if (!review || review.fork || review.archived || review.private) return false;
  if (kind === "project") return Boolean(review.projectApproval && !review.projectBackgroundReason);
  if (!skillId) return false;
  return hasSkillApproval(key, getVerifiedSkillReview(skillId, source));
}

export function hasSkillApproval(key: string, skillReview: ReturnType<typeof getVerifiedSkillReview>) {
  return Boolean(skillReview?.catalogApproval && skillReview.repository.toLowerCase() === key);
}
