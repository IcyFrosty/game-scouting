# FreeOrion source audit (tag v0.5.1.2)

Review notes behind `reports/audit-freeorion.md`, written before the build: where they say "no build, no run", the report has the build and the play session.

Corrections after review (21 Dec 2026):
- Releases since 2023: two feature releases (0.5 and 0.5.1) and three bug-fix releases, not one feature release.
- The turn is processed by three functions of about 500 lines together, not one.
- Visual Studio 2026 project files came in November 2025; April 2026 added the automated build.

Scope: source at `builds/freeorion-project/FreeOrion`, checked out at tag v0.5.1.2 (commit 1d4211e, 2026-02-17). Read-only review, no build, no run. Every code claim carries a repo-relative path:line or the command that produced the number. "Verified" means read in the source or counted by command. "Inferred" means a conclusion drawn from verified facts or from general knowledge, not checked line by line.

Verdict in one paragraph: FreeOrion is a large (about 250k lines of C++, 54k lines of Python), working, still-maintained engine with a genuinely good data seam: most content (techs, buildings, parts, hulls, species, policies, specials) is scripts, and the C++ core holds almost no content names. That is the only strong argument for forking it. Against it: the code licence is GPL-2.0-only with CC BY-SA content, which makes a closed commercial product impossible and makes Steamworks integration a legal problem; development rests on two people (92 percent of master commits in the last 12 months); the build is heavy (Boost.Spirit, Boost.Python, Boost.Serialization, a hand-kept Visual Studio solution next to CMake); the UI runs on an in-tree GUI library (GG) over OpenGL 2.1 with fixed-function calls; combat is fully automatic with random targeting, and onboarding is 22 random hint messages plus pedia pages. Adding content is easy. Adding a new kind of mechanic means touching the C++ core, two parallel script parsers, the Python AI and often the network and save formats.

---

## A. Size and shape

### Lines by language (verified, `git ls-files` piped to `wc -l`)

| Language / kind | Files | Lines | Note |
|---|---|---|---|
| C++ `.cpp` | 298 | 184,031 | |
| C++ `.h` | 283 | 64,636 | includes `GG/src/DefaultFont.h` 16,128 lines of embedded font data |
| Python `.py` | 543 | 54,202 | AI 23,585; content scripts `default/scripting` 16,601; `test-scripting` 3,779; universe generation 3,598; tests 1,276; `default/python/common` 1,076; turn events 65; rest (check/, stub generator, auth, chat, charting) about 4,200 |
| FOCS text `.focs.txt` | 581 | 22,199 | legacy content script language |
| FOCS Python `.focs.py` | 258 | 11,945 | part of the Python count above |
| FOCS macros `.macros` | 31 | 2,093 | |
| String tables `default/stringtables/*.txt` | 15 | 96,508 | text, not code |
| GDScript `.gd` + scenes `.tscn` | 55 + 15 | 8,868 + 2,019 | Godot client experiment |
| CMake `.cmake` + CMakeLists | 12 + many | 3,419 (modules only) | |
| CI YAML | 18 | 1,103 | |

Command: `for ext in cpp h py focs.txt ...; do git ls-files -z "*.$ext" | xargs -0 cat | wc -l; done`.

### C++ lines by top-level module (verified, `.cpp` + `.h`)

| Module | Lines | Files (all types) |
|---|---|---|
| UI | 68,362 | 124 |
| universe | 50,169 | 75 |
| GG | 50,282 (about 34k without the embedded font) | 121 |
| util | 19,480 | 69 |
| parse | 15,381 | 90 |
| server | 14,300 | 16 |
| Empire | 8,436 | 21 |
| client (human, AI, godot) | 8,326 | 38 |
| test | 5,299 | 34 |
| combat | 3,718 | 11 |
| network | 2,141 | 7 |
| python (bindings) | 2,107 | 10 |

Content folder `default/` holds 3,446 tracked files (art, sound, scripts, strings).

### 15 largest source files (verified, `git ls-files '*.cpp' '*.h' '*.py' '*.gd' | xargs wc -l | sort -rn`)

1. `GG/src/DefaultFont.h` 16,128 (data)
2. `universe/Conditions.cpp` 12,480
3. `UI/MapWnd.cpp` 7,858
4. `UI/DesignWnd.cpp` 5,073
5. `server/ServerApp.cpp` 4,908
6. `universe/Effects.cpp` 4,618
7. `UI/EncyclopediaDetailPanel.cpp` 4,565
8. `universe/ValueRefs.cpp` 4,029
9. `UI/SidePanel.cpp` 3,904
10. `UI/FleetWnd.cpp` 3,891
11. `server/ServerFSM.cpp` 3,775
12. `universe/Universe.cpp` 3,602
13. `GG/src/Font.cpp` 3,337
14. `Empire/Empire.cpp` 3,288
15. `UI/ObjectListWnd.cpp` 2,926

Largest Python files: `default/python/AI/ProductionAI.py` 1,946, `ShipDesignAI.py` 1,809, `AIstate.py` 1,083, `MilitaryAI.py` 1,060.

### Module map (verified by listing and reading headers)

- **universe/**: the game state. `Universe` owns an `ObjectMap` of typed objects (System, Planet, Fleet, Ship, Building, Field, Fighter), visibility per empire, the effects engine (`Effect.h`, `Effects.cpp`, 38 effect classes), the conditions engine (`Conditions.cpp`, 67 condition classes), `ValueRefs` (expression trees for script values), content managers (techs, species, hulls, parts, buildings, specials, fields), pathfinding (`Pathfinder.cpp`, Boost.Graph).
- **Empire/**: per-empire state: research, production and influence queues, policies (government), supply, diplomacy statuses, sitreps.
- **combat/**: automatic combat resolution in bouts (`CombatSystem.cpp`), combat events and logs for the client report window.
- **server/**: `ServerApp` (game setup, turn processing, AI process launch), `ServerFSM` (Boost.Statechart state machine for lobby and turn phases), save/load, Python wrapper for universe generation and turn events.
- **client/**: shared `ClientApp` and networking; `human/` is the GG desktop client; `AI/` is the AI client process that embeds Python; `godot/` is the experimental GDNative bridge (875 lines).
- **network/**: TCP message framing, 47 message types (`network/Message.h:62-111`), LAN discovery (port 12345) and message port 12346 (`network/Networking.cpp:7-8`).
- **parse/**: two parsers for content. Boost.Spirit Qi + Lex for `.focs.txt` (`EffectParser1-4.cpp`, `ConditionParser1-7.cpp`, `Tokens.h`) and Boost.Python based loaders for `.focs.py` (`EffectPythonParser.cpp`, `ConditionPythonParser.cpp`, `ValueRefPythonParser.cpp`).
- **python/**: Boost.Python bindings for universe, empire, config, logging, shared by server, AI and parser.
- **util/**: options DB, game rules, logging (Boost.Log), orders, Boost.Serialization code (`Serialize*.cpp`), string tables, randomness, checksums.
- **UI/**: all game screens on top of GG (`MapWnd`, `SidePanel`, `FleetWnd`, `DesignWnd`, `ProductionWnd`, `ResearchWnd`/`TechTreeWnd`, `GovernmentWnd`, pedia, sitreps, combat report, lobby, options).
- **GG/**: "GiGi", an in-tree GUI library (LGPL 2.1, `GG/COPYING`) with SDL2 input and OpenGL rendering, fonts via FreeType.
- **godot/**: a Godot 3 project (`godot/project.godot`: `config_version=4`, NativeScript classes) with menus, game setup, galaxy map, fleet window and chat. No production, research, design or government screens.
- **default/**: all content: art, sound, fonts, string tables, FOCS scripts, Python AI, universe generation, turn events.

---

## B. Build and tooling

**Build systems (verified).** CMake (`CMakeLists.txt`, minimum 3.21 on Windows, 3.15 elsewhere, lines 1-9) plus a hand-maintained Visual Studio 2022 solution in `msvc2022/` (projects Common, FreeOrion, FreeOrionCA, FreeOrionD, GiGi, Parsers, Test). `BUILD.md:117-118` says Windows officially uses the hand-kept solution. Two build descriptions must be kept in sync by hand: every new source file goes into both.

**Compiler and standard (verified).** `CMakeLists.txt:61` sets C++20. MSVC projects use `stdcpplatest` (`msvc2022/cpp.lang.props:15`), toolset v143. ChangeLog v0.5.1 says "Required C++20 in non-GiGi code" (`ChangeLog.md:209`). The newest master commit (2026-12-19) is titled "auto -> template typename T for C++17 compatibility", so at least part of the code is kept C++17-compatible (inferred: GG or the Godot path).

**Third-party dependencies (verified from `CMakeLists.txt:265-320`, `BUILD.md:36-48`, includes).**

| Dependency | Use | Licence (inferred, standard licence of the project) | Release concern |
|---|---|---|---|
| Boost 1.73+ (filesystem, iostreams, locale, log, log_setup, serialization, thread, python; on macOS also container, graph, random, system; headers: spirit, phoenix, statechart, signals2, asio, graph, xpressive, uuid) | everywhere | BSL-1.0 | Boost.Python, Boost.Spirit Qi and Boost.Statechart are old, slow-to-compile, low-activity libraries |
| Python 3.9+ embedded via Boost.Python | AI, universe generation, content parsing, turn events | PSF | Windows dependency kit ships Python 3.10 (`boost_python310.dll`, `python310.dll` in the kit's bin), past upstream end of life in Oct 2026 (inferred from Python's published schedule). CI lint still pins 3.9 (`.github/workflows/_lint-python.yml:11`), end of life Oct 2025 |
| GG (in-tree) | GUI | LGPL 2.1 (`GG/COPYING`) | must be maintained by the fork |
| SDL2 | window, input | zlib | none |
| OpenGL 2.1 + GLEW | rendering | n/a, GLEW MIT/BSD | fixed-function API, see F |
| OpenAL (OpenAL Soft) | audio | LGPL | dynamic linking needed |
| FreeType, libpng, zlib, libogg, libvorbis | fonts, images, compression, audio | FTL or GPL2, libpng, zlib, BSD | none |
| Roboto, DejaVu fonts | UI text | Apache 2.0, Bitstream Vera style (`default/data/fonts/LICENSE.*`) | none |
| godot-cpp (only with `BUILD_CLIENT_GODOT`) | Godot client | MIT | experiment only |

The real commercial blocker is not a dependency: it is FreeOrion's own GPL-2.0-only code (`default/COPYING`; only 4 C++ files carry "or any later version" wording, command `grep -rlE "either version 2|or \(at your option\) any later"`). See I and K.

**Compile cost drivers (verified where cited).** `BUILD.md:17-19`: "heavy use of templates", 16 GiB RAM recommended, up to 45 minutes on a Core i5. Drivers: Boost.Spirit Qi/Lex grammars split across `parse/EffectParser1-4.cpp` and `ConditionParser1-7.cpp` (the split itself is a sign of per-file compile memory pressure, inferred); Boost.Serialization with `/bigobj` needed for `SerializeEmpire.cpp` (`CMakeLists.txt:183-184`); Boost.Python bindings (81 includes of `boost/python`); Boost.Phoenix (44 includes). The parsers library is the obvious first target to cut if the fork moves fully to Python FOCS.

**CI (verified, `.github/workflows/`).** On master: Android, macOS (macos-15-intel and macos-26, Xcode), Ubuntu 22.04 gcc and clang-15, Ubuntu 24.04 gcc with AddressSanitizer, Windows CMake, Windows MSVC solution (windows-2022 and windows-2025), Docker builds (alpine, debian, fedora, manjaro, ubuntu, void), Snap, CodeQL, ruff and pytest (Python 3.9 to 3.13), mypy on Python FOCS, string table lint, gdformat/gdlint for Godot. Pull requests run a subset chosen by changed files (`build_on_pull_request.yml`).

**Tests (verified).**
- C++ (Boost.Test): parser tests (`test/parse`, about 100 test cases, mostly value-ref parsing), save tests (`test/save/EmptySave.cpp`, 2 cases), system tests (`test/system`: a 5-turn smoke game with AIs that checks only that population, industry and research are above 0 on turn 2, `test/system/SmokeTestGame.cpp:70,149-158`; a hostless smoke test; a checksum test), one UI text test. `test/util` builds an empty runner: `set(FO_TEST_UTIL )` is empty (`test/util/CMakeLists.txt:26-27`).
- Python: 19 files under `default/python/tests`, AI helper functions and save-game codec; `check/focs_dump_parser` tests.
- Not tested: effects execution, conditions evaluation, combat outcomes, supply, production and research progress, pathfinding, the turn order, UI flows, network protocol compatibility. For a 12,480-line conditions file and a 4,618-line effects file this is thin. A fork changing mechanics will have no safety net beyond "the smoke game did not crash".

**Linting.** ruff and mypy on Python, a string table linter, cppcheck optional and off by default (`CMakeLists.txt:72`), CodeQL. No clang-tidy or clang-format gate found in CI (verified by reading the workflow list; a `.clang-format` was not checked).

**Release process (verified from tags and workflows).** Release branches (`release-v0.4.9`, `release-v0.5.1` named in README badge), rc tags, then final tags. Weekly test builds come from pushes to branch `weekly-test-builds` (`build_weekly.yml:1-4`). Windows installer built with NSIS from `packaging/windows_installer.nsi` on CI.

**Docs vs CI disagreements (verified).**
- `BUILD.md:66-71` tells developers to use FreeOrionSDK v14; CI downloads SDK v17 (`_build-windows-msvs.yml:20`, `_build-windows.yml:16`).
- `BUILD.md:125-126` says pick Win32 or x64; v0.5.1.2 switched Windows to x64 (`ChangeLog.md:18`) and CI builds only x64, yet the installer artifact is still named `FreeOrion_*_Win32_Setup.exe` (`_build-windows-msvs.yml:60-64`) and CI fetches `vcredist_x86.exe` from a GitHub issue attachment (`_build-windows-msvs.yml:48-52`).
- `BUILD.md:217` Android command passes `-DCMAKE_CXX_FLAGS=-std=c++14` while the project requires C++20.
- Minimum macOS: README says 10.12 (`README.md:47`), BUILD.md says macOS 11 (`BUILD.md:11`), CMake targets 10.15 (`CMakeLists.txt:16`).
- `BUILD.md:29` says CMake 3.8 or 3.16; CMakeLists requires 3.15 or 3.21 (`CMakeLists.txt:3,6`).
- The MSVC solution build on CI runs no unit tests; only the CMake Windows job runs `unittest` (`_build-windows.yml:40` vs `_build-windows-msvs.yml`). The officially recommended Windows path is the untested one.
- The in-game quick start guide links to a "V0.4_Quick_Play_Guide" on the wiki (`default/stringtables/en.txt:7215`), two minor versions stale.

---

## C. Project health from git history

Commands run on the local full history (`git rev-parse --is-shallow-repository` returned false). HEAD is the tag; `origin/master` is 2,075 commits ahead (`git log v0.5.1.2..origin/master --oneline | wc -l`).

**Commits per year on master** (`git log origin/master --format=%ad --date=format:%Y | sort | uniq -c`): 2020: 2,278; 2021: 1,755; 2022: 1,683; 2023: 1,197; 2024: 667; 2025: 898; 2026: 976. Peak was 2017 at 3,897 (release-line history). Activity fell by about 60 percent from 2020 to 2024 and has recovered slightly.

**Authors, last 12 months on master** (`git shortlog -sn --since=2025-12-21 origin/master`, 1,022 commits): author A 518, author B 425 (plus 3 under two other spellings of the same name, inferred), author C 43, author D 18, then nine people with 1 to 5. Authors with 10 or more commits: 4. Top 3 share: 986 of 1,022 = 96.5 percent. Top 2 share: 92.3 percent.

**Last 5 years:** 5,482 commits; author B 3,346 (61 percent), author A 1,125, then 197, 154 and 135. 18 authors with 10+ commits in that window. All-time: 27,959 commits; author B 7,396 plus 4,811 under another spelling.

**Bus factor: 2.** One long-time lead (engine, UI, gameplay) and one maintainer (build, CI, Python FOCS migration, Godot). If either stops, the corresponding half of the project stalls.

**Release cadence (verified, tags and `ChangeLog.md` headings).** v0.4.1 2012-08, then roughly yearly 0.4.x releases to v0.4.10 2020-07, v0.4.10.2 2021-08, v0.5 2023-03 (a 19-month gap), v0.5.0.1 2024-03, v0.5.1 2025-02, v0.5.1.1 2025-06, v0.5.1.2 2026-02. Since 2023 the line has produced one feature release (v0.5.1: species opinions, annexation) and three bugfix releases. The project has been "0.x" since 2003 (first commit 2003-04-29). The version number reflects a project that has never declared feature-complete, not a lack of work.

**What it means for a fork (inferred).** Upstream master is actively changing internals: the Python FOCS migration ("Convert ship_hulls/... to Python FOCS", December 2026), container changes in content managers ("Change techs container to ContentMap", 2026-12-13), GG API changes ("simplify DynamicGraphic API", 2026-12-18), Godot 4 work. A fork that renames content, reworks UI and adds mechanics will conflict with nearly every upstream change in the same files (`MapWnd.cpp`, `Universe.cpp`, `ServerApp.cpp`, the parsers). Realistically a fork can cherry-pick isolated bug fixes for a year or so and then diverges for good. Plan as if you own the engine.

---

## D. Architecture

**Process model (verified).** Even single player runs three or more processes. The human client starts the server binary as a child process (`client/human/GGHumanClientApp.cpp:450-496`, path from option `misc.server-local-binary.path`). The server starts one AI client process per AI empire (`server/ServerApp.cpp:223-319`, executable `freeorionca`, line 181). All talk over TCP to localhost (`GGHumanClientApp.cpp:664`, port 12346 by default). Effect: startup is slower, debugging spans processes, crash handling must cover orphaned children, and antivirus or firewall prompts can appear on first run (inferred). Positive: multiplayer comes for free and AI cannot cheat by reading server memory.

**Networking and message flow (verified).** 47 message types (`network/Message.h:62-111`), payloads serialized with Boost.Serialization (binary or XML, chosen per connection, `server/ServerApp.cpp:4436`). Turn loop: clients send `TURN_ORDERS` (and `TURN_PARTIAL_ORDERS`); the server waits for all (`ServerApp::AllOrdersReceived`, line 2250), runs `PreCombatProcessTurns`, `ProcessCombats`, `PostCombatProcessTurns`, sends `TURN_PARTIAL_UPDATE` after movement and `TURN_UPDATE` at the end with each empire's filtered universe. Clients also re-run effects locally to show meter estimates ("redo meter estimates to hopefully be consistent with what happens in clients", `server/ServerApp.cpp:4732-4733`), so the effects engine runs on server and client.

**Universe object model (verified).** `UniverseObject` base with typed subclasses (Ship, Fleet, Planet, System, Building, Field, Fighter). `ObjectMap` keeps a separate container per type (`universe/ObjectMap.h:240-252,339-349`). Each object has meters (current and initial values, `universe/Meter.h`). Each empire has its own "latest known" ObjectMap (`Universe::EmpireObjectMap`, `universe/Universe.h:70`), which is how fog of war works.

**Empires (verified).** `Empire/Empire.h` (655 lines, about 139 declared methods): queues for research, production, influence and annexation; policies and slots; supply ranges; capital; sitreps. Diplomacy is three statuses, war, peace, allied (`Empire/Diplomacy.h:14-21`), and eight message types (`Diplomacy.h:26-36`).

**Effects and conditions (verified).** Content defines `EffectsGroup`s with a scope condition, an activation condition, a stacking group, a priority and a list of effects. 38 effect classes (`universe/Effects.h`, command `grep -cE "^class FO_COMMON_API ... : public Effect"`) and 67 condition classes (`universe/Conditions.h`). Every turn `Universe::ApplyAllEffectsAndUpdateMeters` evaluates all sources and targets, parallelised with a Boost.Asio thread pool (`universe/Universe.cpp:1350-1363,1396-1713`). This is a capable, general system: most of the game's rules are data running through it.

**Turn processing order (verified, `server/ServerApp.cpp:4308-4821`).** Reset meters, execute orders, cache costs, update policies, production queue update, colonization, invasion, annexation, gifting, scrapping, fleet movement, partial update to clients; combat at every system with hostile contact; visibility, capital check, all effects and meters, system graph rebuild, supply, resource pools, research and production and influence progress, scripted turn events (Python), meter effects for new objects, growth, back-propagate meters, empire elimination, turn number +1, apply new techs and policies, meter estimates, supply again, send updates. It is long, ordered by hand, and contains a block marked `// TEST` that compares two player maps each turn (`ServerApp.cpp:4776-4792`) and a `// TODO: CHECK THIS` (line 4351). Changing the order is risky because nothing tests it.

**Combat (verified, `combat/CombatSystem.cpp`).** Fully automatic. Number of bouts is a game rule, default 4 since v0.5 (`ChangeLog.md:263`, loop at line 1900). Each bout shuffles attackers (`GetShuffledValidAttackerIDs`, line 1700) and each weapon picks a uniformly random target among objects matching the weapon's and species' targeting conditions (`RandInt(0, targets.size() - 1)`, line 1474). No positions, ranges, formations or player input. The player's only levers are fleet aggression settings, ship design, and which fleets go where. The randomness is reproducible per turn and seed (lines 1883-1902) but uses the global PRNG.

**Serialization and save compatibility (verified).** Boost.Serialization with per-class version numbers (`BOOST_CLASS_VERSION(Empire, 13)`, `util/SerializeEmpire.cpp:278`) and 71 `version <`/`>=` branches across `util/Serialize*.cpp`. Saves are binary or zlib-compressed XML (`server/SaveLoad.cpp:130-200`). Saves store content by name, so renaming or removing a tech, species or part in a fork breaks older saves at the content level even when the archive format still loads (inferred). Boost.Serialization archives are tied to Boost versions in practice (inferred, a known Boost property; not tested here).

**Python layers (verified).** Embedded CPython through Boost.Python (`python/PythonBase.cpp`). Uses: AI (`default/python/AI`, 98 files, 23,585 lines, runs in each AI process); universe generation (`default/python/universe_generation`, 3,598 lines, called by `ServerApp::GenerateUniverse`, line 1566); turn events (`default/python/turn_events/turn_events.py`, 65 lines, spawns random fields and Krill monsters; note `if random() < 1:` makes the second branch dead code, line 40-43); content parsing for `.focs.py`.

**FOCS and the migration (verified counts).** Content exists in two formats loaded by two parsers. Migration state at this tag (`git ls-files` counts): techs 192 Python, 0 text; species 51 Python, 0 text; buildings 8 Python, 91 text; policies 52 text; ship hulls 68 text; ship parts 75 text; specials 68 text; fields 10 text; monster designs 36 text; ship designs 41 text; encyclopedia 126 text. Master is converting hulls now (December 2026 commit titles). The Python parser exposes 25 effect names and 49 condition names (`grep -cE '\["[A-Z]..."\]'` on `parse/EffectPythonParser.cpp` and `ConditionPythonParser.cpp`) out of 38 effect and 67 condition classes, so Python FOCS cannot yet express everything text FOCS can. The type stubs lag too: `SetFocus` is registered in the parser (`parse/EffectPythonParser.cpp:684`) but absent from `default/scripting/focs/_effects.pyi`.

**GG and OpenGL (verified).** GG is an in-tree retained-mode widget library with signals (Boost.Signals2), layouts, list boxes, text with custom markup tags. Rendering is OpenGL 2.1 (`README.md:44`) with 154 fixed-function calls (`glEnableClientState`, `glVertexPointer`, `glMatrixMode`, `glPushMatrix`, `glColor`) and 8 `glBegin` immediate-mode calls (`GG/src/DrawUtil.cpp:284,359,373`, `GG/src/GroupBox.cpp:100-114`, `UI/SDLGUI.cpp:489`, `UI/SidePanel.cpp:285`). One GLSL shader (`default/shaders/scanlines.frag`, `gl_FragColor`, legacy GLSL).

**Godot client (verified).** At this tag a Godot 3 GDNative project (`godot/project.godot`) with main menu, game setup, multiplayer setup, galaxy map, fleet icons and window, chat. No production, research, design, government, pedia or combat report. Master has active Godot 4 work (102 commit subjects mentioning Godot in the last 12 months, `git log origin/master --since=2025-12-21 --format=%s | grep -ci godot`). It is an experiment, not a replacement client.

**Clean seams vs tangles (inferred from the above).**
- Clean: content vs engine (C++ outside the parser holds almost no content IDs: about 16 hardcoded `SP_`/`BLD_`-style strings in C++, mostly string-table keys and the default `SP_HUMAN`, command in section E); server vs client vs AI processes; AI as a separate Python program.
- Tangled: the turn order in one 500-line function; effects running on both server and client for estimates; UI windows reaching global singletons (`GetUniverse()` 140 calls, `GetOptionsDB()` 943, `GetApp()` 471, `ClientUI::GetClientUI()` 140) and even default-constructing a `ScriptingContext` that pulls global state (`UI/BuildDesignatorWnd.cpp:1586`); two content parsers; the AI hardcoding 366 distinct content IDs across 23 files (section E).

---

## E. Extensibility (key section)

### Example 1: a new technology with existing effects, script only (verified)

1. Add `default/scripting/techs/<category>/<NAME>.focs.py`. Pattern from `default/scripting/techs/construction/ARCH_PSYCH.focs.py`: `Tech(name=..., description=..., category=..., researchcost=..., researchturns=..., prerequisites=[...], unlock=[Item(...)], effectsgroups=[EffectsGroup(scope=..., effects=SetEmpireMeter(...))], graphic="icons/tech/....png")`.
2. Loader: `parse/TechsParser.cpp:168-207` registers a Python global `Tech` that inserts into the tech container; all files under `techs/` are loaded (`default/scripting/README.md`).
3. Add string table keys for name and description in `default/stringtables/en.txt` (other languages fall back to English, per `default/stringtables/README.md`).
4. Add an icon under `default/data/art/icons/tech/`.
5. Optional but needed for a playable result: teach the AI. Tech priorities are hand lists in `default/python/AI/TechsListsAI.py` (996 lines) and content constants in `AIDependencies.py` (807 lines). Without that the AI may still research it through generic paths, but will not value it (inferred).
6. A ship part or hull is the same at step 1 but still in text FOCS today, e.g. `default/scripting/ship_parts/Armour/AR_STD_PLATE.focs.txt` (Part with class, capacity, slot types, cost with macros, location condition, icon).

No compile. Clients and server must have identical content: a checksum is exchanged (`CHECKSUM` message, `network/Message.h:99`).

### Example 2: a new effect type, needs C++ (verified by tracing `SetFocus`, added in v0.5.1 per `ChangeLog.md:213`)

Files touched for one effect:
1. `universe/Effects.h:264-277`: class declaration (`Execute`, `Dump`, `SetTopLevelContent`, `GetCheckSum`, `Clone`). Note its doc comment is copy-pasted from SetSpecies ("Sets the species on the target", lines 262-263): a small but telling quality signal.
2. `universe/Effects.cpp:1518-1561`: implementation, dump text, checksum, clone.
3. `parse/Tokens.h:417`: lexer token for text FOCS.
4. `parse/EffectParser2.h:54` and `parse/EffectParser2.cpp:116-119,197,211,226`: Boost.Spirit rule (slow to compile, cryptic errors).
5. `parse/EffectPythonParser.cpp:562-571,684`: Python FOCS constructor.
6. `default/scripting/focs/_effects.pyi`: type stub for mypy lint (not done for SetFocus, so linted Python content cannot use it cleanly).
7. If the AI must reason about it: Python AI code.
8. If the UI must describe it in the pedia: effect descriptions come from `Dump`/description code and string tables.

A new **condition** follows the same path through `universe/Conditions.h/.cpp` (already 12,480 lines), `parse/ConditionParser*.cpp`, `parse/ConditionPythonParser.cpp`.

A new **kind of universe object** (say a starbase or trade convoy as its own type) is much larger. `UniverseObjectType::OBJ_FIELD` appears in 15 C++ files (`grep -rlE "UniverseObjectType::OBJ_FIELD"`): `ObjectMap` (one container per type, `universe/ObjectMap.h:240-412`), `Universe.cpp`, `Conditions.cpp`, `Effects.cpp`, `ValueRefs.cpp`, `Pathfinder.cpp`, `System.cpp`, `combat/CombatEvents.cpp`, three UI windows, the parsers, plus Boost.Serialization registration and version bumps in `util/SerializeUniverse.cpp`, Python bindings in `python/UniverseWrapper.cpp`, and map rendering in `UI/MapWnd.cpp`. Estimate (inferred): weeks for one experienced C++ developer, with no tests to catch regressions.

### Mechanic categories

| Mechanic | Effort | Evidence / reason |
|---|---|---|
| New techs, buildings, hulls, parts, species, specials, policies, fields, monsters, game rules, sitreps, pedia articles | Data only | content loaders per category (`parse/*Parser.cpp`); AI tuning in Python is the hidden cost |
| Balance changes, new effects built from the 38 existing effects and 67 conditions | Data only | `universe/Effects.h`, `Conditions.h` |
| Random events like spawns and field creation | Data or Python | `turn_events.py`; effects with `Turn()` activation as in `custom_sitreps.py:270-305` |
| Victory conditions | Data plus small C++ | a `Victory` effect exists (`universe/Effects.h:713`) |
| New effect or condition primitive | Small C++ (6 to 8 files) | traced above |
| New resource or empire meter | Mostly data (empire meters via `SetEmpireMeter`), real resource types touch `Empire` and UI | `ResourceType` enum, `Empire/` pools (inferred) |
| Deeper diplomacy (treaties, trade deals, demands, reputation) | Moderate to large C++ plus AI | 3 statuses and 8 message types hardcoded (`Empire/Diplomacy.h`); AI accepts alliances by a fixed rule per aggression level and never above "typical" (`default/python/AI/DiplomaticCorp.py:71-80`) |
| Espionage as a system (agents, missions) | Large | no spy entity; only stealth and detection meters (inferred from content and object types) |
| Trade routes / economy between empires | Large | no route object; supply ranges and stockpile exist (`SetEmpireStockpile`) |
| Leaders / characters / heroes | Large | no character object type; would need a new object type or attach to ships via specials (hacky) |
| Ground combat with choices | Large | invasion is a troop sum compared to planet troops (`server/ServerApp.cpp:3165-3231`) |
| Quests and narrative events with choices | Large | no player-choice event UI; sitreps are messages only |
| Internal politics | Partly exists: stability, species opinions, policies (`ChangeLog.md:44-51,246-261`); deeper factions need C++ |
| Tactical or player-controlled combat | Fights the architecture | combat runs inside server turn processing with no client round-trip (`ServerApp::ProcessCombats`, line 4444); adding interactive combat means a new server state, new messages, a new client mode, AI combat control, and MP synchronisation |
| Real-time elements | Fights the architecture | simultaneous-turn, order-batch design throughout server FSM and network |
| Campaign or meta-progression | Moderate, outside the core | new front-end and save layer; nothing exists |

Hidden cost on every row: the AI. It hardcodes 366 distinct content IDs in 23 files (`grep -ohE '"(SHP|DEF|GRO|PRO|LRN|CON|SPY|BLD|SP|PLC|SH|AR|DT|SR|FU|ST|GT|CO)_[A-Z0-9_]+"' -r default/python/AI | sort -u | wc -l`). Rename content or add a mechanic and the AI needs hand changes or it plays badly.

---

## F. Code quality hot spots

**God classes and files (verified sizes).** `universe/Conditions.cpp` 12,480 lines; `UI/MapWnd.cpp` 7,858 lines (MapWnd.h declares about 195 methods); `server/ServerApp.cpp` 4,908 lines doing setup, AI launch, auth, saving, chat, all turn processing; `Empire/Empire.cpp` 3,288.

**Global state (verified counts, `grep -rEo ... | wc -l`).** `GetOptionsDB()` 943, `GetApp()` 471, `UserString(` 2,186, `Empires()` 196, `GetUniverse()` 140, `ClientUI::GetClientUI()` 140, `GetGameRules()` 126, `GetSpeciesManager()` 74. The ChangeLog lists "Avoid global gamestate lookups by passing in gamestate" (`ChangeLog.md:201`): an ongoing refactor, not done.

**Memory ownership (verified counts in engine folders).** `std::shared_ptr` 1,881, `std::unique_ptr` 1,493, `std::weak_ptr` 40, raw `new X` 64, `delete` 27. Smart pointers dominate; shared ownership is widespread, so object lifetimes are hard to reason about (inferred). Recent master commits fix raw pointers in hotkey lambdas ("store weak_ptr instead of raw pointers in Hotkey conditions", 2026-12-06), so dangling pointers in UI callbacks are a live issue.

**Threading and synchronisation (verified).** Effects evaluation in a Boost.Asio thread pool (`universe/Universe.cpp:1350-1713`) plus `std::async` (line 1174); server cost caching in another pool (`server/ServerApp.cpp:712-755`); a comment warns of undefined behaviour and an unjoinable pool on Boost 1.87 (`Universe.cpp:1361`); v0.5.1.2 fixes a client stuck on a turn update due to a Boost.Asio thread_pool bug (`ChangeLog.md:14`). Cross-process synchronisation is the turn barrier on the server.

**Error handling (verified counts).** `ErrorLogger()` 1,319 calls, `catch (...)` 151, `throw std::` 221, `assert(` 915. Dominant pattern: log and continue (e.g. `server/ServerApp.cpp:4373-4376,4608-4609`). The game rarely crashes on bad content but can silently play wrong (inferred).

**Performance-critical paths.** Effects application on every turn on server and client (above); visibility updated four times per turn (`ServerApp.cpp:4532,4577,4692,4712`); pathfinding with a cached all-pairs jump matrix (`universe/Pathfinder.cpp:710`, `int16_t` distance matrix, memory grows with systems squared, inferred); AI processes in Python run every turn and the server waits for all. No benchmark or turn-time test exists. Late-game turn time was not measured (not built).

**Debt markers (verified, engine C++ excluding godot/).** TODO 248, FIXME 8, HACK 10, XXX 31; Python TODO 259. Moderate for the size; the larger issue is the missing tests.

**Risky dependencies.** Boost.Python (low activity, ties the build to exact Python minor versions: `Boost_PYTHON_SUFFIX` logic, `CMakeLists.txt:276-306`); Boost.Spirit Qi (maintenance mode, compile cost); Boost.Statechart (`server/ServerFSM.h`, 9 states); fixed-function OpenGL 2.1 (macOS deprecated OpenGL in 2018, inferred from Apple's public deprecation); in-tree GG (no other users, inferred); Python 3.9/3.10 targets, both past end of life.

### Five things that would hurt a two-person team most (ranked)

1. **Licence (GPL-2.0-only code, CC BY-SA content).** Everything you ship must be source-available under GPL-2.0, and Steamworks linking is a problem Valve itself flags (section K). Not a code problem, but it decides whether there is a business.
2. **No behavioural tests for the rules engine.** Conditions, effects, combat, supply and turn order have no tests (section B). Every mechanic change is tested by playing.
3. **The AI is hand-written Python tied to content IDs.** 23,585 lines, 366 hardcoded IDs. Every new mechanic and every rename needs AI work, or single player is broken.
4. **Build weight and dual build systems.** 16 GB RAM, up to 45 minutes per full build on modest hardware (`BUILD.md:17-19`), Spirit and Boost.Python, CMake plus a hand-kept MSVC solution, a prebuilt SDK you depend on.
5. **UI stack you must own.** GG plus fixed-function OpenGL plus a 7,858-line MapWnd. Any serious UX rework or modern rendering means either learning and modernising GG or finishing a Godot client that today has no economy screens.

---

## G. UX read from code, data and docs

### Screens and windows (verified from `UI/*.h`)

Intro screen (`IntroScreen`: Continue, Single Player, Quick Start, Multiplayer, Load, Options, Pedia, About, Website, Credits, Exit; `UI/IntroScreen.cpp:291-301`), galaxy setup (`GalaxySetupWnd`), multiplayer lobby, server connect, password entry, galaxy map (`MapWnd`), system side panel with planet panels (`SidePanel`, population, resource, military, buildings, specials sub-panels), fleet window (`FleetWnd`), production (`ProductionWnd` + `BuildDesignatorWnd`), research (`ResearchWnd` + `TechTreeWnd`), ship design (`DesignWnd`), government and policies (`GovernmentWnd`), pedia (`EncyclopediaDetailPanel`), situation reports (`SitRepPanel`), combat report (`CombatReportWnd`, `CombatLogWnd`, `GraphicalSummary`), objects list (`ObjectListWnd`), empires/players list (`PlayerListWnd`), chat/messages (`ChatWnd`), graphs, census, meter and resource browse tooltips, options, save/load dialog, in-game menu, moderator actions.

### Flow from launch to end of first turn (verified paths, inferred click counts)

Launch client, client starts the server process. Intro screen. Quick Start skips setup (`GGHumanClientApp::NewSinglePlayerGame(bool quickstart)`, `client/human/GGHumanClientApp.cpp:507-548`); Single Player opens galaxy setup. Server generates the universe in Python and spawns AI processes. Map opens on the home system. The in-game quick start text tells the player to do three things before the first turn (`en.txt:7201-7215`): move idle fleets, set production (click the cogwheel in the top bar, or double-click the home planet), set research (click the flask). Then click Turn (or Ctrl+Enter, `UI/MapWnd.cpp:203`).

Routine actions as the code shows them:
- Move a fleet: select fleet, right-click a system (`MapWnd::SystemRightClicked`, line 5395; plotting at 5532). 2 clicks.
- Build something: open production (1 click or Ctrl+P), select the planet that is the build location in the side panel (location is the selected planet, `UI/BuildDesignatorWnd.cpp:1580-1581`), double-click the item (`BuildDesignatorWnd.cpp:801`). 3 clicks minimum. If the item cannot be built at the selected planet, the request is dropped with no feedback (`BuildDesignatorWnd.cpp:1588-1589` has no else branch).
- Research: open research, double-click or drag a tech to the queue (inferred from queue drag-drop types).

### Onboarding (verified)

No tutorial. What exists: 22 random beginner hints delivered as one sitrep per turn on turns 0 to 100 (`default/scripting/custom_sitreps.py:269-305`), pedia guides (12 files under `default/scripting/encyclopedia/guides`, including Quick Start, Map Window, Production Window, Design Window, Fleet Movement), and a quick start text that points to a v0.4 wiki page. Learning depends on reading.

### Information display (verified)

Tooltips via GG BrowseInfo windows (meter breakdowns in `MeterBrowseWnd`, resource summaries), the pedia (4,565-line detail panel, clickable links in text), sitreps with ignore and block filters (pedia article `SITREP_IGNORE_BLOCK_TEXT`), combat reports with a graphical summary and text log, graphs and census.

### Controls and shortcuts (verified, `UI/MapWnd.cpp:202-246`, `client/human/GGHumanClientApp.cpp:119-121`)

42 hotkey registrations, all rebindable through options. Defaults use Ctrl for windows (R research, P production, I government, D design, O objects, E empires, N sitreps), F1 pedia, F10 menu. Default collisions in the same table: Ctrl+D is both "design" (line 208) and "deselect" (line 242); Ctrl+X is both "zoom out" (line 217) and "cut" (line 237); Ctrl+Z is zoom in (line 215), against the universal undo convention. Whether context conditions separate the duplicates at runtime was not checked.

### UI scaling and resolution (verified)

Minimum suggested resolution 1280x800 (`README.md:44-45`, `ChangeLog.md:59`). Scaling is through font size only, range 4 to 40, default 15 or 16 (`UI/ClientUI.cpp:511-513`). No HiDPI flag found in client or GG code (grep for `SDL_WINDOW_ALLOW_HIGHDPI` and similar returned nothing). Windows remember position and size in options (inferred from `CUIWnd`).

### Accessibility (verified by absence)

No colour-blind mode, no screen reader support, no keyboard-only navigation of windows (the focus-next/previous hotkeys are commented out, `UI/MapWnd.cpp:245-246`). Tooltip colours are configurable (`ChangeLog.md:289`).

### Localisation (verified, key count = lines that are a bare upper-case key in each file)

en 5,082 keys; fr 4,840; ru 3,806; de 2,286; es 1,822; it 1,024; fi 562; nl 394; cz 375; sv 294; pl 207; da 55. Only French and Russian are near complete. Missing keys fall back to English. The key-count method is approximate.

### Friction points visible in code or assets

- Dropped build requests with no message (`BuildDesignatorWnd.cpp:1588`).
- Build location implied by side panel selection rather than chosen in the production window.
- Conflicting default hotkeys (above).
- Stale v0.4 quick start link (`en.txt:7215`).
- Combat is not watchable: the player sees a report after the fact, with random targeting (`CombatSystem.cpp:1474`).
- Visual identity is thin: one music track (`default/data/sound/artificial_intelligence_v3.ogg`, the only music file, set at `UI/ClientUI.cpp:486`), 42 sound files, many planet images are asteroid frames (768 of 845 files in `art/planets`).
- Text-heavy pedia as the main teacher; the quick start asks the player to clear "exclamation signs in the title bar" before ending a turn, which describes the UI rather than guiding through it.

---

## H. What players and reviewers say

Sample and bias first: public, recent, FreeOrion-specific opinion is scarce. Searches found no Reddit threads, no Hacker News threads and no press reviews after 2020 (searches listed in K). The sources below are small, old in part, and self-selected (players who stayed write store reviews; players who bounced rarely do). GitHub search was rate-limited after one batch. Treat this section as weak evidence.

| Source | Size / date | What it says (paraphrased) |
|---|---|---|
| SourceForge user reviews, https://sourceforge.net/projects/freeorion/reviews | 32 reviews, 4.4/5 (25 five-star, 3 one-star); category scores Ease 3/5, Support 3/5, Features 4/5, Design 4/5 | praise for planning-focused play; complaints: must read carefully to learn (2025), windows and settings not remembered and wiki needed for prerequisites (2015), stalls during turn processing and queue reordering (2014), weak AI and no difficulty setting (2012), no victory conditions (2015, since added) |
| Linux Mint software page, https://community.linuxmint.com/software/view/org.freeorion.FreeOrion | 1 review, about 2025 | long stretches of turns without meaningful decisions; games decided by one big fleet battle; combat opaque and random, armed ships wasting shots on cheap unarmed ones; updates not improving it |
| GamingOnLinux comments on the v0.4.9 release, https://www.gamingonlinux.com/2020/02/inspired-by-master-of-orion-free-and-open-source-freeorion-has-a-new-release-up/page=1/ | 4 comments, 2020 | bare-bones art; some reports read like raw program output; unclear whether a missing action is a bug or an undocumented limit; still called fun |
| GOG forum thread, https://www.gog.com/forum/master_of_orion_series/has_anyone_played_freeorion_is_it_any_good | 11 posts, 2011 and 2018 | slow but steady development; no tactical combat by design; playable and fine for multiplayer; rules change between versions |
| Debian bug 818524, https://lists.alioth.debian.org/pipermail/pkg-games-devel/2016-March/038893.html | 2016 | lag and freezes on 0.4.5, maintainer could not find cause |
| Old SourceForge bug 341, https://sourceforge.net/p/freeorion/bugs/341/ | 0.3.8 era | AI order calculation slower each turn, reset by reload |
| GitHub issue title counts (one query batch before rate limit), repo freeorion/freeorion | Dec 2026 | titles containing "AI" 131 (27 open), "crash" 73 (2 open), "UI" 26 (14 open), "slow" 14 (5 open), "freeze" 8, "performance" 5, "tutorial" 1, "diplomacy" 1. 509 open issues and PRs, 1,073 stars, 193 forks (`gh api repos/freeorion/freeorion`) |

Recurring (two or more independent sources): steep learning curve and reading-heavy UI (SourceForge 2015 and 2025, GamingOnLinux 2020); opaque, random, non-tactical combat (Linux Mint, GOG thread, and the code in section D); slow turns or stalls (SourceForge 2014, Debian 2016, old bug 341); bare visuals (GamingOnLinux 2020, plus asset counts in section I). One-off: settings not saved; download speed; weapon line balance. Not found in any source: late-game turn time data for current versions, opinions on v0.5 policies or annexation, Steam-style review volume (the game is not on Steam).

---

## I. Assets and names

### Inventory (verified, `git ls-files <folder> | wc -l`)

| Folder | Files | Content |
|---|---|---|
| `default/data/art/icons` | 1,004 | tech 150, species 145, buttons 112, ship_parts 104, building 62, policies 60, fleet 52, specials 89, sitrep 34, monsters 34, meter 32, flags 25, focus 20 |
| `default/data/art/planets` | 845 | 768 asteroid images, atmospheres, rings, clouds, overlays |
| `default/data/art/stars` + `stars_sidepanel` | 103 + 49 | |
| `default/data/art/galaxy_decoration`, `nebulae`, `fields` | 49, 20, 9 | |
| `default/data/art/hulls_design` | 43 | ship hull art for the designer |
| `default/data/art/misc`, `encyclopedia`, `species`, `cursors` | 30, 18, 26, 6 | species: 13 portraits plus previews |
| root of `default/data/art` | 18 | logos, splash screens, galaxy shape previews |
| `default/data/sound` | 42 (22 + 20 combat) | one music track, the rest effects |
| `default/data/fonts` | 6 | Roboto (Apache 2.0) and DejaVu, with licence files |
| `default/stringtables` | 15 | 12 languages, 96,508 lines |
| `default/scripting` | 1,000+ files | content scripts (dual GPL-2.0 and CC BY-SA 3.0) |
| `godot/assets`, `godot/addons` | 22, 52 | Godot client only |

Total art: 2,221 files under `default/data/art`; 2,234 `.png` and 42 `.ogg` in the whole repo.

### Licences (verified)

`default/COPYING`: artwork, music, sounds, game content (techs, buildings, specials and their text) and content scripts are CC BY-SA 3.0 Unported; content scripts are also GPL-2.0; everything else is GPL-2.0. `default/credits.xml` lists 136 people in 8 groups and one external resource under CC BY 2.0 (a galaxy photograph). There is no per-file licence or author record for art (verified: no licence or credits file inside `default/data/art`).

### What CC BY-SA 3.0 means for a commercial fork (stated factually, not legal advice)

CC BY-SA 3.0 allows commercial use and modification. It requires attribution, and adaptations of the licensed material must be released under the same or a compatible licence. So any edited or derived FreeOrion art, text or content script you ship must itself be CC BY-SA, and others can reuse it, including competitors. Selling is allowed; exclusivity is not. Licence text: https://creativecommons.org/licenses/by-sa/3.0/legalcode.

### What must be replaced to own the result (inferred, counts verified)

- **All art and audio** if you want your own visual identity or non-share-alike assets: 2,221 art files plus 42 sound files. Since many asteroid images are frame sequences, the unique artwork count is much lower (inferred).
- **All content scripts and their text** if you want content you control: 581 `.focs.txt`, 258 `.focs.py`, 31 macro files, and the English string table (5,082 keys). Rewriting from scratch avoids share-alike; editing keeps it.
- **Names**: about 4,051 named content entries referenced in scripts (`grep -rhoE 'name ?= ?"?(SP|LRN|GRO|PRO|CON|DEF|SHP|SPY|BLD|PLC)_...'`), 51 species, 192 techs, 99 buildings, 52 policies, 68 hulls, 75 parts, 68 specials. Species names such as Abaddoni, Laenfa, Trith are FreeOrion creations under CC BY-SA.
- **The FreeOrion name and logo**: `default/data/art/logo*.png`, splash screens, window titles, installer names, executables (`freeorion`, `freeoriond`, `freeorionca`), config paths (`README.md:101-120`). Whether "FreeOrion" is a registered trademark was not checked.
- **The code cannot be "owned"**: GPL-2.0-only, copyright held by many contributors (136 credited, 27,959 commits). Relicensing is not realistic.

---

## J. Feature gaps against commercial peers

Peer facts below are from general knowledge of the games and were not re-verified on the web in this audit (inferred). FreeOrion facts are verified in this document.

| System | FreeOrion (this tag) | Master of Orion 2 | Stellaris | Endless Space 2 | Distant Worlds 2 | Sins of a Solar Empire II |
|---|---|---|---|---|---|---|
| Combat control | auto-resolve, 4 bouts, random targets | tactical turn-based grid | auto, real-time view | auto with pre-battle tactic cards, cinematic view | real-time, mostly automated | real-time tactical |
| Watching battles | after-the-fact report | yes | yes | yes | yes | yes |
| Leaders / heroes | none | yes (leaders) | yes | yes (heroes) | yes (characters) | limited |
| Espionage | stealth and detection meters only | spies | operations | limited (hacking) | yes | none or minimal |
| Diplomacy | war, peace, alliance; AI rule per aggression | treaties, trade, tribute | treaties, federations, galactic community | treaties, alliance, demands | treaties, trade | alliances, trade with minor factions |
| Trade | none between empires | trade treaties | trade value and routes | trade companies | private freight economy | yes |
| Internal politics | stability, species likes, opinions, policies | morale, government types | factions, ethics | senate and parties | limited | none or minimal |
| Events / quests | random hints, monster and field spawns | Antaran raids, events | events with choices, anomalies | faction quest lines | events | none |
| Ground combat | troop sum vs planet troops | ground battles with troops | armies | sieges with battles | troops | n/a |
| Tutorial | none, pedia plus hints | manual era | interactive tutorial | interactive tutorial | tutorial | tutorial |
| Ship design | yes, full designer | yes | yes | yes | yes | no (fixed classes) |
| Multiplayer | yes (built-in) | yes | yes | yes | no at launch (inferred) | yes |
| Real time | no | no | real-time with pause | no | real-time with pause | real time |
| Modding | scripts (FOCS) and Python | no | extensive | limited | yes | yes |
| Production values | one music track, mixed art | period | high | high | medium | high |

---

## K. Top risks, open questions, not checked

### Top risks (ranked)

1. **Licence and distribution.** GPL-2.0-only code and CC BY-SA content: the shipped game must be GPL, art and content derived from FreeOrion must stay share-alike. Valve's own Steamworks documentation says copyleft code such as GPL is generally a problem when combined with the Steamworks SDK and that incompatible apps must not be distributed via Steam (https://partner.steamgames.com/doc/sdk/uploading/distributing_opensource). Workarounds exist (a separate shim process that links Steamworks, e.g. https://github.com/icculus/steamshim) or shipping on Steam without the SDK (no achievements, overlay integration and so on); a linking exception would need every copyright holder. Needs a lawyer before any commitment.
2. **Upstream bus factor of 2** and an upstream that rewrites the same files you would change (section C). Expect a hard fork.
3. **Rules engine without behavioural tests** (section B, F).
4. **AI coupling**: every mechanic means AI work (366 content IDs).
5. **Combat model** is the core weakness players name, and making it interactive fights the architecture (section E).
6. **Tooling age**: Boost.Python, Spirit, Statechart, fixed-function GL, EOL Python targets, dual build systems.

### Open questions

- Turn time in a late game with 8 AIs on a large map on target hardware: needs a build and a timed save.
- Does the Steam route without Steamworks satisfy the business plan?
- Can the fork drop text FOCS entirely (finish Python migration) to remove Spirit? The Python parser covers 25 of 38 effects and 49 of 67 conditions today.
- Is the Godot 4 work on master far enough to be a base, or should the fork stay on GG?
- Is "FreeOrion" trademarked anywhere?

### Not checked

- The build itself, runtime behaviour, real turn times, memory use, crash rate, frame rate (no build or run allowed).
- `UI/MapWnd.cpp`, `DesignWnd.cpp`, `Conditions.cpp` beyond targeted reads; GG internals beyond grep.
- Whether duplicate hotkeys collide at runtime.
- The master branch contents (only commit titles; partial clone has no old file contents).
- Reddit, Hacker News, the FreeOrion forum, Flathub reviews: searches returned no usable threads (queries: "FreeOrion review 4X reddit UX complaints", "\"FreeOrion\" r/4Xgaming", "FreeOrion hacker news discussion open source 4X", "freeorion.org forum turn processing slow late game large galaxy"). The forum was not fetched directly.
- GitHub issues beyond one batch of title-count queries (API rate limit).
- Peer feature facts in section J (not web-verified).
- Licences inside the prebuilt dependency kit (excluded by scope).
- Per-file authorship of art (no records in the repo).
- Exact Boost version in the Windows SDK.
