# TWO r7: both true u and v late, with a fixed alternative pair of inverse events

This is a **paper proof for all three subcases of the true both-late sector described below**, not an original grade change or full original source proof. The target original strict-majority reference is \(\texttt{abuvwcdx}\) on the true ideal
\[
(a,b,u,v,c,d,w,x),\qquad (0,0,1,1,2,18,5,5).
\]
In particular \(a<u<w,x,\ a<v,\ b<c<d\). Events \(c<v,x<d\) are both genuine fixed inverse comparisons of this reference; using them is an alternative to its literal \(c<w,x<d\) unit pair, not equality of the signed banks. The two actual siblings above \(u\) need not have the same actual upper set. Neither exactly two distinguishers nor an exact ambient width is assumed. Use the real two-chain/three-chain source's exterior cutoff scheme and its minimum-zero rule \(\min(h_b,h_u,h_v)=0\).

## Exact genuine domain

Fix any true complete exterior word for which both \(u,v\) can occur after the first exterior point. Count **all** actual full extensions with that exterior word in which both \(u,v\) do so, and suppose \(h_d\ge h_x\) (the actual exterior cap ordinals). Since \(h_u,h_v>0\), the original minimum-zero rule gives \(h_b=0\); true \(h_a=0\) as well. Assume the resulting sector nonempty. The sign on these extensions of
\[
3([c<v]+[x<d])-2
\tag{1}
\]
is strictly positive. In particular this includes every such original word with \(h_d=4\) because \(h_x\le4\), and every \(h_d=3\) word with \(h_x\le3\).

Let first exterior coordinate be \(\xi\). Subtract it from the true upper cuts of \(u,v,w,x,c,d\), denoting the nonnegative excesses \(U,V,W,X,C,D\). True \(u<w,x\) and \(c<d\) give \(U\le W,X\) and \(C\le D\); sectors where \(C=0\) are permitted. The hypothesis is \(D\ge X\). All are genuine prefix sums of the same post-\(\xi\) gaps, including the terminal spacing when the appropriate exterior endpoint is absent. Condition on the true ordered exterior and use the order-polytope representation (all full original words have the same simplex volume). Homogeneity of degree eight in the real gaps allows unnormalized independent exponential coordinates for the genuine gap vector, by the common Dirichlet denominator; using them multiplies every part of the same signed sum by one positive scalar.

## The conditional signed integral

At fixed genuine spacings, the volume of the late \(u,w,x\) sector is
\[
A=\int_0^U(W-t)(X-t)\,dt
=U(W-U)(X-U)+\tfrac12 U^2(W+X-2U)+\tfrac13U^3.
\]
Its normalized \(x\)-excess marginal has density proportional to \(g(z)=\int_0^{\min(U,z)}(W-t)\,dt\) on \(0\le z\le X\). The function \(g(z)/z\) is nonincreasing: below \(U\) it is \(W-z/2\), above \(U\) the numerator is constant, and the two agree at \(U\). Hence the density relative to the normalized triangular density \(2z/X^2\) is nonincreasing, so the CDF dominates that one on the same support. Write \(p(z)=P(x-\xi<z)\) under this true conditional law. In particular \(p(z)\ge z^2/X^2\) on \([0,X]\), and \(p(z)=1\) for \(z\ge X\). The actual late \(v\) interval is independent once the held coordinates are fixed and contributes its genuine length \(V\), not a separately sampled exterior law.

Integrate \(a,b\) on their actual early slots: \(a\) has length \(\xi\), and \(b<c\) gives the factor \(\min(c,\xi)\) at the physical coordinate \(c\). Divide by \(\xi^2 V A\); the residual \(c\)-density is \(c/\xi\) for \(c\le\xi\), and 1 beyond it. There are exactly three genuine regions.

1. If \(d\le\xi\), then \(c<v\) and \(x>d\). All such early \(c,d\) contribute \(\xi^2/6\), from \(\int_0^\xi(\int_0^d c/\xi\,dc)\,dd\).
2. If \(d=\xi+z\), \(0\le z\le D\), but \(c\le\xi\), then \(c<v\) certainly. The contribution integrating these \(c,d\) and the true \(x\) law is \(\xi D/2+(3\xi/2)\int_0^D p(z)\,dz\).
3. If both \(c,d\) are late, for each genuine \(d=\xi+z\) the length of available late \(c\) is \(L=\min(C,z)\). The joint signed expression is
\[
(3p(z)-2)L+3\int_0^L P(v-\xi>s)\,ds.
\]
Its lower bound is \(-z(2-3p(z))_+\), using \(L\le z\) and discarding only a nonnegative term. Hence the magnitude of total possible deficit is at most
\[
\int_0^D z(2-3p(z))_+\,dz
\le\int_0^{\sqrt{2/3}X} z(2-3z^2/X^2)\,dz=X^2/3.
\]
This bound combines all actually available \(d\)-positions on the same true word and same sector. It does not infer a positive lower bound per fixed \(d\)-gap. Tied orders of any actual labels are automatically counted under the common simplex measure.

## Moment comparison and strictness

The positive volume factor \(\xi^2 V A\) is the original joint weight. The independent first exponential \(\xi\), tilted by \(\xi^2\), has \(E\xi=3,E\xi^2=12\). Since \(D\ge X\), also \(D\ge X\) in coordinates and \(\int_0^D p(z)dz\ge X/3\). Thus after integrating \(\xi\), the signed result normalized by the remaining true \(VA\) weight is at least
\[
2+3E_{VA}X-\tfrac13 E_{VA}X^2 .
\]
The explicit \(A\) expression is a positive homogeneous gap polynomial of degree three: \(W-U\) and \(X-U\) are true nonnegative interval sums, not independent artificial caps. Therefore \(VA\) is a nonnegative polynomial of degree four in the same independent elementary spacings. Each of its monomials tilts \(X\), an enclosing prefix of \(h_x\) exponentials, to Gamma shape at most \(h_x+4\). In each monomial, \(E X^2\le(h_x+5)E X \le9 E X\). The same inequality holds in the positive mixture with the genuine monomial weights. The preceding signed lower bound is therefore at least 2 in these normalized units, hence strict on a nonempty sector.

This replaces bounded cutoff checking throughout the actual both-late \(h_d\ge h_x\) sector for the alternative bank. The remaining both-late subcases are handled in the next two sections; actual early positions are not covered. The published ONE note's brief summary addresses a broader alternate bank but is not cited as a proof of the unproved portions here. This proof uses no separate donor, no early-\(u\) or early-\(v\) word at all, and no cross-exterior or clipping redraw.


## Additional disjoint fully late sector: h_v≥h_d (even if h_x>h_d)

If \(h_d=0\), then \(c,d\) are early and \(c<v\) always, so (1) is strictly positive pointwise. Otherwise \(D>0\), and when \(V\ge D\) the same late-\(c,d\) integrand is bounded below after discarding \(3p(z)L\) by
\[
-2L+3\left(L-\frac{L^2}{2V}\right)\ge L-\frac{3L^2}{2D}.
\]
Here \(L=\min(C,z)\le z\le D\le V\), so the expectation of \(\min(v-\xi,L)\) is exactly \(L-L^2/(2V)\). The right quadratic is concave in \(L\), and its minimum on the entire real interval \([0,z]\) is attained at \(L=0\) or \(L=z\). Thus the loss is bounded by \(\int_{2D/3}^D(3z^2/(2D)-z)\,dz=2D^2/27\). Under the very same degree-four \(VA\) tilt, \(E_{VA}D^2\le(h_d+5)E_{VA}D\le9E_{VA}D\), so the genuine early-\(c\), late-\(d\) reserve \((3/2)E_{VA}D\) alone overpays. The genuine early-\(d\) reserve is additionally positive. This includes all both-late \(h_d=1\). The only uncovered both-late combinations of these three cap ordinals after this additional sector are \((h_d,h_x,h_v)=(2,3,1),(2,4,1),(3,4,1),(3,4,2)\), still allowing all actual \(h_u,h_w,h_c\) inside each; no claim on those four yet.

## Final uncovered both-late caps: h_d<h_x and h_v<h_d

This section closes the four prior residual triples together. Assume \(D<X\), \(V<D\), \(2\le h_d\le3\); the \(h_d\le1\) cases already passed. Set \(\rho=D/X\) and \(\eta=V/D\). Since \(H(L)=E_v\min(v-\xi,L)\ge\min(V,L)/2\ge VL/(2D)\), the same late-\(c,d\) loss is bounded above by
\[
\int_0^D z\bigl(2-\tfrac32\eta-3(z/X)^2\bigr)_+\,dz
=X^2 g_{2-3\eta/2}(\rho),\quad
g_t(r)=\int_0^r y(t-3y^2)_+dy .
\]
For fixed \(r\) the function \(g_t(r)\) is convex in \(t\), so here
\[
g_{2-3\eta/2}(\rho)\le(1-\eta)g_2(\rho)+\eta g_{1/2}(\rho)
\le(1-\eta)(\rho^2-\tfrac23\rho^4)+\eta/48 .
\]
Indeed \(g_{1/2}(r)\le g_{1/2}(1)=1/48\); \(g_2(r)=r^2-3r^4/4+(3/4)(r^2-2/3)_+^2\), and \((r^2-2/3)_+\le r^2/3\) on \([0,1]\). Retaining the genuine early-\(d\) and early-\(c\) contributions, and using \(\int_0^D p(z)\,dz\ge D^3/(3X^2)\), gives the normalized \(VA\)-weighted lower
\[
E_{VA}\!\left[
 2+\tfrac32 X(\rho+\rho^3)
 -X^2\bigl((1-\eta)(\rho^2-\tfrac23\rho^4)+\eta/48\bigr)
\right].
\tag{2}
\]

To check (2), take **one actual monomial** in the nonnegative polynomial \(VA\). Its tilt gives independent elementary gamma gaps. The three true disjoint segments cut at \(V,D,X\) have total gamma shapes \(\beta,\alpha-\beta,n-\alpha\). Their scale parameters are identical; therefore \(X,\rho,\eta\) are independent with laws \(\Gamma(n),\,\mathrm{Beta}(\alpha,n-\alpha),\,\mathrm{Beta}(\beta,\alpha-\beta)\). If \(W\) extends beyond \(X\), monomial factors in those gaps are independent and do not change these distributions. The true cap order and total degree four give \(3\le\alpha\le n-1\le7,\ \beta\ge2,\ n\le8\). The lower bound for \(\beta\) and the \(+1\) in the lower bound for \(\alpha\) follow because every monomial retains an actual factor from \(V\). The other inequalities are from \(h_d\ge2\), \(h_x\le4\), and at least one true spacing between \(D,X\).

The closed beta moments turn (2) into
\[
2+\tfrac32\alpha
 +\tfrac32\,\frac{\alpha(\alpha+1)(\alpha+2)}{(n+1)(n+2)}
 -(1-\beta/\alpha)
 \left[\alpha(\alpha+1)-
 \tfrac23\,\frac{\alpha(\alpha+1)(\alpha+2)(\alpha+3)}{(n+2)(n+3)}\right]
 -\frac{\beta n(n+1)}{48\alpha}.
\tag{3}
\]
For fixed \(\alpha,\beta\), this decreases with \(n\): the positive reciprocal terms decrease and the final negative term decreases. For fixed \(\alpha,n\), its coefficient of \(\beta\) is positive: the bracket is at least \(\alpha(\alpha+1)/3\ge4\), whereas \(n(n+1)/48\le3/2\). Therefore replacing \(n\) by 8, then \(\beta\) by 2, gives a lower bound expressed by \(P(\alpha)/(660\alpha)\), where
\[
P(z)=4z^5+27z^4-631z^3+1608z^2+2592z-1980.
\]
There is no table of monomial shape signs. If \(z=5-y,\,0\le y\le2\), then \(P=1680+2653y+1193y^2-909y^3+127y^4-4y^5\ge1680+2653y-657y^2>0\). If \(z=11/2+x,\,-1/2\le x\le3/2\), then
\[
P=4x^5+137x^4+1173x^3+2752x^2-\tfrac{1427}{2}x+\tfrac{12375}{16}.
\]
For negative \(x\), the two negative odd powers combined have magnitude at most \((1173/2+1/2)x^2\), paid by the \(2752x^2\) term; the linear and constant terms are positive. For nonnegative \(x\), the three terms of degree at least three are nonnegative and the remaining quadratic has negative discriminant: \(1427^2 < 2752\cdot12375\). Thus \(P\) is positive throughout its continuous needed interval.

Every genuine monomial of the single conditioned \(VA\) law has a strict positive lower, so the actual positive mixture does too. The entire **both real \(u,v\) late** sector is now proved with the fixed alternative bank. All genuine \(d\) positions were integrated together within this same sector. No early \(u\) word, no early \(v\) word, no independent exterior distribution and no finite chart/sign sweep is used. The whole original reference still needs the two disjoint early sectors unless separately proved under this same bank.

**Independent check.** The three signed integrands, true mixture and final polynomial bounds were independently checked. No claim is made on the early sectors or whole native key.
