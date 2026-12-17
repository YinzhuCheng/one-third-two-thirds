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

## Matched actual successors: the whole-law swap can change the exterior order

Fix distinct real labels \(u,v,S\) in any finite poset, with \(D(u)=D(v)\), \(u<S\), and \(S\parallel v\). Write \(D\) and \(U\) for complete strict predecessor and successor sets. Put
\[
X=U(u)\setminus\big(U(v)\cup\{S\}\cup U(S)\big).
\]
Assume \(X\) is a true antichain and has fixed, pairwise distinct named mates \(y_x\in U(v)\setminus U(u)\) satisfying
\[
D(y_x)=(D(x)\setminus\{u\})\cup\{v\},\qquad U(x)\subseteq U(y_x)\quad(x\in X).
\]
Then the uniform original law satisfies
\[
2\Pr(v\prec u)+\Pr(S\prec v)\ge1.
\]
No width, degree or source guard is needed for this paired subdomain. This is a sufficient matching criterion, not a characterization of all posets satisfying the inequality. In particular it rules out both displayed probabilities being strictly below \(1/3\); by itself it does not select a balanced pair or sign any original key.

Let \(B_u\) mean that a true successor of \(u\) occurs before \(v\), and define \(B_v\) symmetrically. Unblocked words with \(u\prec v\) and \(v\prec u\) pair by exchanging their literal positions, since lower sets agree and the later-moving label crosses no successor. Consequently \(1-2\Pr(v\prec u)=\Pr(B_u)-\Pr(B_v)\).

For a word in \(B_u\cap\{v\prec S\}\), all early blockers of \(u\) are precisely the members of \(X\) that precede \(v\); call this nonempty set \(A\). Exchange \(u,v\) and simultaneously exchange each \(x\in A\) with its actual \(y_x\). Distinct mates are incomparable: a mate-to-mate relation would put a point above \(v\) in another mate's prescribed lower set and hence below a member of \(X\). An \(X\)-point cannot be below a mate, since the exact lower-set identity would put it below another \(X\)-point or below itself; it cannot be above a mate because it does not wait \(v\). Thus there are no extra comparable pairs among the exchanged members besides the required leaf-to-own-side relations. The earlier-moving mate has its true predecessors in place, with \(v\) now at the old \(u\)-slot, and the later-moving \(x\) is still before its true successors by \(U(x)\subseteq U(y_x)\). All original blockers crossed by the later-moving \(u\) have moved with it, and the earlier \(v\) has the same true lower set. The resulting original word is in \(B_v\). Its designated mates before the new \(u\) identify exactly \(A\); switching back is unique. This gives \(\Pr(B_u)-\Pr(B_v)\le\Pr(B_u\cap\{S\prec v\})\le\Pr(S\prec v)\) and proves the inequality.

### True calibrations and the two stopping lines

Label the common seven positions \((a,b,u,v,C,S,R)\), zero-based. The complete masks and original-law counts in the two true matched models are as follows. The last count is the number of words in \(B_u\cap\{v\prec S\}\); it is not a count of whole-poset counterexamples.

| Model, complete masks | Width, max degree | Mates | \(N\) | \(N(vu)\) | \(N(B_u)\) | \(N(B_v)\) | \(N(Sv)\) | Matched words |
|---|---|---|---:|---:|---:|---:|---:|---:|
| \((0,0,1,1,3,5,5,9,173)\) | \(4,7\) | \(6\mapsto7\) | 910 | 385 | 245 | 105 | 175 | 70 |
| \((0,0,1,1,5,7,7,9,11,303)\) | \(5,7\) | \(4\mapsto7,\ 6\mapsto8\) | 3364 | 1528 | 780 | 472 | 396 | 384 |

The global score \(2N(vu)+N(Sv)-N\) is \(+35,+88\). In the width-five model, fix exterior order \(\mathtt{897}\) on the three true outside labels. Its \((N,N(vu),N(B_u),N(B_v),N(Sv),\text{matched})\) counts are \((786,310,226,60,132,94)\), giving score \(-34\) in that actual exterior alone. The actual paired map sends 58 of its 94 words to exterior \(\mathtt{789}\), six to \(\mathtt{879}\), and 30 stay in \(\mathtt{897}\); **64** really cross exterior order. For \(\mathtt{789}\) and \(\mathtt{879}\) the corresponding counts are \((1399,687,281,256,132,149)\) and \((1179,531,273,156,132,141)\). One cannot use this proof to assert positivity on each exterior word, and an equal-weight average of those three conditions is not the original law.

In contrast, if the match for \(C\) is omitted and only \(R\) is matched, the true width-four degree-five model \((0,0,1,1,5,7,7,11)\) has exact counts \((348,120,126,18,64,62)\) in the same order. Its original-law score is **\(-44\)**. This is a failure of the stated inequality after dropping a needed complete matching hypothesis, not a counterexample to existence of balanced pairs. No abstract mixture is used; no source count or grade changes.

## NEON-D9-1217-N: a fixed equal-successor pair, and what the Hall condition means

Project reconstruction and independent review, without reproducing the outside submission. Keep the true marked ideal \(H_{47}=(a,b,u,v,C,S,R)\) of masks \((0,0,1,1,5,7,7)\). The following conclusion needs the actual complete upper-set conditions
\[
U(C)=U(R),\qquad U(u)\setminus\{C\}\subseteq U(b).
\]
There is no mate hypothesis and no assumption about which remaining blockers have mates. With the whole-poset uniform original law, the checked NEON conclusion is
\[
\frac13<\Pr(R\prec C)<\frac12.
\]
A further independent sharpening of the same two maps gives \(2/5<\Pr(R\prec C)<1/2\) below. Neither bound is asserted sharp; no width or degree budget is used beyond the actual true structural hypotheses.

### Two disjoint true images and the equal-successor bijection

Let \(\mathcal A=\{C\prec b\}\). In every word in \(\mathcal A\) the three positions are \(u\prec C\prec b\). Keep all other positions and compare two maps on exactly these named positions:
\[
(u,C,b)\longmapsto(u,b,C),\qquad (u,C,b)\longmapsto(b,u,C).
\]
The label \(b\) has no true predecessor, so its early move is legal. When \(u\) moves later to \(C\)'s old position, no additional true \(u\)-successor can be crossed: every such successor other than \(C\) waits \(b\), and \(C\) itself moves later. Moving \(C\) to the old \(b\)-position is legal because every true \(C\)-successor waits \(R\), and \(R\) already truly waits \(b\). True lower relations are also preserved: \(C\) waits only \(a,u\) and \(a\) remains before all three affected places. Both maps are injective by their literal inverse on the same three named positions. They are disjoint, one having \(u\prec b\prec C\), the other \(b\prec u\prec C\), and each is disjoint from the source \(C\prec b\). All three classes have \(a\prec b\). Writing \(q=\Pr(C\prec b)\) yields \(3q+\Pr(b\prec a)\le1\).

Independently, swapping \(C,R\) pairs all words in \(\{R\prec C\}\) exactly with those in \(\{b\prec C\prec R\}\): \(D(R)=D(C)\cup\{b\}\), \(R,C\) have the same true successors, and the earlier \(R\) position in the inverse already follows \(b\). The leftover \(C\prec b\) always has \(C\prec R\). Therefore
\[
2\Pr(R\prec C)+q=1 .
\]
The true prefix \((a,u,C,b)\) is available, so \(q>0\); the true prefix \((b,a)\) gives \(\Pr(b\prec a)>0\). These facts give the checked original strict interval.

**Project sharpening.** In both maps \(R\) stays in place and \(C\) moves at most to the old \(b\)-position, which is before \(R\). Thus the three disjoint classes all lie inside \(C\prec R\). Another disjoint subset of this event is \(\mathcal B_*=\{b\prec a,\ C\prec R\}\), genuinely positive by the extendible prefix \((b,a,u,C)\). With \(r=\Pr(R\prec C)\), one has
\[
3q+\Pr(\mathcal B_*)\le\Pr(C\prec R)=\frac{1+q}{2},
\qquad
r\ge\frac25+\frac{\Pr(\mathcal B_*)}{5}>\frac25 .
\]
Thus the fixed labeled comparison gives a paper balanced exit in this true subdomain even without a matching; it is not a new directory key and need not be the only balanced pair.

Three complete checked true tails of \(H_{47}\) and their original counts:

| appended complete masks | width, max degree | \(N\) | \(N(vu),N(Sv),N(RC),N(Cb),N(ba)\) |
|---|---|---:|---|
| \((11,39)\) | \(4,6\) |942| \(288,285,438,66,252\) |
| \((11,39,47)\) | \(5,7\) |3552| \(1120,1056,1668,216,952\) |
| \((11,39,223)\) | \(4,6\) |1371| \(440,349,633,105,362\) |

Each count is from the original full law and verifies \(2N(RC)+N(Cb)=N\). The computed histories do not identify a uniquely necessary balanced pair.

### A per-word Hall condition does not relax the fixed-mate condition

Use the \(X\) and mate eligibility in the preceding matched-successor section. For a word with \(v\prec S\), the blockers before \(v\) form a true induced lower ideal in \(X\). Conversely every induced lower ideal \(A\) of \(X\) occurs as exactly this visible set: place a true extension of \(\downarrow A\cup D(v)\) first (here \(\downarrow A\) includes \(A\)), then place \(v\). This is a true lower ideal before appending \(v\), contains neither \(v\) nor \(S\), and intersects \(X\) exactly in \(A\); a true extension of that prefix completes to the actual whole poset. In particular all of \(X\) appears in one actual blocking prefix (when nonempty). Requiring a distinct valid mate assignment for the blockers of every real word therefore already requires an injective assignment on **all** of \(X\); any such assignment restricts in the other direction. The complete predecessor identity itself forces the matched \(X\) to be an antichain: if \(x_i<x_j\), the identity would put \(x_i\) below \(y_{x_j}\), hence \(u<y_{x_j}\), contrary to its eligibility. The per-word version provides no strictly larger matching domain.

Without a surviving mate even \(|X|=1\) can fail: on the complete four-point masks \((0,0,1,1)\), take \(u=0,v=1,S=2,x=3\); exact counts \(N=8,N(vu)=2,N(Sv)=3\) give \(2N(vu)+N(Sv)-N=-1\). This example does not need a six-point minimum claim or an assumption of a nonempty proper subset of \(X\). No outside scripts, abstract assignment or source grade are part of this section.
