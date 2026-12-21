# Unciv: hands-on audit

Date: 21 Dec 2026. Version: tag 5.0.8 (20 Dec 2026). List number: #3.
Evidence: a build from source and a short play session on a Windows 11 laptop (16 cores, 64 GB RAM, 4K display at 150 % scaling), plus a read-only review of the source (`research_notes/audit/unciv.md`: code claims carry a file and line, inferred and web claims are marked).

## Verdict

The best code of the three to work in, and the best licence. The problem is what it is: a copy of Civilization V, and Steam has already said no to it.

- Easiest build by far: one command, 2 min 39 s, no errors.
- Whole rule sets are data. Units, buildings, techs, nations and events with choices need no code.
- 950 automated tests, about two releases a week, 14 people with 10 or more commits in the last year.
- MPL-2.0: files taken from Unciv stay open, new files of our own can stay closed. Most new mechanics also need edits inside Unciv's files, and those edits are public.
- The project's README says Steam decided not to host Unciv, and guesses the reason is legal worry about Civilization's developer. Names, tech tree, units and leader texts all follow Civilization V and would all have to go.
- The interface is a phone interface. On a monitor it is the phone layout, enlarged.

## Build

| Step | Result |
|---|---|
| Source | Official repository, tag 5.0.8 |
| Tools | JDK 21 and the Gradle wrapper that comes with the source. No Android SDK needed for the desktop build |
| Command | `gradlew desktop:dist` |
| Result | Success in 2 min 39 s, including the download of Gradle and all libraries |
| Compiler output | 0 errors, 216 warnings, nearly all about the project's own outdated functions |
| Output | One 58 MB file, `Unciv.jar`, game data included |
| Disk | 237 MB for source plus build files |

## Running it

- Starts with `java -jar Unciv.jar`. Settings and saves go into the folder it is started from.
- Reached with the build: language picker, main menu, new game setup, first turn, founding a city, the city screen and the technology screen.
- Three screens before the first turn of a fresh install: language, main menu, game setup with its defaults. The menu also has Quickstart, which skips the setup screen (not pressed in this session).
- The window opened at 3840 x 2054 on the 4K display. The technology screen shows about 20 technologies at that size, and the main menu buttons are about 900 pixels wide.
- The first turn opens with two text popups in a row, then a task card ("Move a unit!") that stays at the top of the map.
- The default rule set is called "Civ V - Gods & Kings". The technology screen is the Civilization V tree: Pottery, Animal Husbandry, Archery, Mining, Bronze Working and so on.

Not tested: sound, any turn after the first, late-game speed, AI quality, multiplayer, the Android and browser builds.

## Code state

| | |
|---|---|
| Size | About 140,000 lines of Kotlin in the core (interface 61,000, game logic 55,000, rule set model 21,000) plus 23,000 lines of tests |
| Largest files | About 1,500 lines. No giant files |
| Build | Gradle, Kotlin 2.4, LibGDX 1.14. Desktop, Android and an opt-in browser build from the same code |
| Dependencies | Apache, EPL and LGPL licences. Nothing in them blocks a sale |
| Tests | 950 tests. Strong on rules and saves. Weak on AI (3 test files for 8,560 lines), interface and multiplayer |
| Activity | About 1,500 commits a year. The maintainer wrote 56 % of the last 12 months, the top three people 73 % |
| Releases | About two a week |

What is clean: rule sets as data with a validator that names typos, about 645 ready-made ability types ("uniques"), swappable tile sets and interface skins, a thin platform layer.

What is tangled:

- Game logic calls the interface and the local player's settings: 62 logic files import interface code, 35 read global settings, and a rule condition reads which tutorial steps this device has completed (`Conditionals.kt:123`).
- The whole game is one large object tree saved as JSON by reflection. Objects are stored by name: a renamed object silently drops out of old saves unless a rename rule is added.
- Computer players take their turns one after another on one thread, and the whole game state is copied every turn.
- Multiplayer uploads the complete save after each turn. The default server is a third-party community server, and the Dropbox option uses an access token that sits in the source.
- A large refactor of the interface layer is half done upstream, in the files a fork would also change.

Upstream adds only Civilization V features to the base game (README). Other mechanics come at most as modding hooks, as the events did. Anything else stays our own work.

## How mechanics get added

| Change | Cost |
|---|---|
| New units, buildings, techs, policies, nations, terrains, resources, victory types | Data only |
| A whole new setting with its own tech tree, if it keeps the Civilization structure | Data only, as a base rule set |
| Events with player choices, story popups, one-off effects | Data only |
| A stockpiled custom resource (mana, influence) | Mostly data |
| A new kind of ability | Small code: one entry in the ability list, the effect where it happens, AI support. Hours to a day |
| A new yield next to food, production, gold, science, culture, happiness, faith | Large: the yields are a fixed list used in 187 places |
| Characters and dynasties, card or deck systems, progress between runs | Large: no model exists |
| Armies or stacking | Large: one military unit per tile is built in |
| Tactical battles, real-time parts, a different map grid | Fights the design |

Under MPL-2.0 a change inside an Unciv file must be published. A mechanic in a new file can stay closed, but most mechanics need hooks in existing files, so a good share of our game code would be public.

## UX, playability, flow

- **Phone first.** The desktop version uses a 1200 x 800 virtual canvas and scales it up. Bigger, not denser. Seen in the build: very large buttons and little of the map or tree on screen.
- **Onboarding assumes Civilization V.** The README tells new players to read the in-game encyclopedia or search how to play Civilization V. The 14 tutorial tasks exist only in one of the two rule sets. A new rule set has to rebuild them.
- **Explanations.** About 40 places in the interface add an explanatory tooltip (controls with a key binding also show the key). Most numbers are explained only in the encyclopedia.
- **Controls.** 162 rebindable keys. No controller support.
- **Look.** Flat icons on solid panels, static sprites, no leader art. It reads as a free mobile app.
- **Sound.** 51 short sounds and one music track that the player has to download.
- **Waiting.** Turn time grows with the number of computer players because they run one after another. Not measured.
- **Difficulty.** Higher levels give the computer cheaper units and free techs, not better play (`Difficulties.json`).

Player numbers: about 55,000 ratings on Google Play (search snippet, not opened), a tracker site reports an average of 4.6 and about 3.1 million installs, 11,758 GitHub stars. Recurring complaints in the small sample read: aggressive but weak computer players, dated or loud visuals, onboarding that needs Civilization knowledge.

## What to fix and add

Time is for one developer plus one artist and is an estimate from the code review, not from doing the work.

| # | Idea | Gains | Costs | Time |
|---|---|---|---|---|
| #105 | Our own base rule set in a setting that is not Civilization, at about a quarter of today's size (my proposal: 8 factions, 30 units, 40 buildings, 40 techs). The tile set and the generic icons stay at first | Required anyway. Removes the likely reason for Steam's refusal, and makes the game ours | Design, writing and balancing for about 250 named things and about 600 images. Some terrain names are fixed in code. At Civilization V's full size (about 1,000 things, 2,400 images) this is closer to a year | 3 to 5 months |
| #106 | An event layer: 100 or more events with choices, tied to what happens in the game | A decision every few turns. The frame already exists, so this is writing, not code | Writing and balancing. AI needs default answers | 3 to 6 weeks |
| #107 | Desktop layout: denser map screen, tooltips on every number, right-click, our own font | Makes it a PC game | Interface code in files that upstream is rewriting right now | 2 to 3 months |
| #108 | Sell on phones first, Android and iOS | Uses the interface as it is. Unciv has no iOS version | iOS build not examined: unknown effort. Store rules for MPL code not checked. On Android it sells against the free original in the same store | 2 to 3 months, uncertain |
| #109 | Short scenarios and a daily challenge: games of 30 to 45 minutes from fixed starts | A reason to open the game every day, and an easier first game | Scenarios are data. A challenge needs a small score service | 4 to 6 weeks after #105 |
| #110 | Progress between runs: unlocks that carry over | Replay value | New code in our own files plus screens for it | 2 to 3 months |

My pick if this game were chosen: #105 and #106 together. After those: #107 or #108, by platform. Avoid tactical battles and other map grids, which fight the code, and treat armies and new yields as large.

## Risks for selling

1. **Steam.** Steam declined Unciv itself. The stated reason is the maintainer's guess. Nobody knows which parts triggered it, so a fork must be clearly not Civilization in names, text, icons and store page, and may still be refused.
2. **The free original.** Unciv is free on Google Play and on desktop, and it loads rule-set mods from its own menu. The cheapest version of our game (#105 plus #106) is a rule set plus events, which is what a mod is. A paid fork differs least from the free game exactly where it is cheapest to make. What makes it a product has to come from the expensive rows: interface, art, new systems.
3. **Everything visible is borrowed in spirit.** 83 nations and city-states, 127 units, 125 buildings, 80 techs, 70 policies, 66 leader lines, 120 quotes.
4. **Translations.** 25 languages are above 94 %, but the keys are the English sentences. Every renamed thing drops out of every language.
5. **Upstream speed.** About 1,500 commits a year upstream, many of them in files a fork edits. Staying in step is a part-time job. Falling behind means owning everything.
6. **Multiplayer.** A paid game needs its own server and accounts. Neither exists.
7. **Art licences.** All allow commercial use with credit. The default tile set is CC BY-SA 3.0, so edited versions of it stay share-alike.

## Not checked

- Any play beyond the first turn: late-game speed, AI, multiplayer, crashes.
- The Android, iOS and browser builds.
- Google Play reviews (the page did not load), Reddit, Discord.
- Each image against the credits file.
- Unciv's leader texts side by side with Civilization V's.
- A first-hand statement from Valve about the refusal.
