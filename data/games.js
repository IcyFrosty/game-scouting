/* Game cards and the set-aside lists. index.html draws them; the lead, the three summary boxes and the footer sit in index.html.
   Order = ranking (best base first). Numbers (#86 ...) are fixed references into the report: never reuse or renumber them.
   Facts come from reports/Sellable open source strategy games.md, sections 1b and 1c: state nothing more strongly than the report does.
   lic.kind: "gpl" (full source to every buyer), "mpl" (file-level), "pd" (no duty). */

window.SITE = {
  status: "Research 18 Dec 2026",
  repo: "https://github.com/IcyFrosty/game-scouting"
};

window.GAMES = [
  {
    num: "#86", name: "Widelands", tag: "Pick",
    genre: "Settlement and economy builder, Settlers II style",
    why: "Deep, finished game: roads, production chains, 5 tribes, campaigns, AI opponents.",
    catchText: "The whole game stays open, so anyone may rebuild our version. Close to Settlers II: names and look must differ.",
    lic: { kind: "gpl", name: "GPL-2+", duty: "full source to buyers" },
    more: {
      "Adding mechanics": "Tribes, buildings, wares and scenarios are Lua files. New systems need C++ in a large engine.",
      "State": "v1.3.1 (Feb 2026), commits in Dec 2026, tests and CI, 3.2k GitHub stars.",
      "Licence": "GPL-2+ code, Creative Commons art per folder. Publish the full source, replace the art."
    },
    videos: [
      { label: "Trailer", id: "MGeZtLQJLaQ", len: "3:28", year: 2025 },
      { label: "Gameplay", id: "7nMRZ-3hzxo", len: "13:54", year: 2020 }
    ],
    links: [["Website", "https://www.widelands.org/"], ["Source", "https://github.com/widelands/widelands"]],
    shots: [
      ["01-widelands_1.jpg", "Amazon tribe, military strength view"],
      ["01-widelands_2.jpg", "Atlantean tribe"],
      ["01-widelands_3.jpg", "Barbarian tribe searching for mining resources"]
    ]
  },
  {
    num: "#3", name: "Unciv", tag: "Runner-up",
    genre: "Complete 4X on a hex map, Android and desktop",
    why: "Cities, tech, policies, diplomacy and AI all work. 11 authors committed in 5 days.",
    catchText: "A Civilization V remake that Steam declined to host. Needs its own rules, names and art, and may still be refused.",
    lic: { kind: "mpl", name: "MPL-2.0", duty: "Unciv's files stay open, ours can stay closed" },
    more: {
      "Adding mechanics": "JSON mods replace every nation, unit, tech and building. Genuinely new abilities need Kotlin.",
      "State": "v5.0.7 (13 Dec 2026), 11.7k GitHub stars.",
      "Licence": "Every Unciv file we ship or change stays open. Our new files and art can stay closed. A few bundled icons have no stated licence."
    },
    videos: [
      { label: "Trailer", id: "u28tWIsC01E", len: "1:30", year: 2023 },
      { label: "Gameplay", id: "O_qNLmeyqWE", len: "30:34", year: 2020 }
    ],
    links: [["Website", "https://yairm210.itch.io/unciv"], ["Source", "https://github.com/yairm210/Unciv"]],
    shots: [
      ["02-unciv_1.jpg", ""],
      ["02-unciv_2.jpg", "Diplomacy: a trade offer"],
      ["02-unciv_3.jpg", ""]
    ]
  },
  {
    num: "#21", name: "FreeOrion",
    genre: "Space 4X with its own design",
    why: "Not a clone: species, ship design, supply ranges, influence.",
    catchText: "Still version 0.5 after 20 years. About 2 developers, dated interface, desktop only.",
    lic: { kind: "gpl", name: "GPL-2 + CC BY-SA", duty: "code and derived content stay open" },
    more: {
      "Adding mechanics": "Techs, buildings, species and ship parts are scripts (Python-based). The engine is C++.",
      "State": "v0.5.1.2 (Feb 2026), commits in Dec 2026, 507 open issues.",
      "Licence": "Art, music, text and content scripts are CC BY-SA 3.0: everything built on them stays share-alike."
    },
    videos: [
      { label: "Gameplay", id: "RbDgpzeqwHA", len: "3:27:08", year: 2025 }
    ],
    links: [["Website", "https://www.freeorion.org/"], ["Source", "https://github.com/freeorion/freeorion"]],
    shots: [
      ["03-freeorion_1.jpg", "Galaxy map with system statistics"],
      ["03-freeorion_2.jpg", "Galaxy map with combat report"],
      ["03-freeorion_3.jpg", ""]
    ]
  },
  {
    num: "#22", name: "0 A.D.",
    genre: "Historical real-time strategy, Age of Empires II depth",
    why: "14+ factions, economy, formations, naval combat.",
    catchText: "The heaviest base: custom 3D engine and thousands of art assets to replace.",
    lic: { kind: "gpl", name: "GPL-2+ + CC BY-SA", duty: "code and derived art stay open" },
    more: {
      "Adding mechanics": "Units and factions are XML templates, rules are JavaScript, mods are folders. A full editor exists.",
      "State": "Release 28 (Feb 2026), the first without the Alpha label.",
      "Licence": "About 500 authors and no contributor agreement, so the licence cannot change.",
      "Warning": "In Oct 2022 a third party sold it on Steam for EUR 8 under the 0 A.D. name. The developers objected and Valve removed it."
    },
    videos: [
      { label: "Trailer", id: "BLWinTgpqLQ", len: "1:22", year: 2026 },
      { label: "Gameplay", id: "tFnv8IvoytY", len: "26:44", year: 2026 }
    ],
    links: [["Website", "https://play0ad.com/"], ["Source", "https://gitea.wildfiregames.com/0ad/0ad"]],
    shots: [
      ["04-0ad_1.jpg", "Maurya village"],
      ["04-0ad_2.jpg", "Carthaginian biremes"],
      ["04-0ad_3.jpg", "Republican Roman village"]
    ]
  },
  {
    num: "#87", name: "Globulation 2",
    genre: "Real-time strategy without unit orders",
    why: "You set priorities and the units organise themselves. Runs in the browser, on phones and on desktop.",
    catchText: "Tiny community (54 stars), fast-changing code. Whether a GPL-3 fork can go on the iOS App Store is contested.",
    lic: { kind: "gpl", name: "GPL-3", duty: "full source to buyers" },
    more: {
      "Adding mechanics": "JavaScript scripting and map generators inside a 725k-line C++ engine.",
      "State": "Commits on 11 Dec 2026. An AGENTS.md file in the repo points to development with AI agents.",
      "Licence": "Old third-party art with vague sources: replace it."
    },
    videos: [
      { label: "Trailer", id: "t6Q3ZpY9aTM", len: "0:30", year: 2026 },
      { label: "Gameplay", id: "wggchoTwJfU", len: "9:15", year: 2025 }
    ],
    links: [["Play in browser", "https://app.glob2.online/play/"], ["Website", "https://globulation2.org/"], ["Source", "https://github.com/Globulation2/glob2"]],
    shots: [
      ["05-globulation2_1.jpg", "Colony under raid"],
      ["05-globulation2_2.jpg", "Economy: inn and wheat"],
      ["05-globulation2_3.jpg", ""]
    ]
  },
  {
    num: "#88", name: "Endgame: Singularity", tag: "Small and fast",
    genre: "Management sim: you are an escaped AI",
    why: "A small Python code base: the easiest of all to change.",
    catchText: "Small, text-heavy game. We would add most of the game and all of the presentation.",
    lic: { kind: "gpl", name: "GPL-2+", duty: "full source to buyers" },
    more: {
      "Adding mechanics": "Python and pygame with data files.",
      "State": "v1.1 (Jun 2025), 421 GitHub stars.",
      "Licence": "Data is CC BY-SA 3.0 (not re-checked)."
    },
    videos: [
      { label: "Gameplay", id: "a31T2hjv1Fo", len: "20:53", year: 2026 }
    ],
    links: [["Source", "https://github.com/singularity/singularity"]],
    shots: [
      ["06-singularity_1.jpg", "Version 1.0.0"],
      ["06-singularity_2.jpg", "Older version 0.28"]
    ]
  },
  {
    num: "#18, #17", name: "Freeciv21 and Freeciv",
    genre: "Civilization II-style 4X",
    why: "Complete 4X with AI and multiplayer.",
    catchText: "Civ-clone family, dated interface, desktop only.",
    lic: { kind: "gpl", name: "GPL-3+ / GPL-2", duty: "full source to buyers" },
    more: {
      "Adding mechanics": "Rulesets are text files changed without recompiling, plus Lua.",
      "State": "Freeciv21 v3.1.3 (Sep 2026), Freeciv 3.2.7 (Nov 2026).",
      "Licence": "Per a Freeciv forum thread, some tiles derive from Civilization II graphics and no licence for them could be found: replace all art."
    },
    videos: [
      { label: "Gameplay (Freeciv)", id: "mxQRgkBUANk", len: "39:08", year: 2024 }
    ],
    links: [["Freeciv21 source", "https://github.com/longturn/freeciv21"], ["Freeciv website", "https://www.freeciv.org/"], ["Freeciv source", "https://github.com/freeciv/freeciv"]],
    shots: [
      ["07-freeciv_1.jpg", "Freeciv21"],
      ["07-freeciv_2.jpg", "Freeciv 3.1, hex map"],
      ["07-freeciv_3.jpg", "Freeciv 3.0 with the alien ruleset"]
    ]
  },
  {
    num: "#89", name: "Colobot: Gold Edition",
    genre: "Program your robots to solve missions",
    why: "The player writes code in a C-like language to command the robots.",
    catchText: "Niche concept, slow project, and the name likely belongs to Epsitec (unverified).",
    lic: { kind: "gpl", name: "GPL-3", duty: "full source to buyers" },
    more: {
      "Adding mechanics": "Missions and mods. The engine is C++.",
      "State": "0.2.2-alpha (Dec 2024), last commit Aug 2026.",
      "Licence": "Asset licence not stated on the repo page (unverified)."
    },
    videos: [
      { label: "Promo", id: "z67XZ155b6g", len: "2:39", year: 2015 },
      { label: "Bot demo", id: "jsRkHRhap2g", len: "1:29", year: 2020 }
    ],
    links: [["Website", "https://colobot.info/"], ["Source", "https://github.com/colobot/colobot"]],
    shots: [
      ["08-colobot_1.jpg", "Alpha 0.1.5"],
      ["08-colobot_2.jpg", ""],
      ["08-colobot_3.jpg", "Older version 0.1.2"]
    ]
  },
  {
    num: "#90", name: "Unknown Horizons",
    genre: "Island economy and trade, Anno 1602 style",
    why: "A Godot 4 port of the game exists next to the old Python version.",
    catchText: "The team calls the old engine dead, and no playable build of the Godot port was confirmed.",
    lic: { kind: "gpl", name: "GPL-2", duty: "full source to buyers" },
    more: {
      "Adding mechanics": "We would be finishing the Godot port before adding anything.",
      "State": "Commits on 17 Dec 2026.",
      "Licence": "Art and music under their own licences (not checked)."
    },
    videos: [
      { label: "Gameplay", id: "IKmOB9LNU9I", len: "22:19", year: 2019 }
    ],
    links: [["Website", "https://unknown-horizons.org/"], ["Source", "https://github.com/unknown-horizons/unknown-horizons"], ["Godot port", "https://github.com/unknown-horizons/godot-port"]],
    shots: [
      ["09-unknown-horizons_1.jpg", ""],
      ["09-unknown-horizons_2.jpg", "Older version, 2011"],
      ["09-unknown-horizons_3.jpg", "Older version, 2011"]
    ]
  },
  {
    num: "#91", name: "Lincity-NG",
    genre: "City simulation",
    why: "Maintained: release 2.15.0 in May 2026.",
    catchText: "Limited depth in a genre full of far richer rivals.",
    lic: { kind: "gpl", name: "GPL-2+", duty: "full source to buyers" },
    more: {
      "Adding mechanics": "C++.",
      "State": "2.15.0 (May 2026).",
      "Licence": "Separate data licence (not checked)."
    },
    videos: [
      { label: "Gameplay", id: "vLmiqLxD2Eo", len: "45:21", year: 2024 }
    ],
    links: [["Source", "https://github.com/lincity-ng/lincity-ng"]],
    shots: [
      ["10-lincity-ng_1.jpg", "Early city with a port"],
      ["10-lincity-ng_2.jpg", "Older version, 2015"],
      ["10-lincity-ng_3.jpg", "Older version, 2015"]
    ]
  },
  {
    num: "#92", name: "FreeCol",
    genre: "Colonization (1994) recreated",
    why: "Complete game: colonies, trade, independence war.",
    catchText: "A close copy of one commercial game, and no release since Jul 2024.",
    lic: { kind: "gpl", name: "GPL-2", duty: "full source to buyers" },
    more: {
      "Adding mechanics": "Rules in one XML file, simple Java.",
      "State": "v1.2.0 (Jul 2024), 2 active developers.",
      "Licence": "Some content is CC BY 4.0."
    },
    videos: [
      { label: "Overview", id: "8et8Sc6zmwY", len: "14:49", year: 2017 },
      { label: "Long play", id: "MDdt7u0tfAc", len: "2:48:03", year: 2023 }
    ],
    links: [["Website", "https://www.freecol.org/"], ["Source", "https://github.com/FreeCol/freecol"]],
    shots: [
      ["11-freecol_1.jpg", ""],
      ["11-freecol_2.jpg", "Map editor"]
    ]
  },
  {
    num: "#8", name: "C-evo: New Horizons",
    genre: "Civilization II-style 4X",
    why: "The only base with no licence duty: the code is public domain.",
    catchText: "Written in Pascal, one maintainer, art licence unknown.",
    lic: { kind: "pd", name: "Public domain code", duty: "no duty" },
    more: {
      "Adding mechanics": "No data-driven content found: every change is Pascal code.",
      "State": "1.3.9 (Jan 2026).",
      "Licence": "The art licence is unknown, so the art cannot be used."
    },
    videos: [
      { label: "Gameplay", id: "xKNaJljsqG0", len: "25:19", year: 2024 }
    ],
    links: [["Website", "https://app.zdechov.net/c-evo"]],
    shots: [
      ["12-c-evo_1.jpg", ""],
      ["12-c-evo_2.jpg", ""]
    ]
  }
];

/* Collapsed sections under the ranking. */
window.ASIDE = [
  {
    title: "Templates and engines",
    note: "MIT licence, so a closed-source sale is allowed. But there is no game yet.",
    items: [
      ["#2", "godot-open-rts", "Godot 4 RTS template, one faction, last commit Jan 2025"],
      ["#7", "Outpost Assault", "Godot 4 tower defence template"],
      ["#12", "OpenRTS", "Java RTS engine"],
      ["#15", "Archon-Engine", "Unity grand-strategy engine, one author, \"not production-ready\""],
      ["#16", "Masendor", "Python battle game, development on hold. Several sounds have no stated licence"]
    ]
  },
  {
    title: "Dropped",
    items: [
      ["#94", "Beyond All Reason", "The best RTS in the pool, but it signed with Hooded Horse for a paid Steam edition"],
      ["#93, #95", "TripleA, Ancient Beast", "Board and grid games, the style we set aside"],
      ["#96", "UFO: Alien Invasion", "Last stable release 2014"],
      ["#97", "Liberal Crime Squad", "No active fork found"],
      ["#98", "Crimson Fields, Advanced Strategic Command, LGeneral, LordsAWar", "Old hex wargames"],
      ["#10", "YouTD2", "Non-commercial art"],
      ["#13", "Zone of Control", "Dead since 2019"],
      ["#14", "Foray", "Too small"],
      ["#27", "Micropolis", "Registered name, SimCity heritage"]
    ]
  },
  {
    title: "Already on Steam",
    note: "Store search by title, 18 Dec 2026. Each already has a Steam page: sold, free or announced.",
    items: [
      ["#1, #5", "Tanks of Freedom", "Sequel sold by its author, EUR 5.89"],
      ["#4", "Star Ruler 2", "EUR 16.79"],
      ["#6", "Standard of Iron", "Store page up, release Q2 2027"],
      ["#9", "Roboden", "EUR 0.88"],
      ["#25", "Mindustry", "EUR 9.99"],
      ["#23", "Seven Kingdoms", "EUR 2.39"],
      ["#26", "Command & Conquer", "Remastered Collection sold by Electronic Arts"],
      ["#24", "OpenTTD", "Store page, no price shown"],
      ["#11, #19, #20, #28", "Allegiance, Warzone 2100, Battle for Wesnoth, Endless Sky", "Free"],
      ["", "MegaGlest, Thrive", "EUR 0.99 and EUR 2.79"],
      ["", "Hedgewars, Zero-K, Simutrans, Tribal Trouble: Resurrected", "Free"]
    ]
  },
  {
    title: "On hold: old board games with new hooks",
    note: "Public-domain board games (L'Attaque, War-Chess, Rithmomachia, Camelot) rebuilt with campaigns, daily puzzles and run-based modes. Set aside because moving pieces on a board felt too old-school.",
    links: [["Animated mock-ups, 12 modes", "mockups/old-games-animatic/index.html"]]
  }
];
