undefined
## 2026-12-18 — Culinary reader integration

Baseline: 82975f1e74f9991ee8128a94e5886a5315f456df. Read the current tree, recent commits and quality log; no AGENTS.md was present. Read all 62 HTML/CSS/JS files. Checked 54 HTML pages, 797 internal references and 373 fragments with no missing targets. All 13 executable script units parsed.

The four culinary book pages lacked the shared usability script, so they missed the shared theme, mobile navigation, visit tracking and book contrast styles. Added the script to the bread, croquettes, preserves and sweets books. Scoped the printed-paper contrast rules to their recipe sections and nested notes so the shared dark theme does not put light headings on paper. Recipes, illustrations and creator notes are unchanged.

Validated the four script paths and scoped selectors against the existing markup. Deployment outcome is reported separately. Next: check rendered culinary books at narrow widths and continue with recently changed pages.
