# V311 Q8: two true rooted arms, original bank c<v, r<c, s<t

**Independently checked mathematical proof.** Source coverage is audited separately.

Let the degrees of incomparability in P be at most nine. Its **actual lower ideal** with names a,b,u,v,c,r,s,t in that order has full strict predecessor masks
\[
(0,0,1,1,2,5,p,q),\qquad p\in\{11,13\},\quad q\in\{37,39,45,47\}.
\]
In particular r waits for u, s waits for a,v and one of {b,u}, and t waits for r with optional b and v, but t never waits for s. Let each genuinely first exterior label, whenever present, be a true successor of at least one of c,r,s. The actual upward support family is \(\{18,37,64+p\}\). No other external hypotheses.

In the full original uniform law,
\[
P(c<v)+P(r<c)+P(s<t)>1 .
\tag{1}
\]
All three events are the original native bank, not a path chosen after conditioning. In a raw native canonical K with these exact masks and whole measured completion, a possible genuine first exterior above neither c,r nor s is in \(K=P\setminus U(c)\) and cannot be above t (t is above r). Its predecessors are among the first five labels, giving raw mask at most31, which would canonically preempt raw7 of mask at least37. This is the source interface to verify, not a mathematical assumption inferred from an arbitrary labeling.

## No loss outside five true low patterns

Fix one entire actual exterior order and the corresponding simplex of exterior coordinates. The mark-filling signed volume uses score \([c<v]+[r<c]+[s<t]-1\). Let \(\xi\) be the first exterior coordinate or the endpoint if empty; true low marks are before it. When c is low and v high, r low and c high, or s low and t high, the signed score is nonnegative pointwise by a forced win. If the first exterior requires r without c low, the second win applies. If it requires s and t high, the third applies. If it requires s and t low, r is also low, so either c high pays or c is low. Therefore outside the already nonnegative statuses we can assume c and v are both low; this forces a,b low as well.

With r high, t is high; if s low this pays, so retain the two patterns with both s,t high and u low or high (masks 31 and 27). With r low u is low, so all first six marks are low. If s,t are both high we have mask63; if t low and s high we have191; if both low all eight are low. The remaining pattern, s low and t high (mask127), is already nonnegative and will also supply a useful exact positive donor. This classification exhausts all true statuses, without checking signs on ranked exterior configurations.

Take normalized low volumes in units \(\xi^{|J|}/|J|!\). The fixed low masses and exact truncated centered counts (temporarily omitting a possible high/high s<t), denoted (Z,N), are
\[
\begin{array}{c|c|c}
\text{low }J&Z&N\\\hline
27&6&-3\\
31&20&-11\\
63&45&-7\\
127,\ p=11&111&76\\
127,\ p=13&105&77
\end{array}
\]
Mask191 has respectively \((84,2),(78,1),(63,-7),(60,-7)\) across q=37,39,45,47. The all-low counts across the same q are
\[
\begin{array}{c|rrrr}
p=11&(245,104)&(234,103)&(218,95)&(212,95)\\
p=13&(252,114)&(232,108)&(224,105)&(210,100).
\end{array}
\]
All are elementary exact moments of the fixed common marked chamber. To reproduce them without a ranked profile program, fix the low base \(a,b,u,v\) in \([0,1]\) with \(a<u,a<v\) where the respective variables are present. A low r integrates over \([u,1]\), a low c over \([b,1]\), a low s over \([L_s,1]\) with \(L_s=\max(v,b)\) or \(\max(v,u)\), and a low t over \([L_t,1]\) with \(L_t=\max(r,[b],[v])\) using the true optional parents from q. In the first readout replace c length by \((v-b)_+\); in the second replace it by \(1-\max(b,r)\) if r is low, otherwise the readout is zero. In the third readout, when s,t are low replace their factor by
\[
\mathcal A(L_s,L_t)=
\begin{cases}
(1-L_s)(1-L_t)-(1-L_t)^2/2,&L_s\le L_t,\\
(1-L_s)^2/2,&L_s\ge L_t .
\end{cases}
\]
When s is low and t high the readout equals the full low mass, and when s is high and t low it is zero. These formulas yield the displayed integers by sorting the four base marks (eight orders), splitting r at b,v when necessary, and using the monomial simplex integral \(\prod_i(i+\sum_{j\le i} k_j)^{-1}\) on \(\prod_j x_j^{k_j}\). On the shorter masks simply omit absent variables and constraints. Equivalently legal low words give the same exact integers (not possible real upper-continuation profiles). For example the all-low hit faces at p=11 are \((65,147,137),(64,136,137),(50,126,137),(50,120,137)\); at p=13 they are \((62,164,140),(61,144,135),(47,142,140),(47,128,135)\).

## Integrate the three joint debts against the same real caps

Pass to the homogeneous rate-one exponential-gap representation for this actual exterior simplex. All signed fill volumes have degree eight, so the entire uniform simplex expectation differs by one common positive factor. The genuine first \(\xi\) is independent of all later gaps and has shape one, hence each low factor has mean one. Measure high coordinates relative to \(\xi\). Let \(S,T\) be the actual excess cutoff of s,t respectively, each a prefix sum of the same actual post-\(\xi\) gaps. The shape of S is at most five: actual s has the four marked incomparables c,r,t and exactly one of b,u, and every exterior before its first true successor is incomparable to s. The endpoint has the same real gap count. Thus \(E S^2\le30,E S^3\le210,E S^4\le1680\).

- **Mask27:** u,r,t are high with \(0\le u\le r\le t\), and s is high. Fix a true high t. The s lower is either 0 (p=11) or u (p=13). For t<S its exact signed contribution after integrating s is \(6t-3S\) or \(6t-3u-3S\), respectively. Here u≤t, so there is no fake lower clipping; if t≥S, all possible s are earlier than t and this part is nonnegative. At fixed t the true u density after integrating r is proportional to \(m-u\), \(m=\min(t,\text{actual r excess cutoff})\), and is truncated at the actual u cutoff. Its average is at most \(m/3\le t/3\). Hence the signed conditional mean is at least \(5t-3S\), with available (u,r) area at most \(t^2/2\). The full negative payment is at most
\[
\int_0^{3S/5}(3S-5t)t^2/2\,dt=81S^4/3000.
\]
It is also at most \(3S T^3/6\) by discarding all positive s<t income within this same row.

- **Mask31:** r,t are high with \(0\le r\le t\), and s has genuine lower zero. When t<S the integrated centered s-cost is \(20t-11S\); the true r length is at most t. For t≥S all possible s<t and the cost is nonnegative. The full debt is at most
\[
\int_0^{11S/20}(11S-20t)t\,dt=1331S^3/2400.
\]
A second bound obtained by discarding its positive income is \(11 S T^2/2\).

- **Mask63:** independent high t,s begin at zero. The exact signed s integral for t<S is \(45t-7S\); the t≥S part is nonnegative. The entire debt is at most
\[
\int_0^{7S/45}(7S-45t)\,dt=49S^2/90.
\]

- **Mask191:** only s high; exact possible debt at most \(7S\).

In each enlargement only the negative part is extended in its t range. The true cutoff of each mark and the real same-domain s<t income have not been interchanged or modeled as independent Gamma caps.

## Uniform sign, by one actual cap degree only

The all-low and mask127 donors together give at least \(95+76 E T\). When actual T shape ≥2, the total expected debts are bounded by
\[
(81/3000)1680+(1331/2400)210+(49/90)30+35<214<247\le95+76E T.
\]
When T is shape one, the true same-prefix moment \(E[S T^j]=(\operatorname{shape}(S)+j)j!\) if the S prefix is nonempty, and zero otherwise. The first two debts therefore sharpen to 24 and 77. The sum with the other two is \(24+77+49/3+35<153<171\). If T is identically zero, all three high-t debts vanish; only the possible \(7 E S\le35\) remains. Thus every genuine exterior order has a strictly positive signed integral. Summing their actual masses proves (1).

The proof uses one common degree-five s cap and no branch-specific numerical search; the only scalar split is whether the actual t cutoff has zero, one, or at least two post-first gaps. No paper claim for r mask3 or7, s mask15, or genuinely different first supports.
