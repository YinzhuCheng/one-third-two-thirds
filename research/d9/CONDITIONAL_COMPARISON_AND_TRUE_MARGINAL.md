# Conditional comparison and recovery of the original law

This note separates the calculation of a conditional probability from the comparison of the resulting probabilities under the original extension law. All comparison events keep their physical labels.

## Conditional mass is part of the probability

For a measurable decomposition into actual backgrounds \(s\), let \(Z_s\) be the volume of valid completions and \(N_s\) the event volume, including true same-slot orders when a discrete count is used. With the same background measure \(\nu\),
\[
p=\frac{\int N_s\,d\nu(s)}{\int Z_s\,d\nu(s)}
  =\frac{\int p_s Z_s\,d\nu(s)}{\int Z_s\,d\nu(s)},\qquad p_s=N_s/Z_s \quad (Z_s>0).
\]
If the desired bound holds for almost every positive-mass background it follows at once. If it fails for a fine background, either retain the actual weights and sum signed margins, or find a legitimate comparison of the true marginal law. Averaging the backgrounds equally is not legitimate.

For example, let \(\mu\) be a probability law on an ordered coordinate and let the true marginal have density proportional to \(w\) relative to \(\mu\), with \(0<\mathbb E_\mu w<\infty\). For a bounded envelope \(g\),
\[
\mathbb E_{\rm true}g-\mathbb E_\mu g
=\frac{\operatorname{Cov}_\mu(g,w)}{\mathbb E_\mu w},\qquad
2\operatorname{Cov}_\mu(g,w)
=\mathbb E_\mu[(g(X)-g(Y))(w(X)-w(Y))],
\]
where \(X,Y\) are independent with law \(\mu\). Thus monotonicity in the same direction gives a lower bound by the comparison marginal; opposite directions give an upper bound. On a partial order a corresponding step requires actual association or an ordered coupling, not just the formula alone.

## What conditional structure can supply

Suppose in a finite poset we temporarily hold all labels except a single \(v\) and a true chain \(x_1<\cdots<x_k\), and that \(v\) is incomparable with every chain label. On each positive-volume background assume all surviving constraints on these labels are exactly
\[
a<v<T_v,\qquad r<x_1<\cdots<x_k<T_c .
\]
For example, the external predecessor sets of the chain labels can have the same actual last predecessor \(r\); their external successor sets give the same real first successor \(T_c\). The corresponding \(v\) ends are fixed actual ends. No distinct lower windows may be merged without checking that these inequalities describe the full fiber.

Then the uniformly distributed \(v\) is independent of the ordered uniforms in the chain, and the fiber mass is \((T_v-a)(T_c-r)^k/k!\). Consequently
\[
\Pr(v<x_1\mid\text{background})
=\frac1{T_v-a}\int_a^{T_v}
\left(\frac{(T_c-\max(r,t))_+}{T_c-r}\right)^k\,dt.
\]
If \(T_v=T_c=T\) and \(a\le r\), this is \(1/(k+1)+k(r-a)/((k+1)(T-a))\). The common upper end does not give the mean of \((r-a)/(T-a)\) under the original fiber mass.

## Reuse and boundaries

* For a single exceptional private-chain label, integrate its actual window first, then compare in the remaining true background. For exactly two labels omitting \(q\) with \(p_1<m_2\) and just the second label requiring \(m_1\), holding \(m_2\) and the true \(q\)-successors furnishes the common cutoff. With \(h=\max(t,\rho)\), the two usable positive comparison volumes are \((1-t)(1-h)\) for incomparable exceptions, and \((1-h)(1+h-2t)/2\) for the chain. They arise from different actual legal domains. Their ratio in the chain's early part is \((1+\rho-2t)/(2(1-t))\), which decreases for \(\rho<1\). The chain therefore cannot borrow the product-volume likelihood comparison. Both true signed integrals can be shown positive without recovering a further \(m_1\) marginal.
* In the [three-label private-chain model](D9_W4_PRIVATE_CHAINS_THREE_AUXILIARY_POINTS.md), after the inner comparison the lower envelope is decreasing in \(R=m_1\), but is not pointwise above \(1/3\). The real weighting factor for \(R\) relative to the comparison marginal is also decreasing by a genuine coordinate coupling. The covariance comparison then transfers the lower envelope. This additional step is necessary for that proof and is not supplied by the one- or two-label conditional calculation.
* The [D377 one-step tail-length comparison](D9_D377_TWO_REAL_CHILDREN_OPPOSITE_SINGLE_BLOCKERS_FIXED_PAIR.md) uses concavity only to obtain a particular nondecreasing likelihood ratio \(K(c)/(n-c)\) on the whole real early interval \(0<c<n\). It is a way of verifying the comparison assumption, not a theorem that any extra upper endpoint costs one power. In its numerical boundary example, on the actual thirteen-point fixture with masks \((0,0,1,1,3,7,7,39,39,167,679,303,4095)\), a real fine background gives the fixed \(x,y\) conditional probability \(161/240>2/3\), while the original probability is \(9314/14750\). This illustrates the difference between a bad positive-volume fiber and a fixed-pair failure.
* In the replacement D377 comparison \(v,x\), the common-window formula has \(k=2\); the strong target \((1/2,3/5)\) requires the original weighted mean between \(1/4\) and \(2/5\). This is established by the [signed first-label calculation](FIRST_ADDED_LABEL_SUFFIX_DECOMPOSITION.md), not by an asserted bound on every coordinate ratio. The model with separated \(Q,C_1\) upper ends actually exceeds \(3/5\), but that calculation keeps the ordinary \((1/2,2/3)\) window.

This synthesis uses the user-shared external proofs of 2026-12-14 for the two-label ordered comparison and the D377 replacement pair. It records the general one-window/chain calculation, applies it only where all true constraints match, and reproduces no external attachment.
