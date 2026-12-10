# D9 width 5 #230 r2: exact first-exterior-in-K guard

**Scope and grade.** The scored core and native source gate are the same objects as in [r1's inside-K entrance](./D9_W5_NATIVE_230_R1_INSIDE_K_FIRST_MASK_GUARD_2026-12-10.md). The scoring is **different**. For #230 r2 the original word is \(\texttt{012345687}\), mode 0, certificate \(\texttt{[[6,1],[9,1],[12,1],[18,1]]}\), on the marked ideal with predecessor masks \((0,0,1,1,2,5,13,47,77)\). Its signed score is
\[
 S=3(N_{43}+N_{54}+N_{65}+N_{78})-4N .
\]
In particular the \(78\) direction cannot be inherited from the \(87\) edge in r1: the two names have distinct real predecessor sets and cutoffs. We prove the \(e_1\in K=P\setminus U(4)\) portion by a shared finite guard, not the complementary \(e_1>4\) portion or a whole-width count.


> **Current route.** The [whole above-4 exterior branch](./D9_W5_NATIVE_230_R2_ABOVE4_FULL_PAPER_2026-12-10.md) is now paper, including 3 early and late. The earlier above-4 fragments below are historical; use the selected complete disjoint proof instead of adding local supplies. The inside-K finite guard in this note still remains active.

> **Selected proof update.** The [inside-K paper route](./D9_W5_NATIVE_230_R2_INSIDE_K_FULL_PAPER_2026-12-10.md) now replaces this entire finite sign guard. The native source entrance remains genuine; the 750-vector table below is archival verification, not a dependency of #230 r2. Together with the above-4 paper route, the complete original r2 is paper.

## Proof and validation

Fix the genuine exterior order. The first exterior mask \(m=\sum_i2^i[h_i=0]\) is at least 77 by the original lexicographic rule, as proved for the same marked core in the linked entrance. This rule concerns the original canonical chronological *labels*, not the order of the reference word. Also \(h_0=0,\ h_4\ge1\), \(h_i\le h_j\) on every native edge \(i<j\), and \(h\le(7,3,6,5,2,4,5,6,5)\). These are conservative true upper bounds, inherited from the same original marked ideal and D9, not from the scored directions. Truncate the fixed exterior after \(g=\max h_i\); the extra names form a forced suffix at that stage and can be restored uniquely.

Use the exact marked-slot recurrence with prefix \((M,g)\), where \(M\) is the set of already emitted original names and \(g\) is the number of outside names emitted. Store mass \(n\) and signed score \(s\), initialized by \((n,s)=(1,-4)\). The next exterior name, when present, leaves score unchanged. Emitting an original \(i\) is allowed when its predecessor mask is contained in \(M\) and \(g\le h_i\); add mass \(n\) and signed score \(s+3cn\), where \(c\) is the number of paid edges whose second endpoint has now just appeared and whose first endpoint was already in the prefix. For the actual list, mark \(i\) pays precisely when it is the second label in \(43,54,65,78\) and the corresponding first label is already in \(M\). Discard paths with an unfilled original deadline. This recurrence counts both legal orders of any incomparable pair in a common actual gap separately; there is no averaged score substituted for an unknown residual label.

Terminal mass and signed score were independently recomputed by iterative state propagation and direct legal-word replay with first-successor deadlines. Both give the following values, over the same native cover as r1:

| True first mask | Vectors | Min signed score |
|---:|---:|---:|
| 77 | 265 | 1842 |
| 79 | 180 | 1559 |
| 109 | 85 | 1815 |
| 111 | 60 | 1712 |
| 175 | 30 | 1674 |
| 239 | 10 | 1485 |
| 333 | 53 | 480 |
| 335 | 36 | 425 |
| 365 | 17 | 778 |
| 367 | 12 | 743 |
| 495 | 2 | 756 |

Totals: 750 shared vectors, summed true masses \(4{,}986{,}803\), summed signed scores \(5{,}141{,}935\). The minimum is \(S=425\), at \(m=335\) and \(h=(0,0,0,0,1,4,0,6,0)\), with mass 3169.

**Real cutoff control.** Append six names 9–14 of true predecessor masks \((335,863,1887,351,383,383)\) and choose their numeric exterior order. The old-mark predecessor masks on that tape are \((335,351,351,351,383,383)\); the chain \(9<10<11\) is exterior. The actual set \(\{7,9,12,13,14\}\) is an antichain, while the poset has the five-chain cover \((0,2,6,8,9,10,11),(1,4,12),(3,7),(5,13),(14)\). The maximum incomparable degree is 9. The exact same tape scores \(S=425\). This certifies the source-compatible cutoff and true width of the control, not that all hypothesized strict majority arrows coexist on that control.

> **Dependency note.** For first exterior above 4 and actual cutoffs h5,h6≤1, the [joint short-tail proof](./D9_W5_NATIVE_230_R2_SHORT_TRUE_TAIL_SHUFFLE_PAPER_2026-12-10.md) replaces both the older late-2 repayment below and its disjoint early-2 score subaccounts, paying the entire 3-early slice with the same supplier just once. Keep the old repayment outside that short-tail scope, and keep the truly disjoint 3-late statements.

## Complementary partial paper slice: 3 early, 2 late, crossed true deadlines

For \(e_1>4\), suppose 3 occurs before the first actual exterior name and 2 after it. Further assume the genuine deadlines \(h_6\le h_5,\ h_7\le h_8\). The exact early names are \(0,1,3,4\), with independent true chains \(0<3\) and \(1<4\), so among their six true orders \(4<3\) occurs three times. The score \(54\) is always absent. Fix the exterior tape, actual ordinal position of 2, and the four actual ordinal positions of the late marks \(5,6,7,8\). All four follow 2. In the six shuffles of the chains \(5<7,6<8\), \(f=[6<5]+[7<8]\) is one except in \(\texttt{5687}\) (zero) and \(\texttt{6578}\) (two). The zero case maps into the two case in these exact positions: 5 can move to the former position of 6 since \(h_6\le h_5\), and 8 can move to the former position of 7 since \(h_7\le h_8\); other moves go earlier. This is injective even inside a common exterior gap, as the ordinal rank slots, not an unordered list of gaps, are fixed. Legal precedence relative to fixed 2 and the early marks is unchanged. Therefore the actual average of \(f\) is at least 1 on every nonempty block, and \(S/N\ge3(1/2+1)-4=1/2\).

The deadline condition cannot simply be dropped. Append true masks \((27,367,1919,895,895,895)\) at names 9–14 and use their numeric exterior tape. The real cutoffs on the original marks are \((0,0,1,0,0,1,1,6,1)\). It has width five: \(\{7,10,12,13,14\}\) is an antichain, and \((0,2,5,7),(1,4,9,12),(3,6,8,10,11),(13),(14)\) are a five-chain cover. The maximum incomparability degree is 9, attained at 7. In the 3-early/2-late slice the six early shuffles multiply 21 actual suffixes: six with 7 in gap1 have \(f\)-sum 6, and each of five later gaps for 7 gives three suffixes of \(f\)-sum 2. Thus \(N=126\) and \(S=6(3\cdot16-(5/2)\cdot21)=-27\); the whole finite tape scores \(+310\) by direct named-word accumulation. The obstruction concerns an isolated true late slice with \(h_7>h_8\), not the claim on a full native reference. Neither the rest of \(e_1>4\) nor this crossed-deadline alternative is declared closed.


## The late-2 debt can be paid with one disjoint all-early donor

Continue with actual \(e_1>4\). The previous countercontrol shows why one cannot require a positive score of the 3-early/2-late slice by itself. Instead reserve the complete slice where the actual marks \(0,\ldots,7\) are all early (before this same first exterior); leave 8 in **all** its actual legal slots on the same fixed exterior tape. This supplier slice is disjoint from 3-early/2-late and will be charged only here. Do not also charge it in another unproved slice.

Write \(B=h_8\le5\) and \(h_7\le6\), the true degree caps from their marked incomparable neighborhoods. The complete supplier score is \(595+477B\). Here is a fixed exact marked-chain count for these constants. On the stem \((0,2,3,5,6)\) there are exactly the five actual allowed words \(02356,02365,02536,03256,03265\). Insert the independent actual chain \(1<4\) in the weakly ordered two gaps of this stem, retaining order if both use one gap. At each resulting seven-mark word use ranks \(1,\ldots,7\), let \(u=\max \operatorname{rank}\{0,1,2,3,5\}\), \(v=\operatorname{rank}(6)\), and \(c=[4<3]+[5<4]+[6<5]\). If both tails are early, their actual insertion slots are \(u,\ldots,7\) for 7, \(v,\ldots,7\) for 8. Their mass is \((8-u)(8-v)+8-\max(u,v)\) and the paid count on \(78\) is \(\sum_{r=u}^7(8-\max(r,v))\). For each specific late exterior slot of 8, its score part \(78\) is automatic and the mass is \(8-u\). Thus the five stem contributions are \((55,206,127,28,179)\) with both tails early and \((80,108,128,62,99)\) per late slot of 8. This gives exactly 595 and 477, retaining both legal same-slot orders.

On each actual fixed late word of the debtor slice, pooling the six early chain shuffles gives \(18f-15\). Its only negative late ordering is \(\texttt{25687}\), with \(f=0\). If 8 uses true gap \(x\), then \(1\le x\le B\), and the three preceding late marks have weakly ordered gaps in \(1,\ldots,x\), at most \(\binom{x+2}{3}\) choices. The later 7 has at most \(7-x\) gaps (including the same gap after 8) from its own true cap. Every tie has exactly the fixed literal order of this one negative configuration; no extra factorial is charged. Dropping all other positive source terms, the debt is at most
\[
15\sum_{x=1}^B(7-x)\binom{x+2}{3}\le 588B .
\]
For the last bound the sequence is increasing for \(x=1,\ldots,5\) (the adjacent ratio exceeds one by \(18-4x>0\) in its numerator comparison), and its exact sum at \(B=5\) is 196, so every prefix average is at most \(196/5\). Consequently the union of precisely these two true slices has
\[
 S_{\text{3 early/2 late}}+S_{\text{0 through 7 early}}
 \ \ge\ 595-111B\ \ge 40.
\]
It no longer requires either crossed-deadline inequality. For the physical countercontrol above, the supplier gives \(1072\), so the covered union has \(1045\), while the full tape has \(310\), not at least \(1045\). This is a common true tape payment, **not** completion of the complementary \(e_1>4\) contract: other actual early sets remain to be paid with a separate reserve or a revised joint accounting.


## A disjoint paper slice with 3 late

There is also a strict statement on a disjoint part of the remaining \(e_1>4\) branch. Fix an actual tape and take 3 late, so 4 early supplies \(43\) wordwise and \(S=-1+3([5<4]+[6<5]+[7<8])\).

- If 5 is early, the entire early marked set is \(0,1,2,4,5\), two chains \(0<2<5\) and \(1<4\). Fix the entire actual suffix and all their early occupied positions. Exactly \(2/5\) of the ten chain shuffles have \(5<4\): the last early mark is then the last of the two-name chain. The other paid contributions are nonnegative, so this actual slice averages at least \(1/5\).
- If 5 is late and \(h_6\le h_5\), repair a negative word as follows, leaving actual exterior points, 2, and the slots of 7 and 8 unchanged. The source has \(5<6\) and \(8<7\), while 3 precedes 6. If \(3<5\), interchange the actual positions of 5 and 6. If \(5<3\), use the original ordinal positions of the indicated three names and replace their order \(5,3,6\) by \(3,6,5\). In either case 5 goes to the old slot of 6, admissible by \(h_6\le h_5\). The other moved labels go earlier. Both 2 and the new 3 are before the new 6, whether the fixed 2 is early or late; in the rotation case 2 was already before the old 5. New 5 remains before 7 because old 6 was before 8 and 7, and 8 still follows 6. This is a true map on ordinal positions including same-gap order.
  
  For each target, the three occupied ordinal slots are still identifiable; at most two source words can be recovered, by the two stated original orders. Each source costs one, and the target gains score \(+2\), since \(6<5\) is now paid and \(8<7\) is kept. Thus these targets pay the slice with no other supplier. Strictness on any nonempty slice follows from an additional actual word with \(7<8\), outside the image: keep a feasible early set and place all late marks in the first subsequent actual exterior gap, in a native order with \(7<8\). Both 7 and 8 are late by 3 late; they are incomparable, so this ordering is admissible, and all these late marks have true cutoff at least 1.

This statement also works on subaccounts where the old 6 slot is no later than the actual cutoff of 5, but a partial use must reserve its entire target set. No claim covers the outstanding 3-late/5-late regime with \(h_6>h_5\), or other remaining early sets. Neither of these two slices spends the separate supplier \(0,\ldots,7\) all early from the late-2 proof.
