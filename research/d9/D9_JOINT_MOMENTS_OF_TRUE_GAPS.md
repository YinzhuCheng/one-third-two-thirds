# Joint moments for sums of true gaps

This identity organizes the *counting* step in several signed comparisons. It is not a general positivity lemma, and none of the original source rows follows from it without its geometric and sign arguments.

## Statement and proof

Let \(Y_g\) be independent unit-rate gamma variables with shapes \(\alpha_g>0\), and set \(Y(A)=\sum_{g\in A}Y_g\), \(\alpha(A)=\sum_{g\in A}\alpha_g\). All sets below are subsets of the **same** finite collection of true gaps, including any that may share more than one label. For integer \(r\ge1\) and sets \(A_1,\ldots,A_r\), let
\[
\mathcal M(A_1,\ldots,A_r)
=\sum_{\pi}\ \prod_{B\in\pi}(|B|-1)!\,
       \alpha\bigl(\bigcap_{i\in B} A_i\bigr),
\]
with \(\pi\) running over set partitions of the \(r\) named factors. Then
\[
E\prod_{i=1}^r Y(A_i)=\mathcal M(A_1,\ldots,A_r).
\]
Expand the product by assigning each named factor \(i\) an allowed gap \(g\in A_i\). If \(m_g\) factors choose \(g\), the expected product for that assignment is \(\prod_g(\alpha_g)^{\overline{m_g}}\). For a set of \(m\) labels the polynomial \((z)^{\overline m}\) counts permutations with a factor \(z\) per cycle: adding a label creates a new one-cycle or inserts it at one of the \(m-1\) previous positions around cycles. Group the assignments and the permutations by their resulting cycle partition. A block \(B\) can have its cycle written in \((|B|-1)!\) ways and can use just a gap shared by every \(i\in B\), with total weight \(\alpha(\bigcap_{i\in B}A_i)\). Two separate cycles may use the same gap. This proves the formula with the original multiplicities.

There are two different normalizations:
- If \(Y_0\) is a specified anchor gap not in any \(A_i\) and \(\alpha_0>r\), then
  \[
   E\prod_{i=1}^r\frac{Y(A_i)}{Y_0}=
   \frac{\mathcal M(A_1,\ldots,A_r)}{\prod_{j=1}^{r}(\alpha_0-j)}.
  \]
  This uses independence from the anchor and \(E Y_0^{-r}=\Gamma(\alpha_0-r)/\Gamma(\alpha_0)\).
- If \(X_g=Y_g/S\) with \(S=\sum_gY_g\), then \((X_g)_g\) is Dirichlet and independent of \(S\), so
  \[
   E\prod_{i=1}^r X(A_i)=
    \frac{\mathcal M(A_1,\ldots,A_r)}{(\sum_g\alpha_g)^{\overline r}} .
  \]
  The usual gamma change of variables has a product of powers on the simplex and a separate gamma density for \(S\); this also proves independence. Here the sets may contain *any* gap.

## Three direct applications

**Retained labels already occupying a gap.** Let a fixed real word prescribe \(n_g\) positions in gap \(g\), in the labelled counting model in which occupancy carries the factorial of its bucket. Inserting \(r\) further pairwise incomparable labels with legal sets \(A_i\) multiplies the baseline weight by \(\mathcal M\) for \(\alpha_g=n_g+1\). The assignment with \(m_g\) new labels has exact multiplier \((n_g+m_g)!/n_g!\), precisely the gamma rising factorial. This statement uses the given factorial occupancy law; it does not pretend labels may pass retained internal comparabilities without restriction. In the width-six first crossing example with one fixed central label at gap 3, \(\alpha_g=1+[g=3]\). For three labels the partitions are a singleton product, three pair overlaps times a singleton factor, and twice the common three-way intersection. It gives the five-term moment used there, including the triple collision. A signed expression can use indicator-defined subsets in each event product, but can only be bounded after terms are combined with their actual signs.

**Actual early cutoffs with a common anchor.** In the [three fixed comparisons for width five](D9_W5_FIRST_SUCCESSOR_THREE_COMPARISON_TRANSFER_2026-12-13.md), the shared density factor \(\xi^5\) changes the first gap's Dirichlet shape to \(6\); the other gaps have shape \(1\). The two cutoff lengths divided by \(\xi\) are ratios with the same anchor. For true gap sets of respective sizes \(m,n\) and intersection size \(l\) the formula is \(E[B]=n/5\) and \(E[BD]=(nm+l)/20\), rather than the product of two first moments. The direct formula also gives the mixed moment with the true clipped \(R\)-interval. It is the counting part of the proof, not a replacement for the sign estimates or the original fixed-\(R\) restriction.

**A common permitted window.** Given \(A_i=I\) for all new labels, the partition sum becomes \((\alpha(I))^{\overline r}\). Under the resulting normalized occupancy law, the ordered labels can equivalently be sampled conditionally independently with probabilities \(X_g\) on \(I\) under the Dirichlet law of the shapes on \(I\). To see equality of the laws, each fixed assignment then has probability \(\prod_g(\alpha_g)^{\overline{m_g}}/(\alpha(I))^{\overline r}\) by the normalized joint moment. For distinct gaps, the joint descending factorial moment of their occupancies is consequently \((r)_{\underline k}\prod_g(\alpha_g)^{\overline{k_g}}/(\alpha(I))^{\overline k}\) for \(k=\sum_g k_g\). The independent-colour representation applies to a common window; differing window constraints require the exact overlap formula instead.

## A common bound for a joint truncated product

Keep the same independent unit-rate gamma gaps. Let $S=\sum_g\alpha_g$ be their total shape, let $X_i=Y(A_i)>0$ (nonempty true gap sets), $M=\max_i X_i$, and $\beta_i\ge0$ with $d=\sum_i\beta_i$. For any actual truncation $0\le r\le\min_i X_i$,
\[
\int_0^r\prod_i(X_i-u)^{\beta_i}\,du
\le \frac{M}{d+1}\prod_iX_i^{\beta_i}.
\]
Indeed each factor divided by its value at $0$ is at most $(1-u/M)^{\beta_i}$, and one can integrate this nonnegative upper bound all the way to $M$. Write $T=\sum_gY_g$. The normalized gap vector $Y/T$ is independent of $T$, and $T\sim\operatorname{Gamma}(S,1)$. The product and $M$ times the product have homogeneous degrees $d$ and $d+1$, respectively. Thus
\[
E\!\left[M\prod_iX_i^{\beta_i}\right]
=(S+d)\,E\prod_iX_i^{\beta_i},\qquad
E\int_0^r\prod_i(X_i-u)^{\beta_i}\,du
\le\frac{S+d}{d+1}E\prod_iX_i^{\beta_i}.
\]
No independence of the overlapping lengths $X_i$ is assumed. The total shape is that of the actual gamma block in the given common measure; changing a real endpoint or conditioning the proportions on the total may alter it. This is a quantitative bound on one jointly truncated term, not a sign statement about a path.

## Boundaries

A numerator involving an anchor can first split each \(Y(A_i)\) into its anchor part and its disjoint part; the stated negative-moment denominator applies only to the resulting number of disjoint factors, with that order below \(\alpha_0\). For two genuine nested gap sets the smaller gap sum is the sum on their intersection. This is not true for merely overlapping sets, so the use of a clipped length in the width-five application requires the actual common starting gap. The anchor normalization is already exact because \(X(A)/X_0=Y(A)/Y_0\); it is not divided again by the Dirichlet total shape. An arbitrary normalized weight may not have the gamma/Dirichlet laws above. The formula cannot omit a same-gap order, replace a real legal set by a hypothetical bigger one in a signed sum, or turn two different retained-domain densities into a shared one. It groups several former moment identities into one calculation without changing formal proof grades or claiming priority for the standard gamma moments.

## Standard background

For the order-polytope representation of uniform linear extensions, see [Stanley (1986), §5, equation (11)](https://math.mit.edu/~rstan/pubs/pubfiles/66.pdf#page=9). The underlying normalized-exponential law for uniform spacings is in [Pyke (1965), §4.1](https://doi.org/10.1111/j.2517-6161.1965.tb00602.x); the ordinary simplex moment integral is [DLMF 5.14.2](https://dlmf.nist.gov/5.14.E2). The partition expansion above is included with its proof to expose the actual overlap contributions; the cited background does not by itself prove any of our fixed signed comparisons.


## A held label between two labels with a common release

Let \(t,q\) be incomparable, delete them, and fix an actual retained order that still contains \(W\). If \(t,q\) have the same true last-predecessor gap, their respective admissible gap sets are two initial prefixes of lengths \(a,b\) from that common gap. Let \(\ell\) count the gaps before \(W\) from the common release. Set \(a_-=\min(a,\ell)\), \(b_-=\min(b,\ell)\), and use \(\ell=0\) if \(W\) is before the common release. The second literal order in a shared gap is counted in the denominator:
\[
 Z=ab+\min(a,b).
\]
But putting \(W\) between the two labels requires distinct sides of the held point, so no equal-gap term is present in these numerators:
\[
 N(t\prec W\prec q)=a_-(b-b_-),\qquad
 N(q\prec W\prec t)=b_-(a-a_-).
\]
These are special cases of the joint intersection formula. When the horizons agree the sum is at most \(a^2/2<Z/2\) for \(a>0\); same predecessors alone do not imply equal horizons. For example horizons \(1,b\) and \(\ell=1\) give a between frequency \((b-1)/(b+1)\). A proof using the bound for equal horizons must therefore pay the effect of the actual differing successors.

This term also records the exact price of symmetrizing a comparison. On the original event \(t\prec q\), the difference of the literal indicators \([t\prec W]-[q\prec W]\) is exactly \([t\prec W\prec q]\). A bound proved after choosing the earlier marker in each conditional order is not itself a bound for the average of two fixed original marker comparisons. The displayed numerator is the necessary correction, with the original mass in that retained order.
