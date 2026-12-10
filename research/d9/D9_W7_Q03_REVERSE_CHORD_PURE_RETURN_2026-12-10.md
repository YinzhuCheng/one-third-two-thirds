# W7 Q03: keep the reverse far segment; pay the second book by pure return

This note uses the original Q03 true two-book wing-placement model, not a claim about whole normalized keys. There is one pure far label \(f\) in the left split wing, in addition to a near group \(N\) and opposite group \(Q\); the two mixed labels are in one true near gap. The path is fixed with end weights 6 and other weights 7. We consider the difficult internal orientation: actual endpoints \(N\to Q\), and internal segment \(u\to f\to v\) with \(u\in Q,v\in N\). This segment cannot touch an endpoint. We do not concern the separate far-at-endpoint question.

## Score comparison without changing the mass

For the first book, use independent unit exponential gap variables \(c,x,y,z\) for center, near, opposite and far. Each actual window contributes \(c+d_i y_{\gamma_i}\) to the density. For each group take a weighted median of its actual depths, with weights 6 for path endpoints and 7 otherwise. It can be taken as an actual fixed label since the outside probability \(d x/(c+d x)\) (or use \(y\)) is increasing in depth. Let \(u_0,v_0\) be the two median depths, and \(a,b\) their conditional outside probabilities. Integrate the singleton far variable exactly: its density factor is \(c+d_f\), and its conditional outside probability is \(p=d_f/(c+d_f)\).

Replace probabilities only in the score of the six non-far labels. Changing one label's outside probability changes the path score by at most its actual maximum incident weight times the change: its incoming and outgoing derivatives have opposite signs and are each bounded in magnitude by the respective edge weight. Let \(\mathcal E\) be any pointwise upper bound for the resulting total median error. For example one may integrate the smaller of the two cumulative weights across each group's conditional probability range, and use the elementary range bound \((\sqrt{d_{\max}/d_{\min}}-1)/(\sqrt{d_{\max}/d_{\min}}+1)\).

After replacement the two pieces each have endpoints \(N\to Q\), so together cost at most \(14(a+b-ab)\); each endpoint discount only lowers this bound. The original reverse pair costs exactly \(-7(1-p)(a+b)\), not zero. Hence the median score is bounded by \(7F\), where
\[
F=(1+p)(a+b)-2ab .
\]
Keep the seven original factors in the density. Clear the true factors for the far label and both median labels, then expand the other four factors as nonnegative monomials. On one monomial the independent Gamma means \(A,B,C\) have \(A+B+C=7\) and \(1\le A\le5\). With \(P=u_0 B,Q'=v_0 C\) and \(d=d_f\), the mass and the numerator of \(F\) on the monomial, divided by its common mass, are respectively
\[
L=A(A+1)(A+2+d)+A(A+1+d)(P+Q')+(A+d)PQ',
\quad U=A(A+1+2d)(P+Q')+2dPQ'.
\]
For \(d=2\),
\[
4L-3U=4A(A+1)(A+4)+A(A-3)(P+Q')+4(A-1)PQ'>0.
\]
For \(d=3\),
\[
3L-2U=3A(A+1)(A+5)+A(A-2)(P+Q')+3(A-1)PQ'>0.
\]
The only negative linear terms are at \(A=1,2\) in the first expression and at \(A=1\) in the second, covered by \(P+Q'\le3(7-A)\). Consequently \(H_0/Z_0\le 7c_d+\mathcal E\) with \(c_2=4/3,c_3=3/2\).

## Do not require the extra component to pass alone

Write \(Z_+\) for the first-book mass of all five pure labels staying outside, so the second book is the first book plus this component. In the extra component with both mixed labels initially outside, the same reverse pair cancels and the two forward pieces score at most 14. Moving either mixed label to the center costs at most its actual maximum edge weight 7. Their expected number in center is at most \(4/7\): with \(t\ge1\) the pure same-gap count plus one, the four relative weights are \(1,\alpha,\beta,\chi\), with \(\alpha=d_1t/2,\ \beta=d_2t/2,\ \chi=d_1d_2t(t+1)/2\). Since \(d_1,d_2\ge2\), \(4\chi-3(\alpha+\beta)-10\ge 8t^2+2t-10\ge0\). This gives \(H_+/Z_+\le18\), not an individual passing threshold.

For each state with all pure labels outside, hold the mixed states fixed. Return \(k\in\{0,1,2\}\) of the four non-far pure labels to the actual center, with or without the far pure singleton. These state sets are disjoint: the mixed states and missing pure names are recoverable. Write \((n)_k=n(n-1)\cdots(n-k+1)\). With \(r\) mixed labels at center and \(n_g\) labels originally in each non-far outside gap, a set of \(k\) returned names changes the factorial weights by at least
\[
(r+1)^{\overline k}\Big/(3^k\prod_g(n_g)_{k_g})\ \ge\ k!/(3^k(6)_k).
\]
Returning the far singleton too adds a factor at least \((k+1)/d\). Therefore
\[
Z_0/Z_+\ \ge\ B_d:=1+1/d+(2/9)(1+2/d)+(2/45)(1+3/d).
\]
No exact placement or path table is used.

## Result and limit

Both books strictly pass whenever
\[
7c_d+\mathcal E+\frac{18-40/3}{B_d}<40/3 .
\]
In particular this covers both groups homogeneous in actual depth, for either far depth. For \(d=2\) it further covers any \(\mathcal E\le6(2-\sqrt 3)\), including one heterogeneous group consisting of the path endpoint and one other label, with the other group homogeneous. The comparison does not claim all heterogeneous groups. It retains the true signed reverse segment and accounts for extra-component deficits by a mass comparison rather than assuming componentwise positivity.
