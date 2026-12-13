# Fixed comparisons and the obstruction to a common score

## 1. Objects

For a fixed original reference, choose \(m\) inverse events \(A_i=(x_i\prec y_i)\) with the marked labels retained throughout. For each actual poset \(P\) in a structurally specified family, set
\[
 p_i(P)=\Pr_{\mathcal L(P)}(A_i),\qquad d(P)=(3p_i(P)-1)_{i=1}^m .
\]
The law is always uniform on the **complete original** linear extensions. A proposed strong majority reference requires every \(p_i<1/3\). It is enough to prove \(\theta\cdot d(P)\ge0\) for a single nonnegative, nonzero vector \(\theta\) on the whole family. A choice of \(\theta\) by a true structural property is valid on its own class, but not a choice made per held extension used inside a proof.

A universal majority reference need not be assumed in advance. If a finite nonchain has no balanced pair, orient each pair along its strict \(>2/3\) direction (a comparable pair has probability one in its forced direction). A directed triangle is impossible: in every extension at most two of its directions hold, whereas their three probabilities would sum to more than two. A tournament without directed triangles is transitive. This gives a single total reference extending the poset. Inverse-event inequalities exclude that reference, not a probability law chosen separately in its fibers.

## 2. Common-score alternative

Let \(\mathcal C=\overline{\operatorname{conv}}\{d(P):P\text{ in the actual family}\}\). Exactly one of the following holds:

1. There is \(\theta\ge0,\ \sum_i\theta_i=1\) such that \(\theta\cdot d(P)\ge0\) for every actual \(P\) in the family.
2. At most \(m+1\) actual members \(P_j\), with nonnegative mixing weights summing to one, have a convex combination of their profiles strictly negative in **every** coordinate.

Indeed, (1) excludes (2). Conversely, if \(\mathcal C\) meets the open negative orthant, openness gives a finite convex combination of actual profiles there, and Carathéodory's theorem reduces its support to at most \(m+1\). If they are disjoint, separation gives a nonzero linear functional bounded below on \(\mathcal C\) by its supremum on the open negative orthant. Its weights must be nonnegative, since otherwise that supremum is infinite; the supremum is then zero. Normalize the weights. No finiteness of the family of actual posets is needed. For honest integer counts one can scale each mixing coefficient by the corresponding \(1/|\mathcal L(P)|\), and the resulting strictly negative vector can be certified with rational coefficients.

The statement is an alternative only for this **bank of allowed comparisons**. A mixture of profiles is not a new poset and cannot refute the balanced-pair conjecture. It explains why opposing reference directions, different actual predecessor sets, and different genuine exterior incidences sometimes require distinct fixed scores. Conversely, two different proofs of the same common-score inequality are not two increments in the source ledger.

## 3. Proof workflow

1. Prove the actual source entrance and note which inverse events really have the specified reference directions.
2. Count admissible insertions under true predecessor and successor restrictions. Keep labeled orders in a shared gap unless there is a proved equality of their weights.
3. Establish the same signed inequality on that exact law. Per-word nonnegativity is a useful sufficient condition, not a requirement: a real negative word may be repaid by other actual words if their use is proved disjoint or their combined multiplicity is bounded.
4. If no fixed score is possible on an entire class, use the alternative to distinguish a counterexample to the method from a counterexample to the target. Split by true defining relations or add genuinely available inverse events. Then check every original alias before counting coverage.
