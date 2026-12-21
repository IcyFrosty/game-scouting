/* Audit of the top 3: page content for audit.html.
   Every fact comes from reports/audit-*.md and is stated no more strongly than there.
   The order and "My read" come from reports/audit-summary.md.
   Idea numbers (#99 and up) are fixed references: never reuse or renumber them.
   pick: the first things to do if that game were chosen. then: what follows them.
   more: "Seen in the build" holds only what the build and play session showed. */
window.AUDIT = {
  status: "Audit 21 Dec 2026",
  repo: "https://github.com/IcyFrosty/game-scouting",
  lead: "Widelands, Unciv and FreeOrion compiled from source on one Windows laptop, run for a few minutes each, and their code reviewed. Widelands was driven by keyboard and script only.",
  facts: [
    ["Result", "All three build and run. Unciv: one command, 2 min 39 s. Widelands: 21 min of libraries, then 3 min 9 s. FreeOrion: failed until two build settings were changed, then 8 min 41 s."],
    ["My read", "Unciv has the shortest list of work before it is ours. Widelands is the most complete game, and larger in art and code. FreeOrion is out."],
    ["Not done", "No full game played by hand. Multiplayer, sound and large maps untested. No lawyer has read the licences."]
  ],
  rank: {
    order: [
      ["#3 Unciv.", "One-command build, rule sets and events as data, static art, and new files can stay closed. Against it: Steam declined Unciv itself, the free original loads rule-set mods, and it stays Civilization V underneath."],
      ["#86 Widelands.", "The most complete game of the three, cleanest C++ build, scripts for most content. Against it: art in animation frames, a C++ interface to rebuild, and a licence that keeps everything open."],
      ["#21 FreeOrion.", "Out. Licence, first hour and the cost of each new mechanic all count against it."]
    ],
    note: "The audit's order for a team of two, not a decision: the pick on the main page stays until we choose. It flips if one of us writes C++ and the goal is the most distinct PC game, and Unciv loses ground if Steam on PC is the main channel.",
    link: ["Comparison table", "reports/audit-summary.md"]
  },
  footnote: "Screenshots are captures of the builds made for this audit. Game art belongs to its project and falls under that project's licence.",
  games: [
    {
      num: "#3", name: "Unciv", tone: "good", tag: "Easiest to work in",
      version: "Version 5.0.8 \u00b7 Kotlin \u00b7 MPL-2.0",
      verdict: "Clean code, rule sets as data, and the only licence of the three that lets new files stay closed. But it is Civilization V with other art, Steam has already declined it, and the original is free.",
      scores: [
        ["Build", "One command, 2 min 39 s, no errors.", "good"],
        ["Licence", "MPL-2.0. Unciv's files stay open, edits inside them are public, new files of ours can stay closed.", "good"],
        ["Code", "140,000 lines of Kotlin, 950 tests, about two releases a week.", "good"],
        ["Mechanics", "Units, techs, factions and events with choices are data. A new kind of ability is hours to a day of code.", "good"],
        ["First hour", "A phone layout enlarged on a monitor. Two text popups and a task card as tutorial. Assumes the player knows Civilization V.", "warn"],
        ["To replace", "Everything that follows Civilization V: about 1,000 named things and their icons. The art in full is about 2,400 images.", "warn"],
        ["Main risk", "Steam declined Unciv itself, for a reason nobody outside knows. And the free original already loads rule-set mods.", "bad"]
      ],
      ideas: [
        { num: "#105", pick: true, title: "Our own rule set in a setting that is not Civilization, at a quarter of the size",
          gain: "Required anyway. Removes the likely reason for Steam's refusal and makes the game ours.",
          cost: "design, writing and balancing for about 250 named things and 600 images. At full size closer to a year.", time: "3 to 5 months" },
        { num: "#106", pick: true, title: "An event layer: 100 or more events with choices",
          gain: "A decision every few turns. The frame exists, so this is writing, not code.",
          cost: "writing and balancing, default answers for the AI.", time: "3 to 6 weeks" },
        { num: "#107", then: true, title: "Desktop layout: denser screens, tooltips, right-click, own font",
          gain: "Makes it a PC game.",
          cost: "interface code in files that upstream is rewriting right now.", time: "2 to 3 months" },
        { num: "#108", then: true, title: "Sell on phones first, Android and iOS",
          gain: "Uses the interface as it is. Unciv has no iOS version.",
          cost: "the iOS build and the store rules were not examined. On Android it sells against the free original.", time: "2 to 3 months, uncertain" },
        { num: "#109", title: "Short scenarios and a daily challenge",
          gain: "Games of 30 to 45 minutes and a reason to come back every day.",
          cost: "scenarios are data, a challenge needs a small score service.", time: "4 to 6 weeks after #105" },
        { num: "#110", title: "Progress between runs",
          gain: "Unlocks that carry over give replay value.",
          cost: "new code in our own files plus screens for it.", time: "2 to 3 months" }
      ],
      more: {
        "Seen in the build": [
          "Three screens before the first turn of a fresh install: language, main menu, game setup.",
          "On a 4K display the technology screen shows about 20 technologies and the menu buttons are about 900 pixels wide.",
          "The first turn opens with two text popups, then a task card that stays at the top of the map.",
          "The default rule set is named after Civilization V, and the technology screen is its tree."
        ],
        "Read in the code": [
          "No giant files: the largest are about 1,500 lines.",
          "Game logic imports interface code in 62 files, and a rule can read which tutorial steps this device has completed.",
          "The game is one object tree saved by name. A renamed unit drops out of old saves unless a rename rule is added.",
          "Computer players take their turns one after another on one thread.",
          "About 40 places add an explanatory tooltip. One music track, which the player has to download.",
          "Higher difficulty gives the computer cheaper units and free techs, not better play.",
          "Upstream adds only Civilization V features to the base game. Other mechanics come at most as modding hooks."
        ],
        "Fights the code": [
          "Tactical battles and other map grids. Armies and new yield types are large."
        ],
        "Not checked": [
          "Any turn after the first, late-game speed, AI quality, multiplayer.",
          "The Android, iOS and browser builds.",
          "A first-hand statement from Valve about the refusal."
        ]
      },
      report: "reports/audit-unciv.md", notes: "research_notes/audit/unciv.md",
      shots: [
        ["audit-unciv-01.jpg", "First city founded, turn 1"],
        ["audit-unciv-02.jpg", "Main menu"],
        ["audit-unciv-03.jpg", "New game: the default rule set is named after Civilization V"],
        ["audit-unciv-04.jpg", "First turn: tutorial popup"],
        ["audit-unciv-05.jpg", "City screen"],
        ["audit-unciv-06.jpg", "Technology screen"]
      ]
    },
    {
      num: "#86", name: "Widelands", tone: "warn", tag: "Best game, highest cost",
      version: "Version 1.3.1 \u00b7 C++ and Lua \u00b7 GPL 2 or later",
      verdict: "The most complete game of the three and the most its own. Also the most expensive to make ours: animated art, a hand-built C++ interface, and a licence that keeps everything open.",
      scores: [
        ["Build", "Libraries about 21 min, then the game in 3 min 9 s. No errors, no source change.", "good"],
        ["Licence", "GPL version 2 or later, 206 contributors, no way to change it. The whole game stays open.", "bad"],
        ["Code", "300,000 lines of C++ and 126,000 of Lua. Upstream is fading: 719 human commits in 2020, 76 in 2026.", "warn"],
        ["Mechanics", "Wares, buildings, production chains, start and win conditions, events and whole tribes are Lua.", "good"],
        ["First hour", "A free game opens on a headquarters and a bar of unlabelled icons. I left it for an hour of game time: no popup, no objective.", "bad"],
        ["To replace", "17,359 image files, most of them animation frames. One tribe is roughly 150 to 250 drawn pieces.", "bad"],
        ["Main risk", "Every window is hand-written C++ on a home-made toolkit: 55,000 lines, no interface scale in this release.", "bad"]
      ],
      ideas: [
        { num: "#99", pick: true, title: "Stall alerts and a \"why is this idle?\" overlay",
          gain: "Buildings stop without saying why. A likely source of confusion, read from the code.",
          cost: "C++ in the building status code, the messages and the map overlay.", time: "4 to 6 weeks" },
        { num: "#100", pick: true, title: "A guided first settlement, as a free-play script",
          gain: "Objectives and message boxes from the first woodcutter to the first soldiers. The game's own helper for this is switched off in the code since 2021.",
          cost: "Lua and writing.", time: "3 to 5 weeks" },
        { num: "#101", pick: true, title: "A faster opening as the default",
          gain: "A start with the basic economy standing, and a higher default speed: decisions within minutes.",
          cost: "Lua and balancing.", time: "1 to 2 weeks" },
        { num: "#102", title: "An unlock tree",
          gain: "A long-term goal inside every game. Peers have one, Widelands does not.",
          cost: "a first version in Lua with a Lua window. The computer player ignores it until taught.", time: "4 to 8 weeks" },
        { num: "#103", title: "Events and optional objectives in free play",
          gain: "Raids, storms and requests with rewards give variety between games. All script.",
          cost: "writing and balancing. True seasons or population needs would be C++ and months.", time: "4 to 6 weeks" },
        { num: "#104", then: true, title: "A run-based mode",
          gain: "Short settlements on generated maps, one of three blueprints to choose, upgrades that carry over. A hook for the store page.",
          cost: "scripts for the run, a small C++ layer for carried progress and its screens.", time: "2 to 4 months" }
      ],
      more: {
        "Seen in the build": [
          "The default window is 800 x 600 and blurry on a 4K display: Windows stretches it.",
          "In a second run the computer player's town counted 24 buildings and building sites after 15 minutes, 51 after an hour.",
          "An hour of game time at 20x took 180 seconds, at about 30 frames a second. Two players on the smallest map size.",
          "Statistics windows open stacked in the same corner.",
          "Driven by keyboard and script only: no mouse play."
        ],
        "Read in the code": [
          "Buildings and workers run small scripted programs, and a command queue keeps every player's simulation identical.",
          "The player is told when a mine runs dry, not when a building lacks inputs, a worker or a road.",
          "Game objects draw themselves on OpenGL 2.1: a new look means touching every object class.",
          "The computer player is 15,000 lines, 8,352 of them in one file, and hard-codes tribe and ware names.",
          "Tests are smoke tests: nothing checks balance, the computer player or speed.",
          "One developer wrote 59 % of the last five years."
        ],
        "Before anything else": [
          "Fork from the development branch, not from 1.3.1: it has interface scaling.",
          "Ship one or two tribes, not five. Frisians alone are 5,448 image files."
        ],
        "Fights the code": [
          "Direct control of soldiers, another map grid, maps with edges."
        ],
        "Not checked": [
          "A settlement built by hand, a full game, large maps, multiplayer, sound.",
          "The computer player's strength, beyond forum reports.",
          "Whether \"Widelands\" is a registered trademark."
        ]
      },
      report: "reports/audit-widelands.md", notes: "research_notes/audit/widelands.md",
      shots: [
        ["audit-widelands-01.jpg", "The computer player's town after one hour of game time"],
        ["audit-widelands-02.jpg", "Main menu"],
        ["audit-widelands-03.jpg", "Start of a free game"],
        ["audit-widelands-04.jpg", "Building spaces switched on"],
        ["audit-widelands-05.jpg", "Stock, statistics and encyclopedia windows"],
        ["audit-widelands-06.jpg", "The same town with the minimap"]
      ]
    },
    {
      num: "#21", name: "FreeOrion", tone: "bad", tag: "Weakest base to sell",
      version: "Version 0.5.1.2 \u00b7 C++ and Python \u00b7 GPL 2, content CC BY-SA 3.0",
      verdict: "Content is real data and the game plays. The licence, the first hour and the cost of every new kind of mechanic count against it.",
      scores: [
        ["Build", "Failed with the current Visual Studio until two build settings were changed. Then 8 min 41 s, no errors.", "warn"],
        ["Licence", "GPL version 2 for code, CC BY-SA 3.0 for art and content. Nothing can be closed, edited content stays share-alike.", "bad"],
        ["Code", "249,000 lines of C++ on Boost, 54,000 of Python. No tests on the rules. Two people made 92 % of last year's commits.", "warn"],
        ["Mechanics", "New content is script only. A new kind of rule is C++ in 6 to 8 files plus hand-written AI.", "warn"],
        ["First hour", "No tutorial. Blurry on a 4K laptop. I ended five turns without giving an order and nothing stopped me.", "bad"],
        ["To replace", "2,221 art files, 42 sounds, about 870 content scripts, 5,082 texts.", "warn"],
        ["Main risk", "Combat is automatic with random targets, and player-controlled combat fights the design.", "bad"]
      ],
      ideas: [
        { num: "#111", pick: true, title: "Sharp window, then a real interface scale",
          gain: "Stops the game looking broken on current laptops.",
          cost: "sharpness is a window setting plus fixes. A scale runs through the GUI library and 68,000 lines of windows.", time: "about 1 week for sharpness, 2 to 3 months for the scale" },
        { num: "#112", pick: true, title: "A guided first game and a prompt before an idle turn ends",
          gain: "Fixes the first hour, the biggest drop-off risk.",
          cost: "the steps are script, pointing at controls and the prompt are C++.", time: "3 to 5 weeks" },
        { num: "#113", title: "Watchable battles with fleet doctrines",
          gain: "Answers the most common complaint without changing how turns work.",
          cost: "a new window with its own drawing, a targeting rule change, AI defaults.", time: "2 to 3 months" },
        { num: "#114", then: true, title: "Events with choices: anomalies, derelicts, incidents",
          gain: "A decision every few turns, cheap to write once the frame exists.",
          cost: "new order type, popup, server handling, a default answer for the AI.", time: "2 to 3 months" },
        { num: "#115", title: "Leaders as attachable traits",
          gain: "Admirals and governors built on the existing specials: a cheap first version of characters.",
          cost: "a script-level workaround plus one panel, not a character system. The AI ignores them at first.", time: "4 to 8 weeks" },
        { num: "#116", title: "Short campaign of small maps with carried perks",
          gain: "A 60-minute session and a reason to replay.",
          cost: "new front end and save layer outside the core.", time: "2 to 3 months" },
        { num: "#117", title: "New client in Godot",
          gain: "A modern interface, scaling, controller support.",
          cost: "the upstream experiment has menus and a map only.", time: "9 to 12 months, high risk" }
      ],
      more: {
        "Seen in the build": [
          "Quick Start reaches turn 1 about 6 seconds after launch.",
          "150 turns played by the game itself took about 2 minutes: 0.55 s a turn early, 1.21 s by turn 140. A real game will be slower.",
          "On a 4K display the game draws 1280 x 800 pixels and Windows stretches them.",
          "The encyclopedia window covers the research and design screens in the default layout.",
          "A single-player game is 8 processes: client, server and 6 AI players."
        ],
        "Read in the code": [
          "The whole turn is three hand-ordered functions, about 500 lines together, and nothing tests their order.",
          "Content exists in two script formats with two parsers.",
          "The Python AI hard-codes 366 content names: rename content and the AI needs hand changes.",
          "The interface runs on an own GUI library over OpenGL 2.1 with fixed-function calls.",
          "A build click on a planet that cannot build the item does nothing and says nothing.",
          "One music track in the files."
        ],
        "Fights the code": [
          "Player-controlled or tactical combat, real-time play."
        ],
        "Not checked": [
          "A full game played by hand, large maps, multiplayer, saving and loading, sound.",
          "Whether \"FreeOrion\" is a registered trademark."
        ]
      },
      report: "reports/audit-freeorion.md", notes: "research_notes/audit/freeorion.md",
      shots: [
        ["audit-freeorion-01.jpg", "Turn 1 after Quick Start"],
        ["audit-freeorion-02.jpg", "Main menu"],
        ["audit-freeorion-03.jpg", "Research"],
        ["audit-freeorion-04.jpg", "Production"],
        ["audit-freeorion-05.jpg", "Ship design"],
        ["audit-freeorion-06.jpg", "Government"],
        ["audit-freeorion-07.jpg", "Turn 151 of a game left to play itself"]
      ]
    }
  ]
};
