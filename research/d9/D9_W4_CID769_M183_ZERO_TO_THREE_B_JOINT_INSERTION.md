# M183: a common insertion identity for zero through three B points

**Scope.** Width four, D9, native 085 phase 0/mode 0 cid769/r1 with literal 0123456789, true ten masks (0,0,1,1,7,7,23,23,39,87), and the additional true roof with mask 183. Preserve the complete canonical \(K_v\) entrance and every actual exterior relation. The following closes the true M183 subfamily, not all cid769. Use the original inverse events \(U=u\prec b,V=v\prec u,S=s\prec r,J=9\prec z\), with \(\delta=3N-Z\) in the original law.

## Exhaustive geometry

Let \(H=\{r,s,6,7,z,9,M\}\). The nine incomparable names of \(v\) are \(b,u\) and \(H\). Hence every unmarked point is truly above \(v\). An exterior \(B\) point (incomparable with \(u\)) is incomparable with every roof (all are above \(u\) and in a downset). Two incomparable B points and the genuine roof antichain \(\{6,7,z\}\) would make width five, so they form a real chain \(X_1<\cdots<X_k\). The six fixed incomparable names of \(z\), plus the B points, force \(k\le3\); for \(k=3\) all ordinary points wait for \(z\). Let \(q\) be the first index actually above \(b\), or \(k+1\). Each \(X_i\) has at least eight incomparable names, and precisely those \(i<q\) also miss \(b\) and are saturated. There can be at most one ordinary \(C^*\parallel X_k\); its genuine B predecessors form a prefix of length \(t\ge q-1\). It must wait for one of \(6,7,z\), otherwise those three roofs together with \(X_k,C^*\) constitute an antichain of size five. Thus \(C^*>b\). If the entire chain misses \(b\), there is no \(C^*\).

## One joint count

Delete \(a,b,u,v\) and the B-chain and keep the actual roof/ordinary word. First count the true expansion part on which all ordinary points are after \(b\); the cases where this restriction matters are handled below. Let \(m\) be the number of roofs before the first ordinary point that waits for \(X_k\) (endpoint 7 if absent; for \(k=0\) use the first ordinary point). If \(C^*\) comes before it, let \(n\le m\) be its roof gap. With \(L(g,e)={g+e-1\choose e}\), the head tuple is \((Z,N_U,N_V,N(ba))\) and the coefficients are
\[
c_0=(8,3,4,2),\quad c_e=(A_e+B_e,B_e,A_e+(e+1)[e<q],1),\quad
A_e=\min(q+2,e+3),\ B_e=(e+2)[e<q]\quad(e>0),\quad D=(3,1,0,1).
\]
For early \(v\), \(e\) B labels precede the last of the four head labels. If \(e>0\) that last label is \(u\) or \(b\). The first case inserts b into the actual \(a,v,X_1,\ldots,X_e\) prefix before \(X_q\) if it is present; the second requires \(e<q\) and inserts u after its predecessor a. These give \(A_e,B_e\) respectively. For late \(v\) the true early orders are \(abu,aub,bau\) (tuple \(D\)), and the whole chain waits for \(v\).

Without special-first the exact tuple is
\[
P_{k,q}(m)=\sum_{e=0}^k c_e L(m+1,k-e)+D{m+k\choose k+1}.
\]
With special-first it is
\[
P_{k,q,t}(m,n)=
\sum_{e=0}^kc_e\sum_{\ell=\max(0,t-e)}^{k-e}L(n+1,\ell)L(m-n+1,k-e-\ell)
+D\sum_{g=1}^n\sum_{\ell=t}^k L(n-g+1,\ell)L(m-n+1,k-\ell).
\]
The special point splits a shared physical gap into two true sides. The chain arrangements on either side count their true order, and all genuine exterior successors remain tested by the fixed exterior word. Thus this is a bijection on full original expansions, not a product law on their projections. The roof events are constant on the retained word.

## Positivity and exhaustive fixed prices

For \(k=3,q=1\), the first formula yields the \(V\)-centered polynomial \(F_V(m)=(8-m)(m+2)(m+3)(3m+11)/24>0\) for \(2\le m\le7\). For special-first write \(w=m-n\); \(2\le n\le m\le7\). Splitting the true gap and removing illegal chain prefixes gives
\[
H_0=F_V(m+1)+3{w+4\choose4},\quad
H_1=H_0-(4-3n){w+3\choose3},\quad
H_2=H_1-[4(n+1)+6-3n(n+1)/2]{w+2\choose2}.
\]
For \(n\ge4\) all three are at least 3; at \(n=2,3\) the last is respectively \(121+36w,165+40w\). The \(V\)-centered coefficient of \(c_e\) is \(2\min(q+2,e+3)+(2e+1)[e<q]\), nondecreasing in q, so missing b at the start of the chain never reduces this result. One may use \(V\) alone; if all four coefficients are desired positive, the relaxed head-mass bound \(P_{3,4,0}(7,7)_Z=2714\) gives \((1,3000,1,1)\) strictly positive as well.

For \(k=0\), or \(k=1,2\) and \(q=k+1\), on the counted ordinary-after-b part the \(U\)-centered values respectively are \(1,m+3,{m+2\choose2}+2(m+1)+3\). Any remaining expansion has \(u<\text{ordinary point}<b\), hence contributes positively to \(U\) as well. For \(k=2,q=2\), the fixed price \(8U+V\) on the ordinary-first part yields \(f(m)=(12-m){m+2\choose2}+27(m+1)-24>0\). On special-first \(t=1\) the same price yields
\[
\tfrac12[(-3n^2+21n+78)(m-n)-n^3+6n^2+109n+108]>0
\]
for \(2\le n\le m\le7\). No roof price is needed in either part.

The remaining \(q=1\) cases are exactly the independently signed [single-B theorem](D9_W4_CID769_M183_SOLE_B_PAPER_CLOSURE.md), with price \((53/5,1,1/60,0)\), and the [double-B theorem](D9_W4_CID769_M183_DOUBLE_B_PAPER_CLOSURE.md), with price \((8,1,1,3/20)\) if C* is absent or actually waits for z, and \((8,1,3/10,3/20)\) if it omits z. The same count specializes to the ordinary and exceptional-first head counts used there. The branch prices depend on genuine predicates \(k,q,t,z<C^*\) only, never on a sampled extension. Independent review checked all structural cases, the joint identity, and the new centered bounds. No original width-four key is counted here.
