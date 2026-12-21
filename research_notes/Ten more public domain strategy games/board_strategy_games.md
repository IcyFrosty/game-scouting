# Public domain board strategy games to rebuild digitally (Dec 2026)

Method: ~40 calls. Steam searches via storesearch API (cc=EE), Wikipedia and rules pages. Several rules sites were unreachable (pjb.com.au 404, lasca.org refused, gamecabinet timeout, bgsj.ludus-opuscula.org DNS). Original 1911/1899/1887 rule booklets were NOT located as scans in any candidate, so "primary source" below is the best reachable one. Everything not source-linked is UNVERIFIED (author-death years from general knowledge are marked).

## Ranked candidates

### Rithmomachia
- Takeaway: Best mechanical identity and zero Steam competition, but rules are the most variable and need a design decision.
- Plays: 8x16 board (two chessboards), 24 pieces per side (rounds, triangles, squares) plus a pyramid king, each piece carries a number; sides are asymmetric (even vs odd numbers). Rounds move 1 diagonally, triangles 3, squares 4, kings like a queen up to 4. Captures are arithmetic: equality, addition, subtraction, multiplication, division, proportion, and surrounding on four sides (Fulke kind 1); a simpler third variant uses encountering, eruption, deceit, oblivion. Win: "common" victories by body count/value/digits, or build a "triumph" of 3-4 pieces in arithmetic/geometric/harmonic progression in the enemy camp. Two players, long (30-90 min). [Wikipedia](https://en.wikipedia.org/wiki/Rithmomachia), [Fulke transcription](https://jducoeur.com/game-hist/fulke.html)
- PD basis: traditional, earliest evidence c.1030 (Asilo/Hermannus Contractus), Europe [Wikipedia](https://en.wikipedia.org/wiki/Rithmomachia). Printed rules 1556 (Boissiere, Paris), 1563 (Lever/Fulke, London), 1572 (Barozzi, Venice) [Wikipedia](https://en.wikipedia.org/wiki/Rithmomachia), [UCT doc](https://open.uct.ac.za/bitstreams/82db129d-89a2-4f1a-8a8a-de0f5df55724/download). PD in US and EU as ancient/pre-1931. Carries copyright: Moyer's 2001 scholarly edition and J.F.C. Richards' 1946 variant (rounds orthogonal) [Wikipedia](https://en.wikipedia.org/wiki/Rithmomachia), [Moyer book](https://mitpressbookstore.mit.edu/book/9780472112289). Modern rulesets such as "ASILO" (Russian) are modern designs: do not copy. Jducoeur transcriber calls his text a "working copy" with flagged numeric errors, and says the translator is Fulke or Fulwood (sources disagree) [jducoeur](https://jducoeur.com/game-hist/fulke.html).
- Rules source: Fulke 1563, English (Early Modern): TCP transcription [Bodleian TCP A05389](https://ota.bodleian.ox.ac.uk/repository/xmlui/handle/20.500.12024/A05389?show=full); working transcription [jducoeur fulke.html](https://jducoeur.com/game-hist/fulke.html). Boissiere 1556 in Latin/French: scan location not found (UNVERIFIED; French title not confirmed).
- Names to avoid: none found; "Rithmomachia" and "Philosopher's Game" are generic. Do not use the title of Moyer's book as a branding hook. Trademark search not done (UNVERIFIED).
- Steam: "rithmomachia" 0 results, "philosophers game" 0 results. Look-alike searches ("abstract board game jump", "fog of war chess") 0. None found.
- Digital fit: AI moderate-hard (capture arithmetic multiplies branching; build a simplified Fulke kind 3 plus MCTS). Single-player works. 30-60 min; needs a rules-simplification pass. Art: low-medium (board, ~50 numbered pieces, king pyramids); numbers are the art.
- Sells because: "medieval math-battle chess" is a one-line hook and nobody on Steam has it.

### Lasca (Laska) and Bashni
- Takeaway: Cleanest, most teachable stacking mechanic; PD solid. Bashni is the free-of-Lasker's-name route.
- Plays: 7x7 board, 25 dark squares, 11 soldiers per side (one source says 12; check original). Soldiers move forward, reaching the far row they become officers (king-like). Captures are mandatory jumps and the jumped piece is NOT removed but goes under the jumper, forming a column controlled by its top piece; jumping a column takes only its top piece. Win by leaving the opponent without a legal move or pieces. Two players, 10-20 min. [Wikipedia Lasca](https://en.wikipedia.org/wiki/Lasca)
- Bashni: Russian draughts variant with the same stacking, known since the 19th century, first described (believed) by Viskovatov 1875, St. Petersburg; in Bashni towers change colour mid-capture and can mix. Lasker based Lasca on it and published 1911 [Wikipedia Bashni](https://en.wikipedia.org/wiki/Bashni).
- PD basis: Lasca inventor Emanuel Lasker (1868-1941) [Wikipedia](https://en.wikipedia.org/wiki/Lasca); kits sold in Europe and the US in 1911 (country of first publication not stated; a 1911 Russian magazine, Ogonjok, features it). Life+70 means EU PD since 1 Jan 2012 (computed from 1941, UNVERIFIED legal check). Pre-1931 so US PD. Bashni is traditional, 1875/1915 descriptions.
- Rules source: Lasker's original paper, hosted at pjb.com.au/laska/laskers_rules.html per Wikipedia (link returned 404 for me; UNVERIFIED); Angerstein, "Das Säulenspiel Laska", Board Game Studies 5 (2002), German, PDF at bgsj.ludus-opuscula.org (unreachable; the article is the author's own copyright, not the rules). Secondary: [Wikipedia](https://en.wikipedia.org/wiki/Lasca).
- Names to avoid: "Lasca"/"Laska" are PD game names but Lasker's name was used in marketing in 1911, so do not imply his endorsement; Lasca.org material is the site owner's. A trademark search is UNVERIFIED.
- Steam: "lasca" 0, "draughts" 0, "checkers stacking" 0. None found.
- Digital fit: AI easy-moderate (alpha-beta works; branching small). Single-player works well. Sessions 10-20 min, ideal for mobile. Art: very low (board, 2-4 stack colours); strong for tactile stack animation.
- Sells because: "checkers where captured pieces become your tower" reads in one screenshot and works on mobile.

### Salta
- Takeaway: Hidden-numbered-piece race on a draughts board, and capture-free; unusual but design is thin.
- Plays: 10x10 board, 15 pieces per side (stars, moons, suns, numbered 1-5) set up on matching squares. Move one square diagonally; adjacent enemy with empty square behind forces a (single, non-chaining) jump; jumped pieces are not captured. Goal: bring all pieces to the enemy's starting positions in their original order. Optional 120-move limit scored by moves remaining. [Wikipedia](https://en.wikipedia.org/wiki/Salta_(game)), [RulesPal](https://rulespal.com/salta/rulebook)
- PD basis: Konrad Heinrich Buttgenbach (1870-1939), Germany, 1899 (Wikipedia; Russian encyclopedia says Hamburg, Schubert edition Leipzig 1899, "Deutsche Salta-Zeitung" 1900) [Wikipedia](https://en.wikipedia.org/wiki/Salta_(game)), [booksite.ru](https://booksite.ru/fulltext/1/001/007/090/90311.htm). EU PD since 2010 (1939+70); US PD (pre-1931). A 1901 edition has a different setup.
- Rules source: original 1899 rules not found as a scan (UNVERIFIED). Secondary: [Wikipedia](https://en.wikipedia.org/wiki/Salta_(game)), [RulesPal](https://rulespal.com/salta/rulebook).
- Names to avoid: "Salta" collides with Steam search noise (Salt and Sanctuary etc.), not a conflict. Trademark: none known (UNVERIFIED).
- Steam: "salta" returned only Salt and ... titles (Salt and Sanctuary 283640, Salt and Sacrifice 1437400 etc.), no board game. None found.
- Digital fit: AI moderate, a race game with blocking is easy to program, hard to make deep; single-player fine; 15-25 min; art low (symbols on discs).
- Sells because: a draughts board where nothing is captured and everything depends on blocking and order is novel, but it needs added modes to carry a paid product.

### Camelot / Chivalry
- Takeaway: Strongest "classic with fantasy theme" fit; only name risk.
- Plays: about 12x14 board (160 squares, corners cut, castles at each end), 14 pieces each (4 knights, 10 men). Moves: plain step, "canter" over a friendly piece, mandatory capturing jump with multi-jumps; knights add a "knight's charge" combining canter and jump. Win: occupy the enemy castle with two pieces or capture all while keeping two. [Wikipedia](https://en.wikipedia.org/wiki/Camelot_(board_game))
- PD basis: George S. Parker, Chivalry published 1887 (some say 1888), USA; Camelot 1930 simplified version, US patent US1780038 [search result](https://en.wikipedia.org/wiki/Camelot_(board_game)), [Camelot Family](https://games.porg.es/games/camelot/). Chivalry: PD in US. Camelot published 1930: PD US as of 2026 if published before 1931 (the 1931 rule changes are post-1930, avoid them). Parker died 1952 (general knowledge, UNVERIFIED), so EU PD from 2023. The Camelot patent is expired.
- Rules source: Abstract Games 7 and 10 articles by Yearout (secondary, copyrighted) [Wikipedia refs](https://en.wikipedia.org/wiki/Camelot_(board_game)); 1887 rulebook scan NOT found (UNVERIFIED).
- Names to avoid: "Camelot" and "Inside Moves" (1985 reissue) as game titles; Parker Brothers/Hasbro rights to the name, and Waddingtons' editions; trademark status UNVERIFIED. Use a different name.
- Steam: "camelot" returned 9 unrelated titles (Camelot Unchained €10.25, Camelot 2 €14.79, Camelot: Wrath of the Green Knight €10.79 etc.); no board game. "chivalry checkers", "camelot board": 0. None found.
- Digital fit: AI moderate (checkers-like, knight's charge adds branching); single-player; 15-30 min; art low-medium (knights, castles).
- Sells because: a Halma/checkers hybrid with knight pieces gives a themed hook for a family-friendly casual product.

### Dablot Prejjesne (Sami)
- Takeaway: Asymmetric-story ranked-piece capture game; tradition is PD, but rules are inconsistent between sources.
- Plays: 6x7 (another source: 5x6 squares, 72 intersections) board with diagonal lines; 30 pieces per side: King/Prince plus 28 soldiers versus Landowner/Son plus 28 peasants. All move one step in any direction; capture by jumping, equal or lower rank only, multi-jumps; win by capturing everything (variants: trap or capture the top pieces). Two players. [Wikipedia](https://en.wikipedia.org/wiki/Dablot_Prejjesne)
- PD basis: traditional Sami game, first described by outsiders in the 1800s; Keyland 1921 (Goteborg) is the key source [Wikipedia](https://en.wikipedia.org/wiki/Dablot_Prejjesne), [Winther](https://mats-winther.github.io/bg/dablot.htm). Traditional, PD. Cultural issue: it is Sami heritage, consider consulting Sami sources. Modern descriptions (Michaelsen 2010, Berg-Nordlie 2018) are copyrighted.
- Rules source: Keyland 1921, Swedish (not reachable); Michaelsen English PDF [aagenielsen.dk](https://aagenielsen.dk/michaelsen2/DabloinEnglishv03.pdf) (modern, copyrighted, secondary); Winther [mats-winther.github.io](https://mats-winther.github.io/bg/dablot.htm). Whether capture was originally compulsory is unknown.
- Names to avoid: avoid Sami personal/trade names beyond the generic; "Dablo" appears on Steam only as The Dabloon Project (unrelated, id 2657940).
- Steam: "dablo" returned only an unrelated title. "dablot" not searched separately. None found.
- Digital fit: AI easy-moderate; single-player works; 20-40 min; art medium (rank-coded units, Nordic theme).
- Sells because: a Nordic folk-art strategy game with ranks and two factions. Cultural sourcing needs care.

### Kriegspiel (chess)
- Takeaway: The only hidden-information candidate, but chess familiarity cuts both ways and the digital version is just a referee layer.
- Plays: standard chess, each player sees only their own pieces, a referee confirms or rejects attempted moves and announces captures and checks. Illegal attempts are not shown to the opponent. Pawn tries are asked via "Any?". Two players, 20-60 min. [Wikipedia](https://en.wikipedia.org/wiki/Kriegspiel_(chess))
- PD basis: Henry Michael (Michael Henry) Temple, 1899, England [Wikipedia](https://en.wikipedia.org/wiki/Kriegspiel_(chess)); died 1928 per Wikipedia-derived records [VIAF search](https://en.wikipedia.org/wiki/Michael_Henry_Temple). Chess rules are PD; Temple's rules are PD in the EU (1928+70) and US (pre-1931). Several rulesets exist (ICC "Wild 16" etc.); Li 1994 and Pritchard 1994/2000 are copyrighted.
- Rules source: Temple's original 1899 text NOT found (UNVERIFIED); [Chess Variant Pages](https://www.chessvariants.org/incinf.dir/kriegspiel.html) hosts a ruleset (not opened).
- Names to avoid: "Kriegspiel"/"Kriegsspiel" is also the Prussian wargame (1812); the name is crowded in general. Use another title.
- Steam: "kriegspiel" returned Kriegspiel Manager (id 4527190), Kriegspiel Manager Donation (4800360, EUR 4.99), Krieg Spielen (5129790), none a chess variant. "hidden information chess" 0, "fog of war chess" 0. None found for chess Kriegspiel. Online servers: SchemingMind and others [Wikipedia](https://en.wikipedia.org/wiki/Kriegspiel_(chess)); existing free competition outside Steam.
- Digital fit: AI hard (belief-state search; research-grade); single-player weak without a strong bot; pass-and-play needs a referee screen. Art: very low.
- Sells because: fog-of-war chess is a clear hook for streamers, but depends on online multiplayer.

## Leads rejected
- Dou Shou Qi / Jungle: origin obscure, first known from 1960s Bell, Waddington sold "Jungle King" (1950s-60s), PD basis cannot be confirmed [Wikipedia](https://en.wikipedia.org/wiki/Jungle_(board_game)); Steam "jungle chess" only an unrelated Choc Tactic title.
- Bagh-Chal: not researched beyond Steam (0 results for "bagh chal" and "tiger goats"); rules and origin not verified, dropped for time. Worth a follow-up.
- Sittuyin, Makruk, Janggi, Tamerlane, Courier, Grant Acedrex, Chu Shogi, Chaturaji, Surakarta, Conspirateurs, Capablanca, Ludus latrunculorum, Asalto, Fox and Geese: not verified in this pass (budget); UNVERIFIED either way.
- Bashni as a separate entry: merged with Lasca (same mechanic).
- Camelot 1931 rule revisions: avoid, post-1930.

## Gaps
- No original-era rule scans found for Lasca (1911), Salta (1899), Chivalry (1887), Kriegspiel (1899); a Google Books/archive.org/HathiTrust pass is needed.
- Parker's death year and any trademark status for Camelot not confirmed.
- Legal conclusions (EU life+70) are computed from death years, not legal advice.
