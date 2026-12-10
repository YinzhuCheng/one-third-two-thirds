# Width six: one real center plus one genuine 12, 21, or 22

Take one genuine 00, one real mark J of type 12, 21, or 22, and four other marks in {10,01,11,20,02}. Keep all six true window lengths and a fixed original path with edge weights 5,6,6,6,5. The real 00 forces the separated cut. Then on ordinary true weight
\[
 H/Z\le 1427/153<28/3.
\]
No search over signs, paths, or original keys is required.

## Pair estimate on the same measure

With the actual 00 as anchor, let d be the signed left minus right probability, and E_ij=M_ij/Z-d_i+d_j. Each side of every window has at most two slots, so the one-anchor beta transfer gives \(|d_i|\le 1/2\); the true anchor has d=0. For a selected rectangle of outside pairs in distinct actual slots, with at most a first slots and b second slots, the relative mass is at most
\[
 F(a,b)=ab/(ab+2(a+b)+6).
\]
Indeed let D be the central-central mass, A_g a one-outside mass, B_gh a both-outside mass, all with the anchor and the three other real length factors. Transferring to central gives \(A_g,A_h\ge2B_{gh}\) and \(D\ge6B_{gh}\) for g≠h. Sum by degrees. The same factorial weights remain in the denominator even for neutral same-slot orders. These are the original [one-anchor pair charges](./D9_W6_ONE_REAL_CENTER_LOW_DEPTH_TOPOLOGY_2026-12-10.md).

Inside the actual common outside-slot square of two marks, all residual contributions cancel by true label transposition, since the kernel is antisymmetric. Outside it we use the larger of the positive- and negative-part bounds, not their sum. For the ordinary low-depth pairs the earlier coupled bounds give \(|E|\le2/9\), or \(1/7\) if either mark is 10,01,11. For the new incidences it suffices to consider J=21 or 22 (12 is the true dual).
- 21 vs 10 or 01: each sign set is contained in a 2×1 rectangle after removing common slots. 21 vs 11: the common two-slot square cancels; only the private far-left slot of 21 paired with one of those two common slots survives. Thus these are at most \(F(2,1)=1/7\).
- 21 vs 20: the left square cancels, leaving a 1×2 right-to-left rectangle, again at most 1/7. For 21→02 the negative cross-wing rectangle is 2×2; the positive same-wing rectangle is 1×1. Therefore \(|E|\le2/9\), and \(E_{21,02}\le1/11\).
- 22 vs 10 or 01: after common-slot cancellation the first mark has at most three available outside choices for the fixed second slot, giving \(F(3,1)=3/17\). For 22 vs 11 the remaining two private choices against the two common slots split into two different 2×1 sign rectangles, giving 1/7.
- 22 vs 20 (or its true dual): the left square cancels and only the 2×2 cross-wing rectangle survives. Its absolute mass C has D≥3C/2. The single-outside terms of that rectangle contribute at least C for each name. The actual 22 also allows the two left gaps in the pure window: the two additional one-outside terms are numerically identical to those for the pure mark, so contribute another C. Thus \(C/Z\le2/11\). The residual is positive for 22→20, negative for 22→02, and changes sign on reversal.

Consequently all edges cost at most 2/9 in residual and all edges incident to a 10,01,11 cost at most 3/17. The true 00 has zero residual.

## Apply the charges only to the actual path

For the true 00 at an endpoint or in position 2 or 5, use the original telescoping potential and actual remaining edge weight: respectively \(7/2+23(2/9)\) and \(11/2+17(2/9)\), both less than \(1427/153\). If the center is in position 3 or 4, the potential is at most 6. The two remaining segments have weights 5 and (5,6).

If there is a 10,01,11, it has at least one actual non-anchor neighbor and the difference of residual rates saves at least \(5(2/9-3/17)\). Thus the total is at most \(6+16(2/9)-5(2/9-3/17)=1427/153\).

Otherwise all four ordinary marks are 20 or 02. If J belongs to the two-name segment, the three-name pure segment costs at most \(6(2/9)\): any two nonzero alternating residuals oppose and have equal magnitudes, by swapping equal true windows at its ends. The two-name segment costs at most \(5(2/9)\). If J is in the three-name segment, its two edges are considered together:
- For 21 in the middle, a 20 neighbor is weak (1/7) and saves at least as much as the preceding 3/17 saving. If both neighbors are 02 their equal-and-opposite contributions again cancel except for a one-unit possible edge-weight difference. For 21 at the end, if its neighbor is 20 use the weak edge; if both other marks are 02 the pure edge vanishes. In the remaining order 21→02→20, the first residual's upper price is 1/11 and the second's is 2/9; on reversal the 20→02 contribution is nonpositive. The total is at most \(6+6/11+11(2/9)<1427/153\).
- For 22 in the middle, both residual prices are at most 2/11, so the total is at most \(6+11(2/11)+5(2/9)\). For 22 at an end, if both ordinary marks have the same type their edge is zero. Otherwise the two genuine signed residuals oppose: 22→20 has positive sign but 20→02 negative, while 22→02 is negative and 02→20 positive. Reversal preserves opposition. Thus at most one positive price is needed, so the total is at most \(6+11(2/9)\).

This proves the claimed bound on precisely the same fixed path under the original length product.

## Native accounting, separate from the proof

There are 70 choices of the four ordinary windows for each genuine J. For J=12 or 21, 35 per choice were already paper through the one/two-deep buckets; for J=22, 15 were already paper through the one-deep bucket. For each choice of J, a further 15 profiles have both a real 20 and a real 02, and are already credited by the single-center both-pure-depth-at-least-two theorem; those 15 are disjoint from the older buckets. Thus the newly discharged disjoint key counts at q4444 are 20,20,40, totaling **80** (independent set difference in the frozen separated ledger). No other original sector is promoted.


## Same mechanism, with one more real outer shell and no opposite deep pure window

A further paper corollary uses one real 00, one actual 31, and four remaining names in \(\{10,01,11,20\}\). Its true dual uses actual 13 and the four types \(\{10,01,11,02\}\). On the same fixed path,
\[
 H/Z\le1157/126<28/3.
\]

For 31, \(|d_{31}|\le3/5\) from the largest real wing, and every other noncentral potential still has absolute value at most 1/2. All residual edges not incident to 31 have cost at most \(1/7\): two pure20 windows coincide, and any other edge encounters a 10,01,11. A 31-to-10 or 31-to-01 edge costs at most \(F(3,1)=3/17\): shared same-slot mass is neutral. For 31 against 11 the common square cancels, leaving the two private left gaps against the common left and right gap with opposite signs (either rectangle costs at most \(1/7\)). The 31-to-20 edge cancels the complete shared left square, so only the private left gap and the true right gap of 31 may contribute against the two left gaps of 20. Its price is at most \(F(2,2)=2/9\).

Charge the baseline \(1/7\) on actual nonanchor edges. If 31 is at a true endpoint, its excess residual costs at most \(5(2/9-1/7)\). If it is an inner mark, one 20 neighbor and one shallow neighbor cost an excess at most
\[
 6(2/9-1/7)+6(3/17-1/7).
\]
Two shallow neighbors cost no more, and two 20 neighbors have actual equal and opposite signed residuals by true label exchange: their combined price is at most \(2/9\), already smaller than the weighted baseline for their two edges. A missing nonanchor neighbor does not add a charge.

For 00 at an endpoint or next to an endpoint, the original potential/edge topology gives at most \(4+23/7\) or \(6+17/7\) before this possible excess. Even using the inner excess for both is strictly below \(1157/126\). With 00 in position 3 or 4, the actual remaining weight is 16. If 31 is an endpoint the potential is at most \(13/2\), giving \(13/2+16/7+5(2/9-1/7)=1157/126\). Otherwise the potential is at most \(61/10\), and adding \(16/7\) and the above inner excess is again below \(1157/126\). This charges private slots through at most two actual edges, not at both path ends.

There are 35 admissible profiles per orientation, of which 15 have no 20 (respectively no 02 in the dual) and are already in the old one-deep paper route. The remaining **40** keys (20 per orientation) are disjoint from the first theorem and from the actual both-deep-pure-wing route. No implication is made for an actual 31 coexisting with a pure 02 in this family, or its dual.


## Opposite 02 restores the true potential budget for the last 31 family

Take one actual 00, one actual 31, and four other names in \(\{10,01,11,02\}\) with at least one genuine 02. The true dual has actual 13 and at least one 20, with no 02. These are the remaining low-remainder profiles of this depth type once the preceding weak-opposite proof and the genuine two-pure-wings proof are used. Their uniform bound is
\[
 H/Z\le24379/2618<28/3.
\]

The actual opposite pure length supplies a stronger bound without adding fictitious mass. Reserve the true mark i=31, denote its central choice by c and any left choice by g, and write the remaining true length product as \((c+r_1+r_2)P\) using one actual opposite 02. Compare \(D=\langle c^2(c+r_1+r_2)P\rangle\) and \(A_g=\langle cg(c+r_1+r_2)P\rangle\); a true 00 is included in the c power. In the beta split of \(c+g\), each nonnegative central monomial of degree k from that factor or other factors omitting g gives ratio \(2+k\) from \(A_g\) to \(D\). The term selecting c from the 02 factor therefore gains at least 3 rather than 2. Its fraction of \(A_g\) is at least \(1/2\): holding g fixed, the \(c/r_j\) transfer gives \(\langle c^2gP\rangle\ge2\langle cgr_jP\rangle\) for each of the two actual right gaps. Consequently \(D\ge(5/2)A_g\). The three left choices together are at most \(6D/5\), so \(d_i\le6/11\), even without charging the genuine right probability. The single right choice gives \(d_i\ge-1/3\) by the ordinary true central transfer. Thus the actual absolute bound is \(6/11\).

All edges not meeting i again cost at most \(1/7\), since the only depth-two pure type here is 02. The edges meeting a 10,01,11 have absolute residual at most \(3/17\) by the earlier shared-square argument. For an edge to 02 the distinct signed portions use either at most three left choices against two right choices (negative in \(31\to02\)), or the unique order of its right gap and the far right of 02. Thus the absolute residual costs at most \(3/11\) and the directional positive part of \(31\to02\) at most \(1/11\). Two actual 02 neighbors have equal-and-opposite signed residues, so their two charges are at most the two-edge ordinary baseline.

For center in position 3 or 4 and i internal, the true telescoped potential costs at most \(6+1/22\), baseline \(16/7\), and extra at most \(6(3/11-1/7)+6(3/17-1/7)\). This gives the displayed \(24379/2618\). If i is first, its single outward residual excess is at most \(5(3/17-1/7)\), and potential at most \(6+5/22\). If i is last, its signed potential uses \(-d_i\le1/3\) so the bound is at most \(6-5/6\), with single extra at most \(5(3/11-1/7)\). These are smaller. With center in position 2 or 5, the potential is at most \(11/2+5/22\), baseline \(17/7\), and using the same internal excess already suffices for all positions of i. With center at an endpoint the analogous bounds \(7/2+5/22,\ 23/7\) and the same excess suffice.

There are 35 such low-opposite profiles for each reflected orientation when the opposite type is optional; the 15 profiles without the genuine counterpart are already paper. The remaining **40** (20 per orientation) are new and have no overlap with the earlier real both-deep-pure-wing route.

**Combined centered single-high-depth family.** When there is exactly one real 00 and exactly one other window of depth 3 or 4, with all four remaining of depth at most 2, the results in this note, the [pure deep route](./D9_W6_ONE_REAL_CENTER_PURE_DEEP_SHALLOW_OPPOSITE_PAPER_2026-12-10.md), and the [real both-pure-wings route](./D9_W6_SINGLE_REAL_CENTER_BOTH_PURE_EXTREMES_PAPER_2026-12-10.md) cover the whole family on its genuine separated cut. Its nine deep types, each with 70 multisets of the four nonzero low types, give 630 true native profiles. This is a full structural coverage class, not 630 new keys.
