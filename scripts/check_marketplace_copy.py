#!/usr/bin/env python3
"""Automated copy pre-check for Skills Marketplace Skill and Project entries.

Note: `summary == cardDescription` is treated as a hard FAIL for new or revised
entries checked with `--ids` (even when historical depth benchmarks such as
`mattpocock/tdd` predate that deduplication rule).
"""
import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "src" / "data"
SKILL_FILES = [
    "featured-skills.json",
    "vercel-labs-skills.json",
    "anthropic-design-skills.json",
    "engineering-skills.json",
    "video-office-skills.json",
]

FORBIDDEN_ZH = [
    "选择对应入口",
    "核对配置",
    "保留证据",
    "根据实际需求",
    "按需调整",
    "这项 mit 许可的 skill",
]
FORBIDDEN_EN = [
    "depending on your needs",
    "verify the results",
    "this mit-licensed skill",
]
AI_TELL_PATTERNS = [
    r"\bit'?s not\b.{1,60}\bit'?s\b",
    r"\bnot just\b.{1,60}\bbut\b.{1,60}\bit'?s\b",
    r"\bdelve\b",
]


def en_words(text: str) -> int:
    return len(re.findall(r"[A-Za-z0-9_'/.-]+", text or ""))


def zh_chars(text: str) -> int:
    return len(re.sub(r"\s+", "", text or ""))


def norm(text: str) -> str:
    return re.sub(r"\s+", " ", (text or "").strip()).lower()


def audit_skill(entry: dict, task: dict) -> dict:
    sid = f"{entry['authorHandle']}/{entry['slug']}"
    fails: list[str] = []
    warns: list[str] = []

    hero_en = entry.get("hero", {}).get("description", {}).get("en", "")
    hero_zh = entry.get("hero", {}).get("description", {}).get("zh", "")
    sum_en = entry.get("summary", {}).get("en", "")
    sum_zh = entry.get("summary", {}).get("zh", "")
    card_en = entry.get("cardDescription", {}).get("en", "")
    card_zh = entry.get("cardDescription", {}).get("zh", "")

    ov_en_pars = entry.get("overview", {}).get("en", {}).get("paragraphs", [])
    ov_zh_pars = entry.get("overview", {}).get("zh", {}).get("paragraphs", [])
    if len(ov_en_pars) != 1:
        fails.append(f"overview.en.paragraphs length {len(ov_en_pars)} != 1")
    if len(ov_zh_pars) != 1:
        fails.append(f"overview.zh.paragraphs length {len(ov_zh_pars)} != 1")
    ov_en = ov_en_pars[0] if ov_en_pars else ""
    ov_zh = ov_zh_pars[0] if ov_zh_pars else ""

    for loc, hd, sm, cd, ov in [
        ("en", hero_en, sum_en, card_en, ov_en),
        ("zh", hero_zh, sum_zh, card_zh, ov_zh),
    ]:
        nh, ns, nc, no = norm(hd), norm(sm), norm(cd), norm(ov)
        if not nh:
            fails.append(f"missing hero.description ({loc})")
        if not ns:
            fails.append(f"missing summary ({loc})")
        if "cardDescription" in entry:
            if not nc:
                fails.append(f"empty cardDescription ({loc})")
        elif loc == "en":
            warns.append("cardDescription omitted")
        if nh and ns and nh == ns:
            fails.append(f"hero.description == summary ({loc})")
        if nh and nc and nh == nc:
            fails.append(f"hero.description == cardDescription ({loc})")
        if ns and nc and ns == nc:
            fails.append(f"summary == cardDescription ({loc})")
        if nh and no and nh == no:
            fails.append(f"hero.description == overview ({loc})")

    uc_items = entry.get("useCases", {}).get("items", [])
    steps = entry.get("steps", [])
    if len(uc_items) != 4:
        fails.append(f"useCases.items length {len(uc_items)} != 4")
    if len(steps) < 1:
        fails.append("steps is empty")

    for loc in ("en", "zh"):
        tl = task.get(loc, {})
        td = norm(tl.get("description", ""))
        th = norm(tl.get("inputHint", ""))
        to = norm(tl.get("outcome", ""))
        ex = norm(entry.get("example", {}).get("prompt", {}).get(loc, ""))
        if not td:
            fails.append(f"missing task.description ({loc})")
        else:
            if td == th:
                fails.append(f"task.description == inputHint ({loc})")
            if td == to:
                fails.append(f"task.description == outcome ({loc})")
            if ex and td == ex:
                fails.append(f"task.description == example.prompt ({loc})")
            min_len = 10 if loc == "zh" else 20
            if len(th) >= min_len and len(to) >= min_len and th in td and to in td:
                fails.append(f"task.description combines inputHint + outcome ({loc})")

    all_en = " ".join([
        hero_en, sum_en, card_en, ov_en,
        *[u.get("description", {}).get("en", "") for u in uc_items],
        *[s.get("description", {}).get("en", "") for s in steps],
        task.get("en", {}).get("description", ""),
        task.get("en", {}).get("outcome", ""),
    ])
    all_zh = " ".join([
        hero_zh, sum_zh, card_zh, ov_zh,
        *[u.get("description", {}).get("zh", "") for u in uc_items],
        *[s.get("description", {}).get("zh", "") for s in steps],
        task.get("zh", {}).get("description", ""),
        task.get("zh", {}).get("outcome", ""),
    ])

    low_en = all_en.lower()
    low_zh = all_zh.lower()
    for phrase in FORBIDDEN_EN:
        if phrase in low_en:
            fails.append(f"forbidden EN phrase: {phrase!r}")
    for phrase in FORBIDDEN_ZH:
        if phrase in low_zh:
            fails.append(f"forbidden ZH phrase: {phrase!r}")
    for pat in AI_TELL_PATTERNS:
        if re.search(pat, low_en):
            fails.append(f"AI tell pattern: {pat}")

    # Soft warnings
    ov_w = en_words(ov_en)
    ov_c = zh_chars(ov_zh)
    if not (75 <= ov_w <= 160):
        warns.append(f"overview EN words={ov_w} (target 75..160)")
    if not (150 <= ov_c <= 380):
        warns.append(f"overview ZH chars={ov_c} (target 150..380)")

    tot_w = en_words(all_en)
    tot_c = zh_chars(all_zh)
    ratio = (tot_c / tot_w) if tot_w else 0.0
    if not (1.60 <= ratio <= 2.55):
        warns.append(f"ZH/EN ratio={ratio:.2f} (target 1.60..2.55)")

    hw = en_words(hero_en)
    if not (15 <= hw <= 45):
        warns.append(f"hero.description EN words={hw} (target 15..45)")
    if en_words(sum_en) > 30:
        warns.append(f"summary EN words={en_words(sum_en)} > 30")
    if card_en and en_words(card_en) > 28:
        warns.append(f"cardDescription EN words={en_words(card_en)} > 28")

    return {
        "id": sid,
        "kind": "skill",
        "fails": fails,
        "warns": warns,
        "metrics": {
            "overviewEnWords": ov_w,
            "overviewZhChars": ov_c,
            "totalEnWords": tot_w,
            "totalZhChars": tot_c,
            "zhEnRatio": round(ratio, 2),
        },
    }


def collect_strings(value) -> list[str]:
    if isinstance(value, str):
        return [value]
    if isinstance(value, list):
        out: list[str] = []
        for item in value:
            out.extend(collect_strings(item))
        return out
    if isinstance(value, dict):
        out = []
        for v in value.values():
            out.extend(collect_strings(v))
        return out
    return []


def audit_project(entry: dict, task: dict) -> dict:
    pid = f"{entry['author']}/{entry['slug']}"
    fails: list[str] = []
    warns: list[str] = []

    for loc in ("en", "zh"):
        loc_obj = entry.get(loc, {})
        desc = norm(loc_obj.get("description", ""))
        ov = loc_obj.get("overview", [])
        ov0 = norm(ov[0] if isinstance(ov, list) and ov else "")
        if not desc:
            fails.append(f"missing description ({loc})")
        if not ov0:
            fails.append(f"missing overview[0] ({loc})")
        if desc and ov0 and desc == ov0:
            fails.append(f"description == overview[0] ({loc})")

        tl = task.get(loc, {})
        td = norm(tl.get("description", ""))
        th = norm(tl.get("inputHint", ""))
        to = norm(tl.get("outcome", ""))
        te = norm(tl.get("example", ""))
        if not td:
            fails.append(f"missing task.description ({loc})")
        else:
            if td == te:
                fails.append(f"task.description == example ({loc})")
            if td == th or td == to or (len(th) >= (10 if loc == "zh" else 20) and len(to) >= (10 if loc == "zh" else 20) and th in td and to in td):
                fails.append(f"task.description overlaps hint/outcome ({loc})")

        body_parts = []
        for k in ("description", "overview", "capabilitiesIntro", "capabilities", "useCases", "howTo", "prerequisites", "faq"):
            if k in loc_obj:
                body_parts.extend(collect_strings(loc_obj[k]))
        body_parts.extend([tl.get("description", ""), tl.get("outcome", "")])
        low = " ".join(body_parts).lower()
        if loc == "en":
            for phrase in FORBIDDEN_EN:
                if phrase in low:
                    fails.append(f"forbidden EN phrase: {phrase!r}")
            for pat in AI_TELL_PATTERNS:
                if re.search(pat, low):
                    fails.append(f"AI tell pattern: {pat}")
        else:
            for phrase in FORBIDDEN_ZH:
                if phrase in low:
                    fails.append(f"forbidden ZH phrase: {phrase!r}")

    how = entry.get("en", {}).get("howTo", {})
    how_items = how.get("items") or how.get("steps") or []
    if not how_items:
        warns.append("missing howTo steps")

    return {"id": pid, "kind": "project", "fails": fails, "warns": warns}


def main() -> int:
    parser = argparse.ArgumentParser(description="Pre-check Marketplace copy before independent review.")
    parser.add_argument("--ids", help="Comma-separated <author>/<slug> IDs to audit strictly.")
    parser.add_argument("--strict", action="store_true", help="Exit non-zero on FAIL in full-catalog mode.")
    parser.add_argument("--json", action="store_true", help="Print JSON output.")
    args = parser.parse_args()

    target_ids = {item.strip() for item in args.ids.split(",") if item.strip()} if args.ids is not None else None
    if args.ids is not None and not target_ids:
        print("Error: --ids was provided but resolved to an empty ID set.", file=sys.stderr)
        return 1
    tasks = json.loads((DATA / "resource-start-tasks.json").read_text(encoding="utf-8"))

    by_id: dict[str, tuple[str, dict]] = {}
    duplicates: list[str] = []
    for fn in SKILL_FILES:
        for s in json.loads((DATA / "skills" / fn).read_text(encoding="utf-8")):
            rid = f"{s['authorHandle']}/{s['slug']}"
            if rid in by_id:
                duplicates.append(f"{rid} (duplicate in skills/{fn})")
            else:
                by_id[rid] = ("skill", s)
    for p in json.loads((DATA / "projects" / "agent-projects.json").read_text(encoding="utf-8")):
        rid = f"{p['author']}/{p['slug']}"
        if rid in by_id:
            duplicates.append(f"{rid} (duplicate in projects/agent-projects.json)")
        else:
            by_id[rid] = ("project", p)
    if duplicates:
        print(f"Error: duplicate resource IDs found: {', '.join(duplicates)}", file=sys.stderr)
        return 1

    results = []
    missing = []
    selected = sorted(target_ids) if target_ids is not None else list(by_id.keys())
    for rid in selected:
        if rid not in by_id:
            missing.append(rid)
            continue
        kind, obj = by_id[rid]
        t = tasks.get(rid, {})
        results.append(audit_skill(obj, t) if kind == "skill" else audit_project(obj, t))

    fail_count = sum(len(r["fails"]) for r in results) + len(missing)
    warn_count = sum(len(r["warns"]) for r in results)

    if args.json:
        print(json.dumps({
            "checked": len(results),
            "missing": missing,
            "failCount": fail_count,
            "warnCount": warn_count,
            "results": results,
        }, indent=2, ensure_ascii=False))
    else:
        print(f"Checked {len(results)} entries (missing={len(missing)}, FAIL={fail_count}, WARN={warn_count})")
        for m in missing:
            print(f"  [FAIL] {m}: not found in data")
        for r in results:
            if r["fails"] or r["warns"]:
                print(f"  {r['id']} ({r['kind']}):")
                for f in r["fails"]:
                    print(f"    [FAIL] {f}")
                for w in r["warns"]:
                    print(f"    [WARN] {w}")

    if missing or ((target_ids is not None or args.strict) and fail_count > 0):
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
