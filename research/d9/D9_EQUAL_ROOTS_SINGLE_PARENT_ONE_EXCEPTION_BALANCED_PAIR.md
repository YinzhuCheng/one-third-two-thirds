# A balanced pair when one exceptional element shares the roof cutoff

**Theorem (conditional on the stated poset structure).** In genuine saturated width-four D9 v-first, let X be actual minimal exterior not above u, Z the unique other exterior incomparable with X, and exactly one exterior Y additionally incomparable with Z. Assume Y also genuinely incomparable with u. Assume Z has exactly one true predecessor rho among the seven roof names H (then rho is one genuine roof root). For this entire class the fixed original pair Z,Y is balanced. Any number/order of other true exterior names C is permitted. The proof does not require a direction for the two roof roots in the original majority. The case u<Y and cases of two true Z-exceptions are not claimed here.

## Genuine hypotheses, degree and the easy direction

True original heads a,b,u,v have D(u)=D(v)={a}; a,b are the only minimal names, all others above a. The true completed ideal outside the strict upper set of v consists of these four heads and seven roof names H, all above b,u and incomparable with v, with precisely two genuine roof roots (each with D={a,b,u}); all nonroots follow at least one genuine root. In this branch the full predecessor set is D(X)={a,b,v}. C consists of every other exterior name besides X,Y,Z; each is truly above X and Z by the two exception hypotheses. The true D(Z)={a,b,u,v,rho}. Because Y is above X but not above u, Y has no roof predecessor. No C can be a predecessor of Y since C>Z and Y parallel Z. Consequently its full D(Y)={a,b,v,X}. It is incomparable with u,Z and all seven actual roofs, saturating D9; every C must thus be comparable to Y and cannot precede Y (since C>Z). Therefore U(Y)=C=U(Z).

Reversing the source event Z<Y has at most one genuine blocker: D(Y) minus D(Z)={X}, and the actual upper sets agree. Explicitly if X is not strictly between Z and Y, swap Z,Y in place. Otherwise the three actual slots Z,X,Y can be replaced by X,Y,Z. The latter is legal: X has actual predecessors a,b,v, already before Z; Y may follow X in the next slot; every successor of Z is also a successor of Y and therefore after the last source slot. All other names retain relative order. Each submap is injective, giving N(Z<Y)≤2 N(Y<Z). It remains to establish the other inequality 3N(Z<Y)−e(P)≥0, under the full actual extension law.

## Real fixed-slot counts, incl. X,Y,Z ties

Hold an actual whole word on H and C after removing a,b,u,v,X,Y,Z. Let n be number of initial roofs before first C, or seven if C empty. Let p be genuine rho rank in that initial roof sequence (p≤n since rho<Z<C). Thus Z uses any actual gap z=p,...,n; X and Y use any actual gaps x≤y in 0,...,n, with their strict actual X<Y internal order. Sharing a gap with Z retains all legal orders. Since n≥1, W(k)=8+3k for k≥1 and W(0)=11 are the genuine head multiplicities, where k=min(x,z). There are eight head orders with v before first roof, and three for each later allowed v gap. When X is first in gap 0, b,a,v are before X, and the u-late gap just after X is legal. If also Y occupies gap 0 the head multiplicity is instead 14: the three actual a,b,v orders may place u immediately between X and Y or just after Y before first roof. Apart from this case, all head orders are precisely W(k), and no extra constraints from C cut them.

For z fixed:
* If x<z, sum y=x,..,n. The total number of X/Y/Z orders (before head weight W(x)) is n−x+2, since the tie y=z provides both Z/Y orders. The number with Z<Y is n−z+1. When x=y=0 add three completions, none of which has Z<Y.
* If x=z, y=z gives three actual orders preserving X<Y (two with Z<Y), and each y>z gives two, both with Z<Y.
* If x>z all y≥x have Z<Y, and no tie with Z.

Put t=n−z. Summing three times the Z<Y count minus total gives exactly
```
δ_n(z)=−3+Σ_{x=0}^{z−1}(2n−3z+x+1) W(x)+(t²+5t+3)W(z)
      =(3z+8)t²+(3z²+28z+46)t−z³/2−5z²/2+9z+24.
```
The centered margin of the whole fixed actual H/C word is Q(p,n)=Σ_{z=p}^n δ_n(z). For z<n≤7, t≥1, z≤6, and the formula is increasing in t≥0. At t=1 it is (−z³+z²+80z+156)/2>0 (z³≤36z). The only possibly negative δ is final z=n. For n=1 Q(1,1)=30. For 2≤n≤7 even the last two together satisfy
`δ_n(n−1)+δ_n(n)=(93n+126−2n³−n²)/2>0`,
by 2n³+n²≤105n and n≤7. Therefore Q(p,n)>0 for p≤n−1 and only Q(n,n) may be negative. Complete initial-rank sum is
`Σ_{p=1}^n Q(p,n)=n(n+1)(6n³+79n²+281n+234)/40>0`,
by summing z δ_n(z). Consequently any nonempty initial rank-prefix sum is positive, since only the final term can be negative. The shared first-two-rank sum is positive for n≥3 as both are <n, while at n=2 direct values are Q(1,2)=146,Q(2,2)=28.

## Complete true root grouping

Remove both genuine roots as well, and hold the same true word on H minus the two roots and C. If first held name is a nonroot roof, its true root predecessor must use gap zero. Other root legal slots form an initial true sequence up to its first actual successor. Both genuine root orders occur if the other root also uses gap zero. If rho is forced in gap zero it has rank p=1 except for the other order in that paired shared gap, giving p=2. The actual n is the same in those two orders; the other groups p=1 pay independently even if the other root moves after first C and n changes. If the other root is forced in gap zero, rho must physically precede first C. Its actual rank choices are the complete initial prefix p=1,2 (distinct shared-slot orders), then 3,... up to its true first-successor cutoff, all with the same n. Here the preceding initial-prefix inequality applies. If first held name is C, rho must still be before it, and the actual cases n=1 or 2 pay by the displayed small values. No equality between distinct held exterior words is assumed.

This proves the complementary bound 3N(Z<Y)−e(P)≥0 on the whole original P. Combined with genuine one-blocker reversal, the fixed pair Z,Y is balanced. It remains to handle actual Y above u and two true Z-exceptions; this theorem does not cover all continuations of the 58 source obligations.
