# D9 node 282: one shared prefix rule for the favorable 6/7 tester order

For each remaining first literal mask g in {3,7,11,15}, fix one actual exterior order. Let F6 and F7 denote the positions of the first true exterior successors of the respective marks, with absence treated as an end condition. If F6≤F7, the original score is positive: one exact prefix rule covers both equality and strict inequality, arbitrary earlier 4/5/8 tests, and all actual later gates. This is the fixed-moment analytic region only. No entire first-mask class or source row is promoted.

**Setup.** Fix one actual exterior order for Q=(0,0,1,1,7,7,23,23,39,119), a true lower ideal, ambient degree ≤9, and original raw −7+9[4<3]+12[6<7]. Every outsider is above 0 and 1. Fix the marked ideal J immediately before e, the first actual tester of 7. It contains 223 because 6 precedes e by the tester guard. If there is no 7 tester, append a unique maximal element after everything, which gives one extension per original extension. It can serve as e, with J=1023. Before e there are r≤4 exterior labels, because all miss 7. When J omits 8 there are r≤3, since 8 truly misses all r+1 outsiders through e. Once J and e are fixed, the two comparisons are settled and every labeled prefix has the same set of continuations.

**Swap and delete only redundant early tests.** Exchange any literal 7-before-6 prefix into a 6-before-7 prefix. Earlier outsiders do not test 7, moving 6 earlier preserves all its gates and the requirement of 9, and both points precede e. This injects within each fixed 3/4 order, so the raw is bounded below by the signed sum of −1+9[4<3]. Now delete bit 4 only from preceding cumulative masks lacking 6. The first literal g never contains 4 and stays fixed. All later cumulative masks contain 3, because if g omitted 3 its only permitted incomparability has already occurred. When 4<3, the deletion adds no legal insertions, since passing 3 already requires that 4 occurred in these words. When 3<4 it merely adds negative terms. In the simultaneous case this leaves only the two types of gates below. The deletion is applied after the swap bound, since the original weighted score need not be monotone under this deletion.



## Simultaneous first testers: lower bound +78

After removing the redundant early 4 requirements, the first gate remains the literal g. The other masks consist of p gates omitting 5, then q gates testing 5, with p+q≤3 (and ≤2 when J omits 8). For positive 4<3 words, strengthen the p masks to P=15 and the q masks to R=J∩303, taking the bitwise intersection. For negative 3<4 words, weaken them to P=g∪{3}, R=47. The literal first gate g stays fixed. This decreases positive counts and increases negative counts while preserving labels and their exterior order on ties. At J223 set R=P.

**Direct coefficients.** Fix a literal marked word w of J. Let L=|J| and rank(G) be the largest position of a mark in G. For each genuine first cut j=rank(g),…,L set a=max(j,rank(P)), b=max(a,rank(R)). The coefficient of C(p,u)C(q,v) in its insertion count is
Σ_(i=0)^u C(L−b,i+v) C(b−a,u−i).
For the derivation, if k of the p labels use the b−a gaps before b, the other p+q−k labels use b through L and have C(L−b+p+q−k,p+q−k) choices. Expand by Vandermonde and use Σ_k C(b−a+k−1,k)C(p−k,i)=C(b−a+p,b−a+i), then expand once more. If b=a only k=0 contributes. Out-of-range binomials vanish. Sum over j and the literal marked words with +8 or −1 and the appropriate support pair. Only u+v≤3 contributes, so the construction depends on fixed marked ranks.

**Uniform inequalities.** In the order (00,10,01,20,11,02,30,21,12,03), coefficientwise minima across g are:

- J223 (218,72,–,−52,–,–,−66,–,–,–).
- J255 (1360,836,520,−136,−64,−16,−422,−284,−146,−74).
- J511 (4884,4356,344,724,−1706,−1626,−1854,−2624,−2974,−1504).
- J767 (2994,2952,2623,895,1013,756,−801,−640,−315,−90).
- J1023 (14965,19155,5873,10970,205,−3877,−1720,−7056,−8825,−6210).

For J223 use C(p,2)≤p to get a floor of 152. For J255, J767, J1023 combine the degree-m terms through Σ_(u+v=m) C(p,u)C(q,v)=C(p+q,m). Floors are 530,2193,6140. In J511 at p=0, keep each g's q-axis coefficients together. For g=3,7,11,15 these are (15170,4994,−1414,−1504), (13890,4658,−1008,−1170), (4884,344,−1626,−960), (4944,524,−1416,−846). Using C(q,2)≤q and C(q,3)≤q/3 gives floors 15170,13890,78,1422. For p>0 and q≤1 the mixed and p-cubic losses are at most (1706+1312+618)p, below +4356p. This uses C(p,2)q≤p/2 and C(p,3)≤p/3. For p>0 and q≥2 necessarily p=1,q=2, with floor +1916. The +78 is attained in the relaxed cell g=11,J=511,p=0,q=3. This is a prefix bound using fixed coefficients, with no sign checks over variable profiles.



## Strict earlier first tester of 6: lower bound +263

**Strict-earlier-6 proof.** Keep the first true 6 tester as a distinguished label between the literal first gate g and e. For any gate between g and e, after the 4 deletion classify its cumulative support by its bitwise intersection x with {5,6,9}. The only projection masks are 0,32,64,96,608. For x=0 take weak mask g∪{3} and strong mask 15. For x=32,64,96,608 the weak masks are respectively 47,95,127,639. The strong mask adds 8 to the weak mask exactly when x contains 5 and J contains 8. All relaxed masks contain 3. Keep g unchanged. Use strong masks for the +8 words and weak masks for the −1 words to lower-bound the signed sum. The distinguished label has type t=64,96,608. The other labels before it have types x<t contained in t. Those after have types containing t, including copies of t. After excluding types incompatible with J, each possible list lies on one inclusion chain. There are at most two variable labels beyond g and the distinguished tester, or at most one if J omits 8.

**Fixed coefficients and inequality.** For each literal marked word w of J and each legal weak pair of cuts j≤k for g and the distinguished tester in the appropriate relaxation, define A_x as the size of the interval of cuts for one additional label of type x. The interval is [max(j,rank(mask_x)),k] before the distinguished tester or [max(k,rank(mask_x)),|J|] after it. Empty intervals count zero. Both sides can tie at k in their real exterior order. For x≤y let A_xy be the count of weakly ordered pairs in their two intervals. If those intervals are [l,h] and [m,n], sum max(0,min(h,b)−l+1) for b=m,…,n. The fixed coefficients are 1, A_x−1, and A_xy−A_x−A_y+1, including x=y. Sum them with +8 or −1 across the paired cuts and marked words, retaining the right relaxation for each sign. Multiply the linear coefficients by the independent phase multiplicities n_x, and quadratic coefficients by n_x n_y for distinct phases or C(n_x,2) for repetitions. This identity holds for total multiplicity at most two by counting zero, one, or two extra labeled positions. 

Across g and distinguished type t, the triples of minima for constant, linear and quadratic coefficients are J223 (263,45,0), J255 (1606,246,0), J511 (5065,−437,−2902), J767 (3477,483,0), J1023 (16210,688,−8548). The degree permits at most two linear charges and one quadratic charge. This gives respective floors 263,1606,1289,3477,7662. A marked-ideal recurrence independently reproduced all 340 fixed coefficients. 



## Original controls

**Physical controls and scope.** Original-word subset DP gave (degree, words, raw) for (11,31,63,255,511) = (9,73109,+201904), (11,79,95,255,511) = (9,45802,+228059), (15,47,127,383,511,1023) = (9,52040,+230905), (3,11,639,895,1023) = (9,47727,+307260), and (7,15,95,95) = (9,108670,+659867). These include actual early 4, actual early 6, actual early 9, and no 7 tester. For the opposite direction, true D9 chain (11,159,159,223) has J=223 at the prefix just before the fourth exterior label, its first tester of 6. There N=178, hits 54/53, and raw −124, despite full raw +35861. At the earlier second exterior label, the first tester of 7, the same J=223 prefix instead has N=106, hits 36/53 and raw +218. The negative example is at paired completion, not at the first test of 7, and does not contradict the favorable theorem. For (3,11,11,31) before J1023, removing bit 4 from 31 raises the original raw from 795483 to 798329 but lowers the reduced score from 453135 to 450065. This is why the deletion is used only after reducing the score.



An independent review reproduced both sets of fixed moments, all signed inequalities, the true no-7 sentinel, and the original labeled controls. A separate direct recurrence on all reduced true prefix chains gives strictly positive values under the hypotheses, without relying on the sign-relaxed polynomial to find the examples. The theorem uses only the finite fixed marked-word coefficients above, not an exterior-profile sign scan.
