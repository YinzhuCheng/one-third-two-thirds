# TWO r7: a complete paper proof with the fixed alternate pair

For the native eight-mark downset in its whole D9 source domain, every genuine exterior word has a strictly positive original centered score for the fixed inverse pair \(c\prec v,\ x\prec d\) of the literal \(\texttt{abuvwcdx}\). These two events are held fixed throughout. This is not equality with the historically frozen bank \(c\prec w,\ x\prec d\). The proof is an exact original-weight proof, no finite cap-profile sign chart. It applies to any number of distinguishers beyond the two actual marked labels, as allowed by the source.

Split by v genuinely late versus early. For v late, the [published early-u proof](D9_TWO_DISTINGUISHERS_R7_EARLY_U_ALT_TWO_INVERSES_PAPER.md#genuine-early-u-and-late-v) and [published both-late proof](D9_TWO_DISTINGUISHERS_R7_BOTH_LATE_ALT_TWO_INVERSES_PAPER.md) sign disjoint sectors. For v early, the proof below counts both actual u positions in one joint integral, and does not spend the earlier auxiliary both-early proof again. Source/grade admission is a separate release receipt.

## True equal upper cutoffs: the endpoint estimate

Keep the original true r7 ideal \(a,b,u,v,c,d,w,x\) with masks \((0,0,1,1,2,18,5,5)\), true \(a<u<w,x,\ a<v,\ b<c<d\). The fixed score is \(3([c<v]+[x<d])-2\). Fix a full genuine exterior literal word. The separate [early-u proof](D9_TWO_DISTINGUISHERS_R7_EARLY_U_ALT_TWO_INVERSES_PAPER.md) and [both-late proof](D9_TWO_DISTINGUISHERS_R7_BOTH_LATE_ALT_TWO_INVERSES_PAPER.md) establish their stated sectors; this note **recombines** both u positions when v is early, retaining the original true law. Assume actual upper caps of \(u,w,x\) are equal in this exterior word. If no late u is possible use the signed both-early proof; otherwise their common positive excess over the first exterior position \(\xi\) is denoted \(X\). Its true post-first ordinal \(n\) is at most four and at least one. This is a common cap of true original labels, not an imposed equality of different original windows.

Order-polytope homogeneity gives the common true exponential-gap measure; \(\xi\) is the separate first exponential. Put \(B\le C\le D\) for true excess caps on \(b,c,d\). All \(d>\xi+X\) words have \(x<d\) and hence strictly positive score. Discard only such words, taking \(D\leftarrow\min(D,X)\) and using \(C,B\) only below \(X\). Set \(r=D/X,\ c_*= \min(C,X)/X,\ b_*=\min(B,X)/X\). The true prefixes below \(X\) have their ordinary Dirichlet ratios independent of \(X\sim\Gamma(n)\); when any cap exceeds \(X\), its clipped ratio is constantly 1. Thus condition on the ratio vector (not an independent artificial choice of each component). This keeps the true relative geometry, not a redraw of other held gaps.

The true late-u volume is \(A=X^3/3\), and the exact conditional CDF of \(x-\xi\) at \(Xs\), \(0\le s\le1\), is
\[
 p(s)=(3s^2-s^3)/2 ;
\]
indeed its raw density is proportional to \(Xz-z^2/2\). Under the true u-early law, the signed head constants are those in the signed both-early note. After integrating \(\xi\) (or directly using \(E\xi^j=j!\)), write \(e_k=(n)_k=E X^k\), and let \(H_n\) denote the combined exactly signed payment over the two regions \(d\le\xi\) and \(d>\xi,\ c\le\xi\). It is
\[
\begin{split}
H_n(r)={}&697+135e_1-2e_2+e_3/3\\
 &+(-13e_3+69e_2+372e_1-e_4)r
 +(30e_3+135e_2/2)r^2
 +3e_4r^3-3e_4r^4/4.
\end{split}
\]
For verification, before averaging X the early-d subtotal is \(697+135X-2X^2+X^3/3\). The early-c/late-d subtotal is
\[
20X(-13XD/20+51D/10+3D^2/2)+
45(-11XD/15+124D/15+3D^2/2)+
2X^4(-r/2+3r^3/2-3r^4/8).
\]
Every term includes its true early/late u weight; no previously counted net upper/lower bound is added here.

On the actual late-c,d region, let \(L=\min(c_*,s)\), \(J=\int_0^L\min(b_*,z)\,dz\). The exact signed remaining expression after the same integrations is
\[
 \int_0^r [L F_n(s)+J G_n(s)]\,ds,
\]
where
\[
\begin{split}
F_n(s)&=(8e_4+15e_3)(3s-2)+15e_3+48e_2+e_5(3p(s)-2),\\
G_n(s)&=(2e_5+3e_4)(3s-2)+3e_4+8e_3+\tfrac13e_6(3p(s)-2).
\end{split}
\]
The two factors are the genuine \(\xi L\) and the genuine additional-late-b piece of its c-length. For example before X integration, the \(\xi L\) coefficient after integrating \(\xi\), before the scale \(L\,dz\mapsto X^2 L\,ds\), is \((8X+15)X(3s-2)+(15X+48)+X^3(3p(s)-2)\); the other coefficient before \(J\,dz\mapsto X^3 J\,ds\) is \((2X+3)X(3s-2)+(3X+8)+(X^3/3)(3p(s)-2)\). This exhibits the true untouched \(x\)-early reserve exactly once, not as resampled \(u\) words. Since \(0\le L\le s,\ 0\le J\le s^2/2\), a lower bound is
\[
 H_n(r)+\int_0^r\big[s\min(F_n(s),0)+(s^2/2)\min(G_n(s),0)\big]\,ds . \tag{1}
\]

## Reduce analytically to maximum genuine Gamma shape

Divide (1) by the positive \(e_3\). Then \(H_n/e_3\) decreases in continuous \(1\le n\le4\): its constant
\(697/e_3+135/((n+1)(n+2))-2/(n+2)+1/3\)
decreases directly. In the remaining derivative, the only positive term is \(3r^3-3r^4/4\le9r/4\); it is paid by the two linear-coefficient derivatives contributing \(-[1+69/(n+2)^2]r\), with the other derivatives nonpositive.

Put \(q(s)=3p(s)-2\). For \(s\le3/4\),
\[
 \partial_n(F_n/e_3)=24s-16+(2n+7)q(s)-48/(n+2)^2<0,
\]
because each s-dependent upper bound can be taken at \(3/4\), where \(q=-13/128\), so the upper is \(2-9(13/128)-4/3<0\). For \(s\ge3/4\) the F expressions are nonnegative by their monotonicity in \(s\) and the positive \(F_4(3/4)\).

For \(s\le7/10\), the analogous derivative of \(G_n/e_3\) is
\[
 (2n+7)(6s-4)+(9s-3)+\tfrac13(3n^2+24n+47)q(s)<0 .
\]
Indeed \(6s-4\le1/5,\ 9s-3\le33/10,\ q(s)\le-619/2000\), and \(3n^2+24n+47\ge74\). For \(1\le n\le3\), \(G_n(7/10)/e_3\) is concave in \(n\): its second derivative is \(2/5+(6n+24)q(7/10)/3<0\). Both endpoints are positive (\(G_1=76.92,\ G_3=92.16\), exact terminating values). Consequently it is positive for all \(s\ge7/10\) and genuine integer \(n<4\), by monotonicity in \(s\). The case \(n=4\) is our target bound itself. Thus both clipped terms in (1), divided by \(e_3\), are no smaller than their \(n=4\) versions. This is analytic comparison, not a checklist of actual cutoff profiles.

## One continuous scalar inequality

At \(n=4\),
\[
F_4=-27720+25560s+30240s^2-10080s^3,\qquad
G_4=-68760+47880s+90720s^2-30240s^3.
\]
Both increase on \([0,1]\), are negative at \(3/5\), and positive at \(3/4\). Therefore on \([0,3/5]\), the lower (1) is exactly
\[
 P(r)=1237+468r-8910r^2-420r^3+12915r^4+7056r^5-2520r^6.
\]
Its coefficients about \(r=1/2\) are \(2869/16,-567,16290,36750,21105,-504,-2520\). For \(r=1/2-x,\ 0\le x\le1/2\), combine the powers \(x^2,x^3,x^4,x^6\) to get \(x^2(16290-36750x+21105x^2-2520x^4)\); the bracket decreases over that interval and is still \(12135/4>0\) at its right endpoint. All other terms are positive. For \(r=1/2+x,\ 0\le x\le1/10\), the negative fifth and sixth terms are absorbed by the positive cubic, and \(2869/16-567x+16290x^2>174\) by completing the square. Thus the lower is \(>174\) on this entire interval.

From \(3/5\) to \(3/4\) the derivative of (1) is increasing: away from sign thresholds its second derivative is at least
\[
 H_4''(r) + F_4(3/5) + (3/4)G_4(3/5)>16250-3675-10429>0.
\]
This uses \(sF'_4,s^2G'_4/2\ge0\) whenever the terms are unclipped, and the clipped expression is continuously differentiable as a function of the upper endpoint. Directly \(P'(3/5)>3800>0\). After \(3/4\) both negative terms are exhausted and \(H_4\) is increasing (its named first three coefficients after the constant are positive and its quartic derivative is bounded by the positive cubic derivative). This proves strict positivity of (1) for every actual ratio vector.

This theorem pays the whole early-v group on its original fixed bank whenever \(u,w,x\) truly share a cutoff. It is the structural endpoint for the general true upper-cutoff interpolation below.

## Variable true upper cutoffs: interpolation in u and w

Keep the original true lower ideal \(a,b,u,v,c,d,w,x\) with complete masks \((0,0,1,1,2,18,5,5)\), true \(a<u<w,x,\ a<v,\ b<c<d\), and hold the one fixed alternate score \(3([c<v]+[x<d])-2\). The inequalities apply to complete true exterior words, with no reassignment of the original reference or use of a deleted-poset law. In this note v is early. It recombines the original early-u and late-u words and does **not** add the prior both-early sector as a second payment. When v is late, the separate signed early-u/late-v and both-late proofs still apply.

The equal-cutoff section above proves a genuine same-law endpoint inequality, **pointwise in all conditioned prefix ratios**, after integrating \(\xi\) and \(X\sim\Gamma(n)\), \(1\le n\le4\). Its signed exact integral identities are used here. The new continuation does not require the small-cap case note.

Let \(\xi\) denote the true earliest exterior coordinate, and \(U,W,X\) the genuine post-first cap excesses of \(u,w,x\); \(U\le W,X\) by the true relations. If \(U=0\) there is no late-u word and the previously signed both-early proof suffices. Otherwise \(X>0\). Use the same exponential-gap representation, and discard only words with \(d>\xi+X\), on which \(x<d\) is certain and the score is at least 1. Truncate the true \(B,C,D\) upper excesses (for \(b,c,d\)) at \(X\) for this restricted integral. Condition on all actual below-X prefix ratios of these labels and \(U\); also condition on \(W/X\) when \(W\le X\). The below-X ratios really are independent of \(X\) by the true common Dirichlet representation; a clipped cap beyond \(X\) now has ratio 1. All past-X gaps on which the remaining actual weight depends will be handled explicitly below. Put \(r=\min(D,X)/X\). For the true retained late c,d sector the two genuine length functions are \(L(s)=\min(C/X,s)\) and \(J(s)=\int_0^{L(s)} \min(B/X,z)dz\), at \(s=(d-\xi)/X\). They satisfy \(0\le L\le s\) and \(0\le J\le s^2/2\).

## 1. The one-turn interpolation of u

Write \(t=(u-\xi)/X\) for the late-u branch. With \(\xi,X\) and the below-X ratios held, \(a<v<\xi\) has true volume \(\xi^2/2\), independently of \(t\). The true \(w,x\) lengths are \(W-tX\) and \(X(1-t)\). The actual conditional x law is uniform on \([\xi+tX,\xi+X]\), becoming stochastically later as \(t\) increases. The \(b,c,d\) law and \(v\) law are independent of \(t\), and \(3[c<v]+3[x<d]-2\) consequently has nonincreasing conditional mean as \(t\) increases. Form \(Q(t)\) by taking the true signed \(b,c,d,v,a\) integral, with the latter two normalized or integrated by their positive factor \(\xi^2/2\), and averaging over the actual independent \(\xi,X\) with the further positive factor \(X^3\). The choice of placement of the factor \(\xi^2/2\) is immaterial, but it is included exactly once. This \(Q(t)\) is nonincreasing. If \(W/X=\omega\) is held, the signed late-u contribution up to \(\lambda=U/X\) is exactly
\[
 \int_0^\lambda (\omega-t)(1-t)Q(t)\,dt .
\]
Hence its derivative changes sign only from nonnegative to nonpositive; the minimum of the total early-v score in \(\lambda\in[0,\min(\omega,1)]\) is at an endpoint. This argument uses endpoint bounds on a true integral; it does not claim any intermediate artificial cap corresponds to a legal original continuation.

## 2. Case W≤X: a second one-turn interpolation

In this case let \(0\le\omega\le1\). On u-early words the genuine w length \(W+\xi-u\) gives precisely a contribution \(S_0+\omega S_W\), with \(S_0\) the no-W head and \(S_W\) the X-proportional W component of the signed exact head formula. Both \(S_0,S_W\) are positive at every fixed actual ratio vector. Here are short proofs with every term averaged over the same real \(\xi,X\). Write \(e_k=(n)_k\).

* For \(S_0\), the early-d reserve after division by \(e_3\) is at least \(637/120\). The early-c/late-d contribution is nonnegative: its signed linear coefficient is \(-33e_2+372e_1>0\), with positive quadratic term. The entire possible late-c,d loss, dropping its positive early-x contribution and using the exact uniform late-x slope, is at most \(20/9+42/81\) after division by \(e_3\). This follows from the certified scalar integrals \(\int_0^\infty z(2-3z/X)_+dz=4X^2/27\) and \(\int_0^\infty (z^2/2)(2-3z/X)_+dz=2X^3/81\), producing the bound \((4/27)15+(2/81)3(n+3)\).
* For \(S_W\), divide by \(e_4\). The early-d and early-c/late-d terms give \(H\ge2/3+(4/7)r+(30/7)r^2\); compare the exact coefficients \((150e_1-2e_2)/e_4,\ (102e_2-13e_3)/e_4,\ 30e_3/e_4\) to their minima at \(n=4\). The exact remaining integrand is \(LF+JG\), with \(F=8(3s-2)+15/(n+3)\), \(G=2(n+4)(3s-2)+3\). Replacing their negative parts by the n4 negative parts gives a lower bound: for \(s\le2/3\) the n4 values are smallest, and after that both are positive. Now use \(s\min(F,0)+s^2\min(G,0)/2\); for \(r\le1/2\) the resulting polynomial is \(2/3+4r/7-37r^2/14+19r^3/6+6r^4\ge1/168\) (even its negative quadratic alone cannot exhaust the constant). For \(r\ge1/2\) its clipped primitive plus this H lower is increasing, because \(F\ge-13/7,\ G\ge-5\) and its derivative is at least \(4/7+(60/7-13/7-5/2)r>0\).

Consequently the \(\lambda=0\) endpoint is positive. For the other \(\lambda=\omega\) endpoint, its complete restricted score is
\[
 S(\omega)=S_0+\omega S_W+\int_0^\omega(\omega-t)(1-t)Q(t)\,dt .
\]
The underlying \(Q(t)\) depends on the other actual ratios, not on \(\omega\): no relation of w to \(b,c,d,v\) exists in the true lower ideal, and w is already above u. Dependence on its actual cap is exactly its displayed placement length. Even if the actual ratios share the same exterior gaps or satisfy equalities, this identity holds at that actual ratio vector, so the inequalities are applied pointwise, not after independent resampling. Since \(S'(0)=S_W>0\) and \(S''(\omega)=(1-\omega)Q(\omega)\) changes sign only from nonnegative to nonpositive, the minimum lies at 0 or 1. The former is \(S_0>0\); the latter is the already proved common-cap endpoint \(U=W=X\). This settles every \(W\le X\).

## 3. Case W>X: genuine independent top segment and its positive increment

The true cut separation now gives \(W=X+R\), with \(R\) a sum of between one and \(4-n\) genuine independent post-X exponential spacings; in particular \(n\le3\). True ratios were clipped at \(X\), so after this conditioning \(R\) is still independent of \(X,\xi\) and the conditioned below-X ratios. There is no assumed independence of two genuine cuts both inside \(X\). All signed words involve W affinely, via true length \(W+\xi-u\) (u physical), so integrate \(R\) and replace it by its true mean. The restricted score is the value at \(W=X\) plus this positive mean times the exact per-unit coefficient. The former baseline for arbitrary \(\lambda=U/X\) was proved in §2. For the extra per-unit coefficient, the genuine late-u term is the same \(\int_0^\lambda(1-t)Q_*(t)dt\), now with positive factor \(X^2\) instead of \(X^3\) defining \(Q_*\). This again has its minimum at \(\lambda=0,1\), by the same true stochastic comparison.

For clarity, the complete per-unit coefficients at these two endpoints are as follows. In either case write the signed expression as \(H(r)+\int_0^r (L F+J G)ds\). At \(\lambda=0\) the u-early W head alone gives
\[
\begin{split}
H_0&=150-2e_1+(102e_1-13e_2)r+30e_2r^2,\\
F_0&=8e_3(3s-2)+15e_2,\quad
G_0=2e_4(3s-2)+3e_3.
\end{split}
\]
At \(\lambda=1\) the additional late-u placement volume from one unit W is \(X^2/2\) (the density of x excess is then triangular), supplying
\[
\begin{split}
H_1&=H_0+e_2/2+3e_3(-r/2+r^3),\\
F_1&=F_0+\tfrac32 e_4(3s^2-2),\quad
G_1=G_0+\tfrac12 e_5(3s^2-2).
\end{split}
\]
These identities also follow directly by taking the coefficient of W in the earlier exact \(\xi\)-integrated summands. For late u the score on late c,d with this extra W length has true \(p(s)=s^2\); on early c/d-late its exact contribution is \(6(X^2/2)X[-r/2+r^3]\); early d contributes \(X^2/2\). This distinguishes the true extra component CDF from the former common-cap CDF.

Normalize by \(e_3\). Each H is bounded below by its n3 normalized expression: \( (150-2n)/e_3\) decreases, \( (102/(n+1)-13)/(n+2)\) decreases with positive numerator, and \(30/(n+2)\) decreases. The extra coefficients \(e_2/(2e_3)=1/(2(n+2))\) and \(3(-r/2+r^3)\) likewise give the lower at n3. We bound the clipped \(F,G\) by n3 normalized values. For \(F_0,G_0\) this follows from the obvious monotonicity up to \(s=2/3\), after which both are positive. For \(F_1\), the extra negative \(3s^2-2\) coefficient makes \(F_1/e_3\) decrease through \(s=\sqrt{2/3}\), after which all terms are positive. For \(G_1/e_3\), the derivative in \(n\) is \(2(3s-2)+(2n+7)(3s^2-2)/2<0\) for \(s\le3/4\) (upper \(1/2-9(5/16)/2<0\)). For \(s\ge3/4\) and \(1\le n\le2\), the normalized value is positive: at \(s=3/4\) it is concave in \(n\) with positive endpoints, \(15/8,13/16\); it increases in s. The remaining true \(n=3\) is already the comparison value. Thus it suffices to check the continuous \(s,r\) inequalities at \(n=3\) (put back its positive \(e_3\)).

At \(\lambda=0\), the n3 values are
\(H_0=144+150r+360r^2,\ F_0=-780+1440s,\ G_0=-1260+2160s\).
Use \(s\min(F_0,0)+(s^2/2)\min(G_0,0)\) for the true late debt. For \(r\le1/2\) the raw lower is \(144+150r-30r^2+270r^3+270r^4>0\). After \(1/2\), both slopes are at least their values \(-60,-180\) there and the derivative of the whole lower is at least \(150+(720-60-90)r>0\).

At \(\lambda=1\), the n3 values are
\(H_1=150+60r+360r^2+180r^3,\ F_1=-1860+1440s+1620s^2,\ G_1=-3780+2160s+3780s^2\).
For \(r\le7/10\), both slopes are negative throughout and the polynomial lower is
\(150+60r-570r^2+30r^3+675r^4+378r^5>0\); the quadratic \(150-570z+675z^2\) has negative discriminant for \(z=r^2\). For \(r\ge7/10\), the whole clipped lower is increasing since \(H_1'\ge828.6,\ F_1\ge-58.2,\ G_1\ge-415.8\), yielding positive derivative by \(r\le1\). This closes the actual W>X case for all \(n\le3\); no need to borrow from the previously signed smaller sectors.

## Scope and dependency

The proof uses both the real \(h_a=0\) and real upper-cap ordinal bounds \(h_x,h_w\le4\) of the fixed true r7 source entrance. It uses no assumed equality of upper sets or real cutoffs beyond the explicitly resolved endpoint synthesis and treats every actual exterior literal order. When the exterior is empty, it is understood as the all-early unit interval (nonempty terminal spacing), and the signed both-early proof with all excesses zero applies. Taken with the signed v-late sectors, this proves the full alternate fixed \(c<v,\ x<d\) for \(\texttt{abuvwcdx}\). This is not an identity with the old original \(c<w,\ x<d\) bank, does not claim the other TWO references, and leaves source/grade to separate independent review.

**Independent check.** True clipping, common homogeneous weighting, the complete moment coefficient arrays, interpolation, and all continuous scalar lower bounds were checked independently. The only used source caps are those of the genuine original marked downset. No claim on r8 or any additional original obligation.
