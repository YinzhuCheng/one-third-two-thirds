# D9 width 4: paper proofs for the two remaining original #227 scores

## True native contract

This replaces scoring checks, not the original source gate or any of its continuation exits. In the original §5.1 singleton/two-leaf certificate, reference #227 r1 is \(\texttt{01234576}\), mode 0, \(\texttt{[[4,1],[11,1],[12,3]]}\), on the real named predecessor masks \((0,0,1,1,7,7,7,23)\). It pays \(43,75,3\cdot67\), so the signed score is \(3(N_{43}+N_{75}+3N_{67})-5N\). The true cutoff caps are \(h\le(0,6,7,3,6,5,5,6)\). Fix the actual exterior word, count within its true weights, and do not add pivot exhaustion. Reference r2 is \(\texttt{01234675}\); physically swap marks 5 and 6 **with** all their exterior incidences and cutoffs, as in the original certified transport, not just the names on the paid edges. This keeps mode 0 and moves the whole score.

The proof below gives \(S\ge180\) on the stated original local scoring contract. It closes #227's two remaining immediate reference scores on paper; it does not close the separate 63 nonterminal descendants, or width four overall.

## True roof-bank identity

Call 3=v, 4=x, 5=y, 6=f, 7=g. Fix all real positions and joint order of 0,1,2,3, and put the first real roof hole immediately after the latest of 0,1,2. Let (a,b,c,d) count holes for x,y,f,g respectively up to their true named deadlines inclusive. Then 1≤a≤d≤8, b,c≤7. Define m as the number of original spine holes from this basis before v (zero if v is before basis). At each genuine chain-hole assignment (i,j) of x<g, with 0≤i<a, i≤j<d, write B=b+[i<b]+[j<b], C=c+[i<c]+[j<c], T=min(B,C), u=j+2; the two paid roof comparisons are
 N=BC+T,
 N75=C(B−u)_++(T−u)_+,
 N67=B min(C,u)+min(T,u).
The signed bank is K=(3[i<m]−5)N+3N75+9N67. Same-hole orders of 5 and 6 contribute T; the already placed comparable 4<7 have only their one true order. For K0=K−3[i<m]N:
- j≥c ⇒ 67 is paid on every word, K0≥4N.
- j<c, j<b ⇒ B=b+2,C=c+2, K0=−2N+3u(3B−C+2).
- b≤j<c ⇒ B=b+[i<b], C=c+2, K0=B(9j+12−5c).

## Paper domain A: h5≥h6, all h6

Every true tape has b≥c. For j<c, its second formula has B≥C and derivative in B 9u−2C≥0 (C≤9,u≥2). Consequently K0≥(C+1)(6u−2C). For j≥1 this is nonnegative (or use the full 67 case); a negative bank can only have i=j=0, C≥7 and m=0. If d≥3, roll it into the actual same-tape bank (0,2): C≥7 forces b,c≥5, so B,C are unchanged and sum≥(C+1)(36−4C)≥0. That chosen bank is never used in a different tape.

It remains to address d≤2, v before the latest 012, and c=h6−g*+1≥5, where g* is the gap of the latest 012. Thus g*=0 or 1. All accounting below uses only (0,0) in donor tapes with v after the base, a disjoint species from negative source tapes and from the (0,2) donor banks.
- g*=0: move v immediately after the actual latest base label, preserving fixed exterior and base order. Its real predecessor 0 stays before v; gap0 respects every h3. At most two original positions of v after0 before latest base map to this one donor in each fixed base order. Each costs at most 16 for h6=4 (C=7) and 36 for h6=5 (C=8).
- g*=1, h3≥1: same operation in gap1; at most three original positions of v after0 before latest base, including the real exterior letter, each debt at most16 (necessitates h6=5,C=7). Donor has C=8 and B≥C, and paid 43 gives bank≥(C+1)(C+12)=180.
- g*=1, h3=0: retain the exterior and the relative order of 0,1,2 and move the nonempty actual suffix of 1/2 that lay in gap1 into gap0 just before v, then put v last. All moved labels still satisfy their own true deadline, and 0 is earlier than 2 and v. For a fixed donor base order, one- or two-element marked suffix is uniquely identified after specifying its size; there are at most 2 old positions of v for the one-element suffix and 1 for the two-element suffix. These at most three sources cost 16 each. Its donor is exactly the all-gap0 donor of the first bullet and must share capacity, not receive a second count.

Every one of the three actual gap0 orders of 0,1,2 (0<2) has an actual v-after gap0 bank (0,0). With h6≤3 none of the previous debtor tapes map there, and its paid score ≥80 since C=h6+4≥4. For h6=4, its score≥180 and competing cost at most32; for h6=5 its score≥210 and both classes cost at most 72+48=120. Hence at least 80 net per order, so the whole true exterior fiber has S≥240 in this domain. This keeps all signed counts in one original exterior; no exterior cut order or native mode is replaced.

## Paper domain B: h6≤3, including h5<h6

The portion b≥c is already proved, since true lengths are ordered by h5,h6. For b<c use T=B and c≤5.
- c≤3: all K0≥0 by the displayed three formulas. In the only mixed first-column worst case B=3,C=5, it is zero; increasing B only helps, and j≥1 improves or enters the other positive formulas.
- c=4: only j=0 can be negative, with bounds −12,−8,−4 for b=1,2,3 respectively (B=b+2,C=6). If m≥1, 43 fully pays it; otherwise actual g*=0,h6=3. If d≥3, pay using the same actual tape bank (0,2), whose minimum over b=1,2,3 is 20. If d≤2, move v after the same gap0 base order; at most two old v sources and debt at most24.
- c=5: necessarily h6=3,g*=0 and v really after the basis (else the unfolded h6−g*+1 is ≤4). Thus 43 pays j=0. In j=1,b=1, v cannot have been added at gap0 (b would be ≥2), so m≥2 and 43 pays both i. If b=2, the two possible i of j=1 each have K0=−1; i=0 receives +3N=96 and pays i=1 within that true column, leaving ≥94. If b≥3, j=1 already nonnegative and adding +3N at i=0 gives ≥94 as well. All j≥2 nonnegative directly from the formulas: for b≤j<c, coefficient 9j+12−5c≥5; for j<b,c, B≥5, C≤7, u≥4 and the bank is positive.

For each of the three actual base orders take v immediately after latest 012 in gap0. Then a,d,b,c≥2, m=1, and j=0 is a payer of ≥74: from B≥4,C≤7 its K=N+6(3B−C+2) is ≥74 when B<C, and when B≥C it is ≥80. There are no charges to these banks if h6≤2. If h6=3 they may pay up to24 per order, but their separate actual j=1 bank leaves ≥94 (including the intra-column payment if needed), so the final score per order is still ≥74. This proves whole-fiber S≥222 in domain B, with no pivot constraint.

## Additional paper domain C: h7=0 (hence h4=0), including the actual sharp fixture

Only consider the remaining h5<h6 and h6 in {4,5}. All of 0,1,2 must be in actual gap0 because both roof chain marks 4 and 7 have deadline0. Put b=h5+1<c=h6+1. There are five physical orders of 0123 in gap0 with v before the base. For each, a=d=1, and its only bank (0,0) has B=b+2,C=c+2 and signed score (12−2c)(b+2)−6c; this is exactly −36 for c=6, and at least −24 for c=5. The three orders of 012 with v after the latest base label, still in gap0, instead have a'=d'=2 and b'=b+1,c'=c+1. The three actual holes (0,0),(0,1),(1,1) have common B'=b+3,C'=c+3, hence common N. Exactly the first two have 43. From the bank formula the −6N sum and +6N from these two actual marks cancel, leaving 3(2+3+3)(3B'−C'+2)=24(3B'−C'+2). Thus the complete early subtotal is ≥180 (c=6,b=1, exactly 180; c=5 gives ≥312).

If v lies in a later exterior gap, 4/7 still have only the original hole (0,0); 43 now always pays. Since u=2 and B,C≥3, C≤9, the bank value N+6(3B−C+2) is positive. This does not require the pivot to be genuinely exhausted: a later v position is included when admissible. The strongest true fixture in the source lies in the paper part now.

## Remaining regime: h5<h6, h6=4 or 5 and h7≥1

## Notation and an exact source-to-donor accounting

Fix one true exterior word; 0 is in gap0 by the actual h0=0. The genuine core bases 0,1,2 retain their name order, their only relevant constraint being 0<2. Write v=3 and s for the gap of the latest base label. Every roof mark 4,5,6,7 needs the whole base. Use the real roof-bank formula of the prior note: a,b,c,d are its four actual lengths; e=[i<m] records 43; i,j are the true chain holes for 4<7. Put u=j+2, B=b+[i<b]+[j<b], C=c+[i<c]+[j<c], T=min(B,C); N=BC+T; K=K0+3eN. Here b<c because h5<h6 and the v insertion length is nondecreasing in an actual roof cutoff. For j<c, the unmarked amount is
 [j<b]  K0=−2B(C+1)+3u(3B−C+2), B=b+2,C=c+2;
 [b≤j] K0=B(9j+12−5c).
For j≥c, K0≥4N. The formulas already count the actual two named orders of 5,6 when they share a hole.

Since h3≤3<h6, if v is before the basis then c=h6−s+1 and b=h5−s+1. If v is after the basis then c=h6−s+2. Placing v immediately after latest 012 sets m=1 and is legal whenever s≤h3. The global marked donor for each true base order is all of 012 in gap0, with v immediately after them. It is the recipient of the single fixed transfer sending any designated source to that gap0 tape while preserving base order and exterior. Earlier placement is legal for all original upper cutoffs, and 0 remains before 2 and v. Individual bank amounts are pooled only in disjoint real tapes / genuine chain columns; donors receive no independent duplicate charge. In particular the same global marked tape identifies the real name order of the source base, not its extra gaps.

A source with v before the basis, latest gap s, and a fixed true base order, has at most (s+1)(s+2) possible tapes: among the 1 or 2 base marks after 0, their exterior gaps weakly increase to s; if there are two marks there are exactly s+1 candidate gap assignments and at most s+2 actual slots after 0 and before latest for v. If there is only one, the bound improves to one assignment and s+1 slots. All true deadlines can only remove choices. At s=0 there are at most two sources per base order and exactly five such physical orders before the latest among the three base orders when all are allowed. At s=1 with h3=0, at most three candidate source tapes per base order: a one-mark suffix of the 1/2 sequence in gap1 permits at most two v locations in gap0, and a two-mark suffix at most one. No collision beyond this counted aggregation.

## All actually post-basis tapes are solvent

For c≤3 every unmarked bank is nonnegative by the displayed formulas. For c=4 the only potentially negative bank is j=i=0 with lower bound −12, and e=1 pays it. For c=5,6, the main possible debt is j=1. If b=1, then the later v was not inserted within the cutoff of 5, so v is in a genuinely later exterior gap than the basis, whence m≥2 and each admissible i≤1 pays 43. If b≥2, the j=1 terms share B=b+2 and C=c+2. The i=0 mark pays the possible unmarked debt from both i=0,1. Explicitly the worst two-term amounts at b=2 are 94 when c=5 and 72 when c=6; omitting the second term cannot lower these worst lower bounds (its negative part is already allowed; if it were positive the marked i=0 is itself larger). The j=0 mark is positive: its value is N+6(3B−C+2). For j≥2 either j≥c with full 67 payment, or j≥b and 9j+12−5c≥0, or j<b,c and B≥5,C≤8,u≥4 give K0≥0.

For c=7 (only when h6=5,s=0 and v is after the basis), j0 is again positive. In column j1 if b=1 then m≥2 and both possible terms have 43. If b≥2 then K0=7B−63 and i0 pays +30B: at B≥4 the whole column is at least 50 (if only i0 is permitted it is at least 85). In j2 with b≤2, K0=−5B; i0 has B=b+1 and pays +30B, and the two later terms cost at most 5(b+1)+5b, leaving at least 15b+20. In j2 with b≥3, K0=16B−84≥−4 and i0 pays at least 150, leaving at least 138. All j≥3 are nonnegative by the base formulas. These intra-column payments reserve the entire indicated column only once; a subsequent cross-tape calculation uses its net.

## h6=4: all original true windows

Before-basis s≥2 has c≤3 and no debt. At s=0,c=5, possible debt is in j0/1 only. By K0 above, for h5=0 it is at most 24+(8+4)=36 per tape; h5≥1 gives at most 22+2=24 (the latter maximum h5=1, j0=-22 and j1=-1 per term). At s=1,c=4, all debt lies at (0,0) and is ≤12; if d≥3, use its own (0,2) with K≥20: 9j+12−5c=10 when j≥b, and if j<b with c4 only b=3 is possible and signed score is larger. If d≤2 and h3≥1, move v just after the same real gap1 base, fixed exterior. At most three former slots per base tape map there, i0,j0 now has c=5,b≥2 and K≥74; it can cover at most 36 and has no other use. If h3=0, map to the all-gap0 donor; at most three such source tapes of debt 12 per true base order, and h5≥1 is necessary even for s=1.

For the gap0 donor, c=6, b=h5+2≥2. Columns j=0,1 really exist (a,d≥2; here actually d≥3) and share B=h5+4,C=8. Their net lower amounts are 27B−36 and 45B−108, respectively, after the actual i0 43 payments and before transfers. Total ≥72B−144. For h5=0 there are no s=1 sources; the three donors supply at least 432 and the five possible s=0 sources cost at most 180, leaving ≥252. For h5≥1 every donor supplies ≥216, and can pay at most two times 24 plus three times 12, leaving even more. Entire exact true exterior passes.

## h6=5: the final original true windows

Before-basis s≥3 has c≤3 and no debt. Before-basis s=0,c=6 has possible debt only j0 and j1. There is always at most 36 at j0; the j1 debit gives at most 27 for h5=0, 36 for h5=1, 18 for h5=2, and zero thereafter. Thus per-tape upper debits are 63,72,54,36 for h5=0,1,2,≥3. For s=1,c=5, debt is ≤36 if h5=1 (b=1) or ≤24 for h5≥2. For s=2,c=4 the only debt is j0 ≤12, and h5≥2 is necessary for such a tape. All these are charges to cover the whole signed tape, not extra charges added to its negative individual words after using its net.

For each true gap0 donor c=7, b=h5+2, a≥2 and d≥3 (h7≥1); use its j0+j1+j2. If h5=0, the amounts are 70,50,≥50, total ≥170. If h5=1, they are 98,94,≥138, total ≥330. For h5≥2 put B=h5+4≥6 for these columns. Amounts are 28B−42, 44B−126, and at least 62B−168: in j2 at least i0,1 are available, each unmarked K0≥0, and i0 contributes 30B. This gives total ≥134B−336, at least468, and at least602 for h5≥3.

If h5=0, only s=0 sources are possible and the total is ≥3·170−5·63=195. If h5≥2, send every debtor of s=1,2 to the same all-gap0 donor of its fixed base order. Per donor the actual recovery counts give charge at most 2·54+6·24+12·12=396, so net ≥72 each, hence ≥216. The same bound on charge applies when h5≥3, with more slack. If h5=1, s=2 is impossible. For h3≥1, every s=1 source is billed to its own true gap1 base tape with v immediately after it, not to a gap0 tape. There c=6,b=2; j0+j1 net≥144 by the preceding h6=4 calculation, sufficient for the at most 3 sources of 36 each. For h3=0, all possible s=1 sources map to the gap0 donor. The stricter recovery bound gives at most 3 such tapes, costing at most 108. Together with the gap0 source bill 2·72, each donor still has ≥78, so total ≥234.

## Sharpness on a true D9 width-four cutoff fixture

Take the exact native marked core and add a five-name exterior chain above the ideal of all the old names except 6 (mask \(191\)); each chain member is incomparable to 6. The exterior fixes cutoffs \(h_6=5\) and all others zero. The core contains the antichain \(\{3,4,5,6\}\), and can be covered by the four chains \((0,2,4,7),(1,5),(3),(6)\). With an exterior mark, an antichain can include at most that mark and 6. Degree is at most 9: 6 is incomparable to four core marks and five exterior marks, and no other mark gains any new incomparable old or exterior mark except as counted. The \(h_7=0\) paper calculation gives \(S=180\). This asserts sharpness of the scoring contract, not realization of every original strict majority arrow.

**Scope after replacement.** All 12 immediate #227 native reference scores now have audited paper guards (the others via their earlier papers). The original mode split, exact entrance selection and genuine continuing original subtrees remain separate proof obligations.
