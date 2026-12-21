# Unciv 5.0.8: source audit for a commercial fork

Review notes behind `reports/audit-unciv.md`, written before the build: where they say "nothing was built or run", the report has the build and the play session.

Corrections after review (21 Dec 2026):
- "71 tooltip calls" counts import lines and definitions too. About 40 places add a tooltip, and controls with a key binding get one automatically.
- A renamed object does not break an old save: missing references are removed on load (`GameInfo.kt:785`, `BackwardCompatibility.kt`), so it silently drops out.
- The access token in `DropBox.kt` is not on line 18; it sits further down in that file.
- Upstream does add mechanics that Civilization V lacks as modding hooks (`README.md:76-78`).

Source: `builds/unciv`, git tag 5.0.8 (commit 973cec3, 20 Dec 2026), Kotlin + LibGDX, MPL-2.0.
Audit date: 21 Dec 2026. Read-only; nothing was built or run. All paths are repo-relative.
Markers: **[V]** = verified (read in the code, docs or command output). **[I]** = inferred (reasoned from what was read, not tested).

## Bottom line

Unciv is a mature, actively maintained, well-tested Civ V clone with a strong data-driven modding layer. For a fork that keeps the Civ V turn structure and swaps content, it is a good base: a new ruleset can be built as data only. For a fork that wants to be a *different* game (new map topology, tactical battles, real-time pieces, a new economy layer, meta-progression), it fights you: game logic and UI are tangled, the game state is one big mutable object graph, and upstream's stated scope is "if it's in Civ V, yes; otherwise no" (README.md:74-78), so none of your new mechanics will ever come from upstream. Steam already refused to host Unciv itself (README.md:70-72). The art can all be replaced and its licences allow commercial use with attribution; the text (leader dialogue, quotes, names) is Civ V's and must all go.

---

## A. Size and shape

Command: `git ls-files <module> | grep '\.<ext>$' | xargs cat | wc -l` per module **[V]**.

| Module | Kotlin files | Kotlin lines | Other |
|---|---|---|---|
| core | 686 | 139,730 | 1 Java file (1,473 lines, `TextureArraySpriteBatch.java`, CC0) |
| tests | 123 | 23,430 | |
| desktop | 17 | 1,833 | |
| android | 9 | 1,391 | 53 JSON files (2,508 lines, mostly Android metadata) |
| web (TeaVM, opt-in) | 9 | 1,154 | 2 Java files, 10 Gradle scripts |
| server | 1 | 517 | |
| buildSrc | 2 | 142 | |

Core by package **[V]**: `ui` 61,217 lines (342 files), `logic` 55,271, `models` 20,579, `view` 1,896, `utils` 1,320.

Total tracked files: 4,307 (`git ls-files | wc -l`). Most non-code files are art: 2,439 PNGs in `android/Images.*` folders.

15 largest source files **[V]** (`xargs wc -l | sort -rn`):

| Lines | File |
|---|---|
| 1505 | core/src/com/unciv/models/ruleset/unique/UniqueTriggerActivation.kt |
| 1473 | core/src/com/unciv/ui/screens/basescreen/TextureArraySpriteBatch.java |
| 1379 | core/src/com/unciv/logic/civilization/Civilization.kt |
| 1282 | core/src/com/unciv/logic/map/tile/Tile.kt |
| 1247 | core/src/com/unciv/logic/map/mapunit/MapUnit.kt |
| 1230 | core/src/com/unciv/models/ruleset/unique/UniqueType.kt |
| 1192 | tests/src/com/unciv/logic/TranslationTests.kt |
| 1183 | core/src/com/unciv/logic/city/CityConstructions.kt |
| 1119 | tests/src/com/unciv/uniques/GlobalUniquesTests.kt |
| 1116 | core/src/com/unciv/logic/multiplayer/apiv2/EndpointImplementations.kt |
| 1105 | core/src/com/unciv/logic/map/mapunit/movement/UnitMovement.kt |
| 990 | core/src/com/unciv/logic/civilization/diplomacy/DiplomacyManager.kt |
| 977 | core/src/com/unciv/logic/civilization/diplomacy/CityStateFunctions.kt |
| 972 | core/src/com/unciv/logic/GameInfo.kt |
| 932 | core/src/com/unciv/logic/map/TileMap.kt |

No single file is catastrophic (largest about 1,500 lines). The weight is spread, which is good for reading and bad for "where does X live": mechanics are smeared across managers.

Module map **[V]**:
- **core**: everything platform-independent. `logic/` holds game state (GameInfo, Civilization, City, Tile, MapUnit), turn processing, battle, AI (`logic/automation`, 8,560 lines), map generation, saves, multiplayer clients. `models/` holds the ruleset classes loaded from JSON and the "uniques" system. `ui/` is the whole scene2d interface (204 screen files). `view/` is a new read-only facade layer started 28 Jul 2026 (see D).
- **android**: the Android launcher (9 Kotlin files) but also, importantly, **all game assets**: `android/assets` (JSON rulesets, translations, sounds, atlases) and `android/Images.*` (source PNGs packed into atlases by `buildSrc`). Desktop builds read from here.
- **desktop**: LWJGL3 launcher, system font loading via AWT, Discord rich presence, Windows turn notifier, doc writers (`UniqueDocsWriter.kt`), packr packaging.
- **server**: `UncivServer.kt`, a 517-line Ktor file store for multiplayer saves.
- **tests**: JUnit 4 tests with a headless Gdx runner (`tests/src/com/unciv/testing/GdxTestRunner.kt`).
- **web**: TeaVM browser build, opt-in via `-Pweb` (`settings.gradle.kts`), announced in 5.0.0 changelog ("Web version of Unciv!", changelog.md:149).
- **buildSrc**: texture packer (`AndroidImagePacker.kt`) and version constants (`BuildConfig.kt:6-7`, appVersion 5.0.8, code 1293).

## B. Build and tooling

- **Gradle**: 9.4.1 wrapper (`gradle/wrapper/gradle-wrapper.properties`), Kotlin 2.4.20, AGP 9.2.0, version catalog in `gradle/libs.versions.toml` **[V]**. Android module is only included if an Android SDK is found (`settings.gradle.kts`, `getSdkPath`) **[V]**.
- **JDK**: CI uses Temurin 21 (`.github/workflows/buildAndTest.yml`); `build.gradle.kts` pins `sourceCompatibility = JavaVersion.VERSION_21`. Desktop releases bundle an Adoptium JRE 21 via packr 4.0.0 (`desktop/build.gradle.kts:34-37,110`) **[V]**. JVM heap for players: `Xmx4G` (`desktop/build.gradle.kts:192`) **[V]**.
- **Dependencies and licences** (versions **[V]** from libs.versions.toml; licences from the projects' own repos, my knowledge unless a URL is given **[I]**):

| Dependency | Version | Licence | Commercial issue? |
|---|---|---|---|
| LibGDX (core, lwjgl3, android, headless, tools) | 1.14.2 | Apache-2.0 | No |
| Kotlin stdlib, reflect, coroutines, serialization | 2.4.20 / 1.10.2 | Apache-2.0 | No |
| Ktor client and server | 3.5.2 | Apache-2.0 | No |
| JNA, jna-platform | 5.19.1 | LGPL-2.1 or Apache-2.0 (dual) | No, take Apache |
| logback-classic (server only) | 1.5.21 | EPL-1.0 or LGPL-2.1 | Server only; fine |
| clikt (server) | 5.0.3 | Apache-2.0 | No |
| java-discord-rpc (jitpack) | v2.0.1 | Apache-2.0 | Old, unmaintained wrapper, pulled from jitpack.io; replace or drop |
| androidx collection/core/work, desugar | various | Apache-2.0 | No |
| purity plugin + annotations (by the Unciv maintainer) | 1.10.4 | Apache-2.0 (the maintainer's own repository) | Runtime annotations ship in core; single-maintainer tool in your build |
| detekt | 1.23.8 | Apache-2.0 | No |
| JUnit 4.13.2, Mockito 5.20 | test | EPL-1.0 / MIT | Test only |

  Verdict: nothing in the code dependencies blocks commercial sale **[I]**. The restrictions are in assets and names (section I), not libraries.
- **CI workflows** (`.github/workflows`, 13 workflow files) **[V]**: `buildAndTest.yml` (every push and PR: `./gradlew classes` then `./gradlew check`), `buildAndDeploy.yml` (on tags: jar, server jar, signed APK/AAB to Google Play, packr zips, Windows MSI via WiX), `detektAnalysis.yml`, `androidBuild.yml`, `buildMultiplatform.yml`, `web.yml`, `dockerPublish.yml`, `mkdocs.yml`, `uncivbot.yml`, `conflicts.yml`, `stale-issues-and-prs.yaml`, `commentTestFailures.yml`. Steam has no pipeline (no Steamworks code anywhere; grep for "steam" in core/desktop only hits comments and tech names) **[V]**.
- **Tests** **[V]**: 950 `@Test` annotations in 123 files. Coverage is strong on rules: `tests/src/com/unciv/uniques/` (GlobalUniquesTests 1,119 lines, ruleset validator, deprecated uniques, expressions, event trigger loops), `logic/civilization` 16 files, `logic/map` 15, `logic/city` 7, `logic/battle` 5, serialization and save-load, translations (1,192 lines). Weak or absent: AI (3 test files for 28 automation source files and 8,560 lines), UI (11 test files for 342 UI files; screens and flows are untested), multiplayer (1 test file for 26 source files, 5,149 lines). `NextTurnLatencyTest.kt` is a manual benchmark that silently skips in CI (its own header, lines 5-27).
- **Lint/static analysis** **[V]**: detekt with two configs (`detekt-errors.yml`, `detekt-warnings.yml`), run on PRs to master. A custom "purity" compiler plugin checks `@Readonly`/`@Pure` annotations (2,331 annotations in core). This is unusual and good, but it is the maintainer's own tool.
- **Release process** **[V]** (`docs/Developers/From-code-to-deployment.md`): maintainer comments "prepare version" on a translation PR, bumps version, runs translation generation locally, tags; the tag triggers GitHub release, itch.io push via Butler, Google Play 10% rollout, Discord webhook; F-Droid builds from the tag. Collaborators can trigger patch releases.

## C. Project health from git history

The clone is not shallow (`git rev-parse --is-shallow-repository` = false), 14,123 commits total **[V]**.

Commits per year (`git log --since/--until | wc -l`) **[V]**:

| Year | Commits |
|---|---|
| 2021 | 1,849 |
| 2022 | 1,481 |
| 2023 | 1,855 |
| 2024 | 1,521 |
| 2025 | 1,279 |
| 2026 (to 20 Dec) | 1,510 |

Last 12 months (since 21 Dec 2025, `git shortlog -sn`): 1,539 commits. 15 author names with 10+ commits **[V]**. Two author names (743 and 112) are the same maintainer, so really **14 people** with 10+ commits **[I]**.

- Maintainer share, last 12 months: 855 / 1,539 = **55.6%**. Top 3 people (maintainer 855, then 195 and 77) = 1,127 / 1,539 = **73.2%** **[V]** (arithmetic on shortlog output).
- All time: maintainer 6,018 + 2,508 = 8,526 / 14,123 = **60.4%**; 341 author names total **[V]**.
- Bus factor: 1. One person writes over half the code and is the only one who runs releases (deploy doc above) **[V]**.
- Release cadence: tags per year 159 (2020), 156, 142, 190, 159, 109 (2025), 103 (2026) **[V]**. Recently 5.0.0 to 5.0.8 in 5 weeks (12 Nov to 20 Dec 2026). About 2 releases a week.

What this means for a fork **[I]**:
- Upstream is healthy and fast. That is the problem: about 1,500 commits a year land on master, many touching the same core files a fork would change (Civilization.kt, Tile.kt, MapUnit.kt, UniqueType.kt, UI screens).
- A large refactor is in flight: the `view/` facade layer (183 commits touching `core/src/com/unciv/view` since June 2026, first commit 28 Jul 2026). Only 83 of 342 UI files import `com.unciv.view`, while 147 still import `com.unciv.logic` directly. Any fork that edits UI or AI code now will merge against a moving target for months.
- Pulling upstream is realistic only if Kotlin changes stay small and in new files, and the fork's content lives in its own base-ruleset folder (upstream's Civ V JSON can then be ignored). Once the fork changes core types (Stat enum, map topology, combat), expect to stop merging within months and cherry-pick fixes instead.
- Upstream will not accept non-Civ V features (README.md:74-88), so all new mechanics are fork-only maintenance.

## D. Architecture

**Game state model** **[V]**: `GameInfo` is the root and the save (`core/src/com/unciv/logic/GameInfo.kt:103`). It holds `civilizations`, `tileMap`, `barbarians`, `religions`, `gameParameters` and so on. Each `Civilization` owns managers (tech, policy, diplomacy, religion, espionage, great people). Each `Tile` holds terrain names and units. Ruleset objects are referenced **by name string** and resolved at runtime (`docs/Developers/Project-structure-and-major-classes.md:112-130`). Back-references (unit to civ, city to tile, object to ruleset) are `@Transient` fields rebuilt by `setTransients()` after load (`docs/Developers/Saved-games-and-transients.md`; `GameInfo.kt:749`). There are 189 `@Transient` and 140 `lateinit` fields in core **[V]**. The whole tree is reachable from everywhere, by design: "the tree can be traversed in-code in all directions, and frequently is" (Project-structure doc, line 62).

**Turn loop** **[V]**: `WorldScreen.nextTurn()` (`core/src/com/unciv/ui/screens/worldscreen/WorldScreen.kt:598-614`) clones the whole GameInfo on a background thread, calls `setTransients()` on the clone, then `gameInfoClone.nextTurn()`. `GameInfo.nextTurn` (`GameInfo.kt:424-538`) loops civs in order: end the human's turn, then for each AI `TurnManager.startTurn`, `automateTurn`, `endTurn`, until the next human. AI civs run **serially on one thread** (no parallelism found in `logic`; only the Github client uses `async`) **[V]**. After the turn the clone replaces the shown game.

**Save format** **[V]**: LibGDX reflection-based JSON of GameInfo, gzip-compressed and Base64-encoded (`core/src/com/unciv/logic/files/UncivFiles.kt:490-496`, `FileConversions.kt:15-21`). Compatibility number 4 (`core/src/com/unciv/logic/Versioning.kt:47`). Rules for serializable classes are strict and easy to break (no interfaces as field types, string map keys, mark lazies transient: `GameInfo.kt:56-84`). Because ruleset objects are saved by name, renaming any unit/building/tech breaks old saves **[I]**.

**AI/automation** **[V]**: `core/src/com/unciv/logic/automation`, 8,560 lines: `NextTurnAutomation.kt` (772), `WorkerAutomation.kt` (715), `UnitAutomation.kt` (704), `DiplomacyAutomation.kt` (648), `ReligionAutomation.kt`, `ConstructionAutomation.kt`, war-planning files. It is hand-written heuristics per system. AI "difficulty" is resource bonuses, not smarter play: Deity gives the AI half-cost units and buildings, 4 free techs and 6 extra starting units, and sets `aiDifficultyLevel` to "Chieftain" (`android/assets/jsons/Civ V - Gods & Kings/Difficulties.json:213-235`). Every new mechanic needs new AI code or the AI ignores it **[I]**; some uniques carry AI weight hints ("[relativeAmount]% weight to this choice for AI decisions", docs/Modders/uniques.md:1366).

**Multiplayer** **[V]**: asynchronous play by uploading the whole save after each turn (`docs/Other/Multiplayer.md:3`, `WorldScreen.kt:616-623`). No real-time, no server authority, no anti-cheat: the client computes the turn and uploads it **[I from code]**. Backends:
- The default server in settings is **`https://uncivserver.xyz`**, a third-party community server not run by the project (`core/src/com/unciv/models/metadata/GameSettings.kt:431`, `core/src/com/unciv/Constants.kt:119`; the doc calls it unofficial and says it may lose saves or collect data, `docs/Other/Multiplayer.md:63-67`).
- A Dropbox backend with a **hard-coded bearer token in source** (`core/src/com/unciv/logic/multiplayer/storage/DropBox.kt:18`).
- The bundled `server/` (simple HTTP file storage) and an "APIv2" client (`logic/multiplayer/apiv2`, about 2,700 lines with websockets and chat) that is only reached through version detection (`ApiVersion.kt:69-90`) and a file-storage emulator.
A commercial fork must run its own backend and remove the Dropbox token and the third-party default **[I]**.

**UI layer** **[V]**: LibGDX scene2d. `UncivGame` holds a screen stack; screens are `BaseScreen` subclasses. Virtual stage size comes from `ScreenSize` (630x420 up to 2560x1707; `GameSettings.kt:349-362`). Map rendering batches tile layers across the whole map to reduce texture swaps; atlases are capped at 2048x2048 for old phone GPUs (`docs/Developers/Map-rendering.md`; `buildSrc/src/main/kotlin/AndroidImagePacker.kt`).

**Ruleset loading** **[V]**: `Ruleset.load(folderHandle)` reads each JSON file listed in the `RulesetFile` enum into name-keyed maps (`core/src/com/unciv/models/ruleset/Ruleset.kt:51-80, 495-561`). Base rulesets and mods are merged via `Ruleset.add()` (line 234) and cached in the global `RulesetCache` object (`RulesetCache.kt:20`). Base-ruleset mods replace everything (`docs/Modders/Mods.md:16,39`). JSON is LibGDX's lenient dialect with comments (Tutorials.json fails a strict JSON parser) **[V]**.

**Clean seams** **[V]**:
- Ruleset as data: objects, uniques, conditionals, triggers, events with choices, all validated by `RulesetValidator`/`UniqueValidator` with "did you mean" hints (`UniqueValidator.kt:255,472`).
- Uniques: one enum (`UniqueType.kt`, about 645 entries) and a text-to-type map (`UniqueType.kt:1228`; `Unique.kt:25`).
- Tilesets, unit sets and UI skins are pluggable by folder (`docs/Modders/Creating-a-custom-tileset.md`, `Creating-a-UI-skin.md`).
- Platform layer (desktop/android/web launchers) is thin.

**Tangled** **[V]**:
- Game logic calls the UI and the local user's settings: 93 uses of the global `UncivGame.Current` in 35 `logic` files; 62 `logic` files import from `com.unciv.ui`. Examples: `GameInfo.nextTurn` reaches into `UncivGame.Current.worldScreen` and `musicController` (`GameInfo.kt:489-501, 526-530`); `Battle.kt:656` decides whether to notify about promotions from the local player's settings; `Battle.kt:723` branches on the local autoplay UI state; `Nuke.kt` imports `BattleTable` from the UI.
- Game rules read local, per-device data: the conditional `<if tutorial [x] is completed>` is evaluated against `UncivGame.Current.settings.tutorialTasksCompleted` (`core/src/com/unciv/models/ruleset/unique/Conditionals.kt:123`). In multiplayer two devices can evaluate the same rule differently **[I]**.
- Logic writes settings files from the turn thread: `Tile.kt:1132`, `Battle.kt:729`, `UnitActionsFromUniques.kt:59` call `addCompletedTutorialTask`, which calls `save()` (`GameSettings.kt:255-259`) **[V]**.

## E. Extensibility (key section)

### Example 1: a new unit with an existing ability, JSON only **[V]**

1. Add an entry to `Units.json` of the base ruleset, e.g. copy the Warrior block (`android/assets/jsons/Civ V - Gods & Kings/Units.json:37-49`: name, unitType, movement, strength, cost, requiredTech, upgradesTo, uniques, attackSound, civilopediaText) and add `"uniques": ["Unit will heal every turn, even if it performs an action"]`.
2. Load: `Ruleset.load` reads Units.json into `units` (`Ruleset.kt:557-558`).
3. Parse: each string becomes a `Unique`; its placeholder text (brackets stripped) is looked up in `UniqueType.uniqueTypeMap` (`Unique.kt:22-25`, `UniqueType.kt:1228`). This string matches `HealsEvenAfterAction` (`UniqueType.kt:510`).
4. Effect: `UnitTurnManager.endTurn` heals if `unit.hasUnique(UniqueType.HealsEvenAfterAction)` (`core/src/com/unciv/logic/map/mapunit/UnitTurnManager.kt:33`). The AI already knows it (`UnitAutomation.kt:371,439`, `AirUnitAutomation.kt:45`).
5. Art: the UI looks for `UnitIcons/<unit name>` in the atlas (`core/src/com/unciv/ui/images/ImageGetter.kt:273-275`) plus tileset unit sprites by name; images are packed from `Images` folders by `AndroidImagePacker` (mods get the same treatment).
6. Text: Civilopedia entry is generated from the object; the English name is the translation key, so every other language needs a new line.
7. Validation: a typo in the unique string is reported by the mod checker; at runtime an unknown string simply has `type == null` and does nothing **[I from Unique.kt:25-26]**.

Cost: minutes per object plus art. No Kotlin. This is Unciv's real strength.

### Example 2: a new kind of ability that needs Kotlin **[V for the steps, I for effort]**

Say "at turn end, heal adjacent friendly units by [amount]".
1. Add an enum entry in `core/src/com/unciv/models/ruleset/unique/UniqueType.kt` with its text template and targets, like `HealsEvenAfterAction("Unit will heal every turn, even if it performs an action", UniqueTarget.Unit)` at line 510. If it needs a new parameter kind, add it in `UniqueParameterType.kt`.
2. Implement it where the mechanic happens, e.g. in `UnitTurnManager.endTurn` (`UnitTurnManager.kt:10-60`), using `unit.getMatchingUniques(UniqueType.X)`. If it is a one-shot effect instead, add a branch to the 66-branch `when (unique.type)` in `UniqueTriggerActivation.kt:117` onward; then it works automatically with every trigger condition (on founding a city, on turn end, etc.).
3. Teach the AI to value it in `logic/automation/...` (otherwise AI never uses it well).
4. Regenerate docs: `UniqueDocsWriter` runs when the desktop app starts from source, not from a JAR (`desktop/src/com/unciv/app/desktop/DesktopLauncher.kt:140-143`). Translation template is generated by the translation tooling.
5. Add a test in `tests/src/com/unciv/uniques/`.

Cost: a few hours to a day for a simple rule. The pattern is consistent and well-trodden; about 645 unique types exist as working examples.

### What kind of mechanic needs what

| Mechanic | Effort | Evidence / reason |
|---|---|---|
| New units, buildings, techs, policies, nations, terrains, resources, promotions, wonders, religions/beliefs, victory types, difficulty levels, game speeds | Data only | RulesetFile enum (`Ruleset.kt:51-80`); docs/Modders/Mod-file-structure |
| Whole new setting (fantasy, sci-fi) with its own tech tree | Data only as a base-ruleset mod, if it keeps Civ V structure | `docs/Modders/Mods.md:16,39`; template repo linked there |
| Events with player choices, narrative popups, one-off effects | Data only | Events.json, `presentation` None/Alert/Floating, `choices` (`docs/Modders/Mod-file-structure/5-Miscellaneous-JSON-files.md:138-147`); "Triggers a [event] event" (uniques.md:243) |
| City-state quests | Data plus code for new quest kinds | Quests.json exists; quest logic in `logic/civilization/managers/quests` |
| Stockpiled custom resources (e.g. mana, influence) | Mostly data | "Instantly provides/consumes [amount] [stockpiledResource]" (uniques.md:121-126) |
| Scenarios with fixed maps | Data | docs/Modders/Scenarios.md |
| New unique effects (abilities, modifiers) | Small code | Example 2 |
| New yield type (a 8th "stat" next to Food, Production, Gold, Science, Culture, Happiness, Faith) | Large code | `Stat` is a Kotlin enum with fixed members (`core/src/com/unciv/models/stats/Stat.kt:12-24`); `Stats` has hard fields (`Stats.kt:15-17`); 187 direct `Stat.X` references |
| New economy layer (population classes, trade goods market, logistics) | Large code, plus AI and UI | No such model in GameInfo; would touch Civilization, City, CityStats, automation, overview screens |
| Different map topology (squares, regions, multiple layers/planes) | Fights the architecture | Hex coordinates in 60 files, `HexMath.` 44 calls in 23 files, 89 `.neighbors` uses; renderer assumes hex tiles; only map *shapes* are configurable (`logic/map/MapParameters.kt:10-16`) |
| Tactical battles (separate battle map) | Fights the architecture | Combat is instant resolution in `logic/battle/Battle.kt` and `BattleDamage.kt`; no sub-game state or screen |
| Real-time elements | Fights the architecture | Whole-state clone per turn, serial AI, async multiplayer by full-save upload (section D) |
| Card or deck systems | Large code | No card/deck model; events with choices are the closest building block |
| Characters/dynasties (Old World style) | Large code | Great People are units; no character model |
| Meta-progression between runs | Large code, outside GameInfo | Only `GameSettings` persists across games, and it is a local settings file (`GameSettings.kt:29`) |
| Armies/stacking (Civ VII commanders) | Large code | One military unit per tile is built into Tile (`militaryUnit`, `civilianUnit` slots, `Battle.kt:697-700`) |

Hard-coded content names also exist in Kotlin: `Constants.kt` defines "Settler", terrain names (Ocean, Coast, Mountain, Hill, Plains, Desert, Grassland, Tundra, Snow, Forest, Jungle, Ice), "Barbarian encampment", "Fort", "Future Tech" and diplomacy terms **[V]**. They are used in the map generator (`MapGenerator.kt:604`), AI (`CityLocationTileRanker.kt:119`) and game start (`GameStarter.kt:485`). A base ruleset that renames these terrains will run into special cases **[I]**; check each before renaming.

## F. Code quality hot spots

Counts (core, desktop, android, server, web Kotlin/Java via `git ls-files | xargs grep`) **[V]**:
- TODO 204, FIXME 1, HACK 7, "Kludge" 16.
- `!!` (non-null assertion) 1,512 in core. Each is a potential crash; the project's stated philosophy is "crash early, crash often" for bad internal state (`docs/Guiding-Principles.md:28-38`).
- `@Suppress` 208; `catch` of `Exception`/`Throwable` 152; `printStackTrace` 3; `@Synchronized`/`synchronized(` 31; `@Volatile` 7; `Concurrency.run*` 190 call sites.

Hot spots:
- **God objects / large classes** **[V]**: Civilization.kt 1,379, Tile.kt 1,282, MapUnit.kt 1,247, CityConstructions.kt 1,183, GameInfo.kt 972. `UniqueTriggerActivation.kt` (1,505) is one dispatcher with 66 `UniqueType` branches.
- **Global mutable state** **[V]**: `UncivGame.Current` lateinit global (`UncivGame.kt:519-521`, 349 references in core); `ImageGetter` object with mutable `atlas` and `ruleset` (`ImageGetter.kt:41-49`); `RulesetCache` is a global HashMap object (`RulesetCache.kt:20`); `DebugUtils` has public mutable flags such as `SIMULATE_UNTIL_TURN` that game logic mutates (`DebugUtils.kt:12-40`, `GameInfo.kt:510-511`).
- **Threading risks** **[V/I]**: turn processing runs on a background thread on a cloned state (good), but that thread also writes the settings file (`GameSettings.addCompletedTutorialTask`, `save()`), reads `UncivGame.Current.worldScreen` (`GameInfo.kt:489`) and triggers music (`GameInfo.kt:526`). `GameInfo.getNextUnitId` needs `@Synchronized` because "duplicate unit ID's have been observed" (`GameInfo.kt:247`). `clone()` shares `gameParameters` by reference rather than copying it (`GameInfo.kt:233`) **[V]**; harmless only as long as nothing mutates it mid-turn **[I]**.
- **Reflection into LibGDX private fields** **[V]**: `UncivTooltip.kt:192` (Stage.mouseOverActor), `Scene2dExtensions.kt:563`, `ColorMarkupLabel.kt:91`. These break silently on LibGDX upgrades **[I]**.
- **Error handling** **[V]**: mixed by design: internal errors crash (with a crash screen in `ui/crashhandling`), mod errors are reported by validators. Multiplayer upload failure shows a popup with the stack trace text (`WorldScreen.kt:654-664`).
- **Performance-critical paths** **[V/I]**: late-game turn time is dominated by serial AI per civ, all on one thread (`GameInfo.kt:477-508`), plus a full clone and `setTransients()` of the state every turn ("this can get expensive on large games", `WorldScreen.kt:610`). There is no CI performance gate; the latency test is manual. Rendering: 2048px atlas cap means large tilesets span several textures and "panning on the map will tend to lag a lot" (`AndroidImagePacker.kt` comment block) **[V]**. HD art for desktop monitors will hit this cap **[I]**.
- **Risky dependencies** **[V/I]**: java-discord-rpc v2.0.1 from jitpack (old, archived upstream **[I]**); coroutines held back at 1.10.2 for a profiler problem (libs.versions.toml comment); a hard-coded Dropbox token in source (`DropBox.kt:18`).
- **Mid-flight refactor** **[V]**: `view/` layer, see C.

**Top five that would hurt a two-person team most** (ranked):
1. **Logic/UI/settings coupling** (`UncivGame.Current` in 35 logic files; rules reading local settings, `Conditionals.kt:123`, `Battle.kt:656`). Any new mechanic that touches turn flow drags UI and per-device state along, and multiplayer determinism is not guaranteed by structure.
2. **Upstream churn on the files you will edit**, including the half-done `view/` refactor. Merging 1,500 commits a year into a modified core is a part-time job by itself.
3. **Monolithic mutable game state with name-string references and reflection JSON saves**. Structural changes (new stat, new topology, new object kinds) ripple through serialization rules (`GameInfo.kt:56-84`) and break saves.
4. **AI is per-system heuristics with little test coverage** (3 test files). Every new mechanic needs AI work, and there is no harness to tell if the AI got worse, apart from a manual autoplay/simulation mode.
5. **Multiplayer backend is not yours**: default is a third-party server, the alternative a shared Dropbox token. A commercial product needs its own server, accounts and cheat resistance, none of which exist.

## G. UX read from code, data and docs

**Screens** (204 files under `ui/screens`) **[V]**: worldscreen (49 files, 9,309 lines), cityscreen (13 files, 3,339 lines), pickerscreens (tech, policy, promotion, improvement, religion; 18), overviewscreen (empire overview tabs; 18), mapeditorscreen (16), newgamescreen (15), victoryscreen (12), devconsole (12), civilopediascreen (11), multiplayerscreens (8), diplomacyscreen (7), savescreens (5), modmanager (5), mainmenuscreen (3), espionage (1), plus `LanguagePickerScreen`, `LoadingScreen`, `GameStartScreen`, `UniqueBuilderScreen`.

**Flow from launch to end of turn 1** **[V for screens, I for order of clicks]**:
1. `GameStartScreen` shows `banner.png` while assets load (`UncivGame.kt:116`; `GameStartScreen.kt`).
2. First run only: `LanguagePickerScreen` (`UncivGame.kt:181`).
3. `MainMenuScreen` with Resume, Quickstart, Start new game, Load game, Multiplayer, Map editor, Mods, Options, plus a Civilopedia button (`MainMenuScreen.kt:155-223`).
4. Quickstart starts with last/default settings; Start new game opens `NewGameScreen`, a large settings form (game options, map options, player picker; Project-structure doc lines 146-152).
5. `WorldScreen` with a floating "Tutorial Task" card ("Move unit", "Found city", "Enter city screen", "Pick technology", "Pick construction", "Pass a turn"...) (`android/assets/jsons/Civ V - Gods & Kings/Events.json:3-134`, 14 tasks).
6. Found city, open city screen, choose production, choose research in `TechPickerScreen`, press Next Turn.

**Onboarding/tutorial** **[V]**:
- Text popups triggered by situations (`Tutorials.json`, about 60 entries: Culture and Policies, City Expansion, Happiness, Combat, Religion, Espionage, Keyboard, "Differences from Civilization V"...). The long "New Game" text was moved to Civilopedia only "because players said this was too wall-of-text" (`Tutorials.json:12`).
- 14 floating "tutorial tasks" as checklist items. They are defined only in the **Gods & Kings** ruleset's Events.json; the Vanilla ruleset has no Events.json (file list of `android/assets/jsons/Civ V - Vanilla`), so a Vanilla game gets no task checklist **[V]**. A fork's own ruleset must rebuild this.
- No interactive, guided first game; no scenario-based tutorial. The README tells players to learn via the Civilopedia or "search Google for how to play Civ V" (README.md:94-100) **[V]**. The onboarding assumes Civ V knowledge.
- Two tutorial systems coexist: `TODO WorldScreen.getCurrentTutorialTask() has similar, but independent Tutorials - consolidate` (`core/src/com/unciv/models/ruleset/Tutorial.kt:13`) **[V]**.

**Desktop readability** **[V/I]**:
- Mobile-first virtual canvas: settings default `ScreenSize.Small` (900x600 virtual) (`GameSettings.kt:36`); the desktop launcher overrides to `Large` (1200x800) on first run (`desktop/src/com/unciv/app/desktop/DesktopLauncher.kt:126-127`). An `Auto` mode exists that targets 100 units per inch on desktop (`GameSettings.kt:373-380`) but is not the default. With Large on a 1080p monitor the stage is scaled about 1.35x, on 1440p about 1.8x **[I]**: everything gets bigger, not denser. Players see a phone layout magnified rather than a desktop layout.
- Base font size 18 virtual units, headings 24 (`Constants.kt:136-138`), user multiplier `fontSizeMultiplier` (`GameSettings.kt:176`). Fonts are the OS system font via AWT (`desktop/src/com/unciv/app/desktop/DesktopFont.kt`), no bundled typeface: look varies by machine.
- Tooltips: 71 `addTooltip` calls in all of `ui` **[V]**; hover handlers about 8. For a game with this many numbers, hover explanation is thin; most explanation sits in the Civilopedia or in tap-to-open popups **[I]**. Old World's store page lists "nested tooltips" as a feature (https://store.steampowered.com/app/597180/Old_World/), which is the desktop standard this will be compared to.
- Right-click: about 33 references in `ui` (`onRightClick`/RightClick) **[V]**. Long-press is the mobile equivalent; `LongPressIndicatorSetting` defaults on for desktop (`GameSettings.kt:67-76`).
- Keyboard: 162 bindings in `core/src/com/unciv/ui/components/input/KeyboardBinding.kt`, rebindable (`GameSettings.keyBindings`) **[V]**. This is good.
- No gamepad support (no Controllers code in core/desktop) **[V]**. Relevant for Steam Deck **[I]**.
- `useAStarPathfinding` is an option in Advanced settings (`GameSettings.kt:185`): an implementation detail leaking into player settings **[V]**.

**Settings** **[V]** (`GameSettings.kt:29-222`, tabs in `ui/popups/options`): Display (screen size, tileset/unitset/skin, minimap, tutorials, visual hints, rendering), Gameplay (unit cycling, tap behaviour, confirm next turn), Automation (auto production, workers, promotions, autoplay), Language, Sound (effects, city ambience, music, voices; music must be downloaded with a "Download music" button, `ui/popups/options/SoundTab.kt:36-42`, only one track, "Thatched Villagers", `MusicController.kt:35-37`), Multiplayer, Keyboard, Advanced (autosaves, fonts, zoom-out limit, easter eggs). Plenty of switches; many expose internals.

**Accessibility** **[V]**: no colour-blind mode, high-contrast mode or screen-reader support. A grep for accessib/colorblind/screen reader in core finds only Java reflection `isAccessible` calls. Font size multiplier and screen size are the only levers.

**Localisation** **[V]**: 48 language files plus template (`android/assets/jsons/translations`), template 2,188 lines. Completion (`completionPercentages.properties`): 25 languages at 94% or more (Russian, French, German, Spanish, Simplified Chinese, Japanese, Korean, Polish, Turkish...). Keys are the English strings. Every renamed object or rewritten sentence in a fork drops out of every translation **[I]**: the existing translations are worth little once names change.

**Friction points visible in code/assets** **[V/I]**:
1. Phone layout scaled up on desktop (screen size presets, Large default).
2. Onboarding assumes Civ V knowledge; tutorial tasks exist only in one ruleset.
3. Music is one optional downloaded track; the soundscape is thin (51 short sound files, 10 city ambience loops).
4. Next-turn wait grows with civ count because AI runs serially; the UI shows a progress bar (`WorldScreen.kt:601`).
5. Developer console ships in the player build (`ui/screens/devconsole`, 12 files) **[V]**; fine for modders, a support risk for a paid game **[I]**.

## H. What players and reviewers say

Sample and bias: I could not read Google Play reviews (page did not render for the fetch tool) or Reddit directly (searches returned no r/Unciv threads). Sources read: itch.io comments (one page, about 82 of 146 comments), a Hacker News thread, two review/aggregator pages, GitHub issue search counts. All sources over-represent engaged fans and developers; Play Store ratings come from mobile players, not desktop buyers. Treat this section as thin.

Numbers:
- Google Play: about 54.9K reviews, 1M+ installs bucket (search result snippet, https://play.google.com/store/apps/details?id=com.unciv.app). AppGoblin reports about 3.1M installs, 52,635 ratings, 4.6 average (https://appgoblin.info/apps/com.unciv.app). Not verified on the Play page itself.
- GitHub: 11,758 stars, 2,118 forks, 137 open issues+PRs (`gh api repos/yairm210/Unciv`). 5,042 issues total, 74 open; 2,707 labelled bug; 766 closed as not planned. Title searches: "AI" 180 (4 open), "multiplayer" 123 (9 open), "UI" 84, "tutorial" 37, "desktop" 25, "slow" 13, "performance" 12, "font" 11, "late game" 9. Body+title search "lag OR laggy OR slow OR performance": 231. (GitHub search API, 21 Dec 2026; then rate-limited.) The low open count reflects a stale bot and aggressive closing (`.github/workflows/stale-issues-and-prs.yaml`), not absence of problems.

itch.io comments (https://yairm210.itch.io/unciv/comments), my count of the visible page: praise 23, AI 6 (mostly "why does everyone declare war on me" with replies saying weak armies invite attack), bug 4 (city growth confusion, launch failure needing a newer Java), performance 4 (battery use), UX 3 (Discord notification spam, citizens reassigning, religious units), multiplayer 2 (finding players), feature 2 (in-game manual, macOS). Desktop UI size: 0 mentions.

Hacker News thread (https://news.ycombinator.com/item?id=38401188): graphics split 3 praise vs 3 criticism (one calls it "horrifyingly garish", another asks for a different palette and font); 3 praise low hardware needs; 1 onboarding complaint ("Can't figure out what's going on") answered with "it is nearly 1:1 with Civ V"; 3 note missing systems compared to Civ V mods such as Vox Populi.

Reviews: Christ Centered Gamer says the AI is unlikely to be as satisfying as a human opponent (https://www.christcenteredgamer.com/reviews/pc-mac/unciv-pc). The gamebrain.co aggregator claims cluttered UI for newcomers and late-game performance and crash complaints (https://gamebrain.co/game/unciv-1); its sourcing is unclear, so treat as low quality. GamingOnLinux comments include a wish that the AI "actually play" rather than get bonuses (https://www.gamingonlinux.com/2020/01/unciv-a-free-and-open-source-remake-of-civilization-v/comment_id=172079), which matches the Deity bonuses in Difficulties.json.

Recurring (2+ independent sources): AI aggression/quality and bonus-based difficulty; dated or garish visuals; onboarding assumes Civ V knowledge; multiplayer depends on community servers. One-off: battery use, Discord spam, citizen reassignment.

Steam: a store card was announced in Dec 2022 (https://www.gamepressure.com/newsroom/unciv-coming-soon-to-steam/ze4e1d) but Steam declined to host it; the README says "they probably don't want to risk legal issues with Firaxis" (README.md:70-72; Wikipedia says the same, https://en.wikipedia.org/wiki/Unciv). This is the most important external fact for a Steam fork: Valve already judged this codebase's *presentation* too close to Civilization. A fork must be clearly not Civ V in names, text, iconography and store copy.

## I. Assets and names

Inventory (`git ls-files`, PNG counts) **[V]** and licences from `docs/Credits.md` **[V]**:

| Group | Files | Licence (Credits.md) | Commercial use |
|---|---|---|---|
| HexaRealm tileset (default, `Constants.kt:121`) | 643 PNG + 23 easter-egg | CC BY-SA 3.0 (author named in Credits.md:211-213) | Yes with attribution; derivatives must stay BY-SA |
| FantasyHex tileset | 334 PNG + 23 easter-egg | CC BY 4.0 base tiles (source named in Credits.md:40) | Yes with attribution |
| Minimal tileset | 38 PNG | Mixed, see Credits | Check per file |
| AbsoluteUnits unit set (default, `Constants.kt:124`) | 467 PNG | CC BY 4.0 (author named in Credits.md:189-191) | Yes with attribution |
| Icons: units 128, buildings 126, techs 84, policies 51+10, promotions 51, nations 38, flags 49, resources 36, improvements 37, religions 19, unit actions 38, stats 20, notifications 20, other 94, Maya calendar 24, misc | about 903 PNG total in Icons, ConstructionIcons, Tech, PolicyIcons, UnitPromotionIcons, NationIcons, Flags, ReligionIcons, Skin | Mostly Noun Project CC BY 3.0 or public domain (Credits.md:44); flags Freepik/Flaticon CC BY 3.0 (Credits.md:15); some CC BY-SA 4.0 | Yes with attribution; BY-SA items carry share-alike |
| Unciv logo, banner | few | CC BY 4.0 / CC BY-SA 3.0 (Credits.md:26-38) | Replace anyway: it is Unciv's identity |
| Sounds | 41 mp3 + 10 ogg | Freesound/SoundBible, CC0, CC BY 3.0, CC BY 4.0 (Credits.md:840-894) | Yes with attribution |
| Music | 1 track, downloaded at runtime | "Thatched Villagers", CC BY 4.0 (composer named in Credits.md:896-900) | Yes with attribution; too thin for a product |
| Particle effect | 1 | CC BY 4.0 (source named in Credits.md:902-919) | Yes with attribution |
| Fonts | none bundled | OS system fonts | Bundle your own |
| TextureArraySpriteBatch.java | 1 | CC0 (`LICENSE-TextureArraySpriteBatch`) | Yes |

No asset group carries a non-commercial clause **[V from Credits.md licence summary, lines 5-11]**. Attribution lists must be carried over; BY-SA art (HexaRealm, some flags) forces share-alike on edited versions **[I]**.

**Must replace before selling under a new name** **[V/I]**:
- **Rulesets named after Civilization V**: folders `Civ V - Vanilla` and `Civ V - Gods & Kings`, enum `BaseRuleset.Civ_V_Vanilla/Civ_V_GnK` (`core/src/com/unciv/models/metadata/BaseRuleset.kt:4-7`), default ruleset in `GameParameters.kt:67` and `MapParameters.kt:89`.
- **Content that mirrors Civ V** (G&K counts by `"name"` occurrences): 83 nation-file names (34 leaders with `leaderName`, the rest city-states), 127 units, 125 buildings (40 wonders), 80 techs, 70 policies, 56 beliefs, 106 promotions, 37 resources, 35 improvements, 36 terrains. Vanilla adds a second, smaller copy.
- **Text**: 66 leader dialogue lines in G&K Nations.json (introductions, war declarations, etc.); some read as close paraphrases of Civ V's lines (e.g. "Hello stranger! I am Alexandros, son of kings and grandson of the gods!") **[I: compared from memory, not side by side]**. 80 tech quotes and 40 building quotes (historical authors, public domain mostly, but the selection follows Civ V) **[I]**. Civilopedia texts, Tutorials.json (including "Differences from Civilization V"), docs.
- **Real historical leaders and nations** as playable figures (Washington, Napoleon...): legal to use, but on Steam next to Civ, a reason Valve already balked **[I]**.
- **Identity**: the Unciv name and logo, `com.unciv` package and app id, banner, itch/Play metadata in `fastlane/` (554 files).
- **Hard-coded names in Kotlin**: `Constants.kt` terrain and unit names (section E).
- Effort estimate **[I]**: art about 2,400 images if all replaced (the plan says replace art anyway); content about 1,000 named objects to rename/redesign and re-describe; text about 300 lines of flavour (quotes, dialogue) plus Civilopedia; translations for 48 languages become void for every changed string.

**MPL-2.0 for a fork with closed new files** (https://www.mozilla.org/en-US/MPL/2.0/FAQ/) **[I from licence text and FAQ]**:
- MPL is file-level copyleft. Any file that came from Unciv, and any modification of it, stays MPL-2.0. When you ship binaries you must make the source of those files available (licence section 3.2) and tell recipients how to get it.
- New files you write yourself can be under any licence, including closed, and combined into a "Larger Work" (section 3.3). Adding a mechanic by editing Civilization.kt keeps that edit open; putting it in a new file keeps it closed, but in practice most mechanics need hooks in existing files (section E), so a lot of the fork's code will be public.
- Keep existing licence notices; do not remove them from MPL files.
- MPL does not grant trademark rights; the Unciv name must not be used.
- JSON rulesets and art you create are your own; the existing ruleset JSON is part of the MPL repo, so edited versions of those files are MPL **[I]**. Writing a fresh ruleset avoids that.

## J. Feature gaps against commercial peers

Facts only. Unciv column from this repo; peers from store pages cited.

| System | Civ V (BNW) | Civ VI | Civ VII | Old World | Humankind | Unciv 5.0.8 |
|---|---|---|---|---|---|---|
| Trade route units, tourism, ideologies, World Congress (Brave New World) | Yes | Similar | Different | No | No | No: no Caravan unit, no Tourism, no ideologies, no World Congress in either ruleset (grep of `android/assets/jsons` finds "Caravan" only as a nation ability name) **[V]**. Diplomatic victory by votes exists (`GameInfo.diplomaticVictoryVotesCast`) **[V]** |
| City districts / towns | No | Districts | Towns vs cities (https://store.steampowered.com/app/1295660/) | No | Outposts/districts | No **[V: no District in JSON]** |
| Armies / unit stacking under commanders | No | Corps/armies | Commanders (same page) | No | Armies (https://store.steampowered.com/app/1124300/) | No, one military unit per tile **[V]** |
| Tactical battle layer | No | No | No | No | Turn-based tactical battles and multi-turn sieges (Humankind store page) | No **[V]** |
| Era/age civ changes | No | No | Civ changes per Age (Civ VII page) | No | Pick a new culture each era (Humankind page) | No **[V]** |
| Characters, families, dynasties | No | Governors | Leader separate from civ | Families, court, aging characters (https://store.steampowered.com/app/597180/) | Avatar | No; great people are units **[V]** |
| Order/action-point economy | No | No | No | Orders resource (Old World page) | No | No **[V]** |
| Large authored event system | Few | Some | Crises/narrative events **[I]** | 3,000+ events (Old World page) | Historical events and choices (Humankind page) | Event engine exists (Events.json with choices) but base content is mostly tutorial tasks **[V]** |
| Randomised tech tree | No | No | No | Yes (Old World page) | No | No **[V]** |
| Meta-progression across games | No | No | Mementos, legacy across campaigns (Civ VII page) | Weekly challenges | Avatar cosmetics | No **[V]** |
| Undo | Limited | No | ? | Yes (Old World page) | ? | Yes, `UndoHandler.kt` **[V]** |
| Nested/hover tooltips | Yes | Yes | Yes | Nested (Old World page) | Yes | Few (71 tooltip calls) **[V]** |
| Multiplayer | Real-time and hotseat | Real-time, PBC | Cross-play (Civ VII page) | Hotseat, async, cloud (Old World page) | Up to 8 (Humankind page) | Hotseat and async via save upload only **[V]** |
| Animated 3D/2D units, leaders, cinematics, voice | Yes | Yes | Yes | Yes | Yes | Static sprites, no leader art, voice volume setting but no voice assets found **[V/I]** |
| Scenarios / campaigns | Yes | Yes | ? | Historical scenarios (Old World page) | ? | Scenario support for mods (docs/Modders/Scenarios.md); none shipped **[V]** |
| Gamepad / Steam Deck | Varies | Yes | Yes (console) | ? | ? | No **[V]** |

## K. Top risks, open questions, not checked

**Top risks**
1. **Steam acceptance**: Valve already refused Unciv itself (README.md:70-72). A reskin that keeps Civ V's structure, numbers and flavour may meet the same answer. Unknown which elements triggered it.
2. **Scope fit**: upstream only adds Civ V features; anything new is permanent fork maintenance, and many attractive mechanics (tactical battles, armies, new topology, new stats) fight the architecture.
3. **Merge debt**: about 1,500 upstream commits a year and an ongoing `view/` refactor in exactly the UI/AI files a fork changes.
4. **Two-person load**: AI work for every mechanic, own multiplayer backend, full art/text replacement, 48-language translations voided, desktop UX rework from a phone-first layout.
5. **MPL obligations**: most mechanic changes touch existing MPL files, so a large share of the fork's game code will have to be published.

**Open questions**
- Has Valve explained the refusal anywhere primary (the maintainer's own statement beyond the README)?
- How long are late-game AI turns on a large map with 12+ civs on a mid-range PC? (Not measured; build was not run.)
- Would a fork keep LibGDX scene2d UI or rebuild the desktop UI? The answer changes effort by months **[I]**.
- Is the APIv2 multiplayer server code public anywhere, or only the client?

**Not checked**
- Did not build, run or play the game; no timings, frame rates, memory or crash rates measured.
- Did not read UI screens' layout code in detail; desktop readability is inferred from stage sizes and font constants, not seen.
- Did not read Google Play or F-Droid reviews directly; Reddit and Discord not read.
- Did not verify each image file against Credits.md; some files may lack credit entries.
- Did not compare Unciv's text to Civ V's text side by side; the paraphrase claim is from memory.
- Licences of transitive dependencies not enumerated (no dependency tree resolved: forbidden to run Gradle here).
- Did not read git history contents (partial clone; diffs not available), so churn per file is unknown.
- GitHub issue counts hit the API rate limit after the first batch; no per-topic open/closed breakdown beyond the table above.
- Web build (TeaVM) and Android build quality not examined.
