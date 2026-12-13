# The two-distinguisher score when the actual \(v\)-cutoff precedes the \(u\)-cutoff

**Theorem.** Use the [true eight-name ideal and original cutoffs](D9_TWO_DISTINGUISHERS_NINE_REFERENCES.md): full predecessor masks are \((0,0,1,1,2,18,5,5)\) in order \(a,b,u,v,c,d,w,x\), and the first true exterior cutoffs have \(h_a=0,\ h_v\le3,\ h_w,h_x,h_b,h_c,h_d\le4,\ h_u\le\min(h_w,h_x),\ h_b\le h_c\le h_d,\ \min(h_b,h_u,h_v)=0\). Fix one complete actual exterior order. On the true subspace in which \(u,v,c,d\) are after its first point and \(h_v<h_u\), the unnormalized sum of the original score
\[
[v<u]+[c<v]+[x<w]+[w<c]-\frac43
\]
is strictly positive whenever that subspace has positive volume. This proves the full strict-late partition in the four-comparison reference \(\texttt{abuvcwxd}\); the earlier and non-strict partitions are separate. Both leaf orders were independently checked without cutoff-profile sign scans.

Translate the true first exterior coordinate to zero for the late labels. Since \(u,v\) are both late, the original minimum-zero rule puts \(b\) early along with \(a\). Their true order-polytope contribution is \(\xi^2\), with no assumed comparison between them. The originals \(w,x\) also are late as actual successors of \(u\). Write \(U,V,W,X,C,D\) for the six genuine positive upper times after that first exterior coordinate. Returning to independent exponential gaps multiplies each whole marked-volume calculation by one common positive factor, because the signed volume is homogeneous in the actual exterior spacings; no conditioned labels are reweighted separately.

## Leaf order \(W\ge X\): one bound for the common signed loss

Fix an actual u coordinate p≥0. Let v be uniform on [0,V], w uniform on [p,W], with W>p. Let c have a nonincreasing density on [0,C] and be independent of v,w under the current fixed data. The common nonnegative variable p and the cutoffs may be conditioned on true exterior coordinates, never resampled. Then
\[
P(v<p)+P(c<v)+P(w<c)
\ge 1-(1-p/V)_+\bigl(1-\sqrt{V/(W-p)}\bigr)_+ .
\]
If V=0 the v interval is a boundary-null case or must be treated as the actual fixed early sector, not a new strictly positive assumptions version. If p≥V the first term alone pays. Otherwise put B=W−p, m=1−p/V, and consider the positive deficit after conditioning on c. On c≤p it is zero; for c>p, write c−p=m x. If B≤V there is no positive deficit. If B>V the deficit is m times a tent: x(1/V−1/B) for x≤V, then (1−x/B)_+ for x≥V. A decreasing density on [0,C] is a positive mixture of uniform prefix densities, by layer cake. Averaging over a prefix [0,L] in the c variable, omitting the initial zero section [0,p] from the denominator only increases the possible deficit. It remains to average the fixed tent over a prefix [0,L′] of its x variable. For L′≤V the maximum in that branch is (1−V/B)/2. For V≤L′≤B the average is 1−V/(2L′)−L′/(2B)≤1−√(V/B), equality at L′=√(VB). For L′>B the integral is constant and the average decreases. Since (1−V/B)/2≤1−√(V/B), the claim follows.

For the true TWO model, in the fully late sector after the first exterior, b is truly below the release, so after integrating the real order c<d the resulting c density is proportional to D−c up to its actual cutoff C; this is exactly decreasing. Condition on the real cutoff variables and on u. One may combine the displayed loss with the exact same-domain probability for x<w, whose value for X≤W is 1−(X−u)/(2(W−u)). The two losses must still be estimated jointly under the homogeneous true u and exterior weight. A bare application of this tent envelope does not prove abuvcwxd for all cutoff ranks. If c has an actual positive lower restriction or is not independently distributed after legitimate conditioning, do not assume the decreasing-density condition.

## Equal actual u, w and x cutoffs: a whole analytic sector of the difficult TWO reference

In the genuinely late \(u,v,c,d\) sector, \(a,b\) are truly early, \(w,x\) truly late and above \(u\). Suppose that the true post-first cutoffs of \(u,w,x\) are equal to W (not an imposed approximation). With v cutoff \(V>0\), one has \(P(x<w)=1/2\) by real conditional exchange (even if their exterior upper sets differ but their actual first real cutoff agrees). Let \(y=u/W\), \(r=V/W\). After integrating the two independent leaves conditional on \(u\), the true conditional density of y is \(3(1-y)^2\) on [0,1]. The independent true c-density is decreasing since integrating d contributes its length D−c up to the real cutoff C. Thus it suffices to bound the averaged tent deficit by \(1/6\), at fixed genuine exterior timings. When \(r\ge1\) the tent loss is zero. For \(0<r<1\), the crude tent estimate is
\[
D_0(r)=(1-\sqrt r)\,3\int_0^r(1-y)^2(1-y/r)\,dy
 =(1-\sqrt r)\left(\tfrac32 r-r^2+\tfrac14r^3\right).
\]
For \(r\le1/2\), improve \(1-\sqrt{r/(1-y)}\) to \(1-\sqrt r(1+y/2)\) using \((1-y)^{-1/2}\ge1+y/2\). The latter lower-density factor is still nonnegative for \(y\le r\le1/2\), so the comparison is valid even when the genuine positive part vanishes. Set \(t=\sqrt r\). Then the bound is at most
\[
\tfrac32 t^2-\tfrac32t^3-t^4+\tfrac34t^5+\tfrac14t^6-\tfrac3{40}t^9.
\]
The t^9 term is nonpositive. On \(1/2\le t\le1/\sqrt2<5/7\), let \(x=t-1/2\le1/4\); one-sixth minus the degree-six upper bound equals
\[
\tfrac{11}{768}-\tfrac5{32}x+\tfrac{69}{64}x^2
 +x^3(1-\tfrac{29}{16}x-\tfrac32x^2-\tfrac14x^3)>0
\]
by the negative discriminant and the nonnegative last factor. On \(t\le1/2\), the simpler \(D_0\) is increasing: with \(g=t^2(\tfrac32-t^2+\tfrac14 t^4)\), \(g'/g\ge2/t-4/5>1/(1-t)\). Thus its maximum there is \(D_0(1/4)=81/512<1/6\). On \(r\ge1/2\), \(t>7/10>2/3\), \(g'/g\le2/t\) since \(g/t^2\) is decreasing, so the same \(D_0\) is decreasing with t; its value at \(t=7/10\) is \(<1/6\) by direct substitution. This proves a strict conditional unit-four score (v before u, c before v, x before w, w before c) on the whole equal actual U=W=X fully late sector, with no control of the real c,d cutoffs other than the true chain and common early b. 

In the original abstract D9 cutoff proof, the difficult branch has \(h_v<h_u\le \min(h_w,h_x)\le4\). If \(h_v=3\), then \(h_u=h_w=h_x=4\), so the whole \(h_v=3\) late branch is analytic by this lemma. It also replaces every other actual equal triple sector. Does not yet replace the entire four-comparison certificate or any original obligation, since unequal U,W,X and all earlier patterns remain. Root worked exact algebra; request independent review when folding into existing note.

## The earlier leaf can share u's cutoff: U=X≤W, with V≤U

This includes unequal actual leaf cutoffs. Normalize U=X=1, write \(W=s\ge1,\ V=r\le1,\ y=u\in[0,1]\). The true unnormalized y-weight is \((s-y)(1-y)\); conditional \(P(x<w)=1-(1-y)/(2(s-y))\). The excess of this comparison over 1/3, integrated over y, equals \(s/3-5/18\). From the same tent bound, the possible deficit of the other three has upper envelope
\[
\int_0^r (1-y)(1-y/r)\, [s-y-\sqrt{r(s-y)}]_+\,dy.
\]
The positive-part function of \(s\) inside this integral is nondecreasing and 1-Lipschitz for \(s\ge1\): in its nonzero range its derivative is \(1-\sqrt r/(2\sqrt{s-y})\in[0,1]\). Thus the whole deficit increases from s=1 to any s≥1 by at most \((s-1)(r/2-r^2/6)\le(s-1)/3\). The excess of the x<w comparison increases by exactly \((s-1)/3\). The strict equal-cap bound at s=1 therefore survives, with the same original unit score and only the true interval geometry. This covers all fully late strict-v-cutoff sectors where \(h_u=h_x\le h_w\), in addition to equal cutoffs. The reverse leaf order and strict slack above u in the earlier leaf still require a separate argument.

## A positive margin for U<X and the h_u=3, h_x=4 branch

The Lipschitz reduction in W also holds with \(V\le U\le X\), not only U=X. Normalize X=1 and let \(A=U/X\) with \(r=V/X\le A\). The signed available baseline increases with \(s=W/X\) with slope \((2/3)(A-A^2/2)\ge(2/3)(r-r^2/2)\). The deficit envelope still increases by at most \((s-1)(r/2-r^2/6)\); the difference of the two slopes is at least \(r(1-r)/6\ge0\). Thus one can reduce the true inequality to the artificial W=X **as a pointwise lower bound on its unnormalized signed numerator**, not by independently replacing the probability weights. This is legitimate with the same true held c,d cutoffs. With W=X and A=U/X, all positive y below A are kept, and the possible deficit is supported on \(y\le r\le A\). The full untruncated u-weight normalizes it; the estimates above in fact give the uniform bound \(19/120\) on this deficit. In the polynomial proof replace \(1/6\) by \(19/120\), subtracting \(1/120\) from the quadratic constant \(11/768\); the discriminant is still negative. The endpoint bounds \(81/512\) and \(D_0((7/10)^2)\) are both strictly less than \(19/120\). Thus the signed sum divided by the full equal-leaf mass, conditional on the true gaps, is at least
\[
\frac{1-(1-A)^3}{6}-\frac{19}{120}.
\]
For \(A\ge2/3\) this is already positive since \((1-(1/3)^3)/6=13/81>19/120\). For the true rank-three u and rank-four both-leaf sector the *exact mean* likewise gives a strict gain:

In the full late sector, with \(h_u=3<h_x=h_w=4\) and \(h_v<h_u\), \(A=U/W\) has Beta(3,1) reference law independent of the full normalized W shape. Fix the normalized distribution of the first three positive gaps within U, independent of A. Every exterior cutoff C,D is either within U or equals W. After integrating true c,d, their mass is \(Z_c=C(D-C)+C^2/2\), and the extra independent v mass is its actual V. If C,D are both up to U, \(V Z_c/W^3\) is a nonnegative coefficient times \(A^3\). If C≤U,D=W it is a nonnegative combination of \(A^3,A^2(1-A)\). If C=D=W it is a nonnegative coefficient times \(A\). The remaining radial factor \(W^6\) is independent of A, and the true early a,b volume is the same first-gap factor for all. Therefore the actual joint signed lower bound averages against a positive mixture of Beta(6,1), Beta(5,2), Beta(4,1). Their respective exact third moments of \(1-A\) are \(1/84,1/21,1/35\), by the beta integral. Hence the available unit-score excess is at least \( (1-1/21)/6-19/120 =1/2520>0\). This eliminates all \(h_u\ge3,\ h_w\ge h_x\) in the fully late \(h_v<h_u\) sector (since any remaining earlier leaf cutoff is equal to u or is 4). It does not cover the reverse leaf order.


## Finish the fully late \(V<U,\ W\ge X\) sector under real D9 cutoff ranks

In the remaining ranks after the proof above, \(h_v=1,h_u=2,h_x=L\in\{3,4\}\) and \(h_w\ge L\). Use the pointwise signed Lipschitz bound reducing \(W\) to \(X\), in the numerator only. Let the three true shared gap sums be \(V,\ B=U-V,\ T=X-U\) of shapes \(1,1,L-2\). The v mass V multiplies the signed u integral, giving a reference Dirichlet vector on the three normalized shares of X with shape (2,1,L−2). Normalize any true farther gap by X and condition on it and on the true internal proportions in the T group; these are independent of the three normalized sums. Put \(r=V/X,A=U/X\). For the true c,d weight \(Z_c=C(D-C)+C^2/2\), within this conditioning its expansion in the three normalized shares has **nonnegative** coefficients of degree \(m\le2\). If L=4 all monomials have degree exactly 2; if L=3 the farther true gap may yield lower degrees, all retained. Every fully late C includes the first positive gap V, and \(D-C\) contains none of V. Conditional on any monomial \((V/X)^\alpha(B/X)^\beta(T/X)^\gamma\), the shape becomes \((2+\alpha,1+\beta,L-2+\gamma)\). The exact normalized positive contribution is
\[
\frac{1-(L-2+\gamma)_3/(L+1+\alpha+\beta+\gamma)_3}{6}.
\]
The averaged deficit envelope \(D_0(r)\) depends on the first marginal beta of shape \((a,b)=(2+\alpha,L-1+\beta+\gamma)\). For \(z\ge0\) let \(M(z)=\prod_{j=0}^{b-1}(a+j)/(a+j+z)\). Then the mean deficit is exactly
\[
 \tfrac32(M(1)-M(3/2))-(M(2)-M(5/2))+\tfrac14(M(3)-M(7/2)).
\]
The needed simple pencil-and-paper ceilings, in groups by a and increasing b, are
\[
\begin{array}{c|c|c}
 a & b &\text{strict ceilings}\\
2&2,3,4,5 &13/100,\;7/50,\;71/500,\;7/50\\
3&2,3,4 &3/25,\;69/500,\;73/500\\
4&2,3 &53/500,\;129/1000
\end{array}
\]
These rational inequalities come directly from the one moment formula, not scanning the actual windows. Here is how to use them, so that no cutoff-case table is needed:

* L3, m0: positive contribution \(19/120>13/100\). L3, m1: it is at least \(31/210>7/50\), exceeding both applicable deficit ceilings. L3, m2 with \(\gamma\le1\): it is at least \(13/84>71/500\), the largest of the applicable ceilings.
* L4, only m2: with \(\gamma\le1\) it is at least \(37/252>73/500\), the largest applicable ceiling.
* The sole remaining type is the pure \(T^2\) monomial. Its coefficient in \(Z_c\) is at most \(1/2\), since if \(c_0,d_0\) are the respective coefficients of the normalized T group in C,D, then \(0\le c_0\le d_0\le1\) and \(c_0d_0-c_0^2/2\le1/2\). The same polynomial contains \((V/X)^2\) with exact coefficient \(1/2\), because both cutoffs contain that whole first gap. For L3 the pure-T normalized residual exceeds \(23/168-71/500>-6/1000\); the V² one exceeds \(55/336-53/500>57/1000\). For L4 the residuals exceed \(8/63-7/50>-14/1000\) and \(10/63-129/1000>29/1000\), respectively. The true baseline mean of V² is at least that of T², since the corresponding baseline Dirichlet parameters are 2 and at most 2. Thus the positive monomial pays the entire smaller same-polynomial coefficient once, strictly, plus all other terms.

This finishes all fully late \(h_v<h_u,\ h_w\ge h_x\) via one uniform tent argument plus true joint moments. There are still genuinely reverse leaf cutoffs \(W<X\), and the other earlier proof partitions, before a complete original key can be credited. No complete-key grade is implied by this partition theorem.


## Leaf order (W<X): exact joint moments

In the fully late \(V<U\le W<X\) domain, let \(Z_c=C D-C^2/2\) with true \(C\le D\), and define
\[
J_0=\int_0^U(W-y)(X-y)dy,\quad J_W=\int_0^U(W-y)^2dy,\quad J_X=\int_0^U(X-y)dy,\quad
J_V=\int_0^V(W-y)(X-y)(V-y)dy.
\]
Write \(Q(t)=D t m-(D+t)m^2/2+m^3/3\), \(m=\min(t,C)\). This is the integral of \((t-c)_+\) with actual unnormalized c-density D−c on [0,C]. Then
\[
J_Q=\int_0^U(X-y)Q(y)dy
=\int_0^{\min(U,C)}(D-c)\left[(X-c)(U-c)^2/2-(U-c)^3/3\right]dc.
\]
The exact centered signed numerator (divide score by 3 first) is
\[
 F=V Z_c(\tfrac12 J_W+\tfrac23 J_0)-Z_c J_V+Q(V)J_0-V Q(W)J_X+VJ_Q.
\]
This follows from independently putting (v) into its genuine interval [0,V], both leaves into [u,W] and [u,X], and using \(P(x<w|u)=(W-u)/(2(X-u))\); no tied order is omitted when integrating continuous coordinates before summing exterior volumes. Equivalently the actual c-density pays a shared kernel
\[
 K(c)=V(\tfrac12J_W+\tfrac23J_0)-J_V+(V-c)_+J_0
 -V\!\left[(W-c)_+J_X-\int_0^U(X-y)(y-c)_+dy\right].
\]
K is convex for \(0\le c\le V\) and increasing for \(c\ge V\). Above W it equals the positive constant \(V(\frac12 J_W+\frac23 J_0)-J_V\): this constant increases with U and at U=V is at least \(5V^4/36\) (decreasing W down to V in the resulting formula only lowers it when X≥W). The potential debt therefore uses a narrow true prefix and should be repaid there, not by changing weights.
### A fixed algebraic certificate for the joint moments

Hold \(V<U\le W<X\), whose positive-gap ranks obey \(h_w\le3,h_x\le4\). For fixed W,V,U, as shown above the true kernel \(K(c)\) is nonnegative for \(c\ge W\). Hence \(C>W\) can be reduced to \(C=W\) **in the signed numerator only**, keeping the true D and the same original weight. Now \(C\le W\).

The exact polynomial \(F\) above is bilinear in \(X\) and \(D\). Write
\[
F=\mathcal A+\alpha\mathcal B_1+\eta\mathcal B_2+\alpha\eta\mathcal B_3,\qquad
\alpha=X-W,\quad \eta=D-C .
\]
Here the four coefficient polynomials depend only on the actual \(V,U,W,C\); equivalently compute \(F\) at formal \((\alpha,\eta)=(0,0),(1,0),(0,1),(1,1)\) and take the indicated polynomial differences. These are algebraic evaluations, not fictitious cutoff configurations used as model data. Decompose \(\eta=J+H\), where J is the sum of true gaps after C through the lesser cutoff of W,D, and H consists of true later gaps, if any. The post-W sums \(\alpha,H\) are independent of the earlier gaps, have integer shapes \(t\le2,s\ge0\), and are initial sums of that same later sequence. Their joint moment is \(E(\alpha H)=ts+\min(t,s)\). Hence
\[
E F=E(\mathcal A+t\mathcal B_1)
    +\sum_{g\text{ in }J}E[g(\mathcal B_2+t\mathcal B_3)]
    +sE(\mathcal B_2+(t+\min(t,s)/s)\mathcal B_3),
\]
with the last term zero if s=0. Since \(0\le t\le2\) and \(0\le t+\min(t,s)/s\le3\), it is enough to show coefficientwise nonnegative expected moments for \(\mathcal A,\mathcal A+2\mathcal B_1,\mathcal B_2,\mathcal B_2+3\mathcal B_3\), with strict positive constant for the first two. Every inner factor g simply raises its independent interval shape by one in the normalized gamma expectation and multiplies by that interval’s true shape (individual-gap size bias gives the same normalized shift, with multiplier one). Thus coefficientwise positivity valid over nonnegative excess shapes also handles all J terms without checking their endpoints.

**Formal expansion certificate.** In each case write the four nested cutoffs as successive sums of \(g_1,g_2,g_3,g_4\). For case I use the order \(C,V,U,W\); for case II \(V,C,U,W\); for case III \(V,U,C,W\). Conditional on this determined rank order, the independent sums have integer shapes:
- I: \((1+x_1,x_2,1+x_3,x_4)\).
- II: \((1+x_1,1+x_2,x_3,x_4)\).
- III: exactly \((1,1,1,0)\), because \(V<U<C\le W\) and the actual \(h_w\le3\). Equality C=U is assigned to I or II, equality C=V to I.

Expand each raw polynomial by the formulas for \(J_0,J_W,J_X,J_V,Q,J_Q\), then replace each monomial \(\prod g_i^{e_i}\) by \(\prod (\text{shape}_i)_{e_i}\). In cases I and II all four resulting polynomials in \(x_i\) have only nonnegative coefficients. Their constant coefficients, in order \(\mathcal A,\mathcal A+2\mathcal B_1,\mathcal B_2,\mathcal B_2+3\mathcal B_3\) and multiplied by 12, are respectively
\[
(744,600,244,112),\quad(1344,984,396,216).
\]
In case III the same four exact constants are \(3256,2416,892,568\). This last case has C=W and therefore no inner J terms. All arithmetic can use one symbolic polynomial recipe: if \(m=\min(t_0,C)\),
\(Q(t_0)=Dt_0m-(D+t_0)m^2/2+m^3/3\);
\(J_Q=\sum_{j=0}^4 [z^j](D-z)[(X-z)(U-z)^2/2-(U-z)^3/3]\,\min(U,C)^{j+1}/(j+1)\).
The expanded sign identity follows by the stated algebraic formula. The exact coefficient data below were independently reproduced. They do not test any of the old physical cutoff profiles.

The four formal polynomial expansions have the following coefficients. Rows list the four polynomials in order \(\mathcal A,\mathcal A+2\mathcal B_1,\mathcal B_2,\mathcal B_2+3\mathcal B_3\). In case I the numbers of strictly positive coefficients are \(118,118,90,90\), with respective least positive coefficients \(17/360,17/360,7/72,7/72\). In case II they are \(136,136,90,89\), with least positive \(1/36,1/36,1/18,1/18\). There are no negative coefficients in either case. The constants are \(62,50,61/3,28/3\) and \(112,82,33,18\), respectively. Case III only evaluates its true unique shape, giving \(814/3,604/3,223/3,142/3\) with no J increments. These coefficient bounds follow by expanding the explicit integrals and rising factorials above. They concern the formal moment polynomials, not the 42 physical rank charts. At each labeled-gap size bias use multiplier one for a single unit exponential, or the shape for the sum of all gaps in an interval; either is a positive factor and preserves the same sign.