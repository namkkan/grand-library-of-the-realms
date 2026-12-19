undefined
## 2026-12-18 — Culinary reader integration

Baseline: 82975f1e74f9991ee8128a94e5886a5315f456df. Read the current tree, recent commits and quality log; no AGENTS.md was present. Read all 62 HTML/CSS/JS files. Checked 54 HTML pages, 797 internal references and 373 fragments with no missing targets. All 13 executable script units parsed.

The four culinary book pages lacked the shared usability script, so they missed the shared theme, mobile navigation, visit tracking and book contrast styles. Added the script to the bread, croquettes, preserves and sweets books. Scoped the printed-paper contrast rules to their recipe sections and nested notes so the shared dark theme does not put light headings on paper. Recipes, illustrations and creator notes are unchanged.

Validated the four script paths and scoped selectors against the existing markup. Deployment outcome is reported separately. Next: check rendered culinary books at narrow widths and continue with recently changed pages.

## 2026-12-19 — Back-to-top keyboard focus

Baseline: a3f03ffcdc63feb7807bc8e9cb04dc8d042e5925. Read current tree, recent commits and quality log; no AGENTS.md was present. Read all 65 HTML/CSS/JS/Markdown files. Static scan covered 54 HTML pages, 798 internal references, 373 fragments and 13 script units without missing targets or syntax errors.

The shared back-to-top button was transparent but still keyboard-focusable before scrolling. Made it invisible to focus and assistive technology while hidden. When activated with keyboard focus, it now returns focus to the header's first link before scrolling. Reduced-motion behavior remains unchanged. Checked the modified script and visibility states. No character, species or illustration markup changed.

Next: review runtime navigation and rendered reader layouts when a browser is available. Static checks do not establish visual correctness. Deployment outcome reported separately.
