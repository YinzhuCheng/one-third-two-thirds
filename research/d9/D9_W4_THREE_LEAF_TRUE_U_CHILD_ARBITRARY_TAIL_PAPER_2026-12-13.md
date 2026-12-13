# Three-leaf full continuation with a real u-child before v: six-mark paper guard

Let P be D9. Keep the genuine three-leaf entrance and its fixed original \(a,b,u,v,w\) roles (two true minima \(a,b\); every other point is above \(a\); the three actual leaves \(u,v,w\) have full predecessor set \(\{a\}\)). Suppose the genuine marked ideal also has a real label \(x\) with **complete** predecessor set \(\{a,u\}\) or \(\{a,b,u\}\), and the fixed original reference has induced order \(a,b,u,x,v,w\). Then on the full original law
\[
\Pr(v<x)+\Pr(w<v)>2/3 .
\]
Thus the same two original forward comparisons \(x<v\) and \(v<w\) cannot both be strictly \(2/3\). There is no terminal or exhaustion assumption, no further condition on the actual continuation, and the comparison names never depend on any retained word. In particular a true seven-point marked ideal containing these same named actual relations is allowed; its additional label remains in the real exterior integration.

## Same true volume and a two-moment sufficient bound

Delete these six marks and fix one genuine full order of the remaining points, keeping the real coordinate simplex. Use the actual first-successor cutoffs \(B,U,V,W,X\) of \(b,u,v,w,x\), with the true endpoint if absent. The cutoff of \(a\) is the first actual exterior coordinate \(\xi\), or the endpoint 1 when none. All cutoffs are at least \(\xi\), \(U\le X\), and \(B\le X\) when \(b<x\) is required. Both \(v,w\) are truly incomparable to \(b,u,x\) and to each other, so their original cutoff ranks are at most 6 under D9 (four marked incomparable places already used). This includes the honest endpoint rank when no successor exists.

Fix \(x\) and \(a\) in their actual region. Then \(b,u,v,w\) independently range over \([0,B'],[a,U'],[a,V],[a,W]\), with \(U'=\min(U,x)\), and \(B'=\min(B,x)\) when b is a parent of x and \(B'=B\) otherwise. The unnormalized common factor after integrating b,u is \(W_0=B'(U'-a)\,da\,dx\) times the true exterior measure. The full weight after v,w is \(W_0(V-a)(W-a)\). There is no missing observer factor.

If \(V\le x\), the first inverse \(v<x\) is certain. If \(W\le x<V\), the inverse sum is \(1+(x-a-(W-a)/2)/(V-a)\ge1\). All claims below therefore take \(x<\min(V,W)\). Write \(L=x-a,\ M=V-a,\ N=W-a\).

* If \(V\le W\), the true sum numerator is \(\int W_0(LN+M^2/2)\) and the true denominator is \(\int W_0 MN\). Under the auxiliary positive measure \(W_0N^2\), set \(Y=M/N,\ T=L/N\). The ratio is at least \(\mathbb E T/\mathbb E Y+\mathbb E Y/2\ge\sqrt{2\mathbb E T}\), by Jensen and AM–GM. Thus \(\int W_0 LN/\int W_0N^2\ge2/9\) suffices, strictly: if \(V=W\) then \(Y=1\) and the bound is already \(1/2+2/9\); if \(V<W\), \(Y\) is nonconstant because \(a\) varies genuinely over an open interval (even at fixed other coordinates), so Jensen is strict.
* If \(W<V\), pointwise \(P(w<v)\ge1/2\). We need just \(\int W_0 LN/\int W_0MN>1/6\).

These are ratios of joint signed moments on the real mass, not independently optimized laws for the two comparisons.

## \(x>\xi\): two positive true monomials and their shape bounds

Put the real coordinate x in its actual gap before its first successor. Its rank in this expanded exterior is at least two. When \(x<\min(V,W)\), both respective cutoff ranks rise by one, hence are at most seven. Now \(0\le a\le\xi\) and \(U'-a=(U'-\xi)+(\xi-a)\). Expand into the two terms indexed by \(p=0,1\), and expand the real prefix \(B'\) and any factor \(U'-\xi\) as nonnegative sums of actual gap increments. Integrating the prefactor in a leaves a degree-three positive exterior monomial, with exponent \(p+1\) at the actual first gap from \(\int_0^\xi(\xi-a)^p da\). In each term conditionally \(T_0=\xi-a=\sigma \xi\), independently with \(\sigma\sim{\rm Beta}(p+1,1)\). Write \(c=(p+1)/(p+2)\ge1/2,\ d=(p+1)/(p+3)\ge1/3\). Homogeneous expectations can be taken in the independent Gamma spacings; numerator and denominator get **the same** positive radial factor.

Let \(i\) be the tilted Gamma shape of \(\xi\), \(j\) of \(x-\xi\), and \(l\) of \(W-\xi\). Hence \(i\ge2,\ j\ge1,\ l\ge j\). Let \(m\) be the shape of \(V-\xi\) when \(W<V\). In the two cases \(i+l\le10\) or \(i+m\le10\) because at most three real powers tilt a cutoff of actual rank at most seven. Under this same prefactor the exact raw numerator \(E[LN]\) is
\[
j(l+1)+(j+l)c i+d i(i+1).
\]
The exact denominator \(E[N^2]\) is \(l(l+1)+2lci+di(i+1)\). Nine times the numerator minus twice this denominator equals
\[
(l+1)(9j-2l)+(5l+9j)ci+7di(i+1).
\]
If \(j\ge2\), the first term is already positive since \(l\le8\); if \(j=1\), the expression is at least \(-2l^2+12l+32\ge0\) on \(1\le l\le8\). This gives the first sufficient bound.

For \(W<V\), the exact denominator \(E[MN]\) is instead \(l(m+1)+(l+m)ci+di(i+1)\), from the independent nonnegative added block of shape \(m-l\). Six times numerator minus denominator is
\[
6j(l+1)-l(m+1)+(6j+5l-m)ci+5di(i+1)>0.
\]
If \(j\ge2\) every major term is positive (\(m\le8\)). If \(j=1\), the first term is at least \(6-3l\), the second at least \(5l-2\) (its coefficient is positive and \(ci\ge1\)), and the last at least 10. This proves the second bound. All positive monomial components can therefore sum without rescaling them to uniform weight.

## \(x\le\xi\): one genuine beta triangle, both predecessor types

Here \(0\le a\le x\le\xi\), \(U'=x\), and \(B'=x\) or \(B\) according to the true parent mask. Set \(x=\sigma\xi,\ a=\tau x\). Including the Jacobian, the true prefactor \(W_0\) is \(B\xi^3\sigma^2(1-\tau)\) when \(b\) is not a parent (expand actual B over its gaps), and \(\xi^4\sigma^3(1-\tau)\) when b is a parent. Hence under both true prefactors \(\tau\sim{\rm Beta}(1,2)\) and \(\sigma\sim{\rm Beta}(3,1)\) or \({\rm Beta}(4,1)\), independently of each other and the raw exterior Gamma blocks. Let \(Y_0=\sigma(1-\tau),\,T_1=1-\sigma\tau\), so \(L=\xi Y_0\), \(N=\xi T_1+(W-\xi)\). The four elementary moments
\((E Y_0,E T_1,E(Y_0T_1),E T_1^2)\) are
\[
(1/2,3/4,2/5,3/5)\quad\text{or}\quad(8/15,11/15,19/45,26/45)
\]
respectively. Here the prefactor is degree four in the true gaps, \(i\ge4\), and the actual W,V ranks are at most six, hence the largest remaining shape \(\ell\) is at most \(10-i\le6\). Use \(l\) for the W-\(\xi\) shape and \(m\) for the V-\(\xi\) shape when \(W<V\), as before.

The numerator is \(li E Y_0+i(i+1)E(Y_0T_1)\), and \(E[N^2]=l(l+1)+2li E T_1+i(i+1)E T_1^2\). In both beta triangles
\[
9 E Y_0-4E T_1\ge 3/2,\qquad
9E(Y_0T_1)-2E T_1^2\ge 12/5.
\]
Thus nine times numerator minus twice denominator is at least \(6l+48-2l(l+1)\ge0\) for \(0\le l\le6\) (concave with nonnegative endpoints). For \(W<V\), the true denominator is \(l(m+1)+(l+m)iE T_1+i(i+1)E T_1^2\). Six times numerator minus this denominator is at least
\[
l\bigl(\tfrac94i-(m+1)\bigr)+i\bigl(\tfrac95(i+1)-\tfrac34m\bigr)>0,
\]
using \(i\ge4,m\le6\). Thus this genuine first-gap piece also pays its true denominator.

All evaluated signs hold on actual retained simplexes, inside the same fixed six-mark law. Each radial normalization is common within the comparison in question. There was no rank sign search in the argument: only the stated moment identities and scalar total-shape bounds. No whole source key is asserted automatically; the original complete-predecessor gate and source anti-join must be checked separately.

## Original source replay

Among the 153 frozen normalized three-leaf keys, the complete actual x-parent selector and original six-name reference hit six whole mode-0 keys. Three were already proved by the four-mark stopping theorem. The remaining **3 keys / 3 aliases** have zero-based native references `(2,0),(3,0),(9,0)`; the third has another genuine name that the theorem leaves unrestricted. Sorted precise-key digest `d1c032d6af1bd44b67a3d8be403257c6b1b55c2cc274c990f5cdf08ab3b904d3`. Independent mathematical review separately checked the two shared real densities and strict positivity, and confirmed that no terminal assumption is used. No original score sign is read.
