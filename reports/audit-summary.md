# The top 3 after the audit: comparison

Date: 21 Dec 2026. Sources: `reports/audit-unciv.md`, `reports/audit-widelands.md`, `reports/audit-freeorion.md`. The table repeats facts from those three. The order and everything below it are my judgement.

## Side by side

| | #3 Unciv 5.0.8 | #86 Widelands 1.3.1 | #21 FreeOrion 0.5.1.2 |
|---|---|---|---|
| Build from source | One command, 2 min 39 s | Libraries about 21 min, then 3 min 9 s. No source change. Unit tests and gettext tools left out | Failed with the current compiler until two build settings were changed. Then 8 min 41 s |
| Runs from that build | Yes | Yes | Yes |
| Licence | MPL-2.0. Unciv's files stay open, edits inside them are public, new files can stay closed | GPL 2 or later. Everything stays open, buyers may pass the game on | GPL 2 for code, CC BY-SA 3.0 for art and content. Same, and edited content stays share-alike |
| Steam | Steam declined Unciv itself (README) | Valve calls copyleft "problematic" with its software kit. Possible route: release without the kit (not confirmed with Valve, needs a lawyer) | Same as Widelands |
| Code | 140,000 lines of Kotlin | 300,000 lines of C++, 126,000 of Lua | 249,000 lines of C++, 54,000 of Python |
| Tests | 950 | 21 unit test files, 72 scripted scenarios, all smoke level | Parser tests and one 5-turn smoke game |
| Upstream, last 12 months | About 1,500 commits, maintainer 56 % | 81 human commits, lead developer 43 % (59 % over five years) | About 1,000 commits, two people 92 % |
| New content without code | Units, techs, factions, events with choices | Wares, buildings, production chains, start and win conditions, events, tribes | Techs, species, ship parts, buildings |
| A new kind of mechanic | Hours to a day of Kotlin, plus AI support | Small C++, or a Lua call through the existing `script=` step, plus computer-player work if it changes the economy | C++ in 6 to 8 files plus hand-written AI |
| Art that may ship as it is | All of it with credit (CC BY, CC BY-SA). The icons of named units and buildings follow Civilization V | All of it (GPL). The game then looks like the free original | All of it (CC BY-SA). Same |
| Art for a look of our own | About 600 static images at a quarter of today's size, 2,439 at full size | One tribe is 1,326 to 5,448 image files, roughly 150 to 250 drawn pieces rendered as animation, plus 442 ware icons and 343 interface images | 2,221 art files, 42 sounds |
| Interface | 61,000 lines of Kotlin. A phone layout, and already a phone app | 55,000 lines of C++ windows on a home-made toolkit. Opens blurry at 800 x 600, no scale in this release | 68,000 lines of windows on an own GUI library. Blurry, scales by font size only |
| First hour, as built | Two popups and a task card. Assumes the player knows Civilization V | A free game gives no guidance. Four tutorial maps and campaigns sit in their own menu | No tutorial. Five idle turns ended without a prompt |
| Speed measured | Not measured | An hour of game time at 20x kept up, about 30 frames a second | 0.55 s a turn early, 1.21 s by turn 140 |

## Order for a team of two

1. **#3 Unciv.** The shortest list of things that must be done before it is ours, and the only licence that lets any code stay closed.
2. **#86 Widelands.** The most complete game of the three, with the cleanest C++ build and scripts for most content. Larger in art and code, and its interface is C++ on a home-made toolkit.
3. **#21 FreeOrion.** Out. Licence, first hour and the cost of each new mechanic all count against it.

## What speaks against that order

- **Steam declined Unciv.** The reason is not known. A fork can change every name and picture and still be refused.
- **The free original.** Unciv is free on Google Play and on desktop and loads rule-set mods from its own menu. Our cheapest version, a new rule set plus events, is what a mod is. The paid game has to earn its price with the expensive work: interface, art, new systems.
- **It stays Civilization V underneath.** A new setting changes what the player reads, not what the player does.
- **Widelands is more its own game.** Five tribes with content of their own. Unciv's names, tech tree and units follow Civilization V item by item.

## What would change it

- One of us writes C++ and the goal is the most distinct PC game: Widelands first.
- Steam on PC is the channel that matters most: Unciv's refusal weighs more, and Widelands released without Steam's kit may be the safer of the two.
- Phones first: Unciv, and then the free original in the same store is the main problem to solve.

## Not compared

- Demand. No sales data, only review counts of three commercial settlement builders.
- Months of work for Widelands' art and interface. I have counts, not an estimate.
- How each game feels over a full session. Unciv and FreeOrion were played for minutes. Widelands was run by keyboard and script: nobody built a settlement by hand.
