# A true v-child between v and w: one width-four three-leaf bound

## Scope and claim

In the native three-leaf entrance there are exactly two true minima \(a,b\), every other point is above \(a\), and the three named true children \(u,v,w\) satisfy \(D(u)=D(v)=D(w)=\{a\}\). Here \(D\) denotes the complete strict predecessor set in the original finite poset. Suppose there is a fixed named \(x\) with
\[
D(x)=\{a,v\}\cup S,\qquad S\subseteq\{b,u\},
\]
and the native fixed majority reference has induced order \(a,b,u,v,x,w\). All other relations and genuine continuations are retained. Assume maximum incomparability degree at most 9. In the original uniform extension law,
\[
P(v<u)+P(w<x)>2/3.
\]
Both comparisons are fixed directions opposite to the actual reference, of incomparable pairs. In the native unbalanced proof the two reference directions would be strict \(2/3\) majorities, impossible by the displayed bound. The proof does not change either comparison in any conditioned region. Width four is needed in the source entrance, not separately in the inequality below.

## Same-weight integral

Delete exactly the six marked coordinates from the order polytope and fix an arbitrary genuine exterior word. Integrate all exterior orders with their own ordered-simplex measure. Put \(\xi\) equal to the first exterior coordinate (or 1 if none); the full \(a\)-range is \([0,\xi]\), subject to \(a<x\). Let \(B,U,V,W,X\) denote the first true exterior successor cutoffs of \(b,u,v,w,x\), with missing cutoffs set to 1. No exterior point can precede one of these five named elements in \(P\), by the assumed complete predecessor sets and true minimality of \(b\). For \(x<X\) fixed, put
\[
B'=\begin{cases}\min(B,x)&b\in S,\\B&b\notin S,\end{cases}\quad
U'=\begin{cases}\min(U,x)&u\in S,\\U&u\notin S,\end{cases}
\quad V'=\min(V,x).
\]
The last equality follows from \(v\in D(x)\) in all four parent types. Conditional on \(a,x\) and the exterior coordinates, the four remaining named coordinates are independent on \([0,B'],[a,U'],[a,V'],[a,W]\). Abbreviate \(M=U'-a,\ P=V'-a,\ L=x-a,\ N=W-a\); the common true density is \(B'MPN\,da\,dx\) times the exterior volume element. If \(x\ge W\), the second comparison is certain. From now on \(x<W\) and \(P\le L<N\).

Divide the region by \(U'\ge V'\) versus \(U'<V'\). The split depends on exterior coordinates and \(x\), not on \(a\), and is a partition of one unchanged integral. The \(w\)-cutoff has exterior rank at most 6, because the four true named \(b,u,v,x\) are incomparable with \(w\), so at most five exterior coordinates can be before the first actual successor of \(w\). This holds also for the right endpoint when there is no successor.

### A. \(U'\ge V'\)

The first inverse has conditional probability at least \(1/2\). For the second inverse the numerator and denominator under the true law reduce to \(\int B'MP L\,da\,dx\) and \(\int B'MP N\,da\,dx\).

If \(x\ge\xi\), fix the actual rank of \(x\) in the exterior word. Respect \(x<X,x<W\) and the displayed partition by comparing their ranks: on each open rank cell, \(U',V'\) are fixed choices of actual cutoffs or \(x\), and their order is constant. Write \(\eta=\xi-a\), and expand each \(M,P\) as its nonnegative suffix gap sum plus \(\eta\). Expand \(B'\) into its positive gap sum. Integrate \(\eta\) first: a factor \(\eta^p\) gives \(\xi^{p+1}/(p+1)\), and \(\eta/\xi\) has Beta\((p+1,1)\) law. Expand the other positive powers of prefix/gap sums as monomials. The elementary simplex-moment identity makes each term a common scaled independent-Gamma law: the gaps have unit shapes plus the monomial powers, and all quotients of moments of like degree use the same radial constant. Let \(i,j,\ell\) be the resulting shapes of \(\xi,x-\xi,W-\xi\). Then \(i\ge2,\ j\ge1,\ \ell\le9\): the unweighted latter block has at most six gaps (rank of \(W\) at most 7 after retaining \(x\)), and at most three factors from \(B'MP\) can add to it. With \(c=(p+1)/(p+2)\ge1/2\),
\[
\frac{\int B'MP L}{\int B'MP N}
=\frac{j+ci}{\ell+ci}\ge\frac15
\]
on each monomial component, then on their union by true denominator weights.

If \(x<\xi\), this is always in A because \(V'=x\) and \(U'\ge x\). Set \(x=\sigma\xi,\ a=\tau x\), with \(da\,dx=\sigma\xi^2d\sigma\,d\tau\). In this cell \(B'=x\) or \(B\); \(P=x-a\); \(M=x-a\) or \((U-\xi)+\xi(1-\sigma\tau)\). Expand this last sum if used. The positive factor \(B'MP\,da\,dx\) therefore has an exterior factor with \(\xi\)-power at least 3. Its \((\sigma,\tau)\)-law is one of the independent Beta product laws with \(\sigma\sim\mathrm{Beta}(k,1)\), \(k\ge3\), and \(\tau\sim\mathrm{Beta}(1,m)\), \(m\ge2\); or the product with \(k=3,4\), \(m=2\) further tilted by \(1-\sigma\tau\). In every case \(E[\sigma(1-\tau)]\ge1/2\). For the tilted case this follows from the untilted value and
\[
\operatorname{Cov}(\sigma(1-\tau),\sigma\tau)
=\tfrac16E\sigma^2-\tfrac29(E\sigma)^2\le0
\]
since \(3E\sigma^2\le4(E\sigma)^2\) for Beta\((k,1)\), \(k\ge1\). The outer tilted Gamma shapes satisfy \(i\ge4,\ \ell\le7\): in the original exterior \(W-\xi\) spans at most five gaps, and only the optional factors \(B\) and \(U-\xi\) can add to its shape. A zero-length block has shape 0. Thus \(E L/E N\ge (i/2)/(\ell+i)\ge2/11\), since \(L=\sigma(1-\tau)\xi\) and \(N=W-\xi+(1-\sigma\tau)\xi\). Every part of A has combined comparison sum at least \(1/2+2/11>2/3\).

### B. \(U'<V'\)

This implies the actual \(U'=U<x\). In particular \(x>\xi\), and \(U<W\). Put the comparison numerator and denominator on the same auxiliary positive measure \(d\mu=B'MN^2\,da\,dx\,d{\rm ext}\), normalized inside the considered piece. With \(Y=P/N\), the exact combined score divided by the true mass is
\[
\frac{E_\mu[M/(2N)+PL/N^2]}{E_\mu[Y]}
\ \ge\
\frac{\tfrac12 E_\mu[M/N]+E_\mu[Y^2]}{E_\mu[Y]}.
\]
Indeed the two genuine conditional inverse probabilities are \(M/(2P)\) and \(L/N\); the only inequality here is \(L\ge P\). Thus \(E_\mu[M/N]\ge2/9\) gives \(2/3\) by Jensen and AM–GM. Jensen is strict on every positive-measure rank cell in B: \(Y=(V'-a)/(W-a)\) with \(V'<W\) varies on the actual positive \(a\)-interval \((0,\xi)\) for a.e. exterior and \(x\). Consequently the combined score is strictly above \(2/3\), even if the \(2/9\) moment is an equality.

It remains to check the moment \(\int B'M^2N/\int B'MN^2\). Use the true late rank cells as above. Write \(M=(U-\xi)+\eta\), expand only the common density \(B'M\,da\), and compare \(MN\) against \(N^2\) under each resulting positive monomial law. Let \(i,h,\ell\) be the shapes of the nested initial sums \(\xi,U-\xi,W-\xi\) (the last contains the middle), put \(c=(p+1)/(p+2),d=(p+1)/(p+3)\) when the common factor uses \(\eta^p\). Independence of disjoint gap sums, and the second moment of the common sub-sum, give the raw moment difference
\[
9E(MN)-2E(N^2)
=(\ell+1)(9h-2\ell)+(9h+5\ell)ci+7d\,i(i+1).
\]
If the common \(M\)-factor uses a gap of \(U-\xi\), then \(p=0,\ h\ge2,\ \ell\le8\); hence all terms are nonnegative, with the first positive. If it uses \(\eta\), then \(p=1,\ i\ge3,\ \ell\le7\). Dropping the nonnegative \(h\) terms gives \(2(7-\ell)(\ell+3)\ge0\). These ceilings follow from the same at-most-six-gap block after inserting \(x\), adding one power for \(B'\) and, only in the first case, one for the chosen \(M\)-gap. Zero gaps are interpreted as zero coordinates. The raw moment comparison uses the same degree-two radial factor, so it holds on the simplex. This proves the claimed bound in B. Empty cells need no normalization. Combining A, B, and \(x\ge W\) by true masses over all actual exterior words proves the theorem.

## Exact source scope (independent replay requested before admission)

Pinned input: continuation_085/verification/degree_nine/singleton_three_leaf/three_leaf_certificates.json, SHA-256 f3d601b864df01b408fce5778a633a9c5056931d276b20e3fd2e015dea6f34a5. Normalize with tuple (phase=0, true roles a,b,u,v,w positions in literal reference, full transitive predecessor masks recoded in that reference, mode). Keep exposed width≤4, then subtract old true mode1 (13), old true four-mark predecessor-containment gate (7), and already accepted mode0 u-child between u and v (3). Remaining 130/139, compact sorted JSON rows with LF digest fd3119de01017e95edc155d2e79a1b4260b7a5e5a530a720f4b1f040eb566899. In the residual select any literal x between v,w whose entire normalized predecessor mask is the a/v bit union optionally with b/u, no other bits; Q is a genuine lower ideal so this is the actual complete D(x). Counts mask 9:4; 11:6; 13:8; 15:8, totaling 26 keys and 26 aliases (masks numeric in a,b,u,v,w role order). Digest 3c662e4029636638ca3b957f6bb8d35672183cad47460768fa113ac1ac8c0f48. Old four-mark gate: there exist four increasing actual reference indices mutually incomparable whose last three complete predecessor masks are each contained in the first's complete mask. No signed source row values were used. This covers 26 of 33 remaining references with an x between v and w, not post-w or the remaining pre-v reference. Independent source replay confirmed these 26 complete mode-0 keys and all aliases, distinct from the 23 accepted earlier. Independent mathematical review confirmed the common retained law and true Gamma bounds, including the strict Jensen step. This gives paper coverage independent of the original rank-scoring program.
