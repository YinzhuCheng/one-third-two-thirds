# W7 Q03: audited paper proof of the final single-far endpoint orientation

**Verdict and scope.** In the original \(q=(2,3,3)\) two-outer-order true placement model, fix the remaining endpoint orientation \(f\to v\to\cdots\to t\), with \(f\) the singleton pure far mark on the split wing, \(v\) in the same-wing near group \(N\), and \(t\) in the other group \(Q\). Both of the actual books pass strictly, with \(H_e/Z_e<13.3<40/3\). No bound on a shifted path, a coefficient table, or optimization is needed. This completes the outstanding **single-far endpoint orientation**, not all internal opposite-neighbor cases, double-far, or the native whole-width key crosswalk.

## Audit of the score and the actual state mass

Integrate the singleton far gap \(z\) without moving any point in the model. Its conditional factor is \(y+d_f\) and its true probability of occupying the far slot is \(c=d_f/(y+d_f)\). Then the fixed path satisfies
\[
S(c)=(1-c)S(0)+cS(1),\qquad S(1)=6+R,\quad S(0)=R-6q_v.
\]
Here \(R\) is the score of the same six-label path remainder, and all three expressions use the same other probabilities and the same density. Thus an upper bound \(L_0\) on the score with \(f\) central and \(L_1\) with \(f\) far gives \(H_0/Z_0\le L_0+(L_1-L_0)\Pr_0(f\text{ far})\) when \(L_1\ge L_0\). The initial term is not \(6c\) plus an independent worst-case remainder.

For direct verification of the common-score geometry, split the actual remainder into its successive \(N_j,Q_j\) runs. Write \(a_j,b_j\) for the near run's first and last outside probabilities, \(s_j,h_j\) for the opposite run, \(T_*\) for the true last sign, and \(D=\sum b_js_j-\sum_{j<k}a_{j+1}h_j\). The exact result is \(S(c)=6c+(1+6c)a_1+7h_k-7D-T_*\). The identity follows from the same-wing differences and the true cross-wing comparison \(p+q-pq\); the terminal correction is applied only once. Subtracting the real last edge discount gives the claimed range-product bound for the remainder. The worst \(k=2,\ell\ge3\) central-state bound is 8, not an estimate derived by disconnecting the first forward passage: the same-gap range bounds and the stated positive quadratics justify it. No symmetry of actual endpoint labels is needed.

Write \(U(C)\) for the six named marks' true factorial mass with real outside set \(C\), and \(r=6-|C|\). The two far-mark states multiply that mass by \(r+1\) and \(d_f\) in the base book. There is no independent geometric draw for this mark. To bound its unconditional far probability, the base weight on the inclusion lattice is log-supermodular: every group factorial, including the central factorial with reversed count, has convex discrete log, and the depth product is modular. Increasing any depth increases an increasing-event probability, since its derivative with respect to the log-depth is the covariance with that label's outside indicator. **This applies to probabilities, not scores.** The path estimates always keep the original true depth.

For both groups nontrivial, capacity and \(d_f\ge2\) bound the ordered six other depths by \((1,2,2,3,3,3)\). In particular there are at most three depth-3 labels other than \(f\): if there were all four distinct full depths present among the others, their pure depth-2 neighbors would be ruled out on both wings by \(n_a+f_a+f_{a+1}\le2\); the remaining pure far label cannot then have depth 2. At least one of the five pure labels is depth 1 because each wing admits at most two pure labels of depth at least two, and it is not \(f\).

Independently checked the reciprocal-depth omission formula and its genuinely weighted moment. With the upper multiset and \(A_0=\sum\lambda_r,\ M_0=\sum(r+1)\lambda_r\), the criterion for the half bound is \(M_0-3A_0\ge0\). For groups (3,3) the symmetric-sum lower bound is \(41/54\); for (2,4) moving both \(1/3\) reciprocals into the smaller group decreases this moment, and direct substitution gives \(71/216\). The exchange uses the same two competing groups, not separate extrema. For a singleton group the weaker universal \(2/3\) bound follows from the first two omission coefficients.

## Increment is paid by its true share

In the second book the extra component is exactly the event that all five actual pure marks remain outside. Its true share is \(\theta=Z_+/(Z_0+Z_+)\). Bounding that increasing event by covariance monotonicity yields \(\theta\le1/4\), or \(\theta\le2/9\) when both groups are nontrivial and the mixed group has at least three labels. The four actual mixed-label states give \(H_+/Z_+\le17\) or \(263/17\), not a separate passing condition. One uses the same original fixed path in the identity
\[
H_1/Z_1=(1-\theta)H_0/Z_0+\theta H_+/Z_+.
\]
The tightest rounded bound in the five run topologies is \(13.280\), leaving strictly positive room below \(40/3\). This proves the result with real conditional averages and small symbolic cases rather than a window or path table.

## Transfer: the mechanism survives, the one-half number does not

A width-independent proof template is: keep the signed state change on the actual incident comparisons; bound their price under the original common density; use only increasing-event estimates to bound each true state or incremental component's mass. Do not transfer the W7 half-probability as a width-6 constant.

An explicit genuine width-6 check with the two-order cut \((3,4,4,4)\) makes this distinction. Take the fixed path
\[
40\to31\to04\to22\to20\to03
\]
and wings \((0,3,5,3,3,5)\) in gap coordinates (central gap 4). The two actual mixed windows are 31 and 22, the far pure mark is 40, and all true window and capacity restrictions hold. Exact original factorial mass in the base book is \(65096\), with \(42896\) on the far-40 state, hence \(P_0(40\text{ far})=5362/8137>1/2\). The base and combined balances for weights \((5,6,6,6,5)\) on this same named placement are nonetheless \(451880,442664>0\). This refutes transplanting the raw half-mass bound, not the width-6 endpoint balance. The useful migration target is a joint bound keeping the true first-edge debit and actual crossing with the central length, instead of weakening to two independent maxima.
