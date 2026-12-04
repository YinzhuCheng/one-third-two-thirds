# D9 two-successor: thirteen literal gates and a fixed-order sign proof

**Statement.** On the genuine marked ideal consisting of labels 0 through 10, take the closed predecessor masks
`(0,0,1,1,7,7,23,39,119,503,503)`.
Assume the original poset has width 4 or 5, maximum incomparability degree at most 9, and every exterior label has one of the literal marked predecessor masks
`11,13,15,31,47,63,95,127,175,191,255,383,511`.
These are the eleven closed masks containing all four roots and no terminal mark, together with 11 and 13. Repeated labels of the same type and arbitrary genuine exterior orders are allowed. Then on every actual exterior order, the original signed total
`6 H(2<1) + 3 H(5<4) - 3 N`
is strictly positive, where (N) is the number of actual labelled extensions with that exterior order. This replaces the sign computation on this particular structural domain, not the whole source key or D9.

## 1. Preserve every original word

Fix the actual order E of the exterior. The marked requirements at an exterior cut are equivalent to the union of that label's literal requirements with the earlier ones. This is an equivalence of legal labelled words: satisfying the literal tests forces the cumulative tests, and cumulative implies literal. It preserves ties in the cuts and the comparison weights. Nothing is inferred about comparability in the original ambient poset from an effective gate.

A cut is the number of marked body labels 4 through 10 present. Fix also the literal order of the terminal labels 9 and 10. The **anchor** is the first actual A=191, B=255, C=383, or 511, if one exists. Before that label, the literals 31/47/63/95/127/175 require all four roots plus subsets of marks 4,5,6,7. Encode those four marks by bits 1,2,4,8; the six subsets are `1,2,3,5,7,10` respectively. Only keep a nonempty increment of the known subset at each such label. If the increment is empty, count its exact true cut as a root-complete low label: its requirements were already met. The label itself remains in E. If an increment has two marks, its single true cut is at least the maximum of their two actual ranks. It is not split into two fictitious cuts.

Let (I_1,ldots,I_a) be the nonempty increments in E and (H_0,ldots,H_a) the low-label counts before, between and after them, up to the first anchor (or to the end). Let (t=a+sum H_i). Mark 9 misses marked 3,10 and every exterior label; hence there can be at most 7 actual exterior labels. Mark 7 has four internal misses.

* If no active 175 occurs before the anchor, all (t) pre-anchor exterior labels omit 7.
* Otherwise let (i) be the zero-based position of the active increment introducing mark 7. At least (a-1+sum_{j=0}^i H_j) pre-anchor labels truly omit 7: every other active literal misses 7, and every low before the first 175 lacks 7. Later effective lows may physically be repeated 175 and are not charged against this bound.

Discard the shape if this lower bound is above 5, or above 4 for a first C (which itself omits 7). These are bounds on the original geometry, not on how the effective masks appear to compare.

## 2. Original coefficients for those actual cuts

The initial marked root orders 012,021,102 allow respectively (s+3,s+3,s+2) placements of root 3 around the true body cut (s) of the first exterior label. These are the words with 0,1,2 already early. If the first literal is 13, additional late-root-1 words contribute positively. If it is 11, the only late root is 2. Each consecutive leading literal 11 at cut zero gives three true late-2 lifts (one for each of 013,031,103), stopping at the first other gate or body point that requires 2. Their raw increment is −9 per such leading label for adverse (4<5), zero for favorable (5<4).

Summing the initial (h=H_0) weak low cuts up to the first active cut (j), their genuine tuple count is ({j+h\choose h}), their minimum-cut sum is ({j+h\choose h+1}), and their zero-slot total is (h/(j+1)) times the tuple count, namely ({j+h\choose h-1}). This last count bounds the number of genuinely late-root opportunities, regardless of the low types. Thus lower bounds for original raw over these cuts, adverse then favorable, are
[
 -6{j+h\choose h}-3{j+h\choose h+1}-9{j+h\choose h-1},\qquad
 18{j+h\choose h}+6{j+h\choose h+1},
]
where an out-of-range binomial is zero. With no active increment, set (j=d) and use this formula over all initial low cuts. With no exterior and no anchor, (d=7) gives the full root/body count.

For a given common anchor cut (d), sum over genuine nondecreasing active cuts (j_1,\ldots,j_a\le d), each at least the highest rank in its increment. The binomial number of intervening real low cuts is ({j_i-j_{i-1}+H_{i-1}\choose H_{i-1}}); after the last active cut it is ({d-j_a+H_a\choose H_a}). The root formula already includes the cuts before (j_1). Retain actual labelled multiplicities throughout, rather than assigning equal weights to differently sized fibres.

## 3. Which body orders are possible

The four favorable and five adverse orders of 4 through 8 are pairs
`45678/54678,45687/54687,45768/54768`, adverse extras `46578,46587`, and the favorable singleton `57468`. At a true medium cut 3 the third pair and singleton are the only candidates; at medium cut 4 the first pair and 46578 join them. At a first C cut 4 precisely `45687,46587,54687` are possible. At any anchor cut at least 5 the anchor and its suffix admit all nine; the earlier active cuts still impose their individual rank tests from §2.

Later true gates never select only part of these fixed suffix-cut pools. For example at medium cut 3, each of the three bodies has rank6=4; a later B, 95 or 127 at cut 3 therefore either empties the entire packet or (when cut later) imposes no further within-packet condition. At medium cut 3/4 a later C needs cut at least 5, because 7 is already before C and it also requires 8. After first C cut 4, 7 is fifth, so later A/B/175 must be at least cut 5. True 511 always has its own cut at least 5, and can be regarded as B with this entire-packet test. If 511 is the anchor its (d) is at least 5, so the all-nine calculation applies. All other requirements left after the anchor are already met or subject to these whole-packet tests. They do not affect the terminal order.

## 4. Pay each genuine suffix deficit once

Fix E and the terminal order. Group original words by the cut vector starting at the anchor, and in each packet sum all pre-anchor cuts using §2 over the §3 body pool. Let (B_d) be the resulting lower bound when the anchor cuts at (d). It is a bound for every real packet with that first cut; impossible entire packets are not assumed to have positive mass. With no anchor take (d=7).

The recurrence in the companion code forms the increment patterns recursively, tests (tle7) and the original miss budget, and evaluates the integer coefficients above. This is a finite sign-bearing computation on body ranks and short cut compositions. It is not a search over original posets or original exterior orders. In any fixed E with suffix length (r'\le r=7-t), for each (d<7) there are at most ({7-d+r-1\choose r-1}) possible suffix cut vectors beginning at (d). Consequently charge the sum of these counts times (max(0,-B_d)) to the single all-7 suffix packet in the same E and terminal order. That packet is real and its original stock is (B_7); the other packets remain intact and no second proof borrows it.

For the two exceptions, the first active increment is rank4 only and the low counts are (H=(0,1)) or (H=(0,2)). They are C-first at cut 4. Raise the whole first suffix run at cut 4 to cut 5, retaining every other actual cut. Only labels genuinely omitting 7 can belong to this run. These are C or effective lows (including some earlier-rank literals that have become redundant); neither 175 nor 511 nor A/B could meet a short-C cutoff. Each donor has at most (5-t) inverse lengths by the original mark7 budget. The losses 36 and 120 are thus charged at most 3 and 2 times respectively, and the reserves 345 and 360 pay them. The cut-5/6 packets in those profiles are otherwise positive.

The coefficient replay verifies 42 active-increment patterns, 1078 medium profiles, 792 C profiles and 541 no-anchor profiles with (t=7). The latter are checked directly at (d=7); shorter no-anchor profiles are already covered by the all-7 stock. The least margins after the verified payments are +105 in the medium profiles, +39 in the C profiles, and +2376 at t=7 with no anchor. The combined tests leave strict positive stock in every real E. No count of original keys is changed.

## Physical checks

Two original width-four, degree-nine parents make the short-cut liabilities visible, with the selected true exterior order given by increasing exterior labels:

| Appended actual closed masks | Full E raw | Short-cut raw | Same-E, same-terminal all-7 donor |
|---|---:|---:|---:|
| (31,11,4107,14367,30751,12463,129279) | +4728 | −774 at d=5 | +3552 |
| (31,2143,15,8207,24751,59583) | +10572 | −12 at d=4 | +4062 |

The diagnostic replay does not supply the general sign argument. The invariant is equality of the original labelled word sets under cumulative requirements; the finite coefficient check supplies the slot capacities on top of that invariant.

