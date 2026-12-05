# Native 559 first31 / low second / third tests 5 but not 6: one binomial envelope, no parameter-profile signs

This replaces only the 50 scalar end checks in the [original-weight 31 / low second / genuine 5-not-6 proof](https://github.com/YinzhuCheng/one-third-two-thirds/blob/729c8436e9902c739b0522f54f64d01c8eb74670/research/d9/D9_TWO_DIRECT_AUTHOR559_31_ROOT_SPACER_THIRD5_NOT6_FINITE_TAIL.md). All source guards, actual exterior E, fixed terminal orientation, genuine separator cuts, and original signed counts are unchanged. First31, second actual11/15/31 and third actual47/63/175/191. The earlier proof for F8≤F7 already has no end profile signs. For F7<F8 use its exact original U_D on terminal-pooling ranks D=5,6,7. The six modes (A,B,C,D,E,F below) are the original one-wave 7 alone, one-wave 6/7 joint, distinct 6 then 7, distinct 7 then 6, third actually tests7/no distinct6, and third actually tests7/distinct6. The original alphabet keeps the literal 7 test at the third point if present.

Let q count all free exterior labels before the real F8. Thus J (all exterior labels before F8) equals 4+q,4+q,5+q,5+q,3+q,4+q in the six modes, with original q≤3,3,2,2,4,3 respectively. Retain any additional actual degree restrictions (they can only remove cases; are not needed for the new bound). In the exact conditional expressions for U_D, expand every W_r(x)=binom(r+x,x) as Σ_i binom(x,i)binom(r,i). For nonnegative r,s,t with sum q, the total weight of degree e in this basis across all free block variables is exactly binom(q,e), by Vandermonde. Replace the coefficient of each monomial at a given degree by the degreewise minimum, after ignoring degrees above the physically possible q (those terms vanish). For U5 and U6 only use q at J≤6; for U7 use all q. The constants depend only on fixed old rank kernels; this multiplication does not enumerate later cutoff profiles or assume their weights coincide.

The following entries are the coefficients of lower polynomials in 1, binom(q,1), binom(q,2), etc. Missing entries are zero (or degrees excluded by the degree budget). The constant is always the exact coefficient for zero free labels.

| Original mode | U5 (only J≤6) | U6 (only J≤6) | U7 |
|---|---|---|---|
| A | 407,−839,−581 | 3051,−432,−897 | 8016,2619,−1329,−1307 |
| B | 465,−723,−481 | 3109,−258,−723 | 8074,2851,−981,−1007 |
| C | 636,−1046 | 4962,−410 | 14253,4552,−1456 |
| D | −374,−897 | 2677,−1329 | 10693,1290,−2284 |
| E | 451,−358,−8,0 | 1907,93,−366,−8 | 4228,2000,−273,−374,−8 |
| F | 101,−366,−8 | 2008,−273,−374 | 6236,1727,−647,−382 |

For example in A, the U5 constant plus coefficients of (r,s,binom(r,2),rs,binom(s,2)) are 407,−95,−839,−51,−581,−58. Collecting by degree gives (407,−839,−581), regardless of the simultaneous sizes of its actual blocks. For each other entry the same fixed rule is equivalently to compute the coefficient of binom(r,i)binom(s,j)binom(t,k) as Δ_r^i Δ_s^j Δ_t^k U_D(0,0,0), acting on the displayed binomial **formulas**, not on any exterior-order profile or completion probability.

Here is one uniform lower-bound argument:
* U7≥4228 in all six modes. For each row the positive coefficient of q dominates every higher negative term combined, since binom(q,i)≤q binom(M−1,i−1)/i for 1≤q≤M (M its actual maximum), and q=0 uses the constant.
* At J≤6, U6 is positive: in A/B q≤2, C/D q≤1, E q≤3, F q≤2. Bounding each negative term by its absolute coefficient times binom(M,i) leaves respectively at least 1290,1870,4552,1348,801,1088.
* At J≤4, U5 is nonnegative: A/B/F have q=0 if present, E has q≤1, C/D are excluded. At J=5, the only q values are 1,1,0,0,2,1; the degree-change bounds give U5≥−432 (A is the only mode reaching that crude lower bound). Over all J≤6 a coarser bound U5≥−1852 follows immediately from q≤(2,2,1,1,3,2) in the six rows and monotonicity of each negative binomial. This last bound is used only at J=6.
* If J=7, D5/D6 are genuinely absent, so U7 pays alone. If J≤6, the mandatory D7 stock never changes, and the worst genuine continuation factors in front of min(0,U5) are W_{6−J}(2): at J=5 this is three, and at J=6 it is one. The appropriate lower bounds above give at least 4228−3×432=2932 for J=5 and 4228−1852=2376 for J=6, even discarding U6 entirely. The J≤4 sector has no negative pool. Hence no parameter-profile sign scan is needed.

All assertions concern the same actual native score −7+12[2<1]+6[5<4]+3[8<7], both original labelled terminal orientations independently. The old authentic negative D5 packets −273 and −374 and degree-saturated controls remain true and are paid without making a missing suffix legal. This is a fixed-coefficient analytic proof (from fixed body words and six explicit wave formulas), not a claim that every cut or each raw term is positive. No new source-ledger row.
