# Animatic build notes (18 Dec 2026)

Page: mockups/old-games-animatic/index.html (also published as a private Claude artifact, where it was reviewed).
Source: the same file (one file, no build step).

## What it holds

Three games, four modes each, numbered #74 to #85:
- War-Chess (#64): #74 original 1866 rules (two endings), #75 siege puzzles, #76 campaign march (pick), #77 last stand.
- Rithmomachia (#65): #78 original rules, #79 harmony run (pick), #80 capture puzzles, #81 monastery campaign.
- Camelot (#66): #82 original 1930 rules, #83 charge puzzles, #84 castle rush, #85 knights against the horde (pick).

## How the page works

- One clock. A mode is a list of steps (caption plus actions); every piece position is a function of time, so play, pause, step, the scrubber and slow speeds all read the same number.
- Step actions: m move, p move along waypoints, x capture (with the moment it happens), + add a piece, set change a piece, h highlight squares, say a bubble on a square, t change terrain. A step with `scene` loads a new position and view.
- Checks built in, called from the browser console: `__mock.checkAll()` compiles every mode and lists pieces on non-existent or water squares and two pieces on one square; `__mock.sheet(game, mode, case)` lays out every step of a mode as a contact sheet; `__mock.unsheet()` returns.

## Board facts

- War-Chess: squares stand on their corners. Lattice x 0..16, y 0..18, a square where x + y is odd. 143 lattice squares minus the 4 the river flows through, (6,7), (7,8), (9,10), (10,11), gives the book's 139. Fords (3,6) and (13,12), bridge (8,9). The river also blocks the edges (1,6)|(2,7), (4,7)|(5,6), (11,12)|(12,11), (14,11)|(15,12), read off the plates by eye.
- Camelot: 12 x 16, squares F1 G1, C2 to J2, B3 to K3, A4 to L13 full, B14 to K14, C15 to J15, F16 G16. Start: knights C6 J6 D7 I7, men D6 to I6 and E7 to H7, mirrored for the other side.
- Rithmomachia: piece values confirmed; left-to-right order of the starting layout is from memory.

## Independent review (done before the first version went up)

Found and fixed: one puzzle claim that undercounted a capture chain (#83), two captions that said the guns cover more squares than they do (#76, #77), steps where one side moved twice without saying so, an ambush described wrongly (#80), two small engine bugs (flow highlight lost on speed change, saved ending index not clamped).

## Not done

- No mode has been playtested. The animatic shows look and flow, not fun.
- Art is placeholder shapes.
