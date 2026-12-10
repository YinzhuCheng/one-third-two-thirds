# Width 6: first true crossing, the named 10 in position two

**Scope.** Fixed \(\omega_1=\texttt{LLLULUUU}\), width-six true windows, fixed path \(40\to10\to v_3\to v_4\to v_5\to04\), original weights (5,6,6,6,5), no 00/01/02/03 among the remaining three intervening windows, and original full/adjacent depth capacity. The whole stated first-crossing slot family has a proof with no proof-bearing window sweep. This is not yet every real crossing, every position of 10, or an original-key upgrade for the whole key.

Move slot 3 to index zero and denote the three actual intervals by \([-p,A],[-b,B],[-c,C]\). Real permissible right endpoints are \(0,2,3,4\). At most one is 4 (13), and at most one left depth is two (30/31 once 40 is present); a right endpoint of three has left depth at most one. Let \(s,t,h\) count the three placements below zero, above zero, and at least two. The fixed 10 at zero gives weight \(W=\prod_g(n_g+[g=0])!\). Let \(Q\) be the right shell sum in the question plus the suppressed left shell. Summing the two actual endpoint insertions first gives the exact proxy
\[
\Delta=25Z_1-2B_1=\sum W(4+h)[90-15t-10s-12(8-t)Q].
\]
The merged rectangle count uses center multiplicity 2 and otherwise 1; there are five set partitions of the three labels (singletons, three possible pairs, one triple). Their contributions are signed before taking a bound.

**Shared guard.** In a class with the same set of left-side labels, define \(\Phi_J\) as the joint moment over the remaining nonnegative labels \(J\), excluding the left-shell penalty; define \(\Psi_J\) as its penalty moment with \(z\le B\), and \(\Psi_J^+\) with the extra \(x>B\). Write \(k=\min(p,b)\), \(k'=(k-c)_+\), \(b'=(b-c)_+\). Only-y-left contributes
\[
k'(\Phi_{xz}-\Psi_{xz})+(b'-k')(\Phi_{xz}-\Psi^+_{xz})+(b-b')\Phi_{xz}.
\]
Both \(x,y\) left contribute \((pb+k)\Phi_z-(pb'+k')\Psi_z\); x-only and z-only contribute \(p\Phi_{yz}\), \(c\Phi_{xy}\). The groups with at least two left labels including z are nonnegative: for two such labels the center contribution 560 covers worst total off-center loss \(116+3\cdot145=551\); with three left, the only possible negative occurrence (b=2,p=c=1,y=-2) pays from y=-1's true extra same-slot orders. In particular the same left interval cannot be charged as both entirely overlapping and entirely independent.

For one/two nonempty right shells, this formula gives the following paper lower bounds by the first applicable blank-shell class:

| class | lower bound for \(\Delta\) |
|---|---:|
| first shell empty, \(A=0<B,C\) | 2039 |
| first shell empty, \(B=0<A,C\) | 1299 |
| \(A=B=0<C\) | 3125 |
| last shell empty, \(C=0\), first present | 3368 |
| last shell empty, middle present, \(C>0\) | 3414 |
| last and middle empty, \(C>0\) and first present | 2598 |
| only middle shell empty | 681 |

Finite endpoint permutations are not the signs used in the proof: the applications substitute positive-shell lengths into the shared moment. For example, with only the middle shell empty, \(A\ge B>0,\ C>B\), capacity forces \(B=2\); \(B=3\) would force the two depth-three/right-three options plus 13 where capacity permits at most two. Set \(u=C-2,\ d=A-2,\ k=\min(p,b)\), and \(P=[p>0],U=[b>0]\). On the core \(A=B=2,c=0\), the five terms total
\[
16434-5082u+(5760-432u)p+(2088-1224u)b-(7957+145u)k-(469+145u)pb.
\]
At worst \(u=2\) it remains at least 681 using \(k\le1,\ pb\le2\). Restoring z's real left slot gives a nonnegative correction
\[
c[2088+1055(p+P)+299(b+U)+10116k+2148Up-144Pb-144pb].
\]
Restoring x's \(d\) extra right slots gives
\[
d[6510-339u-(432+132u)b+c(1200+2327U-145b)]-\min(d,u)(339+132b)\ge3837d.
\]
The last term is the genuine extra \(xz\) collision, not a second independent use of that slot. In the last-shell-blank case with first present and middle blank, the stronger only-y-left identity above pays a single full overlap penalty (since \(k'\le1\)); the other terms have nonnegative residual, giving 2598. This is why retaining left intersections matters in addition to disjoint right shells.

**Remaining endpoints.** No shells present is the earlier q=0 central refill: the only possible left-shell penalty is more than paid by the genuine central weight. If all three shells are active, true endpoints in unshifted slots are exactly (5,6,7). The previous direct joint moment gives \(\Delta+63=(1-b)(4098+5268p)+5370(b-k)+4509(pb-k)\ge0\), with \(b\le1\), \(k=\min(p,b)\). This is the only class where the proxy can be negative. It has \(r_5\ge5,\ Z_1\ge3840\), and the paper tail adjustment from putting \(v_5,04\) together at slot 5 beats the proxy loss: \(H_1/Z_1\le B_1/Z_1-10/81<25/2\). All other classes are already strict at the proxy. 

Independent audit only: directly summing actual factorial occupancies gives exact min proxy deficits \(8640,3145,10292,681,-63\) for all-empty, first-empty, last-empty-first-present, only-middle-empty, and all-three-present respectively. The normalized indices span 561 legal ordered triples; metric does not imply any whole original-key promotion, and the finite audit is not the proof of the sign.
