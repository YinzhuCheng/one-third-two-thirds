# The width-four roof-root subcase at degree eleven

Assume the exact four-mark geometry and complete predecessor sets of the both-root case in [the degree-nine proof](D9_SUPPORTED_Y_SECOND_ROOF_FIXED_HEAD_COMPARISONS.md), except that the roof \(H\) may have up to nine elements. In particular its only two minimal elements are \(\rho,\sigma\); both are true predecessors of \(J\), only \(\rho\) is a roof predecessor of \(Z\), and every remaining exterior element follows both \(J\) and \(Y\). Keep all real roof and exterior orders. Under the original true extension law the single fixed score satisfies
\[
6\Pr(u\prec b)+\Pr(v\prec u)>7/3 .
\]
In the same structural family, maximum incomparability degree eleven gives the nine-roof limit because \(v\) is incomparable with all true roofs and with \(b,u\). No other degree bound is used by this calculation.

## Same insertion count, different fixed weights

For a fixed genuine roof/exterior word, retain the paper's \(n,p,b_0,F_e,E_0\) and the actual complete set of gaps and internal tied orders. For any weight \(k\) on \(u\prec b\) and weight 1 on \(v\prec u\), the score centered at \((k+1)/3\), multiplied by three, is
\[
G_k=(k+4)F_0-3(k-2)E_0-3\sum_{e=1}^n F_e.
\]
Indeed the eight early-v head orders now have scaled aggregate \(9k+12-8(k+1)=k+4\); the extra X gap is available in three orders each of scaled score \(2-k\); and every later-v group still has aggregate \(3k-3(k+1)=-3\). The actual measures \(F_e,E_0\) are unchanged, not reoptimized.

If \(\rho\) is forced first, denote the actual word score by \(H_q\) when the other root has rank \(q\). For \(k=6\), deleting just the first available \(J\) gap changes it by
\[
\frac{H_q-H_{q+1}}q
=(q+2)\!\left[(9-q)n+\frac{5q^2-52q+183}{8}\right]-12(n+3).
\]
Use \(H_{n+1}=0\). For \(2\le q\le7\) the coefficient of \(n\) is nonnegative, so put \(n=q\). Then \(-3q^2+20q+183\ge176\) by concavity, and the displayed difference divided by \(q\) is at least \(10q+8\). For \(q=8\) the least value is at \(n=9\) and is \(219/4\); for \(q=9=n\) it is 21. Hence every actually usable \(H_q\) is positive.

If \(\sigma\) is forced first, write \(p\) for the rank of \(\rho\), \(L=n+1-p\), \(A=\binom{L+1}{2}\); use \(G_k(n,p)\) for this margin when \(J\)'s cutoff rank is \(p\). The same evaluation of \(F_0-3E_0\) gives
\[
\frac{12G_k(n,p)}A
=(n+3)(-3n^2+23n+104)-(6n^2+31n+35)p+(3n+5)p^2
+(k-3)\big[-p^2+(2n+7)p+(n+3)(5n-16)\big].
\]
For \(k=6\) this is strictly decreasing for \(2\le p\le n\): the first part has derivative at most \(-21n-35\), and the last adds at most \(3(2n+3)\). At \(p=2\) the numerator is \(-3n^3+17n^2+132n+148\), concave on \([2,9]\) with endpoint values 456 and 526. Therefore the shared actual tie \(H_2+G_6(n,2)\) is strictly positive.

The only other endpoint needed for an initial admissible rank prefix is the full sum. With \(p=n+1-L\) the additional numerator per unit of \(k-3\) is \(6n^2+6n-42-5L-L^2\). Sum using
\[
LA=A+3\binom{L+1}{3},\qquad
L^2A=A+9\binom{L+1}{3}+12\binom{L+1}{4},
\qquad H_2=G_6(n,1)-12(n+2)+9.
\]
Collecting terms gives the manifestly positive expression
\[
H_2+\sum_{p=2}^n G_6(n,p)
=129+63(n-2)
+\frac{(n-2)(9-n)}{840}\big(840+3808n+1778n^2+455n^3+49n^4\big).
\]
The single sign change and the two true endpoint values bound every authentic prefix. Restoring the two named roots in the fixed genuine exterior gives either the two tied orders, or such an initial rank prefix; their true multiplicities are the counts above. This proves the assertion without scanning true cutoff profiles.

## Same geometry, fixed weight fails at degree twelve

Take ten roof elements, \(\rho\) isolated inside the roof and \(\sigma\) below a chain of the eight other roof elements. Full predecessor masks in order \(a,b,u,v,\rho,\sigma,H_3,\ldots,H_{10},X,Z,Y,J\) are
\[
(0,0,1,1,7,7,39,103,231,487,999,2023,4071,8167,11,31,16399,49215).
\]
The complete admissible rank prefix has scaled \(6:1\) score \(-10431\), by the same polynomial with \(n=10\). Direct order-ideal counting gives \((Z,N(u<b),N(v<u))=(308484,105975,80469)\), hence \(18N(u<b)+3N(v<u)-7Z=-10431\). The degree is exactly twelve; there is a three-chain cover \((a,u,\rho,Z,J),(b,\sigma,H_3,\ldots,H_{10}),(v,X,Y)\), so a final ordinal-sum four-element antichain creates exact width four with unchanged probabilities. This is an actual failure of these fixed weights, not a failure of the balance conjecture. The extension does not include additional nonroot predecessors of \(J\) or an unequal true upper cutoff.
