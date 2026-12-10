# Width four #498 r1: true root cutoffs h4=h5=2, remaining h6=2,3,4

Same true original core, mode 0 and score 3(3[21]+[43]+2[54]+3[65]+2[76]+2[87])-13. Fix one actual exterior tape; h3=0, h4=h5=2, h=h6 in {2,3,4}, q=h7 and p=h8 in {2,3,4,5}. True h0=0 because 0<3; true h1,h2≤2 because both precede both roots. The [h6=1 paper room](./D9_W4_NATIVE_498_R1_BOTH_ROOT_CUTOFFS_TWO_H6_ONE_PAPER_2026-12-10.md) remains unchanged. The complement proved here has a common finite arithmetic guard on the true-slot formulas, not a scan of native keys.

## Both actual roots late

Retain the six roof shuffles 4758,4578,4587,5478,5487,5847 and actual weakly ordered roof gaps g. For fixed top k=g7,l=g8, a=g4≤min(2,k), b=g5≤min(2,l). Set N=1+h+#roof(g≤h), Li=min(N,1+g_i+#roofs before i), Q=6([5<4]+[8<7])-7, P=Q+3, K=QN+9L5-6L7. Both roots late => 43 never pays. Real base prefixes with latest base at gap s=1..min(a,b) have I_i=[s≤hi] and coefficients B_s=I_1(2+min(h2,s-1))+I_1 I_2, A_s=B_s+I_2(3+min(h1,s-1))+I_1 I_2. Reason: base0 is early; enumerate real cases only 1 at last gap, only 2 there, or both there with two literal orders, maintaining 3 early; if both there 21 pays in precisely one order. Number and hits for prefixes with base all early are 8,3 before 6 and 3 extra same-early 6 placements with one extra 21 pair. Hence total literal roof order contribution is 8K+27N+3P+9+sum_s{A_s(K-sP)+9B_s(N-s)}. s roof-free exterior markers remove exactly s initial 6 holes; before 5 and before7 likewise. Holding both fixed roof gaps keeps all weights. An independent actual named-bottom-word reconstruction retained the three literal 012 orders, all admissible gap placements of 1 and 2, and 3 after 0 and before the first exterior. It reproduced all three matrices without using the A_s/B_s formula.

## Common finite matrix, independent of the full exterior tape

For each top pair k,l sum the four actual a,b allowed by k,l (and six shuffle restrictions), then lower-bound among the nine coefficients (h1,h2∈{0,1,2}). Matrix bound by h. For each q retain its first q rows and any first p∈[2,5] columns (one fixed p, not arbitrary subset). Current nine-base guarantee B_h(q) table below; adjoin the [root5-early proof](./D9_W4_NATIVE_498_R1_TRUE_ROOT5_EARLY_PAPER_2026-12-10.md)'s 78 and the [alternate true-root4 account](./D9_W4_NATIVE_498_R1_TRUE_ROOT4_EARLY_PAPER_2026-12-10.md)'s T(h,q)-D(h,q) (only discarded only7-late true bank, never both late). Entries below are q → (both-late floor, T, D, 78+floor+T−D).

```text
h=2: 2 → -1599,3348,1612,215; 3 → 306,4500,1777,3107; 4 → 4254,5652,1394,8590; 5 → 10245,6804,463,16664
h=3: 2 → -2703,4086,2147,-686; 3 → -2262,5670,3186,300; 4 → 142,6885,3073,4032; 5 → 5077,8100,1970,11285
h=4: 2 → -3807,4824,2822,-1727; 3 → -2949,6777,4034,-128; 4 → -1197,8424,4611,2694; 5 → 2577,9702,3609,8748
```

Matrix entries by true k,l from 1 through 5:

```text
h=2
594 -440 -306 -306 -306
1150 1129 -1038 -1038 -1038
915 1914 582 -753 -753
915 1914 1290 582 -753
915 1914 1290 1290 582
h=3
690 -574 -574 -440 -440
1370 1367 -1532 -1285 -1285
1175 2314 -174 -1437 -1437
913 1832 1083 -102 -1322
913 1832 1083 1209 -102
h=4
786 -708 -708 -708 -574
1590 1605 -1779 -1779 -1532
1398 2706 6 -1689 -1563
1173 2220 1263 -858 -2046
911 1735 957 957 -786

```

## Three residual guards, paid by the real two-early-roof family

Only (h,q)=(3,2),(4,2),(4,3) need more. True t2 bank with 5,8 early and 4,7 late, g4=a∈1..min(2,k), g7=k, from the [h8=0 proof](./D9_W4_NATIVE_498_R1_H8_ZERO_PAPER_2026-12-10.md)'s two-early-roof identity was discarded by old root5-early lower bound. Each actual skeleton supplies ≥13N+45+3(6(N+1)+27)=31N+144: M=3 genuine post-base 3 holes, N′=N+1 since all are usable by 6; the stated floor pays each own word. For q≤3≤h, the actual N=3+h+[a≤h]+[k≤h]=5+h. There are three such a,k when q=2 and five when q=3, giving revised margins at least 490 at (3,2) and 1987 at (4,3). For (4,2) the three banks supply 1269. Improve old root5-early subtotal independently: in old both-roots-early room all-early 3612, only-8-late debt≤345, both-late paired debt 0 since q=2, unpaired 78 debt≤(5−q)(2(124−5h)+84·2·3)=2136. Omit the only7 late positive bank still used by alternate root4; leaves ≥1131. In root5 early, real root4/7/8 late, old 478 sources with k≤q<l have debt at most (66k−25h−4)_+ per true a,l. At h4,q2 this is only 28 for k2, at most 2·3 occurrences =168. Paired 478/487 and residual 87 positive. Thus early5 apart from t2 has ≥963, not merely 78. At (4,2) combined revised margin ≥−1727+(963−78)+1269=427. Latest-base helpers and additional true donors do not overlap. The minimum certified margin is 215 when h6≥2. With the separate h6=1 result, the local room h4=h5=2 is closed; h4≠h5 and larger root cutoffs are not covered. No whole-width percentage is claimed.

**Grade.** The real insertion and disjoint-supplier arguments are paper. The three fixed 5×5 lower matrices, deduplicated over nine true base coefficients at each position, are a shared finite arithmetic kernel for h6≥2. They are proved from the displayed literal slot formula and checked independently; the h6=1 paper claim does not depend on this extension.
