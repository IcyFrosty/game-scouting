# Fork bases for a solo dev: open-source RTS / economy / tactics (as of 18 Dec 2026)

Coverage note: ~46 tool calls. Many GitHub page captures hid dates, contributor counts and release lists; those are UNVERIFIED. Wildfire Games' gitea and trac block automated fetches (Anubis), so 0 A.D. details come from search snippets, the release post and the docs site.

## 1. 0 A.D.

### Takeaway
Deepest, most complete open RTS (Age of Empires II style) with fully data-driven XML/JSON content, but the CC BY-SA art, a C++ engine and no name licence make it a heavy, copyleft-everywhere base. Art is replaced anyway, which removes the CC BY-SA problem, but the GPL stays.

### Cited Findings
- Latest release: Release 28 "Boiorix", 18 Feb 2026, first release without the Alpha label; adds Germans faction, 64-bit Windows build, SpiderMonkey 128 - [play0ad.com](https://play0ad.com/?p=5185)
- Release post asks for more volunteers in dev, art, testing, translation - [play0ad.com](https://play0ad.com/?p=5185)
- Repo moved from SVN/GitHub mirror to gitea.wildfiregames.com on 20 Aug 2024; the GitHub mirror is archived (9 Sep 2024) - [github.com/0ad/0ad](https://github.com/0ad/0ad). Last-commit date and 2026 contributor count: UNVERIFIED (gitea blocked fetch; [gitea](https://gitea.wildfiregames.com/0ad/0ad) returned Anubis access-denied).
- Content: simulation is "component" objects; entity templates are XML with inheritance; resources and civilisations are JSON; mods need a mod.json - [Entity component docs r28](https://docs.wildfiregames.com/entity-docs/r28/), [Modding Guide](https://trac.wildfiregames.com/wiki/Modding_Guide?version=40). Component docs are auto-generated from the RELAX NG schema used to validate templates (same r28 page). Scripts: JavaScript simulation components and GUI (general knowledge; not fetched, UNVERIFIED here).
- Licences: GPL for code, CC BY-SA for art and sound, art licence file says commercial use permitted; attribution must name Wildfire Games; redistributed files stay CC BY-SA - [CC case study](https://wiki.creativecommons.org/Case_Studies/0_A.D.), [LICENSE.txt](https://www.github.com/0ad/0ad/blob/master/LICENSE.txt). Repo also holds MIT, LGPL-2.1 files - [github.com/0ad/0ad](https://github.com/0ad/0ad). Some sounds are owned by third-party authors under CC BY-SA - [forum thread](https://wildfiregames.com/forum/topic/17859-dual-license-for-some-sounds/). Exact art licence version (3.0 vs other): UNVERIFIED, one source says 3.0.
- Steam history, Oct 2022: someone uploaded 0 A.D. to Steam without consulting the devs; Valve removed it; devs objected to impersonation, unknown build source, server load - [GamingOnLinux](https://www.gamingonlinux.com/2022/10/someone-released-the-foss-rts-0-ad-on-steam-without-speaking-to-the-developers). Correction, 18 Dec 2026: the 0 A.D. team's message quoted in that article says the uploader was "charging 8€".
- A dev commenter: no CLA, ~500 contributors, so relicensing for the Steam SDK is not possible for them; no registered 0 A.D. trademark known to them (comments, not an official statement) - [GamingOnLinux comments](https://www.gamingonlinux.com/2022/10/someone-released-the-foss-rts-0-ad-on-steam-without-speaking-to-the-developers/page=3).
- Design follows Age of Empires II (general knowledge; close in structure, not fetched).
- Tech: C++ engine (Pyrogenesis), SpiderMonkey JS; Windows, macOS 10.15+, Linux AppImage - [play0ad.com](https://play0ad.com/?p=5185). Doxygen docs exist at [docs.wildfiregames.com/pyrogenesis](https://docs.wildfiregames.com/pyrogenesis/md__home_docker_jenkins_workspace_technical_docs_LICENSE.html) and Jenkins CI is referenced there. Mobile/web build: none found.
- Complete single-player vs AI: yes (general knowledge, UNVERIFIED by fetch).

### Inferences
- A total conversion as a mod is feasible (data-driven, mod layer, Atlas editor) and many total-conversion mods exist, but I did not verify a standalone commercial one.
- Seller must publish all code incl. changes under GPL on request/with distribution; new art you draw can be any licence if it is separate; any derived of CC BY-SA art stays CC BY-SA.
- Name: "0 A.D." and Wildfire logo should not be used; no registered mark found, so risk is social more than legal.
- Biggest obstacle: scale and bespoke C++/JS engine for a solo dev, plus the developers' objection to the 2022 Steam upload (impersonation, unknown build source).

### Gaps
- Official statement on commercial forks; last commit date; contributor count; exact art licence version.

## 2. Widelands

### Takeaway
Complete Settlers II-style economy game, healthy and very actively maintained, Lua-scripted data, GPL-2+ with CC art. Strong base for economy mechanics.

### Cited Findings
- Latest release v1.3.1, 22 Feb 2026 - [GitHub API](https://api.github.com/repos/widelands/widelands/releases/latest)
- Last commits 14-17 Dec 2026 (translation bot and a CI change by a human dev) - [commits](https://api.github.com/repos/widelands/widelands/commits?per_page=3). Contributor count: UNVERIFIED.
- "free, open source RTS with singleplayer campaigns and multiplayer"; inspired by Settlers II; code GPL v2+; some assets under various Creative Commons licences per folder; data dir holds tribes, maps, campaigns, scripting - [README](https://github.com/widelands/widelands)
- Lua + C++ + Python tooling; CMake; CI with AppVeyor, GitHub Actions, macOS test suite; Google C++ style; contribution guides - [README](https://github.com/widelands/widelands)
- Recent commit drops macOS x86-64 CI - [commits](https://api.github.com/repos/widelands/widelands/commits?per_page=3)

### Inferences
- Tribes are defined in Lua data files in `data/` (UNVERIFIED in detail); new tribes are addable without engine changes.
- Name: no restriction found (UNVERIFIED). Follows Settlers II closely.
- Stance on commercial forks/Steam: not found.

### Gaps
- Exact CC licence per asset folder, name policy, maintainer statement on Steam, mobile/web build.

## 3. Beyond All Reason (BAR) and Recoil

### Takeaway
Best-quality RTS base in the list (Total Annihilation lineage, Lua gadgets), but BAR is going onto Steam officially through Hooded Horse, art/audio is partly restricted to BAR use, and the team owns the brand. Not a free commercial fork target; Recoil engine itself is fine.

### Cited Findings
- Steam: BAR signed with Hooded Horse; paid Premium Edition with single-player campaign, multiplayer parity/cross-play, no release date, brand/trademarks/IP stay with the team, GPL code stays GPL - [BAR news](https://www.beyondallreason.info/news/beyond-all-reason-and-hooded-horse), [GamingOnLinux](https://www.gamingonlinux.com/2026/07/open-source-rts-game-beyond-all-reason-signs-publishing-deal-with-hooded-horse/). Gamepressure lists 2027 (an estimate) - [Gamepressure](https://www.gamepressure.com/newsroom/this-free-rts-could-redefine-the-entire-genre-beyond-all-reason-i/z07eac). So BAR is "announced, not yet on Steam" and would compete directly with a fork.
- Code: GPL-2.0-or-later incl. Lua behaviour scripts and shaders. Art/audio licensed per file in `.github/file-license-assignments.json`: BAR Project License (LicenseRef-BAR-CLA-1.0, use only in BAR and BAR-approved projects, "no reuse elsewhere"), CC-BY-SA-4.0, CC0, CC-BY-4.0, CC-BY-SA-3.0, OFL, WTFPL, plus "awaiting license" files that may not be reused outside the game; purchased store assets ship only in game archive, no rights granted - [LICENSE.md](https://github.com/beyond-all-reason/Beyond-All-Reason/blob/master/LICENSE.md)
- Engine: Recoil, fork of Spring 105.0, "free cross-platform RTS game engine"; licence file plus GPL-2/GPL-3 texts (Spring is GPL-2+, exact Recoil terms UNVERIFIED) - [RecoilEngine](https://github.com/beyond-all-reason/RecoilEngine). ~31.8k commits in BAR repo, ~31.4k in Recoil (same sources, counts only). Recoil ARM64 upgrade Aug 2026 - [GamingOnLinux](https://www.gamingonlinux.com/2026/08/impressive-grand-scale-rts-game-beyond-all-reason-gets-a-major-engine-upgrade-with-arm64-support/).
- Gameplay: large-scale TA-style RTS, hundreds of units, free multiplayer-focused (from news sources above; single-player AI exists, detail UNVERIFIED).
- Latest release/last commit date/contributors: UNVERIFIED (GitHub releases empty).

### Inferences
- Content is Lua (gadgets, unit defs) so extension is easy, and Recoil hosts other games (Zero-K, etc., general knowledge). Fork would need all new art anyway.
- Seller must publish GPL code; cannot use BAR-licensed art; cannot use BAR name.
- Biggest obstacle: the legit paid BAR Steam edition launches in the same genre, and the multiplayer-first design is weak for a solo dev.

### Gaps
- Recoil LICENSE exact text; maintainers' statement on third-party commercial forks.

## 4. Endgame: Singularity

### Takeaway
Small, complete, unique (you are a rogue AI) management sim in Python. Easiest code base of the list, simple to extend, but a niche text-heavy UI, not a classic RTS.

### Cited Findings
- Latest release v1.1, 4 Jun 2025 - [GitHub API](https://api.github.com/repos/singularity/singularity/releases/latest). Last commit and contributors: UNVERIFIED.
- Python 3.9+, pygame, NumPy; code GPL-2+, data CC BY-SA 3.0 with per-file exceptions, CC0 files; save format "in flux"; soundtrack distributed from website - [README](https://github.com/singularity/singularity)
- Content is data files (Python-readable data in repo, format details UNVERIFIED).
- Name restriction, Steam stance, tests/CI: UNVERIFIED. Design follows no big commercial title (UNVERIFIED).

### Inferences
- Seller publishes code; modified CC BY-SA data stays CC BY-SA, but replaced art is yours.
- Obstacle: small audience and no real-time visual spectacle; weak Steam fit.

### Gaps
- Mod docs link, CI status.

## 5. Ancient Beast

### Takeaway
Turn-based, ability-driven creature tactics on a hex grid, TypeScript/Phaser, web-native and actively developed. Very active, but the user already dislikes board-like play, and the name is a trademark.

### Cited Findings
- Last commits 1-4 Dec 2026 (guided tutorial, UI tests) by one author - [GitHub API](https://api.github.com/repos/FreezingMoon/AncientBeast/commits?per_page=3). Contributors in 2026: UNVERIFIED (one dominant author in sample).
- Code AGPL-3.0; art and audio CC-BY-SA 4.0; "Ancient Beast" name and logo are trademarks of Freezing Moon; ~1.9k stars, 727 forks, 325 open issues; Jest tests, Actions folder; JavaScript/TypeScript/Phaser/Vite - [README](https://github.com/FreezingMoon/AncientBeast)
- 1v1/2v2 vs bots or people, seven factions; no GitHub releases listed (same page).
- AGPL means network-served versions must offer source too.

### Inferences
- Name must be dropped; art is replaced anyway. Web build is native.
- Obstacle: AGPL and trademark; it is a grid-based game (the genre rejected).

### Gaps
- Steam stance, modding docs, single-player campaign depth.

## 6. Colobot: Gold Edition

### Takeaway
Distinctive: program your robots (C-like language) to do RTS/puzzle missions. Complete game, maintained but slowly, GPL-3.

### Cited Findings
- Latest release colobot-gold-0.2.2-alpha, 23 Dec 2024 - [API](https://api.github.com/repos/colobot/colobot/releases/latest)
- Last commit 11 Aug 2026 (crash fix PR #1893); earlier commits Mar and Jan 2026 - slow cadence - [commits](https://api.github.com/repos/colobot/colobot/commits?per_page=3)
- GPL-3.0; developed by TerranovaTeam, based on Epsitec's original; C++ with CMake and vcpkg; Windows/Linux/macOS; GitHub Actions builds; data in separate colobot-data submodule; mod support, Missions+ and CodeBattles - [README](https://github.com/colobot/colobot)
- Asset licence (data repo): UNVERIFIED; the page states none. Original game's assets were relicensed by Epsitec (general knowledge, check data repo).

### Inferences
- Seller must publish GPL-3 source (and anti-tivoisation terms; no issue on Steam).
- "Colobot" name likely tied to Epsitec; UNVERIFIED.
- Obstacle: a niche programming concept and unclear asset licence; a fork would be a sequel-by-mod, not a mass-market RTS.

### Gaps
- Contributors, tests, name policy, Steam stance.

## 7. UFO: Alien Invasion

### Takeaway
Real X-COM clone with geoscape plus tactical combat, GPL-2, but stale: latest stable I found is 2.5 (July 2014) and 2.6 is still dev. Large C engine; heavy.

### Cited Findings
- Stable 2.5 July 2014; 2.6 still dev (Guix package 2.6.0_dev) - [GamingOnLinux](https://www.gamingonlinux.com/2014/07/open-source-ufo-alien-invasion-25-released), [Guix](https://packages.guix.gnu.org/packages/ufoai/2.6.0_dev-0.a542a87)
- GPL-2.0, 45,309 commits, 170 stars, 5 open issues - [github.com/ufoai/ufoai](https://github.com/ufoai/ufoai). ufoai.org returned 403 to fetch.
- Art/music licences: UNVERIFIED (assets are mixed GPL/CC per general knowledge).
- Design follows X-COM, closely.

### Gaps
- Last commit date, contributors, stance, asset licences; content is data files and C engine (not verified).

## 8. Unknown Horizons

### Takeaway
Anno 1602-style economy sim in Python/FIFE, very active commits this month, but engine is described by the team as dead and the Godot port is early.

### Cited Findings
- Last commits 14 and 17 Dec 2026 (map editor, gettext) by Jens A. Koch - [commits](https://api.github.com/repos/unknown-horizons/unknown-horizons/commits?per_page=2)
- GPL v2; music, art, sounds have own licences listed in doc folder; Python 3 on FIFE (C++); 16,620 commits - [README](https://github.com/unknown-horizons/unknown-horizons)
- Godot port at github.com/unknown-horizons/godot-port, GDScript, Godot 4; team says current engine is basically dead; no playable port confirmed - [search results](https://github.com/unknown-horizons/godot-port), [CONTRIBUTING](https://raw.githubusercontent.com/unknown-horizons/godot-port/develop/CONTRIBUTING.md)
- Latest release: UNVERIFIED. Asset licence details: UNVERIFIED.

### Inferences
- Follows Anno 1602/1503. Obstacle: dead FIFE engine, so you would build on the unfinished Godot port.

## 9. Globulation 2

### Takeaway
Distinctive: units self-manage via priorities. Surprisingly active in Dec 2026 with new web/mobile builds, GPL-3.

### Cited Findings
- Last commits 11 Dec 2026 (packaging, snap description) - [commits](https://api.github.com/repos/Globulation2/glob2/commits?per_page=2)
- GPL-3; C++ ~725k lines, Python, TypeScript; browser play and desktop/mobile builds; 49 languages; AI controllers (Maxima, Cortex, Nicowar); scripting in SGSL and JavaScript via QuickJS-ng; map generators in JS; asset notes in docs/development/licensing.md; started 2001 - [README](https://github.com/Globulation2/glob2). Caution: the page mentions an opt-in MCP/AI-agent server and an "AI-agent paragraph" commit, which suggests AI-assisted maintenance; code quality UNVERIFIED.
- Latest release and asset licences: UNVERIFIED.

### Inferences
- A rare base with web + mobile builds. Design follows no major commercial game (simple RTS). Obstacle: unclear asset licence and small, dated art.

## 10. Lincity-NG and Micropolis

### Takeaway
Lincity-NG is a maintained city sim; Micropolis is historical and carries a name licence. Lincity-NG is the better base.

### Cited Findings
- Lincity-NG 2.15.0, 9 May 2026 - [API](https://api.github.com/repos/lincity-ng/lincity-ng/releases/latest); copyright 1995-2026; GPL v2+ for code with separate COPYING-data and COPYING-fonts; CMake; SDL; 2,757 commits; Linux, Windows, Flathub; no web build mentioned - [README](https://github.com/lincity-ng/lincity-ng). Data licence: UNVERIFIED.
- Micropolis: last commits 17 Dec 2026 (BUGS.txt edits); source under GPL; "MICROPOLIS" is a registered trademark of Micropolis GmbH under a separate Name Licence; repo mostly historical, recommends MicropolisCore; WebAssembly build exists - [README](https://github.com/SimHacker/micropolis), [commits](https://api.github.com/repos/SimHacker/micropolis/commits?per_page=2). Exact extra terms: UNVERIFIED beyond the name licence. Follows SimCity.

### Inferences
- Micropolis: name must be changed; obstacle is its SimCity-original heritage and old UI.

## 11. Liberal Crime Squad

### Takeaway
Could not identify an active fork; treat as UNVERIFIED and low priority. Text-mode game, not visual.

### Cited Findings
- Forks of Kamal-Sadek/Liberal-Crime-Squad exist (bregma personal sandbox; faefux "updated version", C++); no activity evidence - [bregma](https://github.com/bregma), [faefux](https://github.com/faefux)

### Gaps
- Active fork, licence version, release dates.

## 12. Small permissive bases

### Takeaway
All MIT, easy legally, but each is a prototype rather than a game with working fun.

### Cited Findings
- godot-open-rts: MIT, Godot 4.3; goal is a template and showcase, "not a very advanced RTS"; Kenney 3D Space Kit credited; last commit 7 Jan 2025 (stale) - [README](https://github.com/lampe-games/godot-open-rts), [commits](https://api.github.com/repos/lampe-games/godot-open-rts/commits?per_page=2)
- Masendor: MIT, Pygame (Python 3.11), "development currently on hold"; last commit 16 Oct 2026; art by Ryu Hill; several sound/music sources have no stated licence (YouTube, Pixabay etc.), so art/audio are NOT cleared by the MIT label - [README](https://github.com/remance/Masendor), [commits](https://api.github.com/repos/remance/Masendor/commits?per_page=2)
- OpenRTS: MIT, Java + jMonkeyEngine 3, 477 commits, no releases; Aug-Sep 2025 modernisation to Java 21 - [README](https://github.com/methusalah/OpenRTS), [commits](https://api.github.com/repos/methusalah/OpenRTS/commits?per_page=2)

### Inferences
- Masendor is closest to a playable battle game with data-driven units; the art is the user's job anyway.

## Ranking for this person (best first)
1. Widelands: complete economy game, Lua data, very active, GPL-2+, no known name or Steam conflict.
2. Globulation 2: unusual mechanic, active, web/mobile builds; check asset licences.
3. 0 A.D.: best content system and gameplay depth, but heaviest, and its developers objected to the 2022 Steam upload.
4. Unknown Horizons: Anno-like, active, but waits on the Godot port.
5. Colobot: unique, GPL-3, slow maintenance, niche.
6. Beyond All Reason / Recoil: excellent but branded, restricted art, and a paid Steam edition is coming; Recoil engine alone is the usable part.
7. Lincity-NG: maintained city sim, limited depth.
8. Endgame: Singularity: easy code, niche.
9. Masendor, then godot-open-rts, OpenRTS: legally cleanest, least finished.
10. Ancient Beast: AGPL, trademark, and a grid-tactics game (the rejected style).
11. UFO:AI: stale and heavy.
12. Micropolis: name licence, historical; Liberal Crime Squad: no active fork found.
