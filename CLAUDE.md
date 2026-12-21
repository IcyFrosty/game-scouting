# game-scouting

Mode: review gate (set 21 Dec 2026).
Finish line: done when the two of us have picked one base game to prototype on (set 21 Dec 2026).

- Public repo. GitHub Pages serves branch `main` from the root: https://icyfrosty.github.io/game-scouting/. Nothing private goes in: no real names, emails, local paths or private links (21 Dec 2026: the repo is world-readable).
- Page content: game cards and set-aside lists in `data/games.js`; lead, three summary boxes and footer in `index.html`. Every fact comes from `reports/Sellable open source strategy games.md` and is stated no more strongly than there (21 Dec 2026: a review found overstated claims).
- Audit page (`audit.html`, `data/audit.js`): every fact comes from `reports/audit-*.md` and is stated no more strongly than there; the reports rest on `research_notes/audit/` and on the builds (21 Dec 2026: same rule as the main page).
- Sources and builds of the audited games live in `builds/` (git-ignored, about 22 GB). `research_notes/audit/` is written by `builds/_tools/publish_notes.py`, which swaps contributor names for roles and refuses local paths; captures go through `builds/_tools/audit_images.py`, which covers only the rectangles marked by hand, so look at every new picture before it is published (21 Dec 2026: public repo).
- #numbers are fixed references. Never reuse or renumber them; claim new ones in the ledger before showing options (highest used on 21 Dec 2026: #117).
- Commit with the account's GitHub no-reply address, set in the repo's local git config (21 Dec 2026: commits are public).
- The board-game route (L'Attaque, War-Chess, Rithmomachia, Camelot; mock-ups in `mockups/`) is on hold since 18 Dec 2026: no work on it unless asked.
