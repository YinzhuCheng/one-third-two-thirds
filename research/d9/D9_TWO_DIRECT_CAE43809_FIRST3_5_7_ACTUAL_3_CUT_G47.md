# Native cae43809 first3/5/7: real first-3 cut with cumulative 5 but not 4 (G=47)

Use the original mode-0 bank Q=(0,0,1,1,3,7,23,55,183), with raw −23+12[2<1]+24[3<2]+24[4<3]+9[7<6], true Δ≤9, and original outside support containing 0 and one of 1,2,3. Fix any true exterior E starting literally 3,5, or 7 whose first true tester F of 3 exists. Let G be the cumulative union of actual marked supports through F. If G contains 5 but misses 4, then G=47, and the original signed sum over this E is strictly positive for any true remaining labels and comparabilities. No whole first mask or original tally change.

At the cut immediately before F, h=1 or 2 actual preceding outside labels (true mark3 has internal degree 7), and the actual old prefix I must contain 47. Legal I are exactly 47,63,127,191,255,447,511. All hits other than [7<6] are fixed within or across the cut; [7<6] remains only for 47 and63, and is incorporated in the following two separate lower moments, B^- if 6<7, B^+ if 7<6. Others have fixed B including genuine crossing hits:
| h | 47 (B^−,B^+) | 63 (B^−,B^+) | 127 | 191 | 255 | 447 | 511 |
|---|---|---|---|---|---|---|---|
| 1 | (−419,−86) | (−368,760) | −114 | 1534 | 2717 | 2516 | 8026 |
| 2 | (−1020,−278) | (−1175,996) | −714 | 3302 | 7372 | 7090 | 27087 |

To reproduce fixed prefix coefficients, A actual first ∈{3,5,7}; if h=2 the second support J is one of {3,5,7,39}, the true supports contained in 47 and missing 3. For any marked word w of I, let α be largest rank in A and β=max(α,largest rank in J) if a second exists. Original multiplicity of the early exterior placements is |I|−α+1 when h=1, or (|I|−β+1)(|I|+β−2α+2)/2 when h=2. Count original prefix words by appending legal marks, multiply by these fixed weights before taking moments. If h=2, order of actual e0,e1 is retained, not exchanged. Coefficients are minima across fixed initial A,J of the actual raw, evaluated separately for the two fixed comparison directions where pending. There is no assessment of suffix signatures or arbitrary relaxed caps in this table.

Fix true later 7/8 gaps i≤j, with genuine caps a,b,c for 6/7/8. Then a≤4−h, b≤c≤6−h since all first h+1 actual exterior labels omit 6,7,8. Fix one true 6 slot l, with its named true tie order. The 47 packet is obtained from this stationary tape by restoring 4; it has P=min(i,l,cap(4))+1 genuine places, since true 4<6,7. Row63 leaves the stationary tape unchanged. Thus per tape with 6<7, debt from 47 and63 is ≤ A(l+1)+B (A,B)=(419,368) or (1020,1175). For 7<6 their combined raw is ≥416 for h1 by 760−86P with P≤4, and ≥162 for h2 by 996−278P with P≤3. Every true 6-before-7 case at this fixed pair i,j occurs once for l=0..min(a,i); the fixed tie at i before 7 is included. There is at least one 7-before-6 case for each l=i..a; the extra possible 6 insertion around 8 is positive and can be dropped. Charge I127 once per pair i,j, of debt at most D=114 or714.

Therefore per 7/8 pair with given i the lower rate is
M_i=G_0(a−i+1)_+−(d+1)(B+A(d+2)/2)−D, d=min(a,i),
where G_0=416 or162. It is decreasing to its constant tail M*=M_a−G_0, with M*<0. Stock from 191,255,447,511 equals at least S(a,c)=w((a+1)(c+1)+min(a,c)+1)+x(c+1)+y(a+1)+z, where (w,x,y,z) is the corresponding four columns above. For 191, incomparable 6 and 8 have both true tie orders, yielding the min(a,c)+1 extra. Remaining rows use one genuine moving mark or the exact stationary suffix. All groups remain disjoint and belong to the same original E.

For the actual cap b the signed lower is S+sum_{i=0}^b(c−i+1)M_i, bounded below by the lesser of S and F_a(c)=S+sum_{i=0}^c(c−i+1)M_i, since a decreasing M_i changes sign only from positive to negative. For c≥a, F is affine plus M* binom(c−a+1,2), concave; minimum occurs at c=a or c=6−h. For c≤a, the second differences of the sum are decreasing M_i, and the stock is affine. The first difference F(1)−F(0) for a≥1 is w(a+2)+x+M0+M1, increasing in a and positive at a=1 in both rows, so the minimum occurs at c=0 or c=a. This uses no sign test at individual profiles.

The endpoint F_a(0) is affine, equal to 15842+4466a or 45406+10554a. To reproduce the remaining two endpoints, for i≤a use the coefficients M0=G_0(a+1)−B−A−D, M_i−M0=(−G_0−B−3A/2)i−Ai²/2; set U=sum_{i≤a}M_i, V=sum_{i≤a}iM_i. Then F_a(a)=S(a,a)+(a+1)U−V, and for K=6−h, F_a(K)=S(a,K)+(K+1)U−V+M* binom(K−a+1,2). Polynomial coefficients times 24 in ascending powers: h1 at a (380208,216426,26927,−2334,−419), at K (507768,−26906,7461,14462,−1257); h2 at a (1089744,464852,12612,−13604,−1020), at K (1152576,−137368,20136,29332,−3060). Their degree-four Bernstein coefficient vectors times 288 on a∈[0,4−h]:
- h1/a: (4562496,6510330,8942850,11671002,14098464);
- h1/K: (6093216,5851062,5743206,6941070,9394272);
- h2/a: (13076928,15866040,18756048,21420456,23336928);
- h2/K: (13830912,13006704,12343584,12545520,13728960).
All are strictly positive, proving the bounded lower symbolically across the whole allowed cap range.

Physical labelled original controls:
- True chain exterior literal 5,47,47,47,47,127,127, absolute 5,559,1583,3631,7727,15999,32383, Δ9, N=42899/raw +69251. Exact first-3-cut I47 N7095/raw -45375, I127 N7119/raw -1701; these debts are real and not removed from the actual word set.
- True chain exterior literal 7,7,47,47,47,127,127, absolute 7,519,1583,3631,7727,15999,32383, Δ9, N=66333/raw +125409. Exact first-3-cut I47 N5253/raw -45957, I127 N13050/raw -10710; these debts are real and not removed from the actual word set.

Only G47 is claimed here. In combination with G27/31/95 and the earlier G containing both 4 and5, the remaining true first-3 cut can lack both 4 and5, hence G∈{11,13,15} given one earlier literal 3/5/7; G9 is impossible in this first-source family since it contains neither first lower root 1 nor first point 2.

Independent audit reproduced the fixed prefix coefficients, Bernstein vectors, exact tie restoring counts and all physical original totals.
