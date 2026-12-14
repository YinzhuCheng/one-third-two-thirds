# Multiple shared mergers: asymmetric comparison steps only

**Scope.** Degree-free local stability for the detached four-head model in [the single-merger note](ANALYTIC_SINGLE_MERGE_OLD_MAJORITY_STABILITY.md). A returned collaboration proof gave the joint reverse swaps and a linear large-cover criterion. This note records the independently checked asymmetric-step refinement and a sharp qualitative counterexample to the criterion “sublinear number of mergers” alone. No D9 grade or full-conjecture coverage is claimed.

All comparisons below use the true weighted extension law. Let \(n\) be the number of old residual labels, \(h,k\) their \(H,K\) counts, and \(\ell\) the number of added labels. Each added label requires all four heads and a union of **complete** old branches, meeting both \(H\) and \(K\); no added label lies below any old label. Added labels can have their own true partial order. Take their old predecessor cover sets \(S_j\) to be complete, with transitive old prerequisites already included. The old four heads satisfy the strict majority condition of the linked note. The true restoration weight is still \(W=8+3A+3B+2L\).

## Joint swap law, not independent mergers

Fix a compatible order \(\sigma_1,\ldots,\sigma_\ell\) of the added labels and put
\[
U_i=\bigcup_{j\le i}S_{\sigma_j},\qquad
T_i=U_i\cup\{\sigma_1,\ldots,\sigma_i\},\qquad C_i=|T_i|.
\]
Assign each detached old branch an independent uniform internal extension, and uniformly interleave its labelled positions with all the added labels. In reverse order \(i=\ell,\ldots,1\), swap \(\sigma_i\) with the last \(T_i\)-label. The sets are nested and the required last labels at higher indices are not in \(T_i\); the previously imposed conditions are invariant under permutations within \(T_i\). On the uniform conditional space just before step \(i\), a word satisfying its new last-label condition has exactly \(C_i\) inverse swaps. Thus this procedure gives exactly the correct conditional uniform word for fixed \(\sigma\). Its mixture weight is proportional to \(\prod_i C_i^{-1}\). Deleting all added labels from the **input** word gives the true old residual law.

## Root-change charge only on asymmetric cumulative covers

Let \(X,Y\) be the two old branches whose roots are compared, and write \(D=X\cup Y\). For fixed \(\sigma\), let \(j_0\) be the first index at which \(U_i\) contains both branches, if any. For the entire first block of reverse swaps \(i\ge j_0\), collapse all \(D\)-labels to a common color and save their original internal relative order. All the imposed end conditions in this block read that color but never distinguish its labels. For each colored word the number of labelled lifts is the same, and the saved internal order is independent and uniform. Refill the new positions of the color in that same order after the block. This gives the correct uniform labelled law at that point, preserves the root comparison throughout the colored block, and moves each old label weakly earlier: the \(j\)-th occupied color position cannot move right. Resume literal swaps for \(i<j_0\). If \(j_0\) does not exist, use literal swaps throughout.

When a remaining step does not meet either compared branch, the comparison cannot change. Otherwise let \(s=|D\cap T_i|>0\). Changing the identity of the earlier root requires that the last \(T_i\)-label belong to these \(s\) labels and that \(\sigma_i\) be earlier than all of them before the swap. On the actual conditional uniform space the probability of that necessary event is \((s/C_i)(1/s)=1/C_i\). Consequently the probability of comparison change in the joint coupling is bounded by
\[
\eta_{\rm asym}=\mathbb E_{\sigma}\min\left(1,
  \sum_{i:\ U_i\ \mathrm{contains\ exactly\ one\ of}\ X,Y}\frac1{C_i}\right).
\]
Covers are unions of whole branches, so there is no partially covered branch hidden in this condition.

For clarity, this is a bound on the comparison **indicator** in one true coupling, not on the full weighted probability by itself. Even comparison-preserving steps can change \(W\). If an initial side-run tail event of length \(j\) differs between input-after-deletion and output, the first \(j\) input positions must contain an added label, and all their old labels must be of that side. For
\[
\lambda_H=\frac{h+\ell-1}{n+\ell-1},\qquad
\lambda_K=\frac{k+\ell-1}{n+\ell-1},
\]
a marked-position bound and the geometric series imply
\[
\mathbb E|W_+-W_0|\le
D_\ell=\frac{\ell}{n+\ell}
\left(\frac{3}{(1-\lambda_H)^2}+
      \frac{3}{(1-\lambda_K)^2}+2\right).
\]
Using strict old majority gives \(\mathbb EW_0^2<512\) by the old-side moment bounds. Separate the comparison change from the weight change, then use Cauchy–Schwarz, to obtain
\[
|q_+-q_0|\le \frac{D_\ell+\sqrt{512\,\eta_{\rm asym}}}{8}.
\]
This handles joint shared/overlapping mergers without pretending that their effects are independent. After both branches are covered, repeated additional sinks contribute no further charge to \(\eta_{\rm asym}\), though their early-run charge remains.

## A sharp qualitative obstruction to small-cover stability

Let \(H\) have \(7t\) singleton branches, \(K\) have \(3t\) singleton branches, and have no other residual labels. Choose \(x\in H\) and distinct \(y,k_0\in K\). Add \(\ell=\lfloor\sqrt t\rfloor\) mutually incomparable maximal labels, each requiring the four heads and exactly \(x,k_0\) from the old residual set.

The old head comparisons genuinely have \(>2/3\) in the designated direction for all sufficiently large \(t\). Indeed \(\mathbb EA\to7/3,\ \mathbb EB\to3/7,\ \mathbb EW\to114/7\). The normalized loser counts \(b\prec a,u\prec b,v\prec b,v\prec u\) tend respectively to
\[
2+7/3+3/7,\qquad 16/3,\qquad 24/7,\qquad 37/7,
\]
each strictly below \(38/7\). For a fixed \(H\)-label preceding \(v\), the normalized count is \(3\mathbb E[A(A+1)]/(2|H|)\) by true singleton symmetry of the early run; the \(K\)-label estimate is symmetric. These tend to zero. All other required head comparisons are genuine order relations. The old comparison \(q_0(x\prec y)\to1/2\): the unweighted residual probability is exactly \(1/2\), and any bounded initial run which misses these two fixed labels leaves their true relative order uniform. Their effect on the weight tends to zero by the geometric tails.

In the new residual model, integrate out the sinks in the uniform order polytope. The two covered times \(X,K_0\) have density proportional to \((1-\max(X,K_0))^\ell\), independent of all untouched uniform coordinates. Thus \(M=\max(X,K_0)\sim{\rm Beta}(2,\ell+1)\), and \(\Pr_{\rm res}(y\prec x)=\mathbb EX\le 2/(\ell+3)\). In the original weighted law the two early-run second moments stay bounded uniformly: delete the two covered labels and all sinks; each original run is at most one plus its run among the untouched labels, whose tails remain geometric. Another Cauchy–Schwarz bound then gives
\[
\Pr_{P_+}(y\prec x)\le
\frac{\sqrt{\mathbb EW_+^2\Pr_{\rm res}(y\prec x)}}{8}\longrightarrow0.
\]

Hence \(\ell=o(n)\) is not a sufficient replacement for real coverage control, even with strict old majority and an old comparison tending to \(1/2\). Here all covers have size 2 and remain asymmetric for that comparison. This concerns preservation of a specified pair, not existence of a balanced pair elsewhere.
