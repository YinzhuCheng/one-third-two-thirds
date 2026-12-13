# One or more genuine later blockers: a common fixed head score

In the following subfamily a later upper cutoff for \(J\) need not be forced equal to that of \(Y\). Let \(P\) have the four true heads \(a,b,u,v\), where \(a,b\) are minimal and \(D(u)=D(v)=\{a\}\). A true ideal consists of those heads and a real roof \(H\); every roof label is above \(b,u\) and incomparable with \(v\); \(H\) has exactly two minimal roots \(\rho,\sigma\), each with complete predecessors \(\{a,b,u\}\). The four further labels have full predecessor sets
\[
\begin{aligned}
D(X)&=\{a,b,v\},\qquad D(Y)=\{a,b,u,v,X\},\\
D(Z)&=\{a,b,u,v,\rho\},\qquad
D(J)=\{a,b,u,v,\rho,X,Z\}
       \quad\text{or}\quad \{a,b,u,v,\rho,\sigma,X,Z\}.
\end{aligned}
\]
In particular \(Y\parallel J\). Every other actual outside element is above \(X,Y,Z\), but need not be above \(J\). Their own internal order and their true additional roof predecessors are unrestricted. No other named element sits in the ideal, so \(J\) does not precede any roof label.

**D9 statement.** If \(|H|\le7\), then the single fixed \(7:1\) comparison is strictly positive:
\[
7P(u\prec b)+P(v\prec u)>8/3 .
\]
**D11 extension.** If \(|H|\le9\), then the single fixed \(10:1\) comparison satisfies
\[
10P(u\prec b)+P(v\prec u)>11/3 .
\]
The roof-size bounds follow from the respective degree bounds under these exact hypotheses, since \(v\) is incomparable with \(b,u\) and every roof element. Both inequalities are for the uniformly random original extension. They exclude a strict-majority reference \(b\prec u\prec v\) in this structural family, not the conjecture in every poset of the corresponding degree.

## Split on a single true first outside element

Remove \(a,b,u,v,X,Y,Z,J\) and hold one actual order on \(H\) and the other exterior elements. Let \(K\) be the first such nonroof exterior element, or use the terminal boundary if none exists. Every one of these exterior elements genuinely follows \(X,Y,Z\), so all of those three marks, and the heads, precede \(K\). Let \(n\) be the count of true roof letters before \(K\) (all before the endpoint if none exists), and \(p\) the actual rank of \(\rho\) in this prefix. Necessarily \(1\le p\le n\) in a nonempty fiber.

There are two disjoint ways to fill the word: \(J\prec K\) or \(K\prec J\). The fixed coefficients do not change between them. In the first case \(K\), and then all held nonroof labels, are after \(X,Y,Z,J\) on this held word. In the second case, the number of positions for \(J\) later than \(K\) depends only on the actual retained word and on its genuine roof predecessors and successors. It does not depend on the restored head or \(X,Y,Z\) order, because all their predecessors relevant to \(J\), including \(X,Z\), are already before \(K\). This number is allowed to be zero.

## The late \(J\) sector is positive per retained word

Hold the number \(e\in\{0,\ldots,n\}\) of roofs before \(v\), so there are \(m=n-e+1\) common available gaps for \(X,Y,Z\) and \(a_0=(p-e)_+\) compulsory gaps before \(Z\). Put \(L=n+1-p\). At fixed legal gap of \(Z\), the actual number of ways to restore \(X<Y\) is \(\binom{m+2}{2}\): the named \(Z\) supplies one extra slot, and the two labels can share a slot in their genuine order. Thus \(F_e=(m-a_0)\binom{m+2}{2}\). At \(e=0\) three of the eight head orders each provide one additional earlier slot for \(X\), with a still freely restored \(Y\); their additional count is \(E_0=L(n+2)\). The four-head enumeration of the common-cutoff theorem gives the same scaled score
\[
(k+4)F_0-3(k-2)E_0-3\sum_{e=1}^nF_e.
\]
For \(e\le p\), \(m-a_0=L\); for \(e>p\), \(F_e=3\binom{m+2}{3}\). The two binomial sums, divided by \(L\), therefore give the exact score
\[
\frac{(n+2)\big((n-3)(k-n-3)+12\big)}2
+\frac{(L+1)(L+2)(L+3)}8 .
\]
At \(k=7,n\le7\), the first term is \((n+2)n(7-n)/2\), nonnegative. At \(k=10,n\le9\) it is again nonnegative: \(n=1\) gives zero, \(n=2\) gives a positive term, and for \(3\le n\le9\) concavity of \((n-3)(7-n)+12\) gives its minimum at an endpoint. The second term is strictly positive in every case. Multiplying by the true count of later \(J\) positions proves the claim in this sector.

## The early \(J\) sector uses the same increased weight

The early sector is exactly the extensions of the auxiliary poset obtained by adding \(J<C\) for every other true nonroof exterior label \(C\). This adds no constraints inside the retained roof or on predecessors of \(X,Y,Z,J\), and all of its old extensions are precisely the original (J\)-early words. Apply the existing equal-upper-cutoff theorem to this region, with its own actual mass but without changing the fixed comparison. For two root predecessors of \(J\), the reference score is [\(3:1\) up to seven roofs](D9_SUPPORTED_Y_SECOND_ROOF_FIXED_HEAD_COMPARISONS.md) and [\(6:1\) up to nine](D11_SUPPORTED_Y_SECOND_ROOF_FIXED_HEAD_COMPARISONS_PAPER.md); for only \(\rho\), the same argument allows the extra true earliest \(J\) slot. In the degree-eleven case this follows because \(H_1-H_2=12(n+2)-9>0\) in the forced-\(\rho\) rank formula, and the \(n=1\) case gives \(27\) at weight \(6:1\).

For actual \(J\) slot index \(j\) the derivative of the score with respect to \(k\), in the common early-upper-cutoff formula, is
\[
(j-p)\big((j-2)(n+3)-j(j+1)/2\big).
\]
Here \(2\le j\le n+1\). For \(n\ge3\), all \(j\ge3\) terms are nonnegative, since \(j=3\) gives \(n-3\) in parentheses, and for \(j\ge4\) use \(n+3\ge j+2\). The only possible \(j=2\) term occurs for \(p=1\) and has loss 3. If it occurs, the final \(j=n+1\ge4\) is legal in the same interval and contributes at least 6, so the summed derivative is nonnegative. The small cases remain strictly positive even at the larger weight \(10:1\): the common \(n=1\) margin is \(36-21=15\); for \(n=2\), the two actual both-root ranks give \(97-14=83\) and \(41-7=34\); with the earlier single-root cutoff the first margin is \(145-35=110\) and the second unchanged. Increasing the weight therefore preserves the strictly positive true root-prefix sums of the existing theorem. When there is no nonroof exterior element, this entire sector uses the endpoint and the same argument.

For each of the two sectors every completion is counted exactly once. Either may be empty; in the early sector the root grouping legitimately holds the ordered list of other exterior labels fixed, so the name of the first \(K\) never changes within that grouping. Both nonempty aggregates are positive under the same fixed score. No modeled equality of the original upper cutoffs, or independence of separate comparisons, was needed.

This argument does not allow a nonroot extra predecessor of \(J\) when \(J\) has legal positions before all other exterior labels: such a predecessor can eliminate earlier positive \(J\) gaps that the early-sector theorem uses. If a different genuine condition makes that early sector empty, only the already positive late calculation remains needed. No original source-key closure is claimed here.
