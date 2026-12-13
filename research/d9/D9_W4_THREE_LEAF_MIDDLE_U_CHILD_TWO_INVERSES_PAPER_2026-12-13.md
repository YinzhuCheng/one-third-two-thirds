# Three leaf, true u-child between v and w: two inverse comparisons

## Claim

Original finite D9 poset with true minima \(a,b\), all other points above \(a\), and actual \(D(u)=D(v)=D(w)=\{a\}\). Let \(D(x)=\{a,u\}\) be the complete strict predecessor set. On the fixed native subsequence \(a,b,u,v,x,w\),
\[
P(w<x)+P(u<b)>2/3.
\]
The fixed original reference comparisons \(x<w,b<u\) are both incomparable, and the original strong-majority hypothesis makes them both strict \(2/3\) majorities. No other marked role or exterior continuation is restricted. In particular the price differs from the previous failed three-edge price; the true full threshold is asserted only for this father type.

## Joint reduction on the actual measure

Delete only the six displayed labels and fix a genuine exterior word with ordered coordinates. Write \(\xi\) for its first coordinate (or the endpoint 1 when empty), \(B,U,V,W,X\) for the first true exterior successor cutoffs of the corresponding labels (or 1). Thus \(0<a<\xi\), \(0<b<B\), and the full true domains include \(a<u<\min(U,x)\), \(a<x<X\), \(a<v<V\), \(a<w<W\). There are no exterior predecessors of these six, by the stated complete predecessor sets and minima. We always integrate the actual retained exterior region, not give different words equal conditional weight. Because \(w\parallel b,u,v,x\), \(W\) has rank at most 6 in the retained word including the endpoint when there is no successor.

Use signed excess \(3([w<x]+[u<b])-2\). The part \(x\ge W\) is pointwise positive, so the remaining cutoff for \(x\) is the actual \(\widehat X=\min(X,W)\). Work at fixed exterior coordinates and integrate \(a\), true \(u,x\), and \(v,w\); \(b\)'s true interval is split at \(\xi\). Within \([\xi,B]\), \(3[u<b]\ge3[u<\xi]\) pointwise. Thus the remaining signed excess is at least its actual integral with \(b\in[0,\xi]\), plus \(B-\xi\) times the excess with \(b\) fixed at \(\xi\), both on exactly the same \(a,u,x,v,w\) domain. This is a decomposition of one true b-interval; it does not replace the original comparison or the exterior law.

Set
\[
\eta=\xi-a,\quad J=\min(U,\widehat X)-a,\quad K=\widehat X-a,\quad N=W-a,\quad P=V-a .
\]
Thus \(\eta\le J\le K\le N\). The relative \(u,x\) coordinates satisfy \(0\le u-a\le J\) and \(u-a\le x-a\le K\). Let \(D=K-J,\ E=N-K,\ S=J-\eta\). The joint integral of \(3[w<x]-2\) over that triangle and a uniform \(w\in[a,W]\) is exactly
\[
\tfrac32 JK^2-\tfrac12 J^3-2NJK+NJ^2=-\tfrac12 JD^2-EJ(J+2D).
\]
If \(b\in[0,\xi]\), the additional integral \(3[u<b]\) in this triangle (before multiplying by \(N\)) is
\(3\int_0^\eta (K-t)(\eta-t)\,dt=\tfrac12\eta^2(3K-\eta)\).
If \(b=\xi\), it is \(3\int_0^\eta(K-t)\,dt=\tfrac32\eta(2K-\eta)\).
Consequently, defining \(\mathcal D=JD^2+2EJ(J+2D)\), the two **doubled** genuine signed kernels, still integrated in \(a\) and on the same exterior, are
\[
\begin{array}{ll}
b\in[0,\xi]:&P[N\eta^2(3K-\eta)-\xi\mathcal D],\\
b=\xi:&P[3N\eta(2K-\eta)-\mathcal D].
\end{array}
\]
The second will be used only with its own actual \(B-\xi\) mass. The first will pay one internal exceptional coefficient using another term of the very same \(P\), not a reserve from the second.

## Uniform Gamma identities: fixed coefficients, no rank table

Set \(\eta=T\xi\) and \(da=\xi\,dT\). The real outer gaps for \(S,D,E\) are disjoint successive blocks of \(W-\xi\), containing together at most five actual gaps. At any given true exterior word, expand \(P=(V-\xi)+\eta\) and, in the second kernel, also \(B-\xi\), into their actual positive gap sums. The common positive factors are \(\xi P\,da\) for the first kernel, and \((B-\xi)P\,da\) for its companion. In each positive monomial, use the standard ordered-simplex factorial identity, equivalently independent Gammas on real gaps with shapes one plus selected powers. Denote the resulting shapes of \(\xi,S,D,E\) by \(i,r,s,t\) (zero intervals have shape zero). Then:

| kernel | true \(P\)-factor chosen | \(T\) law | \(i\) | \(r+s+t\) at most |
|---|---|---|---|---|
| first | an actual gap in \(V-\xi\) | Beta(1,1) | 3 | 6 |
| first | \(\eta\) | Beta(2,1) | 4 | 5 |
| companion | an actual gap in \(V-\xi\) | Beta(1,1) | 2 | 7 |
| companion | \(\eta\) | Beta(2,1) | 3 | 6 |

The two raw comparison moments are \(F=E[N\xi T^2(3K-\eta)-\mathcal D]\) and \(G=E[3N\xi T(2K-\eta)-\mathcal D]\). The four rows below only evaluate degree-three polynomial **coefficients**. Explicit recipe to check every displayed expression: in the expanded signed polynomial replace \(\xi^j S^k D^\ell E^m T^q\) by \((i)_j(r)_k(s)_\ell(t)_m(\alpha/(\alpha+q))\), \(\alpha=1,2\) in the indicated Beta cases. Here \((z)_j\) is the rising factorial. The common radial factor converting to the simplex depends on the homogeneous degree only; for each kernel it is the same across all choices of its true \(P\)-term.

**First kernel, \(P\) from a gap:** \(F\) is affine in \(t\) with slope \(-2r^2-4rs-5r-3s-2<0\). At its maximal \(t=6-r-s\),
\[
2F=4(r-1)(r-3)(r+2)+(12r^2-22r+1)s+(6r+9)s^2 .
\]
This is nonnegative for integer \(r,s\ge0\) except possibly \(r=2,s=0\). Indeed \(r=1\) gives \(s(15s-9)\ge0\), \(r=2,s\ge1\) gives at least \(-16+5+21>0\), and \(r=0\) or \(r\ge3\) has all terms nonnegative. At \(r=2,s=0\) the slope is \(-20\), so only \(t=4\) can be negative; there \(F=-8\).

**First kernel, \(P=\eta\):** the slope is \(-2(3r^2+6rs+10r+7s+6)/3\). At maximum \(t=5-r-s\),
\[
3F=6r^3+18r^2s+8r^2+9rs^2+7rs+50r+24s^2+72s+180\ge180 .
\]
Thus \(F\ge60\) under this positive monomial.

These prove positive first-kernel compensation **on every true exterior word**: a gap term with the negative triple \((2,0,4)\) must add either to \(E\) from unweighted shapes \((2,0,3)\), or to \(S\) from unweighted shapes \((1,0,4)\). At one fixed actual exterior word only one of these possibilities can occur, giving respectively at most three or one eligible true gap terms in \(V-\xi\), each with common monomial mass \(E(\xi^2)\cdot E[\text{selected gap}]=2\) under the untilted Gamma law. All other gap terms are nonnegative. The always-present \(\eta\)-term has common mass \(E(\xi^3)/2=3\) and \(F\ge60\). They have one common homogeneous radial factor. So the one real positive term pays the at-most \(3\cdot2\cdot8=48\) debt out of at least \(3\cdot60=180\), counted once.

**Companion kernel, \(P\) from a gap:** \(G\) is affine in \(t\). Its endpoint substitutions are
\[
\begin{split}
G(0)&=6r^2+rs(11-s)+24r+5s^2+23s+18,\\
G(7-r-s)&=2r[(r-2)^2+7]+(6r^2-19r+35)s+(3r+3)s^2+32 .
\end{split}
\]
Both endpoints are strictly positive, since \(s\le7\) and the quadratic coefficient of \(s\) has negative discriminant.

**Companion kernel, \(P=\eta\):** the endpoint substitutions are
\[
\begin{split}
G(0)&=12r^2+rs(23-s)+66r+10s^2+64s+72,\\
G(6-r-s)&=2r^2(r-1)+(6r^2-7r+82)s+(3r+6)s^2+72r+108 .
\end{split}
\]
All displayed endpoint terms are nonnegative for integer \(r,s\ge0\), \(s\le6\), and the constants are strict. Both companion endpoint checks come from a single affine inequality on the actual \(t\) interval; no step enumerates rank profiles or scores. The factor \(B-\xi\) is zero if that supplement is empty, otherwise all its actual expanded monomials have positive conditional summed excess.

Both real b-interval pieces are therefore controlled, and so is the original full distribution after summing all actual exterior words. The argument uses the same positive true mass to compare the two inverses, and no artificial cutoff on the remaining original terms.

## Coverage and independent checks

Independent mathematical review passed the two fixed inverse comparisons on the original distribution, including both pieces of the true (b)-interval and the disjoint origins of the sole negative coefficient. Independent original-source replay yielded exactly two mode-0 keys and two original aliases, disjoint from the preceding 53 three-leaf keys and aliases. Zero-based source refs: (2,1), original order `012354`; (9,2), original order `0123645`. In the latter, the extra label 5 remains in the exterior. Sorted normalized digest: `e3a07227b173d47f3a09b8ccdbce0484abf27e8061bab6358129808def87d031`. The predecessor set {a,b} is not covered.
