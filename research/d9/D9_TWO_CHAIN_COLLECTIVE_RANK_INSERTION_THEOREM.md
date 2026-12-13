# Collective ranks under the true insertion law for b<c

## Theorem

Let P be a finite poset, b an actual minimal point, and the complete strict predecessor set of c be {b}. Let K=P minus the strict successors of c, so K={b,c} plus the actual points incomparable with c. Take any integer M≥|K|−1, and let ell be the number of **known distinct** strict successors of b in K besides c. Put N=M−ell; this is at least one. At integer 0≤x≤M define
```
G(x) = sum_{k=1}^x min(N,k) / sum_{k=1}^M min(N,k).
```
Let S be a fixed set of h distinct names (1≤h≤|K|−2) in K\{b,c}, all preceding c in the original reference. Define H(q)=sum_{i=1}^h G(i+q) on integers 0≤q≤M−h and extend H by linear interpolation. In an original uniform extension count E, the number of pairs (z,y) with z∈K\(S∪{b,c}), y∈S, and z preceding y. If 0≤e≤E[E] under the original uniform law, then
```
sum_{y in S} Pr(c before y) >= H(e/h).
```
In particular, under a fixed candidate strict-majority reference, a lower bound e can count 1 for each actual required predecessor pair and 2/3 for each distinct incomparable pair guaranteed in that reference order. If H(e/h)≥h/3, the fixed original reference is excluded. The test subset S is fixed for the original source entrance, not chosen from a sampled extension.

## Proof

Fix a complete true word after deleting b,c. The two insertion lengths n≤m are the numbers of actual gaps no later than the first real retained successor, or the true endpoint when none exists. Indeed any strict successor of c is also above b. Every letter before the first such successor of c is in K, so m≤M. Before the first true successor of b, the retained letters are in K and none of the ell known true b-successors can appear. Thus n≤|K|−1−ell≤N. Inserting c at gap k, numbered from zero, gives exactly min(n,k+1) lawful b placements; if the gap is shared, only the true order b<c is allowed.

For any lower bound r on a retained test label's one-based rank, the probability of c before that label is at least the prefix mass of the first r slots of this distribution, with value one if r≥m. Extend the support to M, which cannot increase the prefix mass, and then replace n by N on the common support. The ratio min(n,k+1)/min(N,k+1) is nonincreasing in k, so the latter replacement cannot increase the prefix mass either. This yields the lower bound G(r).

Use the ranks r₁<...<r_h of S in the retained word restricted to K\{b,c}; these are lower bounds for the corresponding full retained ranks. Then r_i−i are weakly increasing and their sum is E. If two offsets differ by at least two, give one unit from the first largest offset to the last smallest offset. This preserves the sorted offsets and can only decrease the sum of G(r_i), since G has nondecreasing increments and the earlier affected rank is smaller. Repeating terminates at q and q+1 for E=hq+j. The j unit increments of G from the larger offsets occur at the last j ranks and are at least j/h of the sum of all h unit increments. Consequently the sum is at least H(E/h). The slopes of H are sums of nondecreasing increments, so H is convex and nondecreasing. Average using the actual number of original b,c completions for every retained word, then apply Jensen to obtain the claimed bound. No retained words have been given an artificial equal weight.

## Corollaries and real calibration

For h=1 this is the [common-support convex singleton rank guard](D9_W4_TWO_CHAIN_FIXED_MAJORITY_RANK_LIFT_PAPER_2026-12-13.md). At genuine terminal c-last take S=K\{b,c}, h=M−1=|K|−2, e=0 and ell=0. Then G(i)=i(i+1)/(M(M+1)), so H(0)=h/3. This recovers the [terminal rank exit](D9_W4_FOUR_MARK_RELEASE_AND_TERMINAL_INSERTION_PAPER_2026-12-12.md). The proof does not replace a sharper true word-dependent cutoff or a separate legal rotation rule.

For an actual nonterminal example, take masks (0,0,1,1,2,5,5,5,37,47,1007); the first ten names form the marked ideal, and the final label belongs to the real K. The five-antichain {3,4,6,7,8} and chain cover (0,2,5,8,10),(1,4),(3,9),(6),(7) certify exact width five, and the original incomparability degrees are at most nine. In the legal marked reference `0126758349` take S={8,3}, M=10 and N=9 from one already known actual b-successor. The guaranteed outside-S rank sum is e=13/3+11/3=8; H(4)=G(5)+G(6)=2/3. Both singleton bounds are only G(16/3)=17/54. Exact original ideal recurrence gives Z=9204, with inverse counts 4668 and 2110 for c before 8 and c before 3. This demonstrates a strict improvement of the inference over the singleton bounds, not that this example is a different source key or has no other paper proof. The independent review checked the likelihood-ratio step, the rank compression, Jensen under the original completion weights, and the example. In the frozen width-five source, the concrete example is not a two-chain source literal. An exact applicability audit of the 1,147 remaining two-chain keys (1,397 original aliases) found no new key under the present common-support rank bound. This is a scope limit, not a negative test of the theorem. A genuinely stronger estimate would need to retain additional source relations or the actual word-dependent cutoffs.
