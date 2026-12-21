# Game scouting

Which open-source strategy game could we take over, build on and sell?

**Overview page:** https://icyfrosty.github.io/game-scouting/

**Audit of the top 3:** https://icyfrosty.github.io/game-scouting/audit.html

Status 21 Dec 2026: 12 bases ranked. The top 3 (Widelands, Unciv, FreeOrion) are built from source, run for a few minutes each and code reviewed. Pick so far: Widelands, then Unciv. The audit puts Unciv first for a team of two. Not decided.

| Path | What it holds |
|---|---|
| `index.html`, `data/games.js` | The overview page. Game cards and the set-aside lists sit in `data/games.js`; the lead, the three summary boxes and the footer in `index.html`. |
| `audit.html`, `data/audit.js` | The audit page: verdict, scores and numbered ideas per game. |
| `assets/site.css`, `assets/gallery.js` | Styles and the screenshot gallery, shared by both pages. |
| `assets/shots`, `assets/thumbs` | Screenshots. They belong to their projects and fall under each project's licence (GPL or Creative Commons). Sources: Flathub, the Debian screenshot archive and project repositories. Files named `audit-*` are captures of the builds made for the audit. |
| `reports/` | The full report: licences, Steam check, public-domain route, legal lines, sources. `audit-*.md`: one audit per game (build, play session, code state, what to fix and add) and `audit-summary.md`, the comparison behind the audit's order. |
| `research_notes/` | Raw notes behind the report. `audit/`: the source reviews behind the audits. Code claims carry file and line. |
| `mockups/old-games-animatic/` | Animated mock-ups of three old board games with new hooks. On hold. |

The #numbers (#86 Widelands, #3 Unciv, ...) are fixed references used in the reports and on the pages. #99 to #117 are the audit's ideas.
