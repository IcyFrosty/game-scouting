# Widelands v1.3.1: fork audit notes

Review notes behind `reports/audit-widelands.md`, written before the build: where they say "no build or run", the report has the build and the play session.

Corrections after review (21 Dec 2026):
- Training wheels do not run in 1.3.1. The code is disabled (`#if 0`) in 48 places in 21 files, starting at `logic/game.cc:461`, since 2021, and is still disabled on the development branch. Every line below that treats them as working or as an option is wrong.
- Rebindable shortcuts: about 180 (the 203 entries include 22 range markers).

Source: `builds/widelands`, detached at tag `v1.3.1` (tagged 2026-02-17). The clone also holds refs up to `origin/master` at 2026-12-21, used only for history counts. Licence GPL-2.0-or-later (`COPYING:2`).

Evidence tags: **[V]** = verified (read the file or ran the command), **[I]** = inferred from what was read, **[W]** = web source (URL given). Paths are repo-relative to `builds/widelands`.

---

## A. Size and shape

### Lines of code by language [V]
Command: `git ls-files "*.<ext>" | xargs cat | wc -l` per extension.

| Language | Files | Lines |
|---|---|---|
| C++ `.cc` | 681 | 220,768 |
| C++ `.h` | 723 | 79,352 |
| Lua | 2,461 | 125,694 |
| Python | 102 | 12,649 |
| CMake | 19 | 2,757 |
| Shell | 17 | 2,146 |
| GLSL (`data/shaders/*.vp/.fp`) | 16 | small |

C++ total about 300k lines, of which `src/third_party` is 10.2k (Eris/Lua 5.3.4, tinygettext, libmd, minizip). Lua splits into about 12.8k in tribe unit tables (`data/tribes/initialization/*/units.lua`), 30k in campaigns and scenario maps, 12.3k in `test/`, the rest in unit `init.lua` files, world, scripting and help.

### C++ lines by src/ module [V]
| Module | Files | Lines |
|---|---|---|
| logic (game state, map objects, tribes, players) | 232 | 65,546 |
| wui (in-game windows) | 149 | 37,111 |
| scripting (Lua bindings) | 177 | 32,269 |
| graphic (OpenGL, text renderer) | 128 | 19,942 |
| ui_fsmenu (main menus, add-on manager) | 76 | 19,856 |
| ui_basic (home-made widget toolkit) | 59 | 17,477 |
| economy (flags, roads, routing, requests) | 60 | 15,882 |
| ai | 13 | 15,088 |
| editor | 95 | 13,046 |
| network | 38 | 12,604 |
| third_party | 49 | 10,221 |
| map_io | 70 | 9,376 |
| commands (player commands for the queue) | 116 | 8,537 |
| base | 51 | 5,828 |
| io | 25 | 5,130 |
| game_io | 23 | 2,366 |
| website, sound, notifications, chat | 33 | 4,001 |
| top-level `src/*.cc/h` (wlapplication, main) | - | 5,840 |

### 15 largest source files [V]
`git ls-files -z "src/*.cc" "src/*.h" | xargs -0 wc -l | sort -rn`
1. `src/ai/defaultai.cc` 8,352
2. `src/logic/map_objects/tribes/ship.cc` 3,070 (split into smaller files on master in May 2026, not in 1.3.1)
3. `src/logic/map.cc` 2,779
4. `src/network/gamehost.cc` 2,700
5. `src/logic/player.cc` 2,514
6. `src/ui_fsmenu/addons/manager.cc` 2,430
7. `src/logic/map_objects/tribes/production_program.cc` 2,323
8. `src/wlapplication.cc` 2,275
9. `src/scripting/lua_root.cc` 2,242
10. `src/logic/game.cc` 2,038
11. `src/third_party/minizip/unzip.cc` 2,030
12. `src/wui/interactive_base.cc` 1,964
13. `src/graphic/text/rt_render.cc` 1,950
14. `src/ui_basic/panel.cc` 1,914
15. `src/scripting/lua_game.cc` 1,852

### Module map [V unless marked]
- **logic**: `Game`/`EditorGameBase` own the map, players, object manager and command queue. `logic/map_objects` holds the class tree (`map_object_type.h:30-72`: Bob > Worker > Soldier/Carrier/Ferry, Ship, Critter; Immovable > PlayerImmovable > Flag, Road, Building > ProductionSite > TrainingSite, Warehouse, MilitarySite, Market, ConstructionSite). Descriptions (the "Descr" classes) are loaded from Lua tables. Workers and buildings run small interpreted "programs" (`production_program.cc`, `worker_program.cc`, `immovable_program.cc`).
- **economy**: one `Economy` per connected flag network and ware/worker type. Requests (buildings want X) are matched to supplies (warehouses, wares on flags) in `Economy::balance` (`economy.cc:1370`), routing on the flag graph with A* (`routeastar.cc`, `router.cc`). Ports, ships, ferries and the 1.3 "economy districts" live here too.
- **commands**: every player action is a `Command` subclass queued with a due time (`commands/cmd_queue.h:48`), about 55 command types (build, attack, set ware priority, trade, diplomacy, ship orders).
- **map_io / game_io**: packet-based save format. A map is a zip or directory of packets (terrain, heights, objects, buildings, flags, roads, scripting). A savegame adds game packets (command queue, player economies, AI state, trades). Also loads original Settlers II maps (`map_io/s2map.cc`).
- **graphic**: SDL2 + OpenGL 2.1 (`graphic/gl/initialize.cc:44-45`), GLSL 1.20 shaders (`data/shaders/*.vp:1`), texture atlas, own rich-text renderer (`graphic/text/rt_render.cc`), styles/themes.
- **ui_basic**: home-made widget toolkit (Panel, Window, Box, Button, Table, Dropdown, Tabs) on top of the renderer.
- **wui**: every in-game window (building windows, statistics, messages, encyclopedia, ship window, attack window, diplomacy, market).
- **ui_fsmenu**: full-screen menus: main menu, game setup (single, LAN, internet), campaigns, options, add-on manager with web upload and download.
- **scripting**: Lua 5.3.4 embedded via Eris (`third_party/eris/README.eris`), class binding layer "Luna", modules `wl.game`, `wl.map`, `wl.ui`, `wl.editor`, `wl.Descriptions`; whole Lua state is persisted in savegames with `eris_dump` (`scripting/persistence.cc:248`).
- **network**: host/client lockstep (`gamehost.cc`, `gameclient.cc`), LAN discovery, internet lobby and relay via the widelands.org metaserver (`network/internet_gaming_protocol.h:57`), add-on download client (`net_addons.cc`).
- **ai**: one rule-plus-genetic-weights computer player (`DefaultAI`) in three strengths (normal, weak, very weak) plus "empty" (`ai/defaultai.h:93-116`, `ai/computer_player.cc:39`).
- **editor**: map editor with tools (height, terrain, resources, immovables, players, ports) and a random map generator (`editor/map_generator.cc`).
- **sound**: SDL_mixer wrapper, music playlists, positional effects.
- **io**: layered virtual file system (disk, zip), `g_fs` global.
- **base**: logging, exceptions, time types, i18n, MD5, string helpers, multithreading helpers.
- **website**: command-line tools that export map and encyclopedia data for the website.

---

## B. Build and tooling

- **CMake** min 3.12 (`CMakeLists.txt:1`). C++17 (`CMakeLists.txt:308,390`, `-std=gnu++17` on MinGW, `-std=c++17` otherwise). README claims GCC >= 8 and Clang >= 7 (`README.md:24`). Options: ASan on by default for Debug, TSan, codecheck, website tools, tests, static Windows build (`README.md:101-117`). [V]
- **Required system packages** (`CMakeLists.txt:126-144`): Python3, OpenGL, libpng 1.6, SDL2, SDL2_image, SDL2_mixer, SDL2_ttf, zlib, ICU (uc, dt), GLEW or glbinding; Asio (header only, `utils/download_asio.sh`); gettext/libiconv per README. [V]
- **Licences of dependencies** [I, from known upstream licences, not re-read]: SDL2 family zlib; libpng libpng licence; zlib zlib; ICU Unicode licence; GLEW modified BSD/MIT; glbinding MIT; Asio Boost 1.0; libintl/libiconv LGPL (only matters for the static Windows build, and is compatible with a GPL program). Vendored [V]: Eris + Lua 5.3.4 MIT (`third_party/eris/README.eris`), tinygettext zlib (SuperTux fork, `third_party/README:11-13`), libmd BSD (heavily customised, `third_party/README:17-23`), minizip zlib. Fonts [V]: DejaVu (free licence), Amiri OFL, MicroHei dual Apache-2.0/GPLv3, Culmus, Nakula, and the "Widelands" display font under OFL 1.1 **with Reserved Font Name "Widelands"** (`data/i18n/fonts/Widelands/LICENSE:1-2`).
- **Nothing in the dependency list blocks a commercial release.** The GPL on the game itself is the constraint (section I). One real snag: linking the proprietary Steamworks SDK into a GPL-2.0 binary is not covered by the GPL's system-library exception (`COPYING:162`), and the copyright is spread over about 206 git authors with no CLA (`git shortlog -sn --no-merges origin/master | wc -l` = 206; `CONTRIBUTING.md` has no CLA text). Relicensing or adding a linking exception is not realistic. [I]
- **Risky or ageing dependencies** [V]: Lua is pinned at 5.3.4 inside Eris (`third_party/eris/lua.h:20-22`); Eris is an unmaintained single-author project, and savegames depend on its persistence format. Renderer is OpenGL 2.1 / GLSL 1.20 only: no Vulkan, Metal or GLES path in 1.3.1 (a `3d-rendering-open-gl-es-compat` and an `opengl-performance` branch exist in `git branch -a`). Apple deprecated OpenGL. SDL2, while upstream has a `Migrate_to_SDL3` branch (not merged).
- **CI** (`.github/workflows/`, 14 files) [V]: Linux testsuite matrix on clang 12, 13, 17, 18 and g++ 9, 10, 13, 14 (`build_testsuite.yaml:10-38`), each runs the regression suite under xvfb and downloads savegame test cases (`build_testsuite.yaml:103-105`); macOS, Windows MinGW, Windows MSVC, Windows ARM, AppImage builds; codecheck; clang-tidy (all checks on, 185 suppressions in `.clang-tidy`); vcpkg check; translation sync; Launchpad mirror. AppVeyor builds master for Windows (`appveyor.yml`). On master in Sept to Dec 2026 they dropped MSYS2 32-bit and macOS x86-64 CI (git log subjects). Code is mirrored between Codeberg and GitHub by a bot that also auto-formats (`README.md:136`).
- **Unit tests** [V]: 21 test `.cc` files in `src/*/test`: base (crypto, geometry, math, string, time, utf8), economy (road, routing), AI genetic algorithm, Luna bindings, filesystem, notifications, rich-text rendering. Nothing for production programs, workers, military, save/load round trips, network or UI at unit level.
- **Lua regression tests** [V]: `regression_test.py` runs maps in `test/maps/` (11 test maps). 72 `test_*.lua` scripts: `plain.wmf` 19 (animations, gamespeed, input queues, UI, vision, upgraded workers, garrison), `ship_transportation.wmf` 12, `expedition.wmf` 11, `port_space.wmf` 7, `all_tribes.wmf` 6 (one economy smoke test per tribe plus battle), `market_trading.wmf` 4 (also defines a custom ware, worker and building in Lua), plus Lua API coverage in `lua_testsuite.wmf` (37 modules: fields, players, flags, roads, buildings, messages, objectives) and 9 start/win-condition templates in `test/templates/`. These are smoke and API tests; there is no balance test, no AI-vs-AI outcome test, no desync test beyond replays, no performance benchmark. [V/I]
- **codecheck**: 62 regex rules in `cmake/codecheck/rules` for house style. [V]
- **Release process** [V/I]: versions in `WL_RELEASE` / `NEXT_STABLE_VERSION`; release branches `release-1.0` ... `release-1.3`; pre-release "latest" builds published from CI (`build.yaml:203`, `clean_prerelease.yaml`); Debian packaging in `debian/`, macOS DMG and Windows installer scripts in `utils/macos`, `utils/windows`. Flatpak on Flathub (867 downloads a month, 1.3.1 shown released 2026-02-22) [W: https://flathub.org/apps/org.widelands.Widelands].

---

## C. Project health from git history

All on `origin/master`, commits without merges. Bots = "Translations Bot", "Bunny Bot". [V]

| Year | Commits | Human commits |
|---|---|---|
| 2020 | 723 | 719 |
| 2021 | 468 | 395 |
| 2022 | 422 | 289 |
| 2023 | 412 | 221 |
| 2024 | 431 | 164 |
| 2025 | 334 | 119 |
| 2026 (to 21 Dec) | 174 | 76 |

Command: `git log origin/master --no-merges --since=Y-01-01 --until=Y-12-31 --format=%an | grep -vi bot | wc -l`.

- Human commit volume fell by about 90 percent from 2020 to 2026. Commits on master are squash-merged PRs (subjects end in "(CB #nnnn / GH #nnnn)"), so this is roughly the number of merged PRs. [V/I]
- **Last 12 months** (since 2025-12-21): 81 human commits by 16 people. Authors with 10 or more: 2 humans (the lead developer 34 + 1 under an alias = 35; a second developer 11) plus the translations bot (105). Top 3 humans (35 + 11 + 9) = 55 of 81 = 68 percent. [V]
- **Last 5 years**: 882 human commits; one developer (both aliases) has 520 = 59 percent; top 3 = 706 = 80 percent. [V]
- Monthly human commits in 2026: 8, 10, 5, 12, 7, 10, 0, 3, 10, 2, 4, 4. Recent work is mostly CI fixes, build fixes and UI sizing, with one gameplay change (trainingsite redesign, 2026-12-14). [V]
- **Releases**: 1.0 2021-06-14, 1.1 2022-10-22, 1.2 2024-03-28, 1.2.1 2024-11-12, 1.3 2025-12-18, 1.3.1 2026-02-17. Majors every 16 to 21 months, slowing. [V]
- **Bus factor is 1.** Most features of the last five years (add-ons, naval warfare, garrisons, markets, UI plugins, UI scaling) come from one person. [I from the shares above and commit subjects]

**Meaning for a fork**: upstream is alive but thin and shrinking. Pulling fixes is possible because changes are small and well-labelled, but the moment the fork renames units, strings and assets, every upstream data change conflicts. Upstream is also mid-refactor on master (ship.cc split, UI scaling, trainingsite redesign) after 1.3.1, so the fork base choice (tag vs master) matters. Plan to own the code and cherry-pick only engine fixes. [I]

---

## D. Architecture

- **Game loop and command queue** [V]: `CmdQueue` (`commands/cmd_queue.h:48-96`) is a time-bucketed priority queue; items sort by due time, category, then serial "so that commands will be executed in the same order on all systems" (`cmd_queue.h:56-60`). The logic runs in its own thread (`wlapplication.cc:241-253, 942`), UI on the main thread, with named mutexes (`base/multithreading.h`; 128 `MutexLock` sites). **Deterministic lockstep**: every client simulates the full game; player input becomes commands; MD5 checksums of a "syncstream" are compared (`logic/game.h:68-75, 477-524`, `commands/cmd_net_check_sync.cc`), desyncs are reported (`Game::report_desync`). Replays reuse the same command stream. 95 `float`/`double` uses in logic and economy are a desync risk across compilers [I, not traced].
- **Map and fields** [V]: a 2D array of `Field` (`logic/field.h:59`) on a triangle grid with 6 walking directions (`walkingdir.h`); maps always wrap on both axes (torus, `map.h:760-773`); sizes 64 to 512 per side (`map.h:57-59`); up to 16 players (`graphic/playercolor.h:29`). Terrain types sit on triangles, resources and heights on nodes.
- **Economy and transport** [V]: Settlers II model. Buildings connect to flags, flags to roads; one carrier per road segment, a second carrier animal on busy roads; wares hop flag to flag. Each building's input queue posts `Request`s; `Economy::find_best_supply` scans all supplies linearly with bird's-eye pre-filter, then routes (`economy.cc:739-798`). Production is gated by economy target quantities: e.g. the Barbarian brewery's first action is `"return=skipped unless economy needs beer_strong"` (`data/tribes/buildings/productionsites/barbarians/brewery/init.lua:41`). Carriers have empty buildcost and are spawned by warehouses (`data/tribes/workers/barbarians/carrier/init.lua:13`, `warehouse.cc:974`).
- **Workers and programs** [V]: buildings run named programs made of string actions (`production_program.cc:2189-2234`: return, call, sleep, animate, consume, produce, recruit, callworker, mine, checksoldier, train, playsound, script, construct). Workers have their own action set (`worker_program.cc:80-98`: mine, breed, createware, findobject, findspace, walk, animate, return, plant, createbob, removeobject, repeatsearch, findresources, scout, playsound, construct, terraform, script) and long-running C++ "tasks" (`worker_tasks/*.cc`, 25 files). Workers gain experience and upgrade (`becomes`, `brewer/init.lua:17-18`).
- **Soldiers and military** [V/I]: soldiers have levels in health, attack, defense, evade, trained in training sites; military buildings conquer land; attacks are ordered per enemy building by choosing a number of soldiers (`wui/attack_window.cc`); fights are automatic one-on-one battles (`tribes/battle.cc`). No unit selection, formation or move orders.
- **Seafaring** [V]: ports, shipyards, ships, expeditions to port spaces, ferries and waterways, plus naval warfare "preview" since 1.2 (`Release_Notes.md`), naval invasion (`naval_invasion_base.cc`, `soldier_navalinvasion.cc`). `ship.cc` at 3,070 lines and `shipping_schedule.cc` at 1,764 are the most complex newer code.
- **AI** [V]: `DefaultAI::think` runs every 500 ms game time and picks due tasks from a scheduler pool (`defaultai.cc:229-294`, `1112-1119`). Decisions mix per-building `aihints` from Lua (251 building files carry `aihints`) with hand-written rules and weights tuned by a genetic algorithm stored in `data/ai/ai_input_1..4.wai`. Some tribe knowledge is hard-coded: `if (tribe_->name() == "atlanteans" || tribe_->name() == "amazons")` (`defaultai.cc:1108`, with a TODO to make it configurable), ware names "meat", "fish", "log" (`defaultai.cc:1008-1009, 6088`; `defaultai_warfare.cc:1220`). `construct_building` alone is 884 lines.
- **Save and load** [V]: packets each carry a version; loaders accept a range and throw `UnhandledVersionError` otherwise (`game_io/game_class_packet.cc:35-83`, `map_io/map_buildingdata_packet.cc:64-72`). 603 `kCurrentPacketVersion` uses; 107 explicit version comparisons for old formats. Renamed units are mapped by `descriptions_compatibility_table.cc`. The Lua state is persisted with Eris (`scripting/persistence.cc:248, 288`), so a Lua or Eris upgrade risks breaking old saves. [I]
- **Networking** [V]: host-client lockstep over TCP (Asio). LAN discovery by broadcast (`network_lan_promotion.cc`). Internet play needs the widelands.org metaserver for login and lobby and its relay server (`gamehost.cc:348-353`); hostname hard-coded (`internet_gaming_protocol.h:57`), add-on server too (`net_addons.cc:241`). Metaserver and relay are separate projects not in this repo [I]. A fork must run its own or use Steam networking.
- **Lua layers** [V]: unit definitions (`data/tribes`, `data/world`), tribe assembly (`data/tribes/initialization/<tribe>/units.lua`), starting conditions (8 per tribe), win conditions (8 in `data/scripting/win_conditions`), scenarios and campaigns (coroutines driving objectives and story boxes), training wheels, help and encyclopedia texts, UI scripting (`wl.ui`, used by UI plugins). Lua API: about 251 `METHOD` and 334 property bindings in `src/scripting` (grep count, approximate).
- **Add-ons** [V]: directories `*.wad` in the user folder with categories tribes, world, script, maps, map_generator, campaign, win_condition, starting_condition, ui_plugin, theme (`doc/sphinx/source/add-ons.rst:22, 46-151`). Online add-on server with moderation, ratings and Transifex translations.
- **Clean seams**: unit data in Lua; the program-action dispatch; the command queue; the packet save format; add-on loading. **Tangled**: logic includes UI headers in 14 places, e.g. `logic/game.cc:119-120`, `logic/player.cc:63`, `logic/editor_game_base.h:34`; map objects draw themselves (`virtual void draw` in `bob.h:252`, `immovable.h:103`, `building.h:412`, `ship.h:356`, `soldier.h:279`), so a new renderer means touching every object class; graphic includes logic headers in 19 files; 310 `dynamic_cast` in logic/wui/economy. An upstream `decouple-game-ibase` branch shows they know. [V]

---

## E. Extensibility

### Example 1: new ware, production building and worker, Lua only [V]
Template is the Barbarian brewery.
1. Ware: folder `data/tribes/wares/<ware>/` with `init.lua` calling `wl.Descriptions():new_ware_type{ name, descname, icon, animations }` (`wares/beer/init.lua:5-17`), `register.lua` returning `{ <name> = {} }`, `menu.png`, `idle.png`.
2. Worker: `data/tribes/workers/<tribe>/<worker>/init.lua` with `new_worker_type{ buildcost, experience, becomes, animations, spritesheets walk/walkload }` (`workers/barbarians/brewer/init.lua:5-43`) plus sprite sheets. The brewer folder holds 98 PNGs: 6 directions × walk and walkload × 4 mipmap scales × colour plus player-colour mask, plus idle.
3. Building: `data/tribes/buildings/productionsites/<tribe>/<name>/init.lua` with `new_productionsite_type{ size, working_positions, inputs, programs = { main = { actions = { "return=skipped unless economy needs X", "consume=...", "sleep=...", "animate=...", "produce=X" } } }, aihints }` (`brewery/init.lua:5-49`) and `register.lua`.
4. Register in the tribe: add entries to `wares_order`, `workers_order` and `buildings` in `data/tribes/initialization/<tribe>/units.lua` (e.g. `beer` at line 208, `barbarians_brewery` at 1366) including help texts and default target quantity.
5. Discovery is automatic: `DescriptionManager::register_directory` scans for `register.lua` files (`logic/map_objects/description_manager.cc:74-103`).
6. Give the AI `aihints` or it will treat the building generically.
The same can ship as a "tribes" add-on using `Descriptions.modify_unit` in `postload.lua` (`add-ons.rst:60-68`); the regression test `test/maps/market_trading.wmf/scripting/tribes/custom_ware|custom_worker|custom_building` does exactly this.
**Cost**: no C++, but art: icon, idle animation, building animations at 4 scales with player colour masks.

### Example 2: something that needs C++ [V]
**A new building program action** (say "pay upkeep" or "check season"):
1. Declare `struct ActX : public Action` in `logic/map_objects/tribes/production_program.h` (pattern: `ActRunScript` at `production_program.h:545`).
2. Implement parse and `execute(Game&, ProductionSite&)` in `production_program.cc`.
3. Add an `else if (parseinput.name == "x")` branch to the dispatch chain (`production_program.cc:2189-2234`).
4. If it needs private site state, add a `friend` line to `ProductionSite` (`productionsite.h:345-349`) and save that state in `map_io/map_buildingdata_packet.cc` with a packet version bump (`kCurrentPacketVersionProductionsite = 11`, line 72) plus loading of the old version.
5. Update the RST doc comment and the help generator if the action should show in the encyclopedia.
6. Teach the AI if the action changes economics (`ai/defaultai.cc`).
Worker actions work the same way through the table at `worker_program.cc:80-98` and a file in `worker_programs/`.

**A new map object type** is much heavier: add an enum value in `map_object_type.h:30-72`, Descr and instance classes, `draw()`, Lua bindings in `scripting/map/`, save/load packets in `map_io` (object loader/saver), compatibility handling, UI window in `wui/`, help in the encyclopedia, AI awareness. Expect 10 to 20 files. [I from the structure of `market.cc` and its touch points: `lua_market.cc`, `marketwindow.cc`, `map_buildingdata_packet.cc` market version, `cmd_propose_trade.cc`, `game_player_trades_packet.cc`]

**Escape hatch**: `script=<function>` exists for buildings, workers and immovables (`production_program.cc:1951-1958`, `worker_programs/script.cc:26-30`, `immovable_program.cc:180-187`). It calls a Lua function with the object. Many mechanics can be prototyped with it before writing C++.

### Add-on system: can and cannot [V]
Can: add or modify units of any tribe, add whole tribes, add terrains and critters, scripts run at game start, maps, map generators, campaigns, win and starting conditions, UI plugins (Lua UI), themes, keyboard shortcuts (`add-ons.rst`). Cannot: add C++ behaviour (new action types, object types, UI widgets beyond the Lua UI API), change the economy algorithm, AI internals, renderer, or network. Tribe add-ons are ignored in the editor; random map generator ignores add-ons (`add-ons.rst:79, 172`). Multiplayer requires identical add-on sets (`add-ons.rst:178`).

### Cost of a whole new tribe [V counts, I effort]
Per existing tribe: 40 to 57 buildings and 26 to 37 workers (folder counts), its own `units.lua` of 2,217 to 2,881 lines, 8 starting conditions, help texts, tips file, AI hints. PNG files under the tribe's folders: Amazons 3,434, Atlanteans 1,326, Barbarians 3,286, Empire 1,445, Frisians 5,448. Many PNGs are scale and player-colour variants of one drawing; unique art pieces per tribe are roughly 150 to 250 (inferred from 90 or so units with 1 to 10 animations each).

### Mechanics classification [I unless marked]
| Mechanic | Fit |
|---|---|
| New wares, buildings, workers, production chains, recipes | Data only [V] |
| New starting conditions, win conditions, maps, map generators | Data only [V] |
| Events, quests, objectives, story messages, scripted spawns | Data only, via scenario Lua coroutines and objectives (`data/scripting/objective_utils.lua`, `lua_testsuite.wmf/objectives.lua`) [V] |
| Trade between players | Exists since 1.3 (markets, `cmd_propose_trade.cc`, `carrytradeitem.cc`) [V]; extending it needs C++ |
| Diplomacy (alliances, team changes) | Exists since 1.1, AI handling since 1.2 (`cmd_diplomacy.cc`, `Release_Notes.md`) [V] |
| Tech tree or research | Small to medium C++. No research system exists (no hit for research/technology in src beyond a comment, `warehouse.cc:809`). Could be faked with "allowed buildings" toggled from Lua scripts; a real tree needs player state, saving, UI window, AI |
| Weather and seasons | Medium to large C++. No season or weather system (grep). Terrain is static per triangle; changing it in-game exists via `terraform`, but global seasonal changes need renderer and terrain-affinity changes |
| Upkeep, hunger, happiness, housing | Medium C++. Workers spawn free and do not consume anything outside buildings; no population model |
| Unit-level tactical control | Fights the architecture: soldiers are autonomous workers running tasks; there is no selection, pathing on command, or formation. Lua roadmap still lists "directly control worker's working stack" as unimplemented (`doc/sphinx/source/roadmap.rst:18-19`) |
| Campaign meta-progression across scenarios | Data plus small C++: campaign state is saved (`test_campaign_data.lua` exists); a persistent upgrade layer needs UI |
| Card or deck systems | Medium C++ (new player state, commands for lockstep, UI); can be prototyped with Lua UI plugins and scripts, but any game-state change must go through commands to stay sync-safe |
| Different map topology (square grid, non-wrapping, height levels) | Fights the architecture: triangle grid and wrapping are baked into `Map`, pathfinding, rendering and the editor |
| Roguelite runs, random events | Data mostly (map generator add-ons, scripts); balance tooling missing |

---

## F. Code quality hot spots

- **God classes** [V]: `DefaultAI` 8,352 + 1,557 header lines, one 884-line function. `Ship` 3,070 lines. `Map` 2,779 lines and 353 declarations in `map.h`. `Player` 2,514 lines. `WLApplication` 2,275 lines. `InteractiveBase` 1,964 lines. `Panel` 1,914 lines.
- **Global state** [V]: 20 `extern g_*` globals including `g_gr` (graphics), `g_fs` (file system), `g_sh` (sound), `g_fh` (fonts), `g_image_cache`, `g_animation_manager`, `g_style_manager`, `g_addons` (`grep -oE '^(extern ... g_[a-z_]+)'`). Static soldier prototype in `economy.cc:499`.
- **Memory ownership** [V counts, approximate]: mixed. About 997 `unique_ptr`, 212 `shared_ptr`, about 1,572 `new X` and 213 `delete` in non-third-party C++. The command queue takes raw `Command*` ownership (`cmd_queue.h:79-80`). Map objects are referenced by serial through `ObjectPointer`/`OPtr` rather than pointers. [V]
- **Threading** [V]: logic thread plus UI thread, guarded by named mutexes and a "run this on the initializer thread" note mechanism (`base/multithreading.h:35-96`). Workable but easy to deadlock or race when adding UI that reads game state. ThreadSanitizer option exists. [I]
- **Error handling** [V]: exceptions (1,385 `throw`), `GameDataError` for bad Lua data, 2,426 `assert`, 298 `NEVER_HERE()` markers. Bad unit data fails at load with a message, which is good for modders.
- **Performance paths** [V/I]: economy matching scans all supplies per request (`economy.cc:752`); routing A* on the flag graph; upstream branches `debug-ware-routing-fps`, `ware-routing-speedup`, `ware_routing_tweak`, `anti-congestion` show known pain. Command queue was rewritten for big games (`cmd_queue.h:30-46`). Rendering is OpenGL 2.1 with per-object `draw` calls; `opengl-performance` branch exists. GitHub label "memory & performance": 37 open, 110 total (gh search, 2026-12-21).
- **TODO counts** [V]: TODO 517 in C++ (excluding third_party), 101 in data Lua; FIXME 0; HACK 1; XXX 0. Hot spots: `defaultai.cc` 25, `game.cc` 17, `map_buildingdata_packet.cc` 16, `gamehost.cc` 14, `ship.cc` 13, `gameclient.cc` 12, `scripting/logic.cc` 12.
- **Home-made UI toolkit** [V]: `ui_basic` 17.5k lines plus own rich-text engine `graphic/text` with bidi support. No layout files: every window is built in C++ (`wui/*.cc`, 37k lines). Theming exists (styles, themes add-on). UI scaling was still being added on master in 2026 ("UI Scalable Styled Sizes" commits May and June 2026); 1.3.1's options have no UI scale setting (`ui_fsmenu/options.cc:137-404`, no scale control).

### Five things that would hurt a two-person team most (ranked) [I, grounded in the evidence above]
1. **Every screen is hand-built C++ in a custom toolkit with no UI scale in 1.3.1.** A commercial look and feel, controller or Steam Deck support, and 4K scaling mean rewriting much of `wui` and `ui_basic` (55k lines).
2. **OpenGL 2.1 renderer with objects drawing themselves.** Any visual upgrade (higher resolution art, effects, zoom quality) touches logic classes; macOS long-term risk.
3. **The AI.** 15k lines, one 8k-line file, partly hard-coded to tribe and ware names, tuned by genetic weights. Every new mechanic or tribe needs AI work, and players already call it passive (section H).
4. **Upstream bus factor of one and shrinking commits.** No one to share engine maintenance with; the fork owns everything after day one.
5. **Determinism and save compatibility tax.** Every new state must be saved in versioned packets, be lockstep-safe, and survive Eris persistence; floats in logic and Lua add-ons are desync sources. This slows every feature.

---

## G. UX read from code, data and docs

### Menus and windows [V]
- **Main menu** (`ui_fsmenu/main.cc:380-549`): Single Player (New Game, New Random Game, Campaigns, Tutorials, Load Game, Continue Playing), Multiplayer (Online Game, Online Game Settings, LAN / Direct IP), Editor (New Map, Random Map, Load Map, Continue Editing), Watch Replay, Add-Ons, Options, About, Exit.
- **Game setup** (`launch_spg.cc`, `launch_game.cc`, `mapselect.cc`): pick map from a table, then per player tribe, start condition, AI level, team; win condition dropdown; custom starting positions.
- **Options** (`options.cc:420-424`): tabs Interface, Sound, Saving, New Games, In-Game. Language, window size, autosave, display flags, edge scrolling, "Teach me how to play" (training wheels), keyboard and mouse editor.
- **In-game toolbar** (`wui/interactive_gamebase.cc`, `interactive_player.cc`): Main Menu (sound options, save, load, restart scenario, exit, script console in debug), Show/Hide (building spaces, census, status, soldier levels, buildings, workarea overlaps), Statistics (General, Wares, Buildings, Stock, Soldiers, Seafaring), Objectives, Messages, Diplomacy, Game Speed, Chat, Help (encyclopedia).
- **Building windows**: production site (inputs, priorities, stop, dismantle, upgrade), military site (soldier capacity, preference), training site, warehouse (stock policy), construction site, ship window, fleet options, attack window, market window, economy options window (target quantities), pinned notes, watch windows, minimap.

### First minutes [V/I]
Start with a headquarters full of wares and workers (starting condition `headquarters.lua`). The player places buildings on marked spaces, connects each to a flag with roads, and waits for carriers and builders to walk. Building spaces are hidden until toggled (`Show Building Spaces`, default set in options). Training wheels (6 Lua scripts: welcome, building_spaces, flags, logs, rocks, objectives) run in non-scenario single-player games when enabled (`data/scripting/training_wheels/init.lua:7-10`).

### Tutorials and campaigns [V]
- Tutorials: 4 maps (`data/campaigns/tutorial01_basic_control`, `02_warfare`, `03_seafaring`, `04_economy`), 4,289 Lua lines.
- Campaigns: Barbarians 2 maps, Empire 4, Atlanteans 2, Frisians 5; no Amazon campaign (`data/campaigns/*.wmf`, `campaigns.lua:43-123`). Each campaign introduces one tribe. Plus 2 single-player and 3 multiplayer scenarios in `data/maps/SP_Scenarios`, `MP_Scenarios`; 53 regular maps.
- Upstream issue "Teaching Points List" open since 2020-10-23 (GitHub #4396, gh api).

### Information display [V]
Encyclopedia per tribe (`wui/tribal_encyclopedia.cc`, help Lua in `data/tribes/scripting/help/`), loading-screen tips (`data/txts/tips/*.lua`), messages window with filters (`wui/game_message_menu.cc`), statistics plots, census and status labels above buildings ("Worker missing", "Workers are coming", `units.lua:2619-2629`).

### Controls [V]
203 rebindable shortcuts (`wlapplication_options.h`, `enum class KeyboardShortcut`), fastplace shortcuts (`units.lua:2661-2699`), quick navigation. Game speed: steps of 0.25×, 1× and 10× via modifiers (`interactive_gamebase.cc:63-65, 425-430`), no upper cap in that code.

### Resolution, scaling, accessibility, localisation [V]
Fullscreen, maximised or fixed window sizes (`options.cc:604-631`); map zoom; no UI scale in 1.3.1. Accessibility: one option, "Accessibility mode for tooltips" (`options.cc:179`); no colour-blind mode, text size setting or high contrast (grep). Localisation: 52 locales tracked, 8 at 90 percent or more, 19 at 50 percent or more (`data/i18n/translation_stats.conf`, total 96,708 strings); RTL support exists (bidi).

### Friction points visible in code and data [V/I]
1. **Silent economy stalls.** C++ sends economy messages only for "out of resources", "No Shore" and new warehouses (`productionsite.cc:1211, 1259, 1285`; `warehouse.cc:601-608`). Missing inputs, missing workers or tools, carrier shortages and road jams produce no message; the player has to read status labels or statistics. [V]
2. **Hidden production gating.** Many buildings skip work "unless economy needs X" (`brewery/init.lua:41`) based on target quantities set in a separate economy options window with defaults in `units.lua`. New players see idle buildings without a reason in the main view. [V/I]
3. **Road micro-management.** Every building needs a flag and road; one carrier per segment; busy roads need a second carrier animal (forum confusion about donkeys and busy roads, section H). [V/I]
4. **Slow start by design.** Workers walk everything; default speed 1×; construction requires wares delivered flag by flag. Speed-up to 10× exists, but the reported fix for slow pacing is "play faster", not fewer steps. [I]
5. **Building spaces hidden by default** unless the option is set (`options.cc:305`). [V]
6. **Military is hands-off.** Attack = pick a building and a number of soldiers; no feedback on why an attack failed beyond messages. [V/I]
7. **Thin onboarding.** Tutorials are optional and, per forum, mostly skipped; training wheels exist but are toggled in options. [V/W]

---

## H. What players and reviewers say

Sample bias: Widelands is not on Steam and has almost no press reviews. Sources are the project forum (engaged fans, many former Settlers II players), GitHub issues (developers and testers), Flathub, Wikipedia. The forum blocks automated fetches (Anubis), so forum points below come from search-result snippets, not full threads; treat them as indicative.

- **AI too passive / not challenging** (recurring, at least 4 forum threads in results): "AI difficulty", "weak AI", "Improving the AI", "How AIs are looking at Widelands", "More settings for AI players?" [W: https://www.widelands.org/forum/post/36683/, https://www.widelands.org/forum/post/38657/, https://www.widelands.org/forum/post/32680, https://www.widelands.org/forum/post/40381, https://www.widelands.org/forum/post/42211]. Snippets: the AI never attacked or resisted on custom maps; a player loses interest in the conquest phase; a post says the AI code is not really maintained for lack of developers. GitHub label "ai": 12 open, 104 total.
- **Roads and carriers confuse new players** (recurring, at least 6 threads): "what about no roads?", "What causes a road to get upgraded?", "Carriers management", "More than 2 Carrier per street", "Multiple Carriers Speed Question", "carts for transport" [W: https://www.widelands.org/forum/post/3288, https://widelands.org/forum/post/43672, https://widelands.org/forum/post/39600, https://www.widelands.org/forum/post/37248/, https://www.widelands.org/forum/topic/5447/, https://widelands.org/forum/post/43447].
- **Tutorials skipped, onboarding weak** (recurring): "Honest review and tips ... from an outside person" thread; a reply says nearly everyone skips tutorials; a developer opened the teaching-points issue [W: https://www.widelands.org/forum/post/35041, https://www.widelands.org/forum/post/35576]; GitHub #4396 still open. Threads titled "I suck at this game" and "need some (beginner) help" [W: https://www.widelands.org/forum/post/31915/, https://www.widelands.org/forum/post/33309].
- **Slow pace**: framed as intentional by Wikipedia and Linux press ("slow-paced"), praised by Linux Journal 2009; Jazbina 2022 calls it "unfinished" [W: https://en.wikipedia.org/wiki/Widelands]. No source found that measures how many players quit over the slow start. Not a confirmed recurring complaint in this sample.
- **Graphics dated / simple**: Framasoft 2008 "simple graphics" (via Wikipedia) [W]. One-off in this sample.
- **GitHub issue load** (gh search API, 2026-12-21): 541 open issues, 4,315 closed. By label (open / all): ui 109 / 831, enhancement 219 / 756, crashes or hangs 45 / 462, multiplayer & networking 24 / 211, saveloading & compatibility 17 / 195, economy 40 / 158, memory & performance 37 / 110, ai 12 / 104, accessibility 29 / 94, balancing & gameplay 25 / 94, statistics 8 / 68, tutorials 8 / 62, desync 2 / 28, pathfinding 5 / 15. UI is the largest single category.
- **Reach**: Flathub 867 downloads a month, no ratings shown [W: https://flathub.org/apps/org.widelands.Widelands]. MobyGames 2 ratings (search result snippet, not opened).
- **Not found**: Reddit threads, itch.io comments and Steam reviews did not show up in searches. Late-game tedium and multiplayer quality have no usable sample.

---

## I. Assets and names

### Inventory [V] (`git ls-files data`, by extension and folder)
| Folder | Files | PNG | OGG | Lua | Notes |
|---|---|---|---|---|---|
| data/tribes | 17,416 | 15,893 | 0 | 1,518 | 254 MB |
| data/world | 1,212 | 637 | 3 | 572 | terrains (4 climates), critters, trees, rocks |
| data/campaigns | 672 | 362 | 0 | 137 | story portraits, 15 scenario maps incl. tutorials |
| data/maps | 661 | 66 | 0 | 20 | 53 maps plus 5 scenarios, 33 MB |
| data/images | 346 | 343 | 0 | 0 | UI art, logos, backgrounds |
| data/templates | 80 | 58 | 0 | 2 | UI themes |
| data/music | 32 | 0 | 31 | 0 | 100 MB |
| data/sound | 114 | 0 | 113 | 0 | 3.7 MB |
| data/i18n | 1,804 | 0 | 0 | 2 | 1,664 .po files, 31 TTF, 141 MB |
| data/txts, scripting, shaders, ai | ~85 | | | | |
Total: 17,359 PNG, 147 OGG, 32 JPG, data folder 637 MB.

PNGs per tribe folder: Amazons 3,434, Atlanteans 1,326, Barbarians 3,286, Empire 1,445, Frisians 5,448. Shared: wares 442 (131 wares), tribe immovables 707, ships 222, world 637.

### Licences [V]
- Default for everything: GPL-2.0-or-later (`README.md:16` "Some assets are released under various Creative Commons licenses - see the respective folders").
- Music: GPL-2.0-or-later except 3 tracks CC-BY-SA 3.0 (author named in `data/music/LICENSE.txt`).
- Sounds: `data/sound/wl-sound-docu.csv` documents only about 48 of 113 files: 17 "CC-3" (version and variant not stated), 9 CC0, 6 public domain, 15 blank, and one boar sound with author "UNKNOWN" and licence "personal" from SoundBible (`wl-sound-docu.csv:42`). That boar sound is not safe for a commercial release. The other 65 files have no stated licence beyond the GPL default.
- Fonts: see section B; the "Widelands" font has a Reserved Font Name.
- `data/images/wui/menus/CREDITS.txt`: Lua logo copyright Lua.org.
- Per-asset authorship lives in `data/txts/AUTHORS.lua` / `developers.json`, not per file.

### What must be replaced to sell under a new name [I]
Legally, GPL assets may be sold if the GPL is honoured. Practically, a new brand needs: all tribe art (about 14,900 PNG files under tribe folders, far fewer unique drawings), ware icons (442), UI art (343), campaign portraits (362), logos and splash, the Widelands display font (or keep it unmodified, but its name stays Widelands), the unclear-licence sounds, and all names and lore text (tribe names Barbarians, Empire, Atlanteans, Frisians, Amazons are generic words; the in-game texts, campaign stories and help are Widelands-written GPL text). World terrains and critters could stay. Settlers is Ubisoft's mark; do not reference it in marketing. Whether "Widelands" is a registered trademark was not checked.

### What GPL-2.0-or-later requires of a commercial fork [V from `COPYING`]
- Selling is allowed: "You may charge a fee for the physical act of transferring a copy" (`COPYING:87`), and GPL software is sold on Steam in practice [I].
- Binary distribution must be accompanied by complete corresponding source or a written offer (`COPYING:138`), including build scripts; all modifications are GPL too.
- No further restrictions on recipients (`COPYING:192-193`): buyers may redistribute the game, including the data you add if it is part of the GPL work. Assets under separate licences (e.g. CC-BY-SA music) keep their own terms; new original art can be kept under a separate non-free licence only if it is a separate work, which is legally contested for game data [I].
- Proprietary SDKs (Steamworks, console SDKs) linked into the binary conflict with GPL-2.0 (system library exception `COPYING:162` covers OS components, not Steamworks) [I]. Relicensing would need consent from all copyright holders (206 git authors, no CLA).

---

## J. Feature gaps against commercial peers (facts only)

Peer facts with [W] are from store pages fetched today; others are general knowledge [I] and not re-checked.

| System | Widelands 1.3.1 | Peers that have it |
|---|---|---|
| Research or tech unlocks | None [V] | Pioneers of Pagonia "unlock new technologies" [W: https://store.steampowered.com/app/2155180/Pioneers_of_Pagonia/]; Northgard lore/knowledge [I]; Anno 1404 population tiers unlock buildings [I] |
| Seasons, weather, environmental pressure | None [V] | Northgard harsh winters [W: https://store.steampowered.com/app/466560/Northgard/]; Against the Storm storms and changing weather [W: https://store.steampowered.com/app/1336490/Against_the_Storm/] |
| Population needs, housing, happiness | None; workers spawn free [V] | Against the Storm race needs (housing, food, luxuries) [W]; Anno 1404 resident needs [I] |
| Meta-progression across runs | None beyond campaign unlock [V] | Against the Storm city upgrades carried between runs [W] |
| Optional objectives with rewards in free play | Only in scripted scenarios [V] | Against the Storm optional objectives for boons [W] |
| Procedural maps | Random map generator exists [V] | Pagonia procedurally generated islands [W] |
| Neutral factions, quests from NPC tribes | Not in free play; scenario scripting only [V] | Pagonia quests and trade with scattered tribes [W] |
| Non-player threats (bandits, monsters) | Critters only, no hostile neutrals in free play [I] | Pagonia bandits, Scavs, mythical beings [W]; Northgard creatures [I] |
| Tactical combat control | None [V] | New Allies direct unit control [I]; Pagonia "fight tactically" [W] |
| Multiple victory types | 8 win conditions incl. territorial, collectors, artifacts [V] | Northgard conquest, fame, lore, trade [W] |
| Co-op multiplayer with drop-in saves | Lockstep MP with saves; internet via widelands.org [V] | Pagonia co-op up to 4 with MP saves [W] |
| Trade and diplomacy | Markets (1.3) and diplomacy (1.1) [V] | Anno trade routes [I]; Northgard trade victory [W] |
| Modern UI scaling, controller support | Not in 1.3.1 [V] | Most commercial peers [I] |
| Economy transparency (bottleneck alerts) | No stall messages [V] | Pagonia advertises visible chains and bottlenecks [W] |
| Story campaign with voice and cutscenes | Text campaigns for 4 of 5 tribes [V] | Pagonia, New Allies, Northgard [W/I] |
| Content scale | 5 tribes, 40 to 57 buildings each, 131 wares [V] | Pagonia 60+ building types, 100+ commodities [W] |

Commercial review signals for context [W]: Against the Storm 95 percent of 19,572; Northgard 84 percent of 23,362; Pioneers of Pagonia 73 percent of 1,457 (same URLs as above).

---

## K. Top risks, open questions, not checked

### Top risks
1. **Licence**: GPL-2.0 forces open source of the whole game and blocks proprietary SDK linking; buyers may redistribute. This shapes the business model more than any code issue. [V/I]
2. **UI rewrite cost**: 55k lines of hand-built UI with no scaling in 1.3.1; UI is also the top GitHub issue category. [V]
3. **Upstream fading**: human commits down about 90 percent since 2020, bus factor 1. [V]
4. **Renderer age**: OpenGL 2.1, objects draw themselves. [V]
5. **AI quality and coupling**: weak reputation, hard-coded tribe logic, needed for any single-player product. [V/W]
6. **Sound licence gaps**: one sound with a personal-use licence, 65 undocumented. [V]
7. **Online services**: metaserver, relay and add-on server are widelands.org services not in this repo. [V/I]

### Open questions
- Fork from tag v1.3.1 or from master (which has UI scaling and the ship.cc split)?
- Is Steam networking or Steam Deck support needed on day one (Steamworks vs GPL)?
- How much of the tribe content to keep as placeholder while new art is made?
- Would upstream accept generic engine refactors (decoupling logic and UI) so the fork can keep pulling?

### Not checked
- No build or run: performance, frame rate on large maps, memory, crash rate, and how the game actually feels were not measured.
- Determinism of float code in logic (95 uses) not traced.
- Metaserver and relay source, hosting cost, protocol licence.
- Exact licences of system libraries as shipped (read from upstream knowledge, not from files).
- Trademark status of "Widelands" and the tribe names.
- Full forum threads (blocked by Anubis), Reddit, itch.io, Steam discussions: no direct reads.
- Contents of each tutorial and campaign script beyond names and the stated tribe each introduces.
- Per-file authorship of art (`data/txts/AUTHORS.lua` not parsed).
- Settlers II History Edition, The Settlers: New Allies and Anno 1404 feature lists were not fetched; table rows marked [I].
- Old file contents and diffs from git history (forbidden in this clone).
