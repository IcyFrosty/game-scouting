# Legal limits on reusing another game's mechanics, rules, code and content (solo dev, EU, worldwide sales, as of Dec 2026)

Method note: ~18 tool calls. Several primary sources failed to load (copyright.gov FL-108 404, eCFR redirect, GNU FAQ 429, Spry Fox opinion not found). Claims from memory without a fetched source are marked UNVERIFIED and given the canonical URL to check.

## 1. Game mechanics and rules: copyrightable?

### Takeaway
Rules and mechanics as such are not protected by copyright in the US or EU. What is protected is concrete expression: code, art, audio, rules text wording, card text, and (US case law) the overall look and feel as a selection and arrangement of visual expression. The EU has no look-and-feel doctrine for games, but the EU copyright test (author's own intellectual creation) protects expression and the CJEU says functionality is not protected.

### Cited Findings
- US Copyright Office Circular 33 is titled "Works Not Protected by Copyright" (the circular exists; its text did not load, so the games passage is not quoted) - [Circular 33 PDF](https://www.copyright.gov/circs/circ33.pdf)
- CJEU C-406/10 SAS Institute v World Programming: functionality of a computer program, its programming language and data file format are not "forms of expression" and are not protected by copyright as such; the SAS language and file format could be protected only if they are the author's own intellectual creation; copying code or manual text is still infringement (WPL's manual was found infringing by the English High Court) - [Pinsent Masons/Out-Law](https://www.pinsentmasons.com/out-law/news/computer-program-functionality-not-copyrightable-but-programming-languages-and-file-formats-may-be-protected-by-the-copyright-directive-ecj-rules); [SCL analysis](https://www.scl.org/2451-sas-institute-inc-v-world-programming-ltd-report-and-analysis/)
- Practical effect: you may reproduce functionality by observing, studying and testing behaviour of a program without copying code or manual - [SCL](https://scl.org/?p=2550)
- DaVinci Editrice v. ZiKo Games (N.D. Cal., 2016 summary judgment, district court, not Ninth Circuit; appeal status not confirmed): Bang! card game clone "Legends of the Three Kingdoms" held non-infringing; similar elements (roles, characters, interactions) were not expressive, and expressive elements were not substantially similar - [Legal Moves Law Firm summary](https://legalmoveslawfirm.com/cloned-tabletop-game-copyright-law/)
- Rule text, board art, card text: expressive text and art are copyrightable (SAS manual example above). UNVERIFIED for games specifically from fetched text; the US rule that the rules themselves are an unprotected "method" while their written wording is protected is in 37 CFR 202.1(b) and Circular 33 - [eCFR 202.1](https://www.ecfr.gov/current/title-37/chapter-II/subchapter-A/part-202/section-202.1) (did not load); FL-108 [https://www.copyright.gov/fls/fl108.html](https://www.copyright.gov/fls/fl108.html) (404 at fetch, URL may have moved). UNVERIFIED.

### Inferences
- Recreating the rules of a strategy game from scratch (own code, own art, own text, own names) is legally safe from copyright; the risk is in expression, names and patents.
- EU vs US: the US has look-and-feel/"total concept" claims that clone plaintiffs use; EU has SAS (functionality free) plus national unfair-competition/slavish-imitation law. UNVERIFIED how national law treats slavish imitation; I did not research it.

### Gaps
- Primary text of FL-108 and 37 CFR 202.1(b) not retrieved. National law not researched. Post-2016 US clone cases through 2026 not found beyond those listed below; no new landmark case found.

## 2. Where clones lost

### Takeaway
Clones lost when they copied the visual and audiovisual expression and trade dress almost wholesale (Tetris/Mino), or when the target game's specific expressive elements (art, theme, names, UI layout) were copied around the same rules (Triple Town/Yeti Town reached settlement). Clones won when only rules/mechanics and generic roles were copied (Bang! case).

### Cited Findings
- Tetris Holding v. Xio Interactive, 863 F.Supp.2d 394 (D.N.J. 2012, Judge Wolfson): Xio had tried to license Tetris and was refused, then released Mino; court compared overall look and feel via the lay observer test, found differences "slight and insignificant," held the visual expression akin to literal copying, and also found trade dress infringement; permanent injunction followed in 2013 - [Wikipedia](https://en.wikipedia.org/wiki/Tetris_Holding,_LLC_v._Xio_Interactive,_Inc.); [Loeb & Loeb](https://www.loeb.com/en/insights/publications/2012/06/tetris-holding-llc-v-xio-interactive-inc); [Proskauer](https://newmedialaw.proskauer.com/2012/06/19/videogame-app-developer-breaks-the-rules-on-copyright-infringement/); [IPWatchdog](https://ipwatchdog.com/2013/02/12/tetris-gets-permanent-injunction-against-xio/); opinion [Justia](https://docs.justia.com/cases/federal/district-courts/new-jersey/njdce/3:2009cv06115/235418/61)
- Spry Fox v. Lolapps/6waves (W.D. Wash. No. 2:12-cv-00147, Judge Jones, 2012): motion to dismiss the copyright claim denied; court found plausible substantial similarity (intrinsic and extrinsic) between Triple Town and Yeti Town; settled Oct 2012 with Yeti Town's copyright transferred to Spry Fox. Only secondary sources found - [Wikipedia](https://en.wikipedia.org/wiki/Spry_Fox,_LLC_v._Lolapps,_Inc.); [Game Developer](https://gamedeveloper.com/business/there-is-substantial-similarity-between-i-triple-town-i-and-i-yeti-town-i---u-s-court); [Wikipedia Triple Town](https://en.wikipedia.org/wiki/Triple_Town)
- Platform enforcement against clones (no court needed): Wordle clones removed by Apple Jan 2022 - [TechCrunch](https://techcrunch.com/2022/01/12/wordle-is-being-punished-by-app-stores-for-choosing-the-open-web/); Unpacking clone pulled from stores after developer objected - [PC Gamer](https://www.pcgamer.com/uk/publisher-apologizes-for-lack-of-research-after-releasing-an-obvious-unpacking-clone), [Axios](https://www.axios.com/2022/01/25/unpacking-clone-ios-android)

### Inferences
- The line: same rules plus different art, names, UI, text, audio is the safe side (Bang! case); copying screen composition, sprite/tile look, names and feel is the loss side (Tetris, Triple Town).
- Practical risk for a small developer is more often a store takedown than a lawsuit.

### Gaps
- No post-2022 clone case through 2026 found in this pass. Mino-style reasoning has been criticized as broad (UNVERIFIED, not sourced here).

## 3. Patents on mechanics

### Takeaway
Patents are the only IP that can actually block a rules/mechanic reuse, but they are rare, narrow in practice, and territorial. Risk for a solo developer recreating a pre-2000s strategy game is low because those patents have expired; modern mechanics (Nemesis) are the real exposure.

### Cited Findings
- Warner Bros. Nemesis system patent: granted 2021, runs to August 11, 2036 per Google Patents-based reporting; Monolith closed - [GamesRadar](https://www.gamesradar.com/games/not-content-with-killing-the-lord-of-the-rings-and-wonder-woman-studio-warner-bros-may-lock-its-brilliant-nemesis-system-away-in-patent-jail-for-another-11-years); [KitGuru](https://kitguru.net/gaming/matthew-wilson/warner-bros-nemesis-system-patent-wont-expire-until-2036)
- Namco loading-screen minigame patent mentioned as 1990s precedent only; filing/expiry status not found; Sega not found - [KitGuru](https://kitguru.net/gaming/matthew-wilson/warner-bros-nemesis-system-patent-wont-expire-until-2036). Namco's patent is UNVERIFIED as expired (a 1990s filing would have expired by ~2015-2016 under 20-year terms, UNVERIFIED).
- Nintendo/Pokemon Co. v. Pocketpair (Palworld), Tokyo District Court, filed Sept 2024: claims narrowed to older versions of Palworld (reported 12 June 2026) after Pocketpair patched; Palworld 1.0 released 10 July 2026; JPO rejected related Nintendo applications for lack of inventive step (Oct 2025, and April/July 2026 rejections reported, Pokemon fan game cited as prior art); US PTO revoked related Nintendo summoning/battling patent in April 2026; hearing 1 Oct 2026, opinion expected 9 Nov 2026; I found no report of the outcome - [Automaton](https://automaton-media.com/en/news/nintendo-and-the-pokemon-company-have-reportedly-narrowed-palworld-lawsuit-to-older-versions-of-the-game-only-likely-thanks-to-preventive-updates-by-pocketpair/); [GamesRadar](https://www.gamesradar.com/games/survival/as-palworld-lawsuit-drags-on-nintendo-tries-and-fails-to-secure-another-patent-on-monster-capturing-mechanics/); [Automaton JPO](https://automaton-media.com/en/news/nintendo-patent-central-to-palworld-lawsuit-stays-rejected-as-jpo-shuts-down-objections-in-unusually-sharp-tongued-notice/); [Wccftech US revocation](https://wccftech.com/us-patent-office-revokes-controversial-nintendo-patents-summoning-battling-characters/amp/). Note: one search hit (notices.mce.ca.gov) was a suspicious domain and was ignored.
- Reported damages claim only about 30,000 USD per expert commentary (games press, not court record) - [PC Gamer](https://pcgamer.com/games/survival-crafting/nintendos-legal-battle-with-palworld-looks-shakier-than-ever-it-may-only-get-usd30-000-chump-change-if-it-wins-at-all/)

### Inferences
- Software/game-mechanic patents are weak in the EU (programs "as such" are excluded, European Patent Convention Art. 52; UNVERIFIED here) and national, so a patent matters only in countries where granted (US, Japan most relevant for sales).
- Games from before ~2005 have expired patents; the patent lens matters only if copying a recent mechanic.

### Gaps
- Palworld outcome after 9 Nov 2026 not found. Sega patent not found.

## 4. Trademarks

### Takeaway
Names, logos and distinctive titles are the easiest thing to lose on. Never reuse the original game's name or confusingly similar branding; describing genre via a famous name is risky in store metadata.

### Cited Findings
- Tetris case included trade dress infringement alongside copyright - [Loeb & Loeb](https://www.loeb.com/en/insights/publications/2012/06/tetris-holding-llc-v-xio-interactive-inc)
- Steam, Apple and Google keyword/metadata rules about using other games' names: not retrieved. UNVERIFIED. Check: [Apple App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) (2.3.7 metadata, 5.2 intellectual property), [Google Play Metadata policy](https://support.google.com/googleplay/android-developer/answer/9898842), [Steamworks docs](https://partner.steamgames.com/doc/store).
- "Civ-like"/"Stratego-style" as descriptive use: no case or store policy found. UNVERIFIED. Nominative fair use is a US doctrine; EU equivalent is Art. 14 EUTMR (honest descriptive use) - UNVERIFIED, not fetched.

### Gaps
- Entire trademark/keyword question unsourced beyond the Tetris trade dress finding.

## 5. Copyright term and public domain

### Takeaway
No commercial 1970s-1990s video game is plausibly public domain in the US or EU; US PD starts at works published before 1931 as of 2026 (1931 works enter 1 Jan 2027). Abandonware is not public domain: copyright continues regardless of commercial availability. Old board/card games (pre-1931 US; author dead 70+ years EU) are the realistic "public domain" source.

### Cited Findings
- US: published before 1931 = PD as of 1 Jan 2026; 1931 works enter PD on 1 Jan 2027; 1931-1963 with notice but not renewed = PD; 1931-1977 without notice = PD; 1964-1977 with notice = 95 years; 1978-1 Mar 1989 without notice and without registration within 5 years = PD; post-1977 works: life+70, corporate works shorter of 95 years from publication or 120 from creation; terms run to end of calendar year - [Cornell Library chart](https://guides.library.cornell.edu/copyright/publicdomain)
- 2026 US PD entrants (1930 works): Betty Boop, Blondie, Mickey Mouse cartoons, Maltese Falcon novel, Nancy Drew - [PC Gamer](https://www.pcgamer.com/games/betty-boop-blondie-and-a-slew-of-mickey-mouse-cartoons-are-entering-the-public-domain-so-lets-hope-for-something-better-than-bargain-bin-horror-games)
- EU: life+70 for authors; anonymous/corporate works 70 years from lawful publication (Term Directive 2006/116/EC) - UNVERIFIED, not fetched: [EUR-Lex](https://eur-lex.europa.eu/eli/dir/2006/116/oj)
- Video games from 1970s-1980s: the earliest are 1972+; none is old enough for the 95-year term. The only PD route is a work published 1978 - 1 Mar 1989 without notice and unregistered (Cornell chart above); whether any specific game qualifies is a per-title fact, I found no such documented game. Games with "public domain" dedication by their authors (e.g. Hunt the Wumpus variants) exist under varied licenses - [Wikipedia list of open-source games](https://wikipedia.com/wiki/List_of_open_source_games) (hit mentioned it; not verified in text).
- Abandonware: no legal doctrine; copyright term determines status (inferred from Cornell chart: nothing in it conditions term on availability).

### Inferences
- The strategy-game PD reservoir is traditional games and early board/war games (chess, go, pre-1931 US commercial board games, early wargame rules if text published pre-1931), not video games. Specific edition/art matter: modern prints of PD games can carry their own copyright in new art.
- EU/US differ: EU term is life-based so a work can be EU-PD yet US-protected, or the reverse; selling worldwide means the stricter of the two applies in each territory.

### Gaps
- Term Directive not fetched. No list of confirmed PD video games.

## 6. Open-source licenses for selling

### Takeaway
Permissive licenses (MIT/BSD/Apache/zlib, CC0, CC BY) allow selling with attribution (CC0 none). GPL/AGPL allow selling but require source to buyers and no further restrictions, which clashes with Apple's store terms. CC BY-NC cannot be sold. Code and art licenses are separate: check the assets, not just the repo.

### Cited Findings
- CC BY-NC 4.0: NonCommercial means "not primarily intended for or directed towards commercial advantage" - cannot be used for a sold game - [CC BY-NC 4.0 legal code](https://creativecommons.org/licenses/by-nc/4.0/legalcode.en)
- MIT/BSD/Apache-2.0/zlib/MPL-2.0/LGPL/GPL/AGPL/CC BY/CC BY-SA/CC0 terms: not fetched in this pass. UNVERIFIED but standard: [GNU GPL FAQ](https://www.gnu.org/licenses/gpl-faq.html) (429 at fetch), [MPL-2.0 FAQ](https://www.mozilla.org/en-US/MPL/2.0/FAQ/), [Apache 2.0 text](https://www.apache.org/licenses/LICENSE-2.0), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/legalcode.en).
- Mindustry (code) is GPL-3.0-or-later and is distributed officially on Google Play, F-Droid and the App Store under the author's accounts - [F-Droid](https://f-droid.org/packages/io.anuke.mindustry), [GamingOnLinux](https://gamingonlinux.com/2018/12/mindustry-an-open-source-sandbox-tower-defense-game-thats-a-little-like-factorio)
- Fork relicensing: a fork can only be relicensed by all copyright holders; contributors from many authors keep their copyright, so relicensing a GPL project away from GPL needs every contributor's consent (general principle, UNVERIFIED here; see GNU FAQ above).

### Inferences
- For "take over and sell later": prefer MIT/BSD/Apache/zlib/CC0 code plus assets under CC0/CC BY or your own art; GPL is possible but makes the product copyleft and complicates Apple; MPL-2.0 is the middle ground (file-level).
- Game art, music and names are frequently under different, often NC or all-rights-reserved, terms than the code. Lugaru showed this: code open, assets retained (see section 8).

### Gaps
- Full license-by-license duties not primary-sourced in this pass.

## 7. App store reality

### Takeaway
GPL on Apple is a documented conflict; Google Play and Steam are workable with GPL if you provide source and no extra restrictions. Stores remove clones and asset-flips on complaint or pattern.

### Cited Findings
- VLC for iOS pulled from App Store 7 Jan 2011 after contributor Rémi Denis-Courmont complained of GPL violation; FSF counsel's position: App Store terms impose restrictions on users incompatible with GPL; Apple gave no stated reason; legal question debated - [9to5Mac](https://9to5mac.com/2011/01/07/vlc-for-ios-removed-from-the-app-store/); [Engadget](https://www.engadget.com/2011-01-09-the-gpl-the-app-store-and-you.html); [Michel Fortin blog](https://michelf.ca/blog/2011/gpl-ios-app-store)
- Steam: Valve removed 173 games (mostly Silicon Echo) for "nearly-identical products," key abuse and misrepresentation - [PC Gamer](https://www.pcgamer.com/173-probable-trading-card-farming-games-have-been-removed-from-steam); 90-game removal of low-effort asset flips and bootlegs - [PC Gamer](https://www.pcgamer.com/steam-sends-90-low-effort-asset-flips-and-bootleg-games-off-to-the-great-trashcan-fire-in-the-sky); Valve DMCA'd fan projects using its own assets (TF2 Source 2, Portal 64) - [GamesRadar](https://www.gamesradar.com/after-years-of-supporting-mods-and-fan-games-valve-takes-action-against-team-fortress-and-portal-fan-projects)
- Steam Distribution Agreement text on rights warranties and open source: not retrieved. UNVERIFIED: [Steam Distribution Agreement](https://partner.steamgames.com/steamdirect).
- Apple guideline 4.1 (copycats) and 5.2 (IP): not fetched - UNVERIFIED: [Apple guidelines](https://developer.apple.com/app-store/review/guidelines/).

### Inferences
- Apple + GPL: risky; the contributors (not Apple) are who can complain, so a game with many contributors under GPL is an exposure if you ship it on iOS under Apple's terms. Permissive code avoids this.
- Steam repackaging an unmodified open-source game with no added value looks like an asset flip and can be removed even if licensing is clean.

### Gaps
- Current (2026) Steam and Apple text not verified; no source for Google Play on GPL.

## 8. Store and community precedents of repackaged open-source games

### Takeaway
Authors get little help from stores; open-sourcing code does not stop paid copies. Repackaging free games happens and responses are mostly public shaming and takedown requests.

### Cited Findings
- Lugaru HD (Wolfire, 2011): code open-sourced, a near-identical copy (with assets) sold on Mac App Store at lower price; developers reported Apple unhelpful, reports said it was later removed - [PocketGamer.biz](https://www.pocketgamer.biz/news/27294/mac-app-store-sees-double-as-lugaru-hd-gets-undercut-by-clone); [Game Developer](https://gamedeveloper.com/game-platforms/wolfire-talks-i-lugaru-hd-i-counterfeit-worst-ethical-violation-); [MacStories](https://www.macstories.net/news/mac-app-store-developers-fall-into-open-source-rabbit-hole/)
- Canabalt open-sourced, then compiled and shipped by a third party to iOS - [Kotaku](https://kotaku.com/itunes-flash-game-ripoffs-get-more-brazen-with-canabalt-5799158)
- An App Store listing "Mindustry" 1.99 USD by a third-party developer name (Anton Kramskoi) exists; not confirmed as unauthorized - [Apple listing](https://apps.apple.com/us/app/id1385258906)

### Gaps
- Unciv, 2048, Flappy Bird clones, Shattered Pixel Dungeon repackaging precedents: not found. DMCA takedown practice of Apple/Google/Steam: not researched beyond Valve's DMCA of fan projects above.
