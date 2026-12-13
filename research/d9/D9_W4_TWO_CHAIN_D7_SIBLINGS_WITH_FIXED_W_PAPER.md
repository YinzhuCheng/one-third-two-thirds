# Width-four two-chain: actual R/S siblings with a pure W support

## The whole structural gate

Use the true two-chain ideal \(\{a,b,u,v,c\}\), with true minima \(a,b\), \(D(u)=D(v)=\{a\}\), \(D(c)=\{b\}\). Write \(K=P\setminus U(c)\) with \(U(c)\) the true strict upset. Every actual K-tail point is above b,u; every other exterior point is above c. Fix real \(R,S,W\in K\) with
\[
D(R)=D(S)=\{a,b,u\},\qquad D(W)=\{a,b,u,v\},
\]
all complete true strict predecessor sets. In particular R,S,W are mutually incomparable and incomparable to c. The original reference has \(v<_T R<_T c<_T S<_T W\), as in native cid148/r6. Assume actual width at most four and actual D9. The result covers **all** extensions of P satisfying this true gate; no hypothesis on the other K-tail points beyond the given two-chain conditions is imposed.

For \(\delta(X<Y)=3N_{X<Y}-Z\) on the original full law, the fixed original four inverses satisfy
\[
5\delta(c<R)+2\delta(R<v)+5\delta(S<c)+3\delta(W<S)>0 .
\tag{1}
\]
This fixes the actual S and W once; it cannot be applied to a source just from existence of some unmarked support above v. No source count is asserted.

## Common signed moment and shared R/S slots

Delete the five inner labels and R,S,W; fix a genuine complete remaining word \(\theta\). Let \(A\) be its number of labels before the first true c-successor (terminal sentinel when absent), and \(t\) the analogous count for v. Let \(h_R,h_W,h_S\) be the true final insertion gaps against \(\theta\) for the three deleted exterior labels. Each insertion has lower gap zero since their complete lower sets were in the deleted five-point ideal. Keep every actual order of names occupying the same gap.

The following are genuine restrictions. The three internal incomparables \(a,u,v\) of c and the R,S,W incomparables imply \(A\le3\). The v-incomparables \(b,c,u,R,S\) give \(t\le4\), and \(t\le h_W\) because every W-successor succeeds v. W has c,R,S as additional actual incomparables, so \(h_W\le6\); S has c,v,W,R, so \(h_S\le5\). When \(A>0\), the first true retained K point must succeed at least one of R,W,S: otherwise together with c,R,S,W it would be a five-antichain. Such a point cannot precede one of the three marks by their complete lower sets. Thus \(\min(h_R,h_W,h_S)=0\) when \(A>0\). This is the actual width-four step, not a deletion of late true names.

For each restored exterior word, let \(\xi\) be its first coordinate. Let m,n be the numbers of completed gaps to the actual caps of c,v, and r,w,s the corresponding numbers to the fixed R,W,S coordinates. In particular \(n\le w\). Use a common outer simplex normalization \(\int \xi^5\) per word. If the c-cap is \(\xi\), then \(c<R\) and \(c<S\) throughout, and the sum in (1) is nonnegative directly. Else the u-cap is \(\xi\); every first exterior name not above c is truly above u,b. The exact inner formulas in this same normalization, with
\(G(k)\) the conditional integrated numerator of c before a cutoff of k initial gaps (\(k\le m\)), and \(L=N_{R<v}\), are
\[
\begin{aligned}
40Z&=20/3+8m/3+(2+m)n+\min(n,m),\\
40G(k)&=20/3+2n+8k/3+nk+\min(n,k),\\
40L&=(m+2)(n-r)_++(\min(n,m)-r)_+.
\end{aligned}
\tag{2}
\]
The nested true gap moments are \(k/5\) and \((kn+\min(k,n))/20\), from integrating the ordered exterior simplex with factor \(\xi^5\); (2) follows by the actual c-length and v-tail integration. For example the normalized \(a,b\) density is \((1-a)(1+z-a)(1+t'-b)\), with \(z=(V-\xi)/\xi,t'=(C-\xi)/\xi\). The conditional v-tail expression for R is \((z-(R-\xi)/\xi)_+(1/4+t'/2)\). All comparisons therefore use the same true measure.

Divide (1) by 3. Its resulting conditional score is
\[
P=5\bigl(G(\min(r,m))-G(\min(s,m))\bigr)+2L+3[W<S]Z.
\tag{3}
\]
When \(C=\xi\), interpret the first difference as zero and use the same nonnegative conclusion. Within the common R/S insertion interval \(0,\ldots,\min(h_R,h_S)\), swap those two fixed names. All other true exterior coordinates (in particular W and the v-cap) remain fixed; their true probabilities for c and mass are unchanged. Therefore the first difference in (3) cancels over this actual symmetric part, leaving the nonnegative other terms. It includes both names with W in gap zero, which yields strictly positive terms with W first. If \(h_R\ge h_S\), every unmatched term has \(r>s\) and is nonnegative. Hence suppose \(h_S>h_R\) so that the unmatched S gap k satisfies \(k>h_R\ge0\).

If \(h_W=0\), W is in gap zero. For an unmatched order with W first, \(n=0,r\ge1,W<S\), and from (2)–(3)
\[
40P\ge100/3-16m/3\ge4/3.
\]
If R is first before W, \(r=0,n=1,W<S\), then \(40P\ge30-16m/3>0\) for \(m\le5\). At \(m=6\) it is still positive: then \(A=3\), all three exterior marks precede the c-cap, and \(k\le3\) forces \(s\le5\); retaining \(\min(s,m)\le5\) in (2) gives positive slack. These cases use no unavailable S mass.

## Zero retained c-prefix

Now let \(A=0\), and allow \(h_W>0\). In the unmatched part S is in gap \(k\ge1\). When R is not in gap zero, either \(C=\xi\), or W is first as the only mark before the c-cap, giving the positive W-first bound just proved. For R in gap zero, group by k and sum W's true slots. At W gap zero the two actual R/W orders, with S later, give total 42 in units \(40P\) by (2), with \(m=2\) and \(\min(s,m)=2\). If W is in gap \(j\ge1\), then \(r=0,m=1,n\ge1\). When \(W<S\) the term is at least \(74/3\), and when \(S<W\) it is \(n-49/3\ge-46/3\). If \(h_W<k\), only the positive orientation occurs. Else there are k good terms (including its tie orientation) and at most \(7-k\) bad terms. Thus this fixed k group is at least \(40k-196/3\). It can be negative only when \(k=1\), then at worst \(-76/3\). But the common R/S piece with both R,S,W in gap zero gives 198 in units \(40P\): the R/S difference cancels, and the two W-first, two W-middle and two W-last orders give this sum by (2). Pay the unique \(k=1\) debt from it and count that group only once. This settles all \(A=0\) words.

## Positive retained c-prefix: one monotonic signed W-row bound

For \(A>0,h_S>h_R,h_W>0\), the width restriction above forces \(h_R=0\). Write B=\(h_W\), H=\(h_S\). R sits in gap zero. For W gap \(j=0,\ldots,B\) and S gap \(k=0,\ldots,H\), put \(m=A+1+[j\le A]+[k\le A]\). With the actual simultaneous order, w and s are their gap numbers plus the counts of other marks before them, and
\[
n=\min\bigl(w,t+1+[j\le t]+[k\le t]\bigr).
\tag{4}
\]
All scores in this section are in units \(40P\).

For \(j,k\ge1\), \(r=0\). If \(W<S\), set \(\alpha=\min(m,k+2)\); because \(n\le w<s\), the two min terms in (3) cancel to give
\[
20+8m-\tfrac{40}{3}\alpha+(10+5(m-\alpha))n .
\tag{5}
\]
If \(S<W\), set \(\beta=\min(m,k+1)\); the score is
\[
-\tfrac{40}{3}\beta+(2m+4-5\beta)n+2\min(n,m)-5\min(n,\beta).
\tag{6}
\]
At a tie j=k keep both orders.

Increment \(t\) by one in (4). For j≤t nothing changes. For j>t, n increments by one, except it increments by two for \(k=t+1,S<W\). This follows by direct comparison of the two actual cutoffs in (4), including the two true tie orientations. At j>t the k=0 group (common R/S orders in slot zero) gains at least \(4(m+2)\), with its own \(m=A+2+[j\le A]\), since its G differences cancel and both L terms have increasing true tail length. Every W-before-S term gains at least 10 from (5). For a bad term define \(L_k=2m+4-5\beta\). If k≤t then \(\min(n,\beta)\) is saturated, giving increase at least \(L_k\). Otherwise the increase is at least \(L_k-3\), since any unit increase in \(\min(n,\beta)\) contributes a unit increase also in \(\min(n,m)\). In the case \(k=t+1,S<W\), the second unit is past saturation and contributes another \(L_k\).

For \(j\le A\), the bad terms have \(k\le j\), \(L_k=2A+5-5k\), whose prefixes through \(k\le A\le3\) are nonnegative. The total adverse min increment is at worst \(-9\) and the one extra \(L_k\) at worst \(-4\). The common k=0 lower gain \(4(A+5)\) is therefore sufficient. For \(j>A\), write \(p=\min(j,H)\), \(q=(H-j+1)_+\). Here
\[
L_k=\begin{cases}2A+3-5k,&k\le A,\\1-3A,&k>A.\end{cases}
\]
Consequently the whole W row gains at least
\[
4(A+4)+\sum_{k=1}^p L_k-3(p-t)_++[t+1\le p]L_{t+1}+10q .
\tag{7}
\]
The two terms containing t have sum at least \(-3p\): for \(t+1\le A\) this follows from \(2A-2-2t\ge0\); for \(t\ge A\) from \(3t+1-3A\ge0\); if \(t+1>p\) it is immediate. For \(p\le A\), the L prefix is at least \(A(1-A)/2\ge-3\). If \(p\ge A\), (7) is bounded below by
\[
4(A+4)+A(1-A)/2+(p-A)(1-3A)-3p+10q .
\]
For \(A=1,2,3\) the part without q is, respectively, \(22-5p,\ 33-8p,\ 49-11p\). Since \(p\le5\), this is positive for \(p\le4\); for \(p=5,j=5\) we have q=1 and it is positive. The sole possible negative increment is \(j=6,H=5\), bounded below by \(-7\). The j=0 row does not change with t, since W already appears before the first retained name. At most four increments occur. Hence the entire score is bounded below by its value at \(t=0\) minus 28. This deduction does not insert v beyond an actual cap; the zero value is an algebraic compare-and-bound on the entire same slot sum.

## Exact row sum at the lower parameter, no configuration or source scan

At t=0, the j=k=0 group contributes \(198+35A\). One way to see this is to sum over W first, W middle, W last while exchanging the two R/S positions. With \(m=A+3\) the contributing W-before-S Z quantities sum to \(69+27m\), and the L terms to \(8m+24\). For \(j=0,k\ge1\), put \(m=A+2+[k\le A]\) and \(\alpha=\min(m,k+2)\); the W-first and R-first orders have sum
\[
C(m,\alpha)=190/3+21m-95\alpha/3 .
\]
For \(j\ge1,k=0\) the two R/S orders contribute \(6m+18\) with \(m=A+2+[j\le A]\). Finally at \(j,k\ge1\) we have \(n=1\) and \(m=A+1+[j\le A]+[k\le A]\); the two directional contributions from (5)–(6) are
\[
G(m,k)=30+13m-\tfrac{55}{3}\min(m,k+2)\quad(j\le k),\qquad
B(m,k)=2m+1-\tfrac{55}{3}\min(m,k+1)\quad(j\ge k).
\tag{8}
\]
These four formulas give the baseline sum exactly.

For fixed H, the W-row values for \(j=1,\ldots,A\) and for \(j=A+1,\ldots,6\) are nonincreasing separately: increasing j in one band drops \(G\) at k=j and adds \(B\) at k=j+1, when those slots exist. The former is positive and the latter negative (its k is at least 2). To check positivity of both baseline C and G, use the displayed caps: at m=6 one has A=3 and k≤3 (and j≤3 for G), so the relevant min is at most 5. When m≤5 the bound by m suffices. Thus each band's prefix sum is concave; it suffices to lower-bound the endpoint sums B=0,A,6. This use of endpoint values is just a lower bound for the actual shorter numeric prefix, not a claim that any unavailable W slot participates.

At B=0, each added C is positive, giving at least \(198+35A\). At B=A the base value for H=0 is positive and greater than that minimum. For \(k\le A\), its added S-column is \(C+kG+(A-k+1)B\) at \(m=A+3\), with C's \(\alpha=k+2\). It is affine decreasing in k, slope \(-(22A+19)/3\); at \(k=A\) the values for A=1,2,3 are \(155/3,41,59/3\), all positive by (8). For \(k>A\), the added column is \(C+A G\) with \(m=A+2\) and saturated min, also positive. This deals with B=A.

At B=6, begin at \(378+77A\) for H=0. For \(1\le k\le A\), its column is the previous early column plus \((6-A)B(A+2,k)\), affine decreasing. Thus the minimum until H=A is at H=0 or H=A. For \(k>A\) its column is
\[
C(A+2,A+2)+A G(A+2,k)+(k-A)G(A+1,k)+(7-k)B(A+1,k),
\]
all min terms saturated. It increases by \(29+11(A+1)\) per unit of k. The resulting minimum is recorded below; these are arithmetic values of the one affine column sum, not per-poset checks.
\[
\begin{array}{c|c|c|c|c}
 A&\text{value at }H=A&\text{column at }k=A+1&\text{minimizing }H&\text{minimum}\\\hline
1&1075/3&-281/3&3&222\\
2&1021/3&-140&5&319/3\\
3&357&-493/3&5&304/3
\end{array}
\]
Thus the baseline is at least \(304/3>28\). The genuine \(t\)-dependent whole slot sum is strictly positive. This completes (1) in the original full extension law. The exchange and grouped rows use distinct actual reinsertions; a partially retained c-prefix was never taken as the real K.

## Width-four diagnostic and proof/integration limits

Width four itself does not rescue the old \(10\delta(c<R)+\delta(R<v)+2\delta(W<c)\) price. As an exact native-literal continuation diagnostic, use the full zero-based masks
\((0,0,1,1,2,7,7,15,71,327,839)\) and literal \(01236457\) followed by 8,9,10, with \(R=6,S=5,W=7\). The new names form a true private R chain. Incomparability degrees are \((2,3,3,8,9,7,4,6,4,4,4)\). The antichain \(\{4,5,6,7\}\) and chains \((0,2,6,8,9,10),(1,4),(3,7),(5)\) establish width four. Exact \(Z=4065\) and the three inverse excesses in the old price are \(-438,1605,30\), giving \(-2715\). The native R/S sibling gate instead holds and the four-inverse theorem applies; the old price failure is not a target failure. The structural proof was independently checked. An independent exact source audit identifies one canonical obligation in the current width-four residual, with both original aliases: cid148/r6 `01236457` fixes R=6,S=5,W=7, and cid148/r14 `01235467` fixes R=5,S=6,W=7. Both have full marked masks `(0,0,1,1,2,7,7,15)`, mode 0. The other obligations in the broader 172-key family are not claimed.
