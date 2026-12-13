# Fixed two-chain comparison with incomparability degree at most eleven

**Theorem.** Suppose a finite poset of maximum incomparability degree at most 11 has a seven-element ideal \(a,b,u,v,c,r,s\) with complete strict predecessor sets
\[
(\varnothing,\varnothing,\{a\},\{a\},\{b\},\{a,b,u\},\{a,b,v\}).
\]
Every minimal element of the complement is required to be above \(a,b\) and at least one of \(c,v\). The rest of the poset is arbitrary. In the uniform linear extension law,
\[
2\Pr(v\prec u)+\Pr(c\prec r)>1.
\]
The weights \(2,1\) are fixed on the entire poset. This is not a degree-eleven balance theorem for arbitrary posets: it excludes a reference that makes both indicated inverse probabilities at most \(1/3\) in this specific structure.

## Proof

Delete the seven names and fix a real linear extension of the complementary poset. Give its positions their normal ordered-simplex variables, and let \(\xi\) be the first variable (the endpoint if the complement is empty). Write \(U,V,C,R,S\) for the actual first-successor cutoffs of \(u,v,c,r,s\), taking the endpoint when absent. The cutoffs of \(a,b\) are \(\xi\). We have \(U\le R,V\le S\), and either \(C=\xi\) or \(V=\xi\).

Use [the same low-region integrals for the two true chains](D9_TWO_ROOTED_ARMS_FIXED_COMPARISONS_PAPER.md). At scale \(\xi=1\), \(x=1-a,\ y=1-b,\ \ell=\min(x,y)\). One low chain has volume \(L=x\ell-\ell^2/2\); its low \(c<r\) moment is \(H=xy\ell-(x+y)\ell^2/2+\ell^3/3\); with only the other chain's bottom below 1, the low \(v<u\) moment is \(J=x^2\ell/2-x\ell^2/2+\ell^3/6\). All moments below are over the \(x,y\) unit square, in factorial units according to the number of low labels. The identities are obtained by splitting at \(x=y\); thus no test of profiles or continuations is used.

The signed score is \(6[v<u]+3[c<r]-3\). When \(C=\xi\), an \(r\) in the high region makes \(c<r\) certain, giving a nonnegative score pointwise. With \(r\) low, split the \(v,s\) arm into both low, only \(s\) high, or both high. The signed coefficients are respectively
\[
6\cdot51+3\cdot66-3\cdot102=198,\qquad
6\cdot14+3\cdot26-3\cdot40=42,\qquad
3\cdot6-3\cdot9=-9.
\]
The high factors are respectively \(1,\sigma,\beta\sigma-\beta^2/2\), with \(\sigma=S-\xi,\ \beta=V-\xi\). They are the true interval lengths or ordered area. After replacing ordered spacings by their common normalized independent unit exponentials, the \(\xi\)-powers supply exactly the low factorial units. The two actual prefix blocks \(\beta,\sigma\) have shapes \(m\le k\). Since \(s\) is incomparable with \(u,c,r\) within the ideal, at most eight actual outside points can precede its first successor, so \(k\le8\). The high area has expectation \(m(k-(m-1)/2)\le k(k+1)/2\); the difference is \((k-m)(k-m+1)/2\). Therefore the signed expectation in common Gamma units is at least
\[
198+42k-\frac92k(k+1)\ge198.
\]

When \(V=\xi\), an \(u\) in the high region makes \(v<u\) certain and gives a positive score pointwise. For the remaining options \(u,v\) are low, and only \(r,s,c\) may be high. Put \(\rho=R-\xi,\ \gamma=C-\xi\). Keep the true high measure, but for a high \(r\) and high \(c\) drop the nonnegative \(c<r\) contribution. The lower signed coefficients on \(1,\sigma,\rho,\gamma,\rho\sigma,\gamma\sigma,\gamma\rho,\gamma\rho\sigma\) are
\[
(198,42,156,0,60,-9,9,0).
\]
To see this directly, the low volume, \(v<u\) count, and \(c<r\) count in identical factorial units are, in that order,
\[
(102,51,66),\ (40,14,26),\ (40,26,40),\ (22,11,0),\
(20,10,20),\ (11,4,0),\ (11,7,0),\ (8,4,0).
\]
For example, the opposite single-arm-high counts use \(J\) and \(xL-J\); when both upper labels are high the low \(u,v\) are interchangeable, giving half of \(yx^2\) or \(x^2\). The high domains of \(r,s,c\) in these branches are genuinely independent intervals at fixed exterior coordinates because their actual parents have already been inserted below \(\xi\).

Again evaluate every term using the same unnormalized spacings and the same homogeneous radial factor. The actual nested blocks \(\gamma,\sigma\) have shapes \(g,k\) so \(\mathbb E(\gamma\sigma)=gk+\min(g,k)\). Here \(g\le6\) since \(c\) has five incomparable elements in the seven-element ideal, and \(k\le8\) as above. Dropping only nonnegative terms gives
\[
198+42k-9(gk+\min(g,k))\ge144-12k\ge48.
\]
All signs hold for the original conditional complementary word because the removed normalizing moment is common and positive. Summing over all complementary words gives the strict inequality.

## What actually crosses the degree boundary

Increasing the degree bound does not alter the insertion or moment identities. It enlarges the two real rank limits \(g,k\). The old unit score already fails at \(g=k=5\) in a genuine degree-ten example recorded in the linked article. Changing to the single fixed \(2:1\) weight cancels both the isolated high-\(c\) coefficient and the cubic joint coefficient; the two surviving degree bounds then suffice up to eleven. On that actual degree-ten counterexample the new centered score is 138, whereas the old one is \(-8\). No comparison is selected separately for any exterior word.

### Boundary of the fixed \(2:1\) weight

The same score fails at degree twelve with the very same first-cutoff geometry. Lengthen the actual external chain in the degree-ten example to seven elements before the maximum. The corresponding full predecessor masks are
\[
(0,0,1,1,2,7,11,47,175,431,943,1967,4015,8111,16383).
\]
Only \(c\) reaches degree twelve. The common true cutoff block has \(\gamma=\sigma\) of shape \(g=k=7\), while \(\rho=0\). No positive high-overlap term is omitted in this case, and the exact new score is \(198+42g-9g(g+1)=-12\). The three counts are \(Z=1152\), \(N(v<u)=450\), \(N(c<r)=248\), from the same four moments. Thus the degree-eleven ceiling is sharp for this fixed weight and all the stated structural assumptions; it does not rule out another weight or comparison at degree twelve.

### A local form, independent of the global maximum degree

Only two incomparability degrees enter the argument. It also proves the same fixed inequality under either local pair of assumptions:
\[
\operatorname{inc}(c)\le11,\quad\operatorname{inc}(s)\le14;
\qquad\text{or}\qquad
\operatorname{inc}(c)\le12,\quad\operatorname{inc}(s)\le9,
\]
with no restriction on the other degrees beyond the stated ideal and first-cutoff condition. In the first case \(g\le6,k\le11\); the \(C\)-first quadratic is concave in \(k\) and is at least \(66\) at the two endpoints \(k=0,11\), while the \(V\)-first bound is \(144-12k\ge12\). In the second case \(g\le7,k\le6\), the \(C\)-first bound is at least \(198\), and the \(V\)-first bound is \(198-30k\ge18\) (using \(\min(g,k)\le k\)). The dimension-free piece is the common true moment identity; the restrictive piece is the pair of actual allowable first-successor ranks.
