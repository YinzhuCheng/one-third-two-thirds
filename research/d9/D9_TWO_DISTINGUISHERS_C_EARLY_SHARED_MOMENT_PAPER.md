# TWO r8, actual c early and u,v late: one true signed moment

Use the original complete eight masks in the order \(a,b,u,v,c,d,w,x\): \((0,0,1,1,2,18,5,5)\), with two selected distinguishers (not necessarily exactly two). Fix an actual exterior word. Work only in the true chronological sector where \(c\) precedes the first exterior point and \(u,v\) follow it. The cutoff assumptions \(h_a=0,\min(h_b,h_u,h_v)=0,\ h_v\le3,\ h_x,h_w,h_d\le4,\ h_u\le\min(h_w,h_x)\) give \(a,b\) truly early. The fixed raw score is \(3(N(vu)+N(cv)+N(xw)+N(wc))-4Z\), as in [the original four-event partition](D9_TWO_DISTINGUISHERS_ALL_TEN_REFERENCES.md). We prove strict positivity on this sector, not any sector with early \(u\) or \(v\).

In the c-early sector, \(c<v\) is true and \(w<c\) false. When \(h_x\le h_w\), conditional on the actual exterior times and \(u=p\), the true leaf intervals are independent \([p,W]\), \([p,X]\) with \(X\le W\), so \(P(x<w)\ge1/2>1/3\) alone pays the required remaining score. Nothing requires equal actual cutoffs. Hence assume \(h_w<h_x\) below.

## True weight

Translate the first exterior time to 0 for the late labels, and let \(U,V,W,X,D\) be the actual partial sums of the positive exterior gaps through each named cutoff (a zero cutoff is the zero sum). The unnormalized signed late volume, divided by 3, after integrating the other late marks at fixed \(u=p\), is the integral
\[
F=\int_0^U\left\{ \min(p,V)(W-p)(X-p)
 +\frac{V}{2}(W-p)^2-\frac V3(W-p)(X-p)\right\}\,dp.
\]
In particular \(v<u\) contributes the actual length \(\min(p,V)\). The leaf hit \(x<w\) on the actual rectangle is \((W-p)^2/2\), with the late independent v interval of length \(V\). No support is replaced. For \(d\) also early, the actual zero-gap words on \(a,b,c,d\) are the four positions of \(a\) in the chain \(b<c<d\). When \(d\) is late instead, there are precisely three early words on \(a,b,c\), and the true d interval has length \(D\); \(d\) is constrained only by the already early \(c\) and its actual exterior cutoff. Thus the true score/3 per exterior word is exactly \(\mathbb E[(4+3D)F]\) on independent unit exponential exterior gaps. One can obtain this from the simplex for exterior coordinates by Gamma homogenization: early gap factors are \(4g_0^4/4!\) and \(3g_0^3/3!\), respectively, which integrate to 4 and 3. \(F\) has degree four and \(DF\) degree five; restoring the early powers gives the same total degree eight in both, hence the same radial normalization. In unit-Gamma units each full retained word has weight one (each gap contributes a monomial divided by its own factorial). This is not two probability laws. If there is no true late d slot, \(D=0\) and the late term drops.

If \(V\le U\), split the exact integral at \(p=V\). The first portion is the equal-limit calculation \(U'=V\) with \(W,X\) unchanged; the expansion below with \(B=0\) is strictly positive. The remaining portion has integrand \((2V/3)(W-p)(X-p)+(V/2)(W-p)^2\ge0\). Equivalently one can bound \(\min(p,V)\ge(V/U)p\) and apply the equal-limit result with \(V'=U\). This proves the whole weak-order \(V\le U\) case, including strictly earlier v cutoff, without assuming the false untruncated \(p\) term throughout.

## Uniform positive signed moment for V>U

Set \(L=W-U,\ E=X-W,\ B=V-U\). Now \(\min(p,V)=p\). Expansion and integration give
\[
F=\frac5{36}U^4+\frac12 U^3 L+\frac23 U^2 L^2
+B U\left(\frac{L^2}{6}+\frac{UL}{6}+\frac{U^2}{18}\right)
+E\left(\frac{U^2L}{6}-\frac{UBL}{3}-\frac{U^2B}{6}\right).
\]
This also gives the equal-limit assertion used above. In \(4+3D\), use the constant term and each term \(3g_j\) separately. An individual gap factor tilts its shape from 1 to 2, with unchanged positive rate one and unchanged independence across individual gaps. \(U\) is independent of \(L,E,B\), but \(B\) need not be independent of either \(E\) or \(L\). For two possibly overlapping sums, the mixed second moment is their two means multiplied plus the total Gamma shape of their intersection. Under any of the individual tilts, the moments of \(U\) obey \(m_4/m_2\ge12,\ m_3/m_2\ge3,\ m_1/m_2\le1/2\).

**L nonempty.** The true \(h_w\ge2\), \(h_v\le3\), \(h_x\le4\) imply that \(E,B\) each have base shape at most two. Their intersection has base shape at most one (it can occur only at \(h_w=2,\ h_v=3\)). Hence after at most one first tilt, \(\mathbb E[EB]\le3\cdot3+2=11\). Size-biasing additionally by \(L\) is a positive mixture of single-gap tilts on exactly its actual gaps. Since \(L\) is disjoint from \(E\), this increases the mean of \(B\) by at most one and changes neither the mean of \(E\) nor the overlap shape of \(E,B\). Thus \(\mathbb E[EBL]\le14\mathbb E[L]\). Discard the other positive terms of \(F\) and use \(\mathbb E[L^2]\ge2\mathbb E[L]\) (shape at least one):
\[
\mathbb E[F]/m_2
\ \ge\ \frac53-\frac{11}6+
\left(\frac32-\frac{14}6\right)\mathbb E[L]+\frac23\mathbb E[L^2]
\ \ge\ -\frac16+\frac12\mathbb E[L]\ \ge\ \frac13 .
\]
All expectations in each such inequality are under the same single-gap tilted component.

**L=0 and \(h_w\ge2\).** Then \(U=W\), and \(V>U\) forces \(h_u=h_w=2,h_v=3\). Thus \(U\) has shape at least two, \(B\) base shape one, \(E\) base shape at most two; after any one tilt the true shared \(\mathbb E[EB]\le3\cdot2+2=8\). Now \(m_4/m_2\ge20\) and the signed lower bound normalized by \(m_2\) is \(25/9-8/6>0\).

**L=0 and \(h_w=1\).** Here \(U=g_1\). Put \(b=h_v-1\le2,\ e=h_x-1\le3\). Both \(B,E\) start after \(g_1\), so their base intersection shape is \(q=\min(b,e)\le2\). The expansion gives, unweighted, \(\mathbb E F=(10+b-be-q)/3\ge4/3\). Under the \(g_1\)-tilt it gives \(\mathbb E F=50/3+4b/3-be-q\ge34/3\) (use \(be+q\le4b\)). Under a tilt on any other gap it gives \((10+\mu_B-\mu_B\mu_E-q')/3\ge-2/3\), since \(\mu_B\le3,\ \mu_E\le4,\ q'\le3\) are the actual tilted means and intersection shape. If \(D\ne0\), it genuinely includes \(g_1\) and at most three farther gaps. Thus the same actual late total obeys \(\mathbb E[DF]\ge34/3-3(2/3)=28/3>0\). This credit belongs only to that true D sum, not an artificial extra d slot. The early d term has its own strict unweighted bound; it need not be loaned to any later shape.

This completely replaces the finite c-early compensation *within both u,v genuinely late*, including the h_w≥h_x trivial leaf order. It does not address u/v early or the remaining fully late ordered-leaf nonnested route; no source or grade implication.


**Independent scope check.** The true v length is truncated at its actual cutoff, and the packet with late d is integrated with its own actual interval, not normalized independently of the early packet. The moment estimates advance a genuine part of the live small/TWO r8 obligation, but do not give a whole-key promotion. In particular, routes in which u or v is genuinely early and the fully late ordered-leaf nonnested route are separate.
