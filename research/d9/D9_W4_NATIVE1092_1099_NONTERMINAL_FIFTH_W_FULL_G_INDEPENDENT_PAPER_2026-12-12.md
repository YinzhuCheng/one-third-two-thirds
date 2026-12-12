# Native #1092/#1099: W above the whole roof and the moving G independent of D,F

Use the exact genuine marked ideal and exterior setup of the previous W-full moving-G manuscript: native two roof chains \(A=(r,6,8,10),B=(s,7,9)\) with \(A_c<B_3\), \(c=1,2\); real \(K_1<K_2\) roof-free and both incomparable to u; exactly five nonK \(W,D,F,G,X\); \(W\parallel K_2\) and D,F,G,X truly above \(K_2\); \(X>D,F,10\), \(X\parallel G,W\), W truly above the entire roof and \(W\parallel G\). Assume here that **neither D nor F truly precedes G**; by transitivity through X, G cannot precede either of them either. Thus G is genuinely independent of D,F,X,W. W is also independent of D,F,X. Original width four and D9 are retained. We use the same original fixed \(15Q+2V\) applied to \(q=[u\prec b],v_0=[v\prec u]\), or exhibit a fixed pair directly. Nonnegative scoring alone rules out simultaneous strict \(2/3\) in the two original directions; the usual majority premise converts it to a balance statement.

## 1. The one added order and the same W-slot accounting

Fix an actual D/F relative order and call its names D,F in that order. Physical roof cutoffs for \(D,F,X\) use true effective \(x\le y\le u\). By D9 X succeeds literal roof7 as well as 10, so \(I_X\) contains the six roof names other than 9 and \(u=7\) except for \(u=6\) when X truly omits 9 and it is the actual last roof name. Let \(g\) be G's true earliest roof gap; unlike the preceding m≥1 problem, it need not be at least x. Set \(z=\max(u,g)\), \(v'=\max(y,g)\). At gap7 insert W in exactly \(1+n_7\) places among the other four words, correcting its unique first placement when all four are at gap7 from \(S(7)\) to \(H(7,7)\), as in the proved m≥1 manuscript. The one true D/F/X order yields exactly the four G placements, including G first:
\[
\begin{split}
P_0(x,y,u,g)
={}&C(x,y,u,z)+C(x,y,v',z)\\
 &+C(x,\max(x,g),v',z)+C(g,\max(g,x),v',z).
\end{split}
\tag{1}
\]
Here the primitive from that manuscript, with \(B_a(k)=\sum_{d=a}^kS(d)\), \(M_{a,b}(l)=\sum_{k=b}^l B_a(k)\), is
\[
C(a,b,c',z)=(2+[z=6])\sum_{k=c'}^6 M_{a,b}(k)
  +3M_{a,b}(6)+4B_a(6)+118-19\epsilon,
\tag{2}
\]
where \(\epsilon=[W\parallel K_1]\), and \(S=(-36,-18,5,27,42,44,27)\). Exact named orders in tied gaps are retained, while true positive b-slot insertions contribute nonnegative excesses as before. Set \(\epsilon=1\) to get a uniform lower bound; the actual scores decrease by the same per-order constant, never a normalization.

When \(x\ge2\), the three D-first orders have \(C>0\) as previously proved, and their sum already pays any G-first debt. If \(g\ge2\), G-first is positive as well. For \(g=1\), write its second cutoff \(b=x\). If \(b\ge4\), every suffix ending at 6 of \(M_{1,b}\) is nonnegative, from \(B_1=(-36,-54,-49,-22,20,64,91)\), and the G-first score is positive. For \(b=2,3\), (2) and these consecutive-suffix sums give the G-first lower bounds, respectively, \((-1052,-80)\) at \(z=6\), and \((-624,78)\) at \(z=7\). For example \(M_{1,2}(2..6)=(-54,-103,-125,-105,-41)\) hence its minimum suffix sum is \(-428\). If \(x=2\), each D-first state is at least \(4B_2(6)+99=499\) since all other terms in (2) are nonnegative. If \(x=3\), each is at least 99. This pays the listed G-first liabilities without a different comparison. Thus if D's true roof ideal has two or more names, the actual \(x\ge2\) makes the whole original fixed D/F order class positive in every true roof word.

## 2. Proved cutoff endpoints for an independent G

Fix \(x,u\), and suppose \(u=6\) or7, \(y\in[y_0,u]\). For \(g\in[g_0,u]\), the minimum of (1) is at the four rectangular endpoints \(\{y_0,u\}\times\{g_0,u\}\). If \(u=6,g=7\) is actually possible, use this separate endpoint for g and the two y endpoints. A truly fixed cutoff is not varied. We prove this endpoint property for the **same four orders together**.

**Removing an actual F layer at \(k<u\).** D occurs at some \(d\in[x,k]\), X at 6 or7 as allowed, and G can appear at any \(t\ge g\). Put \(\lambda=2,\kappa=6\) for \(u=7\), or \(\lambda=3,\kappa=8+[g\le6]\) for \(u=6\). Then the signed removed layer is
\[
 L_F(k)=\sum_{d=x}^k\left\{\lambda\sum_{t=g}^6S(\min(d,t))
 +\bigl(\lambda[d\ge g]+\lambda[k\ge g]+\kappa\bigr)S(d)\right\}.
\tag{3}
\]
For \(t<7\), G can share D or F as a second labeled order in each case (if both, retain all three named insertions). For X at6 there is also a possible true G/X collision at6. G at7 and the optional X at7 give the ordinary W placement counts (two W locations if only G there; three with X), with the two named G/X orders when both share 7. These yield the displayed \(\kappa\). Because \(d\le k<u\), no W-first correction occurs. The sum of \(S(\min(d,t))\) is \((7-g)S(d)\) for \(d\le g\), and \(B_g(d-1)+(7-d)S(d)\) for \(d>g\) (the g7 case is just a positive multiple of \(B_x(k)\)). Before \(k=g\), the sign is that of \(B_x(k)\). At \(k=g\) the weight changes by positive scaling and an extra positive multiple of \(S(g)\); a previously positive prefix cannot become negative because it implies \(g\ge3\). Afterwards each added term is negative at d=1,2, can be negative at d=3 only if g=1, and is positive for d≥4. Indeed at d3, \(g=1\) gives \(-18\) or \(-27\) in (3); g≥2 gives nonnegative. At d4, \(B_1(3)+3S(4)=32>0\), and the expression \(B_1(d-1)+(7-d)S(d)\) stays positive through d6. If g1 gave the negative possible d3 step, the prior part up through d2 could not have been positive. Thus (3) has at most one change from negative to positive.

**Removing an actual G layer at \(k<u\).** Now D runs through \(d=x,\dots,7\) and F can occur later than G. Define
\[
\alpha(d)=
\begin{cases}
17-2\max(d,y),&d\le6,\ u=7,\\
24-3\max(d,y),&d\le6,\ u=6,\\
4,&d=7.
\end{cases}
\]
After both F and X are summed with the actual W placement count, the exact removed layer is
\[
L_G(k)=\sum_{d=x}^7\alpha(d)S(\min(d,k))
+[k\ge x]\alpha(k)S(k)+\lambda[k\ge y]B_x(k).
\tag{4}
\]
The extra two terms are the actual G/D and G/F same-gap insertion options. G and X cannot share this removed gap \(k<u\). At \(k=1,2\) the expression is negative; k3 can have either sign. At \(k\ge4\) it is strictly positive. For the last assertion, if \(x\ge3\) all terms written as the sum of labeled gap events are positive. For \(x=2\), including \(x=1\) would only add a negative first-gap contribution, so only the lower \(x=1\) need be checked. As y increases within \(1,\dots,k\), consecutive changes before y reaches k are \(-\lambda B_1(y)\), because the shared G/F term is still available and \(\alpha(k)\) stays fixed. This has one crossing from positive to negative, hence the minimum is at y1 or y=k. For \(y\in[k+1,u]\), the extra G/F term is zero, \(\alpha(k)\) also changes, and successive differences are \(-\lambda(\sum_{d=1}^y S(\min(d,k))+S(k))\). These are nonincreasing, so the minimum is at y=k+1 or u. At the indicated four scalar boundary indices, substituting into (4) gives:
\[
\begin{array}{c|c|rrrr}
u&k&1&k&k+1&u\\\hline
6&4&90&507&558&462\\
6&5&555&1038&792&792\\
7&4&155&433&467&285\\
7&5&530&852&688&480\\
7&6&562&844&500&500
\end{array}
\]
All are positive, proving the layer-crossing statement for (4) without a configuration scan. Raising y or g subtracts its corresponding removed layer; in either variable the signed total first increases then decreases, so the minimum on any allowed interval is at an endpoint. This proves the rectangular assertion.

## 3. Genuine rank witnesses and the remaining small exceptions

Now the only unproved case has D's true roof ideal a singleton genuine root \(\tau\), hence \(x=\mathrm{pos}(\tau)\) on every actual roof word. Choose two potential witnesses: the other roof root (index 1) and the next actual name on \(\tau\)'s roof chain (index 2, therefore 6 when \(\tau=r\) and 7 when \(\tau=s\)). For F and G choose an actual witness independently if the ideal differs from \(\{\tau\}\); it must contain at least one of these two. Index 0 means its ideal is exactly \(\{\tau\}\), hence the corresponding cutoff is \(y=x\) or \(g=x\). A nonzero F witness gives lower \(y_0=\max(x,\operatorname{pos}(\text{witness}))\); a nonzero G witness gives \(g_0=\operatorname{pos}(\text{witness})\), **not** necessarily at least x. Their upper endpoint is u, with the possible additional g=7 when \(u=6\). Keep each witness choice fixed through all actual roof words.

The signed sum of these endpoint floors is computed by marked rank multiplicities, not by changing a comparison or checking orientations of full roof words:
* For \(\tau=r\), keep ranks \((i,j,k,l)\) of \((r,6,s,9)\). The known two-chain formula is \(\mathcal N(i,j,k,l)\) from the previous m≥1 manuscript: the remaining three positions include B2 and two A labels after j. Count B2 candidates between k and l that leave both remaining ranks after j; enforce \(i<j,k<l,l>i\) (#1092) or \(l>j\) (#1099). Aggregate over l for the same indicator \(l=7\), since the score depends on l only for whether \(u=6\).
* For \(\tau=s\), keep ranks \((i,j,k)\) of \((r,s,7)\), with \(j<k\) and distinct ranks. Let \(T=[7]\setminus\{i,j,k\}\). A roof continuation exists only if \(i<\min T\). Its exact multiplicity is \(\#\{l\in T:l>k,\ c=1\text{ or }l>\min T\}\): choose actual B3=9 at l, then the other three residual ranks are A2,A3,A4 in order. The actual-last-9 multiplicity counts only \(l=7\) when it is in this set. Again aggregate by that indicator before multiplying the same endpoint floor.
In each case the ordinary multiplicity summed over the true ranks is 34 or31. A rank's lower score is obtained from (1)–(2) at the endpoints proved in Section 2, with the true \(u=6\) determined by the missing actual 9 and its last-rank indicator. The smallest signed totals after summing **one fixed pair of witnesses at a time** are:
\[
\begin{array}{c|c|rr}
 \text{native}&I_X&\tau=r&\tau=s\\\hline
1092&\text{full}&9528&31994\\
1092&\text{omits9}&5853&44576\\
1099&\text{full}&2242&33092\\
1099&\text{omits9}&4861&41692
\end{array}
\tag{5}
\]
The r columns omit the two cases treated below, not unidentified roof words. For reproduction, the nine \((F,G)\) witness-pair sums in the r column, in row-major order 0,1,2, are
\[
\begin{array}{c|c|r}
1092&\text{full}&(5296,39544,39544,9528,36088,43836,9528,43836,36088)\\
1092&\text{omits9}&(-11489,35570,33568,8773,38580,48067,5853,46895,35838)\\
1099&\text{full}&(-2996,34380,33226,5616,32556,39510,2242,39264,31516)\\
1099&\text{omits9}&(-19781,30406,27250,4861,35048,43741,-1433,42323,31266).
\end{array}
\]
This is one marked-rank moment calculation per witness shape, over a fixed two-chain roof law.

**True all-singleton exception \((0,0),\tau=r\).** In fact three same-singleton true roof ideals allow a fixed pair independently of the root chosen. If \(D\parallel F\), pair D,G: true predecessor sets coincide and D's only extra successor is X. In one direction swap; in the other, swap unless X is between, in which case rotate \(D,X,G\to G,D,X\). If \(D<F\), pair F,G. They differ by one actual predecessor D of F and one actual successor X of F. From \(F\prec G\) swap if X is not between, or rotate \(F,X,G\to G,F,X\). From \(G\prec F\) swap if D is not between, or rotate \(G,D,F\to D,F,G\). G is maximal and D's predecessors are common to F/G, so all moves are legal; X is maximal; every named move is injective in its own domain. These are fixed original pairs and work on every original extension, not just one roof order. We do not use the negative scores in the all-singleton cases.

**The remaining negative coarse witness row.** In #1099 with \(I_X\) omitting9, \(\tau=r\), \(G\)'s true ideal is \(\{r\}\) and F's witness is 6. Choose the s witness whenever present, so here F truly omits s. Consequently its true roof ideal is an A-prefix of length at least two, with no B names. If it is exactly \(\{r,6\}\), retain \(y=\mathrm{pos}(6)\) instead of either endpoint; (1)–(2) using the actual rank count above then gives 21754. Otherwise retain witness literal 8, exactly: \(y\ge\mathrm{pos}(8)\), giving the certified endpoint sum 43123. For reproduction of the latter two-mark count, fix ranks \(i,k\) of \(r,8\); every choice of A2 rank \(j\) and A4 rank \(l\) satisfying \(i<j<k<l\) gives the unique complementary B-rank order provided \(\max([7]\setminus\{i,j,k,l\})>j\) (the actual native cross condition); count the true last-9 indicator by whether that maximum is 7. Sum the multiplicities for each marked rank pair and indicator before applying its two endpoint values. No per-roof sign test is used. The conservative \(-1433\) is an artifact of discarding the true F rank in this profile, not a full-poset counterexample.

All genuine m=0 cases of this outer gate are now closed: if no direct fixed pair applies, sum the same positive \(15Q+2V\) over actual D/F order classes. The lower witness arithmetic outside the direct cases is strictly positive with minimum 2242. Neither X omitting actual 10 nor W not truly above the entire roof is covered; no change in formal key coverage follows until the original entrances are exhausted.

## Independent review

All four genuine G orders, early-layer bounds, same-W weighting, nine rank-witness reserves and the two #1099 refinements were independently checked. The separate two-way rotation is for a fixed pair on the original poset and does not assume comparison symmetry. No whole native key is credited.
