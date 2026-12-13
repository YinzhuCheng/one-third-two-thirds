# A true three-point chain after w: the six no-b-parent source keys

## Theorem

Let \(P\) have width four and D9. The only true minima are \(a,b\), with every other point above \(a\). Let \(D(u)=D(v)=D(w)=\{a\}\), \(D(x)=\{a,u\}\), and \(D(y)=\{a,u,x\}\) or \(\{a,u,v,x\}\). All these predecessor sets are complete in the full poset. The literal original reference is \(a,b,u,v,w,x,\ldots,y\) on these seven names; all additional actual points and relations are free. Then in the original full uniform extension law,
\[
T=P(v<u)+P(w<v)+P(x<w)>1.
\]
Each of the three directions is a genuine fixed inverse of the native strict-majority path. No global positive statement for the six other native keys with b an actual parent of y is claimed here.

## True exterior and the width-four gate

Remove exactly the seven marks and retain every actual ordered exterior simplex. Let \(\xi\) be its first coordinate (1 for empty exterior). Capitals \(B,U,V,W,X,Y\) are the first actual exterior successor cutoffs (or 1). All transitive predecessors of the seven are marked, so there are no additional lower cutoffs. Two true antichains, \(\{b,u,v,w\}\) and \(\{b,v,w,x\}\), each have four elements. In particular every exterior point must be comparable to at least one of \(b,v,w,x\), and can only be above any of those four. Therefore
\[
\xi=\min(B,V,W,X).
\]
The bounds on exterior cutoff ranks, including endpoint if absent, are \(B\le4,\ W\le5,\ Y\le8\) in rank (not in coordinate value): b has six actual incomparable marks, w has five, and y has at least two. These are true D9 counts. No additional relation is placed in the exterior.

Conditional on \(a,x,y\), put \(M=\min(U,x)-a,\ P'=(V\wedge y)-a\) if \(v<y\) is a true relation, and \(P'=V-a\) otherwise. Also \(N=W-a,\ L=x-a,\ Q=\min(L,N)\). The true joint density after integrating b,u,v,w is \(B M P' N\,da\,dx\,dy\,d{\rm ext}\), \(0<a<\xi,\ a<x<X,\ x<y<Y\). The three comparison probabilities are
\[
f(M/P'),\quad f(P'/N),\quad 1-Q/N,\qquad
f(z)=\begin{cases}z/2&z\le1,\\1-1/(2z)&z\ge1.\end{cases}
\]
This formula follows from two independent true uniform intervals of corresponding lengths, with shared start a (and from the single w uniform interval in the last term).

For \(M\le N\), the sum \(f(M/P')+f(P'/N)\ge\sqrt{M/N}\). In the middle \(M\le P'\le N\), this is AM–GM; outside that interval the endpoint value \((1+M/N)/2\) is a valid lower bound directly from \(f\). For \(M\ge N\) the same sum is at least 1: \(f\) is increasing and \(f(z)+f(1/z)=1\). Thus \(M=L<N\) yields positive pointwise \(T-1\), and \(M\ge N\) yields nonnegative \(T-1\).

If \(U\ge W\), use \(M=L\) before W and \(M\ge N\) after W; if \(X=\xi\) or \(Y=\xi\), all true x are below \(\xi\) so \(M=L<N\). This includes \(W=\xi\) and empty exterior. Each such actual nonempty exterior word has strict positive excess on an open early region. We may now assume \(U<W,\ X,Y,W>\xi\). Remaining exterior words split into \(V=\xi\), or \(B=\xi<V,W,X\). The latter includes the legal tie \(U=\xi\).

## V first, with the real early-y mass

Here \(V=\xi\). Write \(\eta=\xi-a,\ e=W-\xi,\ h=Y-\xi\). For \(x<\xi\) use just \(y>\xi\) (y below \(\xi\) is nonnegative since \(M=L\)); the optional v-parent then has its genuine cutoff V=\(\xi\). Integrating x from a to \(\xi\) in the **same** \(BMP'N\) density gives forward excess
\[
B h(e\eta^3/6+\eta^4/12).
\]
In fact for \(L=x-a\in[0,\eta]\), \(P'=\eta,\ M=L\) and \(S-1=L/(2\eta)+\eta/(2N)-L/N\).

For \(x\ge\xi,\ y>x\), one has \(P'=\eta\le M<N\). At fixed \(a,x\), the raw excess, divided by \(B P'(Y-x)\), is
\[
M(N-L)_+ -\frac{\eta}{2}(N-M)
\ \ge\ \eta\bigl((e-r)_+-e/2\bigr),\qquad r=x-\xi .
\]
This lower bound is monotone in the true M, and is inclusive of the later mass rather than deleting it. Let \(z=\min(X,Y)-\xi\). The integral \(\int_0^z(h-r)[(e-r)_+-e/2]\,dr\) is bounded below by the smaller of zero and the value at \(z=h\), since its integrand can switch from positive to negative only once. If \(h\le e\), this endpoint is nonnegative. If \(h=e+d>e\), it is \(e^3/12-ed^2/4\ge-ed^2/4\). Integrate a over \(0\le a\le\xi\). The actual raw total is strictly positive for \(0<h\le e\); for \(h>e\) it has the common algebraic lower bound
\[
B\left[h(e\xi^4/24+\xi^5/60)-\xi^3e d^2/12\right].
\]

To verify the latter moment, use independent unit-shape Gamma gaps, the usual ordered-simplex homogeneous moment identity. Let \(e,d\) in this paragraph be shapes and \(n=e+d\) (unweighted total at most 7). Expand the **one true** \(B=\xi+(B-\xi)\) as its actual gap sum. The \(B=\xi\) choice gives the raw moment
\[
Q_0=5e(n+1)+12n-2e d(d+1).
\]
A selected gap in \(B-\xi\) gives instead, after adding its real degree to the blocks if appropriate,
\[
Q_1=e(n+1)+2n-\tfrac12 e d(d+1)
=e^2+e(3-d(d-1)/2)+2d.
\]
Thus \(Q_0=4Q_1+e(n+1)+4n\) at unweighted shapes. For integer \(n\le7\), \(Q_1\ge0\): for \(d\le3\) this is immediate; \(d=4\) gives \(e(e-3)+8\); \(d=5\) gives \((e-2)(e-5)\) with \(e\le2\); \(d=6\) forces \(e=1\). At enlarged total \(n=8\), these formulas, with the added \(d=7,e=1\) possibility, give \(Q_1\ge-8\). Such debts require unweighted \(n=7\), so the \(B=\xi\) donor has at least \(e(n+1)+4n\ge36\). Because \(B\) has rank at most 4, it has at most three actual gap terms after \(\xi\), each of unit raw monomial mass. They can thus owe at most 24, using this donor only once. All such terms have the same homogeneous radial factor. This proves strict positivity for every first-V exterior word.

## B first: completing the true v timing, and the u=ξ tie

Assume \(B=\xi<V,W,X\) and \(U<W\). Model the signed excess by its real unnormalized density throughout. If \(U>V\), reduce its signed kernel to the smaller effective cutoff \(U_0=V\): for \(x<V\) nothing changes, and for \(x>V\) the true \(P'=V-a\) satisfies \(P'\le M\) and \(P'\le N\). The signed raw expression after dividing out B is
\[
MP'(N-Q)+\tfrac12(P')^2(M-N),
\]
which increases with M. Thus the extra real u-mass is a nonnegative signed correction, not a mass discarded after normalization. If \(U\le V\), set \(U_0=U\). Put \(m=U_0-a\); then \(M=\min(m,L)\le P'\) throughout the comparison kernel after the reduction. Also \(M\le N\). If \(P'\ge N\), the raw signed kernel \(MP'(N-Q)+MN(M-N)/2\) increases with \(P'\), hence can be lowered by substituting \(P'=N\) **in the already combined expression**. If \(M\le P'\le N\), the exact raw combined expression is
\[
\frac12 M\bigl[MN-Q^2+(P'-Q)^2\bigr].
\]
Consequently the same signed lower bound \(\tfrac12M(MN-Q^2)\) applies in both cases.

This square comparison will pay the actual whole-word balance when \(U_0>\xi\). If \(U_0=\xi\), directly dropping the square can lose a needed term. That genuine tie is treated independently below; \(U_0>\xi\) is not inferred from \(B=\xi<V,W,X\).

### Whole branch with actual U0 > ξ

The squared lower kernel has become independent of y, but its true interval is still retained as the factor \(Y-a-L\). Set \(K=\min(X,Y)-a\). If \(K\le m\), the original \(M=L\) pointwise guard applies. Otherwise put \(c,d\) for the actual gaps described next.
* If \(K\le N\), replace N by K in \(M(MN-L^2)\), a monotone raw lower bound (with actual \(Y-a-L\) unchanged). Put \(c=K-m\), \(d=Y-a-K\). Twice the lower integrated excess, ignoring positive common factors, is at least \(F_0\) below.
* If \(K\ge N\), extend the lower integral to \(Y-a\). All newly appended \(L\ge N\) carry nonpositive lower kernel \(m(mN-N^2)\), so this decreases the lower bound. Put \(c=N-m,\ d=Y-W\); the expression is \(F_1\) below.

A one-variable integration in L, splitting at m and at N when needed, gives
\[
\begin{split}
F_0={}&-c^4m/12-c^3dm/3+c^3m^2/6+c^2m^3/3
+cdm^3/3+cm^4/6+dm^4/12+m^5/30,\\
F_1={}&F_0-cd^2m(m+c)/2.
\end{split}
\]
Here the actual \(\xi\) factor B times \(da\) produces \(\xi\)-Gamma shape 3 and \(\eta/\xi\) uniform under the common moment law. The shapes \(r,c,d\) of \(U_0-\xi\), the stated gap c, and gap d satisfy \(r\ge1\), \(r+c\le4\), \(r+c+d\le7\) (the endpoint for c is at most W, the endpoint for d at most Y). In particular \(m\) is the sum of a Gamma of shape r and \(\xi\) times an independent Uniform(0,1). Its first five raw moments are, by binomial expansion,
\[
(2r+3)/2,\quad (r+2)^2,\quad
(r+2)(r+3)(2r+5)/2,\quad
(r+2)(r+3)^2(r+4),\quad
(r+2)(r+3)(r+4)(r+5)(2r+7)/2.
\]
Use gamma shape monomials for c,d disjoint from the first block. Let \(T_k=Em^{k+1}/Em\). For \(r\ge1\) these ratios increase and their first three lower bounds are \(18/5,84/5,96\) at r=1. For \(F_0/Em\), the actual coefficient of shape d is at least \(8+ (28/5)c-c(c+1)(c+2)/3>0\) since \(c\le3\). The only negative constant term combines with the same \(c^{\overline3}\) positive term as \(c^{\overline3}[2T_1-(c+3)]/12\ge0\). Remaining positive constants give strict positivity.

For \(F_1\) with \(c\ge1\), the raw normalized moment is concave in shape d. Its derivative in r is positive in the relaxed domain \(1\le c\le3\) integer and \(0\le d\le6-c\): the only potentially negative \(T_k\)-coefficient is that of \(T_1\), bounded below by \(-cd(d+1)/2\ge-20\). Here \(0<T_1'\le1,\ T_2'\ge0,\ T_3'\ge56,\ T_4'\ge342\). For the last bounds factor \(T_3=A_3(1+1/(2r+3))\) and \(T_4=A_4(1+4/(2r+3))\), \(A_3=(r+3)^2(r+4)\), \(A_4=(r+2)(r+3)(r+4)(r+5)\): the derivative of \(A_k/(2r+3)\) is nonnegative directly, and \(A_3'(1)=56,A_4'(1)=342\). The positive contribution \(342/30+56/6\) is greater than 20. It therefore suffices to take \(r=1\) and \(d=0\) or \(d=6-c\). The former was the \(F_0\) bound. At the latter, using \(z=c-2\), the raw moment is
\[
11-\tfrac{33}4 z+\tfrac{365}8 z^2+\tfrac{13}4 z^3-\tfrac58 z^4>0\qquad (|z|\le1).
\]
Indeed the quadratic and higher terms together are nonnegative and the linear lower bound is \(11-33/4>0\). No rank box or configuration sign was evaluated here. This proves the whole actual branch \(B=\xi<V,W,X,\ U_0>\xi\).

## Actual tie B=U=ξ<V,W,X: keep the complete square

Here \(M=\min(\eta,L)\), \(\eta=\xi-a\). We may assume \(Y>\xi\), as otherwise x is early. First lower the w cutoff to \(W_0=\min(W,X,Y)\) in the **raw signed** expression, not the normalized score. Wherever this decreases W, every actual \(L\) is at most the new \(N=W_0-a\) and \(M\le N\) throughout. In \(M\le P'\le N\), the derivative of the raw signed expression divided by B in N is \(M^2/2\). In \(P'\ge N\) it is \(M(P'+M/2-N)\ge0\); the two expressions agree on the crossing. Thus lowering is valid. Next extend x from its actual cutoff X to y, if necessary: every appended \(L\ge N\), and then \(f(M/P')+f(P'/N)\le1\) since \(M\le N\), so only nonpositive signed mass is added. Finally lower \(P'\) to \(\min(V,W_0,y)-a\) in the combined raw expression. Above N its derivative is \(M(N-Q)\ge0\), as before; if lowering to y-a below N, both that endpoint and every intervening \(P'\) are at least \(L\), so the derivative of the raw square is \(M(P'-Q)\ge0\). In the resulting entire lower domain, \(P'\ge M\) (for y below ξ this is y-a≥L, for y above ξ it is at least η). The priced factor now equals the full square formula, without dropping its positive square.

In this lower model set \(p=\min(V,W_0)-\xi,\ n=W_0-\xi,\ h=Y-\xi\). These are nested true exterior gap sums with \(0<p\le n\le h\). For \(y<\xi\), integrate first in \(L\) with \(P'=y-a\) and then y: the resulting doubled excess divided by B is \(n\eta^4/12+\eta^5/20\). For \(y\ge\xi\) set \(t=y-\xi\), \(j=\min(p,t)\), let \(N=\eta+n,\ P'=\eta+j\), and keep
\[
\int_0^{\eta+t}\min(\eta,L)\,[\,\min(\eta,L)N+(P')^2-2P'\min(L,N)\,]\,dL .
\]
Integrate this from \(t=0\) to h, splitting at \(p,n\). For explicit reproducibility, put \(c=n-p,\ d=h-n\); the total doubled excess divided by B is
\[
\begin{aligned}
G={}&\eta^5/20+\eta^4(c/4+d/6+p/4)\\
&+\eta^3(c^2/3+cd/3+cp+2dp/3+p^2/2)\\
&+\eta^2(c^3/6+c^2p/2-cd^2/2+cp^2-d^2p/2+dp^2/2+p^3/3)\\
&-\eta(c^3p/3+c^2dp+c^2p^2/2+cd^2p+cdp^2+d^2p^2/2).
\end{aligned}
\]
For example the second L-piece in the displayed integral is over \(\eta<L<\eta+\min(t,n)\), and the last, only if \(t>n\), has constant integrand \(\eta[\eta N+(P')^2-2P'N]\). These are fixed polynomial integrations on genuine intervals.

Here \(B=\xi\) and \(da=\xi\,d(\eta/\xi)\), so under the common degree-two weight the first Gamma shape is 3 and \(\eta/\xi\) is uniform. In the independent actual outer gaps let \(r,s,t\) denote the shapes of p,c,d, respectively. Then \(r\ge1,\ s\ge0,\ r+s\le4,\ 0\le t\le7-r-s\). This is because \(W_0\) is no later than W, the original w upper rank is at most 5, the original y upper rank at most 8, and the strict tie has \(V,W_0>\xi\). The true moment polynomial \(\mathcal G(r,s,t)\) is obtained from \(G\) by the unambiguous single formula
\[
\eta^i p^j c^k d^\ell \longmapsto
\frac{(3)_{i}}{i+1}(r)_{j}(s)_{k}(t)_{\ell}.
\]
Every monomial uses the same degree-five radial constant. Its quadratic coefficient in t is \(-(9r^2+18rs+33r+24s)/12<0\); hence only \(t=0\) and \(t=7-r-s\) are needed, not any rank profiles.

The endpoint polynomials are positive on the **whole continuous shape triangle**. For an explicit hand-check, use \(R=(r-1)/3,S=s/3\) and the degree-four Bernstein basis \(\frac{4!}{i!j!(4-i-j)!}R^iS^j(1-R-S)^{4-i-j}\). Listed below are the coefficients multiplied by 16, each row i listing \(j=0,\ldots,4-i\). To independently verify the conversion, a monomial \(R^uS^v\) has Bernstein coefficient \(i^{\underline{u}}j^{\underline{v}}/4^{\underline{u+v}}\); apply this to the preceding single moment-substitution formula after \((r,s)=(1+3R,3S)\).
\[
\begin{array}{c|l|l}
i & 16\mathcal G\text{ at }t=0 & 16\mathcal G\text{ at }t=7-r-s\\\hline
0&992,\ 1554,\ 2260,\ 3128,\ 4176&1136,\ 204,\ 196,\ 914,\ 2160\\
1&1654,\ 2525,\ 3477,\ 4366&1042,\ 158,\ 378,\ 1342\\
2&2688,\ 3985,\ 5138&1710,\ 1432,\ 2114\\
3&4238,\ 6078&3662,\ 4062\\
4&6448&6448
\end{array}
\]
Their respective minima are \(62,79/8\) before multiplying by 16. This is a fixed polynomial identity certifying a whole continuous domain, not an enumeration of shape/rank inputs. Concavity gives a strict positive same-weight raw lower moment in the actual tied region. All cut types of the no-b-parent theorem have now been paid under the same three fixed original inverses.

## Source and actual coverage boundary

The tested native no-b-parent gate has six net formal keys / six aliases, SHA-256 b28f78b5f2df27d19b6ff03f44e0335ccb452b98edb6ca4282ae9c0207d8fe43, zero-based raw refs (25,0),(27,0),(56,0),(56,1),(58,0),(58,1) from the pinned normalized source. In two placements per model an extra marked point with complete parents \(\{a,b,u,v\}\) stays in the actual exterior and is not suppressed. The chain gate with all four possible true parent masks for y has 12/12 and SHA 4628745964b22cb6bf99a8f8652d8c6f39ad74f4e00c50066fe1f99c171ea1f1.

**Proof coverage:** all true exterior chambers of the six no-b-parent source keys. Independent mathematics and source replay passed. The six normalized keys and all six raw aliases are disjoint from the preceding 56 active three-leaf keys. The actual b-parent six are outside the theorem; their angle brackets must retain the actual \(\min(B,y)\) mass.
