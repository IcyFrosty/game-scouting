# Permissive-licensed open source strategy games (code + asset license check, as of 18 Dec 2026)

Method: license files and READMEs read directly from the repos via the GitHub API (LICENSE/COPYING/README), dates from the GitHub API (pushed_at, releases). Anything not read at a primary source is marked UNVERIFIED. Not legal advice.

## Which candidates have a permissive CODE license AND a sellable ASSET license?

### Takeaway
Best fits to fork and sell: Tanks of Freedom II (MIT code + MIT art, but audio is CC BY-SA 4.0, replace it), Standard of Iron (MIT code, RTS, Qt/C++, asset terms need a file-by-file audit), godot-open-rts (MIT code, Kenney assets, tiny scope), and the Outpost Assault TD template (MIT code, CC BY art, small). Star Ruler 2 and YouTD2 are code-MIT but with CC BY-NC art (replace all art). Unciv is the most complete, but MPL-2.0, mixed CC BY-SA art, Civ V ruleset and Steam already refused it. Allegiance is MIT but a 2000-era DirectX/MSVC MMO-style game that is already free on Steam. CorsixTH is disqualified (needs original game data).

### Cited Findings

#### Star Ruler 2 (4X space, C++/AngelScript, Blind Mind Studios)
- Code MIT, art CC-BY-NC 2.0, exact wording: "All Star Ruler 2 source code is licensed under the MIT open source license... All contained art assets, images and 3d models are licensed under the Creative Commons CC-BY-NC 2.0 license"; copyright 2018 Blind Mind Studios; third-party code has own LICENSE- files in source folders - [COPYING](https://github.com/BlindMindStudios/StarRuler2-Source/blob/master/COPYING)
- Music is NOT in the repo; README says commercial data/music/ can be copied in (so you would have no music, and the commercial music is not licensed to you) - [README](https://github.com/BlindMindStudios/StarRuler2-Source)
- GitHub shows no license detected (NOASSERTION) because the license is split; last push 2023-11-18; 10 contributors; ~1.5k stars; 38 commits in this repo (it is a source dump, not the full history) - GitHub API: https://api.github.com/repos/BlindMindStudios/StarRuler2-Source
- README says nothing about trademark or name use (checked); the name "Star Ruler 2" is still a commercial Steam product of the same studio, so using the name is a practical risk. Name/trademark status UNVERIFIED (no trademark register search done) - [README](https://github.com/BlindMindStudios/StarRuler2-Source)
- Trap: NC art. Every model/image/texture in the repo cannot be sold. Needs a full art replacement (the asker's strength) but the game is 3D with a large asset set.

#### Allegiance (Microsoft, RTS + FPS space combat, C++/DirectX, FreeAllegiance community)
- LICENSE is MIT, "Copyright Microsoft Corporation" - [FreeAllegiance/Allegiance LICENSE](https://github.com/FreeAllegiance/Allegiance/blob/master/LICENSE)
- Active: last push 2026-12-13, 15 contributors, 106 stars; builds with VS2022 and DirectX SDK June 2010; Windows only, MMO-style team game with server and lobby - [README](https://github.com/FreeAllegiance/Allegiance), GitHub API
- The game is already on Steam as free-to-play (published by ZapHop Games, 29 Sep 2017) - [Steam](https://store.steampowered.com/app/700480/Allegiance/)
- The LICENSE file says nothing separately about art/sound/text; the repo has an `artwork` folder. Whether the original art, sounds and the name/IP "Allegiance" are covered by the MIT grant is UNVERIFIED (a 2004 Microsoft Research posting released the source, [Microsoft blog quoting the 2004 release](https://learn.microsoft.com/en-us/archive/blogs/duncanma/allegiance-code-now-available); the MIT relicensing in 2017 is only reported by secondary news, I did not find the primary announcement).
- Inference: poor fit for a solo seller: heavily multiplayer, dated tech, already free, unclear art/IP scope.

#### Unciv (Civ V-like, Kotlin/libGDX, Android + desktop)
- Code MPL-2.0 "except where otherwise noted"; one file CC0 - [repo](https://github.com/yairm210/Unciv), [LICENSE](https://github.com/yairm210/Unciv/blob/master/LICENSE)
- Active: last push 2026-12-13, release 5.0.7 on 2026-12-13, ~11.7k stars, 100+ contributors (API cap per page 100) - GitHub API https://api.github.com/repos/yairm210/Unciv
- Assets are a mix (per docs/Credits.md): CC BY 3.0/4.0, CC0, public domain, and CC BY-SA 3.0 (HexaRealm tileset tiles/units/improvements, banner.png) and CC BY-SA 4.0 (two flags); no NC or ND listed; some images have no stated license; trailer music is Pixabay license and is not in the game; music "Thatched Villagers" CC BY 4.0 - [Credits.md](https://github.com/yairm210/Unciv/blob/master/docs/Credits.md)
- Project statements: using any Civ V assets is "definitely illegal"; using the Civilization name or impersonating Civ is "probably illegal (no solid sources)"; mechanics not protected per US Copyright Office FL-108 - [README FAQ](https://github.com/yairm210/Unciv/blob/master/README.md)
- "Steam has decided that they don't want to host Unciv", the author suspects Firaxis legal risk - same README. Trap for the plan: a Civ V clone ruleset is the very thing that scared Steam. A fork would need a new ruleset, names and art. The game supports mods/rulesets, so a re-skinned ruleset is possible.
- MPL-2.0 (from the license text; I did not open the MPL FAQ in this run, so treat as UNVERIFIED beyond the license text): file-level copyleft. Modified MPL files and files you copy from Unciv stay MPL and their source must be made available to recipients; your own new files, assets and the combined work can be proprietary. Closed-source sale is generally possible, but every changed Unciv file must be published. Practical effect: you cannot keep modified core Unciv files secret. Official text: https://www.mozilla.org/MPL/2.0/FAQ/
- Others have copies: the author notes it is not on Steam; whether paid clones exist on Google Play/App Store UNVERIFIED.

#### Tanks of Freedom (original, GDScript Godot 2/3-era)
- README: MIT "applies both to the code, and to all graphical assets within this repository", Copyright 2015 P1X; fonts Courier Prime (OFL) and NotoSans (Apache-2.0); music and SFX by QmYaan (Grand Beats) are CC BY-SA 4.0 - [README](https://github.com/w84death/Tanks-of-Freedom)
- Marked "no longer being actively developed"; last push 2025-02-03; ~1.2k stars - README, GitHub API
- Itch.io devlog says builds on itch are no longer considered open source and not under MIT (from a search result snippet; not read at the primary page, UNVERIFIED) - https://itch.io/devlog/834110/version-103-is-out.amp

#### Tanks of Freedom II (Godot 4.7.2, 3D voxel, turn-based Advance-Wars-like; P1X-in)
- Repo: https://github.com/P1X-in/tanks-of-freedom-ii (note: README links the older name Tanks-of-Freedom-3-D)
- LICENSE.md: MIT "applies both to the code, and to all graphical assets used in the game, unless later parts of this file, or the Credits list states otherwise", Copyright 2025 P1X; "Marketing assets": all media files in the docs folder are proprietary; fonts OFL and Apache-2.0; audio by QmYaan CC BY-SA 4.0 and by reduz CC BY 4.0; control icons by Kenney CC0 - [LICENSE.md](https://github.com/P1X-in/tanks-of-freedom-ii/blob/master/LICENSE.md)
- Features: campaign vs AI, hot-seat, up to 4 armies, map editor - [README](https://github.com/P1X-in/tanks-of-freedom-ii)
- Activity: last push 2026-11-04; contributors czlowiekimadlo (796 contributions), GaidamakUA (15), skyace65 (1): effectively a one-person project; ~441 stars - GitHub API
- Trap: the CC BY-SA 4.0 music/SFX. Share-alike on the audio files; replace them (sound is cheap to redo). Name/logo: not addressed in LICENSE; the game is sold/distributed by the author on itch.io, so using the name "Tanks of Freedom" is a risk; trademark status UNVERIFIED.
- Inference: best match for "strategy, Advance Wars style, Godot, MIT code and MIT art, active". The art being MIT means a fork can ship day one; art replacement is optional.

#### godot-open-rts (lampe-games, Godot 4.3 RTS)
- LICENSE: MIT, Copyright 2023 Lampe Games - [LICENSE](https://github.com/lampe-games/godot-open-rts/blob/main/LICENSE)
- Assets: README credits "3D Space Kit by Kenney" (Kenney assets are CC0 on kenney.nl; not re-verified here, UNVERIFIED); LOGO_LICENSES.md: the Lampe Games logo is "fully owned (all rights reserved)... should not be used in any projects derived from" the project; Godot logo CC BY 4.0 - [LOGO_LICENSES.md](https://github.com/lampe-games/godot-open-rts/blob/main/LOGO_LICENSES.md), [README](https://github.com/lampe-games/godot-open-rts)
- Scope: one species, two resources, ground and air units, deathmatch vs AI, fog of war, minimap; the author says it is a showcase/template/teaching resource, not a competitor to advanced RTS games - README
- Activity: last push 2025-01-07; latest release 0.9.0 on 2023-06-21; ~1.2k stars; 6 contributors via API - GitHub API
- Inference: a strong clean base for an RTS, but a lot of game design/content is missing.

#### C-evo and C-evo: New Horizons (Civ II-like, Delphi/Lazarus)
- Source code is public domain per the Readme.txt of cevosrc.zip ("This code is in the public domain"), cited by Wikipedia; graphics license not stated there; version 1.3.9 dated 13 Jan 2026 per the infobox - [Wikipedia](https://en.wikipedia.org/wiki/C-evo)
- New Horizons: SourceForge lists Public Domain, last update 2026-01-13, described as a continuation of C-evo 1.2.0 - [SourceForge](https://sourceforge.net/projects/c-evo-new-horizons/)
- Original needs commercial Delphi IDE; New Horizons ported to Lazarus/Free Pascal (search-result summary, UNVERIFIED); a fan wiki says graphics are "freeware" (not an open license; UNVERIFIED). Asset license is therefore NOT confirmed: treat all art as unusable until confirmed. Desktop-only, Pascal codebase, dated Civ II look.
- Inference: public-domain code is the most permissive possible, but Pascal and Windows/Linux only; recreate the art and UI.

#### CorsixTH (Theme Hospital reimplementation, C++/Lua)
- README: "We use graphics, sound and other data from the original game", so the original game data is required (CD or digital copy) - [README](https://github.com/CorsixTH/CorsixTH). Code is MIT-style per its LICENSE.txt header (copyright Corsix, Lego3, Roujin); GitHub reports no SPDX id. Last push 2026-12-18, ~4.8k stars. DISQUALIFIED for selling: depends on EA/Bullfrog data.

#### Other permissive-code candidates found (GitHub API license field, README for assets)
- Standard of Iron (RTS, Second Punic War, C++20/Qt 6; djeada): code MIT; Qt dynamically linked under LGPL v3 (affects mobile/static distribution; Qt licensing is a real cost/obligation); last push 2026-12-18, 12 contributors, 86 stars; 8-mission campaign, map editor, Steam folder present in repo. Asset terms are "recorded in THIRD_PARTY_LICENSES.md and per-asset provenance", audio tracked in AUDIO_LICENSES.md: I did not audit each file, so asset license UNVERIFIED. - [README](https://github.com/djeada/Standard-of-Iron)
- Roboden (indirect-control RTS, Go/Ebitengine; quasilyte): code MIT (Copyright 2023 quasilyte); the author himself sells it on Steam and Google Play. Asset (art, music) license NOT found in repo files I could see: UNVERIFIED; the commercial Steam release suggests assets are not necessarily free. Last push 2024-06-02, 4 contributors, 487 stars - [repo](https://github.com/quasilyte/roboden-game), [LICENSE](https://github.com/quasilyte/roboden-game/blob/master/LICENSE)
- YouTD2 (tower defense, Godot; Praytic): code MIT, "Assets files are licensed under CC-BY-NC 4.0" (NC trap); based on a Warcraft 3 mod, so its content derives from third-party IP; last push 2026-12-17, 13 contributors - [README](https://github.com/Praytic/youtd2)
- Outpost Assault tower defense template (Godot 4; Quiver): code MIT (Copyright 2022 Quiver); "All art, music, and sound assets are licensed under CC BY 4.0" (commercial use allowed with attribution); last push 2026-08-21, 2 contributors, ~100 stars; template-size, not a full game - [LICENSE_ASSETS.txt](https://github.com/quiver-dev/tower-defense-godot4/blob/main/LICENSE_ASSETS.txt)
- OpenRTS (Java/jMonkeyEngine 3D RTS engine; methusalah): MIT per GitHub API, last push 2025-09-05, ~1.6k stars, 9 contributors, "still under development", test dataset only; asset license not read: UNVERIFIED - [README](https://github.com/methusalah/OpenRTS)
- Zone of Control (hex turn-based, Rust, ozkriff): Apache-2.0 per API, but last push 2019-11-11 (abandoned), 392 stars; asset license UNVERIFIED.
- Foray (chess-like turn-based, Wiolarz): Apache-2.0, last push 2026-07-07, 10 stars; Archon-Engine (Unity grand strategy engine, ForgottenHistory): MIT, last push 2026-12-16, 1 contributor, 68 stars; Masendor (historical battle action game, remance): MIT, last push 2026-10-17, 149 stars. Not read beyond the GitHub API license field: asset licenses UNVERIFIED.
- Radar for large 4X/RTS known games: all COPYLEFT, so not sellable closed-source: Mindustry GPL-3.0, OpenRA GPL-3.0, Wesnoth GPL-2.0, Endless Sky GPL-3.0, OpenXcom GPL-3.0, Freeciv GPL-2.0 (GitHub API license field). FreeOrion, 0 A.D., OpenTTD, Vanilla-Conquer show no single SPDX id; FreeOrion/0 A.D. are GPL-family and OpenTTD is GPL v2 by my knowledge, UNVERIFIED in this run. (GPL does not prohibit selling, but requires source for buyers; the user wants closed-source.) - https://github.com/Anuken/Mindustry etc.

### Inferences
- Top shortlist for "fork + sell closed-source + replaceable art": 1) Tanks of Freedom II (turn-based tactics; MIT code AND art; replace CC BY-SA audio), 2) Standard of Iron (RTS; MIT; audit assets; Qt LGPL link-dynamically constraint), 3) godot-open-rts (small RTS template), 4) Star Ruler 2 (the only real 4X among MIT-code games; needs all art replaced, no music, 2018-era engine, code dump not maintained since 2023), 5) Unciv only with a fully new ruleset and a plan for MPL file-level copyleft and Steam's refusal.
- MPL-2.0 lets you sell but you must publish changes to Unciv-derived files; this fits a "mod/ruleset" approach rather than deep engine changes.
- Mobile stores: Qt (Standard of Iron) and the DirectX/MSVC Allegiance are poor mobile bases; Godot (ToF2, open-rts), libGDX (Unciv; already on Android) and Go/Ebitengine (Roboden; on Google Play) have a mobile path.

### Gaps
- Public-domain OLD games without code (the user's second option): I did not research this in this run. Remaining to check: board/card games whose rules are free (chess, Go, Hnefatafl, mancala are old; trademarked modern products like Risk and Stratego are not free as names), and whether any 20th-century video game is truly public domain (few are; US public domain for video games is rare). UNVERIFIED, needs its own search (libregamewiki "public domain", Wikipedia list of public-domain games).
- Not searched: itch.io open-source filter, Godot Asset Library, libregamewiki.org, osgameclones.com, opensourcegames lists; so lesser-known permissive strategy projects there may be missing.
- Trademark registrations (EUIPO/USPTO) were not searched for any game name; name use risk is judged from README statements only.
- Whether anyone sold a fork of ToF, Unciv, Star Ruler 2 or godot-open-rts on Steam or app stores: not found, not searched thoroughly; disputes: none found.
- Roboden, Standard of Iron, OpenRTS, Zone of Control art/audio licenses not audited.
- Star Ruler 2 and ToF1 contributor/community sizes beyond GitHub API counts not checked; Star Ruler 2 Discord/forum community UNVERIFIED.
