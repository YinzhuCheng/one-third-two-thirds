# Native #74: two u-only additions, with every actual first-successor gate

This note first proves the ordered case and then removes the order requirement by a word-preserving conditioning argument.

## Statement

Let P be a finite poset of maximum incomparability degree at most nine. Its labelled lower ideal (a,b,u,v,w,x,y,z) has strict predecessor masks (0,0,1,1,1,7,15,111), with bits in that order. Assume a precedes every element outside this ideal. Let K be the complement of the strict upper set of w. Suppose K consists of the eight labelled points and exactly two additional points t,s, with **t<s in P**. Each of t,s really succeeds u and is incomparable with b,v. The lower ideal and its visible relations imply that t,s are incomparable with x,y,z. No condition is imposed on the number of genuine w-successors or on which of them can occur first.

In a uniform random linear extension,
```text
Pr(u<b) + 2Pr(v<u) + 3Pr(w<v) + 2Pr(x<w) + 2Pr(y<x) ≥ 10/3.
```
For a packet of N original words, write raw=3(H_ub+2H_vu+3H_wv+2H_xw+2H_yx)−10N, with H_ij the count of i<j. All parts below are added at that scale. No normalization by a packet size and no switch of bank are used.

## Actual first successor, not a universal first label

Fix an actually occurring order E of the genuine exterior labels other than x,y,z. It includes t,s and all strict successors of w. Let R be the first such successor on E. When there is no such successor, append a greatest element: every original word has exactly one lift and none of the original comparisons or incomparability degrees changes. There is no need for a single common possible R across the different E. Within one E, t<s is never moved or exchanged. Since R is outside the marked lower ideal, its relation with each of x,v is either that it succeeds the mark or that they are incomparable. Thus there are four real gates.

If zero or one of t,s is before R, use the [no-earlier-addition slot argument or the single u-only earlier-addition argument](https://github.com/YinzhuCheng/one-third-two-thirds/blob/634248c82694a643a385a04860e0ea17fa052e62/research/d9/D9_NATIVE_74_ALL_ELIGIBLE_SINGLE_ADDITIONS_W494.md) respectively. Their hypotheses here are the same actual first-R exterior order, no other point of K before R, and, in the second argument, a truly u-only first added point. Any additional point held after R simply forms part of the fixed outer order, with its genuine incidences and caps. In particular those arguments do not require all later outsiders to succeed w when that position is only used as a fixed gap. They are the earlier one-extra proof components of this reduction; the new arithmetic below concerns the actual t,s,R prefix.

## At most three pre-R x slots

When both ordered extras precede R, the fixed tape begins t,s,R. First sum the portion x<R in the extension. There are three possible x placements before R (before t, between t,s, and between s,R). Their allowable initial subsets for a given z gap are real: no outsider can be a predecessor of visible x. In this region the true B cap is min(rank x,rank y), and the true U cap is min(rank x,rank y,rank t). The a cap is one, W=rank R. Use V=min(rank y,rank R) exactly if v<R and as a clipping restriction otherwise (restored below).

Here are the original signed raw lists over legal y placements under these caps; h is z's outsider gap, and columns are the three x positions. Each list can be obtained by filling the five marked letters into genuine gaps up to their caps in every labelled order, requiring a before u,v,w and using literal xw and yx to compute hits. This finite initial slot calculation is a **load-bearing** part of the proof.
| h | before t | between t,s | between s,R |
|---|---|---|---|
| 0 |338,−60| | |
| 1 |338,−60,−59|290,546,−161| |
| 2 |338,−60,−59,−31|290,546,−161,−130|242,456,793,−313|
| 3 |289,−52,−42,−5,+21|241,462,−145,−104,−78|193,372,664,−287,−261|

At every further h the three columns add one newly allowed late y each with the same raw +21,−78,−261. A true later y deadline can remove a positive +21, so conservatively discard all such terms starting at h3; after that every removable tail term is negative. Thus the lower signed margins at h0,…,h3 are 278,894,1911,1247, with each subsequent marginal smaller by 339. The true z interval starts at zero and ends at H≤8: no outsider genuinely precedes z, and every earlier outsider together with w consumes a distinct incomparability. The cumulative lower raw through H8 is 5480, and every earlier prefix is positive (the tail cumulative sequence is discretely concave and the starting endpoints are positive). All of this money belongs to the pre-R x region. When x<R is genuinely required there is no post-R x slot to consider and no need to invent one.

## Post-R x slots, if real

If R is incomparable with x, an x after R is possible on the tape and has its **own** payment. Keep x,z positions fixed. When x follows k≥3 outsiders and a late y borrower x<y exists, all earlier allowed y slots genuinely occur (y has no outside predecessor; a late borrower rules out an earlier deadline). With clipped cap v≤R, the three y positions before R yield +144,+288,+535. In positions after R, U=1 and V=W=3. Exact raw by actual b cutoff B is
[
 J(B)=-212-39min(B-1,2)-20(B-3)_+,qquad
 D(B)=268+141min(B-1,2)+100(B-3)_+,
]
where J is a borrower x<y and D a donor y<x. These are literal b-slot sums with u initial: the first two later gaps give −39 or +141 each, and every further later gap gives −20 or +100. No assumption that the b gate follows the x gate is needed.

For the first x jump (k=3), the last earlier y donor is +550 if R starts b and +650 if it does not; corresponding late y debts are −290 or −310. At most five late y slots are possible, since y already misses x,w and every earlier outsider, and three outsiders precede x. Either case leaves at least +67 in this exact fixed x,z packet. For k≥4, B≥3 whenever the y donor is after R; each of k−2 such donors contributes ≥550. At most 8−k late y slots are possible, with B≤k+1 by x's true gate. Their net with the earlier three pre-R donors is at least
[
967+(k-2)550-(8-k)(290+20(k-2))ge 747 .
]
If no borrower exists, the actual y-before-x slots are all positive. None of this money is borrowed by the three pre-R x columns.

## True after-R v restoration

If v<R is a true relation there is no restoration. If R is incomparable with v, restore only genuinely admissible later v slots before y and the first actual v-successor. Other letters retain their true caps; in particular b's possible late slots are not reweighted or treated as if v could not share their gap. In any restored slot v is after R, so after w,u. When b is initial, with r the actual rank of R, the restored subgroup has 3r+5 words, r+2 hits on ub, all hits on wv, and none on vu. The raw before any gains from xw and yx is already +1. When b is late each genuine restored word has ub and wv sure, hence raw at least +2, regardless of b/v relative order; if both relative orders are real, count both. This proves the clipped bound in each genuinely v-missing gate, without importing an initial-b mass into the late-b subgroup.

Thus the four truth cases are exhausted: (x<R,v<R) uses only the pre-R table; (x<R,R incomparable v) adds the restoration; (R incomparable x,v<R) also pays each post-R x separately; and (R incomparable x,v) uses both steps. The nonnegative raw sums on fixed actual E partition and add to the whole original raw. None needs all possible first R labels to be the same or to satisfy the same row.

## Nonvacuous exact checks

Use labels (a,b,u,v,w,x,y,z,t,s,R,U1,U2,U3,U4). With closed masks (0,0,1,1,1,7,15,111,5,261,831,1855,3903,7999,16191), R genuinely waits for x,v. Fix t,s,R,U1,…,U4 and let z be terminal: the three legal x groups give +295,+64,−363 (total −4). In the same actual tape, freeing the true z gap gives raws (278,894,1911,1268,950,632,314,−4), summing to +6243. No fourth x is available in this control.

Replace R's mask by 789, retaining the later closed masks. Now R misses x,v,b and real U1 waits for x,v. For the genuine fixed exterior t,s,R,x,U1,…,U4,y,z, raw is −310 if clipped at v<R; the first real restored gap adds +37 (the b/v shared gap counts both orders), and the second adds +29, giving −244. Whole original raw is +14378. Both fixtures have width four by marked antichain {b,u,v,w} and chain cover (a,u,t,s,R,U1,U2,U3,U4), (b,x,z), (v,y), (w); their maximum incomparability degree is nine by direct mask comparison. They are real local-debt checks, not counterexamples to the aggregate inequality.

The four actual gate analyses were independently checked. This is an exact ordered u-only branch with small finite slot arithmetic; other true support patterns and unrestricted native #74 are not covered; the following section handles incomparable u-only extras, and it asserts no certificate count.

## Appendix: removing the true order assumption for equal u-only additions

This independently checked appendix addresses only two additional u-only elements in the exact native #74 marked-ideal setting of the main statement. No assertion is made about different supports or the full #74 configuration.

If t,s are comparable, name their true order t<s and apply the main theorem. Otherwise they are genuinely incomparable. In the stated ambient setting their full strict down-sets are both precisely {a,u}: any additional point outside K succeeds w and so cannot precede either; the visible ideal and literal u-only support exclude all other marked and extra candidates. In particular this equality is about actual strict predecessor sets, not about ranks in a selected order or equality of their upper sets.

Let P_ts be the transitive completion of P with t<s appended. Its only genuinely new pairs run from t to s or to an original successor of s. To see this, any new edge comes from a point ≤t to a point ≥s; every strict predecessor of t is already below s and its whole upper set. None of these new right endpoints is in the visible ideal, and no visible marked element becomes an endpoint. Thus the marked ideal, native line, original eligibility, and K remain unchanged; incomparability degree cannot increase. The same holds with t,s reversed. The linear extensions of P_ts are precisely the original linear extensions with t earlier than s, since every new transitive comparison is already obeyed in each such word. The two augmented parents therefore partition the original words exactly and need not contribute equal weights.

On any actual outside order E, all actual w-successors and the identity of the first one R stay the same. In particular the truth of R's waits-for-x, waits-for-v and b incidences is unchanged, even if a new comparison links an extra element to R. In a slot calculation with a fixed full exterior, **r denotes R's actual rank after inserting x,y,z**, not its position in the stripped E. This is the r used in the late-v restoration formula; exterior rank and outsider-gap indices are not interchangeable. The true input words, admissible caps and the native five indicators remain valid when using the ordered theorem on that original conditional branch. Add the resulting nonnegative signed raws in original cardinalities to obtain the claim without assuming equality of masses across the two branches.

Different true down-sets do not justify this argument: an imposed order can add a real lower b/v gate to the other extra and its successors, though it still represents a valid condition on original extension words. The equal full down-set fact is what licenses the structural theorem transfer here, not hypothetical swappability of the actual words.

### An unequal-weight physical control

The true marked masks followed by the two additions and five outsiders are `(0,0,1,1,1,7,15,111,5,5,319,1855,3903,7999,16191)`. The original degree bound is nine. In the two actual relative orders of the added points, respectively, the extension counts are 24,711 and 16,950, and the signed original raws are +8,364 and +6,243. In the reversed order the first actual successor of w gains a genuine relation to the earlier added point without changing its visible gates. The two original signed masses sum to +14,607 over 41,661 words; no equality of conditional weights is assumed.

