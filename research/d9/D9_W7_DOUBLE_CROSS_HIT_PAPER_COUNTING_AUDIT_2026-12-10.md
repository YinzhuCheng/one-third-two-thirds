# Width-seven double cross-hit: independent audit of the analytic global counting proof

This replaces the 10,201-model integer part in Q01 for the exact six named incomparable sets; it is not a new whole-width statement. All probabilities are uniform over the original real extensions. The deduction applies to the double-sharing, double-hit pattern with its witnessed real labels. No balanced pair is selected conditionally on a side-order fibre.

## Uniform real slicing

Use the literal forced-prefix/suffix block decomposition of the earlier finite proof. Each block has the corresponding actual six fixed named labels, possible seventh antichain label, and the subset of six special outside points. This is an exact word bijection with the induced central extension set. Each completed central order has the same open-simplex volume.

For the two sums use (A,B,C,a,b,c,d)=(x,q,y,α,L2,β,R1) and (q,x,y,L2,α,R1,β), respectively. Of the special lower points A entails b, B entails a, C entails both a,b, when present. A is before c and R2, B before d and R2, C before R2. The real z label is a common minimal predecessor of c,d,R2, and has no comparison with A,B,C. The only possible same-side comparisons between distinct special outside labels are L2<L1 and R1<R2 by inclusion of their actual incomparable sets. Thus a,b have no earlier central constraints; c,d have no later special-side bound except possibly R2.

Write \(D=4-3([A<B]+[B<C])\). Restrict first to b<B if b exists; deleted weight is nonnegative since B precedes both A,C there. If the optional cross relation a<c exists, it can be temporarily deleted: in any newly feasible region a≥c, the only triples are ABC and ACB, with weights −2 and +1. Exchange the actual B,C in the ACB words; it is a volume-preserving injection into ABC since both are past a,b, and earlier B does not cross its sole additional true successor constraint d. Added integral is nonpositive. This is the only exchange needed; added words are not claimed original.

Fix other coordinates, including b and R2. Rescale the interval from common lower L to common upper U to [0,1], and set \(\lambda=L/(U-L)\). When integrating the actual a, its factor is \(f(\min(B,C))\) with \(f(t)=\min(T,\lambda+t)\) and cutoff T from its actual other fixed successors, or f=1 if a absent. Thus f/(λ+t) is nonincreasing. For c,d use actual limits \(c\in[\max(A,\ell_c),u_c]\), \(d\in[\max(B,\ell_d),u_d]\). They have upper limit at least 1; if one is absent, a length-one dummy integration over [1,2] represents its missing constant factor 1, not a new poset label. Integrating the real minimal z yields the crucial factor \(\lambda+\min(c,d,1)\). Therefore the residual unnormalized B density h(t), before the independent C/a factor, is nonnegative, decreasing, concave: it is an integral of a nondecreasing nonnegative W over \(d\in[\max(\ell_d,t),u_d]\), with
\[
W(d)=\int_{\ell_c}^{u_c}\min(c,1)(\lambda+\min(c,d,1))\,dc.
\]
At fixed B=t and d≥t, the conditional A<t probability is an average of the nonincreasing function \(\min(1,t/\min(c,1))\). Enlarging the c-range toward [0,1] by deleting the later tail and restoring the lower portion increases this average; decreasing d to t on that range also increases it by the monotone density ratio. Actual larger lower bounds cannot hurt this upper estimate. Exact evaluation yields
\[
\Pr(A<t\mid B=t)\le2t-t^2-\frac13 D_\lambda(t),\qquad
D_\lambda(t)=\frac{t^3(1-t)^2}{\lambda+t}.
\]

## One positive kernel, no model enumeration

Let \(s=1-t,\ F(t)=\int_0^t f(x)\,dx\). Integrating C gives a lower bound on total D proportional to
\[
J=\int_0^1 h(t)\{(1+3s^2+D_\lambda)F(t)-(2-3s^2-D_\lambda)s f(t)\}\,dt .
\]
After reversing the integral order, write J=∫fK. The normalized kernel \(K(1-s)/(s h(1-s))\) is negative on \(s\le7/15\), and strictly increases from there to a positive value at 1. To check: put H(s)=h(1-s), \(R(s,v)=H(sv)/H(s)\); monotone concavity gives \(0\le R\le1\) and \(s\,\partial_s R\ge-R\). Also \(0\le D_\lambda\le1/16,\ |D_\lambda'|\le1/4\). The normalized kernel upper bound on the first interval is \(-1+4s^2+1/8<0\), and the bound for s times its derivative on the second is \(-1-1/16+6s^2-3s/8\ge83/1200>0\). So K changes sign once, positive to negative in t. The moving cutoff f may therefore be replaced by f0=λ+t up to one positive factor (its ratio to f0 decreases).

For f0, the integrand factor is bounded below by \(P(t)+\lambda(1-3s+3s^2)\), where
\[
P(t)=t-5t^2+7t^3-4t^4+2t^5-t^6/2.
\]
It suffices to integrate P against nonzero decreasing concave h. In the reversed argument, such H is a limit of nonnegative combinations of constants and \(\min(s,k)\). The constant integral is 19/420; for \(\min(1-t,k)\), put v=1−k, obtaining \((1-v)Q(v)/1680\) with
\[
Q(v)=9+9v+9v^2-271v^3+429v^4-159v^5+65v^6-15v^7.
\]
Both half-interval Bernstein expansions in the nonnegative basis \(u^j(1-u)^{7-j}\) have positive coefficients; the two sequences after scale 128 are (1152,8640,27936,46064,40808,19356,4770,591) and (591,3504,11760,32032,61600,69888,41216,9728). Independently checked by exact integer expansion, along with the truncated integral identity. This gives uniform positivity per nonzero concave h, transferred to its continuous limit with lower bound proportional to h(0). Thus both real global comparison sums are strictly <4/3. Use the unrestricted original-word swaps \(\pi(q,y)\ge1/2\), \(2\pi(y,x)=1-\Pr(E\cup F)\) to choose one global balanced pair among (x,y), (q,y), (x,q).

## Role of the actual common predecessor

There is a tiny exact relaxed-slice check: with only (A,B,C,a,c,d), required edges \(a<B,C,\ A<c,\ B<d\), the unsigned true totals are N=45 and the two event counts are both 30, so the sum is exactly \(4/3\). Add the genuine z with z<c,d: N=181, the two event counts are 118 and117, and the integer margin \(4N-3(118+117)=19\). These are independent check counts, not the proof of the uniform theorem. They show why discarding the common predecessor's factor forfeits strictness even in a very small admissible relaxation. This is a paper fixed-polynomial/continuous-kernel proof without central-model enumeration; the earlier finite certificate remains an independent check.
