undefined
## 2026-12-18 — Culinary reader integration

Baseline: 82975f1e74f9991ee8128a94e5886a5315f456df. Read the current tree, recent commits and quality log; no AGENTS.md was present. Read all 62 HTML/CSS/JS files. Checked 54 HTML pages, 797 internal references and 373 fragments with no missing targets. All 13 executable script units parsed.

The four culinary book pages lacked the shared usability script, so they missed the shared theme, mobile navigation, visit tracking and book contrast styles. Added the script to the bread, croquettes, preserves and sweets books. Scoped the printed-paper contrast rules to their recipe sections and nested notes so the shared dark theme does not put light headings on paper. Recipes, illustrations and creator notes are unchanged.

Validated the four script paths and scoped selectors against the existing markup. Deployment outcome is reported separately. Next: check rendered culinary books at narrow widths and continue with recently changed pages.

## 2026-12-19 — Back-to-top keyboard focus

Baseline: a3f03ffcdc63feb7807bc8e9cb04dc8d042e5925. Read current tree, recent commits and quality log; no AGENTS.md was present. Read all 65 HTML/CSS/JS/Markdown files. Static scan covered 54 HTML pages, 798 internal references, 373 fragments and 13 script units without missing targets or syntax errors.

The shared back-to-top button was transparent but still keyboard-focusable before scrolling. Made it invisible to focus and assistive technology while hidden. When activated with keyboard focus, it now returns focus to the header's first link before scrolling. Reduced-motion behavior remains unchanged. Checked the modified script and visibility states. No character, species or illustration markup changed.

Next: review runtime navigation and rendered reader layouts when a browser is available. Static checks do not establish visual correctness. Deployment outcome reported separately.

## 2026-12-21 — Mobile menu dismissal

Baseline: 10165d95bcdbcf92552bcf93dab4fcf52b08cd93. Read current tree, recent commits and quality log; no AGENTS.md was present. Reviewed the new Vela record, its index and species links, shared character styling and navigation code. Read all 55 HTML pages and checked 816 internal references and 380 fragments with no missing targets. All 10 inline script units parsed.

The shared mobile menu stayed open after following an in-page link and could not be dismissed with Escape. Added link dismissal and Escape handling with focus returned to the menu button. Desktop navigation and the existing viewport reset are preserved. Checked script syntax and menu state transitions. No character or species layout changed.

Next: inspect rendered layouts and keyboard navigation in a browser when available. External links and visual appearance were not verified by the static scan.

## 2026-12-22 — Field-index navigation

Baseline: 0c248092c2d1fd2c5cf890ce61c84b5a0fdc60f9. Read the current tree, recent commits, quality log and shared navigation code; no AGENTS.md was present. Read all 56 HTML pages. Static checks covered 836 internal references, 388 fragments and 10 inline script units without missing targets or syntax errors. Reviewed the new Iria Pell record and its Siren and character-index links.

Five species pages use a collapsible field index. Its links left the index open on narrow screens, and Escape did not dismiss it. The shared utility now closes the index after a normal fragment-link activation on mobile and returns focus to the summary when Escape is pressed. Native details controls remain usable without JavaScript.

Checked the script and simulated open, close, keyboard and desktop behavior. No record layouts or illustrations changed. Rendered visual review remains pending when a browser is available. Deployment outcome reported separately.

## 2026-12-23 — Field-index readability

Baseline: 1bae08fd76954d9a169fc197449030c443f30627. Read the current tree, recent commits, quality log and new Siren cultural record, its biological companion and shared field-guide styles. No AGENTS.md was present. Compared against the previous 56-page review. Only the cultural record, Siren guide and content log changed since that review.

The new record's companion navigation had no shared styling, and field-index links used 11px labels with small targets. Added scoped 14px links with 44px minimum targets, readable index summaries and visible hover/focus states. The companion link uses the existing sapphire and gold palette. No portraits or character layouts changed.

Checked the new record's links, anchors and shared stylesheet selectors. Browser rendering remains unverified. Next: review the field indexes at narrow widths when a browser is available. Deployment outcome reported separately.

## 2026-12-25 — Recent character and community records

Baseline: fd923bfff6d907efd2e14f221d88883714a33fb8. Read the current tree, recent commits and quality log. No AGENTS.md was present. Compared against the previous field-index review and inspected the changed Nell Ardent, human guide, character index and Mycelial community records. Checked their internal links and local anchors against the current tree. No broken targets found. Nell uses the shared character stylesheet and reserved portrait.

No demonstrated defect required a site change in this batch. Visual rendering and external links remain unverified. Next review should cover new changes since this baseline.
