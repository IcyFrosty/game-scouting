# Open-source 4X / grand-strategy projects as sellable fork bases (as of 2026-12-18)

Method notes: dates come from the GitHub REST API (api.github.com) via fetch. "pushed_at" can include non-default branches. Contributor counts are samples of the newest commits (API pages were truncated by the fetch tool), so treat them as lower bounds. UNVERIFIED = not confirmed.

## 1. Unciv
### Takeaway
Best fit: active, data-driven (JSON base-ruleset mods = total conversion), MPL-2.0 (file-level copyleft). Biggest obstacle: it is a Civ V clone (Steam reportedly declined it over Firaxis fears) and art is a CC BY-SA/BY mix.
### Cited Findings
- Latest release 5.0.7, 2026-12-13 - [API](https://api.github.com/repos/yairm210/Unciv/releases/latest). Last push 2026-12-13, ~11.7k stars, 2.1k forks, 140 open issues, MPL-2.0 - [API](https://api.github.com/repos/yairm210/Unciv)
- Active contributors: 11 distinct authors in 22 commits visible 8-13 Dec 2026 (lead dev yairm210 has 8.5k commits) - [commits API](https://api.github.com/repos/yairm210/Unciv/commits?since=2026-06-01T00:00:00Z&per_page=100), [contributors API](https://api.github.com/repos/yairm210/Unciv/contributors?per_page=1&anon=false)
- Complete game, runs single-player vs AI (Civ V-style hex 4X); Android on Google Play and F-Droid; desktop zips for Windows/Linux; macOS not in official releases; iOS not mentioned - [repo page](https://github.com/yairm210/Unciv), [Building-Locally](https://github.com/yairm210/Unciv/blob/master/docs/Developers/Building-Locally.md)
- Rules: JSON rulesets plus a "uniques" text-trigger system; extension mods, base-ruleset mods (`isBaseRuleset: true`, "ALL the original objects are removed") and asset-only mods. Mods "can't create new unique abilities, only adjust existing ones" - new mechanics need Kotlin code - [Mods.md](https://raw.githubusercontent.com/yairm210/Unciv/master/docs/Modders/Mods.md). Docs folder: [docs/Modders](https://api.github.com/repos/yairm210/Unciv/contents/docs/Modders) (uniques.md, Creating-a-custom-tileset.md, Creating-a-UI-skin.md, Scenarios.md, Type-checking.md). Base ruleset mods exist and are "the most popular" per Mods.md.
- Tech: Kotlin/libGDX; Gradle 8.11.1, AGP 8.9.1, Android Studio recommended; troubleshooting list is long; unit tests (`:tests:test`), Detekt, GitHub workflows - [Building-Locally](https://github.com/yairm210/Unciv/blob/master/docs/Developers/Building-Locally.md)
- Licenses: code MPL-2.0 except TextureArraySpriteBatch.java CC0; media "mix of CC BY-SA 4.0, CC BY 3.0/4.0, CC0, public domain" - [README](https://raw.githubusercontent.com/yairm210/Unciv/master/README.md). Credits: Noun Project icons CC BY 3.0, HexaRealm tileset CC BY-SA 3.0, music Kevin MacLeod CC BY 4.0, trailer track Pixabay License; no NonCommercial found; several items have NO stated license (flight deck/armor plating icons, Ethiopian icon, Sun symbol, Puppet, some Freepik/Flaticon) - [Credits.md](https://raw.githubusercontent.com/yairm210/Unciv/master/docs/Credits.md)
- Name/design: copies Civilization V. README: "Civilization is a registered trademark", it appears to cover only the logo; using the name is "probably illegal"; using original assets is "definitely illegal" - [README](https://raw.githubusercontent.com/yairm210/Unciv/master/README.md)
- Steam stance: README FAQ says "Steam has decided that they don't want to host Unciv", reason guessed as Firaxis legal risk. Announced for Steam Dec 2022 per [GamingOnLinux](https://www.gamingonlinux.com/2022/12/unciv-the-open-source-remake-of-civilization-v-is-heading-to-steam/page=2); a [DekuDeals page](https://www.dekudeals.com/items/unciv) (secondhand) says the developer waited since Sept 2022. Exact date of the rejection and any maintainer comment on commercial forks: UNVERIFIED (not found; README does not address forks or paid copies).
- MPL-2.0 seller duty (one line, general knowledge, not from a fetched page): you must publish source of any MPL-covered file you modify or copy, under MPL-2.0; your own new files and art may stay proprietary.
### Inferences
- Rewriting the ruleset (tech tree, units, nations) can be done in JSON alone; a "many new mechanics" plan means Kotlin edits, which stay public per file. Art replacement is easy (tilesets/unitsets/UI skins are supported mod types).
- Any fork keeps Civ V-shaped rules unless fully rewritten; that is the legal exposure Steam seems to have worried about.
### Gaps
- Date/wording of Steam's decision; maintainer stance on commercial forks; whether MPL file-level copyleft is workable under Steamworks (not checked).

## 2. Freeciv / Freeciv21
### Takeaway
Mature, ruleset-driven Civ II clones. Freeciv21 is the better base for a solo dev who wants modern code (C++/Qt6/CMake, Lua), but GPL-3+ whole-program copyleft and Civ II lineage make it a weaker commercial base.
### Cited Findings
- Freeciv: stable 3.2.7 on 2026-11-06, 3.3.0-beta1 on 2026-12-04 - [freeciv.org](https://www.freeciv.org/). Last push 2026-12-17, 1.6k stars, GPL-2.0 - [API](https://api.github.com/repos/freeciv/freeciv). Active authors in sample: Sweet Tea Dorminy, Marko Lindqvist, Dino, Aleksandar Krauthaker, andrew (~5, 29 commits) - [commits API](https://api.github.com/repos/freeciv/freeciv/commits?since=2026-06-01T00:00:00Z&per_page=100). Complete single-player vs AI game.
- Freeciv21: latest v3.1.3, 2026-09-12; last push 2026-12-06; 279 stars; 467 open issues; GPL-3.0 - [release](https://api.github.com/repos/longturn/freeciv21/releases/latest), [API](https://api.github.com/repos/longturn/freeciv21). README: Qt 6.6+, CMake 3.21+, Lua 5.3/5.4, hex and square tiles, focus on competitive multiplayer; Windows/macOS installers, Linux packages, Snap/Flathub - [README](https://raw.githubusercontent.com/longturn/freeciv21/master/README.md). No mobile build found (UNVERIFIED).
- Content: text rulesets editable without recompiling (units, techs, terrain, buildings, governments, nations; bundled classic, civ2civ3, multiplayer, alien, civ1, civ2) - [README.rulesets](https://raw.githubusercontent.com/freeciv/freeciv/main/doc/README.rulesets); Freeciv21 modding docs (rulesets, tilesets, sound sets): [longturn.readthedocs.io](https://longturn.readthedocs.io/en/latest/). Whether the effects system/Lua can add truly new mechanics is not in the fetched text (Freeciv21 uses Lua per README).
- Freeciv web client is AGPL - [freeciv.org](https://www.freeciv.org/). Freeciv code license GPLv2 text - [COPYING](https://raw.githubusercontent.com/freeciv/freeciv/main/COPYING).
- Art licensing is mixed and partly unclear: a forum thread says some Civ 2-derived graphics (basis of Amplio) have no findable license, while Freeciv-owned graphics were relicensed GPL2+ - [forum](https://forum.freeciv.org/f/viewtopic.php?p=105540). A commenter notes Steamworks is incompatible with copyleft - [forum.openmw.org](https://forum.openmw.org/viewtopic.php?p=33542) (opinion, unverified).
- Design copy: civ2civ3 aims "more like Civ3 while using Civ2 rules" - [README.civ2civ3](https://raw.githubusercontent.com/freeciv/freeciv/main/data/civ2civ3/README.civ2civ3). Freeciv name restrictions and commercial/Steam FAQ: UNVERIFIED (freeciv.org footer links exist, content not fetched).
- GPL seller duty: must publish complete corresponding source of the whole game (incl. your changes) under GPL to every buyer; art you add may carry its own license but derivative code and anything linked is GPL.
### Inferences
- Freeciv21 beats Freeciv for modern UI and ease of C++ extension; Freeciv has more upstream momentum and the largest ruleset corpus. Rulesets are as data-driven as Unciv's but Civ II-style.
### Gaps
- Tileset licenses per set, name policy, official stance on commercial/Steam, freeciv21 contributor counts.

## 3. FreeOrion
### Takeaway
The most distinctive gameplay of the set (space 4X, MoO-inspired, tech/policy/species depth) with scripted content (FOCS in Python) and a Python AI. Code GPL-2, art CC BY-SA 3.0. No Steam presence; heavy C++ codebase.
### Cited Findings
- Release v0.5.1.2, 2026-02-26 - [API](https://api.github.com/repos/freeorion/freeorion/releases/latest). Last push 2026-12-18; 507 open issues; GitHub shows no license - [API](https://api.github.com/repos/freeorion/freeorion). Recent commits mostly o01eg (22) and geoffthemedio (9) in 3-16 Dec 2026 - [commits API](https://api.github.com/repos/freeorion/freeorion/commits?since=2026-06-01T00:00:00Z&per_page=100). Core team is small (~2 active in sample).
- Game: "free, Open Source, turn-based space empire and galactic conquest", 4X, "not a clone of Master of Orion"; C++ core, Python AI; OpenGL 2.1; Windows 8.1+, macOS 10.12+, Linux, Flathub; CI workflow badge; BUILD.md, CONTRIBUTING.md - [README](https://github.com/freeorion/freeorion). Mobile: none found (UNVERIFIED).
- Content: FOCS in `default/scripting` (techs, buildings, species, policies, hulls, parts, specials, monsters, starting unlocks), now authored as Python `.focs.py`; Effects language documented on the wiki - [scripting README](https://raw.githubusercontent.com/freeorion/freeorion/master/default/scripting/README.md). Total-conversion mods: UNVERIFIED.
- Licenses: art, music, sounds and content text CC BY-SA 3.0; game content scripts dual GPL v2 + CC BY-SA; everything else GPL v2; no NC found - [COPYING](https://github.com/freeorion/freeorion/blob/master/default/COPYING). Third-party Roboto and DejaVu fonts, GiGi library - [README](https://github.com/freeorion/freeorion).
- Name/trademark policy, maintainer stance on commercial forks/Steam: UNVERIFIED (not found).
- Design copy: Master of Orion-inspired, own names and species.
### Inferences
- Share-alike on art is irrelevant if the artist replaces everything; the content scripts are GPL anyway. Engine is large and AI-heavy; new mechanics in FOCS are feasible, new engine features need C++.
### Gaps
- Contributor total, modding docs for total conversion, name policy.

## 4. C-evo / C-evo New Horizons
### Takeaway
Public-domain code (the cleanest license) but a tiny one-person Pascal/Lazarus project, Civ II-inspired, no data-driven content found. Weak base for new mechanics.
### Cited Findings
- C-evo NH 1.3.9, 2026-01-13; source in SVN (svn.zdechov.net/c-evo/trunk), Lazarus 4.4.0/FPC; one named maintainer (Chronos); Windows/Linux/ARM; web and Android guides linked - [app.zdechov.net/c-evo](https://app.zdechov.net/c-evo), [itch.io](https://chronoscz.itch.io/c-evo). Page last modified 2026-12-11.
- License: source "public domain license"; but art/sound licenses not stated on those pages: UNVERIFIED - [itch.io](https://chronoscz.itch.io/c-evo)
- Inspired by Civilization II; original C-evo is at c-evo.org (not fetched). AI modules/modding mechanism: UNVERIFIED (not stated on page).
### Gaps
- Contributor count, tests/CI, asset licenses (original C-evo graphics may derive from Civ II: unclear), whether SourceForge repo still current (SourceForge shows 1.3.6/1.3.7 files, newer builds elsewhere per [search](https://sourceforge.net/projects/c-evo-new-horizons)).

## 5. FreeCol
### Takeaway
Complete Colonization clone in Java, GPL-2, but the last stable release is 2.5 years old and maintenance is thin. Mod format exists (specification.xml) but is raw XML.
### Cited Findings
- Latest release v1.2.0, 2024-07-23 - [API](https://api.github.com/repos/FreeCol/freecol/releases/latest). Last push 2026-12-17; 737 stars; 46 open issues; GPL-2.0 - [API](https://api.github.com/repos/FreeCol/freecol). Commit sample since Aug 2026: mostly translatewiki bot (22), Stian Grenborgen (3), Larry D Gray (1) - i.e. ~2 human committers - [commits API](https://api.github.com/repos/FreeCol/freecol/commits?since=2026-01-01T00:00:00Z&per_page=100).
- Java 11, Apache Ant; Mac/Windows/Linux; no mobile - [README](https://raw.githubusercontent.com/FreeCol/freecol/master/README.md). Code GPL v2; most art, music, sound GPL v2, some CC BY 4.0 (details in a content README not retrieved) - same README.
- Content: specification.xml in mod files plus mod.xml; docs say rule changes currently mean editing specification.xml directly; modifiers/abilities must all be defined - [Changing the Rules](https://www.freecol.org/docs/node60.html), [Modifiers and Abilities](https://freecol.sourceforge.io/docs/node61.html), [FreeColModFile Javadoc](https://freecol.org/javadoc/net/sf/freecol/common/io/FreeColModFile.html). ModDB lists mods - [ModDB](https://www.moddb.com/games/freecol/mods).
- Design copy: "inspired by Colonization", recreates original gameplay closely - [README](https://raw.githubusercontent.com/FreeCol/freecol/master/README.md). Name/trademark and commercial-fork stance: UNVERIFIED.
- Tests/CI: UNVERIFIED.
### Gaps
- Content license file, trademark stance, CI.

## 6. Archon-Engine
### Takeaway
Real repo (ForgottenHistory/Archon-Engine), MIT, one author, but an unfinished Unity engine for Paradox-style games, not a game. Author says not for production.
### Cited Findings
- Repo: [github.com/ForgottenHistory/Archon-Engine](https://github.com/ForgottenHistory/Archon-Engine); MIT; 68 stars, 6 forks, no releases, 723 commits; Unity 6000.2+ (URP, Burst, UI Toolkit); no shipped game; HOI4 remake in separate repo; "still very heavy WIP", "wouldn't use this state for production" - [repo](https://github.com/ForgottenHistory/Archon-Engine), [README](https://raw.githubusercontent.com/ForgottenHistory/Archon-Engine/main/README.md).
- Single author Albin Fyhr; 27 commits 12-16 Dec 2026 (latest 2026-12-16) - [commits API](https://api.github.com/repos/ForgottenHistory/Archon-Engine/commits?per_page=30). Docs: [API ref](https://forgottenhistory.github.io/Archon-Engine/api/index.html). Maps built from bitmaps, screenshots use EU4 data; no map/scenario data included.
- Features: deterministic fixed-point simulation, AI, diplomacy, military, economy; modding "a goal". Save/load, multiplayer: UNVERIFIED (README lists Unity Transport as a dependency).
### Inferences
- No finished gameplay exists, so it fails the "interesting gameplay already working" requirement. Unity licensing (not checked) also applies.

## 7. TripleA
### Takeaway
Active (releases weekly-ish, latest 2026-12-17), GPL-3, but it is a board-game engine (Axis & Allies style), which the user already rejected as too old-school.
### Cited Findings
- Release 2026-12.16.15931, 2026-12-17 - [API](https://api.github.com/repos/triplea-game/triplea/releases/latest). Last push 2026-12-18; 1.6k stars; 293 open issues; GPL-3.0 - [API](https://api.github.com/repos/triplea-game/triplea). Sample: ~5 humans plus dependabot since Nov 2026 - [commits API](https://api.github.com/repos/triplea-game/triplea/commits?since=2026-06-01T00:00:00Z&per_page=100).
- "board game engine inspired by Axis and Allies"; AI opponents; lobby; GPL v3 plus Jakarta Mail linking exception - [README](https://raw.githubusercontent.com/triplea-game/triplea/master/README.md).
- Maps/rules are XML game files in per-map repos under triplea-maps; maps must avoid Axis & Allies trademarked content - [search summary](https://forums.triplea-game.org/post/44797), [triplea_maps.yaml](https://www.github.com/triplea-game/triplea/blob/ecf5c021cd89947b92b39346591a9174ea906b4c/triplea_maps.yaml) (UNVERIFIED detail; direct fetch of map_making.md failed 404). Engine tech (Java/Swing) not confirmed here. Mobile: none found.
### Gaps
- Art/map licenses are per map, not checked.

## Ranking for this person (best first)
1. Unciv: working Civ V-class 4X, JSON base-ruleset mods, MPL file-level copyleft, Android; but Civ V design copy and Steam reportedly refused.
2. FreeOrion: most original gameplay and the deepest content scripting; GPL-2 whole-game source, CC BY-SA art (replaceable), tiny core team, C++.
3. Freeciv21: modern Qt/C++/Lua, data rulesets, hex tiles; GPL-3+ and Civ II lineage, mixed/unclear art licenses.
4. Freeciv (classic): same rules, older code, upstream-active, GPL-2.
5. FreeCol: complete Colonization clone, simple Java, but stale releases and XML-only rules.
6. C-evo NH: public-domain code but one maintainer, Pascal, no scripting found.
7. TripleA: wrong genre for this person (board-game engine).
8. Archon-Engine: engine with no game; not a base for selling soon.
