# D9 analytic review: legal exchanges and negative subgroups

Status: local proof rules and obstructions only. No change to any whole-case count.

**Legal exchange.** Fix the exterior order, and let `a` and `b` be incomparable marked elements. Replacing `a M b` by `b M a` in a linear extension is legal exactly when `M` contains neither a successor of `a` nor a predecessor of `b`. These are the only comparisons that can violate the poset: the endpoints reverse their comparisons with the middle and with one another, and nothing else changes. To compute the signed score change, add only the corresponding changes to the original comparison weights. If a partition fixes another marked element's position or relative order, separately check that the exchange stays in the intended partition. Legality alone does not give a positive score.

**A test that rules out too fine a partition.** For one native two-successor case, an independently reproduced width-four, maximum-incomparability-degree-nine completion has 11,076 of 30,546 extensions with the proposed comparison, in a single fixed exterior order. This is above one third. A subgroup fixing the complementary order has only 68 of 275, however. Even after two more marked elements are made free, another subgroup has only 624 of 1,944. These are counterexamples to proving the proposed alternative by demanding positivity in every such subgroup, not to the case or to the original certificate.

**Working rule.** Partition first by real blockers and by invariants of the proposed move. Keep the original exterior and signed weights. When a subgroup loses, rejoin it with disjoint genuine contributors in that same exterior, or choose a different partition. Do not infer that moving more labels automatically repairs the sign.

## Independently checked whole-case upgrade: e546 (V238)

For a different native two-successor case, grouping by the two actual tail ranks works once both literal orders at a tie are counted. In the high-cap branch, distinct early groups give a lower bound of 5,634; the later groups cost at most 5,467, and the additional late-first-label contribution costs at most 35. The remaining margin is at least 132 on the same exterior. Separate arguments cover lower caps. No search over variable cutoff configurations is used to establish these signs.

Whole pure replacements for the two-successor roster are now 2,269 out of 3,469, of which 3,466 have strict certificates. The other rosters are unchanged. This does not give a fully analytic proof of D9.
