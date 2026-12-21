# Sellable open source strategy games

Status 18 Dec 2026. Anything not read at a primary source is marked "unverified".

## 1. Verdict

**Route A (permissive code, sell closed-source): no complete strategy game passes all four tests.** The Steam check (section 1b) removed the leader: Tanks of Freedom II (#1) is clean MIT code and graphics, but its author P1X sells it on Steam (EUR 5.89, since 1 Nov 2024), so a fork would be a copy of the author's own paid game. Star Ruler 2 (#4), Standard of Iron (#6) and Roboden (#9) fail the same way. What remains are templates you build a game on, not games you take over: godot-open-rts (#2) is clean MIT and CC0-class assets, but a teaching template with one faction. Unciv (#3) is by far the most complete game, but it is a Civ V clone that Steam already refused to host, and MPL-2.0 forces you to publish every changed Unciv file. Star Ruler 2 (#4) is the only real 4X with MIT code, but all art is CC BY-NC and must be replaced, there is no music, and the code dump is stale since 2023. Standard of Iron (#6) is legal under MIT but its own author is preparing a Steam launch; rank it low.

**Route B (GPL):** legal to sell, commercially weak. Best technical bases for an artist who replaces everything: Warzone 2100 (#19) and Freeciv21 (#18). Best "sell it" evidence exists only for authors selling their own code (Mindustry #25). A forker has no code moat and no iOS path.

**Route C (public domain, rebuild from scratch):** the realistic pool is pre-1931 board and war games and folk games, not video games. Best pick is **L'Attaque (#32)**: 1908 French patent long expired, Stratego-family bluffing game, nothing on Steam under that name. Its direct competitor is the licensed Stratego Online (EUR 9.59, July 2026), and Gibsons still sells a physical L'Attaque, so neither name is usable. Second is **Little Wars (#29)** and **Reisswitz's 1824 Kriegsspiel (#30)** as source texts for a tactical wargame with a story of its own. Old video games are almost never public domain; abandonware is not a legal status. A second search (section 4b) added ten more: the strongest are **War-Chess (#64, 1866)**, **Rithmomachia (#65)** and **Chivalry/Camelot (#66)**, none of which has a rival on Steam.

## 1b. Already on Steam

Steam store search by title, EUR prices, 18 Dec 2026. A game sold under a different name (a Stratego-like with its own title, for example) does not show up in a title search.

| # | Candidate | On Steam | Seller | Price | Effect |
|---|---|---|---|---|---|
| 1 | Tanks of Freedom II | Yes, since 1 Nov 2024, plus free demo | P1X, the author | EUR 5.89 (4.71 on sale) | Out: fork copies the author's paid game |
| 2 | godot-open-rts | No | | | Unchanged |
| 3 | Unciv | No (Steam declined it) | | | Unchanged |
| 4 | Star Ruler 2 | Yes, since 27 Mar 2015, plus DLC | Blind Mind Studios, the author | EUR 16.79 | Out |
| 6 | Standard of Iron | Store page, release Q2 2027, demo since 3 Oct 2026 | Adam Djellouli, the author | Not priced yet | Out |
| 7, 8, 10, 13, 16 | Outpost Assault, C-evo, YouTD2, Zone of Control, Masendor | No | | | Unchanged |
| 9 | Roboden | Yes, since 28 Jul 2023 | quasilyte, the author | EUR 0.88 | Out |
| 11 | Allegiance | Yes, 2017 | ZapHop Games | Free | Out |
| 17, 21, 27 | Freeciv, FreeOrion, Micropolis | No | | | Unchanged |
| 19 | Warzone 2100 | Yes, 2020 | Underdone Gaming | Free | A paid fork competes with a free original |
| 20 | Battle for Wesnoth | Yes, 2018 | Wesnoth Inc. | Free | Same |
| 22 | 0 A.D. | No (the 2022 paid upload was removed) | | | Unchanged |
| 23 | Seven Kingdoms: Ancient Adversaries | Yes, 2016 | Enlight Software, the rights holder | EUR 2.39 | Out |
| 24 | OpenTTD | Store page, no price shown | OpenTTD | | Fits the reported 2026 removal (unverified) |
| 25 | Mindustry | Yes, 2019 | AnukenDev, the author | EUR 9.99 | Out |
| 26 | Command & Conquer | Remastered Collection, 2020 | Electronic Arts | EUR 1.99 shown | Out |
| 28 | Endless Sky | Yes, 2015 | Michael Zahniser, the author | Free | Out |
| 29 | Little Wars | No title found | | | Open |
| 30 | Kriegsspiel | "Kriegsspiel ~ 7 Years' War", in development, demo since 15 Dec 2025 | La Forge du Code | TBA | One rival coming |
| 32 | L'Attaque | Nothing under that name. Stratego Online (licensed) released 20 Jul 2026 | Wanted 5 Games | EUR 9.59 | Direct rival; Gibsons also still sells a physical L'Attaque ([Board Game Bliss](https://www.boardgamebliss.com/products/lattaque), [Wayland Games](https://www.waylandgames.co.uk/lattaque-coil-gib-lattaque)) |
| 33, 35, 38, 44, 45, 49, 50 | Landlord's Game, Hex, Game of the Goose, Fanorona, Konane, Empire, Hamurabi | No title found | | | Open |
| 34 | Reversi / Othello | 29 Reversi titles; 5 Othello titles, one "Official Game" coming | Many | EUR 0.69 to 7.79 | Saturated |
| 36 | Halma | Halmaverse | Techie | Free | Thin |
| 40 | Tafl | About 10 titles: Hnefatafl (Spads, Nov 2026), Hnefatafl Online, Tafl PTK, Viking Chess, Tafl Champions (free), 3 in development | Many | Free to EUR 7.79 | Crowded |
| 41 | Shogi, Xiangqi, Go | 24 Shogi and 21 Xiangqi titles; several Go | Many | | Saturated |
| 42 | Mancala / Oware | 6 Mancala titles; no Oware title | Many | EUR 1.24 to 7.79 | Crowded |
| 43 | Royal Game of Ur | 3: The Royal Game of Ur 3D, The Lost Game, Ancient Moves (TBA) | Small studios | EUR 2.39 to 3.11 | Thin |
| 46 | Mahjong | 50+ titles | Many | | Saturated |
| 47 | Colossal Cave | 3D remake, 2023 | Cygnus Entertainment | EUR 12.25 | Out |
| 48 | Rogue | Epyx original re-release, 2020 | Pixel Games UK | EUR 1.49 | Out |

## 1c. Updated list: not on Steam, ranked as a base to build on

Decision, 18 Dec 2026: the board-game route (#32, #58 to #85, the animatic) is on hold. Reason given: moving pieces on a board is old-school; the wish is a base with interesting gameplay already working, where new mechanics are easy to add.

**Removed because they are on Steam** (title search, 18 Dec 2026): #1 and #5 Tanks of Freedom series (sequel sold by its author), #4 Star Ruler 2, #6 Standard of Iron (store page, Q2 2027), #9 Roboden, #11 Allegiance, #19 Warzone 2100, #20 Battle for Wesnoth, #23 Seven Kingdoms, #24 OpenTTD, #25 Mindustry, #26 Command & Conquer, #28 Endless Sky. From the names not checked before: MegaGlest (EUR 0.99, by its developer), Hedgewars (free), Thrive (EUR 2.79), Zero-K (free), Simutrans (free), Tribal Trouble: Resurrected (free, Oct 2026).

**What the filter leaves.** No complete game that can be sold closed-source. Every complete game left is copyleft: GPL (the whole game's source goes to every buyer) or, for Unciv, MPL (only the Unciv files you change). Your own new art, music and story can stay yours in both cases. The permissive (MIT) entries left are templates and engines, not games. "Not on Steam" also does not mean an empty niche: each original stays a free download, so a fork sells only on what it adds.

Ranked by: depth of the game already there, how new mechanics get added, project health, and the obstacle to selling.

| # | Game | Plays like | Adding mechanics | State, Dec 2026 | Licence and what selling requires | Biggest obstacle |
|---|---|---|---|---|---|---|
| 86 | Widelands | Settlement and economy builder in the style of Settlers II: roads, carriers, production chains, 5 tribes, campaigns, AI opponents | Tribes, buildings, wares and scenarios are Lua files (`wl.Descriptions():new_tribe{...}`, checked in the repo); new systems need C++ in a large engine | v1.3.1 on 22 Feb 2026, commits on 17 Dec 2026, CI and tests, 3.2k stars | GPL-2+ code; art under Creative Commons licences per folder. Publish the full source; replace the art | Whole game stays open, so anyone may rebuild your version. Design follows Settlers II closely: keep names and look clearly apart |
| 3 | Unciv | Complete 4X on a hex map with cities, tech, policies, diplomacy and AI; Android and desktop | "Base ruleset" mods in JSON replace every nation, unit, tech and building; genuinely new abilities need Kotlin ("you can't add new unique abilities", Mods.md) | v5.0.7 on 13 Dec 2026, 11 authors in 5 days of commits, 11.7k stars | MPL-2.0: publish only the Unciv files you modify; new files and art stay closed. A few bundled icons have no stated licence | It is a Civilization V remake and Steam declined to host it (README). A fork needs its own ruleset, names and art, and may still be refused |
| 21 | FreeOrion | Space 4X with its own design (not a clone): species, ship design, supply ranges, influence | Techs, buildings, species and ship parts are scripts (Python-based FOCS); engine is C++ | v0.5.1.2 on 26 Feb 2026, commits on 18 Dec 2026, about 2 active developers, 507 open issues | GPL-2 code; art, music, text and content scripts CC BY-SA 3.0 (COPYING, checked). Everything you derive from them stays share-alike | Small team, desktop only, dated interface, still at version 0.5 after 20 years. All content you build on its scripts stays open |
| 22 | 0 A.D. | Historical RTS at Age of Empires II depth: 14+ factions, economy, formations, naval | Units and factions are XML templates with inheritance, rules are JavaScript components, mods are folders; a full editor exists | Release 28 on 18 Feb 2026, the first without the Alpha label | GPL-2+ code, CC BY-SA art. No contributor agreement (about 500 authors), so the licence cannot be changed | The heaviest base: a custom 3D engine and thousands of art assets to replace. In Oct 2022 a third party sold it on Steam for EUR 8 under the developers' name; they objected and Valve removed it |
| 87 | Globulation 2 | RTS without unit orders: you set priorities and the units organise themselves | JavaScript scripting and map generators inside a 725k-line C++ engine | Commits on 11 Dec 2026; runs in the browser, on iOS, Android and desktop; developed with AI agents (AGENTS.md in the repo); 54 stars | GPL-3 code; old third-party art with vague sources (KDE icons, "kde-look" links). Publish the source; replace the art | GPL-3 and the iOS App Store conflict. Tiny community, fast-changing code. The project itself already ships on phones and in the browser |
| 88 | Endgame: Singularity | Short management sim: you are an escaped AI hiding from humanity, buying servers and researching | Small Python and pygame code base with data files; the easiest of all to change | v1.1 on 4 Jun 2025, 421 stars | GPL-2+ code, CC BY-SA 3.0 data (research notes, not re-checked by me) | Small game with a text-heavy screen: you would add most of the game and all of the presentation |
| 18 | Freeciv21 (and #17 Freeciv) | Complete Civilization II-style 4X with AI and multiplayer | Rulesets are text files changed without recompiling, plus Lua | Freeciv21 v3.1.3 on 12 Sep 2026; Freeciv 3.2.7 on 6 Nov 2026 | GPL-3+ (Freeciv21), GPL-2 (Freeciv). Some tiles derive from Civilization II graphics with no findable licence: replace all art | Civ-clone family, dated interface, desktop only |
| 89 | Colobot: Gold Edition | You program robots in a C-like language to solve missions | Missions and mods; C++ engine | 0.2.2-alpha on 23 Dec 2024, last commit 11 Aug 2026 | GPL-3 code; asset licence not stated on the repo page (unverified) | Niche concept, slow project, name belongs to Epsitec |
| 90 | Unknown Horizons | Island economy and trade in the style of Anno 1602 | Python on an engine the team calls dead; a Godot 4 port exists but no playable build was confirmed | Commits on 17 Dec 2026 | GPL-2 code, art and music under their own licences (not checked) | You would be finishing the Godot port before adding anything |
| 91 | Lincity-NG | City simulation | C++ | 2.15.0 on 9 May 2026 | GPL-2+ code, separate data licence (not checked) | Limited depth; a crowded genre with far richer rivals |
| 92 | FreeCol | Colonization (1994) recreated: colonies, trade, independence war | Rules in one XML file; simple Java | v1.2.0 on 23 Jul 2024, 2 active developers | GPL-2, some content CC BY 4.0 | A close copy of one commercial game; 2.5 years since a release |
| 8 | C-evo: New Horizons | Civilization II-style 4X with a strong AI interface | No data-driven content found; Pascal | 1.3.9 on 13 Jan 2026, one maintainer | Public domain code, the only one here with no licence duty. Art licence unknown | Pascal, one maintainer, art unusable |

**Templates and engines (MIT, sellable closed-source, but there is no game yet):** #2 godot-open-rts (Godot 4, one faction, last commit Jan 2025), #7 Outpost Assault (Godot 4 tower defence template), #12 OpenRTS (Java engine), #15 Archon-Engine (Unity grand-strategy engine, one author, "not production-ready"), #16 Masendor (Python battle game, development on hold; several sounds have no stated licence despite the MIT label).

**Dropped for other reasons:** #94 Beyond All Reason (the best RTS in the pool, but it signed with Hooded Horse for a paid Steam edition, its brand stays with the team and part of its art may be used only in BAR), #93 TripleA and #95 Ancient Beast (board and grid games, the style set aside; Ancient Beast is also AGPL with a trademarked name), #96 UFO: Alien Invasion (last stable release 2014), #97 Liberal Crime Squad (no active fork found), #98 Crimson Fields, Advanced Strategic Command, LGeneral and LordsAWar (old hex wargames), #10 YouTD2 (non-commercial art), #13 Zone of Control (dead since 2019), #14 Foray (too small), #27 Micropolis (registered name, SimCity heritage).

**Pick:** #86 Widelands as the strongest complete base, with #3 Unciv second and #88 Endgame: Singularity as the small, fast alternative. Strongest argument against Widelands: under the GPL the whole game stays open, so the only things that are yours are the art, the name and the new content; and settlement builders on Steam are a strong field (not measured here). Strongest argument against Unciv: one store has already refused it.

Not verified in this pass: whether a GPL or MPL game can use Steam's own SDK features (Valve's documentation calls GPL "problematic"); name and trademark policies of Widelands, FreeOrion and Freeciv; maintainers' views on paid forks (none found except 0 A.D.); Steam demand for each genre; none of the games was built or played here.

## 2. Route A: open-source code you can sell closed-source

Ranked by: sellable without legal risk, amount of real game present, strategy genre, project alive and not sold by its author.

| # | Game | Genre | Engine | Code license | Asset license | Must replace | State | Verdict |
|---|---|---|---|---|---|---|---|---|
| 1 | Tanks of Freedom II | 3D voxel turn-based tactics, campaign vs AI, hot-seat, 4 armies, map editor | Godot 4.7 | MIT (c) 2025 P1X | MIT for graphics (by czlowiekimadlo), Kenney icons CC0, fonts OFL and Apache 2.0, docs-folder media proprietary | Audio (QmYaan CC BY-SA 4.0, reduz CC BY 4.0), name and logo, docs media | Last push 2026-11-04, 441 stars, effectively one developer | Cleanest license, but the author sells it on Steam (EUR 5.89, since Nov 2024): a fork copies a paid game. Out |
| 2 | godot-open-rts | RTS template, 1 faction, 2 resources, ground and air units, fog of war, minimap | Godot 4.3 | MIT (c) 2023 Lampe Games | Kenney 3D Space Kit (CC0 on kenney.nl, not re-verified) | Lampe Games logo (all rights reserved, forbidden in derivatives) | Last push 2025-01-07, 1.2k stars, 6 contributors | Clean legally, thin as a game; author calls it a showcase |
| 3 | Unciv | Civ V-like 4X | Kotlin/libGDX, Android and desktop | MPL-2.0 (file-level copyleft) | Mixed: CC BY 3.0/4.0, CC0, PD, CC BY-SA 3.0 (HexaRealm tileset) and 4.0 (two flags); some files with no stated license | Entire Civ V ruleset, names, tileset, SA-licensed art | Last push 2026-12-13, 11.7k stars, 100+ contributors | Most complete, highest legal and store friction (see below) |
| 4 | Star Ruler 2 | Real-time space 4X | C++/AngelScript | MIT (c) 2018 Blind Mind Studios | CC BY-NC 2.0 on all art, images, 3D models; music not in the release | All art, all music, the name | Last push 2023-11-18, 1.5k stars; repo is a source dump (38 commits) | Sellable only after a full 3D art replacement; the same studio sells Star Ruler 2 on Steam, so the name is off limits |
| 5 | Tanks of Freedom (original) | Turn-based tactics | GDScript, Godot 2/3 era | MIT (c) 2015 P1X | MIT for graphics, audio CC BY-SA 4.0 | Audio, name | Last push 2025-02-03, marked no longer developed, 1.2k stars | Superseded by #1; needs porting to modern Godot. Itch.io devlog says itch builds are not MIT (search snippet, unverified) |
| 6 | Standard of Iron | RTS, Second Punic War, 8-mission campaign, map editor | C++20, Qt 6 | MIT; Qt dynamically linked under LGPL v3 | Mostly CC0 and PD audio, 3 CC BY 2.5, 4 files "Proprietary, supplied by project owner" (ElevenLabs); art not audited | Proprietary audio files, CC BY attributions, name | Last push 2026-12-18, 86 stars, 12 contributors | Its author has a Steamworks draft for App 5129960. A fork is legal and commercially poor and reputationally bad. Qt makes mobile hard |
| 7 | Outpost Assault | Tower defense template | Godot 4 | MIT (c) 2022 Quiver | CC BY 4.0 for art, music, sound (sellable with attribution) | Nothing mandatory | Last push 2026-08-21, ~100 stars, 2 contributors | Small template, not a full game |
| 8 | C-evo / C-evo New Horizons | Civ II-like 4X | Delphi (original), Lazarus/Free Pascal (New Horizons, unverified) | Public domain per Readme.txt of cevosrc.zip | Not confirmed; a fan wiki says "freeware", which is not a license | All art | v1.3.9 dated 13 Jan 2026 per Wikipedia; New Horizons updated 2026-01-13 on SourceForge | Most permissive code, but Pascal, desktop only, Civ II look; treat all art as unusable |
| 9 | Roboden | Indirect-control RTS | Go/Ebitengine | MIT (c) 2023 quasilyte | Art and music license not found | Assume everything until confirmed | Last push 2024-06-02, 487 stars | Author sells it on Steam and Google Play; forking a game its author sells is commercially weak |
| 10 | YouTD2 | Tower defense | Godot | MIT | CC BY-NC 4.0 | All assets; content derives from a Warcraft 3 mod | Last push 2026-12-17, 13 contributors | Third-party IP lineage plus NC art; skip |
| 11 | Allegiance | Team RTS and space combat, MMO-style | C++/DirectX | MIT (c) Microsoft | Art, sound and IP scope not covered by the license file (unverified) | Unknown | Last push 2026-12-13, 106 stars | Already free on Steam, Windows only, dated; poor solo fit |
| 12 | OpenRTS | 3D RTS engine | Java/jMonkeyEngine | MIT | Not read (unverified) | Unknown | Last push 2025-09-05, 1.6k stars, test data only | Engine, not a game |
| 13 | Zone of Control | Hex turn-based | Rust | Apache-2.0 | Unverified | Unknown | Last push 2019-11-11 | Abandoned |
| 14 | Foray | Chess-like turn-based | not read | Apache-2.0 | Unverified | Unknown | Last push 2026-07-07, 10 stars | Too small to evaluate |
| 15 | Archon-Engine | Unity grand strategy engine | Unity | MIT | Unverified | Unknown | Last push 2026-12-16, 1 contributor, 68 stars | Engine only |
| 16 | Masendor | Historical battle game | not read | MIT | Unverified | Unknown | Last push 2026-10-17, 149 stars | Unaudited |

**Unciv (#3) in detail.** MPL-2.0 permits a closed-source product, but every modified Unciv file and every Unciv file you copy stays MPL and its source must go to recipients; your own new files, art and data can stay proprietary (from the license text; MPL FAQ not opened, unverified). The project README says using Civ V assets is "definitely illegal", using the Civilization name is "probably illegal", and that Steam decided it does not want to host Unciv, which the author attributes to Firaxis legal risk. A fork needs a new ruleset (the engine supports rulesets and mods), new names and new art, then still faces the reputational risk of being the "Civ clone that Steam refused". Whether paid Unciv clones exist on Google Play or the App Store is unverified.

**Mobile fit.** Godot (#1, #2, #5, #7), libGDX (#3, already on Android) and Ebitengine (#9, on Google Play) have a mobile path. Qt (#6) and DirectX/MSVC (#11) do not.

## 3. Route B: copyleft (GPL) games

| # | Game | Genre | Engine/lang | Code license | Asset license | Must replace | State | Verdict |
|---|---|---|---|---|---|---|---|---|
| 17 | Freeciv | Civ-like 4X | C | GPLv2+ | Media GPLv2+ (some tilesets from other sources may differ) | Name (trademark unverified), tilesets | 3.2.0 released 17 Jul 2025 | Ruleset-friendly; Civ clone family |
| 18 | Freeciv21 (Longturn) | Civ-like 4X | C++/Qt | GPL v3+ | As Freeciv | As #17 | Active (not dated in notes) | Better technical base than #17 |
| 19 | Warzone 2100 | RTS | C++ | GPL-2.0+ | GPL-2.0+ and CC (Fedora lists CC BY-SA parts) | Name, CC BY-SA derivatives | Active; Steam page is free | Cleanest professional-art story; users in a Steam forum thread complained that the page credits a third-party publisher and lacks GPL text (forum opinion, not checked) |
| 20 | The Battle for Wesnoth | Turn-based fantasy tactics | C++ | GPL v2+ | GPL v2+ or CC BY-SA 4.0 | Name (policy unverified); any derived art becomes CC BY-SA | Official free Steam release (2018) | Strongest brand and community; hardest to differentiate from |
| 21 | FreeOrion | Turn-based space 4X | C++ | GPL-2 | CC BY-SA 3.0 | Name, derived art | Active (not dated) | Real 4X; SA art |
| 22 | 0 A.D. | Historical RTS | C++ | GPL-2.0+ | CC BY-SA (3.0 cited, varies) | Name, derived art | GitHub archived 9 Sep 2024, moved to gitea.wildfiregames.com | Precedent below: a paid Steam fork in 2022 drew backlash and removal. No CLA, so relicensing needs ~500 contributors |
| 23 | Seven Kingdoms: Ancient Adversaries | 1990s RTS | C++ | GPL (v2 per Wikipedia; engine and data) | Data GPL; original music not free and not distributable; intro video excluded | Music, video, low-res 1990s sprites, name | Archived 28 Sep 2023, 267 stars | Small community; art would have to be fully redone |
| 24 | OpenTTD | Transport tycoon | C++ | GPL-2 | OpenGFX and OpenMSX GPLv2, OpenSFX CC BY-SA 3.0 | Name; Transport Tycoon trade dress | Steam listing removed March 2026 after Atari involvement (single secondary report) | Brand exposure; skip |
| 25 | Mindustry | Tower defense and factory (not strict strategy) | Java | GPL-3.0 | Not clearly licensed per a 2023 distro request (may be resolved) | n/a | 30.2k stars; Steam $9.99 | Success evidence exists only because the author holds the copyright; not a fork precedent |
| 26 | EA Command & Conquer, Generals, Zero Hour (GPL with extra terms) | RTS | C++ | GPLv3 plus s.7 terms: no EA trademarks, no implied affiliation, mark modifications, indemnify EA if you take on liability | Original art and audio not shown as licensed (unverified) | Everything but engine; name | Repo archived, preservation only | Indemnity clause is a business risk for a seller |
| 27 | Micropolis | City builder | C/C++ | GPLv3+ with extra terms: no "SimCity" or EA affiliation | Not read | Name ("MICROPOLIS" is a registered trademark of Micropolis GmbH, per repo page) | Not dated | Not strategy proper; trademark trap |
| 28 | Endless Sky | Space trading/combat (not strategy proper) | C++ | GPL-3+ | CC BY-SA 4.0, some PD and CC BY | Name, derived art | Free on Steam | No evidence of paid sales |

**Exact conditions of selling a GPL fork.**
- You may charge any price. The FSF FAQ says you may sell modified copies commercially but only under the GPL ([FSF FAQ](https://www.gnu.org/licenses/gpl-faq.html#GPLCommercially)).
- Every buyer gets GPL rights: source, modification, free redistribution. If you provide source by written offer, anyone who asks is entitled to it. The 3-year written-offer duty (GPLv3 s.6) was not read at the primary source (gnu.org returned 429; unverified).
- You cannot relicense other people's code. A closed-source version of a third-party GPL game needs consent from all copyright holders (0 A.D.: ~500 contributors, no CLA).
- Art can stay yours as a separate work: the FSF FAQ says output is generally not covered by the program's copyright and that games can have separately licensed art, and aggregation is allowed. This is a gray zone, not settled law; no FSF or court source on the Doom-style split was found. It fails if your data files embed GPL scripts or API calls (forum view), and it does not apply to CC BY-SA art you derive from: derivatives of 0 A.D., FreeOrion, Wesnoth and Endless Sky art must stay CC BY-SA. Only fully original art stays proprietary.
- Steam is possible but Valve's own documentation says copyleft "will be problematic when combining code with the Steamworks SDK", names GPL as the best-known example, and says you must not distribute via Steam if incompatible code is present, unless the author permits it or the SDK use does not trigger copyleft ([Steamworks](https://partner.steamgames.com/doc/sdk/uploading/distributing_opensource)). A process-separated shim (steamshim) exists; its legal sufficiency is the shim author's view, untested. GPL titles do sit on Steam (Blender, Warsow, Aquaria, Gish), mostly released by their authors.
- iOS is a real problem: VLC was removed from the App Store on 7 Jan 2011 after a contributor complained. FSF counsel said App Store terms conflict with the GPL; a later FSF engineer said the GPL does not require Apple to pull it. Current Apple practice is unverified. As a forker of third-party code you cannot grant Apple the extra permission. Google Play has no known problem.

**Why it is commercially weak.** Your buyers may redistribute your build for free, so the only moat is art, brand, polish, updates and store presence. The one fork precedent is bad: in Oct 2022 an unknown party listed 0 A.D. on Steam at 8 EUR, Wildfire Games told players not to buy it, Valve removed it, and the developers conceded the uploader probably had the license rights ([GamingOnLinux](https://www.gamingonlinux.com/2022/10/someone-released-the-foss-rts-0-ad-on-steam-without-speaking-to-the-developers/)). No revenue data for any forked GPL strategy game was found. Selling works for authors (Mindustry: third-party estimate 558K copies and $4.7M gross, rough), not forkers.

## 4. Route C: public domain games to rebuild

Basis used throughout. US: works published before 1931 are public domain as of 2026, 1931 works enter on 1 Jan 2027 ([Cornell chart](https://guides.library.cornell.edu/copyright/publicdomain)). EU: life of the author plus 70 years (Term Directive 2006/116/EC, not fetched, unverified). Selling worldwide means the stricter of the two applies per territory. Rules and mechanics are not protected by copyright; only their written expression, art, and names (trademark) are.

### Historical wargames

| # | Game | Why it is PD | Name to avoid | Market note |
|---|---|---|---|---|
| 29 | Little Wars (H.G. Wells, 1913) and Floor Games (1911) | 1913 publication is PD in the US; both are on Project Gutenberg (3691, 3690). EU: Wells died in 1946, so public domain since 1 Jan 2017 | None found | Light tabletop tactics with a spring cannon; crowded miniature and hex wargame market, so the hook is art and presentation, not rules. Steam counts not obtained |
| 30 | Kriegsspiel (Reisswitz, 1824) | German original is on archive.org with a Public Domain Mark. Reisswitz died in 1827 | None | Needs an umpire and fog of war: works as asymmetric or single-player digital. Niche. Use your own translation of the German original; the only English translation found (Leeson, 1983/1989) is a commercial reprint and presumably in copyright (unverified) |
| 31 | Jane's Naval War Game (1898) | No online copy found, status unverified | None | Source not found; cannot recommend without the text |

### Early board games

| # | Game | Why it is PD | Name to avoid | Market note |
|---|---|---|---|---|
| 32 | L'Attaque (Hermance Edan) | French patent 396.795, filed 26 Nov 1908, expired; Stratego is described as nearly identical apart from extra pieces | "Stratego" (licensed Stratego Online on Steam). "L'Attaque" too: Gibsons still sells a physical edition under that name | Hidden-piece bluffing is a proven genre; best strategy candidate here. Steam counts not obtained |
| 33 | The Landlord's Game (Magie) | US patent 748,626 (1904) claims are PD; Magie died in 1948, so her texts are PD in the EU since 1 Jan 2019 | "Monopoly" is a live Hasbro trademark (1979 genericness ruling overturned by Public Law 98-620, 1984); also street names, token layouts | Property-trading is not the strategy genre you asked for; viable only as a reskinned, differently named economic game |
| 34 | Reversi (1883) | An 1888 ruling reportedly held "Reversi" cannot be a trademark (sources conflict on dates and inventor) | "Othello" (registered: Hasegawa/Tsukuda; MegaHouse outside Japan unconfirmed) | Likely oversaturated (unverified) |
| 35 | Hex (Piet Hein, 1942) | Rules free; Hein died in 1996, so his texts and art stay protected in the EU until the end of 2066 | "Con-tac-tix"; "Hex" name unchecked at USPTO/EUIPO | Do not copy Hein or Parker text or art |
| 36 | Halma (1883) | Unverified; no sources fetched | Unchecked | Unverified |
| 37 | Agon (1842) | Unverified | Unchecked | Unverified |
| 38 | Game of the Goose | Unverified | Unchecked | Race game, not strategy |
| 39 | Checkered Game of Life (1860) | Unverified | Do not confuse with Milton Bradley's later Game of Life | Not strategy |

### Traditional games

| # | Game | Why it is PD | Name to avoid | Market note |
|---|---|---|---|---|
| 40 | Tafl family (Hnefatafl) | Ancient, no owner | None found | Served: Hnefatafl (app 5366910), Kings Escape (Early Access, 7 rule sets, app 3348940), Tafl Champions (free, app 1577150), Tafl Throne Breakers (playtest). A rebuild competes on art and polish only |
| 41 | Go, Shogi, Xiangqi, chess variants | Ancient, generic names | None | Likely oversaturated (unverified, no Steam counts) |
| 42 | Mancala/Oware | Generic | "Kalah" (trademark history, unverified) | Unchecked |
| 43 | Royal Game of Ur | Ancient | None found | Some titles exist; thinner than Go (unverified) |
| 44 | Fanorona | Traditional | None | Likely thin (unverified) |
| 45 | Konane | Traditional | None | Likely thin (unverified) |
| 46 | Mahjong | Generic | None | Oversaturated (unverified) |

Pente is trademarked (unverified); keep it out.

### Old video games are almost never public domain

Abandonware is not a legal status: nothing in US or EU term rules depends on availability. In the US, a video game can be PD only through lost formalities: published 1931 to 1977 without a copyright notice, published 1931 to 1963 and never renewed, or published 1978 to 1 Mar 1989 without notice and not registered within 5 years. No game was documented as qualifying, and the EU has no formalities, so such a game would still be protected there (life + 70).

PD status is not what a code-free rebuild needs. Mechanics and rules are free even when the old game is still under copyright (section 6); what you may not take is its code, art, text, music, level layouts, look and feel, and name. So any old strategy game can serve as a mechanical starting point if the result has its own name, art, UI and content. The PD route matters when you want to reuse the original's text or art, or its historical framing as a selling point.

| # | Old computer game | Real license | Verdict |
|---|---|---|---|
| 47 | Colossal Cave Adventure 2.5 | BSD 2-clause (ESR, 2017, with Don Woods' permission); original 1976-77 code license unknown | Sellable with attribution, but a text adventure, not strategy |
| 48 | Rogue | (c) 1980-1983, 1985, 1999 Toy, Arnold, Wichman with BSD-style conditions; provenance of early copies questioned | Roguelike, not strategy; check provenance |
| 49 | Empire (Walter Bright) | Copyright Bright, personal non-commercial use only; contact him for a license | Not sellable as is. Idea is free to reimplement; do not reuse his code or text, and avoid the name |
| 50 | BASIC Computer Games (Ahl) | Book (c) 1978 David Ahl; the GitHub repo's Unlicense label is worth only what its owner can grant, and no dedication by Ahl was found | Write your own code from the ideas (Hamurabi/Sumer-style); never copy listings or text |

## 4b. Ten more public domain candidates (second search)

Ranked by: rules available at a primary source, no rival on Steam, effort to build, strength of the hook. Steam columns are from a title search on 18 Dec 2026 (EUR store).

| # | Game | How it plays | Why it is PD | Rules source | On Steam | Verdict |
|---|---|---|---|---|---|---|
| 64 | War-Chess, or the Game of Battle (Charles Richardson, New York, 1866) | 2 players, 139 squares, a river crossed only at fords and a bridge. Each side: 4 light infantry, 5 line infantry, 2 cavalry, 2 artillery. The attacker also has a Wagon, the defender a Citadel; capturing either wins. Artillery cannot take infantry or cavalry but bars them from its range unless they stand next to their own artillery. Perfect information | Published 1866. US: PD. EU: death year not found, but an adult author of 1866 would have had to live past 1955 for copyright to subsist | Full English text, read in full: [Project Gutenberg 64061](https://www.gutenberg.org/ebooks/64061) | 7 titles with "war chess" in the name (most free or unreleased), none of them this game | Best of the ten. Asymmetric siege, cheap art, easy AI. Untested as a design: ford and bridge rules are vague and need playtesting. The name is unusable (crowded) |
| 65 | Rithmomachia (the Philosophers' Game, c. 1030) | 2 players, 8x16 board. Pieces carry numbers; one side has even-based, the other odd-based values. Captures are arithmetic (equal number, sum, difference, product, surround). Win by captures or by lining up 3 to 4 pieces in a numeric progression in enemy territory | Traditional, medieval. PD everywhere. Moyer's 2001 edition and Richards' 1946 variant are copyrighted | Fulke/Lever, 1563, Early Modern English: [Bodleian transcription](https://ota.bodleian.ox.ac.uk/repository/xmlui/handle/20.500.12024/A05389?show=full), [working copy](https://jducoeur.com/game-hist/fulke.html) | Nothing: 0 hits | Most unusual hook ("medieval maths battle") and no rival. Rules vary by source and are heavy: needs a simplified ruleset. Risk: reads as educational |
| 66 | Chivalry (1887) and Camelot (1930), George S. Parker | 2 players, about 160 squares with a castle at each end. 4 knights and 10 men a side. Step, leap over your own piece, or jump to capture (compulsory, chained); knights combine leap and jump. Win by putting two pieces in the enemy castle | US: published 1887 and 1930, PD. EU: Parker died 1952, PD since 1 Jan 2023. Avoid the 1931 rule changes | Parker's own US patent 1,780,038 (filed 28 Jan 1930) describes board, moves and object: [Google Patents](https://patents.google.com/patent/US1780038A/en) | No board game found; "Camelot" returns only unrelated RPGs and puzzle games | Proven design (sold for decades), easy fantasy theme, moderate AI. Weak hook: plays like a checkers relative. Names "Camelot" and "Inside Moves" are off limits |
| 67 | Strategos, the Battle Game (Charles A. L. Totten, US Army, 1880) | 2 players, board of 1,920 squares, infantry, cavalry, artillery and engineers, a screen between the players during setup. Win by taking the enemy baggage or most of its colours | Totten died 1908. PD in US and EU | English scans: [vol. I](https://archive.org/details/1880-strategos-american-wargame), [vol. II](https://archive.org/details/903883887-charles-totten-strategos). Only parts read | A different game named "Strategos" (MicroProse, EUR 22.05) holds the name | Real army-training pedigree, but a heavy ruleset with tables. A large design and build job. Name unusable |
| 68 | Gunjin Shogi (Japanese military chess) | 2 players, pieces hidden, ranks from general to lieutenant plus engineer, spy, tank, cavalry, mine, flag. Higher rank wins. Win by taking the flag or occupying the headquarters | Inventor unknown, sold since at least 1895. No owner found | Folk rules that differ by publisher; summary: [Wikipedia](https://en.wikipedia.org/wiki/Gunjin_Shogi) | No title found | Same game family and same market problem as L'Attaque (#32). Useful as a second rules source for that idea, not as a separate product |
| 69 | Salta (Konrad Buettgenbach, 1899) | 2 players, 10x10, 15 numbered pieces each. Nothing is captured: forced single jumps, and you race to occupy the enemy start squares in order | Buettgenbach died 1939. EU PD since 1 Jan 2010; US PD | Original 1899 rules not found; summary: [Wikipedia](https://en.wikipedia.org/wiki/Salta_(game)) | No board game found | Legally clean, but thin: too little game for a paid product without added modes |
| 70 | Dablot Prejjesne (Sami) | 2 players, ranked pieces: king and prince with soldiers against landowner and son with peasants. Jump capture of equal or lower rank | Traditional, recorded by Keyland in 1921. Modern descriptions (2010, 2018) are copyrighted | Keyland's Swedish text not reached; sources disagree on board size and compulsory capture | Nothing: 0 hits | Asymmetric story and a Nordic folk-art look, but the rules are not settled and it is living Sami heritage: source it with care |
| 71 | Hellwig's war game (1780, revised 1803) | The first wargame: 49x33 squares with mountain, swamp and water, no dice, win by taking the fortress. About 250 rules | Hellwig died 1831. PD everywhere. The Nohr/Boehme reconstruction is copyrighted | German print scans (Jena, Munich); unit moves and combat not read | One rival in the niche: "Kriegsspiel ~ 7 Years' War" (in development) | "The 1780 original wargame" is a strong story, but in practice you design a new game from it |
| 72 | Lasca (Emanuel Lasker, 1911) and Bashni (Russia, 19th century) | Checkers on 7x7 where a jumped piece goes under the jumper and forms a column; the top piece owns the column | Lasker died 1941: EU PD since 2012, US PD. Bashni is traditional | Lasker's original rules page was unreachable | Taken: "LASKA: Column checkers" (Polish Hacker, EUR 9.69, 3 Nov 2026) with story and roguelike modes | Out. The best mobile mechanic of the ten was released six weeks ago, with the hook already attached |
| 73 | Luzhanqi (Chinese army chess) | Hidden ranks on a board of roads and railways, bombs, mines, flag | Folk game, but no origin date found: PD basis unverified | Summary only: [Wikipedia](https://en.wikipedia.org/wiki/Luzhanqi) | Taken: "Luzhanqi" (Crystal Gnome, EUR 0.74 on sale, Jan 2026); "Sea Land Air: Four Nations War" (EUR 4.84, Dec 2026) | Out |

Rejected in this search: Livermore's American Kriegsspiel (1882, needs an umpire), Kriegspiel chess (1899, opponent AI is research-grade and fog-of-war chess is already on Steam), Dou Shou Qi (origin and ownership unclear), Dover Patrol and Aviation (authorship unclear, L'Attaque variants), Venturini, Opiz and Weickmann (no rules found). Not checked for lack of time: Bagh-Chal, Sittuyin, Tamerlane, Courier, Grant Acedrex, Chu Shogi, Surakarta, Conspirateurs, Asalto, Stevenson's toy-soldier game, Sham Battle (1929).

## 4c. Hook ideas for a L'Attaque-based game (#32)

Evidence, Steam review counts on 18 Dec 2026: faithful ports earn little (Stratego Online, Tafl PTK and Hnefatafl Online are all below the lowest count Steam's data reported in this check, 157). Old rules with a run-based twist range from Balatro 164,369 and Peglin 16,872 through Luck be a Landlord 10,293, Shotgun King 6,036 and Gambonanza 2,214 down to The Ouroboros King 486 and Pawnbarian 454. Hidden-rank rivals released or announced in December 2026: Sea Land Air: Four Nations War, Slagmarken: Hidden Ranks (free), Hidden Tactics, War of Flip.

| # | Hook | Gain | Cost | Rough time |
|---|---|---|---|---|
| 58 | Run-based campaign: short battles on small boards, rule-breaking pieces drafted between them | The one pattern with proven sales; single-player | Balancing; most chess versions stay under 500 reviews | 5 to 8 months |
| 59 | Deduction puzzles: fixed hidden formation, few scouts, capture the flag in N moves; daily puzzle | No AI opponent, no servers, phone-sized, cheapest | Low price point; needs a solver for unique answers | 2 to 3 months |
| 60 | Army building with factions | Depth, expansions | Needs live opponents or strong AI; a free rival exists | 9 to 12 months |
| 61 | Faithful game, play-by-mail with friends | Lowest design risk | Head-on against official Stratego; servers, accounts, cheat protection | 6 to 9 months plus running costs |
| 62 | Heritage campaign: the 1908 original, Belle Epoque art, scenario boards | Art-led, real press story | Theme alone rarely sells; much art | Adds 2 to 3 months |
| 63 | Setup-only battler against other players' saved setups | Solves AI and player-base problems | A new design, small server | 4 to 6 months |

Pick: #58 with #62 as its art direction, built in the order of #59 (the small-board battle against a fixed formation is the shared building block).

## 4d. Hook analysis for War-Chess, Rithmomachia and Camelot (#64 to #66)

Every mode below is animated in the mock-up (mockups/old-games-animatic/index.html). Steam review counts, 18 Dec 2026:

- Chess-like run games: Shotgun King 6,036; Gambonanza 2,214; The Ouroboros King 486; Pawnbarian 454; Passant 380; Chess Survivors 157.
- Small-board tactics with nothing hidden: Into the Breach 19,265.
- Number-combo run games: Balatro 164,369; Peglin 16,872; Dicey Dungeons 10,517; Luck be a Landlord 10,293.
- No count reported (so below the lowest count Steam's data did report, 157): every chess puzzle title, every checkers title and every maths or arithmetic title a title search found.

**War-Chess (#64).** What only this game has: an attacker who must also guard a supply Wagon, a river with three crossings, and guns that deny squares instead of capturing.

| # | Mode | Gain | Cost | Closest on Steam | Rough time |
|---|---|---|---|---|---|
| 74 | Original 1866 rules | Finished ruleset; easy computer opponent because nothing is hidden | Never tested as a modern game; plain board games earn little | Dark Chess 157 | 2 to 3 months |
| 75 | Siege puzzles, one a day | Cheapest; a solver can check every puzzle; fits a phone | Low price point; needs many good positions | Chess puzzle titles: none reported | 2 to 3 months |
| 76 | Campaign march: losses carry over, spoils bend the rules | Built on the game's own asymmetry; single-player | Most content and balancing | Into the Breach 19,265; Shotgun King 6,036; Passant 380 | 5 to 8 months |
| 77 | Last stand: defend the Citadel against waves | Short sessions, clear score; guns read as tower defence | Needs a fair wave director; thin by itself | Shotgun King 6,036; Chess Survivors 157 | 3 to 5 months |

Pick: #76, built in the order #75 then #76, with #77 as a mode inside it. Strongest argument against: the middle outcome for chess-like run games is a few hundred reviews, and the 1866 rules have never been playtested.

**Rithmomachia (#65).** What only this game has: numbers on the pieces, captures by arithmetic, and winning by lines of numbers in progression.

| # | Mode | Gain | Cost | Closest on Steam | Rough time |
|---|---|---|---|---|---|
| 78 | Original rules, simplified | No rival at all; 600 years of play behind it | Heavy rules that differ by source; reads as homework | Maths titles: none reported | 3 to 4 months |
| 79 | Harmony run: lines of numbers score like poker hands | Arithmetic hides inside combos; highest ceiling of all twelve modes | In practice a new design; heavy balancing | Balatro 164,369; Peglin 16,872; Luck be a Landlord 10,293 | 5 to 8 months |
| 80 | Capture puzzles, one a day | Cheapest; natural for phones and classrooms | Maths games do not sell on Steam; needs a mobile or school channel | Maths titles: none reported | 2 to 3 months |
| 81 | Monastery campaign that teaches the rules | A setting no rival has; solves the teaching problem | Needs the full ruleset and a good computer opponent; niche | None found | 6 to 9 months |

Pick: #79. Strongest argument against: Balatro works because everyone already knows poker hands. Nobody knows what a harmonic line is, so the game must teach its own scoring from zero.

**Camelot (#66).** What only this game has: the knight's charge, a canter over friends followed by a chain of captures in one move.

| # | Mode | Gain | Cost | Closest on Steam | Rough time |
|---|---|---|---|---|---|
| 82 | Original 1930 rules | Proven design, easy to learn | Plays like a checkers relative, and checkers does not sell | Checkers titles: none reported | 2 to 3 months |
| 83 | Charge puzzles, one a day | Long chains are fun to watch and share; cheap | Low price point | Chess and checkers puzzle titles: none reported | 2 to 3 months |
| 84 | Castle rush: a band that drafts powers across small boards | The proven run pattern | Enters a crowded field late | Shotgun King 6,036; Gambonanza 2,214; Pawnbarian 454 | 5 to 8 months |
| 85 | Four knights against a horde | Shows off the charge every turn; shorter to build | One idea carries the whole game | Shotgun King 6,036; Chess Survivors 157 | 3 to 5 months |

Pick: #85. Strongest argument against: Shotgun King already owns this asymmetry with a sharper joke.

**Across the three games:** #76 (War-Chess campaign) first, #79 (Rithmomachia harmony run) second with the highest ceiling and the highest design risk, #85 (Camelot horde) third. None of the twelve modes has been playtested: the mock-up shows how each would look and flow, not whether it is fun.

## 5. Traps

- #51 Ur-Quan Masters: code GPL-2+, content CC BY-NC-SA 2.5, authors keep content and character copyright; not sellable.
- #52 OpenRA: GPL-3 engine, but needs original C&C/Red Alert/Dune 2000 data under the C&C Franchise Modding Guidelines, not the GPL.
- #53 Zero-K / Beyond All Reason / Recoil: licensing sources conflict; Zero-K sound is CC BY-NC-ND. BAR and Recoil licenses not found.
- #54 Ares/Antares: LGPLv3 engine, NC assets.
- #55 CorsixTH (Theme Hospital): uses graphics and sound from the original game; needs EA/Bullfrog data.
- #56 Ludii: software is CC BY-NC-ND 4.0 (no commercial use, no derivatives); game descriptions have no explicit license, only a 2020 forum remark that they are made public domain where possible. Use for research, not as code or text.
- #57 Jagged Alliance 2 source: non-commercial license claimed in the brief; not verified.
- Already ranked above and not sellable as they stand: Star Ruler 2 art (#4), YouTD2 (#10), Seven Kingdoms music (#23), Micropolis and EA C&C name terms (#26, #27), Unciv under the Civ V ruleset (#3), 0 A.D. (#22), Roboden and Standard of Iron where the author sells or is launching the same game (#9, #6).

## 6. Legal lines that apply to every route

- Mechanics and rules are not protected by copyright; expression is. CJEU C-406/10 SAS Institute v World Programming: functionality of a program is not protected, while copying code or manual text still infringes ([Out-Law](https://www.pinsentmasons.com/out-law/news/computer-program-functionality-not-copyrightable-but-programming-languages-and-file-formats-may-be-protected-by-the-copyright-directive-ecj-rules)). Studying behaviour without copying code or manual is allowed ([SCL](https://scl.org/?p=2550)).
- Same rules with different art, names, UI, text and audio is the safe side: DaVinci Editrice v. ZiKo Games (N.D. Cal., 2016, district court, appeal status unconfirmed) held the Bang! clone non-infringing because roles, characters and interactions are not expressive ([summary](https://legalmoveslawfirm.com/cloned-tabletop-game-copyright-law/)).
- Copying look and feel is the loss side: Tetris Holding v. Xio Interactive (D.N.J. 2012) found differences "slight and insignificant", visual expression akin to literal copying, plus trade dress infringement, and Xio had been refused a license first ([Loeb & Loeb](https://www.loeb.com/en/insights/publications/2012/06/tetris-holding-llc-v-xio-interactive-inc)).
- Spry Fox v. Lolapps/6waves (W.D. Wash. 2012): motion to dismiss denied on plausible substantial similarity between Triple Town and Yeti Town; settled with the copyright transferred to Spry Fox. Only secondary sources found ([Game Developer](https://gamedeveloper.com/business/there-is-substantial-similarity-between-i-triple-town-i-and-i-yeti-town-i---u-s-court)). The US look-and-feel claim is the exposure; the EU has no equivalent doctrine for games, but national slavish-imitation law was not researched.
- Trademarks are the easiest loss: never reuse the original name, logo or confusingly similar branding. Store keyword and metadata rules for naming other games ("Civ-like", "Stratego-style") were not retrieved, so descriptive use is untested.
- Patents can block mechanics but are national and rare. Warner Bros' Nemesis system patent runs to 11 Aug 2036 ([GamesRadar](https://www.gamesradar.com/games/not-content-with-killing-the-lord-of-the-rings-and-wonder-woman-studio-warner-bros-may-lock-its-brilliant-nemesis-system-away-in-patent-jail-for-another-11-years)). Pre-2005 strategy mechanics are outside patent term (inference from the 20-year term). The Nintendo v. Pocketpair (Palworld) outcome after the expected 9 Nov 2026 opinion was not found.
- Code and art licenses are separate; read the asset terms, not the repo badge. CC BY-NC cannot be used in a sold game ([CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/legalcode.en)). CC BY-SA on art forces derivatives to stay CC BY-SA.
- Steam removes near-identical and low-effort products without court action: 173 games (mostly Silicon Echo) for "nearly-identical products" and 90 asset flips and bootlegs ([PC Gamer](https://www.pcgamer.com/173-probable-trading-card-farming-games-have-been-removed-from-steam); [PC Gamer](https://www.pcgamer.com/steam-sends-90-low-effort-asset-flips-and-bootleg-games-off-to-the-great-trashcan-fire-in-the-sky)). An unmodified repack of an open-source game looks like an asset flip even if licensing is clean. The reverse also happens: in 2011 a third party sold the open-sourced Lugaru on the Mac App Store below the author's price ([PocketGamer.biz](https://www.pocketgamer.biz/news/27294/mac-app-store-sees-double-as-lugaru-hd-gets-undercut-by-clone)). Open code means anyone can do the same to your fork; only your own art, name and content are protected.
- Fork relicensing needs every copyright holder; permissive code avoids the iOS and Steam SDK problems of GPL.

## 7. Not verified

- Steam: games that copy a candidate's mechanics under another name (Stratego-likes, Kriegsspiel-likes) are not covered by the title search in section 1b.
- Section 4b: Richardson's death year; original rule booklets for Chivalry (1887), Salta (1899) and Lasca (1911); Totten's full ruleset (only parts read); Hellwig's unit rules; Gunjin Shogi's early rule set; trademark status of "Camelot" for board games; whether War-Chess plays well (no playtest).
- Section 4d and the mock-up: Rithmomachia's piece values are confirmed (Italian and Spanish Wikipedia tables), but the left-to-right order of the starting layout is from memory; which War-Chess square edges the river blocks was read off the 1866 plates by eye; War-Chess board model checked against the book's count (143 lattice squares minus 4 river squares = 139).
- Section 4c: time estimates are rough; Steam's data gives no review count for small games, so "below 157" is an upper bound, not a figure.
- Standard of Iron: per-file asset provenance (THIRD_PARTY_LICENSES.md, art); whether the author's Steam launch has a date.
- godot-open-rts: Kenney 3D Space Kit CC0 status was taken from the project README, not re-checked on kenney.nl.
- Unciv: MPL-2.0 duties beyond the license text; whether paid clones exist on app stores; files with no stated license.
- C-evo New Horizons: art license (the only evidence is a fan wiki saying "freeware"); Lazarus port status.
- Roboden, OpenRTS, Zone of Control, Foray, Archon-Engine, Masendor, Allegiance: asset licenses not audited; Allegiance's 2017 MIT relicensing seen only in secondary reporting.
- Not searched: itch.io open-source filter, Godot Asset Library, libregamewiki, osgameclones, opensourcegames lists; FreeCol, Widelands, MegaGlest, Globulation 2, Bos Wars, Unknown Horizons, Lincity-NG, TripleA, Crimson Fields, Advanced Strategic Command, LGeneral, Lordsawar, VCMI, fheroes2, OpenXcom and others. Lesser-known permissive strategy projects may be missing.
- Trademark registers (EUIPO/USPTO) were searched for no name, including L'Attaque, Hex, Kalah, Freeciv, Wesnoth and 0 A.D.
- Term Directive text; Halma, Agon, Goose and Life status; Jane's Naval War Game text; Steam saturation counts for every traditional game.
- GPLv3 s.6 and s.7 text, Doom-style art separation (no FSF or court source), current Apple GPL practice, national slavish-imitation law, Steam and Apple metadata rules, 2026 Steam Distribution Agreement text.
- No revenue data for any forked strategy game; whether anyone sold a fork of ToF, Unciv, Star Ruler 2 or godot-open-rts was not searched thoroughly.

## 8. Sources

**Steam check (section 1b)**
- Steam store search and appdetails API, 18 Dec 2026, e.g. https://store.steampowered.com/app/3071660 (Tanks of Freedom II), https://store.steampowered.com/app/282590 (Star Ruler 2), https://store.steampowered.com/app/5129960 (Standard of Iron), https://store.steampowered.com/app/2660420 (Stratego Online), https://store.steampowered.com/app/4203630 (Kriegsspiel ~ 7 Years' War), https://store.steampowered.com/app/450140 (Seven Kingdoms: AA)
- L'Attaque 1925 rules and board: V&A Museum, https://collections.vam.ac.uk/item/O26366

**Route A**
- https://github.com/P1X-in/tanks-of-freedom-ii/blob/master/LICENSE.md
- https://github.com/P1X-in/tanks-of-freedom-ii
- https://github.com/w84death/Tanks-of-Freedom
- https://github.com/lampe-games/godot-open-rts/blob/main/LICENSE
- https://github.com/lampe-games/godot-open-rts/blob/main/LOGO_LICENSES.md
- https://github.com/yairm210/Unciv
- https://github.com/yairm210/Unciv/blob/master/LICENSE
- https://github.com/yairm210/Unciv/blob/master/docs/Credits.md
- https://www.mozilla.org/MPL/2.0/FAQ/
- https://github.com/BlindMindStudios/StarRuler2-Source/blob/master/COPYING
- https://github.com/djeada/Standard-of-Iron
- https://github.com/quiver-dev/tower-defense-godot4/blob/main/LICENSE_ASSETS.txt
- https://en.wikipedia.org/wiki/C-evo
- https://sourceforge.net/projects/c-evo-new-horizons/
- https://github.com/quasilyte/roboden-game
- https://github.com/Praytic/youtd2
- https://github.com/FreeAllegiance/Allegiance/blob/master/LICENSE
- https://store.steampowered.com/app/700480/Allegiance/
- https://github.com/methusalah/OpenRTS
- https://github.com/CorsixTH/CorsixTH

**Route B**
- https://www.gnu.org/licenses/gpl-faq.html#GPLCommercially
- https://partner.steamgames.com/doc/sdk/uploading/distributing_opensource
- https://www.gamingonlinux.com/2022/10/someone-released-the-foss-rts-0-ad-on-steam-without-speaking-to-the-developers/
- https://phoronix.com/news/MTQ4NTY
- https://github.com/etfdevs/steamshim
- https://9to5mac.com/2011/01/07/vlc-for-ios-removed-from-the-app-store/
- https://www.engadget.com/2011-01-09-the-gpl-the-app-store-and-you.html
- https://michelf.ca/blog/2011/gpl-ios-app-store
- https://www.ea.com/games/command-and-conquer/news/steam-workshop-support
- https://raw.githubusercontent.com/electronicarts/CnC_Generals_Zero_Hour/main/LICENSE.md
- https://github.com/the3dfxdude/7kaa
- https://wiki.wesnoth.org/Wesnoth:Copyrights
- https://libregamewiki.org/Freeciv
- https://github.com/longturn/freeciv21
- https://metadata.ftp-master.debian.org/changelogs/main/f/freeorion/stable-kfreebsd_copyright
- https://github.com/0ad/0ad
- https://raw.githubusercontent.com/Warzone2100/warzone2100/master/COPYING.README
- https://libregamewiki.org/OTTD
- https://www.pcgamer.com/au/games/sim/openttd-asks-people-to-please-stop-being-mad-at-atari-for-forcing-the-game-off-steam-openttd-as-a-project-retains-its-full-independence-and-you-can-still-get-it-for-free/
- https://github.com/Anuken/Mindustry
- https://raijin.gg/app/1127400/Mindustry
- https://github.com/SimHacker/micropolis
- https://store.steampowered.com/app/404410/Endless_Sky
- https://steamdb.info/app/599390

**Route C**
- https://gutenberg.org/ebooks/3691
- https://www.gutenberg.org/ebooks/3690
- https://archive.org/details/reisswitz-1824
- https://www.analog.games/gameItem/show/419cd83f965e201d01965fe688b30b1b/the-von-reisswitz-kriegsspiel-the-prussian-army-wargame?lang=en
- https://en.wikipedia.org/wiki/L'Attaque
- https://www.wikipedia.org/wiki/The_Landlord%27s_Game
- https://blogs.luc.edu/ipbytes/?p=4924
- https://rarepike.com/reversi/history/
- https://ised-isde.canada.ca/cipo/trademark-search/1328855?lang=eng
- https://en.wikipedia.org/wiki/Hex_(board_game)
- https://store.steampowered.com/app/5366910/
- https://store.steampowered.com/app/3348940/Kings_Escape/
- https://store.steampowered.com/app/1577150
- https://guides.library.cornell.edu/copyright/publicdomain
- https://eur-lex.europa.eu/eli/dir/2006/116/oj
- https://opensource.com/article/17/6/revisit-colossal-cave-adventure-open-adventure
- https://www.wikipedia.org/wiki/Rogue_(game)
- https://www.classicempire.com/
- https://github.com/coding-horror/basic-computer-games
- https://www.atariarchives.org/basicgames/
- https://ludii.games/download.php
- https://ludii.games/forums/printthread.php?tid=150

**Second public domain search (section 4b) and hooks (4c)**
- https://www.gutenberg.org/ebooks/64061 (War-Chess, 1866)
- https://ota.bodleian.ox.ac.uk/repository/xmlui/handle/20.500.12024/A05389?show=full and https://jducoeur.com/game-hist/fulke.html (Rithmomachia, 1563)
- https://en.wikipedia.org/wiki/Rithmomachia
- https://patents.google.com/patent/US1780038A/en (Camelot patent, 1930)
- https://en.wikipedia.org/wiki/Camelot_(board_game)
- https://archive.org/details/1880-strategos-american-wargame and https://archive.org/details/903883887-charles-totten-strategos
- https://en.wikipedia.org/wiki/C._A._L._Totten
- https://en.wikipedia.org/wiki/Gunjin_Shogi
- https://en.wikipedia.org/wiki/Salta_(game)
- https://en.wikipedia.org/wiki/Dablot_Prejjesne
- https://en.wikipedia.org/wiki/Johann_Christian_Ludwig_Hellwig
- https://en.wikipedia.org/wiki/Lasca and https://en.wikipedia.org/wiki/Bashni
- https://en.wikipedia.org/wiki/Luzhanqi
- https://archive.org/details/americankriegssp00live (Livermore)
- Steam: https://store.steampowered.com/app/5430760 (LASKA: Column checkers), https://store.steampowered.com/app/3485740 (Luzhanqi), https://store.steampowered.com/app/4886320 (Sea Land Air), https://store.steampowered.com/app/5799360 (Slagmarken), https://store.steampowered.com/app/1151130 (Dark Chess), https://store.steampowered.com/app/2379780 (Balatro), https://store.steampowered.com/app/1972440 (Shotgun King), https://store.steampowered.com/app/3509230 (Gambonanza)

**Updated list (section 1c)**
- Widelands: https://github.com/widelands/widelands (README, licence line), https://raw.githubusercontent.com/widelands/widelands/master/data/tribes/initialization/barbarians/units.lua, https://www.widelands.org/documentation/lua_index/
- Unciv: https://github.com/yairm210/Unciv (README, "Steam release?"), https://raw.githubusercontent.com/yairm210/Unciv/master/docs/Modders/Mods.md, https://raw.githubusercontent.com/yairm210/Unciv/master/docs/Credits.md
- FreeOrion: https://github.com/freeorion/freeorion/blob/master/default/COPYING, https://raw.githubusercontent.com/freeorion/freeorion/master/default/scripting/README.md
- 0 A.D.: https://play0ad.com/?p=5185 (Release 28), https://docs.wildfiregames.com/entity-docs/r28/, https://www.gamingonlinux.com/2022/10/someone-released-the-foss-rts-0-ad-on-steam-without-speaking-to-the-developers/ (quotes the team: "charging 8 EUR")
- Globulation 2: https://github.com/Globulation2/glob2 (README, AGENTS.md, docs/development/licensing.md, docs/assets/source-attribution.md), https://app.glob2.online/play/
- Endgame: Singularity: https://github.com/singularity/singularity
- Freeciv: https://www.freeciv.org/, https://raw.githubusercontent.com/freeciv/freeciv/main/doc/README.rulesets, https://forum.freeciv.org/f/viewtopic.php?p=105540; Freeciv21: https://github.com/longturn/freeciv21, https://longturn.readthedocs.io/en/latest/
- Colobot: https://github.com/colobot/colobot; Unknown Horizons: https://github.com/unknown-horizons/unknown-horizons and https://github.com/unknown-horizons/godot-port; Lincity-NG: https://github.com/lincity-ng/lincity-ng; FreeCol: https://github.com/FreeCol/freecol, https://www.freecol.org/docs/node60.html; C-evo: https://app.zdechov.net/c-evo
- Beyond All Reason: https://www.beyondallreason.info/news/beyond-all-reason-and-hooded-horse, https://github.com/beyond-all-reason/Beyond-All-Reason/blob/master/LICENSE.md
- Ancient Beast: https://github.com/FreezingMoon/AncientBeast; Masendor: https://github.com/remance/Masendor; Archon-Engine: https://github.com/ForgottenHistory/Archon-Engine; TripleA: https://github.com/triplea-game/triplea
- Steam, on-Steam removals: https://store.steampowered.com/app/578870 (MegaGlest), https://store.steampowered.com/app/2223810 (Hedgewars), https://store.steampowered.com/app/1779200 (Thrive), https://store.steampowered.com/app/334920 (Zero-K), https://store.steampowered.com/app/434520 (Simutrans), https://store.steampowered.com/app/3945720 (Tribal Trouble: Resurrected)

**Traps**
- https://metadata.ftp-master.debian.org/changelogs/non-free/u/uqm-content/stable_copyright
- https://wiki.openra.net/FAQ
- https://en.wikipedia.org/wiki/List_of_commercial_video_games_with_later_released_source_code
- https://www.wikipedia.org/wiki/Zero-K

**Legal lines**
- https://www.pinsentmasons.com/out-law/news/computer-program-functionality-not-copyrightable-but-programming-languages-and-file-formats-may-be-protected-by-the-copyright-directive-ecj-rules
- https://scl.org/?p=2550
- https://legalmoveslawfirm.com/cloned-tabletop-game-copyright-law/
- https://www.loeb.com/en/insights/publications/2012/06/tetris-holding-llc-v-xio-interactive-inc
- https://docs.justia.com/cases/federal/district-courts/new-jersey/njdce/3:2009cv06115/235418/61
- https://en.wikipedia.org/wiki/Spry_Fox,_LLC_v._Lolapps,_Inc.
- https://gamedeveloper.com/business/there-is-substantial-similarity-between-i-triple-town-i-and-i-yeti-town-i---u-s-court
- https://www.copyright.gov/circs/circ33.pdf
- https://creativecommons.org/licenses/by-nc/4.0/legalcode.en
- https://www.gamesradar.com/games/not-content-with-killing-the-lord-of-the-rings-and-wonder-woman-studio-warner-bros-may-lock-its-brilliant-nemesis-system-away-in-patent-jail-for-another-11-years
- https://automaton-media.com/en/news/nintendo-and-the-pokemon-company-have-reportedly-narrowed-palworld-lawsuit-to-older-versions-of-the-game-only-likely-thanks-to-preventive-updates-by-pocketpair/
- https://www.pcgamer.com/173-probable-trading-card-farming-games-have-been-removed-from-steam
- https://www.pcgamer.com/steam-sends-90-low-effort-asset-flips-and-bootleg-games-off-to-the-great-trashcan-fire-in-the-sky
- https://www.pocketgamer.biz/news/27294/mac-app-store-sees-double-as-lugaru-hd-gets-undercut-by-clone
