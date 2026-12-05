# W626: a joint rank budget when no fixed exclusive is among the first three

**Result.** Following W625, a small **fixed set** of actual exclusive labels can furnish an alternate whole-poset comparison even if no member individually has a uniform early rank. For true least e and m≤7, a set of nonleast candidates whose average actual rank is at most three (jointly, within each original target or in the actual target mean) is enough. In three-direct Δ9 the native size guard is m≤6. A genuine nonmodule width5 Δ9 control has no nonleast label always at rank≤3; the least anchor fails, but its three actual first children share ranks 2,3,4 and give balanced fixed anchors. Another actual Δ9 control shows a child with rank≤4 really can fail, so an averaged guarantee must not be interpreted elementwise. No conjecture counterexample or source-grade change.

## 1. Joint actual rank and exact inverse mass

As in W623–W625, actual incomparable u,v have the same entire strict downset D and nested real strict uppers (U(u)=C\cup S, U(v)=C), (m=|S|). For each original full word $\tau$ in v<u, let (d_\tau) be the number of allowable nonzero stable-rotation inverse lengths (they form the interval 1,…,(d_\tau)), and let (r_\tau(x)) be x's original rank inside S. Every comparison and count is on the original poset. Its total (N=\sum_\tau(d_\tau+2)), and a specified x∈S satisfies
\[
q_x=\Pr(v<x)=p_0\left(1+mathbb E_\tau\min(d_\tau+1,r_\tau(x))\right),qquad
p_0=\Pr(v<u).
\]
Here the expectation is uniform over all actual target words v<u and is not a new choice of exterior tape. Each inverse width k is identifiable by the first k exclusive labels in its target tape and contributes iff (k<r_\tau(x)). The exact inverse tests are W624's stationary original lower prerequisites before each shifted exclusive and all shared uppers after the last shifted site. Nothing is assumed about a chain cover or external-module symmetry.

Assume e is a true least in S. The original u,v pair is already balanced unless (p_0<1/3), by the ordinary inverse. Its genuine least-anchor probability is (q_e=2p_0) exactly by swapping u,v on $\{v<u\}\leftrightarrow\{u<v<e\}$. Hence if (p_0≥1/6), either the original pair or fixed v,e works. The new case is (p_0<1/6), so the least anchor really fails below 1/3.

Fix a nonempty label set (Z⊆S) **before any exterior order is chosen**. Suppose the actual target mean of its average internal rank is at most (M); a pointwise joint sum bound (M|Z|) certainly suffices. Then
\[
\frac1{|Z|}\sum_{x∈Z} q_x
\le p_0\left(1+\mathbb E_\tau\frac{1}{|Z|}\sum_{x∈Z}r_\tau(x)\right)\le (M+1)p_0.
\]
If each candidate has its whole original lower bound (q_x≥1/3) (for example the W625 rank lower bound ((L_x+1)/(m+2)≥1/3)), and $ (M+1)p_0≤2/3 $, **one fixed x in Z** balances. One may choose the minimizer of these full original probabilities (lexicographically on ties), not a varying function of $\tau$ or of E.

Under a genuine least e, take only nonleast candidates. Each is truly above e, hence (q_x≥3/(m+2)≥1/3) when (m≤7). In the native three-direct Δ9 situation v is already incomparable with distinct u,w,b plus all of S, yielding (m≤6) independently of that abstract lower bound. If the least fails ((p_0<1/6)) then in particular (M=3) makes the upper bound strict.

A concrete fully structural case: suppose Z is a true initial block of k exclusive labels after e, $S=\{e\}\oplus Z\oplus R$, where the ordinals denote that **every** earlier member is a genuine predecessor of **every** later member; comparisons within Z and R are arbitrary. Then the true Z ranks are 2,…,k+1 in some order and their average is exactly (M=(k+3)/2). The test is (p_0≤4/[3(k+5)]). In particular a genuine three-child block has (k=3,M=3), so it applies whenever the least fails, even if no single child has rank≤3 in all actual words. No outside incidence is equated or deleted. More generally a by-comparison sufficient joint rank budget is
\[
\sum_{x∈Z}r_\tau(x)
\le \frac{|Z|(|Z|+3)}2
+\#\{(x,y)\,:,x∈Z, y∈S\setminus(Z\cup\{e\}), x\not<_{P}y\}.
\]
Indeed ranks include their within-Z ranks and the common earlier e; each other label can contribute only if it is not a genuine successor of x. This budget or any tighter actual joint support check can replace the three-label block hypothesis.

A second, purely mass-based corollary without a rank-block assumption: take Z=S∖{e}, with m≥2. The exact average identity simplifies further to
\[
\frac1{m-1}\sum_{x≠e}q_x
=p_0\left(\frac{m+4}{2}-\frac1{m-1}\mathbb E_\tau\binom{m-d_\tau}{2}\right).
\]
This is because the ranks are 2,…,m and truncating each r at d+1 removes exactly the sum (1+⋯+(m-d-1)). In particular (p_0≤4/[3(m+4)]) suffices even with completely unrestricted nonleast geometry (provided (m≤7) for the lower balance). Any true inverse-depth deficiency can only improve this sufficient mass bound. Neither criterion asserts a qualifying named label always exists outside its stated scope.

## 2. Real Δ9 nonmodule with no fixed-rank≤3 nonleast anchor

Actual natural labels ((a,b,u,v,w,e,x,y,z,r,T)), closed masks
\[
(0,0,1,1,1,5,37,53,37,501,1023).
\]
a lies below every other vertex except true global minimum b; b succeeds to T alone. u,v,w each have actual strict lower set {a}. The genuine exclusive set over v is exactly (S=\{e,x,y,z,r\}), with e genuinely least, x,y,z incomparable, and r genuinely above all three children. A real outside test w<y is present but w misses x and z, so the exclusive set is not a true module. No nonleast has guaranteed internal rank ≤3: each child actually attains fourth rank (place w early, then use a true branch permutation with it last), and r is fifth. The joint rank budget is exact9. Actual incomparability degrees (1,9,3,8,6,3,5,4,5,2,0). Width5 by real antichain {b,v,x,y,z} and chain cover (a,u,e,x,r,T), (w,y), plus z,v,b.

The original labeled arithmetic removes b,v temporarily and gives a true reduced word a then u,e, a permutation of x,y,z, and r, with actual w before y. If y has branch rank k=1,2,3 there are two permutations, and w can be in precisely 2+k after-a sites before y in those words. Thus 24 original reduced skeletons, each with eight actual v sites after a and then ten genuine free b sites before T. N=1920. For each of the six branch orders exactly one w site is before u, so v<u counts (24+6)·10=300. Hence original u<v=27/32 and v<e=5/16, both fail. Exact child v-before counts are x=z=1140 and y=1240. For y the body rank is always 3+k, giving (10·2\sum_{k=1}^3(2+k)(3+k)=1240). For x the rank sums over the legal w sites at k=1,2,3 are respectively 33,39,42 (w contributes +1 exactly when placed before x), giving 1140. Thus fixed x,z are 19/32 and y is 31/48; all balance in this particular parent but the proof does not require that. Independent full predecessor DFS reproduced N1920, u<v1620, v<e600, v<x1140, v<y1240, v<z1140.

## 3. A genuine elementwise-failure pressure control

Retain the same genuine exclusive shape and add real b<y, hence b<r, plus an outside q genuinely above only a,b and below T. Use labels ((a,b,u,v,w,e,x,y,z,r,q,T)) and closed masks
\[
(0,0,1,1,1,5,37,55,37,503,3,2047).
\]
b remains a genuine global minimum (its true future tests are now retained); q is incomparable with u,v and all branch labels, and neither an exclusive nor a fourth leaf with lower set {a}. v has exact degree9, full vector (1,7,4,9,7,4,6,4,6,2,8,0); width5 by {v,x,y,z,q} and chain cover (a,u,e,x,r,T), (w,y), (b,q), z, v. All three children still physically have ranks2,3,4 in real targets, and joint rank sum9.

Here b cannot be reinserted with a constant free weight because y and q genuinely test b. Exact original labeled traversal keeping every predecessor gives:
\[
(N,\#(u<v),\#(v<e),\#(v<x),\#(v<y),\#(v<z))
=(8988,7544,2888,5405,6036,5405).
\]
Thus least still fails ((2888/8988<1/3)) but y—the genuine member of the rank2–4 block—now fails **above** 2/3 ((6036>5992)). Fixed x or z balances (5405/8988). This countercontrol rules out the weaker shortcut “every rank≤4 child works” and shows why an average over fixed candidates must be converted to one choice after summing the *whole original law*. It does not refute the block theorem, the previous rank≤3 rule, or balance existence. No ledger change.
