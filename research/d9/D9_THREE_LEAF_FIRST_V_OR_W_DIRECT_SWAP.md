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

## NEON-D9-1217-Q: one true exception to the equal-successor exit

This section gives a project reconstruction of the reviewed outside bound, then separates the stronger project bounds and their true stopping lines. Keep the genuine \(H_{47}=(a,b,u,v,C,S,R)\), with complete masks \((0,0,1,1,5,7,7)\), and assume
\[
 U(C)=U(R),\qquad U(u)\setminus(\{C\}\cup U(b))=\{e\}, \qquad e\parallel C,R,b .
\]
Then \(U(e)\subseteq U(b)\), by transitivity and the exception set. Put \(q=\Pr(C\prec b)\), \(r=\Pr(R\prec C)\), \(t=\Pr(b\prec a,\ C\prec R)\), and \(\beta=\Pr(e\prec C\prec b)\), all in the actual uniform original law. The equal-successor swap in the preceding section still gives \(2r+q=1\). The true prefix \(a,u,C\) shows \(q>0\).

### The reviewed one-exception bound, then an improved paper bound on each real fiber

From \(C\prec b\), swapping \(C,b\) gives one whole image in \(a\prec u\prec b\prec C\prec R\). The rotation \((u,C,b)\mapsto(b,u,C)\) still gives a second image when \(e\) did not block \(u\) (exclude \(e\prec C\prec b\)); all other successors of \(u\) besides \(C\) wait \(b\). These classes, the source, and \(b\prec a,\ C\prec R\) are disjoint in \(C\prec R\), giving \(3q-\beta+t\le1-r\). For a second disjoint packing, the original \(\beta\) class, its \(b,C\) swap, and the ensuing \(C,R\) swap all have \(e\prec b\). Move \(b\) through \(e\) in these three images: \(b\) is minimal and every successor of \(e\) already waits \(b\), so the move is legal and the new class has \(u\prec b\prec e\prec R\). Another copy of the original \(\beta\) class, by swapping \(b,e\) and then \(C,R\), gives \(u\prec b\prec R\prec e\prec C\). Finally the surviving rotation image and \(b\prec a,\ C\prec R\), together with their \(C,R\) swaps, are disjoint in \(b\prec u\). Taking the four disjoint classes yields \(5\beta+2q+2t\le1\). Thus
\[
 29q+14t\le7,\qquad r\ge (11+7t)/29,\qquad r<1/2 .
\]

**The project fiber improvement.** All these maps move only \(b,u,C,R,e\) (and the positions of the other real labels are unchanged). Fix one actual deletion word without these five and the five occupied slots. Let \(N\) count the real restorations, \(Q\) the actual \(C\prec b\) restorations, \(T\) those in \(b\prec a,\ C\prec R\). Then \(29Q+14T\le7N\). In \(C\prec b\) the order on \(u,C,b,R\) is forced, and \(e\) has at most four positions, all after \(u\). If \(Q=1,2,3\), the integer lower bounds on \(N\) are \(5,9,13\), so \(Q/N\le3/13\). When all four placements are legal, the first slot is after \(a\), \(e\) is released by the second slot, \(b,u\) have deadlines at least slot 4 and \(C,R,e\) at least slot 5. These inequalities allow every one of the 18 internal orders (the only restrictions are \(u<C,R,e\) and \(b<R\)). Consequently \(Q=4,N=18\), giving no larger fraction. When \(Q=0\) the assertion is immediate. This proves \(r\ge5/13\) on each real five-slot fiber without using a finite classification as a theorem. Two true fibers attain it: use \(H_{47}+(5,135)\), deletion/slot pattern \(a,v,\square,\square,\square,\square,z,\square,S\), or \(H_{47}+(13,143)\), pattern \(a,\square,v,\square,\square,\square,z,\square,S\) (the two appended points are \(e,z\)). Each fiber has \(N=13,N(RC)=5\); these are not global sharpness examples.

If a fiber allows \(b\prec a\), its first slot before \(a\) can only hold \(b\). Every restoration then has \(b\prec a\) and its \(C,R\) involution shows \(r=1/2\). The full-law strengthening is
\[
 r\ge \frac5{13}+\frac3{26}\Pr(b\prec a)>\frac5{13}.
\]
Moving \(b\) to the first position has at most \(\nu(b)+1\) inverse choices per word (the labels before \(b\) are all truly incomparable with it). Thus D9 already gives \(r\ge103/260\). Separately, moving the three designated \(a,u,C\) to the front in order has at most \(10^3\) preimages in D9, since each is truly available after the displayed earlier letters; every moved-past label is incomparable. It gives \(r\le999/2000\). These estimates are not asserted sharp.


### Sharp degree threshold for just \(b\): \(14\) guarantees \(r>2/5\)

This project strengthening subsumes the weaker \(\nu(b)\le12\) bound. No width cap and no degree cap on any other point is assumed. Work in one genuine word obtained by deleting \(b,u,C,R,e\), before fixing the five occupied slots; raw insertion indices count the number of base labels already placed. Let \(A\) be the actual release hole just after \(a\), \(L\ge A\) the release of \(e\) from its true base predecessors other than \(u\), \(B\) the last hole allowed for \(b\), \(H\) the common \(C,R\) deadline, and \(E_0\) the \(e\) deadline. In the absence of a true first successor take the end hole. The \(u\) deadline is at least \(B\), since in the base every \(u\)-successor waits \(b\); \(H,E_0\) are both at least that \(u\) deadline. All first \(B\) base labels genuinely miss \(b\). Since \(u,C,e\) separately miss \(b\), \(B\le \nu(b)-3\le11\). For the sign consider \(N-5Q=2(5N(RC)-2N)\) on the actual completions.

Only two five-slot types can owe: \((N,Q)=(13,3),(18,4)\), each of debt 2. To see this, the possible \(Q\) words insert \(e\) into the chain \(u,C,b,R\) at positions \(2,3,4,5\). The first two choices require \(b,u\) windows to admit at least position 4 and the common \(C,R\) deadline to admit 5; position 4 for \(e\) only requires \(b\) to reach 3, and position 5 only requires \(C,R\) to reach 4. When \(Q\le1\), the fiber inequality \(7N\ge29Q\) and integrality suffice. For \(Q=2\), the two possible \(e\)-levels each permit at least five \(b,u,C,R\) orders: with \(b\) capped at position 3 these are levels 4 and 5, and otherwise they include levels 3 and 4 or 4 and 5. Thus \(N\ge10\). For \(Q=3\), the full early release and common deadline give either 18 minus the five words excluded by forbidding \(e\) in position 5 (\(N=13\)), or 18 minus the three excluded by prohibiting \(e\) in position 2 (\(N=15\)). For \(Q=4\), all 18 are available. Many other fibers can have zero or positive balance and need not be used as donors.

Split the actual early interval \([A,B]\) into \(l\) low holes before \(L\) and \(h\) high holes, with \(m=h+l\le11\). The number selecting \(k\) weakly ordered slots with at most one low hole is
\[
 F_k=\binom{h+k-1}{k}+l\binom{h+k-2}{k-1}
\]
(for \(h=0\) use \(F_k=0\) when \(k\ge3\)). One low hole can only contain the first \(u\) among the restored \(u,C,R,e\), which does not obstruct that true order. For \(h>0\),
\[
 \frac{F_{k+1}}{F_k}=
 \frac{(h+k-1)(h+k+(k+1)l)}{(k+1)(h+k-1+kl)}
 \le \frac{m+k}{k+1};
\]
the nonnegative cross-product difference after cancellation is \(k\,l(l+1)\). Pay each kind of debt with the following actual restorations of the **same** deletion word.

| last raw hole \(j\) of debt group | all debt in this group at most | disjoint positive restorations |
|---|---:|---|
| \(j\le B\), grouped over **all** such \(j\) | \(2F_5\) | Put \(b\) in raw hole 0; choose the other four early holes by \(F_4\). With \(u\) first of these, \(C,R,e\) have six orders, all \(Q=0\): reserve \(6F_4\). |
| \(B<j\le E_0\) (so necessarily \(j\le H\) in the debt) | \(2F_4\) | For this fixed \(j\), putting \(b\) at raw 0 and choosing the other three early holes by \(F_3\) gives six words of \(Q=0\). Another six units per early choice come from the two-late-hole reserve below. |
| \(B<j,\ E_0<j\le H\) | \(2F_4\) | For this fixed \(j\), the raw-0 donor has four words of \(Q=0\), since \(e\) cannot use \(j\). In addition take a two-late-hole donor with \(b,u,e\) in the three early holes and \(C,R\) in the two slots at \(j\), giving six words of \(Q=0\). |

In the first row a negative group must be the four-hit type, and the whole five-early selection is counted together. For the second row's two-late reserve, use the same \(F_3\) early choice, \(b\) **not** in raw 0, and both last slots in raw \(j\). The only prohibited orders among the 18 are \(u,C,e,b,R\) and \(u,e,C,b,R\), because \(b\) cannot occupy the fourth slot; these are both \(Q\)-words. This gives \(N=16,Q=2\) and hence a positive reserve of 6. In the third row \(e\) cannot use either late slot, so the \(3\cdot2\) count is the three early orders with \(u\prec e\), times both \(C,R\) orders. All these choices are pairwise disjoint by the actual last hole, number of late slots, or whether \(b\) uses raw 0. In particular no donor is charged to two cases. The ratio bounds give \(2F_5\le6F_4\) for the first row and \(2F_4\le7F_3\) for the other two, less than their reserves \(12F_3,10F_3\). Thus every real deletion word has nonnegative balance.

Strictness holds after mixing with the **true original weights**. The prefix \(a,b,u,S\) really extends, and gives a deletion word beginning with \(a,S\), hence \(B=A=1\). There can still be a negative five-slot type in that word, as many labels may share a raw hole. But all applicable ratios there are at most 1, so a real debt is strictly overpaid. If there is no debt, moving minimal \(b\) to raw 0 gives a strictly positive fiber. Therefore the whole law has \(N-5Q>0\), proving \(r>2/5\). The width-five construction below shows that replacing 14 by 15 is impossible when this is the only degree parameter.


### True stopping lines, and a whole-law limit outside the degree bound

For reproducibility the descriptions below give complete strict predecessor sets by taking the transitive closure of the stated true relations and no others. In all constructions begin with \(H_{47}\) and \(D(e)=\{a,u\}\).

- **The large-degree strengthened alternative fails in true width five.** Add an \(X\)-chain of length 25 whose first point waits \(C,R\), and whose third point additionally waits \(e\); add a separate \(Y\)-chain of length 300 with first point waiting \(a,v\). There are no extra relations between these chains, or requiring \(S\) to wait them. A true five-antichain is \(\{C,S,R,e,Y_1\}\); the chains \((a,v,Y),(u,C,X),(b,R),(S),(e)\) give the upper width bound. The complete 333-point example has maximum degree 329 and actual counts
  \[
  \begin{aligned}
  Z&=33966283533615722714292892878864096279606639072,\\
  N(RC)&=13582737380123871823424665988757474701884740528,\\
  N(Ce)&=23104511341704289895751564781577602282690132944,\\
  N(be)&=29459723503070676344300171799656830277545871712.
  \end{aligned}
  \]
  Thus \(r<2/5\) and both \(C\prec e,b\prec e\) have probability above \(2/3\), even though \(D(e)\subseteq D(C)\cup\{v\}\). This rejects the unlimited-degree claim that when \(r\le2/5\) one of those two comparisons must balance. It does **not** reject an alternative conditioned on \(r<1/3\), or any D9 statement; \(R,C\) are themselves balanced in this example.
- **The obstruction at \(\nu(b)=15\) needs far fewer special vertices and proves the degree threshold is exact.** Add \(T_1<\cdots<T_{10}\) waiting \(a,v\); let \(z\) wait \(T_{10}\) and \(b,u,C,R,e\); append a chain \(X_1<\cdots<X_n\) waiting \(z\). Do not make \(S\) wait \(z\) or the \(X\)'s. This has true width five: \(\{C,S,R,e,T_1\}\) is a five-antichain, and use chains \((a,v,T,z,X),(u,C),(b,R),(e),(S)\). The actual labels incomparable with \(b\) are \(a,u,v,C,e,T_1,\ldots,T_{10}\), so \(\nu(b)=15\). Before appending the \(X\)-chain the two classes \(S\prec z\) and \(z\prec S\) give \((Z,N(RC))=(896896,386568)\) and \((86814,34671)\). The first count is unchanged; in the second \(S\) can occupy each of the \(n+1\) slots of the new chain. For \(n=509\) this gives \((45172036,18068778)\) with \(5N(RC)-2Z=-182\); \(n=508\) gives \(+91\). Thus allowing one more incomparability for \(b\), with no other degree restriction, does not guarantee \(2/5\). It does not address the unrestricted infimum.
- **A construction below \(7/18\) for the full law in width six.** Add an independent chain \(Y\) of length \(L\), waiting only \(a,v\) in the head. In a different branch add a chain \(T\) of length \(m\) waiting \(a,v\); let \(z\) wait the last \(T\) and \(b,u,e\), but not \(C,R\); append an \(X\)-chain of length \(n\) waiting \(z,C,R\). No relation makes \(S\) wait for the release. The first \(T,Y\) points with \(C,R,S,e\) certify a six-antichain; \((a,v,Y),(T,z,X),(u,C),(b,R),(S),(e)\) are a six-chain cover. First take \(L\to\infty\) at fixed \(m,n\): the insertion weight of \(Y\) in a held word is a polynomial in \(L\) of higher degree the earlier \(v\) appears. Its leading mass forces the true first two letters \(a,v\). Then take \(n\to\infty\): \(X\) weights the words where \(S\) is still after the release \(\max(z,C,R)\) by \(n+1\), versus weight 1 for earlier \(S\). Conditional on 0, 1 or 2 of \(C,R\) after \(z\), the bare true counts \((Z,N(RC),N(Cb))\) are \((18,7,4),(13,5,3),(6,3,0)\). Mixing in the real \(T\) chain gives weights \(\binom{m+5-i}{5-i}\) for \(i=0,1,2\); these are the possible interleavings with the \(5-i\) labels before \(z\) after \(a,v\). Thus with \(s=m+4\) the limit is
  \[
  r=\frac{7s^2+32s+60}{18s^2+83s+120},\qquad
  18N(RC)-7Z=-\binom{m+4}{4}+12\binom{m+3}{3}<0\quad(m>44),
  \]
  where the last difference refers to the limiting weighted bare counts. Taking parameters large in the specified order yields actual whole-poset counterexamples to a general \(7/18\) lower bound. This is **not** a width-five or D9 counterexample and the iterated limits are not a simultaneous limit claim.

No new original obligations or grades are assigned. The private answer and its programs are not part of this record.

### NEON-D9-1217-T: the exact unrestricted infimum is already approached in width five

Keep the same one-exception hypotheses. With no degree or width bound the actual strict conclusion is
\[
 r>\frac{59-6\sqrt{74}}{19}=:r_*,
\]
and \(r_*\) is an infimum, not a finite equality. True width-five examples already approach it; no width-six hypothesis is needed for sharpness.

Put \(q_*=(12\sqrt{74}-99)/19=1-2r_*\). Fix the same deletion word and true holes as above, but allow arbitrary early interval length. In addition to \(F_i\), define \(G_5=\binom{l+1}{2}\binom{h+2}{3}\) for five early slots with exactly two low slots below \(e\)'s release, and \(F'_5=F_5+G_5\). Five early slots with at most one low give the full \((N,Q)=(18,4)\), those with exactly two low give \((15,3)\) (precisely the three orders with \(e\) second are removed). At price \(q_*N-Q\), these provide at least \((18q_*-4)F'_5\), since \(15q_*-3\ge18q_*-4>0\).

The only individual fiber that can have \(Q/N>q_*\) is \((13,3)\); all the other nonempty types have \(Q/N\le2/9<q_*\). A \((13,3)\) fiber has the first four slots early with at most one low, and only the last raw hole \(j\) beyond the \(e\) deadline while within the common \(C,R\) deadline. If there are \(k\) such possible late holes, the entire debt is at most \((3-13q_*)kF_4\). As disjoint donors take three early slots from \(F_3\) and the last two weakly ordered slots from those \(k\) late holes. There are \(F_3\binom{k+1}{2}\) such genuine fibers, each with the three early orders of \(b,u,e\), the two late orders of \(C,R\), and \(Q=0\). The five-early, one-late and two-late classes do not overlap.

If \(h=0\) there is no debt. Otherwise let \(a_0=h+2,\ Z_0=\binom{h+2}{3}\). Direct binomial identities give
\[
 F_3=Z_0(a_0+3l)/a_0,\quad F_4=Z_0(a_0+1+4l)/4,\quad
 F'_5=Z_0[(a_0+1)(a_0+2+5l)+10l(l+1)]/20 .
\]
Subtracting \(4F_4^2/5\) from \(F_3F'_5\) gives the positive factor \(Z_0^2/(20a_0)\) times
\[
 a_0(a_0+1)+6(a_0+1)l+(15-a_0)l^2+10(a_0+3l)l(l+1);
\]
the last term absorbs even \(-a_0l^2\). Thus for \(w=kF_4/F'_5\) it suffices that
\[
q_*\ge\max_{w\ge0}\frac{4+3w}{18+13w+12w^2/5}.
\]
The derivative has sign \(5-48w-18w^2\); the maximum is at \(w=(\sqrt{74}-8)/6\) and equals \(15/(33+4\sqrt{74})=q_*\). With real debt the strict product bound makes the finite payment strict, and without debt each nonempty fiber is already strict. The result is on the original whole law, because all payments happened within a single deletion word before restoring its natural weight.

**A true width-five sharp family.** In the head above take \(D(e)=\{a,u\}\). Keep a chain \(T_1<\cdots<T_m\) waiting only \(a,v\), then a chain \(Z_1<\cdots<Z_s\) with first point waiting \(T_m,b,u,e\) but not \(C,R\), and an \(X\)-chain of length \(n\) whose first point waits \(Z_s,C,R\). Add no other relations except transitivity. The antichain \(\{C,S,R,e,T_1\}\) and chain cover \((a,v,T,Z,X),(u,C),(b,R),(S),(e)\) certify width five. At fixed \(m,s\), let \(n\to\infty\) first. In a held word without \(X\), its first true release \(\max(Z_s,C,R)\) has already received every other label except possibly \(S\). If \(S\) is later it has \(n+1\) slots in the new chain; if earlier there is only one restore. Thus the limiting base words are the actual \(S\)-late class. In its \(a\)-first part, \(a,v,T_1,\ldots,T_m\) form a carrier of exactly \(m+2\) early slots; the \(s\) late slots are the successive \(Z\) locations. The five-mark counts are
\[
 Z_a=18\binom{m+6}{5}+13s\binom{m+5}{4}+6\binom{s+1}{2}\binom{m+4}{3},\quad
 Q_a=4\binom{m+6}{5}+3s\binom{m+5}{4}.
\]
These are respectively the all-early, one-last-late, and two-last-late terms from the true slot calculation. In the \(b\)-first part \(Q_b=0\), and its actual count is \(6\binom{m+5}{4}+4s\binom{m+4}{3}+2\binom{s+1}{2}\binom{m+3}{2}=O(m^4)\) when \(s=O(m)\). Now let \(m\to\infty\) with \(s/m\to\alpha=(\sqrt{74}-8)/30\). The leading \(Z_a\) is of order \(m^5\) and \(q\to(4+15\alpha)/(18+65\alpha+60\alpha^2)=q_*\). This reconstructs the infimum by true finite width-five instances with arbitrarily large parameters in the indicated order, not by replacing their original law with an abstract mixture.

**Sharp value at \(\nu(b)=14\).** In the preceding degree-threshold model instead take only \(T_1,\ldots,T_9\) and make \(z\) wait for both \(C,R\) as well as \(T_9,b,u,e\); let the growing \(X\)-chain wait \(z\). The width remains five and \(\nu(b)=14\). With \(S\) late the fixed true count is \(Z=60060,Q=12012\); adjoining \(X_n\) multiplies that class by \(n+1\). The early-\(S\) residual has fixed positive \(Z-5Q\). Hence all finite values are above \(2/5\) and tend to it. It is the normalized residual \((Z-5Q)/Z\), not the unnormalized integer numerator, that tends to zero. Neither of these sharpness families is claimed to meet D9. No directory change.
