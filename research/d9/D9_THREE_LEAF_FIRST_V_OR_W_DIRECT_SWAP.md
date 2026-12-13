# A direct swap when every exterior point waits for one of two marked labels

**Theorem.** Let \(a,b,u,v,w\) be an actual lower ideal of a finite poset \(P\), with complete strict predecessor masks \((0,0,1,1,1)\) in that order. Assume every actual point outside these five is above \(v\) or \(w\). With the uniform law on the original linear extensions,
\[
 2\Pr(v\prec u)+\Pr(w\prec v)\ \ge\ 1.
\]
In particular the genuine original reference \(a,b,u,v,w\) on these five named points is excluded as a strict majority reference. The theorem uses no bound on width or incomparable degree.

**Proof.** Write \(S(L)=2[v\prec u]+[w\prec v]-1\) for the integer score of a complete original extension. Its only negative state is \(u\prec v\prec w\), with score \(-1\). In such an extension no exterior point can precede \(v\); the actual prerequisite of any exterior point is \(v\) or \(w\), and \(w\) is later. Swap the literal positions of \(u,v\). Moving \(v\) earlier crosses no actual predecessor because their complete strict predecessor sets are both \(\{a\}\). Moving \(u\) later crosses no actual successor: none of the exterior points lies between the chosen positions, and all relevant remaining marks are incomparable with \(u\). The new original extension has \(v\prec u\prec w\), and hence score \(+1\). The swap is injective. Every other unpaired word has nonnegative score. Summing over the unchanged original law gives the claimed inequality. \(\square\)

## How the original canonical entrance forces the actual condition

Here the source's singleton three-leaf rule fixes the first five raw names and lexicographically minimizes the complete strict predecessor-mask sequence of the **actual** \(K_w=P\setminus U(w)\), using the same true upper-ideal complement as the two-chain induction. It does not minimize the original comparison reference. In the source entrance in question the next displayed raw mask is one of \(9,11,13,15\). If an actual exterior point missed both \(v,w\) as predecessors, it would lie in \(K_w\). Choose such an actual point minimal outside the retained five. Its entire strict predecessor set is among the first five and misses \(v,w\), so its complete eligible next mask is at most 7. This would preempt the printed next mask in the original canonical naming, a contradiction. Equivalently this is the [canonical-prefix upper-set lemma](CANONICAL_PREFIX_AND_ACTUAL_UPPER_SETS.md).

The mathematical swap does not require a further displayed point. The source joins below can restrict to a documented original subclass when applying this width-free theorem. No inference is available for raw masks \(3,5,7\) from this guard: such a printed label genuinely misses both \(v,w\), so an actual earlier \(u\)-successor may obstruct the swap.


## A true additional barrier x: one swap also pays a three-event bank

Suppose the same five-name head is followed in the marked ideal by \(x\) with complete strict predecessor set \(\{a,b\}\). Suppose every actual point outside the six-name ideal is above \(w\) or \(x\). Then
\[
 \Pr(v\prec u)+\Pr(w\prec v)+\Pr(x\prec w)\ \ge\ 1.
\]
The only negative word for the unscaled score (the three indicators minus one) has \(u\prec v\prec w\prec x\). Its entire actual exterior is after \(w\), so exchange \(u,w\) in their literal positions. Their complete lower sets coincide, their other marked labels are genuinely incomparable with them (except \(a\), which is earlier), and the moved \(u\) crosses no successor. The image \(w\prec v\prec u\prec x\) pays \(+1\) and has at most one preimage. This is the same exact-law comparison as the first theorem, with a different actual guard and the original three inverses.

In the canonical six-name source prefix the initial mask of \(x\) is 3. If an actual omitted point misses both \(w,x\), a minimal such point belongs to the true \(K_w\). Its entire lower set lies inside the first six names and excludes \(w,x\), so its complete admissible next mask is at most 15. A genuinely larger printed next mask preempts this possibility in the original canonical naming. This proof does not cover a different original reference with \(x\) before \(w\); the direction \(x\prec w\) must be a genuine inverse in the original reference.


## Width is a source parameter, not a hypothesis of either swap

For the first theorem the fully checked active source delta is 23 original keys / 26 aliases at width four, and 24 / 28 at width five. The additional normalized width-five key consists of original cid37/r1,r3 with complete raw masks \((0,0,1,1,1,9,9)\). In the actual marked ideal the five labels \(b,u,w\) and the two labels with complete mask 9 are pairwise incomparable, so this is not an actual width-four entrance. Both original projections retain the same genuinely relevant order of \(u,v,w\). Thus the extra coverage comes from a genuinely different eligible source, not a second proof of the same key.
