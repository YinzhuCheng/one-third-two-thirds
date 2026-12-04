# Native D9 #74: all exterior orders for the exact mixed-support pair

**Scope.** In the true marked ideal Q=(a,b,u,v,w,x,y,z), the closed predecessor masks are (0,0,1,1,1,7,15,111). Let the complement of the strict upper set of w be exactly Q plus two exterior labels t,s, with literal marked strict lower sets {a,u} and {a,b,u}, respectively. Every exterior label truly succeeds a. Use the original degree ceiling 9 and widths 4/5. Then every actual exterior order has strictly positive total for the original raw score
`3([u<b]+2[v<u]+3[w<v]+2[x<w]+2[y<x])-10`.
This completes the specified mixed-support structure, not the full original source record. The proof uses small, signed, integer slot counts; it should not be described as table-free.

## 1. What is held fixed

Fix the literal order of the exterior of Q, and let R denote the first member of the true strict upper set of w in that order. Except for t,s, all exterior labels belong to that upper set. The possible prefixes are t,s,R; s,t,R; t,R; s,R; or R first. If the upper set is empty, append a new greatest label. Every original extension has exactly one lift ending in that label; neither original scores nor degree change. This puts both extras before the auxiliary R. It is a separate argument, not a zero-before-R case.

Within any prefix, test the two *true* comparisons x<R and v<R. If absent, the relevant mark and R are incomparable because Q is an ideal. These are four disjoint conditions even when R happens after a mark in a particular word. Different exterior orders may have different actual R. There is no reweighting or equal mixing across orders.

## 2. Prefixes with one or two early extras

The two-early cases have a separate [proof with their original counts](https://github.com/YinzhuCheng/one-third-two-thirds/blob/e140e5270208c3f9b114d188f3a509559f869580/research/d9/D9_NATIVE_74_MIXED_SUPPORT_BOTH_PRE_R_W537.md). The [one-early derivations and controls](https://github.com/YinzhuCheng/one-third-two-thirds/blob/96cc957e8c162d0386c4fff90b425e279cc04e12/research/d9/D9_NATIVE_74_ONE_PRE_R_SLOT_ARITHMETIC_W545.md) give the detailed signed slot counts. Here we record how they fit together and which counts change. First insert x,y,z in the genuine outer tape, then insert a,b,u,v,w before their respective true first succeeding exterior labels. Let H be the size of the real initial range of z gaps, at most 8 by degree. In the v-before-R part, the v cap is the first of y and R.

| Prefix | When R truly waits for x and v | If it waits only for x, extra raw per genuine late v slot in the two early x columns |
|---|---|---|
| s,R,…,t | b,u already capped at rank 1. Early z raw lower entries 237,600,368, then decrement 118 per additional h; H=8 total at least 935. | +37 / +19 |
| t,R,…,s | b cap from first x or y, not from t. Early z lower entries 237,753,491, then decrement 121; H=8 total at least 1886. | +37 / +35, including the real late-b contribution in the second x column |

In each row the clipped pre-R x columns sum positively for every legitimate z prefix. If R waits for v but misses x, the first x position after R can have a negative last-z group. Pool it with the two earlier x positions at the same genuine z prefix; do not assume pointwise positivity. The H=8 bounds are 1544 for s-first and 3349 or 3643 for t-first, depending on whether R truly starts b. Where y itself truly precedes R, they improve to 3280 and 4945 respectively. Farther x columns are paid separately, by at least 175 for s-first and 317 for t-first. This uses s at its actual possible b-cutoff position; it may occur well after R.

When R misses both x and v, clip to v before R for the preceding prefixes, then restore only the true v gaps before y and the next actual v successor. In s-first, post-R x gives +1 or +67 depending on whether x or y is first. In t-first, use the actual B, the b cap rank of the complete exterior. For a restored v in late gap (g), put (A=B-1) and (L=3A+1+3[ g\le A]) for the true late-b count. The increment is (1+2L+6(11+L)[y<x]). The shared-gap indicator may vary over restorations; the true order of x,y for those fixed exterior positions does not. If R misses v, there is no ambient y<R since v<y; a given word with y already before R just offers no restoration. The conditional z-prefix proof uses the incomparable-y branch, not a stronger ambient gate.

## 3. No early extra: x before R

If x actually precedes R, the first b and u cap is the first of x,y, never t or s. Clip to the original placements of v before R. With z before R the two true early adjacent orders of x and y have raw −44 and +240; with z after R their early raw is −36 and +191. Any remaining genuine y slot after R has raw −28, because the completed exterior starts x,R and stops both v,w at R with b,u before x. Holding z at its true gap, there are at most `min(h,7)` such slots by the original degree of y. Thus the earliest z pair gives +196 and the successive z contributions are bounded below by (155-28\min(h,7)). Their partial sums are positive, with H=8 lower endpoint +456. Every move stays in the x-before-R family. This works whether x<R is a true relation or just the restriction on the actual words being counted.

If R misses v, retain these clipped counts and restore the actual late v gaps. A legal restoration has y after R, so x is the first completed exterior label and R its second. With a,b,u initial, w can occur initially (eight words) or in the unique after-x gap (three). With original hit counts (4,0,11,3,0) across those 11 words, the increment is +19 per genuine late v gap. The extras stay in their original locations.

## 4. No early extra: x after R

Fix x,z and the genuine exterior skeleton, deleting only y. If any x-before-y borrower exists, the earlier y positions before R and immediately before x (after R) are both genuine: y has no true outside predecessor, and moving it earlier preserves its required outgoing comparisons. Their raw gains are +142 and at least +141. For each later y put the actual cap at the first real stopper of each of b,u,v. There are at most seven such borrowers, since y misses both x,w and all earlier exterior labels before its insertion. It suffices to bound each by −39, because (142+141-7\cdot39=10>0).

With R as first completed exterior label, a,w are initial. Count the true late subword on b,u,v, keeping both legitimate relative orders when marks share a gap. For x<y, the conditional raw contributions from each fixed late subword in its true gaps are:

| Late subword | Raw |
|---|---|
| empty | −39 |
| b, u, v | +3, +4, +1 |
| bu, ub, bv, vb, uv, vu | +1, +7, +4, +4, −3, +15 |
| buv, bvu, ubv, uvb, vbu, vub | −1, +5, +2, +2, +5, +8 |

A letter with true cap rank (B) can use exactly the late gaps 1 through (B-1), subject to the genuine order of the subword. Each cap is at most 9 by the actual degree. The total over the table is at least −39 for these caps, as can be checked by the included finite recurrence over three cap ranks 1 through 9. The recurrence counts weakly increasing gap assignments for every literal subword, so a shared gap retains each permitted order. The bound holds with or without true v<R; when v really is before R only subwords with no late v occur. The all-initial packet has 30 words; when y<x its +6 per-word hit raises −39 to +141. Every nonempty subword similarly becomes positive under that hit (its signed raw is at least −3 and it has at least one word). The earlier y-before-R donor has 38 words and raw +142. If no borrowers exist, the actual earlier y slots already pay for themselves.

There is a genuine reason to count b,u,v jointly here. In the width-five, degree-eight physical parent with masks (0,0,1,1,1,7,15,111,5,7,19,1311), take the complete exterior R,t,U1,x,s,y,z. Clipping v before R gives raw −35; allowing the true gap before t raises it to −22; allowing the next true gap gives −24. That genuine increment is −2. Monotone restoration fails even though the original same-exterior sign after summing over y is positive.

## Conclusion

Every genuine E is assigned exactly once by its first w-successor and which of the two extras precede it. The restricted x-before-R and x-after-R computations use disjoint original words; each is positive where present. As a result the original unnormalized signed total is positive in the stated mixed-support family, including zero early extras. The former condition that each possible first w-successor truly wait for at least one extra is no longer needed. Nothing here extends to other marked supports, more than two extras, or a complete source record.

The companion replay checks the finite cap recurrence, the physical negative restoration, four zero-before-R controls and two exterior orders of the exact no-R ten-point parent. It does not change any source-bank tally.

