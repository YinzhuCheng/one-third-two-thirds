# A real F-child observer: failure of X,H and success of Y,H

## Whole-poset gate and conclusion

Use the genuine eleven-mark lower ideal on \(a,b,u,v,r,r_1,r_2,E,F,X,H\) from the [common-cutoff theorem](D9_TWO_SIDED_SUCCESSORS_COMMON_CUTOFF_FIXED_PAIR_PAPER.md), with full predecessor sets
\[
D(u)=D(v)=\{a\},\quad
D(r)=D(r_1)=D(r_2)=\{a,b,u\},\quad
D(E)=\{a,b,u,r\},\quad D(F)=\{a,b,v\},
\]
\[
D(X)=\{a,b,u,r,r_1,r_2,E\},\qquad
D(H)=\{a,b,u,v,r,F\}.
\]
Adjoin one fixed actual \(Y\) with \(D(Y)=\{a,b,v,F\}\). Require that the resulting twelve-mark set is a true lower ideal and that the eleven-mark set is still a true lower ideal; in particular \(Y\parallel X,H\). All actual exterior successors of any of \(u,v,r,r_1,r_2,E,F,X,H\) (exterior now means outside the twelve-mark set) must be true common successors of \(X,H\). An exterior point may otherwise be neutral to all nine, and the actual head cutoffs may differ. No condition of equal exterior successor sets with \(Y\), no \(b\)-minority hypothesis and no uniform coordinate late length is imposed. These complete incidence tests are checkable directly on the original poset; the marks cannot be chosen by a retained word.

Under \(\Delta\le10\), the real fixed pair \(Y,H\) satisfies \(1/3<\Pr(Y<H)<2/3\). Under \(\Delta\le9\), in contrast, the old fixed pair necessarily satisfies \(\Pr(X<H)<1/3\) on this entire twelve-mark observer family. The proofs below retain the actual exterior order and head cutoff weights. Neither conclusion alone is a canonical source-coverage claim.

## Exact shuffle identity for this one retained observer

Fix a genuine exterior and head relative order. The nine original nonhead marks share their actual cutoff \(T\). The real \(Y\) cutoff is \(T_Y\ge T\) since \(F<Y\). Put \(\Theta=T_Y-T\), \(\ell=T-\max(a,b)\), \(s=(b-a)_+\). If \(b>a\), \(u,v\) independently may be early in \((a,b)\); if \(a>b\), neither is early. For \(i,j\in\{0,1\}\) denoting the early indicators, the true mass factor is \(s^{i+j}\), including both genuine orders when both lie in that interval. When \(Y<T\), the remaining A word is \((u,r,E,X,r_1,r_2)\) minus early \(u\), with physical r rank \(q=2,3,4\) before removing \(u\), multiplicities \(6,4,2\). The B word is \(v,F,Y,H\) or \(v,F,H,Y\), minus early \(v\). Its only additional requirement is \(r<H\). Write \(\alpha=6-i,\ \beta=4-j,\ k=q-i-1\).

For the B-order \(Y<H\), the mass is \(L=\binom{\alpha+\beta}{\beta}-\binom{k+\beta}{\beta}\). Indeed the violation has all B before \(r\). For \(H<Y\), the violations include those same fully early B words and the additional \(J=(\alpha-k)\binom{k+\beta-1}{\beta-1}\) words where all B except the final \(Y\) are before \(r\). The prefix has \(k\) A letters and \(\beta-1\) B letters; the unique later \(Y\) has exactly \(\alpha-k\) insertion positions. Thus one physical A-order gives \(Z=2L-J,\ N(Y<H)=L\), no factorial-free comparison across orders.

For completeness the \(X<H\) hit requires the last A letter \(X\) before \(H\). In the two B-orders its counts are respectively \(\binom{\alpha+\beta-1}{\beta-1}\) and \(\binom{\alpha+\beta-2}{\beta-2}\), because the trailing one or two B marks are fixed. If \(Y>T\), there is a factor \(\Theta\) times the old no-observer law. For that law replace \(\beta\) by \(3-j\), with H final B; \(Z_0=\binom{\alpha+\beta}{\beta}-\binom{k+\beta}{\beta}\), and \(N_0(X<H)=\binom{\alpha+\beta-1}{\beta-1}\). The late \(Y\) never hits \(Y<H\).

Sum the physical q multiplicities in order \((i,j)=(0,0),(1,0),(0,1),(1,1)\):
\[
\begin{array}{c|rrrr}
Z_{\rm earlyY}&4320&2758&1562&1146\\
N_{\rm earlyY}(Y<H)&2360&1456&904&630\\
N_{\rm earlyY}(X<H)&1344&924&420&324\\
Z_0&904&630&274&222\\
N_0(X<H)&336&252&84&72
\end{array}
\]
This display is the evaluation of the above fixed elementary binomial identities, not a model, cut or profile scan.

## True exterior degree budget and integration

If \(\Theta>0\), every physical exterior letter from \(T\) inclusive to \(T_Y\) exclusive is truly incomparable with \(Y\): the outside letter cannot be its predecessor by the actual lower ideal, and it is before the first actual successor. The seven already occupied incomparable labels are \(u,r,r_1,r_2,E,X,H\). Thus the number \(t\) of such exterior positions, equivalently the number of elementary coordinate gaps in \(\Theta\), is at most \(\Delta-7\). At a common cutoff use \(t=0\). This remains true with a terminal sentinel for \(T_Y\), and if \(T\) is the sentinel the late span is zero.

Now condition just on the full genuine fixed order of the exterior and heads \(a,b\) (not their coordinates). Its ordered simplex already expresses every actual head/exterior cutoff by an order; all implied head-to-exterior relations are enforced by allowing only genuine orders. Elementary gaps are Dirichlet with parameter one before integrating the activities of the twelve marked points. Equivalent unnormalized integrals are taken with independent \(\Gamma(1,1)\) elementary gaps: a homogeneous degree \(d\) polynomial in these gaps has a common positive divisor \(\mathbb E[S^d]\) when passing from Gamma to the simplex, since the total \(S\) is independent of normalized gaps. Here all terms, late and early \(Y\), have degree ten. The three real spans \((s,\ell,\Theta)\) are disjoint collections of these elementary gaps. Thus \(m=\operatorname{shape}(\ell)\ge1\) on every genuine nonempty sector, \(\mathbb E[\Theta]=t\) independently of \(s,\ell\), and \(\mathbb E[\ell^{h+1}]=(m+h)\mathbb E[\ell^h]\). When \(a>b\), only the \(s^0\) term appears. No absolute scaling or conditioned coordinate length is assumed.

For the lower sign \(3N(Y<H)-Z\), combine the one-early rows at their actual common weight. For \(k=0,1,2\) the early-Y coefficients on \(s^k\ell^{10-k}/(10-k)!\) are \(2760,2760,744\). The late-Y coefficients on \(\Theta s^k\ell^{9-k}/(9-k)!\) are \(-904,-904,-222\). After taking grouped Gamma moments, the coefficient after factoring \(\mathbb E[s^k\ell^{9-k}]/(9-k)!\) is therefore
\[
A_k\frac{m+9-k}{10-k}-Z_k t\ge A_k-3Z_k=(48,48,78)_k>0.
\]
Reverse sign \(2Z-3N(Y<H)\) is positive in each real early row (\(1560,1148,412,402\)) and late sector. Hence both inequalities are strict on the complete original distribution.

For \(X<H\), using the same actual degree-ten undivided law, the old late-Y coefficients on \(\Theta s^k\ell^{9-k}/(9-k)!\) are \(104,104,-6\); early-Y coefficients on \(s^k\ell^{10-k}/(10-k)!\) are \(-288,-288,-174\). With \(t\le2\), the \(k=0,1\) centers are at most \(208-288<0\) after Gamma product. Both \(k=2\) contributions have nonpositive sign and the early one is negative. Even actual b-minority and exterior bias cannot reverse this failure in the stated true common-cutoff model.

## Exact width-five controls

Use the masks \( (0,0,1,1,7,7,7,23,11,267,247,287)\) in order \(a,b,u,v,r,r_1,r_2,E,F,Y,X,H\). Append \(k\) distinct incomparable actual exterior marks, each with complete strict predecessor mask 3583 (all twelve but \(Y\)). All are genuinely above \(X,H\) and genuinely incomparable with \(Y\). There is true positive late \(\Theta\) for \(k>0\), and \(\Delta=7+k\) for \(0\le k\le4\). The true five-antichain \((r_1,r_2,E,Y,H)\) and chains \((a,u,r,E,X),(b,r_1),(v,F,Y),(r_2),(H)\), extending the four chains not containing \(Y\) with distinct new marks when present, prove exact width five.

The true full mass and hits divided by \(k!\) are
\[
Z=15252+3156k,\qquad N(b<a)=4320+904k,\quad
N(X<H)=4680+1152k,\qquad N(Y<H)=8340.
\]
The advertised normalization follows directly by inserting \(Y\) preceding all the new marks (old observer law) or at one of the \(k\) slots after the first new mark (old no-observer law); the new labels have exactly the same \(k!\) internal orders in both sectors. In particular the strict b-minority persists. At \(k=2\) this gives the true \(D9\) real-late comparison \(Z=43128,\ N(X<H)=13968<Z/3,\ N(Y<H)=16680\). At \(k=3\) the repair still passes (\(3N(Y<H)-Z=1800\)); at \(k=4\), genuine \(D11\), this same fixed-pair repair fails: \(Z=669024,\ N(Y<H)=200160,\ 3N(Y<H)-Z=-68544\). The last example is a failure of the named pair at the next degree, not a balance-conjecture counterexample.


## A degree-free fixed inverse in the same geometry

The bound at degree ten concerns the pair \(Y,H\), not the best pair in this family. Under the **same actual lower-ideal and common-cutoff hypotheses**, but without a degree restriction, a fixed root marker \(r_1\) satisfies
\[
\frac13\le \Pr(E<r_1)\le\frac12.
\]
In the original C77 reference this is an inverse whenever the reference places the specified \(r_1\) before \(E\). The geometry, not the degree, is essential to this argument.

Here is the underlying shuffle lemma. Let an A word consist of a fixed prefix, a free block with \(r,E,r_1,\ldots,r_k\) subject only to \(r<E\), and a fixed suffix. Fix a B word and assume the only condition coupling the two words is that \(r\) must precede one or more specified B marks. Given \(p\) of the \(k\) roots before \(r\) in the free block, the number \(w(p)\) of legal A/B shuffles depends only on \(p\), and cannot increase as \(p\) grows: for the same interleaving of the abstract A and B positions, delaying \(r\) can only tighten its deadlines. The probability of \(r_1<E\) among the A orders at fixed \(p\) is
\[
g(p)=\frac12+\frac{p}{2k}.
\]
Indeed, \(r_1\) is in the initial \(p\) with probability \(p/k\); otherwise its order relative to \(E\) is uniform in the remaining A tail. Under the unrestricted A law the average of \(g\) is \(2/3\), by the relative orders on \(r,E,r_1\) with \(r<E\). Since \(w\) is nonincreasing and \(g\) nondecreasing, their covariance is nonpositive (expand it using two independent copies). The legal-shuffle mean of \(g\) is therefore at most \(2/3\), and it is at least \(1/2\) pointwise. This proves the stated band for the inverse event.

For the application, condition on actual exterior and head coordinates and on the two early-head indicators. In the common interval the A word has optional initial \(u\), free block \(r,E,r_1,r_2\) with \(r<E\), and final \(X\). For an early \(Y\), hold either true B order \(v,F,Y,H\) or \(v,F,H,Y\), omitting early \(v\). For a late \(Y\), hold \(v,F,H\) and keep the same actual late factor. The only remaining cross condition is \(r<H\); the common simplex mass and any early-head or late-observer factors do not depend on the internal A order. Thus the band holds within each sector and survives restoring all original probabilities. With no observer the same reasoning uses only the latter B word. In the exact D11 example above, \(N(E<r_1)=234384\) out of \(669024\), although \(Y<H\) fails. The exact count is a check, not a premise.

The same physical gaps also give the joint budget \(m-1+t\le\Delta-7\) for the earlier named endpoint estimates. The \(m-1\) interior exterior labels between \(\max(a,b)\) and \(T\) and the \(t\) labels from \(T\) inclusive to \(T_Y\) exclusive are distinct and incomparable with \(Y\). None may precede \(Y\) in the poset because the marked set is an ideal, and none succeeds \(Y\) before \(T_Y\). The other seven incomparable marks were already used. In particular at D11, \(t=4\) forces \(m=1\). This is an exact gap budget, not a bound on a freely assigned simplex length.
