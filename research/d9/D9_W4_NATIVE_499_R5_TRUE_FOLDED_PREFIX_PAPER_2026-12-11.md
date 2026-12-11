# Native width-four #499 r5: sum the true holes of 6, then pay the same rank prefix

**Scope.** The original mode-0 reference is \(\texttt{012346587}\), raw index weights \(\texttt{8:4,9:4,15:1}\), original core masks \((0,0,1,1,7,7,7,23,55)\). On its true width-four entrance the paid sum is \(4[6<4]+4[5<6]+[7<8]\); use three times that sum minus 9 on each actual word. For every original fixed exterior this score has a strictly positive sum. The proof below replaces the r5 dependence on the shared 5,124-profile sign kernel across **all** genuine \(e=1,\ldots,6\). It proves neither a new reference nor the other references of #499.

## True scope and folded hole score

Use the [source and nominally ranked generator](./D9_W4_NATIVE_499_SEVEN_REFERENCES_SHARED_KERNELS_2026-12-11.md#one-rank-generator-for-both-kernels), including the real \(4<8\), \(4<7\), \(5<8\). Keep the entire actual exterior, one of the genuine 012 orders and the real insertion of 3 fixed. The effective lengths in roof order \(4,5,7,8,6\) are \(a,b,c,d,e\), with \(a,b,c\le7,d\le8,e\le6,a\le c,\max(a,b)\le d\), all positive for a nonempty completion. The actual one-slot change when 3 is placed after the latest 012 is already part of these lengths. No length is selected independently of that real scaffold.

Fix initial slots \(i,j\) of labels 4,7 with \(0\le i<a,\ i\le j<c\), and actual insertion rank \(i<t<D\) for 8, where \(D=d+[i<d]+[j<d]\). For the real slot \(r\) of 5, put
\[
 E=e+[i<e]+[j<e],\quad n=\min(b+[i<b]+[j<b],t+1),\quad
 \delta=[t<E],\quad L_0=E+\delta,\quad L_r=L_0+[r<E].
\]
Then \(0\le r<n\le9\) and the actual insertion positions for 6 are \(0\le z<L_r\), one per real named completion. The comparison \([7<8]\) is \(Q=[t\ge j+2]\). The sum of the original score over all true \(z\) at this \(r\), divided by 3, is
\[
 (1+Q)L_r+4\bigl(\min(L_r,i+[r\le i]+1)-\min(L_r,r+1)\bigr).
\]
Indeed \([6<4]+[5<6]=1+[z\le i+[r\le i]]-[z\le r]\), and both counts use the same actual \(z\)'s. If \(L_0\le i+1\) each \(r\)-sum is strictly positive: \(r\le i\) has no negative interval, and when \(r>i\) necessarily \(r\ge E\), so \(z<L_0\le i+1\). If \(L_0\ge i+2\), summing over \(r\) gives a folded score \(G\), in original score units:
\[
 G/3=(1+Q)(n(E+\delta)+m)
 +4\{(i+1)n+\min(n,i+1)-m(m+1)/2-(n-m)(E+\delta)\},\qquad m=\min(n,E).
 \tag{1}
\]
The last two terms in braces are exactly the sum of \(\min(L_r,r+1)\), with the real extra 6 hole granted only to \(r<E\).

For later reproducibility, \(G/3\) is concave as a function of the integer \(n\ge i+1\): a downward quadratic up to \(E\), then affine, with a slope decrease \(1+Q+4\delta\) at the seam. For \(i=0\) one always has \(n\ge2\) from the actual \(b+[0<b]+[j<b]\) and \(t\ge1\). At \(i=1\), \(n=1\) is individually positive. Thus the lower endpoint and \(\min(9,t+1)\) suffice for the small-\(i\) folded bound. On \(E\ge n\) the expression is affine increasing in \(E\) within the \(\delta\)-fixed band; on \(E<n\) it equals
\[
 2E^2+(Q-1+4\delta)E+n(4(i+1)+(Q-3)(E+\delta))+4\min(n,i+1).
\]
Paying on a true \(j\) prefix is possible: for each fixed actual \(i,t\), \(t<D\) restricts \(j\) to an initial interval from \(i\), never an arbitrary subset. A debt with \(j\ge t-1\) requires *all* its earlier true donors \(i\le j\le t-2\). Moreover \(j\le6\) and \(t\le9\).

## Deep \(6\) holes: \(e\ge4\)

For \(i\ge2\), handle \(L_0\le i+1\) as above. Otherwise \(E\ge5\) (if \(E=4\) then \(e=4,i,j\ge4\)). Bound (1) by \(i=2,Q=0\). For \(n\le2\) there is no negative interval. For \(3\le n\le E\) it is at least \(n(E+\delta+11-2n)+12>0\). With \(n>E\), the lower expression \(2E^2-E+12+n(12-3E)+\delta(4E-3n)\) decreases with \(n\); at \(n=9\) it is \(2(E-7)^2+22+\delta(4E-27)\ge15\). Thus each such \(i,j,t\) block is positive.

For \(i=0,1\), use (1), \(5\le E\le8\), and \(\delta=[t<E]\). The endpoint rule above (split at \(E=t\) and \(E=n\)) gives the following lower envelopes in actual score units:
 
| \(i\) | \(Q\) | \(t\) interval | lower envelope |
|---:|---:|---|---|
| 0 | 0 | 1–7 | \(42,39,24,-3,-51,-84,-126\) |
| 0 | 1 | 2–9 | \(84,84,84,54,36,18,0,0\) |
| 1 | 0 | 2–7 | \(45,45,45,33,12,-18\) |
| 1 | 1 | 3–9 | \(66,66,60,60,60,60,60\) |

For \(i=0,t=4,5,6\), the \(t-1\) early donors each earn at least \(84,54,36\), respectively, and at most \(8-t\) later rows owe the listed charge. The smallest net is \(5\cdot36-2\cdot84=12\). At \(t=7\), the first four actual early donors \(j=0,\ldots,3\) necessarily have \(E\ge6\) (since \(e\ge4\)); using that stronger \(E\) floor in (1) they each give 36, the next two give 18 each, and the sole possible \(j=6\) owes at most 126. At \(t\ge8\) there is no late debt and the actual first row \(j=0\), with \(E\ge6\), gives at least 12. For \(i=1\) the only possible negative row is \(t=7,j=6\); the necessary actual \(j=1\) donor gives at least 60. All nonempty real prefixes are positive. These are ordinal interval envelopes, not any of the old length-profile signs.

## Shallow \(6\) holes: \(e=1,2,3\)

If \(i\ge2\), the case \(i\ge e\) again has \(L_0\le i+1\). The sole alternative \(i=2,e=3\) has \(E=4,5\); formula (1) is positive, directly when \(n\le E\), and when \(n>E\) use \(\delta=0\) since \(n\le t+1\), and the same \(i=2\) polynomial above. If \(i=1,e=1\) the small-\(L_0\) case applies. For \(i=1,e=2,3\), when \(n\le E\) the \(Q=0\) folded bound is positive as \(E\le5\). For \(n>E\), again \(\delta=0\); \(E=3,4\) gives respectively \(23-n,36-4n\) as lower bounds on \(G/3\). If \(E=5\), both \(j<e=3\) and \(i=1\); \(Q=0\) would give \(t\le j+1\le3\), hence \(n\le4\), impossible. With \(Q=1\), \(58-2n>0\).

At \(i=0\), split the true \(j\)'s at \(j=e\); the small \(j\)'s have \(E=e+2\), the others \(E=e+1\). For \(Q=1\), (1) is nonnegative: if \(n\le E\), the bound is \(2n(E+\delta+2-n)+4\); if \(n>E\) then \(\delta=0\) and it is \(2E^2+4+n(4-2E)\ge0\) for \(2\le E\le5,n\le9\). For \(Q=0,j<e\), \(n\le t+1\le j+2\le e+1\), so (1) is positive. For \(Q=0,j\ge e\), it is nonnegative at \(n\le E\), and otherwise its value is \(2E^2-E+4+n(4-3E)\) divided as in (1), decreasing in \(n\). Thus only the following debts need payment. Each tuple is \((t,\text{lower late row},\text{lower early }j<e,\text{lower early }j\ge e)\), evaluated from (1) at the real endpoint bounds, in original score units:
 
| \(e\) | Only potentially owing time blocks |
|---:|---|
| 1 | \((5,-6,30,36),(6,-12,24,36),(7,-18,18,36)\) |
| 2 | \((3,-3,72,42),(4,-18,48,36),(5,-33,36,30),(6,-48,24,24),(7,-63,12,18)\) |
| 3 | \((4,-24,84,48),(5,-48,54,36),(6,-72,36,24),(7,-96,18,12)\) |

If any late row exists, the \(t-1\) actual early rows must exist, of which \(\min(e,t-1)\) have \(j<e\); there are at most \(8-t\) late rows. This pays all listed debts except possibly \((e,i,t)=(3,0,7)\), where the total may owe at most 6. For that debt the actual row \(j=6\) must be present; it and all its early donors also exist at the genuinely earlier \(t=6\), by the same \(t<D\). The true \(t=6\) group pays its own debts first and still has at least \(3(36)+2(24)-2(72)=12\); six of these points pay the \(t=7\) deficit. There is at most one such borrowing per fixed original scaffold and \(i=0\). No other \(t\) group uses that reserve.

For any nonempty original scaffold the real \(i=j=0,t=1\) is available, since the effective lengths are positive and \(D=d+2\). It is strictly positive at every \(e\) and never used for the sole shallow borrowing. This proves strict positivity on the same whole original score without replaying the r5 5,124-profile sign list. Any scaffold with no roof completion is omitted. Summing over the actual scaffold and exterior words uses the original inequalities and weighting verbatim.
