# Monotonicity of accepted weak orderings across a threshold

## A single lattice argument

Fix \(m\) and bounded integer intervals \([l_i,u_i]\). Let \(\Omega\) consist of all weakly increasing \(m\)-tuples \(x\) satisfying these coordinate bounds, each with weight one. With integer threshold \(J\), write \(N(x)=|\{i:x_i<J\}|\). For any coordinatewise decreasing event \(E\) on \(\Omega\), the fraction
\[
 a_n=\Pr(E\mid N=n)
\]
is nondecreasing over feasible \(n\).

To prove this, take adjacent feasible slices \(n,n+1\) and put \(q=n+1\). The coordinate \(x_q=J\) is possible in slice \(n\), and \(x_q=J-1\) in slice \(n+1\): feasibility of both slices forces the coordinate's actual interval to contain both endpoints, and the neighbors are on the respective sides of \(J\). The slice lattices are finite distributive sublattices under coordinatewise minimum and maximum. The [finite FKG inequality, Proposition 1](https://math.bme.hu/~balint/oktatas/perkolacio/percolation_papers/fortuin_kasteleyn_ginibre.pdf#page=3) applies to their uniform counting laws. In slice \(n\), conditioning on \(x_q=J\), a decreasing event in that slice, gives a probability of \(E\) at least \(a_n\). In slice \(n+1\), conditioning on \(x_q=J-1\), an increasing event in that slice, gives a probability at most \(a_{n+1}\). There is an exact bijection between the two conditioned sets: lower \(x_q\) from \(J\) to \(J-1\) and keep every other coordinate fixed. This cannot destroy \(E\). Feasible slice counts are consecutive: for an intermediate cut, splice the prefix of a word with more low coordinates to the suffix of one with fewer. Their common boundary straddles \(J\), and every position keeps its coordinate's bounds.

Hence a true upper cutoff condition can only shift \(N\) upward under the accepted law. It also preserves nonnegativity of the reference sum of any fixed signed function \(f(N)\) with one change from negative to nonnegative: compare each multiplier \(a_n\) to the value at that change. Strict positivity needs actual acceptance in the relevant positive part. Within a single slice FKG also implies that imposing a decreasing acceptance event cannot increase the expected value of an increasing coordinate.

This is a statement about one completion per weak tuple in a fixed retained order. It does not discard any same-gap orders or assume different retained orders have equal total weights. It needs no identical coordinate caps and no auxiliary count of high coordinates chosen among the slots.

## Positive log-supermodular reference weights

The same result holds when the reference counting law is weighted by a strictly positive log-supermodular function \(\mu\) on the bounded tuple lattice. The outer two conditional inequalities still follow by FKG on their respective slices. On the two boundary slices, describe a tuple by its other coordinates \(y\). The bijection leaves \(y\) fixed; the density ratio is \(\mu(J-1,y)/\mu(J,y)\). This is decreasing in \(y\): apply log-supermodularity to the incomparable pair \((J,y),(J-1,y')\) for \(y\le y'\). On the high boundary FKG thus shows that passing to this ratio-weighted law cannot reduce the probability of a decreasing event (evaluate its indicator after lowering, which only improves it). The same adjacent comparison follows. Product coordinate weights are an immediate special case.

Do not impose this result on generic interacting occupancy weights. For instance, if \(w(x)=\prod_g m_g(x)!\), the tuples \((0,2),(1,1)\) have masses 1 and 2, while their meet and join \((0,1),(1,2)\) both have mass 1. This reference weight violates the required lattice inequality. Applications to actual factorial-weighted insertions need a separate argument or an exact change of representation. For example, an exact exponential-gap representation makes the weights product-form after conditioning on all of the gap lengths. The weighted lemma may be applied inside that conditioning if the needed signed bound is proved there; positivity merely after averaging over the gap lengths does not justify transferring it slice by slice.

## Application to the true root-free first successor

Use the exact score from the [one unsupported exterior argument](D9_V_FIRST_ONE_UNSUPPORTED_EXTERIOR_RANK_MEAN.md). Fix the two genuine orders on seven roofs and on the remaining exterior labels \(C_1,C_2,\ldots\), where \(C_1\) is the first actual successor of the unique genuine b-only exterior and has no roof predecessor. In these shuffles the true raw score is \(w-2\), where \(w\) counts roofs before \(C_1\). Encode the roof positions by weakly increasing \(x_i\), the number of \(C\) labels before each roof, with \(0\le x_i\le7\) from the actual degree bound. If \(C_2\) has at least \(r\) genuine roof predecessors and \(C_3\) has at least \(s\), the reference caps are \(x_r\le1,\ x_s\le2\). All actual constraints are additional decreasing cutoffs.

Let \(k\) count coordinates at most one. Conditional on \(k\) in this reference, \(w\) is uniform on \(0,\ldots,k\). The reference contains
\[
 (k+1)\binom{12-k-(s-k)_+}{5}
\]
tuples for \(k\ge r\), and none otherwise. These counts fix the number of low values and require at least \((s-k)_+\) copies of 2 among the remaining six-alphabet values. Multiply by \(k/2-2\) and sum. For \((r,s)=(3,4),(2,5),(1,6)\), the signed sums and sizes are \(5/680,\ 12/428,\ 24/170\), respectively. These are raw score averages over the fixed-side shuffle reference; the preceding lemma with \(J=1\) carries them to the real caps, not directly to probabilities in an unweighted average of complete retained words. If only \((r,s)=(3,3)\) is known, the corresponding reference average is \(-135/960\); that is a failure of this reference estimate, not a poset counterexample.

These are new sufficient conditions on true predecessors, not assertions that an original displayed mask determines the first three genuine exterior labels. No whole native key is credited by this application alone.
