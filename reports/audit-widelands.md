# Widelands: hands-on audit

Date: 21 Dec 2026. Version: tag v1.3.1 (17 Feb 2026). List number: #86.
Evidence: a build from source and a short play session on a Windows 11 laptop (16 cores, 64 GB RAM, 4K display at 150 % scaling), plus a read-only review of the source (`research_notes/audit/widelands.md`: code claims carry a file and line, inferred and web claims are marked).

## Verdict

The most complete game of the three and the one with the clearest gap in the market: a road-and-carrier settlement builder in the Settlers II line. It is also the most expensive to turn into a product.

- Content is data: wares, buildings, workers, production chains, start and win conditions, scenarios and whole tribes are Lua scripts, and scripts can add events and objectives to a normal game.
- Everything a player sees and clicks is hand-written C++: 55,000 lines of windows on a home-made toolkit, with no interface scale in this release.
- The art is animation, not icons: 17,359 image files, most of them frames of buildings and workers in four sizes with player-colour masks.
- GPL version 2 or later, 206 contributors, no contributor agreement. The whole game stays open and buyers may pass it on.
- Upstream is fading: 719 human commits in 2020, 76 in 2026, and one developer wrote 59 % of the last five years.

## Build

| Step | Result |
|---|---|
| Source | Official repository, tag v1.3.1 |
| Libraries | The libraries on the project's own list, compiled from source with vcpkg: about 21 minutes of compile time that the game needs. 37 minutes were spent: 16 went into two libraries that only the gettext tools need, and those tools were then left out because the build does not use them |
| Compiler | Visual Studio Build Tools 2026 with CMake 4.2 and Ninja, the options of the project's own Windows build |
| Result | 802 of 802 steps, 0 errors, 36 compiler warnings, 3 min 9 s with 10 jobs. The unit tests were switched off (the project's own Windows build compiles them) |
| Output | One 55 MB program. The data folder is used from the source as it is |
| Disk | 1.2 GB of source and data before the build |

No source change was needed. This was the cleanest C++ build of the three: the slow part is the libraries, not the game.

## Running it

- Title screen, then the main menu. Started straight into a game on a small map, it is running 5 to 12 seconds after launch (capture clocks).
- The default window is 800 x 600 and not HiDPI aware: on the 4K display Windows stretched it to 1200 x 900, so everything is soft.
- A free game opens on the headquarters and a bottom bar of icons without labels. No welcome, no first task, no hint what to build. Building spaces show only after a key press.
- I left that game alone for an hour of game time. No popup or objective appeared in the captures at 15, 30 and 60 minutes.
- In a second run of the same setup, with the fog off, the computer player's count of buildings and building sites was 8 after 5 minutes, 24 after 15, 30 after 30, 51 after 60. The town in the first picture is from that run.
- Speed: in both runs one hour of game time at 20x took 180 seconds, so the simulation kept up, at about 30 frames a second and up to 0.97 GB of memory. Two players on a 64 x 64 map, the smallest size.
- Stock, building statistics and encyclopedia windows opened by keyboard. Stock and statistics open stacked in the same corner.
- One error in the game's log per run: a temporary file that could not be deleted.

The counts and timings come from lines the game printed during the runs (`builds/_logs/widelands-tour-lines.txt`, a local copy, not in this repository).

Driven by keyboard and by the game's own scripting only: no mouse play. Not tested: sound, saving and loading, building a settlement by hand, large maps, multiplayer.

## Code state

| | |
|---|---|
| Size | About 300,000 lines of C++17 and 126,000 lines of Lua |
| Largest files | The computer player 8,352 lines (one function of 884), ships 3,070, map 2,779, network host 2,700 |
| Build | CMake. Libraries: SDL2, OpenGL, ICU, libpng, zlib. Lua 5.3.4 is embedded through a small unmaintained project (Eris), and saved games depend on its format |
| Tests | 21 unit test files and 72 scripted test scenarios. They are smoke and scripting-interface tests: nothing checks balance, the computer player's results or speed |
| Activity | Human commits a year: 719 (2020), 395, 289, 221, 164, 119, 76 (2026). Last 12 months: 81 by 16 people, 35 of them by the lead developer |
| Releases | 1.0 in 2021, 1.1 in 2022, 1.2 in 2024, 1.3 in Dec 2025, 1.3.1 in Feb 2026 |

What is clean: unit data in Lua, the small "programs" that buildings and workers run, a command queue that keeps every player's simulation identical, versioned save files, an add-on system with its own server.

What is tangled:

- The interface is built window by window in C++ with no layout files.
- Game objects draw themselves, on OpenGL 2.1. A new look means touching every object class.
- Game logic includes interface headers in 14 places.
- The computer player hard-codes tribe and ware names (`defaultai.cc:1108` checks for "atlanteans" and "amazons"), and its weights were tuned by a genetic algorithm.
- Every new piece of game state must be saved in a versioned packet and stay identical on all machines in multiplayer. That slows each feature.

## How mechanics get added

| Change | Cost |
|---|---|
| New wares, buildings, workers, production chains | Lua only, plus the art |
| New start conditions, win conditions, maps, map generators | Lua only |
| Events, objectives, story messages, scripted spawns in a normal game | Lua only |
| A new step a building or worker can perform | Small C++, or the existing `script=` step that calls a Lua function |
| Unlock tree | No research system exists. Scripts can allow and forbid buildings per player, so a first version is Lua plus a Lua window. A real one needs C++ for state, saving, window and computer player |
| Upkeep, hunger, housing, happiness | Medium C++. Workers appear for free and consume nothing outside buildings |
| Seasons and weather | Medium to large C++. Terrain is fixed per triangle |
| A new kind of map object | Heavy: 10 to 20 files (class, drawing, script binding, saving, window, help, computer player) |
| Direct control of soldiers, another map grid, maps with edges | Fights the design. Soldiers are autonomous workers, and the wrapping triangle grid is in the map, path finding, drawing and editor |

Trade between players (since 1.3), diplomacy (since 1.1) and naval warfare (marked as a preview) already exist.

## UX, playability, flow

- **Silent stalls.** The game messages the player when a mine or gatherer runs out of resources, when an expedition finds no shore, and about new warehouses. It sends nothing when a building lacks inputs, a worker or a tool, or when roads jam. The player finds out from small labels over buildings or from the statistics windows.
- **Hidden gating.** Many buildings skip work "unless economy needs" their product (`brewery/init.lua:41`). The target amounts sit in a separate economy window. A new player sees an idle building and no reason on the map.
- **Roads.** Every building needs a flag and a road, each road segment has one carrier, and busy roads need a pack animal. Road and carrier questions fill at least six forum threads in the sample.
- **Slow start.** Workers walk every ware. Speed can be raised (I ran 20x), so the cure for a slow opening is fast-forward, not fewer steps.
- **Onboarding.** Four tutorial maps, campaigns for four of the five tribes, an encyclopedia and loading tips. A free game has no guidance at all (seen in the build). The engine has a helper for exactly this, six "training wheels" scripts, but it has been switched off in the code since 2021: 48 disabled blocks in 21 files, for example `logic/game.cc:462`, and still off on the development branch. A forum reply says nearly everyone skips the tutorials.
- **Military.** Attack means: pick an enemy building and a number of soldiers. Fights are automatic duels.
- **Computer player.** Called passive in at least four forum threads. One post says its code is hardly maintained.
- **Scaling and access.** Map zoom, but no interface scale in 1.3.1 (added on the development branch in 2026). One accessibility option. About 180 rebindable shortcuts. No controller support.
- **Languages.** 52 tracked, 8 of them at 90 % or more.

Player feedback is thin: the game is not on Steam, the forum blocks automated reading (snippets only), and no press reviews from the last years turned up.

## What to fix and add

Time is for one developer, plus an artist where noted, and is an estimate from the code review, not from doing the work.

| # | Idea | Gains | Costs | Time |
|---|---|---|---|---|
| #99 | Stall alerts and a "why is this idle?" overlay: a message and a map marker when a building waits for an input, a worker or a road | Removes a likely source of confusion (read from the code, not from player reports). One commercial peer advertises visible bottlenecks | C++ in the building status code, the message system and the map overlay | 4 to 6 weeks |
| #100 | A guided first settlement, written as a free-play script: objectives and message boxes from the first woodcutter to the first soldiers | The first hour stops depending on tutorials that players skip | Lua and writing. Win conditions already set objectives in free play, and the tutorials show the message boxes. Reviving the switched-off training wheels instead would be C++ of unknown size | 3 to 5 weeks |
| #101 | A faster opening as the default: a start with the basic economy already standing, and a higher default speed | Gets a new player to decisions in minutes. Eight start conditions per tribe exist, this adds one and changes defaults | Lua and balancing | 1 to 2 weeks |
| #102 | An unlock tree: buildings open up through goals or research | A long-term goal inside every game, which peers have and Widelands lacks | First version in Lua with a Lua window. The computer player ignores it until taught | 4 to 8 weeks |
| #103 | Events and optional objectives in free play: raids, storms, requests with rewards | Variety between games. All script | Writing and balancing. True seasons or population needs would be C++ and months | 4 to 6 weeks |
| #104 | A run-based mode: short settlements on generated maps, a choice of one out of three blueprints, upgrades that carry over | A hook for the store page, and sessions of an hour instead of an evening. Against the Storm works this way (95 % positive of 19,572 Steam reviews on its store page) | Scripts for the run, a small C++ layer for carried progress and its screens | 2 to 4 months |

My pick if this game were chosen: #99, #100 and #101. After those: #104 as the product.

Not in the table: art, names and the interface. The existing art may be sold as it is under the GPL, but then the game looks like the free original (Risks, points 3 and 4).

Two decisions come before any of them:

- Fork from the development branch, not from 1.3.1: it has interface scaling.
- Ship one or two tribes, not five. Frisians alone are 5,448 image files.

## Risks for selling

1. **Licence.** GPL version 2 or later for code and almost all assets. Buyers get the source and may pass the game on. With 206 contributors and no contributor agreement, the licence cannot be changed.
2. **Steam's software kit.** Valve's page on open-source applications calls copyleft licences "problematic" in combination with the Steamworks SDK and names GPL. A release that does not use the kit is the known route (not confirmed with Valve). Needs a lawyer before any commitment.
3. **Interface cost.** A commercial look, 4K scaling and controller support mean rewriting much of 55,000 lines.
4. **Art cost.** A new brand needs new tribe art. One tribe is roughly 150 to 250 drawn pieces (inferred), each rendered into many frames.
5. **Upstream.** One developer carries it. After the first rename of units and texts, every upstream data change conflicts.
6. **Sound licences.** One animal sound is marked "personal" use from a free sound site (`wl-sound-docu.csv:42`), and 65 of 113 sound files have no documented source.
7. **Names and services.** The display font may not keep the name "Widelands" if modified. Online play and add-ons run on the project's own servers. Marketing cannot mention The Settlers.

## Not checked

- A settlement built by hand, a full game, large maps, late-game speed, multiplayer, sound.
- The computer player's strength, beyond forum reports.
- The development branch beyond commit titles.
- Whether "Widelands" is a registered trademark.
- Full forum threads, Reddit, Steam discussions.
- Feature lists of commercial peers beyond three store pages.
