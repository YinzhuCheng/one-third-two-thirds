# An analytic sign proof for the full six-gate D9 alphabet

**Scope.** Mark a genuine ideal on labels 0 through 10 with the closed predecessor masks

`(0,0,1,1,7,7,23,39,119,503,503)`.

The true ambient poset has width 4 or 5 and maximum incomparability degree at most 9. Every exterior label has one of the literal marked predecessor masks 11, 13, 15, 191, 255, 383, with no restriction on their repetition or on which exterior labels are truly comparable. The exterior may be empty. Then the sum of the original score

`6[2<1] + 3[5<4] - 3`

is strictly positive on every actual exterior order. This is a structural result on the stated gate alphabet, not an assertion of full original-key coverage or a new source count.

## 1. The actual cutoff variables

Call 11,13,15 low gates and A=191, B=255, C=383 the other gates. Mark 7 has four marked incomparables (3,4,6,8), and is truly incomparable with each low gate and each C. Consequently the number (L) of lows and the number (c) of Cs satisfy (L+c\le 5), independent of the exterior order. In particular, this does not assume the low labels form a chain in the ambient poset.

Fix one genuine order (E) of the induced exterior. A cut is the number of marked body labels 4 through 10 preceding the corresponding exterior point. Fix the literal terminal order of 9,10. Write (h) for the number of low gates before the first non-low exterior label and (d) for that label's cut. If there is no such label take (d=7) and (h=L).

For any surviving body order, retain the cuts at and after the first non-low gate, and sum the actual tuples (0\le j_1\le\cdots\le j_h\le d) of initial low cuts. Every tuple is possible with all of 0,1,2 before the first exterior; the low gates have no body predecessors. A tie means exterior labels are in their prescribed literal order, not identified. Each tuple and each body order then have the following precise root count.

## 2. Sum the original root lifts, not normalized fibres

For the actual root orders 012,021,102, root 3 can appear after 0 and before the first exterior label in respectively (s+3,s+3,s+2) positions, where (s=j_1), or (s=d) when (h=0). If the exterior is empty, the same count applies with (s=7) and no deadline on 3. Thus the baseline has (3s+8) words and (s+3) hits of (2<1). Its raw for an adverse body (4<5) is (-3s-6); for a favorable body (5<4) it is (6s+18).

* If the first exterior label is 15 or a non-low gate, all four roots precede it and this is exact.
* If it is 13, any additional word must have root 1 late. Root 2 is already required before that exterior label, so each such word contributes positive raw and can be discarded in a lower bound.
* If it is 11, root 2 is the only possible late root. Let (m) be the number of consecutive initial literal 11 labels with cut 0, prior to any other gate (which would need 2) or body label. For each early marked order 013,031,103 there is one actual position for 2 immediately after each of these (m) labels, so exactly (3m) extra words. They contribute (-9m) for an adverse body and zero for a favorable body. There are no other positions for a late 2.

For fixed later cuts, weak cut tuples are in bijection with weak compositions of (h) into (d+1) slots. The average number of low labels in slot 0 over these **tuples** is (h/(d+1)). Since (m) is bounded by that slot count, its average is no larger. No comparison probability has been computed by averaging differently sized sets of extensions equally: the identities are about the number of original root lifts for each actual tuple, then summed with their original multiplicity.

## 3. The first body gate determines the finite body partition

The first five body positions are labels 4 through 8; both terminal orientations are retained separately. The complete body list is the following pairs, adverse extras and favorable singleton:

* Opposite-sign pairs: 45678/54678, 45687/54687, 45768/54768.
* Adverse extras: 46578 and 46587, associated respectively with the first and second pairs.
* Favorable singleton: 57468.

A first medium A or B requires 4,5,7; the first B also requires 6. At cut 3 only the third pair and the singleton can survive. At cut 4 exactly the first and third pairs, the extra 46578, and the singleton can survive. A later C is then at cut at least 5, since collectively the medium and C require all of 4 through 8. These sets do not get further split by later allowable gates. A first C with cut 4 requires 4,5,6,8, selecting just 45687,46587,54687; every subsequent medium has cut at least 5. If the first non-low has cut at least 5, or is absent, all nine are available. No allowable exterior gate requires 9 or 10.

Ignoring nonnegative terms in (s\ge0), the grouped lower bounds at each actual tuple are:

| First body gate and cut | Baseline raw | Possible reduction from late 2 |
|---|---:|---:|
| Medium at cut 3 | 30 | (9m) |
| Medium at cut 4 | 36 | (27m) |
| At least 5, or no body gate | 42 | (45m) |
| C at cut 4 | 6 | (18m) |

Except for C at cut 4, substituting the average (h/(d+1)) immediately gives strict positivity after summing the actual tuples. For example the all-nine case is at least (42-45(5/6)>0) per tuple on average. The C-cut-4 case is also strict for (h\le1).

## 4. The real cutoff move for C at cut 4

Only (h=2,3,4) can need compensation. In a C-cut-4 packet, raise to 5 the entire initial block of cut-4 labels starting at the first C. All labels in this block are C or low: a medium cannot share the cut because it requires 7. Retain every other cut, the terminal orientation and the original E. The result is a genuine packet with all nine body orders. If a later low shares the cut, it moves with the block; otherwise its actual slot is untouched.

A fixed donor can have at most (5-h) debtor packets mapped to it. Each possible inverse is determined by the length of the raised initial block, with at most (c+L-h\le5-h) labels available. Distinct actual E, terminal orientations or h are never pooled. The following bounds use the exact number `binomial(d+h,h)` of tuples and the moment bound in §2.

| h | Maximal loss of one original cut-4 packet | Maximal total assigned loss | Lower bound on the cut-5 packet |
|---:|---:|---:|---:|
| 2 | 18 | 54 | 567 |
| 3 | 168 | 336 | 1092 |
| 4 | 588 | 588 | 1512 |

The donor packet is strictly cheaper to charge than its whole original stock. All other nonempty packets are positive after summing their original tuples or are counted once in this assignment. This proves strict positivity on every genuine exterior order. No finite sign enumeration is needed beyond the displayed nine body orders and the elementary root counts.

## Physical controls

Append the following closed predecessor masks in the literal exterior order, with the same marked ideal. Both parents have actual width 4 and degree 9. The terminal order is 9 before 10 in the two selected cutoff packets.

| Exterior masks | Whole selected E raw | Raw at C=4, A=5 | Raw at C=5, A=5 |
|---|---:|---:|---:|
| (11,2059,6159,14351,6527,30911) | +61,074 | −480 | +2,961 |
| (11,2059,6155,14347,31103,30911) | +56,286 | −588 | +2,646 |

The second parent has four literal 11s. Its actual debtor contains 2,688 labelled words and its actual donor 14,742; the move is an aggregate comparison, not a putative bijection of those words. The companion replay checks these actual examples and the claimed widths and degrees. It is diagnostic rather than load-bearing.

