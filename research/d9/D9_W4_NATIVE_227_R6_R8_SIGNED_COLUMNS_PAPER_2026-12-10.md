# D9 W4: eliminate the signed-roof checks for #227 r6/r8

This is a proof-grade replacement for the two original mode-0 references, not an exact-width denominator claim. The source binding, marked deadlines, fixed early tape decomposition and legal late-3 repair are those of [the checked r6/r8 guard](./D9_W4_NATIVE_227_R6_SIGNED_ROOF_GUARD_2026-12-10.md). In particular, do not impose mode-1 terminal exhaustion. The r6 score is \(3(N_{46}+N_{65})-2N\); swapping actual names 5 and 6 **with all external incidences** transports it to r8. The original canonical entrance need not be invariant under an arbitrary rename.

## Signed columns over actual chain holes

For actual \(4<7\) insertions \(0\le i<a,\ i\le j<d\) put \(k=i+1\), \(B=b+[i<b]+[j<b]\), \(C=c+[i<c]+[j<c]\), \(D=\min(B,C)\). The true mass is \(N=BC+D\), and the paid counts are \(B(C-k)_++(D-k)_+\) and \(D(2B-D+1)/2\). Write \(K\) for the resulting signed score of this hole, \(R\) for the sum of \(K\). Thus
\[
 K=\begin{cases}
 C(B-\tfrac12-\tfrac32 C)+3(B+1)(C-k)_+,& B\ge C,\\
 B(\tfrac32 B-\tfrac12-2C)+3B(C-k)_++3(B-k)_+,& B\le C.
 \end{cases}
\]
The shared-hole mass was not discarded.

**If \(b\ge c\)**, fix the genuine column \(j\). For \(j<c\), \(C=c+2,B=b+2\), so the first \(n\le c\) terms sum to at least \(n(C+1)(5C-3(n+1))/2>0\) by comparison with \(B=C\). For \(j\ge c\), the same calculation applies to the early \(i<c\) part with \(C=c+1\). Whenever a late term exists, the early part has exactly \(c\) terms and pays at least \(c(c+1)(c+2)\). The at most \(8-c\) late terms have debt at most \(c(c+1)/2\) each. This pays when \(c\ge2\); when \(c=1<b\), the late terms themselves are nonnegative. At \(b=c=1\) the first column pays 18 and the additional exact \(j\)-column pays at least \(6-j\) for \(j\ge1\); any prefix of those columns is nonnegative because \(d\le8\). Since the first column pays at least 18 also elsewhere in this case, \(R\ge18\). On the shifted caps \((a+1,b+1,c+1,d+1)\) of the early baseline, the three genuine holes \((0,0),(0,1),(1,1)\) pay at least \(35,35,20\) as \(B\ge C\ge4\); their first two columns have no other terms and the rest are positive. Hence \(R^+\ge90\) and \(5R+3R^+\ge360\).

**If \(b<c\)**, then \(b\le6\). In every \(i<b\) row both positive parts are unclipped. Here \(K=B(C+3B/2-1/2-3k)+3(B-k)>0\), since \(k\le b, B\ge b+1,C\ge b+2\). For \(b\le i<c\) it is \(b(C+3b/2-1/2-3(i+1))\) with \(C=c+2\) for \(j<c\) and \(C=c+1\) thereafter. Each retained term falls by \(3b\) when moving to the next such row, and the deleted \(j=i\) was maximal in its row. Hence row sums, once nonpositive, cannot return to positive. For \(i\ge c\) every term is the same negative value \(b(3b-1-4c)/2\). The minimum over any admissible interval of \(a\) is therefore an endpoint.

On the diagonal \(F(d)=R(d,b,c,d)\), increments are actual full column sums. They are positive for \(j<b\). For \(b\le j<c\), write \(r=c-b,s=j+1-b\). The doubled increment is \(2b(b+1)(c+3)+bs(2r-b-3s)\); this concave quadratic starts positive at zero, so only a positive-to-negative crossing is possible. For \(j\ge c\), the doubled increment is \(b(c+2)(3b+2-c)+(j-c+1)b(3b-1-4c)\), decreasing in \(j\). Thus the minimum in each of these two intervals for \(F\) occurs at an endpoint. Summing these expressions gives, with \(x=c-3\),
\[
 F(c)=\tfrac34 b(b+1)(c+2)(c+3),\quad
 F(7)=\tfrac b2(135b-105+16x+15x^2-x^3),\quad
 F(8)=\tfrac b2(165b-175+3x+18x^2-x^3).
\]
The first correction in \(x\) is nonnegative on the actual integers \(-1,\ldots,4\); the second is zero at 0, 16 at \(-1\), and greater than 10 at \(1,\ldots,4\). Consequently the only negative diagonal is \(F(8)=-5\) at \(b=1,c=3\). The last row there equals \(-5\), hence \(R(7,1,3,8)=0\); all earlier partial sums are positive by the row sign property and the strictly negative final rows. The other endpoint \(a=1\) is positive, so this is the unique zero and \((8,1,3,8)\) the unique negative in the entire roof bound.

On baseline caps (\(a,d\le7;\ b,c\le6\)) the previous endpoints give \(R\ge15\): the first column is at least 21, \(F(c)\ge30\), and \(F(7)\ge15\). On the shifted baseline with \(a',d'\ge2,\ b'\ge2,\ c'\ge3\), reduce \(a'\) to 2 or \(d'\). For \(a'=2\), all rows are positive, and the first three actual holes pay at least \(39,39,24\) at \(B\ge4,C\ge5\); these also bound \(F(2)\). The other diagonal endpoints are bounded by \(F(c')\ge135,\ F(8)\ge155\). Thus \(R^+\ge102\) here, and \(5R+3R^+-15\ge366\).

Finally, the only negative roof can occur in the two literal late-3 situations described in the source-bound guard, with the same true exterior, \(h_4=h_7=6,h_5=0\), and \((h_6,g_3)=(1,1)\) or \((2,3)\). Move unscored 3 just before the last among 0,1,2, after its predecessor 0, leaving all other marks and the exterior fixed. Each real donor has score \(+15\); at most three \(-5\) charges are possible for the fixed exterior. The reserve was already deducted above, and none is needed when \(b\ge c\). This retains the true mode-0 proof for all exterior words and gives the sharp lower bound **360**, attained by the bare marked core. The original 1,764 roof profiles and 1,008 baselines are no longer needed as finite sign checks for this pair.
