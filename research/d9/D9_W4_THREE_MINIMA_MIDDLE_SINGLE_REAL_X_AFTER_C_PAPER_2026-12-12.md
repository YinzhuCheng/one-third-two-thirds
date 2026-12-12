# Middle c, one real exceptional x after c: fixed score and degree-four moment certificate

Let a,b,c be the original three minima of a genuine D9 poset. In the complete second layer \(\mathcal C\), let d,e be the two actual marks with predecessor set \(\{a\}\), with \(\mathcal C\setminus\uparrow b=\{d,e\}\). Exactly one other actual layer point x is not above c; its full predecessor set is either \(\{b\}\) (private) or \(\{a,b\}\) (shared). All other layer points are genuinely above both b and c. Fix the original induced order \(a,b,d,c,e\), and suppose the original direction on the new pair is \(c<x\); the location of x relative to e is unrestricted. Then in the entire original law,
\[
\Pr(d<b)+5\Pr(c<d)+4\Pr(e<c)>10/3.
\]
The same three original comparisons suffice in both predecessor types; no additional x comparison is needed in this reference direction. This does not assert anything about more than one exceptional x. The proof gives a degree-four symbolic coefficient certificate rather than a sign test over any actual rank or source bank; the project proof grade awaits independent review.

## The true signed moment with x retained jointly

Delete the six names and keep the complete true retained order, with actual cutoffs \(A,B,C,D,E,X\) at first true retained successors or at the real endpoint 1. For fixed cutoffs the five earlier marks have intervals \(a\in[0,A],b\in[0,B],c\in[0,C],d\in[a,D],e\in[a,E]\). The allowed x interval is \([b,X]\) in private case and \([\max(a,b),X]\) in shared case. No retained predecessor of any mark is missing. Thus \(A\le D,E\), \(B\le X\), and \(A\le X\) in the shared case. As each real retained point lies above either d, e, x, or a true second-layer point above b,c, the real first retained coordinate \(\xi\) satisfies
\[
\min(B,D,E)=\xi=\min(C,D,E,X).
\]
Rank bounds are \(B,D,E\le6\), \(C\le5\), and \(X\le6\) private, \(X\le7\) shared. They count other marked incomparabilities: respectively 4,5,4 or3. The rank of the endpoint 1 is its real index \(M+1\); if there are no retained names every cutoff is 1. In the following, a b/c/d/e/x letter in a cutoff-order diagram denotes its numerical cutoff, not its original order or rank in a linear extension.

If \(E\le D\), then conditional on a and the true external domain, \(\Pr(e<c)\ge\Pr(d<c)\); even after integrating b,x this gives weighted score at least \(5-\Pr(d<c)\ge4\). Otherwise assume \(D\le E\). Put
\[
L_0=BX-B^2/2,\qquad M(t)=t^2/2-(t-B)_+^2/2,\qquad L(t)=L_0-\epsilon M(t)
\]
with \(\epsilon=0\) private, \(\epsilon=1\) shared. Indeed \(L(t)\) is the exact b,x mass at a=t, integrating \(\min(B,x)\) from 0 or t to X. The actual numerator of \(d<b\) is **identical in both types**: when \(d<b<x\), a<d already ensures \(a<x\). It is
\[
N_{db}=C\int_0^{\min(A,B,D)}(E-t)
 \int_t^{\min(B,D)}(B-s)\bigl(X-(B+s)/2\bigr)\,ds\,dt .
\]
Set \(J_U(t)=(C-t)_+^2-(C-U)_+^2\) on \(0\le t\le A\le U\), for \(U=D,E\); when \(t>C\) both terms vanish. The true signed integral of \(3([d<b]+5[c<d]+4[e<c])-10\) is the homogeneous degree-six polynomial, piecewise by cutoff order,
\[
P=3N_{db}+\int_0^A L(t)
 \left(5C(D-t)(E-t)-\tfrac{15}{2}(E-t)J_D(t)+6(D-t)J_E(t)\right)\,dt .
\tag{1}
\]
This identity integrates all allowed same-slot orders with actual uniform coordinate volume, not one independently chosen order of marked points. In particular all signed terms use the same true x weight.

## Structural reduction of the exact coefficient problem

In the remaining \(D\le E\) case the simultaneous first-coordinate identities leave three ordered cones, including boundaries and ties:
1. **\(D=\xi\)**, hence \(A=D=\xi\). Use D as first cutoff; other roles B,C,E,X sorted subject only to \(B\le X\) after D. Twelve orders.
2. **\(B=C=\xi\)**. Use B as first cutoff, coalesce C there, and order A,D,E,X subject to \(A\le D\le E\), and \(A\le X\) if shared. Four private orders, three shared.
3. **\(B=X=\xi\)**. Coalesce X with first B. With private x, order A,C,D,E subject to \(A\le D\le E\). With shared x, \(A=B=X=\xi\), so order only C,D,E subject to \(D\le E\). Four and three orders respectively.

These are just numerical **role orders** used for a linear signed integral; they do not change the scoring. They are exhaustive: if D is not at \(\xi\), neither is E, so B must be there, and either C or X must be there. Any ties can be ordered as specified, since all formula branches agree on equality.

In each order shape use unnormalized Gamma increments \(U_0,U_1,\ldots,U_\ell\), shapes \(1,g_1,\ldots,g_\ell\) for actual rank gaps, and an independent leftover after the final relevant cutoff. Evaluate (1) with these unnormalized partial sums. Its expectation differs from the normalized Dirichlet integral by one positive radial sixth moment; extra zero-shape blocks are simply zero. In each cone (1) has a factor \(U_0^2\): in cone 1 the genuine t integration and factor D−t (or \(J_D=(D-t)(2C-D-t)\)) both supply it, and the inner d<b integration is bounded above by \(\xi\); in cone 2 both B and C equal \(\xi\), and \(J_D,J_E\) vanish above \(\xi\) with \(O(\xi^2)\) polynomial factor below; in cone 3 the genuine x mass is proportional to \(\xi^2\) in the private case and also after \(t=\xi u\) in shared case. The nested d<b integral has both upper ranks at most \(\xi\) in cones 2/3. Therefore the expected value F is a polynomial of total degree at most four in the rank gaps.

If all cutoffs are at ranks at most six, \(\sum g_i\le5\); if the largest role in the chosen order is C, improve to 4. The only remaining case is shared x at actual rank seven, necessarily unique last role X. In this case substitute its last gap \(g_\ell=6-\sum_{i<\ell}g_i\) and use gap budget 5 on the remaining roles, or 4 when C is the next-to-last role. This is an exact rank relation in the same polynomial F, not a new outer density.

## Uniform degree-four coefficient test and exact arithmetic bounds

This useful abstract identity evaluates the same polynomial throughout any nonnegative integer simplex without testing a cutoff grid. Expand \(F(g)=\sum_{\alpha} f_\alpha\prod_i\binom{g_i}{\alpha_i}\) with \(|\alpha|\le4\). If \(\sum_i g_i\le N,\ N=4\) or 5, take an urn with groups of those sizes and an unused slack group of size \(N-\sum_i g_i\). Draw **four** without replacement and denote the counts from real gaps by \(j_i\). Then, with \(s=|\alpha|\), the expectation of \(\prod_i\binom{j_i}{\alpha_i}\) is exactly \(\frac{\binom4s}{\binom Ns}\prod_i\binom{g_i}{\alpha_i}\), by counting inclusion of \(s\) specified distinct positions. Thus F is the expectation of the explicit degree-four coefficient
\[
\beta(j)=\sum_{|\alpha|\le4} f_\alpha
 \frac{\binom N{|\alpha|}}{\binom4{|\alpha|}}\prod_i\binom{j_i}{\alpha_i},\qquad |j|\le4.
\tag{2}
\]
This is a positivity basis for the common rank constraint, not any sampling assertion about the original P.

The following exact minima of \(4\beta(j)\) suffice. Each cell takes the minimum across the described role orders in that cone and the degree-four coefficient indices; a dash means the true shape is unavailable.
\[
\begin{array}{c|rrr}
{\rm regime}&D=\xi&B=C=\xi&B=X=\xi\\\hline
{\rm private},\ \max{\rm rank}\le6&118&2148&618\\
{\rm shared},\ \max{\rm rank}\le6&134&1944&634\\
{\rm shared},\ X{\rm\ true\ rank\ }7&379&6744&-
\end{array}
\]
For independent arithmetic reproduction the full exact extraction is specified below. It uses only polynomials up to degree six, fixed role-order comparisons, and degree-four symbolic coefficients. It does not test a bank of integer cutoff vectors or posets.

1. Replace a cutoff of order position m (first is 0) with \(U_0+\cdots+U_m\); coalesced cutoffs have the same prefix. Evaluate \(N_{db}\) in (1) by integrating the inner polynomial \((B-s)(X-(B+s)/2)\) between t and the earlier B,D, and then multiplying by \(C(E-t)\) before the outer integration.
2. For the rest of (1), write \(J_U(t)\) below \(C\) as \(C^2-2Ct+t^2-(C-U)_+^2\), choosing the plus branch only from the current role order. It is zero above \(C\). Split the actual polynomial integration at B (for M) and C (for J), if these precede A. Evaluate each monomial \(t^j\) on \([L,R]\) as \((R^{j+1}-L^{j+1})/(j+1)\).
3. In the resulting degree-six homogeneous polynomial, replace \(U_0^r\) by \(r!\) and each \(U_i^r,\ i>0\), by the actual rising factorial \(g_i(g_i+1)\cdots(g_i+r-1)\) (r=0 gives 1). In a rank-seven row do the specified last-gap substitution first in F. To obtain Newton coefficients one may then use the explicit formula
\[
f_\alpha=\sum_{0\le u\le\alpha}(-1)^{|\alpha|-|u|}\prod_i\binom{\alpha_i}{u_i}\,F(u).
\]
Here the bounded index u is a **coefficient extraction** for degree ≤4, not a sample of true windows. Equivalently, absent the affine substitution, directly replace each rising factorial of degree r by \(\sum_{v=1}^r r!\binom{r-1}{v-1}\binom{g_i}{v}\).
4. Use (2). As a check the common all-cutoffs-tied constant before multiplying by four is 537 in the private case and 486 in the shared case. In the first cone ordered \(D,B,C,E,X\), the minimum private degree-four coefficient is \(59/2\); the corresponding shared rank-seven boundary gives \(379/4\) after its exact last-gap elimination. Both minima and the extraction keep the actual X weight, not a best separate private/shared proxy.

Every coefficient lower bound is strictly positive, so (2) proves (1) positive for the entire corresponding real retained family. Restoring the original Dirichlet normalization and summing actual retained weights gives the fixed weighted-score inequality. There is no stage in which a different real comparison is chosen for different words. Source mapping and the project categorization of fixed symbolic arithmetic remain separate from this sign proof.

## Independent review and a common symbolic degree elevation

Independent review rederived the exact common six-degree moment, including the distinct true lower endpoints for x with predecessors {b} or {a,b}. The three first-gap squares come from genuine equality of first cutoff coordinates, not an additional assumption about the original poset. Division by that square leaves a fixed rank polynomial of degree at most four.

In the subcases displayed with four abstract draws in the initial coefficient table, one can use the same five-ball, four-draw coefficient basis as in the remaining subcases. This admits more abstract coefficient points than the original cutoff box, and still yields strict positivity, without signing each original rank tuple. The additional minimum coefficients on the (4\beta) scale are 968 (private x, C actually last), 964 (shared x, C actually last) and 2304 (shared true X rank 7, C penultimate). The common unnormalized Gamma strict lower bound (F\ge59/2) remains valid. Thus the supporting sign checks are fixed-degree polynomial coefficients, not a cutoff-profile verification. The original named three inverse comparisons stay fixed at weights 1,5,4.

## Exact source alignment

Use the same pinned original `minima/coverage.json` and normalization in the [c-first proof](D9_W4_THREE_MINIMA_DOUBLE_PRIVATE_FIXED_ABCDE_PAPER_2026-12-12.md). Exactly 28 complete normalized keys (56 aliases) remain in the b-qualified c-middle gate after removing c-first 80, c-last 32, common support middle 17 and true x-before-c middle 15. All 28 have just one actual x outside c and original c before x, with no partially covered key or multiple-x case. There are 14 keys with literal d<c<e<x and 14 with d<c<x<e; each of these splits 7/7 according to x's true full predecessor set. The aggregate sorted comma-numeric LF digest is `5f74dd4d061cba87a61c9aceef8c606b35071c6a18e144da6a5d3ee1d3d4ef1b`. The source alias check does not select new edge weights. This closes the exact 172-key b-qualified true dual-private child entrance, but does not cover the c-only or one-private-child entrances.
