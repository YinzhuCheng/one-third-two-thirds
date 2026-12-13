# A fixed comparison with the true b-only child before v

### Scope and true law

Let the actual three-leaf entrance have just the true minima a,b, with every other point above a. The true complete predecessor sets are D(u)=D(v)=D(w)={a}, D(x)={a,b}. Assume degree of incomparability at most 9. The fixed original reference has induced order a,b,u,x,v,w. The claim under the full uniform extension measure is
\[
 100\delta(v<x)+100\delta(w<v)+\delta(x<u)>0,
 \qquad \delta(F)=3\Pr(F)-1.
\]
All three events are fixed reverse directions of real incomparable pairs. This proves the claimed reference impossible under the original strictly unbalanced hypothesis. It does not treat the different reference with x before u.

Use the uniform order polytope and delete exactly the six marks. Fix any full exterior order, with all its actual coordinates and inequalities retained. Its first coordinate is \(\xi\), or the right endpoint if none. Write B,U,V,W,X for the first actual exterior successor cutoffs, or right endpoint if absent. Each of U,V,W has exterior rank at most six, with endpoint counted as the next ordinal: b and the three other marks among u,v,w,x are four true incomparables for u,v,w. All marked predecessors are internal. For actual \(0<x<X\), \(0<a<\min(x,\xi)\), the other coordinates are independent on their true intervals
\[
   b\in[0,B'],~u\in[a,U],~v\in[a,V],~w\in[a,W],
   \qquad B'=\min(B,x).
\]
This jointly preserves the true full density \(B'(U-a)MN\,da\,dx\,d\text{exterior}\), where \(L=x-a,M=V-a,N=W-a\). All auxiliary ratios below use this same density. Write \(D\) for 3 times the two original inverse numerators minus twice the mass, and \(E\) for 3 times the x<u inverse numerator minus the mass. We prove \(D+E/100>0\).

If x≥V, then v<x is certain; if W≤x<V, the first two conditional probabilities add to \(1+(L-N/2)/M\ge1\). In these cells D pays E even at its full negative floor. All later formulas have x<min(V,W). The true conditional score for the first two inverses, multiplied by MN, is
\[
 K=
 \begin{cases}
 3LN+\tfrac32M^2-2MN,&V\le W,\\
 3LN+MN-\tfrac32N^2,&W\le V.
 \end{cases}
\]
Only this joint kernel is integrated, with the actual prefactor \(B'(U-a)\).

### Late x: exact quadratic lower bound

For x≥ξ fix x's genuine exterior slot. Expand the two positive factors B' and U−a in actual gap sums, using \(U-a=U-\xi+\eta\), \(\eta=\xi-a\); each term has positive weight. If \(\eta^p\) is used (p=0 or 1), integrate a and let \(\eta/\xi\) have Beta(p+1,1) law. The selected genuine gap monomials and a integration give a common independent Gamma law; the sum of tilted shapes through either V or W is at most 10: actual exterior rank≤6, insertion of x adds at most one, and the prefactor contributes three powers including a integration. Let i,j,m,n be the shapes of ξ, x−ξ, V−ξ, W−ξ; then i≥2, j≥1, j≤m,n and m,n≤8. Write t=Eη≥1 and r=Eη²≥2. One shared joint monomial weight gives exactly
\[
 E(LN)=j(n+1)+(j+n)t+r,
 \quad E(MN)=mn+\min(m,n)+(m+n)t+r,
\]
and \(E(M^2)=m(m+1)+2mt+r\), with the analogous N². Homogeneity supplies the same positive radial factor on each term of the comparison. Moreover \(E(MN)\le110\) because both M,N are pointwise at most the larger true cutoff, an independent Gamma sum of shape at most 10 on this law.

If m≤n, substituting the moments into K and using j≥1,t≥1,r≥2 yields
\[
 EK\ge 4n+11+\tfrac32m^2+(\tfrac12-2n)m
 \ge 4n+11-(2n-\tfrac12)^2/6 \ge 71/24.
\]
The last expression is concave in n on [0,8], and the smaller endpoint is n=8. If n≤m, the exact constant term before t,r is \(3j(n+1)+n(m+1)-\tfrac32n(n+1)\), and the coefficients of t,r are \(3j+m+n,5/2\). Hence
\[
 EK\ge(n+1)(3-n/2)+8+2n\ge 11
\]
by concavity on [0,8]. In both cases \(E\ge-Z\) in this genuine positive law (Z denotes its true mass), so 1/100 of E cannot consume even the displayed smaller reserve. No late-shape sign table is used.

### Early x: one beta triangle and two real contributions

Here \(x=\sigma\xi,~a=\tau x\), with \(0<\sigma,\tau<1\), and B'=x. The base factor B' da dx is \(\sigma^2\xi^3 d\sigma d\tau\). Let \(Y=\sigma(1-\tau)\), \(A=1-\sigma\tau\), so \(L=\xi Y\), \(M=(V-\xi)+\xi A\), \(N=(W-\xi)+\xi A\). The real prefactor is \(U-a=(U-\xi)+\xi A\). Use Beta(3,1) for σ and independent uniform τ; ξ has raw Gamma shape 4. The nested exterior gap sums U−ξ,V−ξ,W−ξ have unselected shapes k,m,n, all integers in [0,5]. Their products use the overlap shape, never artificial independence. Elementary beta integration gives
\[
 EY=3/8,~EA=5/8,~E(YA)=11/40,~EA^2=9/20,~E(YA^2)=13/60,~EA^3=7/20.
\]
For example \(E\sigma^l=3/(3+l)\) and \(E\tau^l=1/(1+l)\) give these values by expansion. The genuine \(\xi A\) term has total relative factor \(4EA=5/2\), ξ shape 5, and the A-tilted beta moments \((EY,EA,E(YA),EA^2)=(11/25,18/25,26/75,14/25)\). Each true U−ξ gap contributes one unit of relative weight and adds one to each of the nested shapes whose sum contains that selected gap. All these raw degree-three comparisons share the same homogeneous radial factor.

For m≤n, the raw K expectation of a unit selected outer gap, as function of the **tilted** shapes m',n', and of the actual ξA term including 5/2, respectively, is
\[
 Q(m',n')=\tfrac32(m')^2+2m'-2m'n'-\tfrac12n'+12,
 \qquad
 P(m,n)=\tfrac{15}{4}m^2+\tfrac{31}{4}m-5mn-\tfrac32n+57 .
\]
Indeed a Gamma block of shape n' multiplies EY or EA with ξ shape 4; joint MN uses \(m'n'+m'\) plus its common ξ terms. Thus the exact D is P plus k copies of Q with \(m'=m+[j\le m]\), \(n'=n+[j\le n]\), \(1\le j\le k\). W≤V instead gives
\[
 Q=m'n'-\tfrac32(n')^2+\tfrac52m'-n'+12,
 \qquad
 P=\tfrac52\left[mn-\tfrac32 n^2+\tfrac{18}{5}m-\tfrac{11}{10}n+\tfrac{114}{5}\right].
\]
There Q≥\(-\frac12(n')^2+\frac32n'+12\ge3\) for n'≤6, and P≥\(\frac52[-n^2/2+5n/2+114/5]\ge57\) for n≤5. Hence only the V≤W expression can owe.

In the early law the total true mass Z after common scaling satisfies \(Z\le9\cdot10\cdot11=990\): all U−a,M,N are bounded by the largest actual cutoff, whose unselected shape is at most 4+5. For n≤4 every Q≥\(-7/6\), by replacing n' by 5 (coefficient \(-2m'-1/2\) is negative) and minimizing \(3(m')^2/2-8m'+19/2\). Also P≥\(51-(49/4)^2/15>40\), replacing n by 4 then completing the square. Thus D>\(205/6\) and the actual E≥−Z cannot consume it.

For n=5 the genuine first min(k,m) gap terms have Q=A0(m)=\(3m^2/2-7m+1/2\); any other terms have Q=B0(m)=\(3m^2/2-10m+9\). Here \(P=15m^2/4-69m/4+99/2\). The following elementary reductions are for this fixed quadratic, not exterior profile tests:
* m=0 only B0=9 is used. For m=1 at most one A0=−5 is used; B0=1/2, and P=36, so D≥31.
* m≥4: the only actual m below 5 is 4, giving D≥40.5−4(3.5)−7=19.5, and m=5 uses only the positive A0=3.
* At m=2 the exact D is \(30-\frac{15}{2}\min(k,2)-5(k-2)_+\); at m=3 it is \(\frac{63}{2}-7\min(k,3)-\frac{15}{2}(k-3)_+\). Both are at least 15 for k≤2, and positive for k=3 or 4. At k=5 they are 0 and −9/2 respectively.

For m=2 or 3 and k≥3 the actual third numerator is nonnegative before needing its exact value. Indeed x≤ξ≤U implies
\[
 E=\mathbb E\{MN[2(U-\xi)+(2A-3Y)\xi]\}
 \ge 2\mathbb E[(U-\xi)MN]-\mathbb E[A\xi MN]
 \ge(2k-6)\mathbb E[MN].
\]
The first inequality is \(Y\le A\). For the second, positive expansion of MN over the true nested gap products makes the first expectation at least k times E(MN) (each unit-shape Gamma is either unchanged or increased by its monomial tilt); the second is at most \(\mathbb E[\xi MN]\le6\mathbb E[MN]\) because neither more than two powers nor any signed tilt is used. When k=5,m=2,n=5 the same inequality is strict since \(2k-6=4\).

Finally for k=5,m=3,n=5 the exact same mass is \(Z=159+3\cdot62+2\cdot(105/2)=450\), from the ξA term, three doubly tilted outer gaps, and two singly tilted outer gaps. In the **untilted** beta law
\[
 \mathbb E[\xi Y MN]
 =4(3\cdot5+3)\tfrac38+20(3+5)\tfrac{11}{40}
 +120\tfrac{13}{60}=97.
\]
Therefore E=2Z−3·97=609 and the exact worst-sector combined reserve is −9/2+609/100=159/100. This proves positivity in every true retained order and hence in the full law. The arithmetic is from one signed moment polynomial, with concavity and the two central integer alternatives for a single fixed shape. No complete sign profile, path, or source configuration checks.

### Native scope (source independent)

The pinned three-leaf source has one remaining literal alias with a real b-only child strictly between u and v: one-based cid2/r1, masks (0,0,1,1,1,3), literal 012534, phase0/mode0. Complete predecessor sets are read from its true ideal. Other late labels stay unrestricted. The mathematical estimates have been checked independently; the original source join is separate.
