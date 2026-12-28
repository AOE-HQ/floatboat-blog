/** Read-only inventory. Example: node --import tsx scripts/marketplace-inventory.ts category:video-production tag:code-review */
import assert from "node:assert/strict";
import { getCatalogInventory, getStoreCatalog, SKILL_CATEGORY_SLUGS } from "../src/lib/skills/skill-categories";
import taxonomy from "../src/data/skills/resource-taxonomy.json";
import aliases from "../src/data/skills/merged-skills.json";

const filters = process.argv.slice(2);
const known = new Set([
  ...SKILL_CATEGORY_SLUGS.map(id => `category:${id}`),
  ...Object.keys(taxonomy.tags).map(id => `tag:${id}`),
]);
for (const filter of filters) {
  if (!known.has(filter)) throw new Error(`Unknown category or tag: ${filter}`);
}

const inventory = getCatalogInventory("en");
const zh = new Map(getCatalogInventory("zh").map(item => [item.id, item.href]));
const listed = new Set(getStoreCatalog("en").map(item => item.id));
assert.deepEqual(listed, new Set(getStoreCatalog("zh").map(item => item.id)), "Public locales diverge");
assert.equal(inventory.length, new Set(inventory.map(item => item.id)).size, "Duplicate resource ID");
const groups = (filters.length ? [...new Set(filters)] : ["all"]).map(filter => {
  const entries = inventory.filter(({ taxonomy }) =>
    filter === "all" ||
    taxonomy.categories.some(({ id }) => filter === `category:${id}`) ||
    taxonomy.tags.some(({ id }) => filter === `tag:${id}`)
  ).map(({ id, entryType, sourceUrl, href }) => {
    const chinese = zh.get(id);
    assert.ok(chinese, `Missing Chinese inventory entry for ${id}`);
    return { id, entryType, listed: listed.has(id), sourceUrl, en: href, zh: chinese };
  });
  const visible = entries.filter(item => item.listed);
  return {
    filter,
    listedSkills: visible.filter(item => item.entryType === "skill").length,
    listedProjects: visible.filter(item => item.entryType === "project").length,
    excluded: entries.length - visible.length,
    entries,
  };
});
console.log(JSON.stringify({ groups, aliases }, null, 2));
