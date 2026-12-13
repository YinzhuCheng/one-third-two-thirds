# A fixed unit comparison for two exhausted-pivot extensions

Use physical labels a,b,u,v,W,R,S,z at raw 0–7. Strict raw masks are (0,0,1,1,3,7,7,d), d=9 in phase 1, d=11 in phase 2. Earlier true exhausted pivots are v only in phase 1 and v,b in phase 2. Current pivot b (phase 1) or W (phase 2) is NOT assumed exhausted: these are all actual mode 0. Raw marks R,S have same marked ancestor set but may have different actual exterior caps. Choose R below to mean the scored twin; exchanging the physical names across exact aliases transports every actual exterior incidence and need not be an automorphism of the same fixed P. Unit score is 3[v<u]+3[R<z]−2, preserved literally.

## Original conditional law and fixed arithmetic

Fix a genuine exterior linear extension E. The marked labels are a true ideal. Each marker has the true initial interval of gaps ending at its first E-successor, or the end. All real tie orders count with exact multiplicity. Write h for last gap; h_v=h_a=0, h_W≤4, h_R,h_S≤5 by actual D9. In phase 1 h_b≤min(h_W,h_R,h_S) and b may be positive; also h_z≤4. In phase 2 h_b=0 and h_z≤5. If u is positive, every word scores ≥1, so retain only u in gap0. When b is zero too, the core a,b,u,v is zero and remaining W,R,S,z incomparable with all true predecessors already zero.

Fix A⊆{W,S} of neutral positive names and their exact positive placement (including real tie order); also fix literal z positive placement when present. For R zero take the full zero-topology count; for each possible insertion of positive R use the smaller zero set. Put D=number of actual zero orders, N=number with v<u, M=number with R<z when both zero. Append an available marked label to an ideal I of this fixed induced zero set, adding its old (D,N,M) plus D to N exactly if the new label is u and v already in I, and D to M exactly if the new label is z and R already in I. Initial (1,0,0). Four resulting scores are 3N+3M−2D (both zero), 3N−2D (R positive,z zero), 3N+D (R zero,z positive), and 3N−2D with a correction +3D exactly when positive R precedes positive z. This is explicit exact coefficient evaluation once on a fixed eight-mark core, not a check over caps, exterior shapes, or signs of actual occupancy tuples.

Columns below: (base z0, per R+ z0, base z+, per R+ z+, correction before z). Independently recomputed every entry by the recurrence above.

| A | d=9 phase 1 | d=11 phase 2 |
|---|---|---|
| ∅ | (345,−45,226,−35,111) | (337,−48,226,−35,111) |
| W | (65,−10,52,−10,33) | (63,−11,52,−10,33) |
| S | (99,0,76,−9,54) | (96,−2,76,−9,54) |
| W,S | (23,0,23,−4,24) | (22,−1,23,−4,24) |

For both phases, if z is positive and h_R>0, R can use the first slot of gap1 before every held positive mark, hence at least one correction. The true count of R positive placements is at most 5+|A|+1 (a held name contributes at most one extra tied slot); the four lower bounds are 127,15,67,15. If h_R=0, use positive bases only. If z is zero, at most 5+|A| placements. Phase 1 then gives strictly nonnegative per held word; phase 2 gives 97,−3,84,15. In phase 2 the only debt is A={W}, at most four actual W-only positive placements on the same E, each ≥−3, paid by the unique A=∅ reserve ≥97. This does not erase W from the zero block. All other cases have no assigned debt.

## Phase 1 genuine b-positive part

If b is positive, W,R,S are positive since they follow b. If z is zero, gap0 consists of a,u,v,z with a first and v<z, so exactly two of its three real orders have v<u; R<z is false. Thus the signed sum is zero per held actual positive word.

If z is positive, hold the true positive placements of W,S,z as a complete literal word together with E. Gap0 is a,u,v with exactly two legal orders; summing those gives the fixed score 6[R<z]−1 for each eligible positive b,R pair. If h_b>0 then b,R can be placed consecutively at the very start of gap1, before z (true W and S are still after b). There are at most h_b+1≤5 legal initial b slots before W,S: only z can split one of its eligible gaps. There are at most h_R+3≤8 initial R slots on the held word, and the eligibility interval of b lies in that of R since h_b≤h_R. For the ith b slot, at most 8−i+1 locations of R follow, including the genuine order b,R in that slot. Thus ≤8+7+6+5+4=30 pairs, with one win counted, score ≥6−30=−24. Join same held-word b-zero reserve ≥15, giving debt at most 9.

Now drop only the chosen positive placement of W while holding actual E and the literal S,z positions. There are at most h_W+2≤6 actual choices of positive W, so all debt is at most 54. The disjoint W-zero and b-zero population with the same S,z positions is precisely A={S}, z positive in the earlier table, reserve ≥67. It is not charged by any other population. Deleted W placement restores its unique held S,z group, so no double counting. Cases cover every actual E. Both proofs obtain nonnegative signed sum, sufficient to exclude strict majority in all original bank directions and required by the original theorem. No author claims false strictness.

## Exact native binding and receipts

Phase 1 cid2/r7,r8, original T literals 01237546,01237645; bank [3<2]+[5<7] or [3<2]+[6<7] respectively. References 97d44/44548891. Phase 2 cid2/r2,r5,r7,r8; original T 01235476,01236475,01237546,01237645; original literal bank [3<2]+[6<7], [3<2]+[5<7], [3<2]+[5<7], [3<2]+[6<7] respectively. No selected alias belongs to old paper/finite sets at W4 50930 and W5 128297; same six singleton original source identities in both widths. Delta key SHA 6909645ad542892cbf48ca16673aae7fdf49f712fe428e1094f1953a58a7cc5e, full native alias SHA dbf67daadaae149018aecc3c26de119be5091559d9504f403db0379f588f04b0.
