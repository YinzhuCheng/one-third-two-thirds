# D9: ordered-time ratios and neutral-terminal recuts

There are two independent analytic advances. The original D9 theorem remains computer-assisted. The two openings and the three native continuation ledgers are separate.

## Three-successor opening: all three inequalities, formerly checked on 978 cutoff profiles

In the opening, a is below u,v,w, b is free, and a must precede the first exterior point. Work in one fixed genuine exterior order. If b comes first, the second label is a, and each original bank already wins an outgoing comparison from b. In the other words a comes first. Removing it leaves exactly four independent marked labels with cutoff at most six, at least one of them at zero. No word weight changes.

Represent the linear extensions by sorting independent continuous uniform times; restricting to valid words leaves them equiprobable. Given ordered exterior times T, each remaining label is uniformly distributed up to its cutoff time. The conditional density of T is tilted by the product of the four cutoff times. Its successive ratios are then independent: T_l / T_(l+1) has density a_l r^(a_l−1) on (0,1), where a_l equals l plus the number of cutoff times at or before T_l. Consequently each pair probability depends on a multiplicative ratio of deterministic effective lengths. No joint independence of the four order positions after the tilt is claimed.

For four effective lengths in decreasing order, a directed path with two ascents already earns one expected win. With exactly one ascent, either a descending step spans a smaller interval than the ascent and pays its missing probability, or the path is a single neighboring swap of the decreasing path and cannot reduce its expectation. This leaves the decreasing path. With ordered cutoffs A≥B≥C≥0 its doubled mean is (B+4)/(A+4) + (C+3)/(B+3) + 2/(C+2), which exceeds two for A≤6: AM–GM in C+2 and a single convex tangent in B+3 suffice. This proves all three original banks on every profile without using a signed cutoff table. It is not a claim of reproducing the sharp original integer slacks. The corresponding continuation stays 35/174.

## Two-successor continuation: four analytic neutral-terminal transports

In four original rows the uncharged maximal label can be moved from the marked ideal into the fixed exterior word at its actual position. Grouping by this position is a partition of the original labelled interleavings and preserves the bank exactly. The remaining marked ideals and banks are those of two previously proved sources. If an old exterior label is first, the original true zero-pivot condition survives. When the promoted mark is first, every newly possible late pivot word has the charged 4-before-3 comparison and already pays the score's constant. The rest reduces to the proved zero-pivot case without assuming that the modified order would be chosen by the old labeling algorithm.

These four rows bring the two-successor pure analytic count to 2,054. The strict index remains 3,466 of 3,469, with three equality witnesses listed separately. The private-chain continuation stays 34/1,731; its distinct opening was already reduced analytically in the previous update.

Original source: [Fathi v22](https://doi.org/10.5281/zenodo.23933091).
