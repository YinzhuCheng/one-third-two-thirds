# D9 analytic review: c13 positive-pivot closure

This is a scope reduction for record `c13eb86c` in the two-direct-successor branch, not a whole-row upgrade. The original comparison weights and the genuine fixed exterior are unchanged.

## Exact reduction

Let `Z` be the original pivot and `Y,P` the two tracked labels. When the true deadline of `Z` is positive, the first exterior letter lacks `Z` as a predecessor. The original least-mask naming rule forces this letter's predecessor encoding to be at least 55: a strictly smaller mask would have been ready and eligible before the corresponding marked choice. If this mask also lacked both `Y` and `P`, the dependency on `Y` would exclude both of its marked successors. The largest remaining mask would be 39, which is impossible.

Thus `Y` or `P` must precede the first exterior letter. The corresponding earlier all-initial-`Y` or all-initial-`P` insertion inequality applies to the entire fixed exterior. If both labels are initial use only one inequality. The bounds count genuine tied placements and do not use a grid of deadline profiles.

The unresolved part of this original row can therefore be sought only among exteriors whose `Z` deadline is zero and whose `Y,P` deadlines are both positive. This is a necessary residual condition, not a claim that every such exterior remains untreated. It also rules out the nominal branch where both `P,Z` are placed at positive rank and `Z` precedes `Y`; arguments for that larger insertion domain should not be credited as new native coverage.

A separate reviewed result covers the one-rank reverse root gap of record `9693b1` when the terminal cutoff parameter `h5=4`, including when the earlier root has cutoff zero. The proof pools disjoint positions within one exterior; a real isolated late gate can still have score −30.

Reviewed counts remain **2,031 whole-row pure**, **3,466 strictly indexed** out of 3,469, and three separate equality cases.
