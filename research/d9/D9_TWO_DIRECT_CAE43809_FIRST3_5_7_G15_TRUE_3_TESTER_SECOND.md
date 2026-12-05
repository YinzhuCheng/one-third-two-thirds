# Native cae43809 first3/5/7, true G15 with the first mark-3 tester second

**Theorem.** Keep the independent true marked ideal \(Q=(0,0,1,1,3,7,23,55,183)\), the original raw
\[
-23+12[2<1]+24[3<2]+24[4<3]+9[7<6],
\]
physical \(\Delta\le9\), and the native exterior support requirement (each exterior truly above mark0 and at least one of 1,2,3). Fix a genuine exterior order \(E\) whose first literal \(m\) is 3,5,7, and whose second real exterior \(F\) is the first true tester of marked 3, with cumulative marked support through \(F\) **exactly** 15. Then every such fixed-E original raw is strictly positive, with arbitrary later actual support. This includes the true W520 rare \(+344\) direction, without rerunning its exterior profile table. It does not handle the separate \(h_3=2\) case, any other cumulative first-3 support, or missing first tester. No overlap with the \(G\supseteq63\) proof, no ledger change.

## 1. True cutoff before F and exact suffix calculation

The exact marked prefix \(I\) immediately before \(F\) contains the old four roots \(0,1,2,3\). There is exactly one earlier actual exterior \(e_0\), of literal support \(m\); \(F\)'s actual own support is not replaced by 15. Its chronological combination with real \(e_0\) shows the prefix requirement \(I\supseteq15\). No later exterior contributes a restriction to orders of this exact prefix. The following are the exact signed prefix coefficients, including true forced crossing hits; the first four also show their prefix counts, since only their remaining [7<6] comparisons still contribute:
|first literal|15 \((B,N)\)|31 \((B,N)\)|47 \((B,N)\)|63 \((B,N)\)|95|127|191|255|447|511|
|---:|---|---|---|---|---:|---:|---:|---:|---:|---:|
|3|−150,18|64,64|−419,37|−312,168|154|73|2054|3518|3116|9601|
|5|−129,15|−66,42|−363,33|−368,136|31|−81|1674|2973|2700|8593|
|7|−109,11|−59,37|−332,28|−356,124|25|−114|1534|2717|2516|8026|

Reproduction: take a true marked extension of \(I\); if the last true predecessor of \(e_0\) has one-based rank \(s\), the multiplier is \(|I|-s+1\), its real placements before \(F\). Multiply the original marked contribution, including any comparison forced across the cut, by this count. For 191/447 [7<6] is really forced, for 95/127 it is impossible, and for 255/511 it is already resolved. In the first four columns the true suffix event [7<6] adds \(9N\) to the displayed \(B\) when it occurs. No independent or new weighting of these prefixes.

Let actual gap caps **after \(F\)** for 6,7,8 and 4,5 be \(a,b,c\) and \(p,q\). The first two real exterior points genuinely miss all five. Their old degree budgets give \(a\le3,\ b\le c\le5,\ q\le4\). For 7 gap \(i\in[0,b]\), 8 gap \(j\in[i,c]\) with their genuine tie order, fix the actual 6 gap \(\ell\in[0,a]\) and its true placement relative to 7,8. Put \(h=[7<6]\). Genuine old-position counts of 4 before 6 and 7, and 5 before 7, are
\[
P=1+\min(p,i,\ell),\qquad V=1+\min(q,i)+(1-h)[\ell\le q].
\]
The extra V slot is actually to the right of 6 and to the left of 7. These position lists are prefixes of the same old gap list; because \(4\parallel5\), their original joint count is \(PV+\min(P,V)\). Positional ties of exterior labels continue in exactly their actual order. Let \(A_h,B_h,C_h,D_h\) denote the four signed rates (rows 15,31,47,63) with the appropriate actual \(9hN\) added. Their exact combined rate on this tape is
\[
A_h(PV+\min(P,V))+B_h V+C_hP+D_h.
\]
Use \(Y=B_{95}\), \(Z=B_{127}\) for the signed standalone coefficients at those other two initial ideals. They give \(Y r_i+Z\) at each true \(i,j\), where \(r_i=1+\min(q,i)\): in 95 only 5 remains in addition to 7,8, and its true cutoff is directly before 7. The remaining genuine groups add
\[
S(a,c)=B_{191}\big((a+1)(c+1)+\min(a,c)+1\big)+B_{255}(c+1)+B_{447}(a+1)+B_{511}.
\]
At 191 the remaining 6,8 are truly incomparable; the other three populations are actual one-mark or zero-mark suffixes.

## 2. Hold the actual common q; monotone elimination of p

The tape coefficient is strictly decreasing in \(P\). For \(h=0\), \(A_0,C_0<0\). For \(h=1\), \(A_1\) is \(12,6,-10\) and \(C_1\) is \(-86,-66,-80\) for first3/5/7 respectively; \(V\le5\) and a unit increase of \(P\) changes \(PV+\min(P,V)\) by at most 6. Thus extend numerically to \(p=a\), giving \(P=1+\min(i,\ell)\). This is a lower-bound overcharge, not treating a new 4 position as original stock.

For \(h=1\), \(P=i+1,\ V=r_i\le i+1\); each such placement contributes
\[
G_i=(A_1(i+2)+B_1)r_i+C_1(i+1)+D_1.
\]
Its true multiplicity at \(i,j\) is \((a-i+1)_++[j\le a]\). The extra order comes from the actual 6/8 tie after 7, including when all three share their exterior gap. For \(h=0\) use \(\ell=0,\ldots,d\) with \(d=\min(a,i)\). Here \(P=\ell+1\), \(V=r_i+[\ell\le q]\). Averaging the extra \(h=1\) count across the \(c-i+1\) possible j gives \(f_i=(\min(a,c)-i+1)_+/(c-i+1)\).

Consider increasing the one actual common numerical \(q\) from \(q-1\) to \(q\), for \(1\le q\le4\). Only \(i\ge q\) can change. For these i:
- When \(q\le a\), necessarily \(q\le d\); the exact h=0 change, summed across \(\ell\), is
\[
A_0\bigl(\binom{d+2}2+d+2\bigr)+B_0(d+2).
\]
Indeed the change of \(\min(P,V)\) hits exactly \(\ell\ge q\), and the new true split at \(\ell=q\) adds \(A_0(q+1)+B_0\). Together these remove any dependence on \(q\) in this regime. The remaining changes add \(Y\) and \(((a-i+1)_++f_i)(A_1(i+2)+B_1)\).
- When \(q>a\), all the changing i satisfy \(i>a\), so there is no h=1 contribution and no new split. The per-pair change is \(A_0\binom{a+2}2+B_0(a+1)+Y\), negative except the sole first3,\(a=0\) arithmetic case where it is \(+68\). That case has no earlier \(q\le a\) regime and its minimum is \(q=0\).

In the first regime, the per-i averaged change is nonincreasing in i. The h=0 term drops by \(A_0(d+3)+B_0<0\) when \(d\) grows. The positive h=1 factor \(A_1(i+2)+B_1\ge224\) for \(i\le a\le3\) increases by at most12, while its multiplier \((a-i+1)_++f_i\le5\) drops by at least one until it is zero. Thus the fixed per-i changes have signs positive then negative. The actual first differences in \(q\) are suffix sums of these coefficients with positive weights \(c-i+1\); while removing nonnegative coefficients the differences decrease, and once only the negative tail remains they cannot turn positive. The second regime is all nonpositive except the separate \(a=0\) case just discussed. Hence in every case the minimum is at \(q=0\) or \(q=4\). This argument never selects different \(q\) for different true \(i,j,\ell\).

## 3. Collapse b and c analytically

At the two arithmetic \(q\) endpoints the exact summed h=0 term per \(i,j\) is respectively
\[
L_i=\begin{cases}
(A_0+C_0)\binom{d+2}{2}+(A_0+B_0+D_0)(d+1)+(A_0+B_0),&q=0,\\
\big(A_0(r_i+2)+C_0\big)\binom{d+2}{2}
+\big(B_0(r_i+1)+D_0\big)(d+1),&q=4.
\end{cases}
\]
In the first, only \(\ell=0\) has the extra true split, and in the second every \(\ell\le a\le3\) has it. Put \(\Phi_i=L_i+(a-i+1)_+G_i+Yr_i+Z\). The total is \(S(a,c)+\sum_{i=0}^b(c-i+1)(\Phi_i+f_iG_i)\), with \(G_i\) needed only for \(i\le a\).

For \(q=0\) and \(i\le a\), \(L_i\) decreases and \(G_i>0\) decreases by \(A_1+C_1<0\); the multiplier \((a-i+1)+f_i\) decreases. Thus the averaged pulse \(\Phi_i+f_iG_i\) decreases. For \(q=4,\ i\le a\), normalize by \(r_i+1=i+2>0\). Its h=0 normalized part is
\[
A_0(i+1)(i+2)/2+B_0(i+1)+(A_0+C_0)(i+1)/2+D_0(i+1)/(i+2),
\]
decreasing by at least \(2|A_0|-B_0\ge236\) per step. The normalized \(Yr_i+Z\) increases by at most \(139/6\). The normalized genuine positive \(G_i/(i+2)\) is
\[
A_1(i+1)+B_1+C_1+\frac{D_1-B_1-C_1}{i+2}.
\]
It decreases because \(A_1\le12,\ D_1-B_1-C_1\ge566\), and any step ending at \(i\le3\) has consecutive-denominator product at most20. Again its multiplier decreases. For \(i>a\) in either q endpoint there is no h=1, and the tail pulse is negative: the \(\ell=0\) term plus \(Yr_i+Z\) is \(68r_i-894,\ -164r_i-1136,\ -143r_i-1079\) for first3/5/7 respectively, and all further h=0 orders are negative; \(r_i\le5\). Thus the pulse signs are positive then negative in either q endpoint. The lower bound over the true 7 gap band is the lesser of the empty arithmetic band plus positive S or the entire band \(b=c\).

For this latter bound \(F(a,c;q)\), when \(c\le a\) all \(f_i=1\). The first difference in \(c\) is initially positive: the sum of the first two unnormalized pulses at \(a=1\) for first3/5/7 is \((5554,1303,640)\) at q0 and \((6352,1022,322)\) at q4, and rises with \(a\); \(S\) is increasing and affine here. Since the pulse signs change only once, the first differences can subsequently turn negative at most once. Hence for \(c\le a\) the minimum is at \(c=0,a\). For \(c\ge a\), the \(i\le a\) contributions are affine with the extra true ties fixed, whereas adding each \(i>a\) contributes a negative new pulse. Discrete concavity gives \(c=a,5\). This establishes endpoint reduction from the complete real suffix to fixed polynomials, with no evaluation of weak-cap profiles.

## 4. Fixed positive endpoint polynomials

The \(c=0\) endpoint, for first3/5/7 respectively, is \(23073+6948a,\ 18542+5488a,\ 16973+4984a\), all positive. For the others use
\[
\begin{aligned}
F(a,a;q)&=S(a,a)+\sum_{i=0}^a(a-i+1)(\Phi_i+G_i),\\
F(a,5;q)&=S(a,5)+\sum_{i=0}^a((6-i)\Phi_i+(a-i+1)G_i)+\sum_{i=a+1}^5(6-i)\Phi_i.
\end{aligned}
\]
In the second sum at \(q=4\), \(r_i=i+1\) through \(i=4\) and \(r_5=5\); this exact saturation matters. The resulting power coefficients (ascending, multiplied by120) and least Bernstein coefficients (degree 5 on the interval indicated, multiplied by1200) are:

| \(m,q,c\) | scaled power coefficients | least scaled Bernstein coefficient on [0,3] unless shown |
|---|---|---|
|3,0,\(a\)|2768760,2108970,526185,30270,−3585,0|27687600|
|3,0,5|5196360,1536850,457255,68570,−7795,0|51963600|
|3,4,\(a\)|2768760,2136002,572425,51520,−1945,−402|27687600|
|3,4,5|5473800,511582,154345,225830,−6565,−1272|54738000|
|5,0,\(a\)|2225040,1479000,293280,5100,−3060,0|22250400|
|5,0,5|2561640,259980,323220,63780,−6780,0|25616400|
|5,4,\(a\)|2225040,1471108,278820,−3505,−5460,−363|22250400|
|5,4,5|1892520,−1453962,14715,185430,−4635,−1068|6330000,2731023,4185600 on [0,1],[1,2],[2,3]|
|7,0,\(a\)|2036760,1313970,242865,−570,−3105,0|20367600|
|7,0,5|2214960,143130,260055,54450,−5715,0|22149600|
|7,4,\(a\)|2036760,1305202,226495,−10515,−5815,−367|20367600|
|7,4,5|1631520,−1332768,−11560,152120,−4340,−812|4341600,3665025/4,110626,412800 on [0,1],[1,3/2],[3/2,2],[2,3]|

These are fixed polynomial identities, not signs of candidate physical cutoff vectors. After rescaling to [0,1], the \(j\)th degree-five Bernstein coefficient is the sum of \(t_i\binom ji/\binom5i\) over \(i\le j\) for power coefficients \(t_i\). All displayed minima are positive; even the rare real corner is covered. Together with the genuine positive S at the empty arithmetic band, the endpoint argument gives the theorem.

## 5. Physical rare controls, distinct actual exterior comparabilities

1. **True chain** \((7,15,15,15,95,95,127)\), closed absolute masks \((7,527,1551,3599,7775,15967,32383)\). Width 4 (antichain \(\{3,4,5,e_0\}\); chains \((0,2,5,7,8),(1,4,6,e_4,e_5,e_6),(3,e_1,e_2,e_3),(e_0)\)), \(\Delta9\), degrees \((1,3,3,8,7,9,8,9,9,6,5,5,5,3,3,2)\). The true clocks after \(F\) are \(a=p=2,b=c=5,q=4\), and \(F\) is genuinely the second. This different real parent has the rare original conditional law \(N=51947\), hits \((15096,14888,20570,18109)\), raw **344**; root0 first 35280 \(>2N/3\). Real debts at \(I15,I47,I127\) are \(-48828,-31692,-2394\), respectively, and \(I31,I63\) give \(+5289,+12504\). True stock is retained as in the proof.
2. Replacing the second absolute mask 527 in that chain by 9 makes \(e_0,F\) genuinely incomparable, \(F\) truly misses 1 and 2, while the later literal chronological support still contains each required old point. True \(\Delta9\), width4; the selected actual E \((7,9,15,15,95,95,127)\) has **the identical selected original word set** (the first e0 in E already ensures the extra completed bits), hence also raw344. Its full ambient instead has \(N=100566\), raw100548. No invented ambient comparability. In the chain counterpart, changing the penultimate literal 95 to 127 moves only the true 5 clock one gap earlier (\(q=3\)); direct original \(N=51197,R=2762\), exactly illustrating the neighborhood around the sharp endpoint.
3. True first5 matched chain \((5,15,15,15,95,95,127)\), closed absolute \((5,527,1551,3599,7775,15967,32383)\), width4, \(\Delta9\). Same actual \(a,p,b,c,q\) but distinct original law \(N=58745\), hits \((21894,16255,21615,20335)\), raw3488. Root0 first 42078 \(>2N/3\).

These are direct complete original labeled enumerations, including the whole exact original bank. The residual \(h_3=2\) with \(G=15\), lower other \(G\)'s, and absent mark3 tester are not settled by this work. No negative relaxed vector or fixed negative subgroup is asserted to be a conjecture counterexample.

Independent audit passed the same-E true tie/restoration proof and all fixed polynomial and physical controls.
