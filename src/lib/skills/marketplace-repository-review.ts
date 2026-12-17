import sourceReview from "@/data/skills/skill-source-review.json";
import data from "@/data/skills/marketplace-repository-review.json";
import { z } from "zod";

const text = z.string().trim().min(1);
const repositoryReview = z.object({
  checkedAt: z.string().date(),
  minimumSkillStars: z.number().int().positive(),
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
        officialIdentity: text,
        maintenance: text,
        taskValue: text,
        executionPath: text,
        searchDemand: text,
        reason: text,
        evidence: z.array(z.string().url()).min(1),
        hosts: z.array(text).min(1),
      }),
    ]).optional(),
  })),
}).parse(data);

/** Review the resource's own repository, never its publisher's representative repository. */
export function isMarketplaceRepository(source: string, kind: "project" | "skill", skillId?: string) {
  const url = new URL(source);
  const [owner, repository] = url.pathname.split("/").filter(Boolean);
  if (url.hostname !== "github.com" || !owner || !repository) return false;
  const key = `${owner}/${repository.replace(/\.git$/i, "")}`.toLowerCase();
  const review = repositoryReview.repositories[key];
  if (!review || review.fork || review.archived || review.private) return false;
  if (kind === "project") return Boolean(review.projectApproval && !review.projectBackgroundReason);
  if (review.stars >= repositoryReview.minimumSkillStars) return true;
  const skillReview = skillId
    ? sourceReview.skills[skillId as keyof typeof sourceReview.skills]
    : undefined;
  const approvedSkill = skillReview
    && "publicCatalogException" in skillReview && skillReview.publicCatalogException === true
    && "ownerRequest" in skillReview && typeof skillReview.ownerRequest === "string"
    && Boolean(skillReview.ownerRequest.trim())
    && skillReview.status === "approved" && skillReview.sourceUrl === source
    && skillReview.repository.toLowerCase() === key;
  return Boolean(approvedSkill);
}
