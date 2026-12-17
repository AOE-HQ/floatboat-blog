import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { getCatalogInventory, getStoreCatalog, getCategoryResources, SKILL_CATEGORY_SLUGS } from "../src/lib/skills/skill-categories";
import { getResourceLabels, projectResourceId, RESOURCE_TAXONOMY_IDS } from "../src/lib/skills/resource-taxonomy";
import { buildCombinedSitemapXml } from "../src/lib/sitemap";

import { executionPaths, validateExecutionPaths } from "../src/lib/skills/execution-review";
import { githubRepositoryUrl } from "../src/lib/skills/github-repository";
import repositoryData from "../src/data/skills/marketplace-repository-review.json";
import { getVerifiedSkillReview } from "../src/lib/skills/skill-source-review";
import { hasSkillApproval, isMarketplaceRepository } from "../src/lib/skills/marketplace-repository-review";

// A documented workflow may be approved without claiming a local run.
const workflow = {
  host: "codex", documentationUrl: "https://example.org/docs",
  sourceUrl: "https://github.com/example/tool/blob/main/cli.ts",
  setup: "Install the CLI", dependencies: "Node.js", permissions: "Read local files",
  input: "report.csv", invocation: "tool report.csv", expectedOutput: "Row count",
  verification: "Compare the reported count with the input rows",
};
const pathsWithoutRun = executionPaths.parse([workflow]);
validateExecutionPaths("example/tool", pathsWithoutRun, ["codex"]);
assert(!executionPaths.safeParse([]).success);
assert(!executionPaths.safeParse([{ ...workflow, dependencies: " " }]).success);
assert(!executionPaths.safeParse([{ ...workflow, host: "auto" }]).success);
assert(!executionPaths.safeParse([{ ...workflow, testRun: { result: "OK" } }]).success);
assert.throws(() => validateExecutionPaths("other/tool", pathsWithoutRun));
assert.throws(() => validateExecutionPaths("example/tool", pathsWithoutRun, ["cursor"]));

// A matching repository path on another host is not proof of provenance.
for (const host of ["gitlab.com", "skills.sh", "github.com.example.org"]) {
  const source = `https://${host}/openai/codex`;
  assert(!githubRepositoryUrl.safeParse(source).success);
  assert(!isMarketplaceRepository(source, "project"));
}
assert(githubRepositoryUrl.safeParse("https://github.com/openai/codex").success);
assert(!githubRepositoryUrl.safeParse("https://github.com/openai").success);

// Popularity alone never qualifies a project. Keep project and Skill reviews separate.
for (const [repo, review] of Object.entries(repositoryData.repositories)) {
  const eligible = "projectApproval" in review && !("projectBackgroundReason" in review)
    && !review.fork && !review.archived && !review.private;
  assert.equal(isMarketplaceRepository(`https://github.com/${repo}`, "project"), eligible, repo);
}

// Vertical project approvals must not admit the same repository as a Skill.
for (const repo of ["browserbase/stagehand", "BrowserMCP/mcp", "pinchtab/pinchtab", "steel-dev/steel-browser"]) {
  assert(isMarketplaceRepository(`https://github.com/${repo}`, "project"), `Approved project missing: ${repo}`);
  assert(!isMarketplaceRepository(`https://github.com/${repo}`, "skill"), `Project approval leaked into Skills: ${repo}`);
}
assert(!isMarketplaceRepository("https://github.com/unreviewed-owner/unreviewed-project", "project"));

// Even a popular repository cannot grant approval to an unreviewed sibling.
const popular = getCatalogInventory("en").find((entry) => entry.id === "anthropics/frontend-design");
assert(popular);
assert(isMarketplaceRepository(popular.sourceUrl, "skill", popular.id));
assert(!isMarketplaceRepository(popular.sourceUrl, "skill", "anthropics/unreviewed"));
assert(!isMarketplaceRepository(popular.sourceUrl.replace("/SKILL.md", "/other.md"), "skill", popular.id));
const reference = getCatalogInventory("en").find((entry) => entry.id === "othmanadi/planning-with-files");
assert(reference);
const reviewed = getVerifiedSkillReview(reference.id, reference.sourceUrl);
assert(reviewed);
assert(isMarketplaceRepository(reference.sourceUrl, "skill", reference.id));
assert(!hasSkillApproval(reviewed.repository.toLowerCase(), { ...reviewed, catalogApproval: undefined }),
  "Source verification alone is not catalog approval");

const lowStarSkill = getCatalogInventory("en").find((entry) => entry.id === "jakubkrehel/interface-review");
assert(lowStarSkill, "Reviewed Interface Review guide missing");
assert(isMarketplaceRepository(lowStarSkill.sourceUrl, "skill", lowStarSkill.id), "Explicit public Skill approval was ignored");
assert(!isMarketplaceRepository(lowStarSkill.sourceUrl, "skill"), "Public Skill approval leaked to the repository");
assert(!isMarketplaceRepository(lowStarSkill.sourceUrl, "skill", "jakubkrehel/unreviewed"), "Public Skill approval leaked to another guide");
assert(!isMarketplaceRepository(lowStarSkill.sourceUrl, "project", lowStarSkill.id), "Public Skill approval leaked to projects");
assert(!isMarketplaceRepository(lowStarSkill.sourceUrl.replace("/SKILL.md", "/other.md"), "skill", lowStarSkill.id), "Public Skill approval accepted a different source");


const paths = new Set([...buildCombinedSitemapXml().matchAll(/<loc>https:\/\/floatboat.ai([^<]*)<\/loc>/g)].map((match) => match[1]));
const en = getStoreCatalog("en");
const zh = getStoreCatalog("zh");
assert.equal(new Set(en.map((entry) => entry.id)).size, en.length, "Duplicate resource identities");
assert.deepEqual(en.map((entry) => entry.id), zh.map((entry) => entry.id), "Locale resource sets differ");
assert.deepEqual([...RESOURCE_TAXONOMY_IDS].sort(), getCatalogInventory("en").map((entry) => entry.id).sort(), "Missing or orphan taxonomy records");
for (const locale of ["en", "zh"] as const) {
  const entries = getStoreCatalog(locale);
  assert.equal(new Set(entries.map((entry) => entry.href)).size, entries.length, "Duplicate directory destinations");
  for (const entry of entries) {
    assert(entry.entryType !== "skill" || entry.hasLocalGuide, `Unguided Skill in the directory: ${entry.id}`);
    assert(entry.categories.length && entry.taxonomy.tags.length, `Unclassified resource: ${entry.id}`);
    assert(entry.taxonomy.categories.every((category) => paths.has(category.href)), `Missing category route: ${entry.id}`);
    assert(entry.taxonomy.tags.every((tag) => !("href" in tag)), `Tag destination must not exist: ${entry.id}`);
    if (entry.href.startsWith("/")) assert(paths.has(entry.href), `Missing resource route: ${entry.href}`);
    assert(!entry.href.includes("?type=") && !entry.href.includes("?tag="));
    assert(!["Conversion Factory", "SwipeFiles"].includes(entry.name), "Services must remain publisher background links");
  }
  for (const slug of SKILL_CATEGORY_SLUGS) {
    const listed = getCategoryResources(slug, locale);
    assert.deepEqual(listed.map((entry) => entry.id), entries.filter((entry) => entry.categories.includes(slug)).map((entry) => entry.id));
  }
  const react = getResourceLabels("vercel-labs/vercel-react-best-practices", locale);
  assert(react.some((label) => label.id === "coding" && label.href?.endsWith("/categories/coding")));
  assert.deepEqual(react.filter((label) => !label.href).map((label) => label.id), ["react", "nextjs", "performance", "code-review"]);
  const imprint = entries.find((entry) => entry.id === projectResourceId("https://github.com/pbakaus/impeccable"))!;
  assert.equal(imprint.href, `${locale === "zh" ? "/zh" : ""}/skills-marketplace/pbakaus/impeccable`, "Paired software must reuse its existing canonical guide");
}
assert.equal(projectResourceId("https://github.com/OpenAI/Codex.git/"), projectResourceId("https://github.com/openai/codex"));
const source = readFileSync("src/components/marketing/directory-tabs.tsx", "utf8");
assert(!/useSearchParams|pushState|replaceState|window\.location/.test(source), "Directory filters must remain local state");
const raw = JSON.parse(readFileSync("src/data/skills/categories.json", "utf8"));
assert(Object.values(raw).every((entry) => !("skills" in (entry as object))), "Reverse membership must not be duplicated");
console.log(`OK: ${en.length} resources (${en.filter((entry) => entry.entryType === "project").length} projects, ${en.filter((entry) => entry.entryType === "skill").length} Skills), ${SKILL_CATEGORY_SLUGS.length} categories, bilingual links and tag boundaries`);
