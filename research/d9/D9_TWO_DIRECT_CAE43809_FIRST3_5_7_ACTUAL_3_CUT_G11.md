# Native cae43809: first true tester of 3 with cumulative ideal 11

Use the exact original mode-0 bank Q=(0,0,1,1,3,7,23,55,183), raw −23+12[2<1]+24[3<2]+24[4<3]+9[7<6], with true maximum incomparable degree 9 and each actual outside label's support containing 0 and one of 1,2,3. Fix an actual E beginning literally 3, 5, or 7, with first genuine tester F of mark3 existing and cumulative support G=11 at F. Then the original total over this E is strictly positive, regardless of genuine later gates. This exact G necessarily has first literal 3 and, when a second exterior precedes F, its literal is also 3. The original 24/27 count and overall proof grade are not changed.

Mark3 has internal degree7, so the number h of actual older outside labels before F is 1 or2. The actual mark prefix just before F is one of 11,15,27,31,47,63,95,127,191,255,447,511. Original early coefficients are in the table; for a pair of numbers they are the original prefix-weighted raw for 6<7 and 7<6, respectively. Forced crossing hits already appear. The early outside predecessors are exactly {0,1} in their marked support. Thus for a true marked word w of length n, their placement multiplicity is binom(n−r+h,h), where r is the maximum of the one-based positions of 0,1. Reason: each legal weakly nondecreasing list of h cuts is from the actual gaps r,...,n, and restores the h named genuine labels in their fixed order. This counts same-gap placements once, not factorially. Each fixed row can be reconstructed by appending available marked labels in its ideal.
| h | 11 | 15 | 27 | 31 | 47 | 63 | 95 | 127 | 191 | 255 | 447 | 511 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
|1|5,50|−150,12|158,284|64,640|−419,−86|−312,1200|154|73|2054|3518|3116|9601|
|2|7,70|−292,−4|315,558|150,1500|−1020,−264|−966,3300|422|69|6694|12996|11730|40634|

Fix the genuine 6/7/8 tape after F, with actual 7/8 gaps i≤j and actual 6 gap l with its named order. Real caps a,b,c for 6/7/8 satisfy a≤4−h, b≤c≤6−h; cap q for 5 satisfies q≤5−h. Denote true available slots for restoring 4 or5 by P, V, respectively. They are initial intervals: 4 precedes 6,7; 5 precedes 7 and may lie before/after 6 if actual placement allows. Hence 1≤P≤min(i,l)+1 and 1≤V≤q+2≤7−h; true joint count of 4,5 is J=PV+min(P,V) including both tied orders exactly. From prefix 27, since F and older points genuinely miss 2 and 2 requires only already present 0, restore 2 immediately after F in each genuine stationary continuation from 31. This is an injection preserving both 6/7 order and all positions of other marks relative to exterior. It gives at least V original suffix words for 27. Its positive coefficient applies to this subset and the rest can safely be dropped.

Therefore from 15/27/31/47/63 when 6<7 the signed aggregate is at least
(U−AP)V−A min(P,V)−DP−B,
where (U,A,D,B)=(222,150,419,312) or (465,292,1020,966). Since U≥A and V≤K_0=7−h, the debt is at most (AK_0+A+D) l+(A+D+B). When 7<6 the same five packets contribute at least 1780 for h1: 924V+12J−86P+1200 with P≤4. For h2 they contribute at least 4200: 2058V−4J−264P+3300 with P≤3, using min(P,V)≤3. These are precisely the five distinct true original cut ideals; no stocks reused. I11,I95 are positive and unused. 127 contributes L=73 or69 per actual 7/8 pair.

Let S_1=AK_0+A+D, T=A+D+B, H=1780 or4200. For each genuine pair i,j there is one 6<7 per l=0..d=min(a,i), and at least one 7<6 per l=i..a. The extra true tie around 8 may be dropped because its aggregate is positive. So use lower rate
M_i=H(a−i+1)_++L−S_1 d(d+1)/2−T(d+1).
This decreases through i=a, drops by H, and then stays at its negative tail M*. Genuine positive stock for 191/255/447/511 is S(a,c)=w((a+1)(c+1)+min(a,c)+1)+x(c+1)+y(a+1)+z, with coefficients from the table. The first term is full actual incomparable 6/8 pair including each named tie; other terms unambiguously single-mark or stationary restoration. Then R≥S+sum_{i≤b}(c−i+1)M_i. Decrease of M_i permits lower bound min(S,F_a(c)), F_a(c) the expression with b=c. For c≥a it is affine plus M* binom(c−a+1,2), hence endpoints a and 6−h suffice. For c≤a, second differences of the sum are decreasing M_i and stock is affine. First difference equals w(a+2)+x+M0+M1 if a≥1, increasing in a and positive at a=1; thus the minimum on this side is at 0 or a.

Fixed arithmetic for the resulting endpoint polynomials, powers ascending times 24; the first F_a(0) is 21315+6950a (h1) or 80739+22624a (h2). To verify the two other formulas, set U0=sum_{i≤a}M_i and U1=sum_{i≤a}iM_i using the quadratic part. Then F_a(a)=S(a,a)+(a+1)U0−U1 and for k=6−h, F_a(k)=S(a,k)+(k+1)U0−U1+M*binom(k−a+1,2).
- h1 at a: (511560,354714,76949,1902,−1469); at k: (1005960,81034,−89781,56930,−4407).
- h2 at a: (1937736,1179412,227520,7856,−2772); at k: (3488952,855592,13956,79424,−8316).
Their Bernstein coefficient vectors times 288 on a∈[0,4−h] are, respectively:
- (6138720,9331146,13908654,20025306,26407296);
- (12071520,12800826,11914074,14022594,19454112);
- (23252832,30329304,39225936,50131272,62701632);
- (41867424,47000976,52246176,59509200,69099552).
All are positive, proving the statement without any cap profile sign scan.

Physical selected complete E controls:
- True exterior chain literal (3,11,11,15,15,95,127), absolute (3,523,1547,3599,7695,15967,32383), Δ9, original N=112262, raw+254876; I15 raw -83832 and I47 raw -53455 are genuine portions of this same original order.
- True exterior chain literal (3,3,11,15,15,95,127), absolute (3,515,1547,3599,7695,15967,32383), Δ9, original N=159442, raw+380872; I15 raw -76788 and I47 raw -67260 are genuine portions of this same original order.

Independent original-label audit reproduced the prefix coefficients, valid original restore-2 move, all Bernstein coefficients, and both original control counts.
