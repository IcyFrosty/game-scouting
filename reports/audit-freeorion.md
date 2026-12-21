# FreeOrion: hands-on audit

Date: 21 Dec 2026. Version: tag v0.5.1.2 (commit of 17 Feb 2026). List number: #21.
Evidence: a build from source and a short play session on a Windows 11 laptop (16 cores, 64 GB RAM, 4K display at 150 % scaling), plus a read-only review of the source (`research_notes/audit/freeorion.md`: code claims carry a file and line, inferred and web claims are marked).

## Verdict

It builds and plays, and its content is real data: techs, species, ship parts and buildings are scripts, and the C++ core holds almost no content names. That is the only strong argument for it.

As a base to sell, it is the weakest of the three:

- The code is GPL version 2 with no "or later" in the licence file, and all art and content is CC BY-SA 3.0. Nothing built on it can be closed, and edited content stays share-alike.
- The first hour is poor. No tutorial, a window that is blurry on a modern laptop, and combat the player cannot watch or steer.
- Every new kind of mechanic costs C++ in 6 to 8 files, two script parsers and hand-written AI code.
- Two people wrote 92 % of the last year's commits.

## Build

| Step | Result |
|---|---|
| Source | Official repository, tag v0.5.1.2 |
| Libraries | The project's prebuilt kit, SDK v17 (88 MB). The build notes still name v14; the project's own automated builds use v17 |
| Compiler | Visual Studio Build Tools 2026, the project's own Visual Studio solution |
| First attempt | Failed after 3 min 40 s: 48 errors, all the same kind, in 8 parser files |
| Cause | The solution asks for the "latest" C++ standard. With Visual Studio 2026 that is C++23, which no longer accepts a comma inside square brackets the way the parser code uses it |
| Fix | Two build settings, no source change: C++20 pinned (`_CL_=/std:c++20`) and the installed compiler toolset named (v145, the solution asks for v143) |
| Second attempt | 0 errors, 8 min 41 s with 12 compile jobs |
| Output | Game client 19.8 MB, server 17.2 MB, AI client 14.8 MB, plus the GUI library |
| Disk | 6.7 GB for source plus build files |

The development branch has moved on: Visual Studio 2026 project files in November 2025, an automated build with it in April 2026, and the hand-kept Visual Studio 2022 solution dropped in September 2026 (commit titles). The problem belongs to the release tag, not to current development. It still shows the cost of this code base: a compiler update broke the build of the newest release.

## Running it

- Quick Start reaches turn 1 about 6 seconds after launch (client log).
- A single-player game is 8 processes: the client, a server and 6 AI players, about 940 MB of memory together at turn 1.
- The window is not HiDPI aware. On the 4K display the game drew 1280 x 800 pixels and Windows stretched that to 1920 x 1200, so everything is soft.
- I opened research, production, ship design and government with the keyboard shortcuts and ended five turns. All worked.
- I ended those five turns without giving a single order. The game did not stop me or ask. The only sign was two small red exclamation marks in the top bar.
- The Pedia window sits on top of the research and design screens in the default layout at this size.
- The logs of that six-turn session hold more than 120 lines marked as errors, nearly all content and Python warnings at start-up, most of them from the AI players. The game kept running.
- The command line help prints every description twice.
- Turn speed: the game played 150 turns on its own in about 2 minutes (121 seconds from turn 1 to turn 151, client log). A turn took 0.55 s around turn 40 and 1.21 s around turn 140, with six AI players on the default quick-start map. Memory grew from 0.94 GB to 1.64 GB (process list). My empire gave no orders in that run, so a real game will be slower.

Not tested: sound, saving and loading, a full game played by hand, large maps, multiplayer.

## Code state

| | |
|---|---|
| Size | About 249,000 lines of C++ (34,000 of them the in-tree GUI library), 54,000 lines of Python, 34,000 lines of content scripts |
| Largest files | Conditions 12,480 lines, map window 7,858, ship design window 5,073, server 4,908, effects 4,618 |
| Build | CMake plus, at this tag, a hand-kept Visual Studio solution. Heavy template code: the project's notes ask for 16 GB of RAM |
| Dependencies | Boost (Spirit, Python, Serialization, Statechart), embedded Python 3.10, SDL2, OpenAL, an own GUI library on OpenGL 2.1 with fixed-function calls |
| Tests | Parser tests and a 5-turn smoke game that checks only that three numbers are above zero. Nothing tests effects, conditions, combat, supply or the turn order |
| Activity | 976 commits in 2026 on the development branch, 1,022 in the last 12 months. Two authors made 92 % of those |
| Releases | Version 0.x since 2003. Since 2023: two feature releases (0.5 and 0.5.1) and three bug-fix releases |

What is clean: content is separate from the engine, and the server, client and AI are separate programs.

What is tangled: the whole turn is three hand-ordered functions of about 500 lines together, the windows reach into global state everywhere (`GetOptionsDB()` 943 times), content exists in two script formats with two parsers, and the Python AI hard-codes 366 content names in 23 files.

## How mechanics get added

| Change | Cost |
|---|---|
| New tech, building, ship part, hull, species, policy, special | Script and text only. No compile |
| New rule built from the 38 existing effects and 67 conditions | Script only |
| A new effect or condition | C++ in 6 to 8 files: engine class, two parsers, type stub, often AI and pedia text |
| Deeper diplomacy, espionage, trade routes, leaders as full characters, ground battles, events with choices | Large: none of these has a model today. Diplomacy is war, peace or alliance |
| Player-controlled or tactical combat, real-time play | Fights the design. Combat runs inside the server's turn processing with no step where a player could act |

Hidden cost on every row: the AI. Rename content or add a mechanic and the AI needs hand changes, or single player gets worse.

## UX, playability, flow

- **Onboarding.** No tutorial. A new player gets 22 hints, one per turn in random order, and encyclopedia pages. The in-game quick start text links a guide for version 0.4.
- **The first turns.** The quick start text asks for three things before the first turn (move fleets, set production, set research). Nothing guides the player through them, and nothing stops a turn that has none of them.
- **Combat.** Fully automatic: 4 rounds, each weapon fires at a random valid target (`combat/CombatSystem.cpp:1474`). The player reads a report afterwards. It is the complaint that comes up most in the little player feedback that exists.
- **Dropped clicks.** If an item cannot be built at the selected planet, the build click does nothing and says nothing (`UI/BuildDesignatorWnd.cpp:1588`).
- **Shortcuts.** Ctrl+D is both "design" and "deselect", Ctrl+X both "zoom out" and "cut" in the default table (`UI/MapWnd.cpp`).
- **Look and sound.** One music track. 2,221 art files, 768 of them asteroid frames. The interface is small grey panels on black.
- **Pacing.** A player review from 2025 describes long runs of turns without a real decision, and games decided by one big fleet battle. My five empty turns fit that.
- **Scaling.** The only size control is the font size. No colour-blind mode, no keyboard-only navigation.

Player feedback is scarce and partly old (32 SourceForge reviews, a handful of forum and news comments). The game is not on Steam, so there is no large review base to read.

## What to fix and add

Ordered by what a new player meets first. Time is for one experienced developer and is an estimate from the code review, not from doing the work.

| # | Idea | Gains | Costs | Time |
|---|---|---|---|---|
| #111 | Sharp window, then a real interface scale | Stops the game looking broken on current laptops | Sharpness is a window setting plus fixes. A scale is C++ through the GUI library and 68,000 lines of windows that today scale only by font size | About 1 week for sharpness, 2 to 3 months for the scale |
| #112 | A guided first game: 15 scripted steps that point at the control to use, and a prompt before an idle turn ends | Fixes the first hour, the biggest drop-off risk | Steps are script. Pointing at controls and the end-turn prompt are C++ | 3 to 5 weeks |
| #113 | Watchable battles with fleet doctrines: a replay of the rounds the server already logs, and a target priority per fleet instead of random | Answers the most common complaint without changing how turns work | A new window with its own drawing, a rule change in targeting, AI defaults | 2 to 3 months |
| #114 | Events with choices: anomalies, derelicts, incidents between empires | Gives a decision every few turns, cheap to write once the frame exists | New order type, popup, server handling, a default answer for the AI | 2 to 3 months |
| #115 | Leaders as attachable traits: admirals and governors built on the existing "specials", with a value that grows | A cheap first version of characters. The engine already attaches specials to ships and planets | A script-level workaround plus one panel, not a character system. The AI ignores them at first | 4 to 8 weeks |
| #116 | Short campaign of small maps with carried perks | A 60-minute session and a reason to replay | New front end and save layer outside the core | 2 to 3 months |
| #117 | New client in Godot | A modern interface, scaling, controller support | The upstream experiment has menus and a map only: no production, research, design or government screens | 9 to 12 months, high risk |

My pick if this game were chosen: #111 and #112. After those: #114. Not #117 for a team of two.

Not in the table: art, sound, content and texts. The existing ones may be sold as they are under their licences, but then the game looks like the free original (Risks, point 5).

## Risks for selling

1. **Licence.** GPL version 2 for the code, CC BY-SA 3.0 for art and content. Buyers get the source and may pass the game on. Edited art and content stay share-alike, so a competitor may reuse them. Only content written from scratch avoids that.
2. **Steam's software kit.** Valve's page on open-source applications says copyleft licences are "problematic" when code is combined with the Steamworks SDK, names GPL as the best-known example, and says an application with incompatible code must not be distributed on Steam. It lists MIT, BSD, Apache 2.0 and WTFPL as fine (`research_notes/audit/valve-open-source-page.md`). GPL games on Steam exist where the code's authors gave permission; here that would mean 136 credited people. A release that does not use the kit is the other route (not confirmed with Valve). Needs a lawyer before any commitment.
3. **Two maintainers.** If either stops, half of upstream stalls. The development branch also rewrites the files a fork would change, so plan to own the engine.
4. **No safety net.** With no tests on the rules, every mechanic change is tested by playing.
5. **What must be replaced to own the result:** 2,221 art files, 42 sounds, about 870 content scripts, 5,082 text entries, the name and logo.

## Not checked

- A full game played by hand, turn times on large maps, multiplayer, saving and loading, sound.
- Whether the duplicate shortcuts really collide while playing.
- The development branch beyond commit titles.
- Whether "FreeOrion" is a registered trademark.
- The comparison with commercial games in the notes comes from general knowledge, not from fresh checks.
