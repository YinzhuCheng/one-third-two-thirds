# True interval extreme prices: one endpoint guard in widths six and up

This is an analytic tightening of the [true endpoint-discount price](./D9_W6_C02_TRUE_PREFIX_ENDPOINT_PRICE_2026-12-10.md). It replaces an optimization over endpoint prices, **not** the original fixed majority path. It applies to a single true exterior order, or a true mixture of several orders with all the same named comparisons.

## Contract

Conditional on the actual exterior data, the \(w\) real marked labels are independent uniform points in their allowed intervals. Use the nonnegative joint exterior measure including the *full true marked length product*, and skip zero-mass data. Define
\[
T_{ij}=\int \operatorname{E}[\operatorname{sgn}(X_j-X_i)\mid\text{exterior}]\,d\mu,\quad
k_i=\sum_jT_{ij},\quad
A_{ij}=wT_{ij}-k_i+k_j,\quad U_i=\max_jA_{ij},\quad V_i=-\min_jA_{ij}.
\]
The diagonal participates as zero. Let \(E,F\) be two distinct **actual** marks such that both endpoints of \(E\)'s interval are no later than the respective endpoints of every other interval, and both endpoints of \(F\)'s are no earlier, throughout the positive-mass exterior support. Ties are allowed. For each *original fixed path* with endpoint edge weights \(w-1\), internal edge weights \(w\), put \(H=\sum w_{ij}T_{ij}\).

If \(w\ge6\), then
\[
\boxed{2w H\le
 w\sum_i(U_i+V_i)+2(w-1)(k_E-k_F)
 -w(V_E+U_F)-(U_E+V_F)+2\operatorname{rng}_{i\ne E,F}k_i.}
\tag{1}
\]
In fact the right side is precisely the largest value of the usual endpoint-and-inner-range **upper price** over all choices of endpoints. It is not asserted that a maximizing actual path has those endpoints.

## Row comparison for truly ordered uniforms

Write \(j\preceq i\) if their two interval endpoints are coordinatewise ordered throughout the real support. Let \(b=T_{ji}\ge0\), \(d_r=T_{jr}-T_{ir}\), and \(\Delta=\sum_r d_r=k_j-k_i\). Then
\[
d_j=d_i=b,\qquad 0\le d_r\le2b\quad(r\notin\{j,i\}),\qquad \max_r d_r\le\Delta/2.
\tag{2}
\]
Here is the pointwise justification before integrating. For coordered intervals \(I=[a,b_0]\) and \(J=[c,d]\), let \(v=(b_0-c)_+\). Their signed comparison is \(1-v^2/(|I||J|)\), since a reverse ordered pair must fall inside the overlap and the wrong triangle has area \(v^2/2\). If \(v>0\), the maximum of the nonnegative CDF difference equals \(1-\min(v/|I|,v/|J|)\): the maximum is at an endpoint of the overlap and the two CDFs are linear there. Thus the signed comparison is at least the maximum CDF difference. For disjoint intervals both are at most 1, and the comparison equals 1. Against a third conditional uniform, the row comparison difference is twice the integral of this CDF difference under the third law. This proves the bounds by integration against the **same** true measure. The two equal terms \(d_i=d_j=b\) follow by skew symmetry. For any other term \(d_r\), the row total is at least \(2b+d_r\ge2d_r\); the same bound for \(d_i,d_j\) is immediate. No conditional moment ratio is taken under a changed window weight.

Now
\[
-\Delta\le A_{jr}-A_{ir}=wd_r-\Delta\le(w/2-1)\Delta.
\]
The difference of the two row maxima and the difference of the two row minima each lies between these bounds. In particular, writing
\[
P_s=2(w-1)k_s-wV_s-U_s,\quad
Q_t=-2(w-1)k_t-wU_t-V_t,
\]
gives
\[
P_j-P_i\ge(w/2-1)(k_j-k_i),\quad
Q_i-Q_j\ge(w/2-1)(k_j-k_i)\quad(j\preceq i).
\tag{3}
\]

## Retaining the true inner pair

For actual endpoints \(s,t\), telescoping the row-mean potential on this same path gives
\[
2wH\le w\sum_i(U_i+V_i)+P_s+Q_t+2\operatorname{rng}_{i\ne s,t}k_i.
\]
This follows by \(A_{ij}\le (U_i+V_j)/2\) and by charging only the two actual discounted endpoint edges. With \(E\preceq s\) and \(t\preceq F\), (3) bounds the loss in replacing \(s,t\) in the price by \(E,F\). The inner range can increase on restoring an extreme only by its true gap from the next admissible extreme. Hence
\[
 \operatorname{rng}_{i\ne s,t}k_i\le
 \operatorname{rng}_{i\ne E,F}k_i+(k_E-k_s)+(k_t-k_F).
\]
To see this even with ties, if \(s=E\) the remaining maximum cannot exceed the maximum after excluding \(E,F\); otherwise any increase is at most \(k_E-\max_{i\ne E,F}k_i\le k_E-k_s\), unless \(s=F\) in which case the same bound with \(k_s=k_F\) is larger. The minimum side is the reversed argument. Since \(w/2-1\ge2\) for \(w\ge6\), the two price gains cover the possible increase in inner range. Thus the endpoint upper price is largest at \(E,F\), proving (1).

## D9 uses and boundaries

- In width 6 with real windows 40 and 04, they are the two endpoint-price extremes on **every physical exterior order**. This applies equally after summing a whole exterior prefix. No extremal window is supplied when it does not actually exist.
- In the width-7 B04 family, the pure far-left and the rightmost true pure-right window are coordered extremes on the separated exterior. The theorem eliminates the endpoint-price comparison there as well, regardless of a candidate path's real endpoint choices.
- Independence here is only conditional after fixing the true exterior in the antichain window construction. Neither general correlated windows nor the three marked chains in the width-four roof lemma are asserted to satisfy the theorem. The width-six threshold is a sufficient condition for the *full inner-range price*, not a sharpness claim below width six.

This result changes the common proof interface; a positive price margin and a native scope rejoin remain distinct obligations for every new group of original keys.


## Pareto endpoint variant: more than one true extreme on a side

If actual endpoints \(s,t\) admit distinct replacements \(E,F\) with \(E\preceq s,\ t\preceq F\), the same full endpoint upper price, including inner range, cannot decrease on that replacement when \(w\ge6\). The replacements themselves need not be global extremes. To see the range estimate, match the labels remaining after excluding \(\{s,t\}\) to those remaining after excluding \(\{E,F\}\). Keep common labels fixed. The prescribed two arrows \(s\to E,\ t\to F\) form short disjoint paths and possibly cycles; reverse each open path to match its last label in the first remaining set with its first label in the second remaining set. Cycles require no match. By the triangle inequality the matching has total change of \(k\) at most \((k_E-k_s)+(k_t-k_F)\). Range is 1-Lipschitz for this matched \(\ell^1\) change, by its expression as the largest difference of two entries. Inequality (3) pays twice this possible range loss when \(w\ge6\). Thus if one actual earliest mark and two true candidates on the far side cover every endpoint by coordinatewise dominance, it suffices to take the maximum of those two anchored prices; no artificial anchor or intermediate path is used. The maximum of such fixed-pair sublinear price functionals is again sublinear.
