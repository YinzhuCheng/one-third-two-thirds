# Counting named-chain insertions with the Kreweras determinant

The determinant itself is classical. This is a single counting statement for the fixed retained words used by several of the score proofs. It generalizes the two-label triangular count to any chain length, with both true endpoints and all original comparison labels kept. It does not assert signed positivity.

## The exact determinant

Fix a finite poset \(P\), a named chain \(y_1<_P\cdots<_P y_k\), and one legal linear extension \(\rho=(x_1,\ldots,x_m)\) of the induced poset on the remaining labels. Number a gap by the number of retained labels before it, starting at zero. Let
\[
L_i=\max(\{j:x_j<_P y_i\}\cup\{0\}),\qquad
R_i=\min(\{j-1:y_i<_P x_j\}\cup\{m\}).
\]
These use the original complete relations. They are nondecreasing in \(i\) because the \(y_i\) form a chain. One may also add any fixed individual lower or upper gap restrictions, then replace the lower bounds by their prefix maxima and the upper bounds by their suffix minima. This does not change the set of feasible weakly increasing gap vectors.

If any \(L_i>R_i\) after this step, the count is zero. Otherwise the exact number of complete original words over \(\rho\) (and satisfying any added restrictions) is
\[
Z_\rho=\det_{1\le i,j\le k}\binom{R_i-L_j+1}{\,j-i+1\,},
\]
with a binomial coefficient zero for an inadmissible lower entry or a negative top entry. Each vector \(g_1\le\cdots\le g_k\) with \(L_i\le g_i\le R_i\) gives exactly one word: within any shared gap the named chain has just its one actual order.

## Proof by nonintersecting paths

Use paths with steps \((1,0)\) and \((1,1)\), with sources \((L_j,-j)\) and sinks \((R_i+1,1-i)\). The binomial displayed above counts all paths from source \(j\) to sink \(i\). In the signed determinant expansion, any family with a shared vertex cancels with the family obtained by exchanging the tails of two paths at the first such vertex. For definiteness use increasing horizontal coordinate followed by increasing height, and take the two least source indices meeting there. The exchanged paths still use the same steps, and this rule is unchanged on the second application. The sign reverses because the assigned sinks are transposed.

A nonintersecting assignment cannot have an inversion: if \(j<j'\) are sent to sinks \(i>i'\), the first path is strictly above the second at horizontal coordinate \(L_{j'}\). It is strictly below it at coordinate \(R_{i'}+1\), because its endpoint is at a lower height and it cannot decrease in height. Both paths are defined throughout this range. Heights can differ by at most one more or less on each step, so some vertex in the range is shared, contrary to the assumption. Therefore the only surviving assignment is \(i=j\) everywhere.

Such a path uses exactly one diagonal step. If it starts that step at column \(g_i\), it encodes permission \(L_i\le g_i\le R_i\). The horizontal-before part of path \(i\) and horizontal-after part of path \(i+1\) share a height; they intersect precisely if \(g_{i+1}+1\le g_i\). Nonadjacent path heights are disjoint. Thus the nonintersecting families correspond exactly to the weakly increasing gap vectors with their true in-gap chain orders.

The two-sided counting formula is [Kreweras (1965), §2.3.7.1, printed page 56](https://www.numdam.org/article/BURO_1965__6__9_0.pdf#page=49). Reverse the bounds to decreasing partitions, and reverse the matrix rows and columns to obtain exactly the formula above. We prove it here using the classical signed nonintersecting-path argument; see [Gessel and Viennot, *Determinants, Paths, and Plane Partitions*, §2](https://people.brandeis.edu/~gessel/homepage/papers/pp.pdf#page=2). The use in this project is the actual precedence windows, the fixed comparison cut and the induced completion weights, not a claim to a new determinant.

## Previous local counts as consequences

- **An ordered pair.** For monotone endpoints write \(I_i=[L_i,R_i]\) and \(q=|I_1\cap I_2|\). The count is \(|I_1||I_2|-\binom q2\). With \(t\) initial positions for the first label and \(B\) for the second, \(q=t\) and the count is \(t(2B+1-t)/2\). This is the counting identity for the [recent terminal proofs](D9_W5_TERMINAL_SHARED_ORDERED_PAIR_SOURCE_TRANSFER_2026-12-13.md). If the second label is required before \(x_s\), its actual cap is intersected with \(g_2\le s-1\), and the first cap is shortened to that cap too. The exact count when both windows start at zero is \(U_s(\min(t,s))\) for \(s\) within the original second window; if \(s>B\), use the unchanged total \(U_B(t)\).
- **A delayed second element.** Inserting \(K_0<K_s\) with a true lower bound from \(s\) uses \(L_2\) from that real retained position, not a fictitious independent starting gap. The same two-by-two formula counts the assignments, covering the special two-chain triangular weights if both upper cutoffs coincide. No separate same-gap factorial appears for the chain.
- **A fixed retained comparison for any \(k\).** If the event is \(y_i\prec x_s\), replace \(R_i\) by \(\min(R_i,s-1)\) and take suffix minima again, then use the same determinant. The event \(x_s\prec y_i\) is obtained by setting \(L_i\leftarrow\max(L_i,s)\) and taking prefix maxima again. Several fixed events give a score by combining their respective counts and \(Z_\rho\) before summing over \(\rho\). Under the original uniform full-word law the retained-word probabilities are proportional to \(Z_\rho\), not uniform in general.

The convention includes \(\binom00=1\): a crossed source and sink can have a length-zero path even though the corresponding nominal interval is empty.

For labels from two independent chains, their joint in-gap order need not be unique. Multiplying two determinants with the same fixed remaining word then discards legal interleavings and does not in general give the true count. Either condition on the actual inserted order of one group and retain its full completion weight, or account for the shared gaps separately. The determinant also does not establish sign of a combination of comparisons and earns no new original proof credit by itself.

## Several independent chains: retain the occupancy marks before coupling

For one chain, give the diagonal step starting in gap \(g\) weight \(z_g\). Path families that exchange tails retain the product of all edge weights, so the same proof gives the chain occupancy generating polynomial
\[
D(z)=\det_{i,j} e_{j-i+1}(z_{L_j},\ldots,z_{R_i}),
\]
where \(e_d\) is the elementary symmetric polynomial, with the zero-length conventions above. There is one occurrence of \(z_g\) for each chain point in gap \(g\). This is a standard weighted-path determinant; it is also the single-column case of [Gessel and Viennot, §3 Corollary 4](https://people.brandeis.edu/~gessel/homepage/papers/pp.pdf). The unweighted two-boundary formula is written in exactly this orientation in [Pemantle and Wilf (2009), equation (2)](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v16i1r60/pdf#page=2).

Suppose the new labels form several named chains which have no cross-chain relations, with all permissions relative to the same true fixed retained word already included. Write \(D_i(z)=\sum_m d_{i,m}\prod_g z_g^{m_g}\) for each chain. Define
\[
E_i(z)=\sum_m d_{i,m}\prod_g z_g^{m_g}/m_g!.
\]
With independent unit-rate exponential variables \(Y_g\), the exact total count is
\[
Z_\rho=\mathbb E\left[\prod_i E_i(Y)\right].
\]
Indeed, for any fixed family of chain occupancies the local number of legal shuffles in a common gap is \((\sum_i m_{i,g})!/\prod_i m_{i,g}!\). The exponential moments contribute the numerator, and the individual normalizations contribute the denominator. More generally, if the gap already contains \(n_g\) fixed old names in a specified order and there is **no further order constraint between that old list and the new names in the same gap**, use independent rate-one gamma variables with shapes \(n_g+1\). The factor is then \((n_g+\sum_i m_{i,g})!/(n_g!\prod_i m_{i,g}!)\), the actual count of interleavings with the old order still fixed. This is the same factorial-weight mechanism as [the joint moments of overlapping gap sets](D9_JOINT_MOMENTS_OF_TRUE_GAPS.md), with the within-chain order already incorporated before taking moments.

If testing two labels from distinct independent chains in one occupied gap, the unmarked multiplicity alone is not the event count. Given its occupancies, project the uniform shuffle onto those two chains. For the \(i\)-th local point of one chain and \(j\)-th local point of the other, the first precedes the second exactly when the first \(i+j-1\) projected positions contain at least \(i\) labels from the first chain. Thus the conditional event ratio is the corresponding hypergeometric tail (it is not generically \(1/2\)). For example, when both chains have length two in the gap, five of the six shuffles place the first point of the first chain before the second point of the second chain. With genuine cross-chain order relations, both the admissible occupancy vectors and the gap orders may shrink, so this product-moment shortcut no longer applies.
