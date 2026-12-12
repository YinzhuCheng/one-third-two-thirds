# A fixed-path comparison bound for two equal left windows

**Proposition.** For every actual outside cutoff and every fixed named path with weights (5,6,6,6,5), the following six-window families satisfy 28Z−3H≥0.28Z under the uniform linear-extension law. The two equal left windows are kept as distinct elements in the count and on the path.

Scope: C04, X=Y=p0 with p∈{1,2,3} as TWO actual named labels, plus three real mixed labels containing at least one depth-four label for tracked source. Mixed room supports exactly as C04 X20 transfer:
room0 K22,L11/21/31,R11/12/13; room1 K11/21,L21/31,R11/12/13; room2 L21/31,A12,B12/13; room3 K11,A11/12,B13.
Delete 31 when p=3: n3≥2 contributed by the two X30,Y30, so f3=0 by n3+f3+f4≤2. For twins10 or20 the twins are below n/f depth and do not give this exclusion. The proof may relax other genuine window capacity constraints but its source coverage must independently remain canonical real D9; no source keys awarded here. Physical dual included. One original same fixed path, weights (5,6,6,6,5), all legal original cuts.

## Geometric theorem reused, and why twins are not deleted
Use the exact C04/L4 integration of [the one-coordinate calculation](./D9_W6_C04_X20_ALL_EXTERIOR_ORDERS_PAPER_2026-12-12.md) and [the two-coordinate calculation](./D9_W6_C04_X30_ALL_EXTERIOR_ORDERS_PAPER_2026-12-12.md). Both twins have the real left endpoint L_(4−p), right U1, two named factors in true measure. Swap their full actual positions to see M_XY=0 and M_Xi=M_Yi for any i≠X,Y; sign zero in same gap is the mean over both actual orders, factorial untouched. The other comparison cofactors therefore contain both real factors, and C density unchanged. Use equal d,a,c on twins but two rows and two potential endpoint seats. A path has one outgoing per label (except actual last t), one incoming per label (except actual first s); “same distribution” does not merge these actual seats. R/B has a unique real incoming seat, so its common .10 bonus is charged once even if either twin could use it.

L4 not an endpoint of any other actual interval, integrate against true cutoff T=U_b−L3 or final sentinel, density min(v,T) on 0≤v≤R=1−L3, C quadratic mass, signed interval pair rectangle and C endpoint cube formulas exactly as prior two-L atlas. x_{I,J,k} denote true chart/tag with I=#U before L2, J=#U before L3, k=least gap tag (following U index−1) in ordered pairs/cubes, after origin L3. Claims and proof of mandatory cohorts:
- Twins 10 force L3<U1, hence q1≥3, I=J=0, compulsory k=0, optional k=1…4.
- Twins 20 force L2<U1, hence q1≥2. In q1≥3 as above, else I=0; compulsory (J,k)=00,01,11; other triangular pairs J≤k optional as in one-L atlas.
- Twins 30 force L1<U1, possible q1=1; when q1≥2 same entrances as above, otherwise I≤J≤k, compulsory 000,001,011,111; other triples optional as two-L atlas.
The two-L gate is I<first q_i≥2, J<first q_i≥3, k<first q_i=4 with sentinel 5 when empty. Retain true tags only; mandatory plus negative optional terms lower-bounds each sign for all admitted cutoffs. No whole true cutoff sweep.

## Common row/column pricing, all constants in hundredths
Let d=(0,x,x,h+pα,k+qβ,l+sγ)/100, given eight tuple (x,x,h,p,k,q,l,s). Incoming c only sixth actual R/B column .10, every other col zero. Outgoing caps a_i as printed. For room0 α=0, β=a_L−1, γ=b_R−1; room1 α=a_K−1, β=a_L−2, γ=b_R−1; room2 α=a_L−2, β=0, γ=b_B−2; room3 α=0, β=b_A−1, γ=0. When 31 excluded set appropriate variables constant or shrink adjacent domain rather than creating a nonexistent shell. True adjacent physical shells interpolated by 1_base+p 1_added; true rectangle moments of each segment pair and true C-area cubic, exact all 14! moments by Gamma factorial recurrence. Table is fixed comparison polynomial certificate, not per invoked configured-model score. For each 100[(a_i+c_j+d_i−d_j)Z−M_ij], use tensor degree-2 Bernstein on actual adjacent interpolation domain(s), mandatory + optional negatives in each coefficient. Each line gives twin depth, room, d tuple, a tuple, min signed coefficient per outgoing row across permitted entrances and algebra domains (twins entries exactly equal).
10, 0: (80,80,62,0,61,9,68,-11); (12,7,7,2,9,1); (3986.0,15120.0,15120.0,6480.0,2800.0,18096.0).
10, 1: (83,83,61,10,75,9,69,-9); (19,4,4,8,7,1); (9100.0,6480.0,6480.0,2160.0,14888.0,54000.0).
10, 2: (89,89,79,11,51,0,60,-8); (23,1,1,6,8,1); (13536.0,15144.0,15144.0,16398.0,23780.0,76032.0).
10, 3: (90,90,66,0,64,-11,53,0); (17,2,2,5,5,1); (9060.0,15360.0,15360.0,15888.0,4020.0,45120.0).
20, 0: (100,100,70,0,61,16,66,-11); (23,10,10,2,12,6); (1340.0,15570.0,15570.0,4862.0,18850.0,27160.0).
20, 1: (106,106,64,23,87,9,70,-10); (29,7,7,9,5,2); (15124.0,10864.0,10864.0,43876.0,32260.0,1856.0).
20, 2: (99,99,76,14,42,0,52,-10); (20,3,3,5,19,7); (6000.0,6000.0,6000.0,25514.0,22240.0,6300.0).
20, 3: (104,104,58,0,58,-10,52,0); (25,1,1,14,12,1); (3792.0,18752.0,18752.0,6552.0,1840.0,16448.0).
30, 0: (113,113,70,0,63,17,67,-11); (30,12,12,3,12,6); (500.0,40510.0,40510.0,12480.0,47885.5,34488.0).
30, 1: (111,111,59,14,76,9,67,-12); (29,9,9,14,11,7); (14208.0,29424.0,29424.0,25032.0,60216.0,29796.0).
30, 2: (115,115,75,8,48,0,58,-8); (31,4,4,14,14,2); (2320.0,7656.0,7656.0,22718.0,37484.0,21924.0).
30, 3: (112,112,54,0,55,-11,52,0); (30,1,1,20,17,1); (22488.0,10332.0,10332.0,7792.0,32192.0,30556.0).

All coefficients positive, hence e_ij=M_ij/Z−d_i+d_j≤a_i+c_j. Given actual s,t second/penult v,w, weighted d contribution exactly 5(d_s−d_t)+d_v−d_w. Residual sum at most 6(sum a+sum c−a_t−c_s)−a_s−c_t; simple potential extremal envelope for t=C (range among non-C) and t≠C (all range) as clipped C02 paper:
t=C, H/Z≤rng_nonC+6(B−a_C)−c_C+max_(s≠C)(5d_s−a_s−6c_s).
t≠C, H/Z≤rng_all+6B+max_s(5d_s−a_s−6c_s)+max_(t≠C)(−5d_t−6a_t−c_t).
Here B=sum a+sum c. For 10/20 this is enough; values (t=C,t≠C) by room:
10: (6.43,5.15),(6.50,5.44),(6.45,5.58),(6.35,5.09).
20: (8.46,7.62),(8.19,7.71),(8.31,7.31),(8.09,7.31).
For 30 and t≠C same formula gives 9.05,9.24,8.88,8.75. For t=C keep TWO true boundary edges (same generic folded price in X20/X30, no exceptional path case needed). Let B'=sum_(i≠C) a_i+sum_j c_j. H/Z≤6B'+F_sv+G_w where F_sv=5m_sv+6d_v−6(a_s+c_s+c_v), G_w=5m_wC−6d_w−6(a_w+c_C). Both edges charged from same true signed matrix, no removal of twin. Bounds/floors over all cohorts by room:
0: B'=55/100, F≤631/100, G≤-63/100, coefficient floors (44714,6362), H/Z≤898/100.
1: B'=60/100, F≤620/100, G≤-57/100, coefficient floors (57040,29728), H/Z≤923/100.
2: B'=48/100, F≤667/100, G≤-61/100, coefficient floors (33120,55820), H/Z≤894/100.
3: B'=50/100, F≤667/100, G≤-65/100, coefficient floors (25916,44148), H/Z≤902/100.

Exact final bounds: H/Z≤6.50 for twins10, ≤8.46 for twins20, ≤9.24 for twins30. Uniform reserve at least .28 Z, fixed original paths, no configured model or cutoff scans. Coefficient recurrence is precisely earlier gamma monomial factorial and tensor 0/1/2 Bernstein formula; the 72 row bounds and eight endpoint bounds have been independently reproduced. Source coverage is recorded separately.


## Relation to unequal left windows

The same calculation and type of comparison estimate cover the six unequal pairs of depths from {1,2,3,4} in these four mixed roles; a pair of depth-four left windows is excluded by maximal-depth uniqueness. Taken together the results give H/Z≤9.32 for these four rooms and all allowed left-depth pairs, with the stated entrance hypotheses. This bound concerns the fixed original path and does not assert a result for mixed rooms not covered by the hypotheses.
