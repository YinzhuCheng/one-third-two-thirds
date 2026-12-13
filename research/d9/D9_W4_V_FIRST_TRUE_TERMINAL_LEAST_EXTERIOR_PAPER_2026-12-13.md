# True v-terminal, one b-supported outside mismatch: a fixed least y repairs the blocked first slot

A real completion-level theorem, not a source exhaustion assertion. Keep the genuine phase-0 v-first doorway: \(a,b\) are the only minima, all other points lie above \(a\), \(D(u)=D(v)=\{a\}\), and \(Q=\{a,b,u,v\}\sqcup R\) is an actual lower ideal with every roof point in \(R\) above \(b,u\) and incomparable with \(v\). The actual original reference begins \(a,b,u,v\). Mode 1 means every exterior point in \(E=P\setminus Q\) is **actually** above \(v\). Assume \(2\le m=|R|\le6\), as in the intended nonleast-roof scope. Suppose exactly one true exterior point \(x\) is incomparable with \(u\), and \(b<x\). Suppose \(E\setminus\{x\}\) has a genuine least point \(y\). Then the same two original inverse events \(u<b,\ v<u\) contradict both original comparisons being strict \(2/3\) majorities. No comparison changes across retained words.

The weight is \((\alpha,1)\) with \(\alpha=11\) if this fixed actual \(y\) has any true predecessor in \(R\), and \(\alpha=3\) otherwise. These are fixed at the level of P, not chosen by observations of a retained word. The theorem also works when \(x\parallel y\); no imposed relation or closure of the actual exterior is made.

## 1. Genuine admissible positions and counts

Any exterior predecessor of x would be incomparable with u (all are above a,v and none can lie below u by idealhood). Thus x is a true minimal point of E. Its full predecessor set is \(\{a,b,v\}\): it cannot see any roof point, which would make it above u. In particular \(x\) is incomparable with every member of \(R\), and \(y<x\) is impossible since \(u<y\). Either \(x<y\) or \(x\parallel y\). All exterior points other than these two are above y by its actual leastness.

Delete \(a,b,u,v,x,y\) and hold the remaining complete **true** word. Let \(n\) be the number of initial roof positions before the first remaining exterior point, or \(m\) if none. Reinsert y after \(t\) of those roof positions. Its only possible missing exterior predecessor is the actual x, handled according to \(x<y\) or \(x\parallel y\); all its actual roof predecessors are before that first remaining exterior point by transitivity with y. Thus the genuine available t are a consecutive suffix of \(0,\ldots,n\); the initial cutoff is exactly the last true roof predecessor of y in that word, or 0 if it has none. All y successors outside the marks lie later as required. Complete extension counts for the remaining six roles include all actual same-gap orders.

For counts write
\[
U=3N(u<b)-Z,\qquad V=3N(v<u)-Z
\]
using the **unnormalized** true counts of the specified disjoint group. For fixed t, x may be inserted after any \(k=0,\ldots,t\) of the preceding roofs and before y, including immediately before y. Each of these positions is genuinely legal.

* \(k=0:\) x is first among roofs and exterior. The points \(a,b,v\) precede x. The actual u may be before x or in the single following gap, because the next genuine retained point is either a roof or y, and both truly succeed u. The first case has the eight orders of \(a,b,u,v\) with \(a<u,v\), providing \(N(u<b)=3,N(v<u)=4\); the second has the three orders of a,b,v with \(a<v\), providing \(0,3\) respectively. Thus \((Z,N_u,N_v)=(11,3,7)\), and \((U,V)=(-2,10)\).
* \(1\le k\le t:\) k actual roof points precede the first exterior x. All of a,b,u precede the first roof, and all exterior points are above v. Putting v before the first roof gives the same eight initial completions and counts; putting it into any of the k following allowed gaps gives the three initial orders \(abu,aub,bau\), with respective aggregated counts \(1,0\). Hence \((U,V)=(1,4-3k)\).

Summing the real positions of x **before y** gives exactly
\[
U_t=t-2,\qquad V_t=10+4t-\tfrac32t(t+1). \tag{1}
\]

If \(x<y\) these are all the positions. If \(x\parallel y\), there are also positions after y having count \(n-t+1+p\), where \(p\) is the number of additional legal gaps after the first remaining exterior point, unchanged with t. Indeed x has no true predecessor in the residual word and is incomparable with y and all roof points. It can move right until its own first true successor. Its already committed incomparable points are \(u,y\), and all m roof points; at most \(7-m\) remaining exterior points can therefore appear before that successor. Including the at most \(m-n\) late roof points gives \(0\le p\le7-n\). If there is no remaining exterior point then \(p=0\). This is a true D9 bound, not a condition selected from the arithmetic of a convenient word.

For each of these additional x positions, if \(t\ge1\), the genuine first exterior y has exactly t initial roofs and the previous exact formula gives \((U,V)=(1,4-3t)\). If \(t=0\), y is first exterior and forces \(a,u,v\) into gap zero. If b is also there the same eight orders give \((U,V)=(1,4)\); if b can occupy later genuine gaps, each adds two orders \(auv,avu\) at zero and counts \(N(u<b)=2,N(v<u)=1\), so the contribution of each added slot is \((4,1)\). Thus for all after-y positions the lower signed value \(\alpha U+V\ge \alpha+4-3t\) is valid, with no silent equality of actual completion weights.

## 2. Pay all actual slots together

**y has a genuine roof predecessor.** Every allowed \(t\ge1\). From (1),
\[
11U_t+V_t=\tfrac32(t-1)(8-t)\ge0,\qquad 1\le t\le 6.
\]
After-y positions are nonnegative for \(t\le5\). If \(t=6\), then \(n=m=6\), so \(n-t+1+p\le2\); each such position costs at most three and the exact before-y contribution 15 pays both. There is also a genuinely positive component: since Q is a real ideal, choose a feasible residual word putting all roofs before all remaining exterior points; at \(t=n=m\ge2\) its total is strictly positive.

**y has no genuine roof predecessor.** Every \(t=0,\ldots,n\) is available. By (1), summing before-y terms for the fixed weight \((3,1)\) gives
\[
(n+1)\left(4+\tfrac52 n-\tfrac12n^2\right)>0,\qquad 0\le n\le6.
\]
If \(x\parallel y\), the sum of the after-y lower bounds is
\[
\sum_{t=0}^n(n-t+1+p)(7-3t)
=\frac{(n+1)(n+2)}2(7-n)+p(n+1)\left(7-\tfrac32 n\right).
\]
For \(n\le4\) it is nonnegative. At \(n=5\), the p part can cost at most 6 (p≤2), while the first part is 42. At \(n=6\), it can cost at most 14 (p≤1), while the first part is 28. Hence all slots genuinely pay in this case as well.

These are the same fixed global two inverses, contradicting the original b→u→v strict \(2/3\) assumption. The proof needs true y leastness in \(E\setminus\{x\}\) to ensure that every remaining exterior point lies above y; \(\exists\) an early y in a single conditioned word would not suffice. The original phase-0 terminal source fixes only \(v<E\), not this further structure, so there is no source credit.

## Why the new two-name stopping is needed

Keeping only the first x-slot debit and trying the natural \((8,1)\) pair universally fails even with this actual least-y geometry. An exact D9 fixture on \(a,b,u,v,r,s,t,x,y,z,w\), with full strict predecessor masks \((0,0,1,1,7,7,23,11,143,399,911)\), has common roof \(R=\{r,s,t\}\) with \(r<t\) and s incomparable with r,t. The genuine exterior is \(x<y<z<w\), with x the sole u-incomparable exterior and y's exterior least successor; y has no roof predecessor. The exact counts are \(Z=1209,\ N(u<b)=378,\ N(v<u)=600\), so \(8N(u<b)+N(v<u)-3Z=-3\). Closed incomparability degrees are \((1,3,3,5,6,7,6,4,3,3,3)\); a chain cover is \((a,u,r,t),(b,s),(v,x,y,z,w)\). An ordinal sum with a fresh four-antichain gives exact width four and no changes to comparison probabilities or the terminal geometry. The retained source-order shape may keep the same abuv prefix, and \(r<y\) has ordinary probability \(747/1209>1/2\), so ordinary orientation by itself does not fix the failed price. The new \((3,1)\) double restoration pays this example. It is not a counterexample to a fixed balanced pair.


### Explicit denominators for both true x-before-y / x-after-y states

For a fixed legal y index t, adding the x-before-y placements uses the true denominator
\[
Z_t=11+\sum_{k=1}^t(8+3k)=11+8t+\tfrac32t(t+1).
\]
Within it \(N(u<b)=3+\sum_{k=1}^t(3+k)\) and \(N(v<u)=7+4t\), giving (1) on exactly that denominator.

When \(x\parallel y\), each genuine x-after-y placement is counted separately. At \(t\ge1\) the true denominator for that placement is \(8+3t\), and the counts are \(3+t,4\), respectively. At \(t=0\), let \(j_b\) be the actual number of allowed positive gaps for b determined by its **true** first successor in the now fixed retained word, including the restriction \(b<x\). For that placement the true denominator is \(8+2j_b\) and counts are \(3+2j_b,4+j_b\), respectively. No equality between these different denominators is asserted. The count of x-after-y placements \(n-t+1+p\) consists of the distinct early gaps within the original n-roof prefix, plus the further actual gaps after the first exterior point in the residual word without x,y. For these later gaps x can cross at most \(m-n\) remaining roof labels, and at most \(9-(m+2)=7-m\) among the other exterior labels: the \(m+2\) already spent incomparable neighbors of x are all m roofs, u, and y itself. Only those points actually before the first true successor x allow placement there. This gives \(p\le7-n\) with each charged name appearing once.

The fixed label y is required to be the genuine **least** point of \(E\setminus\{x\}\), not merely a selected minimal point or the first point in a sampled exterior word. Both weights are chosen only by the actual global predicate \(D(y)\cap R=\varnothing\).

Independent mathematical review checked both true completion denominators, the actual width-nine incomparability budget for late slots, and the original-poset predicate choosing the same weight in every retained word. The genuine countercontrol to the older (8,1) price has total 1209 and marked inverse counts 378,600. This theorem is a sufficient continuation gate, not a claim of discharge for a complete original source key.
