# Native #74: six exact support pairs, all actual exterior orders

**Claim.** In the true marked ideal Q=(a,b,u,v,w,x,y,z), use the original predecessor masks (0,0,1,1,1,7,15,111) and original weighted comparison score
`3([u<b]+2[v<u]+3[w<v]+2[x<w]+2[y<x])-10`.
Work at maximum incomparability degree at most 9 with the native marked-ideal and a-before-exterior eligibility. The complement of the true strict upper set of w consists exactly of Q and two exterior points. Each of those points has one of these **exact** marked strict lower sets:
[
 U=\{a,u\},\qquad BU=\{a,b,u\},\qquad UV=\{a,u,v\}.
]
Then every genuine exterior order has strictly positive original signed total. There are six unordered pairs with repetition of these three supports, and that is what is covered. The calculation is not a proof for every support of native #74, nor does it add six certificate records.

## The partition and what is kept invariant

Fix a genuine labelled exterior order (E); let (R) be its first true strict successor of (w). The extras may precede (R) zero, one or two times, and their realized order is retained. If there is no true successor, adjoining a genuine greatest label produces exactly one extension for each old word, with unchanged scores. This places both extras before the added label.

When an extra comes first, keep precisely the marked points it genuinely requires: BU stops (b,u), UV stops (u,v), and U only stops (u) among these three. In the completed exterior word, (x,y) may supply earlier stops. If a UV point precedes (R), every extant word already has (v) before that point and hence before (R). A true (v<R) incidence then adds no constraint on this actual set of words. It does not permit accelerating a (b) stop or treating two orders of differently supported points as equally weighted. If both extras are late, the entire genuine (b,u,v) cutoff triple is needed; the sign of an individual restored (v) slot need not be positive.

## Scope matrix

| Literal support pair | Proof route |
|---|---|
| U/U | [Exact original support and all exterior orders](https://github.com/YinzhuCheng/one-third-two-thirds/blob/2b9826f1f84179b64a18ba317a2dde2707522085/research/d9/D9_NATIVE_74_TWO_U_ONLY_ALL_ACTUAL_ORDERS_W526.md). |
| U/BU | [Exact original mixed support, including zero early](https://github.com/YinzhuCheng/one-third-two-thirds/blob/7b8433a0fd7e4a9efa3bff37604255dc080a7aaf/research/d9/D9_NATIVE_74_EXACT_MIXED_SUPPORT_ALL_ORDERS_W549.md). |
| U/UV | Distinct true b/v stops; both realized orders and each early-count case retained. |
| BU/BU | First genuine early BU already stops b and u. A second BU does not create an earlier test. |
| BU/UV | Complementary real b and v stops. In the two early orders different columns are used; a late BU can still bind b, and a late UV can still bind v. |
| UV/UV | First genuine early UV already stops u and v. Neither extra starts b. |

The [companion derivations](https://github.com/YinzhuCheng/one-third-two-thirds/blob/24c7fa8ab8b0b433d210633930758ff3eafc372b/research/d9/D9_NATIVE_74_FOUR_ADDITIONAL_EXACT_SUPPORT_DERIVATIONS_W568.md) give the new four rows and the precise cut sums. For the new complementary pair, when BU comes before UV with both early, the real (z)-prefix lower bound in the (x<R) case is +186 even though the physical last-(z) group can be −841. If the same order has a genuine (R\parallel x), the new first post-R (x) column can also be negative and the full prefix pays it, with lower bound +504 in the relevant last-prefix case. In the reverse actual order the earlier UV closes (v) while the later BU can close (b); the coefficient tables remain different. These are legitimate same-exterior sums, not a comparison of normalized measures from two orders.

For zero early extras and (R<x), a safe transfer is the full joint table of actual (b,u,v) stops from the U/BU proof, not monotone restoration of a late (v) slot. With the full original counts, the two actual earlier (y) donors have raw at least 142 and 141. Each actual borrower is bounded below by −39 and there are at most seven, using the genuine incomparability degree of (y). If (x) comes before (R), the clipped genuine (z)-prefix calculation and each truly restored +19 gap apply; a late UV gate simply ends the set of real gaps. These arguments do not switch the actual exterior support, remove a true labelled word, or assume one selected (R) works for every E.

The exact supported cases partition the physical exterior orders of the stated families. Summing their original masses preserves the sign of the native weighted comparisons. Small finite true-slot arithmetic remains part of the argument. The replay included with the proof checks original labelled physical controls, not a census or an increase of any source proof count.

