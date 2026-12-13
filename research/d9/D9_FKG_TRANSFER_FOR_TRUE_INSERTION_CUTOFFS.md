# FKG transfer of signed scores under genuine insertion cutoffs

This is an application of the [Fortuin–Kasteleyn–Ginibre inequality, 1971, §2](https://doi.org/10.1007/BF01651330), not a new correlation inequality. It states a reusable condition behind several actual chain-insertion comparison proofs.

## Fixed base word and fixed comparisons

Freeze the same real exterior word in the original poset, and, when necessary, the real relative order of other marked labels. Parameterize a group of remaining chain insertions by weakly increasing slot tuples. Let \(L\) be a finite sublattice of a product of chains, ordered coordinatewise. Allowed coordinate intervals, weak order of the tuple and coordinatewise minima/maxima of two legal placements exhibit the sublattice condition in the standard prefix model. In other models this condition must be proved: arbitrary side conditions and true overlap factors do not automatically preserve it.

Let \(\mu\) be a reference probability on \(L\), proportional to a nonzero nonnegative weight satisfying
\[
\mu(x\wedge y)\mu(x\vee y)\ge\mu(x)\mu(y).
\]
Uniform weight and product weights restricted to a sublattice are examples. Let \(G\) be a real-valued coordinatewise nonincreasing lower bound for the same fixed signed comparison at each slot, after accounting for the other marked orders represented by that slot. Suppose the actual cap or known completion multiplicity has been represented on this *same* reference by a nonnegative coordinatewise nonincreasing factor \(W\). If \(\sum_x\mu(x)W(x)>0\), then
\[
\sum_x\mu(x)W(x)G(x)\ \ge\
        \left(\sum_x\mu(x)W(x)\right)\left(\sum_x\mu(x)G(x)\right).
\]

Indeed, the increasing functions \(-W,-G\) are positively associated by FKG. The displayed inequality follows on expanding the covariance; the sign of \(G\) is immaterial. A real lower cap is represented by the indicator of its downward-closed admissible part. The order-dual statement also holds. The pointwise minimum of two decreasing lower bounds is decreasing; a reference-domain proof of its mean is enough for all admissible cuts represented in this way.

## What does not transfer automatically

- The left-hand quantity is a signed *mass*. Across exterior words or different retained role orders, the reference bound is paid with **that word's true total mass**. There is no cancellation between separately normalized ratios unless a mass comparison with the same word is proved.
- Restoring tied ranks may create multiple labelled orders, not one. Those counts must already be included in \(\mu\), \(G\) or \(W\) exactly as in the original extension law. If they change the multiplication rule, prove the new FKG hypotheses or regroup the true domain.
- Positive association only transfers the monotone reference lower bound; it does not manufacture an unused early insertion to cover a negative exceptional slice. Such a donor requires its own disjointness or total-use bound.
- The [suffix-sum criterion](D9_ORDERED_INSERTION_SUFFIX_SUM_CRITERION.md) is a separate useful one-dimensional alternative: it allows nonmonotone signed values when every outward suffix has the right sign. It is not the same as assuming a comparison is monotone in every true gap.

This provides a common proof step in the archived singleton comparisons with a real first-successor cutoff, root or roof order held fixed. The original proof of each endpoint moment and the legality of each actual donor remain separate mathematical obligations. Source reattachment and alias deduplication do not enter the FKG inequality.
