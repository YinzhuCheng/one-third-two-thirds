# Middle x released by both b and u (three-leaf mode 0)

## Claim and original entrance

Let \(a,b\) be the only true minima, all other points truly above \(a\), and \(D(u)=D(v)=D(w)=\{a\}\), where \(D\) means the complete strict predecessor set in the original poset. Let \(D(x)=\{a,b,u\}\) exactly. Assume \(D9\), and that the literal original reference has fixed induced order \(a,b,u,v,x,w\). Without any further assumption on actual other points,
\[
P(x<v)+2P(w<x)+P(v<u)>\frac43.
\]
All three inverse comparisons are genuine and fixed on the full original distribution; the native strong-majority assumption would make the left side \(<4/3\). The price is different from the failed four-edge \((1,1,2,1)\) guard. It is chosen once for this true parent type, never by an exterior word or cutoff.

## Exact real density

Delete only \(a,b,u,v,w,x\) and retain every feasible ordered exterior simplex. Its first coordinate is \(\xi\) (1 if empty); the real cutoffs \(B,U,V,W,X\) are first exterior successors of the indicated originals, or 1 if absent. The true region is \(0<a<\min(x,\xi)\), \(x<X\); no fixed role has an exterior true predecessor. Put \(B'=\min(B,x)\), \(M=\min(U,x)-a\), \(P=V-a\), \(L=x-a\), \(N=W-a\). Conditional on \(a,x\) the other four independent uniform intervals are exactly \([0,B'],[a,a+M],[a,a+P],[a,a+N]\); the unchanged joint true density is \(B'MPN\,da\,dx\,d{\rm ext}\). If \(x\ge W\), the twice-priced inverse is certain and pays. Otherwise \(L<N\), \(M\le L\). The true \(W\) has rank at most 6 among exterior endpoints (including sentinel 1 if no successor), since \(b,u,v,x\) are four actual incomparables with \(w\). Hence after placing a true late \(x\) inside an exterior word, \(W-\xi\) spans at most six unweighted gaps.

Call the threshold excess the integral of \(3([x<v]+2[w<x]+[v<u])-4\) against this density. We partition by actual coordinate order, not by the signs of different weighted comparisons.

## Early x

If \(x<\xi\), then \(B'=x,\ M=L\le P\) and \(x<W\). The exact excess after integrating b,u,v,w is \(B'M(6LP-\tfrac32 LN-PN)\). Substitute \(x=\sigma\xi,\ a=\tau x\). The common \(B'M\,da\,dx=\xi^4\sigma^3(1-\tau)\,d\sigma\,d\tau\). Thus \(\sigma,\tau\) have independent Beta\((4,1)\) and Beta\((1,2)\) laws, independent of the exterior. Write \(Y=\sigma(1-\tau)\) and \(T=1-\sigma\tau\); the four moments \(EY,ET,EYT,ET^2\) are \(8/15,11/15,19/45,26/45\). We use \(L=\xi Y,\ P=(V-\xi)+\xi T,\ N=(W-\xi)+\xi T\).

The positive power \(\xi^4\) gives Gamma shape 5 to the first gap, while \(p,n\) denote the unweighted shapes of \(V-\xi,W-\xi\), with \(n\le5\). The \(P,N\) exterior gap product has expectation \(pn+\min(p,n)\le p(n+1)\). Expanding the signed moment under these same independent Gamma gaps gives the lower bound
\[
p(37/3-n-1)-(23/3)n+119/3\ge4/3.
\]
All terms have the same positive degree-two radial factor when transferred back to the ordered simplex. This is a whole early layer bound, not a fixed-\(\xi\) pointwise assertion.

## A late x before V and W

Retain \(x\) at its genuine rank among the exterior coordinates (with its true cutoff \(X\)); all switches of cutoffs are thereby fixed. In the region \(\xi\le x<\min(V,W)\), the inverse probabilities are \(1-L/P,\ L/N,\ M/(2P)\); the excess is
\[
B'M[6LP-3LN+(3/2)MN-PN].
\]
Write \(\eta=\xi-a\). Expand the common \(B'M\,da\) with \(M=(\min(U,x)-\xi)+\eta\). Take one of its positive gap monomials, integrating \(\eta^\kappa\,d\eta\) over \([0,\xi]\). Under that monomial, \(\eta=\xi T\) with \(T\sim\mathrm{Beta}(\kappa+1,1)\) independent; put \(c=ET=(\kappa+1)/(\kappa+2)\), \(d=ET^2=(\kappa+1)/(\kappa+3)\). Denote the shapes of \(\xi,x-\xi,\min(U,x)-\xi,V-\xi,W-\xi\) by \(i,j,m,p,n\), respectively. They are sums of shapes of genuine independent exterior gaps; common parts of two prefix sums contribute the covariance given by their smaller shape. In particular \(p\ge j+1\), \(m\le j\le n\). If the common \(M\) takes a true gap, \(\kappa=0\), \(m\ge2\). If it takes \(\eta\), \(\kappa=1\). The same expansions can be obtained by the elementary factorial moment identity on an ordered simplex; each expectation below is homogeneous of degree two and the radial constant is common.

Since \(E PN\le p(n+1)+(p+n)ci+d\,i(i+1)\), the signed raw moment is at least
\[
p(6j-n-1+5ci)+j(3-3n+3ci)
+\tfrac32m(n+1+ci)-\tfrac52nci+\tfrac72d\,i(i+1).
\]
The first coefficient is positive even for \(j=1,n=8,ci=1\). Replace \(p\) by \(j+1\); the resulting bound is
\[
F=6j^2+j(8-4n+8ci)-n-1+5ci
+\tfrac32m(n+1+ci)-\tfrac52nci+\tfrac72d\,i(i+1).
\]

All the needed ranks lie in four envelopes. Every degree used from \(B'\) or from \(M-\eta\) is at or before \(x\), so a degree added to \(n\) necessarily also raises \(j\); not an independent extremum. For \(\kappa=0\), \(j\ge2,m\ge2,i\ge2\); if \(n=8\) then \(j\ge3\). For \(\kappa=1\), \(i\ge3,n\le7\); if \(j=1\), no \(B'\)-degree can occur after \(\xi\), hence \(i\ge4,n\le6\). In the following small table rows are minima of algebraic envelopes, not prescribed configurations. After putting \(m\) at its stated minimum, \(F\) decreases with \(n\) and increases with \(j,i\). For example the \(j\)-difference is \(6(2j+1)+8-4n+8ci>0\); the \(i\)-difference is at least \(c(8j+5-\tfrac52n+\tfrac32m)+\tfrac72d(2i+2)>0\) in the indicated ranges.
\[
\begin{array}{c|c|c|c|c|c}
\kappa&m_{\min}&i_{\min}&j_{\min}&n_{\max}&F_{\min}\\\hline
0&2&2&2&7&27/2\\
0&2&2&3&8&19\\
1&0&3&2&7&4\\
1&0&4&1&6&38/3
\end{array}
\]
Thus this entire (actual) coordinate-order region has strictly positive excess, including \(U<x\); that saturation is paid by the extra real gap from \(x\) to \(V\).

## A late x after V, with u's actual effective upper endpoint at least V

Here \(P\le M\le L<N\). The exact excess is \(B'P[6ML-MN-\tfrac32 PN]\), bounded below by \(B'PM(6L-\tfrac52 N)\). Under any positive monomial of the common \(B'PM\,da\), all three linear factors are supported at or before \(x\). Let \(s\) of their selected degrees fall strictly after \(\xi\). Then \(i=5-s,\ j\ge1+s,\ n\le6+s\). As before, write \(E\eta=ci\), \(c\ge1/2\). If \(s\ge1\), \(E L/E N=(j+ci)/(n+ci)\ge4/9\). For \(s=0\), the same estimate gives \(\ge9/17\) if \(x-\xi\) has at least two true gaps. Otherwise there is no real exterior coordinate strictly between \(\xi,x\), so \(P\) and \(M\) both necessarily contribute \(\eta\) (the endpoint of \(M\) could be \(x\) itself). In that latter case if \(M\)'s endpoint is \(x\), its unchosen \(x-\xi\) gap contributes nothing to the common monomial since \(s=0\); the only selected term is still \(\eta\). Thus \(c=3/4\), \(i=5\), and \(E L/E N\ge19/39\). All of these bounds are strictly above \(5/12\), proving positive excess in this region with no independent estimate on a fourth edge.

## Remaining true late order U < V < x < W

Here \(M<P<L<N\) and the exact excess is \(B'M[6LP+(3/2)MN-4PN]\). Use the same monomial law in \(B'M\,da\) as in the second region. Now the true ranks guarantee \(j\ge p+1\ge m+2\), \(n>j\). The covariance of the two nested prefix sums uses the smaller true shape. In particular \(E[(x-\xi)(V-\xi)]=p(j+1)\), not \(j(p+1)\). Thus the exact raw signed moment is
\[
pC+6jci+\tfrac32m(n+1+ci)-\tfrac52nci+\tfrac72d\,i(i+1),
\qquad C=6j-4n+2+2ci.
\]
It is bounded below by replacing \(pC\) with \((j-1)\min(C,0)\), using \(p\le j-1\) only if actually needed. If \(\kappa=0\), then \(m\ge2,j\ge4,i\ge2,n\le8\); if \(\kappa=1,j\ge3\), use \(i\ge3,n\le7,m\ge0\). If \(\kappa=1,j=2\), the two unweighted true gaps \(U\) to \(V\) and \(V\) to \(x\) already exhaust that shape, so \(B'\) has no selected degree after \(\xi\) and \(i\ge4,n\le6,m\ge0\). When \(C<0\), cap \(p\) by \(j-1\), then set \(m\) at its lower bound. Enlarging \(n\) preserves \(C<0\) and decreases this lower expression. The derivatives in \(j,i\) on that piece are respectively \(12j-4n-4+8ci\) and \(c(8j-2-\tfrac52n+\tfrac32m)+\tfrac72d(2i+1)\), both positive on the stated ranges; reducing \(j,i\) therefore preserves the negative-piece argument. The three true envelopes give strictly positive lower bounds \(29,14,67/3\). When \(C\ge0\), simply discard \(pC\). For \(\kappa=0\) the terms \((6j-\tfrac52n)ci\), \(\tfrac32m(n+1+ci)\), and \(\tfrac72d\,i(i+1)\) give at least \(4+21+7\). For \(\kappa=1,\ j\ge3\) their sum is at least \(1+21\), dropping the middle positive term; for \(\kappa=1,\ j=2\) it is at least \(-2i+\tfrac74 i(i+1)\ge27\). Thus all branches are strict. No other order type remains. Equal cutoff constants may be handled by the non-strict branch: integration equalities of two distinct continuous coordinates have zero volume, and identical exterior cutoffs cause only zero-length gap blocks.

Together these are strict signed moment bounds on all real subregions, with one fixed comparison price independently of that partition. The proof uses no configuration or rank-box sign scan.

## Independently audited source attachment

From the seven residual middle-x normalized source keys (same pinned follow-up and normalization as the three-inverse obstruction note), select complete true predecessor mask 7 for x, with the same fixed original positions \(a,b,u,v,x,w\). Exact 4 keys/4 aliases, original zero-based (record,row) (3,1),(10,2),(20,2),(29,2), compact sorted JSON-LF SHA-256 bd44a398098c637025128f8c617ff32d07698ae34f4d3650776512d12588be6f. Other native marks remain in the true exterior (the optional seventh has complete mask 3,5,7 respectively); none reduces the whole domain. The remaining single mask3 key and two mask5 keys are not claimed here. Independent mathematical review checked the corrected covariance and all three envelopes; independent literal replay found the four keys fully disjoint from the earlier 49. This gives four complete mode-0 applications.

## Strong control for a different proposed price

In order \(a,b,u,v,w,x,e_1,\ldots,e_5\), let the actual relation masks be \((0,0,1,1,1,7,3,71,207,495,1007)\). Its width is 4 by the antichain \(b,u,v,w\) and a four-chain cover \((a,u,x,e_4,e_5),(b,e_1,e_2,e_3),(v),(w)\). Degrees are \(1,4,4,6,9,5,4,3,2,1,1\). The nine inverse counts \((b<a,u<b,v<b,w<b,v<u,w<u,x<v,w<v,w<x)\) are \((297,230,150,101,300,198,231,308,480)\) out of 927, so all the original five-mark directions and all but \(x<w\) are strict majorities (threshold 309). The fixed four-edge weights \((1,1,2,1)\) in order \((x<v,w<x,v<u,u<b)\) give true signed excess \(3(1541)-5(927)=-12\). This is only a pricing obstruction, not a balance counterexample. For hand checking the main counts, deleting w gives true base prefixes \(ab,aub,auvb,avb,avub,ba\) through both minima. Their base word counts are \(33,15,4,7,4,33\). Restore w after a in its actual legal slots; full masses \(330,150,40,70,40,297\) and four inverse counts by prefix respectively \((90,177,100,0),(60,75,0,150),(0,22,0,40),(0,40,70,0),(0,22,40,40),(81,144,90,0)\). These can be checked by ordering the remaining actual u,v,x and exterior chain \(e_1<\cdots<e_5\), with \(u<e_2,v<e_3,x<e_4\), and the already listed true predecessors of x and e1.
