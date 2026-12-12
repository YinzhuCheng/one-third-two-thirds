# One revised row for the U₄ truncation with four mixed windows

Scope: C=C03=[L4,U4], X=X20=[L2,U1], four named true mixed windows with depths ≤4 including at least one real full-depth window; all legal true cuts, original one fixed labelled path weighted (5,6,6,6,5), and physical dual (apply reflection and reverse the entire named path together). No original source keys, configurations, path instances or full-cut scores are checked. Uniform bound H/Z≤8.833 by the same-n pair of edge bounds below, hence 28Z−3H≥1.501Z.

## Real roles and clipping

Use role lists in C04/X20 proof /agent_notes/d9-1415-c04-x20-fourmixed-common.md, order C,X followed by:
- n=0: A13/12, actual12, actual21, D21/31.
- n=1: actual11, A13/12, B12/22/21, D21/31.
- n=2: actual11, actual11, A13/22/31, B13/12/22/21/31, choose actual full-depth A once.
- n=3: actual11, actual11, actual11, A13/22/31.

Here n is count of actual 11. For n=0, adding capacity inequalities n1+f1+f2≤2, n2+f2+f3≤2 gives 4+f2≤4, so full22 absent and two labels each from {13,12} and {21,31}; full uniqueness ensures a true 12 and 21. For n=1 those same inequalities force some label from {13,12} and some from {21,31}; order non11 labels by 13<12<22<21<31 (break identical types once by real name), and full uniqueness forces the middle from {12,22,21}. These are fixed names carrying their original path positions. Cases 2,3 follow by selecting an actual full-depth label before conditioning.

Nonempty true words impose L2<U1, L4<U4; we may strengthen q1≥2 and q4=4 without altering contributions. The lower bound for J cut is L3<U2 if real11 present, or L3<U3 in the no11 branch by real12. Reduced order after eliminating L4 and C is forced I=0 and charts indexed by J=#U before L3. q1≥3 admits J=0 and compulsory tag k=0; q1=2 and q2≥3 admits J=0,1 and compulsory k≤1; q1=q2=2 can occur only with n=0 and admits J=0,1,2 with compulsory k≤2. This latter class is genuine and is not omitted.

Under same effective cut, origin L3, T true earliest L4 upper bound U_b−L3, R=U4−L3, 0<T≤R. Integrating the actual two positions L4,C once yields min(v,T)dv on [0,R], mass F=(R²−(R−T)²)/2. No non-C window reaches beyond U4, so for atom [l,r] relative to L3, exact doubled C-before mass is G(r)−G(l), G(u)=(u_+³−(u−T)_+³)/3. No missing tail-square, because both atom endpoints ≤R. Hence M_Ci=Q_i−Z with the four true other factors retained. For non-C pair, signed rectangular area is (r_j−l_i)_+²−(l_j−l_i)_+²−(r_j−r_i)_+²+(l_j−r_i)_+²−ell_i ell_j; multiply by F, all remaining actual lengths. Exact weights under real reduced simplex are homogeneous degree7, so independent unit-exponential exterior gaps integrate at the original 14! normalization.

Relative to C04 of same effective cut, ΔZ=E[T(1−U4)∏_{i≠C}ell_i]. Signed removed C→j pair mass is −ΔZ; j→C is +ΔZ, but their endpoint weights must be the actual path-edge weights, so they do not automatically cancel. Removed non-C edge moment is its own signed rectangular area times T(1−U4) and the other real cofactors; it is not invariant. This proof recomputes the clipped true masses and signed cofactors, not just C edges. Genuine separated countercontrol (03,20,11,11,11,31), q4444: Z=18300 and M_C,31=−10992, hence residual e_C,31=.86−10992/18300=.259344…>.210 C04 cap. The same effective C04 has Z=21000, M_C,31=−13692; removed tail mass 2700 gives the exact signed C-edge shift. The countercontrol is a true D9 width6 case (all low outer points compare with C, high outer points compare with X, and each non-C mixed label is within depth4), not a path-loss example.

## One common d and row/column policy with true two-end budget

Use original C04/X20 type d=(0,.80,.60,.34,.45,.58,.74,.86) in order (C03,X20,11,13,12,22,21,31). Row a=(.260,.370,.070,.090,.110,.110) in named-role order, shared column c_C=.100 only. This changes only outgoing C from .210 to .260; all other prices from C04 unchanged. Each retained name occupies one actual row and one actual column, including identical-type names. A single actual predecessor can use c_C, not both tentative ones.

Apply adjacent whole-window density mixtures (1−p)1_real_old+p1_real_new, plus linear interpolation of the corresponding fixed potentials. This is true only at original whole-window endpoints and a legitimate auxiliary mixture between them, not swept geometry. Gap tag k after L3 is ordinal of following U minus1 (k≤3 after clipping). Tag each ordered square or cube summand by min constituent tag; it survives iff k<b, with common b over charts of same cut. Sum each common k over ALL eligible charts in its entrance first, then subtract optional negative parts per coherent k. Coefficients of signed comparison slack and endpoint slack are degree ≤2 in each independent label density parameter. For a product of linear forms use n_(e+unit_i)+=coefficient_i n_e and E moment dot Σn_e∏e_i!. Tensor Bernstein transform at 0,1/2,1: rows (1,0,0),(-1/2,2,-1/2),(0,0,1). For each resulting exact coefficient take compulsory sum plus the negative parts of optional cohort totals. Works for every legal cutoff by the common b mask, without sign scan of cuts.

Use F_ij=5m_ij+6d_j−6(a_i+c_i+c_j) and G_ij=5m_ij−6d_i−6(a_i+a_j+c_j), m=M/Z. For actual path with first two s,v and penult/last w,t, exclude rows s,w,t and columns s,v,t when charging three actual internal edges at 6, then add the original actual first and last at 5. Gives H/Z≤6B+F_sv+G_wt, 6B=6Σ(a+c)=6.660. Unified same-clipped-law row min lower floors for 1000[(a_i+c_j+d_i−d_j)Z−M_ij], then caps (1000F,1000G) and exact endpoint floors under same Gamma/Bernstein proof (1000×unnormalized slack), then score bound:
0: (1268000,3519200,232950,1779200,1443000,1515600); (4373,−2200); (736875,25706040); 8.833.
1: (638000,603150,770875,117300,1311350,1968500); (4455,−2300); (2298570,23658800); 8.815.
2: (259200,1006900,834480,1294140,127440,127440); (4501,−2400); (24588,19754400); 8.761.
3: (12000,1595040,663000,1029000,1395000,1599000); (4188,−2450); (783936,17095800); 8.398.

These are fixed local cofactor coefficient inequalities, not sorted configured sign tables. If fully common F/G caps are desired without knowing actual n, F≤4.501,G≤−2.200 gives H/Z≤8.961. Await separate independent proof audit and source anti-join.


## Original scope and independent verification

The independent recheck reproduced all 24 comparison-inequality coefficients, all eight endpoint coefficients, and the old-price countercontrol under genuine window weights. The pinned source joins 362 new keys (54,140,126,42 by actual 11 count). Sorted decimal LF SHA-256 `4ba76badd69fd9b27e554c1912d409a7b0fe3ed105992b20cfde8fc1555ec752`. It includes only actual pure windows 03 and 20 (or the physical dual), four actual mixed windows, and at least one actual depth-four mixed window; no other shape or newly cut path is included.