# Copyleft strategy games: candidates and what it takes to sell a fork (status Dec 2026)

Research limits: gnu.org and several wiki pages returned HTTP 429/404 on many fetches, so GPLv3 text and several FAQ items could not be quoted at the primary source. Items not read at a primary source are marked UNVERIFIED. Not legal advice.

## What does the GPL require when you sell a game (source, offers, relicensing)?

### Takeaway
You may sell GPL software at any price, but every buyer gets the GPL rights (source, modify, redistribute, even for free), so you cannot rely on copy protection or exclusivity of the code. You cannot relicense code you do not own; the original contributors' consent is needed.

### Cited Findings
- Selling is allowed: "You are allowed to sell copies of the modified program commercially, but only under the terms of the GNU GPL"; the FAQ also says the GPL allows charging any price, apart from the written-offer case - [FSF GPL FAQ, GPLCommercially / DoesTheGPLAllowMoney](https://www.gnu.org/licenses/gpl-faq.html#GPLCommercially)
- If you provide source via a written offer, anybody who requests the source is entitled to receive it - [FSF GPL FAQ, WhatDoesWrittenOfferValid](https://www.gnu.org/licenses/gpl-faq.html#GPLCommercially)
- Recipients can pass the program on, free or paid; modified versions may be sold only under the GPL; no one can be required to pay or notify anybody as a condition of receiving the software (search-result summary of FSF pages; wording not read directly) - [FSF Selling Free Software](https://www.gnu.org/philosophy/selling.html)
- A copyright holder can release under several non-exclusive licenses, but a third party cannot withdraw the public's GPL rights ("this right cannot be withdrawn") - [FSF GPL FAQ, CanDeveloperThirdParty / ReleaseUnderGPLAndNF](https://www.gnu.org/licenses/gpl-faq.html#GPLCommercially)
- Practical relicensing example: 0 A.D. has no CLA, so relicensing to link the Steamworks SDK would need agreement from about 500 contributors - [GamingOnLinux, Oct 2022](https://www.gamingonlinux.com/2022/10/someone-released-the-foss-rts-0-ad-on-steam-without-speaking-to-the-developers/)
- GPLv3 section 6 (source or written offer valid 3 years) and section 7 (additional terms such as trademark limits) - UNVERIFIED at primary source this session (gnu.org/licenses/gpl-3.0.html returned 429); EA's Section 7 terms are confirmed below.

### Inferences
- A forker's moat can only be assets, brand, polish, support and platform presence, never code exclusivity.
- Practical compliance pack for a Steam release: a source link or source zip with each build, license text and notices in the build, CC attribution for assets.

### Gaps
- Exact FSF wording on the 3-year written offer was not read directly.

## Can you keep your own new art/content proprietary while the engine is GPL (Doom WAD model)?

### Takeaway
Likely yes if the art is separate data files that the engine merely loads, but this is a gray zone, not settled law, and it fails if the data embeds GPL code/scripts or if the asset license is CC BY-SA (share-alike on the art you modify). Get a lawyer's read before building a business on it.

### Cited Findings
- FSF FAQ: "The output of a program is not, in general, covered by the copyright on the code of the program" and "some programs, particularly video games, can have artwork/audio that is licensed separately" - [FSF GPL FAQ](https://www.gnu.org/licenses/gpl-faq.html#GPLCommercially)
- GPL permits "aggregates" of separate programs on the same medium, even with non-free software - [FSF GPL FAQ, MereAggregation](https://www.gnu.org/licenses/gpl-faq.html#GPLCommercially)
- OpenGameArt community discussions: art is usually treated as data and a game can be a collection of assets rather than a derivative; the admin says no court has settled this for CC BY-SA art. These are forum opinions, not authority - [OpenGameArt thread](https://lpc.opengameart.org/comment/28337); [GPLv3 wiki "Bundled Data" (poses the question, gives no answer)](https://gplv3.fsf.org/wiki/index.php/Bundled_Data)
- Scripts in data files that call GPL APIs can pull them under the GPL (forum view) - [Blender Artists thread](https://blenderartists.org/t/how-far-does-the-gpl-reach/615377)
- Real examples of the split model: Ur-Quan Masters ships GPL code with non-GPL content; OpenRA's engine is GPL-3 and its game data is not under the GPL - [Debian uqm-content](https://metadata.ftp-master.debian.org/changelogs/non-free/u/uqm-content/stable_copyright); [OpenRA FAQ](https://wiki.openra.net/FAQ)
- Doom/id Software model specifically: no source found this session - UNVERIFIED.

### Inferences
- Safest design for a game artist: GPL engine + your proprietary art/music/levels as a separate asset package loaded at runtime, with no GPL scripts embedded in it. Mods/maps in Lua or XML that use the game's API are the risky zone.
- If you modify or derive from CC BY-SA art (0 A.D., FreeOrion, Wesnoth), your derivative art must also be CC BY-SA. Only fully original new art stays proprietary.

### Gaps
- No FSF or court source directly on the Doom WAD model. No EU or national case law found.

## GPL on Apple App Store, Google Play, and Steam

### Takeaway
Steam: possible but Valve's own docs flag GPL as problematic with the Steamworks SDK; real GPL games are on Steam, mainly released or approved by the copyright holders. App Store: historically contested (VLC removed Jan 2011); Google Play has no known problem. Current Apple practice UNVERIFIED.

### Cited Findings
- Valve: copyleft "will be problematic when combining code with the Steamworks SDK"; "The best-known example is GPL"; if incompatible code is present "YOU MUST NOT DISTRIBUTE YOUR APPLICATION VIA STEAM"; GPL apps can be there with the author's permission or if the SDK use doesn't trigger copyleft - [Steamworks docs: distributing open source](https://partner.steamgames.com/doc/sdk/uploading/distributing_opensource)
- Phoronix: Steam does host GPL titles (Blender, Warsow, Aquaria, Gish); steamshim wraps the SDK in a separate process to avoid linking - [Phoronix](https://phoronix.com/news/MTQ4NTY); [steamshim](https://github.com/etfdevs/steamshim)
- Warzone 2100 Steam page was criticised by users as lacking the GPL/EULA and crediting "Underdone Gaming" as publisher; forum opinion only - [Steam discussion](https://steamcommunity.com/app/1241950/discussions/0/4052614347230090648)
- VLC iOS: a VLC developer asked Apple to pull it; removed 7 Jan 2011. FSF counsel said App Store usage restrictions breach the GPL; a later FSF engineer said nothing in the GPL requires Apple to pull the app - [VLC-devel list](https://mailman.videolan.org/pipermail/vlc-devel/2010-November/077044.html); [Engadget 2011](https://www.engadget.com/2011-01-09-the-gpl-the-app-store-and-you.html); [9to5Mac](https://9to5mac.com/2011/01/07/vlc-for-ios-removed-from-the-app-store/); [Michel Fortin blog](https://michelf.ca/blog/2011/gpl-ios-app-store)
- Mindustry (GPL-3) is distributed on Google Play and itch/F-Droid/Flathub per its README (no Steam mention in README, but the paid Steam release exists) - [Mindustry README](https://raw.githubusercontent.com/Anuken/Mindustry/master/README.md); [Steam page](https://store.steampowered.com/app/1127400)
- OpenTTD left Steam in March 2026 after Atari's involvement (single secondary report) - [PC Gamer, 20 Mar 2026](https://www.pcgamer.com/au/games/sim/openttd-asks-people-to-please-stop-being-mad-at-atari-for-forcing-the-game-off-steam-openttd-as-a-project-retains-its-full-independence-and-you-can-still-get-it-for-free/)

### Inferences
- As the sole copyright holder of your own code, you can ship to any store; as a forker of other people's GPL code you cannot grant Apple/Valve extra permissions, so iOS and SDK-linked Steam builds carry real risk. Using a process-separated Steam shim reduces the SDK issue (the shim author's view, untested legally).
- Mobile: Android/Google Play is the safer second platform; iOS is high risk for forks of third-party GPL code.

### Gaps
- No current (2025-2026) Apple policy statement or FSF position found. Whether Steam still hosts Wesnoth officially (a SteamDB listing exists, release date 2 May 2018, free) is partly confirmed only - [SteamDB Wesnoth 599390](https://steamdb.info/app/599390).

## Candidate verification

### Takeaway
Best candidates for selling: those with clean licenses and no NC assets, where YOU replace the art: Freeciv/Freeciv21 (GPL, ruleset-friendly), Warzone 2100 (GPL code, GPL/CC assets), Wesnoth (strong brand, art CC BY-SA/GPL, many contributors), FreeOrion (GPL-2 code, CC BY-SA art), OpenTTD engine (GPL-2, but name/brand and Steam issues), Seven Kingdoms (GPL code and data, music not free, small community). Avoid: Ur-Quan Masters content (NC), Zero-K sound/art (NC-ND), Ares/Antares assets (NC), OpenRA data. EA C&C code: license forbids using the name.

### Cited Findings (per project)

**EA Command & Conquer (Tiberian Dawn, Red Alert, Renegade, Generals, Zero Hour)**
- EA states full source of C&C TD/Red Alert (earlier), Renegade and Generals/Zero Hour released under GPL, hosted on EA's GitHub, with a modding-support pack; announced 27 Feb 2025 in the Steam Workshop post - [EA news](https://www.ea.com/games/command-and-conquer/news/steam-workshop-support)
- Generals/Zero Hour repo: "GPL v3 license, with additional terms applied"; archived, preservation only, no contributions; README does not say assets are included; dependencies (DirectX, STLport, Miles Sound) are not included - [README](https://raw.githubusercontent.com/electronicarts/CnC_Generals_Zero_Hour/main/README.md)
- Additional GPLv3 s.7 terms: no trademark/publicity rights; cannot distribute a modification "using any Electronic Arts trademark"; cannot claim affiliation; copyright notice must travel with distribution; modified versions must be marked and not identified as the original; if you convey and assume contractual liability you indemnify EA - [LICENSE.md](https://raw.githubusercontent.com/electronicarts/CnC_Generals_Zero_Hour/main/LICENSE.md)
- Community fork GeneralsGameCode exists (GPL-3.0); not verified as primary - [GitHub mirror](https://github.com/Ronnin2011/GeneralsGameCode)
- OpenRA mods use C&C original files under the C&C Franchise Modding Guidelines, not the GPL - [OpenRA FAQ](https://wiki.openra.net/FAQ)
- Assets (art/audio/video) of the original games: not shown as licensed in what was read - UNVERIFIED; assume NOT included. Also the indemnification clause is a business risk if you sell.

**Mindustry** (not strictly strategy: tower-defense/factory)
- Code GPL-3.0; 30.2k stars on GitHub; README says it will never contain AI-generated assets - [GitHub](https://github.com/Anuken/Mindustry)
- Parabola packaging request (2023) said non-code assets lacked clear licensing; may be resolved - [Parabola #3362](https://labs.parabola.nu/issues/3362)
- Steam $9.99 (SteamDB, Oct 2025); third-party estimate ~558K copies / $4.7M gross, rough - [SteamDB](https://steamdb.info/app/1127400); [Raijin](https://raijin.gg/app/1127400/Mindustry)
- Sold by the author, who holds the copyright: not a fork precedent. No Mindustry-clone dispute found.

**Seven Kingdoms: Ancient Adversaries (7kaa)**
- Enlight allowed a free license in 2009 (README); GPL (version not shown on page); repo the3dfxdude/7kaa archived 28 Sep 2023, latest release 2.15.6, 267 stars - [GitHub](https://github.com/the3dfxdude/7kaa)
- Data README: game data under the same GPL; original music not GPL, cannot be distributed (Enlight does not own it); intro video and a translations file excluded - [README-GameData](https://bazaar.launchpad.net/~ubuntu-branches/ubuntu/saucy/7kaa-data/saucy/revision/1/README-GameData)
- Wikipedia list: GPLv2 engine; music proprietary; source released Nov 2008 - [Wikipedia](https://en.wikipedia.org/wiki/List_of_commercial_video_games_with_later_released_source_code)
- Sprites are low-resolution with compression artifacts (OpenGameArt) - [OGA](https://opengameart.org/content/seven-kingdoms)
- 1990s pixel art and "Seven Kingdoms" name trademark status: UNVERIFIED.

**0 A.D.**
- Code GPL-2.0+, art/music CC BY-SA (version varies by file: 3.0 cited), some dirs MIT/LGPL - [Creative Commons case study](https://wiki.creativecommons.org/wiki/Case_Studies/0_A.D.); [Debian](https://sources.debian.org/copyright/license/0ad/0.27.0-2); [LICENSE.txt](https://www.github.com/0ad/0ad/blob/master/LICENSE.txt)
- Repo moved to gitea.wildfiregames.com; GitHub archived 9 Sep 2024 - [GitHub](https://github.com/0ad/0ad)
- Precedent: in Oct 2022 an unknown party uploaded 0 A.D. to Steam at 8 EUR; Wildfire Games asked players not to buy, warned of malware, cited impersonation; Valve removed it; devs conceded the uploader likely had licence rights - [GamingOnLinux](https://www.gamingonlinux.com/2022/10/someone-released-the-foss-rts-0-ad-on-steam-without-speaking-to-the-developers/)
- Trademark of "0 A.D." not found - UNVERIFIED.

**The Battle for Wesnoth**
- Code GPL v2+; all visual and audio assets GPL v2+ or CC BY-SA 4.0 (future contributions default to CC BY-SA 4.0) - [Wesnoth copyrights](https://wiki.wesnoth.org/Wesnoth:Copyrights)
- Official Steam release (free), SteamDB date 2 May 2018 - [SteamDB](https://steamdb.info/app/599390)
- Trademark/name policy not found - UNVERIFIED.

**Freeciv / Freeciv21**
- Freeciv code and media GPLv2+, Freeciv 3.2.0 released 17 Jul 2025 - [LibreGameWiki](https://libregamewiki.org/Freeciv); [Debian copyright](https://metadata.ftp-master.debian.org/changelogs/main/f/freeciv/stable_copyright)
- Freeciv21 (Longturn) GPL v3+ - [GitHub](https://github.com/longturn/freeciv21)
- Forum: graphic authors were asked to relicense/dual license for GPL2+; some tilesets from other sources may differ - [Freeciv forum](https://forum.freeciv.org/f/viewtopic.php?p=105540)
- Freeciv name trademark: UNVERIFIED.

**FreeOrion**
- Code GPL-2; creative content CC BY-SA 3.0 (via Debian summary); some third-party LGPL-2.1+/BSL files - [Debian copyright](https://metadata.ftp-master.debian.org/changelogs/main/f/freeorion/stable-kfreebsd_copyright); [assets repo](https://www.github.com/freeorion/freeorion-assets)

**Warzone 2100**
- Wikipedia list: GPL-2.0+ code; assets GPL-2.0+ and CC; Debian says original data, videos and music were also GPL-2+ at release; Fedora lists CC BY-SA components - [Wikipedia list](https://en.wikipedia.org/wiki/List_of_commercial_video_games_with_later_released_source_code); [COPYING.README](https://raw.githubusercontent.com/Warzone2100/warzone2100/master/COPYING.README); [Fedora](https://packages.fedoraproject.org/pkgs/warzone2100/warzone2100/index.html)
- Steam page is free; a third-party publisher "Underdone Gaming" credit drew complaints - [Steam discussion](https://steamcommunity.com/app/1241950/discussions/0/4052614347230090648)

**OpenTTD**
- Code GPL-2; OpenGFX GPL v2; OpenMSX GPL v2; OpenSFX CC BY-SA 3.0, libre only since 1.0.0 (12 Mar 2021) - [LibreGameWiki](https://libregamewiki.org/OTTD); [Debian copyright](https://metadata.ftp-master.debian.org/changelogs/main/o/openttd/stable_copyright)
- Steam: free listing, but removal in March 2026 reported - [PC Gamer](https://www.pcgamer.com/au/games/sim/openttd-asks-people-to-please-stop-being-mad-at-atari-for-forcing-the-game-off-steam-openttd-as-a-project-retains-its-full-independence-and-you-can-still-get-it-for-free/); [Steam page](https://store.steampowered.com/app/1536610/OpenTTD)
- Risk: Transport Tycoon trade dress / Atari; forking a transport tycoon is exposed.

**Simutrans**
- Engine Artistic License; pak128 graphics assumed Artistic License 2.0 unless noted, sounds only with pakset, mixed licenses, older Debian bugs said non-free; Artistic License forbids charging for the package itself (but allows aggregation in commercial software) - [Simutrans forum](https://forum.simutrans.com/index.php?msg=180403); [Debian pak64 copyright](https://metadata.ftp-master.debian.org/changelogs/main/s/simutrans-pak64/oldstable_copyright); [pak128 repo](https://github.com/mvdw/pak128)
- Not copyleft GPL; treat as unclear/risky for sale - verify each pakset (UNVERIFIED current license).

**Micropolis**
- GPLv3+ with extra terms: no trademark or publicity rights, cannot use "SimCity" or claim EA affiliation; renamed to Micropolis for that reason - [Debian README](https://sources.debian.org/src/micropolis-activity/0.0.20071228-7/README/); [Fedora legal thread](https://listman.redhat.com/archives/fedora-legal-list/2008-June/000286.html)
- GitHub page says "MICROPOLIS" is a registered trademark exclusively licensed to Micropolis GmbH - [SimHacker/micropolis](https://github.com/SimHacker/micropolis) (read via search summary)

**Ur-Quan Masters (trap confirmed)**
- Code GPL-2+; content CC BY-NC-SA 2.5, not commercially redistributable; Reiche and Ford keep copyright of content and characters - [Debian uqm-content](https://metadata.ftp-master.debian.org/changelogs/non-free/u/uqm-content/stable_copyright); [Guix thread](https://issues.guix.gnu.org/27950); [Steam page 2645580](https://store.steampowered.com/app/2645580)

**OpenRA (trap confirmed)**
- Engine GPL-3; needs original C&C/RA files under the C&C Franchise Modding Guidelines, not covered by the GPL; Dune 2000 needs original discs - [OpenRA FAQ](https://wiki.openra.net/FAQ); [OpenRA download](https://www.openra.net/download)

**Endless Sky** (not strategy proper)
- Code GPL-3+; images CC BY-SA 4.0 with some public domain/CC-BY; free on Steam - [Debian copyright](https://metadata.ftp-master.debian.org/changelogs/main/e/endless-sky/testing_copyright); [LibreGameWiki](https://libregamewiki.org/Endless_Sky)

**Colobot: Gold Edition**: GPL-3+ code and content (list sources); no primary check - [Wikipedia list](https://en.wikipedia.org/wiki/List_of_commercial_video_games_with_later_released_source_code)

**Zero-K / BAR / Recoil**: Zero-K licensing sources conflict (GPL/PD; sound CC BY-NC-ND) - [Wikipedia Zero-K](https://www.wikipedia.org/wiki/Zero-K); [Spring wiki mirror](https://github-wiki-see.page/m/beyond-all-reason/springrts_engine_wiki_mirror/wiki/Games). NC-ND parts exclude them from sale as-is. BAR/Recoil license: not found.

**Other copyleft strategy titles from the Wikipedia list**: Tribal Trouble (GPLv2 engine, freeware content, source released Sep 2014), Kaiser II (GPL, 2003), Ares/Antares (LGPLv3 engine, NC assets) - [Wikipedia list](https://en.wikipedia.org/wiki/List_of_commercial_video_games_with_later_released_source_code)

**Unciv** (non-copyleft, for contrast): MPL-2.0, free, not on Steam; no paid-clone evidence found - [GitHub](https://github.com/yairm210/Unciv)

### Inferences
- Only copyright holders can sell without friction (Mindustry). For forks, the realistic route is: replace all art (you are an artist), rename (project names may be trademarked), ship under GPL for code, keep your art separately licensed.
- Commercial strategy GPL games with assets that were originally paid products (7kaa, Warzone 2100, Tribal Trouble) have the cleanest "original art by pros" story, but 7kaa music is not free.

### Gaps (UNVERIFIED, not checked this session)
FreeCol, Widelands, MegaGlest, Globulation 2, Bos Wars, Unknown Horizons, Lincity-NG, TripleA, Crimson Fields, Advanced Strategic Command, LGeneral, Hedgewars, Ancient Beast, Lordsawar, Liberal Crime Squad, Singularity, Thrive, VCMI, fheroes2, OpenXcom, OpenRCT2, Jagged Alliance 2 source (non-commercial license claimed in the brief), last-commit dates and community sizes for most projects, and the EA TD/RA repo contents/dates.

## Business reality: why would anyone pay for a fork; examples that sell

### Takeaway
Paying customers buy convenience, polish, a store presence, updates and the author's brand, not code. Evidence of success exists only for the original authors (Mindustry); evidence for forkers is thin and has had backlash (0 A.D. Steam listing taken down).

### Cited Findings
- Mindustry: solo dev Anuke, free from GitHub/itch, paid Steam and app stores (store versions reported to have no extra features, per a review site) - [Gappsy](https://gappsy.com/tools/mindustry/); Steam $9.99; third-party estimate 558.4K copies, $4.7M gross - [Raijin](https://raijin.gg/app/1127400/Mindustry)
- Shattered Pixel Dungeon: GPLv3, solo dev Evan Debenham, sold on GOG, free on Flathub with optional donation; Google Play/iOS pricing not confirmed - [GOG](https://www.gog.com/game/shattered_pixel_dungeon); [Flathub](https://flathub.org/apps/com.shatteredpixel.shatteredpixeldungeon)
- 0 A.D. unofficial Steam release at 8 EUR drew public backlash and takedown - [GamingOnLinux](https://www.gamingonlinux.com/2022/10/someone-released-the-foss-rts-0-ad-on-steam-without-speaking-to-the-developers/)
- Endless Sky is free on Steam; no paid-sale evidence found - [Steam](https://store.steampowered.com/app/404410/Endless_Sky)

### Inferences
- A forker needs a clearly different game (new name, art, content, balance) to avoid being seen as a repackager and to survive recipients redistributing for free.

### Gaps
- No revenue data for any forked GPL strategy game; no Mindustry-clone dispute found; Endless Sky and Shattered Pixel revenue unknown.
