# W6 A02: one paper guard for the last two second-book strings

**Scope.** Same true A02 named wing placement, far mark 40 at gap 0, original fixed path and weights \((5,6,6,6,5)\). This proves book 1 on LLRLR and LRRLR by **one common occupancy computation**, not two late classification tables. Combined with the independently audited four preceding strings, all six second-book strings have paper proofs. This does not replace the first-book finite audit or lift the result to arbitrary W6 cutoffs.

## Common score and one monotone sign floor

Write \(x,y,z,w,q\in\{0,1\}\) for the five near names and \(a,b,c,d,t\in[1,4]\) for their depths. The common near-path score is
\[
J_0=6x-w+5q-5wq+6zw,\qquad
J=J_0-6y\tau,\quad \tau=z\ \text{or}\ x
\]
respectively. This is the exact original score, including the weight-5 terminal edge. Integrate the two states of 40 exactly as before: an occupancy contributes its positive depth monomial times its true factorial weight and
\[
(r+1)(28-3J+15x)+4(1+I)(13-3J),
\]
where \(I\) is the actual increment indicator. For a lower bound on this signed quantity use
\[
\varphi(J;r,x)=(r+1)(28-3J+15x)+4(13-3J)+4\min(0,13-3J).
\]
Only a negative incremental term is charged; no condition is imposed on the identity of the original mixed labels. This is a valid common lower bound even with a state-dependent increment multiplier between 0 and 1. It is nonincreasing in \(J\).

Here are the quantities needed by **both** strings. Set \(l=x+w,\ u=z+q,\ r=5-x-y-z-w-q\) and \(J^*=J_0-6yxz\). If \(y=0\), true group sizes are exactly \(l,u\). If \(y=1\), the additional factorial ratio is either \(l+1\) or \(u+1\), and \(J\le J^*\). A universal lower signed coefficient of the depth monomial is consequently
\[
r!\,l!\,u!\,\varphi(J^*;r,x)\times
\begin{cases}
1 & y=0,\\
1+\min(l,u) & y=1\text{ and }\varphi(J^*;r,x)\ge0,\\
1+\max(l,u) & y=1\text{ and }\varphi(J^*;r,x)<0.
\end{cases}
\tag{1}
\]
The sign in this rule is essential: it is a single lower bill, not two independent estimates of edge score and mass.

One bin needs its exact two possibilities instead of this relaxation. For \(x=y=w=1,z=0\), \(J=5\) on LLRLR and \(J=-1\) on LRRLR, for either \(q\). The \(\varphi\)-based contributions with \(q=0,1\) are respectively \((816,240)\) and \((808,624)\), including the original factorials. Thus the coefficient in the jointly charged \(q=0\) plus four times \(q=1\) expression is at least \(\min(816+4\cdot240,808+4\cdot624)=1776\). This correction keeps the extent to which the one actual \(y\)-edge can be negative in the same state as its actual factorial; no legal placement is discarded.

## One positive affine envelope

Write the true total \(F=28Z_1-3H_1=P+tQ\) by the actual two states of the fifth near name. Formula (1), applied to monomials in \(a,b,c,d\), gives the following common lower bounds. They can be checked by substitution of the listed binary occupancies in (1); they are not signs at any depth vertices. For \(P\), the sole possibly negative coefficient is \(-520acd\), and the following terms are sufficient:
\[
P\ \ge\ 26400+c(4608+360a+984b+724ab-520ad)>0,
\]
since \(b\ge1,d\le4,a\le4\). For \(P+4Q\), the joint lower coefficients, with the single exact bin above, are

| Monomial in \(a,b,c\) | Without \(d\) | With \(d\) |
|---|---:|---:|
| 1 | 31104 | 9768 |
| \(a\) | -840 | 2240 |
| \(b\) | 5472 | 3640 |
| \(ab\) | -1720 | 1776 |
| \(c\) | 6336 | 584 |
| \(ac\) | -1720 | -2760 |
| \(bc\) | 1352 | 252 |
| \(abc\) | 1364 | 736 |

Thus the \(d\)-free part is at least
\[
31104-3360-5632-2176=19936.
\]
Indeed \(b(5472-1720a)\ge-5632\) and \(c(6336-1720a)\ge-2176\). The \(d\)-coefficient is at least \(9768+3640+(2240+1776)a+4(836-2024a)\ge432\): first substitute \(b\ge1\) in its \(c\)-coefficient, then use the true \(c\le4\) since the resulting lower coefficient is negative. Hence \(P+4Q\ge20368\). Since \(F=(1-t/4)P+(t/4)(P+4Q)\) and \(1\le t\le4\), the actual second-book balance is strictly positive. The comparison uses the same signed bill at both ends of one depth multiplier, not an independent positive allowance for each original edge.

The only special bin was the same for both strings. There is no grid of original windows, no separate proof by mixed placements, and no need even for the capacity tightening used by some earlier strings. This shows the last obstruction was not a genuine violation of common repayment: the sufficient lower estimate must keep a real reverse penalty with its factorial in one occupancy bin.
