# Native cae43809 first3/5/7: actual first tester of 3 with cumulative 4 but not 5

Use the exact original bank Q=(0,0,1,1,3,7,23,55,183), raw −23+12[2<1]+24[3<2]+24[4<3]+9[7<6]. Assume original Δ≤9 and each actual outside support contains 0 and at least one of 1,2,3. Fix an actual complete exterior order whose first literal is 3,5, or 7. Suppose its first true tester F of mark3 exists; suppose the cumulative marked ideal G of the actual exterior supports through F contains 4 and does not contain 5. The original signed total is strictly positive, with arbitrary actual later comparabilities or supports. This is a subtree replacement only, not an all-first result, no source tally change. The original complete finite proof remains at c17a8181bcf4d921c6fbdb30233bd9ef9f81c27c. The earlier G containing both 4 and 5 theorem is disjoint.

## Real first-3 cut and fixed lower coefficients

Mark3 has internal degree 7, so h, the number of true outside labels before F, is either 1 or 2. At the exact cut immediately before F, call the actual marked prefix I. It must contain G. Downward closure and the hypothesis imply G∈{27,31,95}: both 3 and4 are present, 4 forces 0,1; 5 absent precludes 7/8, and inclusion of 6 requires 2. The h prior exterior supports must each be subsets of G, and their exact original order is kept.

In each cell below, B_I is a valid lower coefficient for the original prefix signed moment with all true crossing hits added, and N_I in parentheses is a valid lower bound for prefix multiplicity when a suffix hit remains. All 21,32,43 hits are already inside or fixed across the cut; only [7<6] remains in 27,31,63, where its exact multiplier is 9 times the actual prefix word count. Prefix 191 and 447 have its guaranteed crossing hit already in B_I. Blank means impossible.
| G,h | 27 | 31 | 63 | 95 | 127 | 191 | 255 | 447 | 511 |
|---|---|---|---|---|---|---|---|---|---|
|27,1|158 (14)|64 (64)|−312 (168)|154|73|2054|3518|3116|9601|
|27,2|258 (18)|150 (100)|−966 (316)|422|69|6146|12996|10894|39462|
|31,1| |−66 (37)|−368 (124)|25|−114|1534|2717|2516|8026|
|31,2| |−208 (45)|−1175 (199)|−57|−714|3860|8166|7668|29032|
|95,1| | | |25|−114| |2717| |8026|
|95,2| | | |−57|−714| |3900| |14406|

These six rows are fixed initial marked-prefix coefficients, not a check of later profiles. To reproduce, take A∈{3,5,7}∩ subsets(G), and if h=2 take J from {3,5,7,19,23,39,55,87,119,183,247,439,503} that is a subset of G; these are exactly the closed initial supports missing 3 by original mark-ideal membership. Enumerate fixed marked words w of I by appending available marked labels. If α is the largest one-based rank of A in w and β=max(α,max rank of J in w), true placements of the first exterior label number |I|−α+1 for h=1; true ordered placements of the first two number (|I|−β+1)(|I|+β−2α+2)/2 for h=2. Multiply the original raw contribution on w with forced crossing hits by this multiplicity and add. Taking each minimum gives the displayed separate lower coefficients. Restricting to actual A,J cannot lower them. The pending suffix hits have nonnegative weight, so a separate minimum count for them is legitimate.

## Same genuine suffix pays all negative packets

After F use the actual gap caps a,b,c of 6,7,8 (where relevant), and q of 5, indexed starting at the gap just after F. Any mark missing from G was truly missed by all first h+1 outsiders; degree gives q≤5−h, a≤4−h when 6 is missing, and b≤c≤6−h. In prefixes with both 7 and 8 missing, their actual slots i≤j contribute Z=sum_{i=0}^b(c−i+1)≤(c+1)(c+2)/2. Every such pair can be used without any new guard in 127 and, if necessary, lower-bound its positive descendants. In prefixes with 6 also missing, for each such pair there are at most a+1 ways in which 6 precedes 7, since pre-7 order has one way at each legal exterior gap through i. For 6 already present, the pending [7<6] is zero if 7 is missing. With 5 missing, it has at most q+1 positions before 7 when 6 is already present; when 6 is missing and placed, it has at most q+2, accounting for its actual allowable extra position after 6. The cut 191 gives at least (a+1)(c+1) genuine orders of incomparable 6 and 8; 255 gives c+1; 447 gives a+1; 511 gives one.

- G=27: Only 63 can have negative raw, and its cases with 7<6 are nonnegative by retained positive hit (9·168>312 and 9·316>966). Thus charge at most 312(a+1)Z if h=1, or 966(a+1)Z if h=2. They are paid by I191 alone: respectively Z≤3.5(c+1) and Z≤3(c+1), while its coefficient is 2054 or 6146. Other packets are already nonnegative. Real marked 2 may remain missing after the cut in 27; its continuation is allowed and contributes a nonnegative packet, never used for payment.
- G=31, h=1: Only 31,63,127 have possible debt. For both 31,63, when 7<6 the signed prefix plus suffix-hit lower coefficient is nonnegative, so per 7/8 pair their combined debt is at most (a+1)(66·6+368)=764(a+1), since q+2≤6. Include 127 debt ≤114Z, ignore positive 95. Put x=a+1≤4, y=c+1≤6. All-stock lower from 191,255,447,511 minus those charges is −1140xy+2318y+2516x+8026, at least 4638 by checking the four corners of the rectangle [1,4]×[1,6] (affine in either variable).
- G=31, h=2: Only 31,63,95,127 matter as debts. Again for 31,63, a negative score is possible only if 6<7; charge ≤(208·5+1175)(a+1)=2215(a+1) per pair. For 95 and 127, charge at most 57·4+714=942 per pair; 95 has true 5 before 7 and no new 6 placement. Since Z≤3y, subtracting from stock gives −2785xy+5340y+7668x+29032 with x∈[1,3], y∈[1,5]. The four corners give lower bound 36961.
- G=95: Only 95,127,255,511 are admissible. At h=1 only 127 may owe, ≤114·3.5(c+1); 255 alone pays because its rate is 2717. At h=2 charge ≤(57·4+714)Z≤2826(c+1), paid by 3900(c+1) from 255. All other stock stays positive.

These bounds prove the claimed true G support branch without a sweep of subsequent signatures. They use genuine same-E stock from disjoint first-cut groups. A lower bound on stock can use actual arbitrary legal slots without confusing the two anchor upper deadlines.

## Physical labelled controls

- Control 1: literal 7,31,31,31,31,95,127, true absolute append 7,543,1567,3615,7711,15967,32383. Δ=9, original N=49559 and raw +120455; exact cut packets I127 (N=6678, raw -2394).
- Control 2: literal 7,7,31,31,31,95,127, true absolute append 7,519,1567,3615,7711,15967,32383. Δ=9, original N=76716 and raw +167958; exact cut packets I31 (N=10230, raw -1470), I95 (N=5406, raw -1938), I127 (N=13050, raw -10710).
- Control 3: literal 3,27,27,27,27,95,127, true absolute append 3,539,1563,3611,7707,15967,32383. Δ=9, original N=78294 and raw +366276; exact cut packets all nonnegative.
- Control 4: literal 7,7,95,95,95,95,127, true absolute append 7,519,1631,3679,7775,15967,32383. Δ=9, original N=36159 and raw +57471; exact cut packets I95 (N=5406, raw -1938), I127 (N=13050, raw -10710).

No new complete first mask is inferred. In particular genuine cumulative G missing 4, including W520's thin exact G15, is not here.

Independent original-label audit reproduced all prefix minima, rectangle bounds, and original signed controls.
