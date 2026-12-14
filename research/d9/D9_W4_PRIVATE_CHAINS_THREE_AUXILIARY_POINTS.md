# A fixed private-chain comparison with three jointly integrated labels

The bound in this note is an application-level signed comparison, not a new original-catalog entry. It records the useful proof mechanism and separates the genuine disjoint split from the comparison distributions.

## The marked continuation

Use actual width four and maximum incomparability degree nine. The complete masks on the lower ideal \((a,b,u,v,r,s,p_1,p_2,q,m_1,m_2)\) are \((0,0,1,1,7,7,23,87,39,55,823)\). Assume two minimal elements \(a,b\), exactly two outside points incomparable with \(u\) forming \(b<D_1<D_2\), and an outside point \(G_0\) of complete mask 1023 incomparable with \(D_1,D_2\). Every other outside point, called ordinary, is above \(u,v,D_2\). The desired direction is the *same* \(q\prec p_2\) throughout:
\[
\Pr(q\prec p_2)\ \ge\ {2347\over6930}\ >\ {1\over3}.
\]

The budget is at \(m_2\): the six reserved incomparable points are \(v,p_1,p_2,D_1,D_2,G_0\). Because the marked domain is a true lower ideal, any ordinary point not above \(m_2\) is incomparable with it. At most three ordinary points can therefore fail to wait for \(m_2\). The analytic bound below only uses this capacity and the stated true releases, not exact width or a probability bound on \(b\prec a\).

## Keep those three points in one joint volume

Fix the actual coordinates of the heads, \(G_0\), and the ordinary points that wait for \(m_2\). On the interval from the common release \(L=\max(a,b,u)\) to \(T=\min(G_0,\text{first fixed ordinary point})\), scale to \([0,1]\). The omitted \(p_2\ge T\) part is entirely a hit. Write \(U\ge1\) for the scaled upper end of \(m_2\), and \(R=m_1\). The compared left and right base densities use
\[
V_R(t)=\int_0^t\min(z,R)\,dz,\quad Q_{R,U}(q)=\min(q,R)(U-\max(q,R)).
\]
All three auxiliary labels have fixed upper windows at least \(U\), but any actual mutual edges remain in their joint order polytope.

For fixed \(R\), a lower-bound comparison may omit the actual \(s,q\) releases of those auxiliary labels: restoring them gives a coordinatewise increasing event in the left order polytope, and its acceptance weight is decreasing in the right coordinates. Association on each of the two true blocks therefore lowers neither the conditional left survival nor its right-weighted average for the event \(q<t\). Since the upper windows are at least \(U\), split the auxiliary labels by the actual ideal before \(U\). In each early ideal use \(z=t+(U-t)\xi\) on all of its labels at once. The moving lower bounds for \(\xi\) are nonincreasing under the true coupled left roots; the relative order stays fixed. Restore late-label volumes with their actual multiplicities. The normalized left endpoint is thus no earlier than the density proportional to \(V_R(t)(U-t)^3\). The full \(m_2\)-window gives the right density \(Q_{R,U}\), not a uniform surrogate.

The last comparison is across actual \(R\) values. Its marginal density is proportional to
\[
\left(\int_0^1 V_R(t)\,dt\right)\left(\int_0^1 Q_{R,U}(q)\,dq\right) \mathbb E_R W
\]
where \(W\) is the original joint conditional volume of the three auxiliary labels. The true base coordinates on both sides couple nondecreasingly in \(R\), whereas \(W\) is nonincreasing in all their release coordinates and in \(R\). Thus \(\mathbb E_R W\) is nonincreasing; using the unweighted marginal is safe for a decreasing lower bound on the hit probability.

## The two joint moments and the boundary

Let \(M=\int_0^1V_R(t)(U-t)^3dt\), \(N=\int_0^1Q_{R,U}(q)dq\), and \(I=\int_0^1 V_R(t)(U-t)^3\int_0^t Q_{R,U}(q)dq\,dt\). The decreasing bounds for \(I/(MN)\), as obtained from the two elementary integrals split at \(R\), are
\[
L_0(R)=\frac3{14}+(1-R)\left(\frac3{10}+\frac R5-\frac{R^2}3\right)\quad (U\ge1),
\qquad
L_1(R)=\frac14+(1-R)\left(\frac4{15}+\frac R5-\frac{3R^2}{10}\right)\quad (U\ge9/8).
\]
The signed polynomial \(I-L_iMN\) has a nonnegative expansion after \(R=x/(1+x)\), \(U=u_i+y\) with \(u_0=1,u_1=9/8\); the elementary antiderivatives above determine the expansion. For \(U\le9/8\) integrate \(L_0\) against the unweighted marginal at \(U=9/8\). For \(U\ge9/8\) integrate \(L_1\) against the marginal with right factor \(R-R^2/2\) (the limiting normalized marginal as \(U\to\infty\)). The monotone density ratios have the required direction in both cases. These integrals give \(2347/6930\) and \(239/700\), respectively.

One true sector with an exceptional label preceding \(m_2\) has conditional probability below \(1/3\); it must not be certified separately on every fixed background. The bound is for the original joint measure. The prior \(2/5\) bound in a different single-exception geometry is not asserted here. Four auxiliary labels can already give \(191/616<1/3\) in the relaxed tail-length comparison; that is outside the present capacity and is not a true D9 counterexample.

Source: the external answer shared 2026-12-14, *两条私链的三辅助点联合体积引理*, §§1–5 (full explicit coefficient arrays in the supplied proof). This note records the mathematical scope and our check of the density directions and final moments; it does not reproduce the external file.
