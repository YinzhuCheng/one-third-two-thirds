# D9 analytic checkpoint: neutral-point insertion and twin-roof compensation

The original two-successor continuation tree now has 2,070 of 3,469 whole-row analytic replacements. The strict index stays at 3,466; the other three rows are tracked separately by equality witnesses. The three-successor continuation tree now has 65 of 174 whole-row replacements, including 13 terminal and 52 nonterminal rows. The two-point private-chain tree remains at 68 of 1,731. These are separate ledgers. This is not a fully analytic proof of D9.

## Three-successor: a neutral point is not a constant multiplier

The three weighted records numbered 100, 102 and 106 are covered by one argument. Fix the actual exterior order and erase the neutral point, whose only marked prerequisite is point 0. Reinserting it through its cutoff gives one basic slot at each allowed rank plus one extra literal slot for each retained mark after 0 through that cutoff. The latter contributions are exactly scores of the smaller core with the corresponding deadline clipped; for the other root, its extra slot also requires that it follow 0. Thus we can prove positivity in the core and its clipped versions instead of requiring every fixed neutral slot to be nonnegative. Genuine fixed-slot negative examples are retained as controls.

The signed core is [2 before 1] + 2[3 before 2] − 1. For fixed actual ranks of 1 and 2, the rank-zero chamber reduces to two elementary insertion sums, depending on whether the two roofs are comparable. Outside that chamber, when 1 precedes 2, the first positive rank is the only one with a possible deficit after splitting the literal insertion slots at 2. A second initial slot for 1 contributes genuine positive words. For comparable roofs, the first five roof ranks then supply a total lower reserve of 40 against at most 15 on the last three ranks, all within the same exterior order. For incomparable roofs only one roof rank can owe, at most 3, and the first rank covers it. Both versions retain every legal literal order at tied ranks; the roof tie permits both orders only when the roofs are incomparable.

## Two-successor: two weighted records share one partition

The rows identified by 0a946526 and cbe6f7cf split on the literal order of points 1 and 4. One half adds the induced relation, retains the exterior order and closes all its incidences, and then maps to the audited twin-roof result. The other half has a common lower gate and is counted directly at actual insertion slots. An adverse spectator placement costs at most 7; move that spectator immediately before the anchor to get a distinct early insertion reserve of at least 18, and any such reserve has at most two adverse preimages. This pays the entire deficit without counting its reserve twice.

Both increments passed independent mathematical review and exact native-row and historical dedup checks. The replay scripts bind identities and ledgers; no finite deadline sign sweep is needed in either proof.
