# TWO r8: two analytic early-leaf sectors under original weights

## Actual v early and u late

Use the exact eight-label downset \(a<u<w,x,\ a<v,\ b<c<d\) with no other internal comparisons, and fix an actual external order. On the sector \(v\) before the first exterior coordinate and \(u\) after it, the signed sum of the original four indicators \(v<u,c<v,x<w,w<c\) minus \(4/3\) is positive whenever there is positive mass. No exterior order, label precedence, or scoring event is altered. The proof covers any actual positions of \(b,c,d\); it is disjoint from both-late sectors and from sectors with early \(u\).

Use genuine exponential spacings, with first coordinate \(\xi\) and real shifted times \(U,W,X,B,C,D\) for the actual cutoffs of \(u,w,x,b,c,d\). Justification: the conditioned order-simplex spacings have the joint law of i.i.d. exponentials after normalization; integrating marked coordinates gives a homogeneous volume of fixed degree, so using unnormalized spacings multiplies every count by the same positive scalar. Include end boundary as the terminal gap. Since \(a<v<\xi<u,w,x\), integrating \(a,v\) gives weight \(\xi^2/2\); conditional density of \(v\) on \([0,\xi]\) is \(2v/\xi^2\). No other remaining label depends on these two coordinates in this actual sector. We have \(v<u\). If \(X\le W\), then given genuine \(u\) the two leaves are uniform on the two intervals with common lower bound \(u\); \(\Pr(x<w)\ge1/2\), which suffices. Suppose \(X>W\), set \(T=X-W\), \(k=h_w\), \(m=h_x-h_w\); \(1\le k,\ 1\le m,\ k+m\le4\). Put \(p=u-\xi\), \(A=W-p\), \(L_i=\int_0^U A^i\,dp\) for \(i=1,2\).

Given absolute \(c\)-coordinate \(r\), its unnormalized true \(b,c,d\) measure is \(\min(r,\xi+B)(\xi+D-r)\,dr\) on \([0,\xi+C]\), with \(B\le C\le D\). \(c<v\) vanishes for \(r\ge\xi\). In the early \(c\)-range, the total mass before early \(a,v\) weighting is \(\xi^3/6+D\xi^2/2\), and the \(c<v\) hit mass is \(7\xi^3/60+D\xi^2/4\). These formulas integrate both actual possibilities for \(d\). Integrate with \(\xi^2\) weight (common factor \(1/2\) omitted) and use the factorial moments of the independent first gap. Thus the total early \(c\) mass is \(20+12D\), with \(14+6D\) hitting \(c<v\). On fixed \(p\), the leaves have mass \(A(X-p)=A^2+TA\), and centered three-times \(x<w\) mass \(A^2/2-TA\). Therefore the entire early \(c\) part of the original three-times sum (including the sure \(v<u\)) is
\[
 (52+24D)L_2+(22+6D)TL_1.
\]
The same scalar is used in the late \(c\) part.

For \(c=\xi+z\) with \(0\le z\le C\), its true mass after the same \(\xi^2\)-integration is
\[
 (6+2\min(z,B))(D-z)\,dz.
\]
On fixed \(p\), its score coefficient is
\[
 A^2/2-TA+3(X-p)(\min(z,W)-p)_+.
\]
To bound only the negative part, drop \(A^2/2\). Below \(z=p\) a possible debt is bounded by \(TA\); above \(p\) it decreases linearly to zero at \(p+\beta\), where \(\beta=TA/(3(X-p))\le A/3\) and \(p+\beta\le W\). Beyond that point there is no possible debt. The true density is at most \(D(6+2z)\). Extending just the nonnegative dominating debt over its full support, even if \(C\) truncates it, and integrating the constant and triangular sections gives a valid upper bound
\[
 DT\int_0^U A[6p+p^2+(3+p)\beta+\beta^2/3]\,dp
 \le DT\int_0^U A[6p+p^2+A(1+p/3)+A^2/27]\,dp.
\]
Rescale \(p=Wq\). Relative to the \(L_2\) integrand \((1-q)^2\), the linear and quadratic terms have ratios \((1+5q)/(1-q)\) and \(q^2/(1-q)+q/3+(1-q)/27\); both are increasing on \([0,1)\). Their averages over any initial interval with weight \((1-q)^2\) are therefore at most their full-interval averages, \(4\) and \(13/36\). This bounds the entire true late debt by
\[
 DT(4+13W/36)L_2.
\]

For the joint average over the actual gaps, write \(D=D_0+D_1\) as overlap with first \(k\) post-first gaps and remaining prefix. \(D_0/W\) and \(U/W\) depend on the normalized first \(k\) gaps, independent of their sum \(W\sim\Gamma(k,1)\). Since \(L_2=W^3\int_0^{U/W}(1-q)^2dq\), the average of \(W\) under \(D_0 L_2\) is \(k+4\). The variable \(T\) is independent from this weight with mean \(m\). Under \(D_1 L_2\) the relevant early average of \(W\) is \(k+3\), and the late weighted average of \(T\) is at most \(m+1\), by the exact sum-of-independent-gaps covariance (overlap size at most number of terms in \(D_1\)). Ignore a missing zero component. In view of \(k+m\le4\), both \(m(4+13(k+4)/36)\) and \((m+1)(4+13(k+3)/36)\) are less than \(24\); their respective maxima are \(209/12\) and \(196/9\). Thus
\[
 \mathbb E[DT(4+13W/36)L_2]\le24\,\mathbb E[D L_2].
\]
The early reserve has \(24D L_2\) already in addition to \(52L_2+(22+6D)T L_1\). This proves strict positivity for the full \(v\)-early, \(u\)-late sector under the original weights. No other sector supplies a reserve. The only numerical cutoff bound used is \(h_x\le4\); arbitrary actual \(b,c,d\) cutoffs were preserved. Does not prove the native whole key, and says nothing about early \(u\).

## Optional extension: true cap \(h_x\le6\)

The same lemma holds under \(k+m\le6\) rather than 4. Use the portion \(6DTL_1\) of the actual early reserve, since \(L_1\ge L_2/W\). After subtracting this portion from the debt it suffices to bound \(DT(4+13W/36-6/W)L_2\). For the \(D_0\) component this has coefficient \(m(4+13r/36-6/(r-1))\) with \(r=k+4\); for the \(D_1\) component it is at most \((m+1)(4+13r/36-6/(r-1))\) with \(r=k+3\). Both bracketed factors are positive, and both multipliers are at most \(10-r\). At the integer endpoints \(r=4,5\), the latter product is \(62/3,775/36\), respectively. For \(6\le r\le9\), the quadratic in \(r\) \((10-r)(4+13r/36)\) is decreasing, and at \(r=6\) is \(74/3\); the subtracted \(6(10-r)/(r-1)\) is at least \(3/4\). Thus the bound is strictly below 24 throughout. The remaining reserve \(52L_2+22T L_1\) is strictly positive. This extends a local geometric step, not a whole D10 theorem.


## Actual u,c early and v late

Fix the original eight-point downset and an actual exterior order. On words with actual \(u,c\) before the first external coordinate \(\xi\) and \(v\) after it, the original signed sum is strictly positive for both leaf orders. Here \(c<v\) and \(v<u\) is false, so again require \(P(x<w)+P(w<c)>1/3\) on the true integrated sector. If \(X\le W\), conditional on actual \(u\) the two leaves share their lower endpoint and the first probability is already at least \(1/2\).

Otherwise let \(X=W+T\) be real shifted caps, \(p=u\in[0,\xi]\), \(q=\xi-p\). The early \(a\) factor is \(p\) and the actual late \(v\) factor is its shifted cap \(V\), independent of \(\xi\). Because \(b<c\le\xi\), integrating \(b,d\) gives the true density \(c(\xi+D-c)\) for early \(c\) and all actual \(d\), \(0\le c\le\xi\). No intermediate reweighting is used. Put \(Z_c=\xi^3/6+D\xi^2/2\) and \(H(p)=\int_p^\xi c(\xi+D-c)(c-p)\,dc\). Both leaves have real available lengths \(W+q,X+q\), and the fixed-\(p\) signed volume divided by \(pV\) is exactly
\[
 Z_c((W+q)^2/2-T(W+q))+3(X+q)H(p).
\]
Indeed the additional \(w<c\) volume conditional on \(c>p\) is \((c-p)(X+q)\). Derive \(\int pH(p)\,dp=\xi^6/180+D\xi^5/30\), \(\int p qH(p)\,dp=\xi^7/280+7D\xi^6/360\) by swapping the integrations in \(c,p\); both \(p\)-integrals run from 0 to \(\xi\). Integrating against the genuine common first exponential gap gives the compact polynomial
\[
 5W^2+32W+89-T(10W+8)+D\{3W^2+22W+57-T(6W-2)\}.
\]
The remaining weight is the actual \(V\). For \(h_w=k\ge1\), with \(m=h_x-k\le3\), condition on the gaps in \(W\). The \(V\)-weighted expectation of \(T\) is at most \(m+1\le4\), and the \(VD\)-weighted expectation at most \(m+2\le5\): each positive monomial in these remaining gaps increases the shape by at most its degree. The first bracket has weighted lower bound \(5W^2-8W+57>0\). For \(W\ge1/3\), the term multiplying \(D\) has weighted lower bound \(3W^2-8W+67>0\); for \(W<1/3\) the actual \(T\) contribution to this second bracket is nonnegative and need not be estimated. For \(k=0\), \(W=0\) and \(m=h_x\le4\); first bracket has lower bound \(89-8\cdot5=49>0\), second is \(57+2T>0\). Missing zero-weight components are simply omitted. This is strictly positive without borrowing any other sector's reserve. Leaves may occur on either side of \(\xi\) as legally allowed; the true cutoff \(h_w=0\) is included. Whole residue with early \(u\) remains unproved.


**Independent check.** The clipped spaces, conditioning, Gamma moments and all displayed arithmetic in both proofs were independently verified. The two sectors are disjoint; neither one uses another sector's conditional mass. No whole-key grade is changed.
