# Original 7d0c8b: sharp one-exterior reserve, including all absent-mark-3 tester cases

Use the original W519 bank Q=(0,0,1,1,7,7,23,23,39,119), signed raw −10+12[2<1]+3[4<3]+3[7<5]+6[6<7]+6[8<6]. True maximum incomparable degree is at most 9; the marked ideal is original. Keep W519's broader mathematical domain of all nonempty literal outside support, even if the source entry is narrower. If no true exterior label waits for mark 3, actual E contains at most one outside element: mark 3 has internal incomparable degree 8, and every outside non-successor is genuinely incomparable with it. Empty E has original N1040/raw+2392. For a nonempty E omitting a real tester of 3, the original fixed-E raw is at least +2779, sharp. In fact every exactly one-exterior true support, even if it genuinely tests 3, has raw >=2392. This sharp uniform one-exterior bound is a refinement of the W519 +90 estimate, not a new original key or a whole bank pure proof.

Fix the exact marked cut I before the single actual outside label. Its true predecessor mask S must lie in I. Each original word is counted by the product of the actual prefix and suffix counts: all original score hits across the cut are included. Here are the five negative original columns and the four registers used:
| actual cut I | old prefix count | old suffix count | signed raw |
|---:|---:|---:|---:|
|2|1|320|−542|
|3|2|320|−1084|
|11|3|40|−453|
|159|14|5|−16|
|191|51|3|−207|
|7|3|280|+2187|
|511|460|1|+1028|
|1015|120|1|+387|
|1023|1040|1|+2392|

These are fixed marked moments, independent of S. Reproduce them by appending each available marked label j to each ideal I, propagating both its word count and raw moment, adding a comparison weight exactly at the right endpoint when its left endpoint has been seen. Backward propagation gives suffix counts and moments with the same step weights. The combined raw at cut I is v(I)b(I)+n(I)u(I)−10n(I)b(I), with forward/back positive moments v,u. There are exactly 46 marked ideals; only the five listed columns are negative. This is a fixed exact old-word coefficient identity, not signing variable exterior configurations.

If any of cuts 2,3 is admitted, S is contained in 7, so cut7 is admitted and its +2187 pays up to 1626. If any of cuts 11,159,191 is admitted, S is contained in 511, so cut511 is admitted and its +1028 pays up to 676. The donors are disjoint, carry the same real exterior, and do not use any column twice. Cut1023 is always legal. If real S omits 3 then cut1015 (all other marks) is always legal, separate from the two payers. This proves both stated lower bounds without evaluating any variable S signs. For real S=1015, only cuts1015 and1023 are allowed, so original N1160 and exact raw +2779. The added outsider is incomparable only to 3 and makes true degree of 3 equal to 9; all other old degrees are unchanged. Source-width or native majority may be separately required; no such assumption entered this proof. Original references: W519 commit b8a005f1f826466297e544df604f8707da4abe4c, original-source crosswalk 9a9f1d24c91dd1a7d2575121dce2991a90f17e86.

Independent exact original-word audit reproduced every negative and donor cut and sharp degree-nine realization.
