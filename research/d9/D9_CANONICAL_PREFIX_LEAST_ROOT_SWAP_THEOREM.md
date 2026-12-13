# The first root in a complete canonical list controls a fixed swap

The following statement separates source geometry from the order-theoretic inequality. There is no ambient-width or incomparability-degree parameter in the statement. Neither the source mode nor the first name in a sampled linear extension substitutes for its hypotheses.

## True hypotheses

Let Q be an order ideal in a finite poset P whose names form an actual initial segment of the complete canonical list. Let H be a distinguished ordered head of Q containing incomparable u,v. Write R=Q\H. The actual first element r of R in the canonical full list is the **least element** of R. There is a second marked element of R, whose raw position is immediately after r. Assume H is named before r, and the original target reference (not the canonical raw list) has u before v before r. Assume

1. the complete strict predecessor sets satisfy D(v) ⊆ D(u);
2. every strict successor of u in H is also a successor of v;
3. the actual phase's complete canonical list includes every exterior X incomparable with v. It uses lexicographically minimal complete predecessor masks among compatible topological namings with the phase head fixed when appropriate. In particular, a true exterior X with D(X)⊆H may be inserted immediately after r and before the next marked R element, keeping the head, r and other relative labels fixed.

Hypothesis 3 is a property of the **complete** source naming. Minimization performed only among labels already in Q does not suffice. The raw lists may fix v among their distinguished head labels even when naming a pivot-incomparability region.

## Proof

If a true exterior X is incomparable with v and not above r, choose one minimal in that set. No exterior predecessor can be below v (Q is an ideal), above v (that would compare X with v), or above r. Therefore the minimal X has no exterior predecessor. A predecessor in R would force r<X because r is least. Hence D(X)⊆H. Its predecessor mask in the first available position after r is strictly less than the bit of r, as all its predecessors have been named earlier than r. The marked element currently after r has r as a strict predecessor, so its mask is at least the bit of r. Replacing that next position by X strictly improves the full mask sequence. The topological change is legal: all predecessors of X are in H and moving X earlier cannot move it after a true successor. This contradicts actual minimality.

Every exterior point is thus above v or above r. Indeed no exterior point lies below v because Q is an ideal. Inside Q, every point of R is at or above r, and the only successors of u in H are shared. Therefore U(u)\U(v) ⊆ {r}∪U(r), with U the complete strict successor set.

In any original extension with u before v before r, exchange the two positions of u and v. The original predecessors of v are before u, and moving u later still leaves it before every actual successor (a shared successor was after v; any other is r or lies after r). All remaining label positions are untouched. This gives an injection into the order v before u before r. The score 2[v before u]+[r before v]−1 is negative exactly on the initial order u before v before r, and is +1 on the image. Thus
```
2 Pr(v before u) + Pr(r before v) >= 1
```
under the **original** uniform linear-extension law. The two fixed original majority comparisons cannot both be strict 2/3 majorities.

## Applications and boundary

- The [marked-W least-root cases](D9_W4_V_FIRST_MARKED_W_NONSATURATED_CANONICAL_SWAP_2026-12-13.md) take H={a,b,u,v,W}. W is not a successor of u. Their former mask comparison 23<39 is the root-bit argument above.
- The unmarked-W version uses H={a,b,u,v}. With r at raw index 4, any admissible bad X is supported inside H excluding v (mask at most 7 in the usual labels), and the next true marked point has r bit 16. There is no need to require r is a successor of b. Formal credit still requires an exact source check of every complete continuation entrance and literal reference; there is no requirement that all marked roots succeed b.
- With several incomparable minima of R the argument fails exactly at the next mask, which might not contain r at all. It also does not cover a genuine successor of u already in H unless it is shared. For saturated Q, the predecessor-mask step is unnecessary if genuine exhaustion already forces every exterior name after v; the fixed swap is the same.

## General form of the source step: promote an upward-closed requirement

Fix a genuine marked ideal Q filling a prefix of its complete exposed list and a fixed earlier head H inside Q. The designated marked comparison target must precede any candidate outsider in the original complete list (the prefix hypothesis ensures this). Let an upward-closed condition on the exposed elements hold for all marked elements after H (for example, being above each of several fixed roots). Suppose a real exterior element in the exposed list has that condition false. Choose a minimal violating exterior element X. When any exterior predecessor of an exposed X also belongs to the exposed list, it would be another violation by upward closure, contrary to minimality. No marked predecessor of X after H can satisfy the condition either. Thus D(X)⊆H. If each possible such X has complete predecessor mask at most B, and there is a marked element after H with mask >B, we may insert X immediately before the first such larger mask, respecting all genuine predecessors and keeping the earlier labels. As before, a complete-list canonical rule allowing this topological competitor rules out X. This does not compare differently labeled posets or invoke the reference order.

This identifies the shared part of potential width-five two-chain and v_first outer routing:
- If the actual exposed nonhead has an element marked above b,u,v, its corresponding mask has the four bits a,b,u,v. A minimal real exposure that is not above b can only have its strict predecessors among a,u,v; that mask is strictly smaller. The analogous test works for u. Consequently the complete real two-chain K, rather than just its displayed ideal, can inherit b,u support from such a source. This is not yet a fixed score for the two-chain branch.
- If the named heads include both real roof roots and the first marked nonroot lies genuinely above both, test failing to be above each root separately. The offender's mask cannot include its missing root bit and can keep only actual head predecessors; in the ordinary raw order each such bound lies below the first common nonroot mask. Where the exact source supplies these facts and the full roster, the entire real v-incomparable roof can inherit the two-common-minima condition. This step, unlike the fixed comparison theorem, is a source assumption audit; it cannot be used on a partial-name minimum or a nonmonotone condition.

### Why Q must precede the outsiders in the full list

Take the labels `(a,b,u,v,r,z,X)` with complete strict predecessor masks `(0,0,1,1,7,23,5)`. The first six labels as a set are an ideal and r is least in {r,z}. With the head `(a,b,u,v)` fixed, however, the true lexicographic suffix is X,r,z rather than r,z,X: X has mask 5, r has mask 7. Moving X after r would not be a lexicographic improvement. Exact original counts are Z=57, N(v before u)=13, N(r before v)=26, so the proposed swap comparison is negative by 5 if Q is not an original full-list prefix. This counterexample is compatible with D9. It does not affect any source-matched prefix application.
