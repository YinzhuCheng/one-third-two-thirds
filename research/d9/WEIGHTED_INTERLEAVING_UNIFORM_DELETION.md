# Uniform deletion in weighted interleavings

## Conditional comparison between adjacent levels

Fix two labeled chains. Keep the second chain in its actual order and encode the first chain's placements by a weakly increasing vector of length \(n\) with coordinates in \(\{0,\ldots,M\}\). Level \(p\) consists of vectors with exactly \(p\) zero coordinates. A legal region \(A\) is a down-set for coordinatewise order. It may be specified by actual upper constraints on the first chain. This lemma does not assert that arbitrary extra poset constraints form such a down-set. A gap vector is equivalent to one interleaving.

Suppose that, conditional on \(p\), its positive coordinates are obtained by sorting \(n-p\) draws from a random probability vector \(\Theta_p\) on \(\{1,\ldots,M\}\). If \(\Theta_p\) and \(\Theta_{p+1}\) admit a coupling under which
\[
\sum_{j\le k}\Theta_{p+1,j}\ge \sum_{j\le k}\Theta_{p,j}
\quad(1\le k\le M),
\]
then the level-\((p+1)\) vector is stochastically no larger in coordinatewise order. Use the same uniform variables to sample both vectors, discard one of the positive draws by retaining just the first \(n-p-1\), and then sort and prepend zeros. The retained draws only move left. Deletion of a positive draw followed by prepending a zero cannot increase any coordinate of the sorted full vector. Therefore \(r_p=\Pr(A\mid p)\) is nondecreasing. A common mixing law for \(\Theta_p\) is one sufficient condition, by taking the two coupled vectors equal.

For a fixed readout \(f(p)\) and original level masses \(b_p\), put \(S_j=\sum_{p\ge j}b_p f(p)\). If all \(S_j\ge0\), the restricted score is nonnegative:
\[
\sum_{p=0}^n r_p b_p f(p)=r_0 S_0+\sum_{j=1}^n(r_j-r_{j-1})S_j\ge0.
\]
This is summation by parts. It applies to the same fixed readout and the same original level masses; a statistic that varies within a level requires an additional conditional inequality. Strictness needs a strictly positive term on the right.

## Application to Gamma gap weights

Let the gap lengths \(X_j\) be independent Gamma variables with positive shapes \(\alpha_j\) and common rate, and write \(G=\sum_{j\ge1}X_j\), \(\Theta=(X_j/G)_{j\ge1}\). Give occupancy \((p,m_1,\ldots,m_M)\) the moment weight
\[
\mathbb E[F(X)X_0^p\prod_{j\ge1}X_j^{m_j}]/(p!\prod_{j\ge1}m_j!),\qquad \sum m_j=n-p,
\]
with \(F\ge0\) and finite moments. Under \(F(X)=h(X_0,G)g(\Theta)\), the independence of \(X_0,G,\Theta\) implies the conditional distribution is a multinomial mixture with the same \(g\)-tilted composition law in every positive-mass level. In particular a fixed power of \(X_0\) times a nonnegative homogeneous polynomial in the positive gaps suffices.

For a positive sum of monomials, label a component by its vector of powers \(\nu\). The positive gap composition in that component is Dirichlet with shapes \((\alpha_j+\nu_j)_{j\ge1}\). The relative level multiplier from \(p\) to \(p+1\), apart from a factor independent of the component, is
\[
\frac{\alpha_0+\nu_0+p}{\sum_{j\ge1}(\alpha_j+\nu_j)+n-p-1}.
\]
This follows by aggregating the positive gaps and taking successive Gamma moment ratios. If the components can be ordered so that this multiplier is nondecreasing, their level posterior shifts upward in that order. If the positive-gap composition also shifts left in the coupled prefix order above as the component increases, the adjacent-level conclusion follows by combining the two couplings. For example, for \(F=\sum_r c_r X_0^r X_M^{d-r}\), \(c_r\ge0\), the multiplier increases with \(r\), and higher \(r\) reduces only the Gamma shape of the last positive gap. Coupling this reduction by an independent rightmost Gamma increment makes every prefix composition before the last gap larger. The criterion thus allows level-dependent mixing.

## Boundary: total homogeneity is not enough

Take \(n=M=2\), three independent exponential gaps and \(F=2X_1^6+21X_0^2 X_2^4\). Direct Gamma moments give weights for the interleavings \(00,01,02,11,12,22\) proportional to
\[
(52,91,115,287,105,115).
\]
For the fixed event that the first mark in the first chain precedes the first mark in the second, the indicator is \([p\ge1]\). The full score \(3N-Z\) equals \(9\) on mass \(765\). Imposing that the second mark of the first chain precede the second mark of the second chain keeps precisely \(00,01,11\), a genuine coordinate down-set. Its score is \(-1\) on mass \(430\). The higher-\(p\) mixture can turn toward a later positive gap, so the uniform-deletion premise really is needed. This is a counterexample to a weighted claim; it is not an unweighted poset counterexample and the weight is not asserted to be realized by any particular extra set of poset relations.
