# D9 private two-point chain #363: all single-hole supports

This is for the original #363 marked ideal on (a,b,u,v,c,x,p,q), with closed predecessor masks (0,0,1,1,2,5,13,77) and the original two unit comparisons [u<b]+[c<x]. The signed raw of a set of (N) labelled extensions is (3(H_{ub}+H_{cx})-2N). The exact original entry requires exterior points to follow a and at least one of b,u,v. We keep the actual exterior order, not a reweighted distribution on its cuts.

We prove strict positive raw for every true exterior order in this original record's single-hole layer (h_c=1). We also state a separate result for one two-hole subfamily. Neither result asserts the full original flag or any new certificate count.

## Why the single-hole support list is complete

Fix a genuine exterior order E with (h_c=1). Its first exterior point e is incomparable with c. The remaining order E′ is empty or begins with a genuine successor of c. This does **not** imply every later point succeeds c. No exterior point can precede e in the ambient poset since no such point precedes it in E. Thus its strict marked lower set is its whole strict lower set.

This support must contain a, omit c, meet {b,u,v}, and be downward closed in the marked ideal. The closure requirements not already stated are: x needs u, p needs u and v, and q needs p. Exhausting these choices gives nine supports without b and ten with b:

| Category | Exact masks | How the original sign is proved |
|---|---|---|
| b absent | 5,9,13,37,45,77,109,205,237 | Only restore b,c in their two actual weak slots; quadratic bound, sharp +3. |
| b with neither u nor v | 3 | Sum the first-hole positions within the original word. The only possible −5 class has a disjoint true +85 donor in the same E. |
| b and u, no x/v | 7 | Cubic after summing true e-slots; sharp +4. |
| b and v, no u | 11 | A single possible −2 class matched to a true +76 class. The two supports have their own real slot counts. |
| b with u,v, no x/roof | 15 | Sum legal e-slots after the later of u,v; sharp +4. |
| b with u,x, optionally v, no roof | 39,47 | Sole possible −1 class has a +53 donor by an actual adjacent leaf swap. The x rank and three permitted e-slots are unchanged. |
| b with first or second roof, with or without x | 79,111,207,239 | True roof rank supplies the appropriate narrower slot. An allowed zero slot, where possible, is accompanied by a positive slot in the same base. Sharp +2; no donor borrowed from a different mask. |

The [signed derivations for all supports](https://github.com/YinzhuCheng/one-third-two-thirds/blob/9930b27299af78a8ee4631697e7d84db93385af9/research/d9/D9_PRIVATE_363_H1_SIGNED_SUPPORT_DERIVATIONS_W524.md) provide the individual slot counts and proofs. The cases are disjoint literal predecessor conditions, not proof counts. Every legitimate E in this precise layer receives one of these proofs. In the same-E matches, original extensions retain unit weight; a putative donor group is never redrawn to match the mass of its recipient. For example adding x to mask15 can turn an actual +4 base into a −1 by removing one true +5 slot. The adjacent-swap compensation for mask47 is needed; positivity is not a monotone consequence of adding that predecessor.

At the roof boundary with mask239, c may be later than e even though all six retained marked labels precede e. The true example has a c-before-e part of raw +4 and an e-before-c part of raw −2, summing to +2. Imposing the false relation c<e would discard original words.

## Separate two-hole refinement: both actual holes omit b

Now fix a genuine E with exactly two first c-holes e,f, both truly incomparable with b, followed by a first true c-successor if the suffix is nonempty. Delete only b,c, and keep the actual reduced word, including both holes in their original positions. In the retained first gap let (k\le8) be the number of retained points; for the original restoration the two weak insertion slots satisfy (0\le i_b\le i_c\le k). If x is after the gap then every original restoration hits c<x. Otherwise write r,s for the actual ranks of u,x in the gap. Since u<x, (2\le r<s\le k\le8). The exact number of words and two hit counts are

`N=C(k+2,2), H_ub=C(k−r+2,2), H_cx=C(s+1,2)`.

The resulting raw has lower bound ((k+2)(8-k)/4+3(r-k/2)^2), using s≥r+1. It is nonnegative for every one of these real reduced words. The zero at (k=8,r=4,s=5) occurs physically; b can really lie after both holes, and precluding that extension would turn this group's original raw into −1.

The whole actual E is nevertheless **strict**. Take a true full extension with this E and move u immediately after a. Every crossed label is incomparable with u: it cannot be another predecessor (u only requires a) or already precede its true predecessor u in the original extension. Thus this move preserves the real exterior order and all gates. Deleting b,c now gives an actual reduced word with r=2, whose raw is at least ((k^2-9k+32)/2\ge6) if x is early, and at least (N>0) otherwise. It supplies one strictly positive group, while all remaining groups are nonnegative. This argument is only for the stated b-free two-hole subfamily.

The replay checks the 19 structural predecessor masks, one-hole physical fixtures, and the zero and positive groups of the actual two-hole control. These integer examples are validation, not a substitute for the general signed calculations. No claim is made for h≥2 outside the exact subfamily, sibling records, or the full flag.

