# D9 original 7d0c8b: literal first support 63, uniform true-slot reserve

Keep the original mode-zero record 769 row 2 and marked ideal
`Q=(0,0,1,1,7,7,23,23,39,119)`, with native score
`−10 + 12[2<1] + 3[4<3] + 3[7<5] + 6[6<7] + 6[8<6]`.
Assume maximum incomparability degree at most nine and fix any genuine relative order (E) of the exterior. Its literal first support is exactly ({0,1,2,3,4,5}) (mask 63). Under these hypotheses the original signed sum is strictly positive, with no cutoff-profile sign lookup. This addresses one low literal, not cumulative F-second, not the whole original key and not a new source-ledger entry.

## Genuine stationary tape and fixed coefficients

Write (x,y,z,t) for marks (6,7,8,9). Their only internal relation is (x<t). The first exterior element is after marks 0 through 5. At its cut (I), the fixed prefix counts and resolved signed moments are:

| (I) | Count | Raw so far | Still pending |
| --- | ---: | ---: | --- |
| 63 | 28 | −133 | (6[x<y]+6[z<x]) |
| 127 | 51 | 84 | none |
| 191 | 51 | −171 | (6[z<x]) |
| 255 | 160 | 2 | none |
| 319 | 51 | 66 | (6[x<y]) |
| 383 | 120 | 564 | none |
| 447 | 120 | 264 | none |
| 511 | 460 | 1028 | none |
| 639, 767, 895, 1023 | 60, 253, 207, 1040 | 111, 167, 810, 2392 | none |

Each moment follows by the ordinary ideal recurrence: start at ((n,v)=(1,-10)); when adding a legal marked label, propagate (n) and (v+wn), where (w) is the sum of comparison weights resolved true on that insertion. For a comparison with one endpoint already in (I), count it as fixed according to the earlier endpoint. These are coefficients for one fixed marked core, not tests on the variable exterior. If (t) is early, (x) is forced early and every resulting prefix packet already has positive signed weight.

For late (t), hold its **actual** position on the reduced exterior tape. Let (A,B,C) count the ordered initial lists of genuine late slots for (x,y,z), respectively. There are no exterior predecessors of these marks because (Q) is an ideal; all their other marked lower tests are met before the first exterior; and the only remaining marked upper test is (x<t). Thus each slot list is an initial interval on the same tape. All lengths are at least one (directly after the first exterior and before any late (t)). The degree bounds give (Ale5) because (x) stops before (t), and (B,Cle5) since each can miss at most four exterior labels and insertion of (t) can split at most one gap. That first exterior has already consumed one miss. The same tape and all actual cutoff constraints are kept by each donor.

## One inequality on the full stationary packet

For an actual \(x\) slot \(k\in[1,A]\), put
\[
 u=\min(B,k),\quad v=(B-k+1)_+,\qquad
 s=\min(C,k),\quad t'=(C-k+1)_+.
\]
The overlapping slot is counted twice only as two distinct actual orders relative to \(x\). Put \(\alpha=\min(B,C,k)\) and \(\beta=(\min(B,C)-k+1)_+\). Equal slots for \(y,z\) add exactly the extra within-slot orders:
\[
\begin{aligned}
I_{63}(k)&=35(us+\alpha)-133ut'+203vs+35(vt'+\beta),\\
I_{191}(k)&=135s-171t',\\
I_{319}(k)&=66u+372v .
\end{aligned}
\]
The other, disjoint packet sums are (84(BC+min(B,C))) for (127), (2C) for (255), (564B) for (383), (264A) for (447), and (1028) for (511). All count original labeled words, including the separate possible orders in one real slot.

First combine (191,447,511). At (kle C), (135s-171t'+264ge306k-762), since (Cle5). Only (k=1,2) can incur loss, of at most (456,150). At (k>C) it is positive. The combined reserve is therefore at least (1028-456-150=422).

Next combine (63,319,383). After discarding the harmless tie bonus, the (k)-th term from the first two is (u(35s-133t'+66)+v(203s+35t'+372)). The first coefficient has negative part at most (564,396,228,60,0) for (k=1,ldots,5), directly from (168k-732) for (kle C) (it is positive otherwise). With (u=1) at (k=1) and (ule B) later, the total possible debt is at most (564+684B). For (k=1), (v=B) and its coefficient is at least (575). The genuine (383) reserve adds (564B). These disjoint stocks give every late-\(t\) packet the strict lower bound
\[
 422+575B+564B-(564+684B)=-142+455B\ge313.
\]
The (127,255) packets and positive within-slot terms were not needed. This proves the theorem for every literal exterior order. It does not use a table of signs for (A,B,C) nor positives from a different exterior order. A sharper independent check uses monotonicity in (B) and concavity in (C) at (B=1); neither sharpness nor that check is needed for the proof.

## Original degree-nine control and a false finer partition

Full closed masks for the appended true exterior chain are
((63,1215,3263,7359,15871,32767)), with literal marked supports ((63,191,191,191,511,1023)). The actual parent has maximum incomparability degree nine. Original counts are (N=21764) and signed sum (+15622). For one actual late (t) position, the reduced counts are ((A,B,C)=(4,1,5)); the four genuine fixed-(x)-slot sums are (-200,-511,-37,+437), yet the whole stationary packet is (+1795). Thus holding (x) fixed too fails a pointwise rule, while holding only the external order and (t) keeps the correct reserves. These are method diagnostics, not conjecture counterexamples.

Original geometric binding and finite fallback: [crosswalk](https://github.com/YinzhuCheng/one-third-two-thirds/blob/9a9f1d24c91dd1a7d2575121dce2991a90f17e86/research/d9/D9_TWO_DIRECT_7D0C8B_ORIGINAL_WEIGHT_CROSSWALK_W519.md), [W519](https://github.com/YinzhuCheng/one-third-two-thirds/blob/b8a005f1f826466297e544df604f8707da4abe4c/research/d9/D9_TWO_DIRECT_7D_COMPLETE_PHYSICAL_EXTERIOR_W519.md).
