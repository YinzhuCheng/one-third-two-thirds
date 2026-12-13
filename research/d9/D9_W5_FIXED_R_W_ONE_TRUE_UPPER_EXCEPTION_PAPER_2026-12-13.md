# Width-five pure W: joint reinsertion with one additional v-side point

## Uniform theorem and application boundary

Work in the true two-chain D9 gate. There are fixed real labels \(a,b,u,v,c\) in an ideal, with \(D(u)=D(v)=\{a\}\), \(D(c)=\{b\}\). Every genuine exterior point is above b and either genuinely above u or genuinely above c; no other exterior truncation is imposed. Write \(K=P\setminus U(c)\) for the true complement of the strict successor set of c. There are fixed real labels \(R,W\in K\setminus\{a,b,u,v,c\}\), with \(D(R)=\{a,b,u\}\) and \(D(W)=\{a,b,u,v\}\). The original reference orders \(v<_T R<_T c<_T W\).

Assume all actual K-tail labels other than R,W are above R and incomparable to v, with at most one exception Y. If Y exists, it is truly above v and truly above at least one of R and W. Such a Y is not below R or W since their complete lower sets are specified. The allowed case without Y includes arbitrary true relations among the other K-tail points; it is not limited to identical predecessor masks. Then the following fixed original inverse score is strictly positive on the entire original extension law:
\[
Q=7(3N_{c<R}-Z)+6(3N_{R<v}-Z)+2(3N_{W<c}-Z)>0.
\tag{1}
\]
No point selection depends on a retained word. This absorbs the earlier no-v-tail price into a common price. The condition on actual K, particularly the assertion that at most a single extra true K-tail point succeeds v, is mathematical scope, not a claim that the native source always forces it.

## The real common moment

Fix a true exterior word after reinserting marks in the full exterior (remove only a,b,u,v,c). Let \(\xi\) be the first exterior coordinate and \(U,V,C\) the actual upper caps on u,v,c, with terminal endpoint if necessary. If \(C=\xi\), then \(c<R\) everywhere and the score is at least \(6Z>0\). Else \(U=\xi<C\), both a,b have upper cap \(\xi\), and their normalized density after integrating u,v,c is \((1-a)(1+z-a)(1+t-b)\), with \(z=(V-\xi)/\xi,t=(C-\xi)/\xi\). The actual ordered simplex uses common factor \(\int \xi^5\); its value is the same for each exterior word of the same marked poset. As usual, lower c, v, R and W cutoffs share actual gaps, not artificial independent gap variables.

Let m,n,r,w be the respective numbers of completed gaps from \(\xi\) through the caps of c,v and the actual R,W coordinates. Set \(l=\min(m,r),\,k=\min(m,w),\,M=\min(m,n)\). Then \(n\le w\) since v<W. Write \(G(s)\) for the numerator of \(c\) before an actual cutoff with s initial gaps before C, and \(L=N_{R<v}\). In the common scale these are the exact formulas
\[
\begin{aligned}
40Z&=20/3+8m/3+(2+m)n+M,\\
40G(s)&=20/3+2n+8s/3+ns+\min(n,s),\\
40L&=(m+2)(n-r)_++(M-r)_+ .
\end{aligned}
\]
They follow from the first and mixed moments of the nested gaps, or directly from integrating c-length \(1/2+\min(\mathrm{cutoff},C-\xi)/\xi\) and the v tail-length times \(1/4+t/2\). Since \(N_{W<c}=Z-G(k)\), (1) exactly equals \(Q=21G(l)+18L-6G(k)-9Z\). It is convenient to read the score in units \(40Q\):
\[
40-24m+56l-16k+(12+21l-6k-9m)n
+21\min(n,l)-15M+18[(m+2)(n-r)_++(M-r)_+].
\tag{2}
\]
In particular, at \(r=0\) this is
\[
40-24m-16k+(48+9m-6k)n+3M .
\tag{3}
\]

## Real reinsertion domain and the c-first case

For Y absent, delete R,W from the exterior word. For Y present, delete R,W,Y. Fix a real remaining word \(\theta\), and call \(a_0\) the number of its labels before its first actual c-successor, using all labels if the cap is terminal. These labels belong to the true retained K-tail, hence they are all above R and incomparable to v. Reserve the three true internal incomparables \(a,u,v\) of c; true D9 gives at most six K-tail labels before removing marks. Thus \(a_0\le4\) with two marks, and \(a_0\le3\) with three marks.

Every position before a true first successor and after all true predecessor positions is used for its fixed mark, and every legal same-gap ordering is counted. In particular W and (when present) Y have all first \(a_0+1\) gaps available against \(\theta\) as far as their upper bounds are concerned: their successors are truly above v, whereas the first \(a_0\) retained labels are incomparable to v. W has no lower predecessor in \(\theta\), and Y has a fixed single lower gap d given by its last true retained predecessor. Relations to the other removed names are additional actual inequalities, not independent truncations. If \(a_0\ge1\), R goes in gap 0, since the first actual retained label succeeds R. If Y exists, set \(b_R=[R<Y]\) and \(b_W=[W<Y]\); at least one is 1.

For \(a_0=0\), if at all relevant then \(m\le3\), because only the removed exterior marks can occur before the first true c-successor. We check that each legal return pays when \(C>\xi\), in addition to the already-positive \(C=\xi\) case. If \(r\ge2,m\ge2\), \(40Q\ge40(21G(2)-15Z)\) since \(G(k)\le Z\). In (2) this crude bound is at least \(32+9n+21\min(n,2)-15\min(n,3)>0\); if \(m=1\) then \(G(l)=Z\) instead. If \(r=0\) then \(n\ge1\) since R does not support v. At \(m=3\) all three marks precede the c-cap in one gap, so \(k\le2\); (3) gives at least 2. At \(m\le2\) the same formula is positive for \(1\le m\le2,k\le m,n\ge1\). If \(r=1\), rank n cannot be 1 since R does not support v. At \(m\le2,n=0\), (2) gives at least 16; at \(m\le2,n\ge2\), its constant is at least 16, coefficient of n at least 3, and combined min terms at least \(-9\). At \(m=3,r=1\), all three marks are in the same first gap and the first is W or Y, so \(n=0\). Only the order Y,R,W could make (2) negative, with first Y and \(w=2\); it is disallowed because at least one of \(R<Y,\ W<Y\) is true. This proves the full \(a_0=0\) domain.

## Two marks: Y absent

Assume \(a_0\ge1\), R in gap 0, and write j for the W gap. All initial \(j=0,\ldots,a_0\) are legal. Define
\[
 H_m(q,s)=40-24m-16q+(51+9m-6q)s,\quad
 F_m(q)=H_m(q,q)=40-24m+(35+9m)q-6q^2,\quad A_m=165-39m.
\tag{4}
\]
For \(0\le j\le a_0\), \(m=a_0+2\). At j=0 both same-gap orders contribute \(A_m\) together, using (2) at \((r,w,n)=(0,1,1),(1,0,0)\). At \(1\le j\le a_0\), \(r=0,\,k=n=w=j+1<m\), so the score is \(F_m(j+1)\) by (3). For \(3\le m\le6\) and \(2\le q\le m-1\), \(F_m(q)\) is positive and increases in q. If \(m=5\), \(A_m+F_m(2)\ge26\); if \(m=6\), the two legal j=1,2 pay \(A_m+F_m(2)+F_m(3)=90\). All earlier m have \(A_m>0\). For j beyond \(a_0\), \(r=0,m=a_0+1,k=m,n\ge m\); (3) yields \(40+(11+3m)m>0\). Thus (1) holds without Y.

## Three marks: exact two-strip and early-square accounting

Let \(1\le a_0\le3\), so R sits in gap 0, and put j for W's gap and y for Y's gap. The two real upper slots for W,Y are each at least \(a_0\), so the following rectangles have no artificial omissions. A relation \(W<Y\) discards the region \(j>y\) and keeps just the corresponding order on \(j=y\). A relation \(R<Y\) keeps only that order on \(y=0\).

* **Both late**, \(j,y>a_0\): \(r=0,m=a_0+1,k\le m,n\ge m\). Equation (3) gives \(40+(11+3m)m>0\).
* **Y late**, \(y>a_0,\ j\le a_0\): for any actual fixed y, all \(0\le j\le a_0\) are legal and neither R-Y nor W-Y cuts this row. Here \(m=a_0+2\); the sum is \(A_m+\sum_{q=2}^{a_0+1}F_m(q)>0\) by the two-mark preceding calculation with \(m\le5\).
* **W late**, \(j>a_0,\ y\le a_0\): this strip exists only if \(b_W=0\), so \(b_R=1\). Keep any actual fixed j and sum the true suffix \(d\le y\le a_0\) (empty if d is higher). Here \(r=0,m=a_0+2,k=m,n=y+1\). Equation (3) is \(40-40m+(51+3m)(y+1)\), increasing in y. The average of this true suffix is no smaller than the complete average \(40-40m+(51+3m)(a_0+2)/2\), which is \(10,6,5\) for \(a_0=1,2,3\) respectively.
* **Both early**, \(j,y\le a_0\): \(m=a_0+3\). Group by each true fixed Y-gap, then sum its legal suffix in y. If \(b_W=0\) (so \(b_R=1\)), the complete j-row is
\[
 J_y=A_m+\sum_{q=2}^{y+1}F_m(q)+\sum_{q=y+2}^{a_0+2}H_m(q,y+1).
\tag{5}
\]
Indeed for \(j<y\), the first actual v-cap is W; for \(j>y\), it is Y and W has one extra marked predecessor in its exterior word. At \(j=y\ge1\) both W/Y orders are used; at \(j=y=0\) the three true simultaneous orders are R,W,Y; R,Y,W; W,R,Y. This also gives (5) for y=0. The successive difference in (5) is \(\sum_{q=y+2}^{a_0+2}(51+9m-6q)>0\). Therefore any actual suffix has positive mean if the complete sum is positive. Substitution of (4) in the two arithmetic sums gives \(\sum_{y=0}^{a_0}J_y=66,78,158\) for \(a_0=1,2,3\). These are local quadratic slot sums, not a profile-dependent test.
 
  If \(b_W=1\), the j-row has the lower bound
\[
 J_y^{W}=A_m+\sum_{q=2}^{y+1}F_m(q).
\tag{6}
\]
For y≥1 it is equality; for y=0 with \(b_R=1\) it also is equality. If y=0 and \(b_R=0\), the additional W,Y,R order gives \(152-24m>0\) since \(m\le6\). The sequence (6) increases because \(F_m(q)>0\) for \(2\le q\le a_0+1\), and its complete sums are \(80,128,248\) for \(a_0=1,2,3\), by (4). The same positive suffix principle finishes.

All four groups are disjoint groups of actual completions of the same retained word; no positive same-gap order is reused. The genuine support always includes some legal reinsertion, hence the sum is strictly positive. Summing the common simplex contributions gives (1) on the entire poset.

## Scope for cid357 and the next smallest genuine gap

In exact cid357/r1 the native exposed K-tail has \(R,W\) and two true 39 labels; even if one or two further labels occur, the full K-tail contains at most six labels. If its canonical source excludes any actual K-tail point not above either of the original R,W (a source implication to verify independently), then every actual K-tail point incomparable to v is above R, and every extra v-successor is above R or W. Thus the theorem covers every continuation with at most one extra v-successor beyond W, including all actual continuations with at least three true 39 labels. The residual full-source risk is two extra actual v-successors and only the two fixed 39 labels. The present manuscript does not assign formal source credit or assert that this last risk is impossible.

### Whole-law negative control beyond the stated Y cardinality

With the native cid357-type core and fixed real R=5,W=6,Z1=8,Z2=7, append two actual v-side labels as a chain and three common c-successors. The full predecessor-mask list is
\((0,0,1,1,2,7,15,39,39,47,559,1599,3647,7743)\).
Both 9 and 10 genuinely succeed R,v and are incomparable with W; all later points succeed c and 10. Width five follows from antichain \(\{c,W,7,8,9\}\) and chains \((0,2,5,9,10,11,12,13),(1,4),(3,6),(7),(8)\). Exact incomparability degrees are \((2,3,3,6,9,3,9,9,9,4,4,3,3,3)\). For full true \(Z=31218\) the three signed excesses in (1) are \(246,-1572,-10950\), giving \(Q=-29610\). Counts are from the exact ideal recurrence on the displayed masks. This is a whole-law auxiliary-price failure, not a failure of the balanced-pair result: e.g. \(U(W)=\varnothing\subseteq U(9)\) and \(D(9)\setminus D(W)=\{R\}\). With fixed reference W before 9, these are a true dual good pair by Zaguia [arXiv:1610.00809v3, Definition 1 and Theorem 2](https://arxiv.org/pdf/1610.00809v3). The extra point labels are placed after the literal \(012354867\); any source-normalizer qualification of this full continuation is checked separately.

The signed calculation on the four genuine insertion ranges was independently reviewed. In the final displayed obstruction the actual labels 7 and 8 in fact have identical complete predecessor sets and both have no true successors, so swapping their names in an original extension proves their comparison probability is exactly one half. No formal source obligation is credited just from the partial-domain theorem.
