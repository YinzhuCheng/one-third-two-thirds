# Native #1092/#1099: a genuine fourth successor, with the named W in the first three

This proof concerns the original 085 phase-0 native records[1092], [1099] (zero-based), with exact lower-ideal masks \((0,0,1,1,7,7,23,39,87,183,343)\) and \((0,0,1,1,7,7,23,39,87,247,343)\). Let \(P\) have width 4 and maximum incomparable degree at most 9. The true roof comprises chains \(r,6,8,10\) and \(s,7,9\); the true cross relation is respectively \(r<9\) or \(6<9\). The original names for the other four marked elements are \(a,b,u,v\). The fixed two inverse events are \(q=[u\prec b]\), \(v_0=[v\prec u]\) in the uniformly counted original extensions. The entire proof keeps the same score \(8Q_q+V\), where the raw excesses are \(Q_q=3N_q-Z,\ V=3N_{v_0}-Z\).

Assume the actual exterior elements incomparable to the entire roof form a two-element chain \(K_1<K_2\), both incomparable to \(u\). There is exactly one additional exterior \(W\) incomparable to \(K_2\), since the latter already uses eight incomparable places (roof and \(u\)); every other nonK actually succeeds \(K_2\). Count exactly four variable nonK names, with \(W\) among the first three and \(G\), an actual successor of \(K_2\), fourth. Fix this actual \(G\) and the true relative order \(D\prec F\) of the other two successors of \(K_2\). We prescribe \(W\parallel_P D,F\), so all three genuine positions of \(W\) among \(D,F\) belong to the same block. Neither \(W\) fourth nor a deleted-and-reinserted \(W\) is included. A genuine common suffix after all the retained points can be removed when its deletion/appending is an exact bijection; it contributes its own extension multiplicity, not a condition on which block to score. For the four literal nonK names the stated conditional domain is partitioned exactly by that actual \(G\), the \(D,F\) order, and the true roof word. These are genuine unnormalized counts; no comparisons are reselected.

## The true carrier in the same fourth-name frontier

The marked point \(v\) is saturated by the ideal, hence below every exterior point. The roots restore as follows, temporarily holding \(b\) in its actual zero slot. If \(t\) is the number of initial roof points and \(U\) is the number of true positive \(u\)-slots, the raw root contributions are \(Q_q=1-3U,\ V=4-3t+6U\). At the four-root zero slot there are eight orders, three counting \(q\) and four counting \(v_0\). Each positive \(v\)-slot contributes three orders with one \(q\) and no \(v_0\); each positive \(u\)-slot has three orders with no \(q\) and three \(v_0\). A genuine positive \(b\)-slot later adds nonnegative excesses: with \(u\) zero it adds \((4,1)\), and an earlier/same/later genuinely positive \(u\)-slot adds \((2,2),(1,4),(-1,2)\). There are at most two positive \(u\)-slots. Thus it suffices to keep the same true \(b\)-zero score.

Use
\[
 S(n)=(n+2)(-n^2+11n-24)/2,\quad
 L(n)=(12-3n/2)(n+1)-18,\quad J(n)=12-3n,\quad
 B_h(k)=\sum_{d=h}^kS(d).
\]
These are the signed totals, from \(12-3t-18U\), for both K before a first nonK at gap \(n\), for only \(K_1\) early with a specified late \(K_2\) slot, and for a specified late pair. In a common slot their actual chain order is unique. If \(W\) is at \(j\) and comes before \(D\) at \(d\ge j\), the genuine sum is
\[
 H(j,d)=S(j)+(d-j+1)L(j)+\epsilon\binom{d-j+2}{2}J(j),
 \qquad\epsilon=[W\parallel_P K_1].
\]
The \(d-j+1\) late \(K_2\) slots stop at its true first successor \(D\). A late pair is possible precisely for \(\epsilon=1\). If \(D\) comes before \(W\), both K are before \(D\) and its sum is \(S(d)\).

For the fixed true roof word let \(h\) be the actual first gap of \(D\), \(f\) the maximum of the actual first gaps of \(D,F\), \(w\) the actual first gap of \(W\), and \(g\) the actual first gap of \(G\). They are all at least 1. On the **same last gap \(k\) of the three names \(W,D,F\)**, the exact signed total is zero if \(k<\max(f,w)\), and otherwise
\[
 A_{h,f,w,\epsilon}(k)=
 \underbrace{\sum_{b=f}^k B_h(b)}_{D,F,W}
 +\underbrace{\sum_{j=w}^k B_h(j)}_{D,W,F}
 +\underbrace{\sum_{j=w}^k\sum_{d=\max(h,j)}^k H(j,d)}_{W,D,F}. \tag{1}
\]
All actual orders in a common gap are already fixed as shown; no additional factorial or independent reuse of those slots is available. Since \(G\) is after those same three names in every branch, its genuine common multiplicity is exactly
\[
 c_g(k)=8-\max(k,g),\qquad
 T=\sum_{k=1}^7 c_g(k)A_{h,f,w,\epsilon}(k). \tag{2}
\]
For example a true predecessor relation from one of those three into \(G\) only asks it to occur later, which is already imposed, even in a common gap. The roof is a lower ideal, so there are no other roof upper cutoffs to ignore. Put \(\rho_g(k)=c_g(k)/(8-k)\), a positive nondecreasing function of \(k\). A sequence with nonpositive early terms and nonnegative later terms that pays against \(8-k\) still pays against \(c_g(k)\), by comparing each multiplier to its value at the sign boundary. We will use this only after taking the **same** signed total (1).

## Small scalar guard, before using the actual roof-word capacities

The entries of \(S(1),\ldots,S(7)\) are \((-21,-12,0,12,21,24,18)\), and \(B_1=(-21,-33,-33,-21,0,24,42)\). When \(h\ge3\), all \(B_h\) are nonnegative. In the W-first term \(H(j,d)\) is then nonnegative for \(j\ge2\), and at \(j=1,\epsilon=1\) it is positive. If \(w=1,\epsilon=0\), combine genuine \(j=1,2\) in the third part of (1). Their column sum at any \(d\ge h\) is \(12d-42\), nonnegative except \(-6\) at \(d=3\). At \(k\ge h=3\) the actual \(j=d=3\) term is at least 12 and pays it. Thus \(h\ge3\) is termwise. When \(h=2\), removing \(d=1\) from \(h=1\) removes only negative \(S(1)\) and possibly negative \(H(1,1)\), so the \(h=1\) envelope applies, except that \(f\ge2\). The three \(h=2\) parameter sets that need this improvement explicitly, \((f,w,\epsilon)=(2,1,0),(2,2,0),(3,1,0)\), give the following exact entries on \(k=1,\ldots,7\), respectively:
\[
 (0,-42,-60,-6,156,438,816),\
 (0,-27,-33,30,198,483,861),\
 (0,0,-48,6,168,450,828).
\]
Their one-change base sums against \(8-k\) are respectively 1584,2214,2016. These are applications of (1), not an audit of posets.

For clarity the \(h=1\) guard can be verified with just the following one-variable envelopes. When raising \(f\le4\), the retained entries gain \(-\sum B_1(b)\) over the omitted early \(b\) (a nonnegative correction), and entries below \(f\) vanish. Use the listed first \(f\) in each row. Below each row gives the entries from the first displayed nonzero gap through 7; omitted earlier entries are zero. The last column is the linear sum against \(8-k\).
\[
\begin{array}{c|c|c|r}
 \epsilon,w & \text{first }f & \text{entries} & \text{sum}\\\hline
 0,1&4&(-105,15,255,591)_{4:7}&726\\
 0,2&3&(-84,-63,63,306,642)_{3:7}&771\\
 0,3&2&(-87,-81,21,231,525)_{3:7}&291\\
 0,4&1&(-105,-39,123,357)_{4:7}&66\\
 0,5&1&(-78,36,210)_{5:7}&48\\
 0,6&1&(-33,93)_{6:7}&27\\
 0,7&1&(12)_{7:7}&12\\
 1,1&1&(-51,-102,-87,60,390,924,1638)_{1:7}&3492\\
 1,2&1&(-84,-111,-45,156,504,966)_{2:7}&1203\\
 1,3&1&(-105,-90,27,252,546)_{3:7}&246\\
 1,4&2&(-84,-21,126,315)_{4:7}&168\\
 1,5&2&(-60,39,168)_{5:7}&66\\
 1,6&2&(-18,81)_{6:7}&45\\
 1,7&1&(3)_{7:7}&3
\end{array}
\]
These values can be computed without iterating over any extension, using (1), or equivalently its increment for \(k>\max(f,w)\):
\[
 A(k)-A(k-1)=2B_1(k)+\sum_{j=w}^{k}H(j,k).
\]
All rows have one sign change, and the further increases of \(f\) up to 4 delete only nonpositive or zero entries of the row. For \(f\ge5\), every entry of (1) is nonnegative: its W-last term only sums \(B_1(b)\ge0\). In the W-middle/first terms with \(k\ge5\), \(B_1(j)+\sum_{d=j}^kH(j,d)\ge0\) for every \(j\ge2\): near j2,3,4 the k5 lower values are 9,39,39 and later increments are nonnegative, while \(j\ge5\) is immediate. For \(j=1,\epsilon=1\) it is nonnegative directly; if \(j=1,\epsilon=0\) its k5,6,7 losses (81,84,84) are paid respectively by the actual j2,3,4, by j2,3, and by j2 alone. When h2 these lower bounds only improve. This gives the whole scalar guard via one signed polynomial and fixed integer coefficients. The structural cases left are exactly among \(h=1\) and the columns below the displayed first \(f\); no assertion that their arbitrary carrier choices pay is made.

## The true \(7\)-budget and the three-word exchange for \(\epsilon=0\)

Original roof label \(7\) has exactly four available outside incomparable places in both source ideals. Two are the genuine \(K\) labels. Thus out of \(W,D,F,G\) at least two genuinely succeed \(7\). All remaining \(\epsilon=0\) cases have \(h=1\), hence \(D\)'s true roof predecessor set is the single actual root at the first position. They are:
(i) \(w=1,\ f\le3\);
(ii) \(f=1,\ w=2,3\);
(iii) \(f=w=2\).
In (i) \(D,W\) both genuinely require the same sole first root, and neither succeeds \(7\); hence \(F,G>_P7\). In particular \(f\ge2\) and \(\operatorname{rank}(7)\le3\). In (ii) \(D,F\) have the same sole first root, so \(W,G>_P7\). In (iii) if \(7\) were absent from the first two, none of \(D,F,W\) could succeed it, violating the budget. Hence \(7\) is second, with both \(F,W\) requiring it as their actual second roof predecessor. These are facts about actual predecessor sets, not merely observed sampled ranks.

When \(7\) is at roof rank2 or3 the first three actual roof labels are exactly \(r,s,7\). In particular if rank2 then the third must be \(r\): the first label was \(s\), and \(9\) cannot precede \(r\) in either ideal. Holding the remaining true roof suffix \((6,8,9,10)\) in its actual retained order, the three possible prefix substitutions are
\[
   L=(s,7,r),\quad M=(s,r,7),\quad R=(r,s,7).
\]
All are actually legal. They preserve \(s<7\), both original chains, and the true cross condition \(r<9\) or \(6<9\), because 9 remains in the same suffix after both roots and the retained 6. They define disjoint classes indexed by that literal suffix among the roof words whose first three are this set. They do not replace their different subsequent insertion counts by equal totals.

Within such a class, the actual \(g\) of the fourth successor is either the same rank ≥4 (when it has an actual predecessor in the common suffix), or always ≤3. Therefore the true carriers \(c_g(k)\) are **identical for \(k\ge3\)**. For \(k<3\), they need not agree: each is at most \((8-k)\rho(5)\), because \(\rho_g(k)\) is nondecreasing and the genuine \(\rho_g(5)\) is the same \(\rho(5)\) for all three words. This allows a conservative bound on the sum of the early debts without equating their mass. In the classes below \(k=1\) contributes zero, and at \(k=2\) every component is nonpositive. We can therefore use the combined early debit against that common upper carrier. For \(k\ge3\), sum each signed column first, then compare the shared \(\rho_g(k)\) against \(\rho(5)\) (nonpositive columns up to \(4\), nonnegative from \(5\)). The resulting lower bounds are given as positive multiples of \(\rho(5)\).

**Case (i).** If the sole predecessor of \(D,W\) is \(s\), the two source prefixes are \(L,M\); \(R\) pays at \(h=w=2,f=3\). The worst \(L\) uses \(f=2\), since if \(F\) also requires \(r\), \(f\) rises to3 and only deletes a negative \(k=2\) contribution and improves the retained negative-prefix sum. The \(M\) value is \(h=w=1,f=3\). Substituting these three readings into (1) gives the combined envelope on \(k=2,\ldots,7\)
\[
 (-123,-354,-267,141,906,1956).
\]
Its genuine combined lower bound is \(615\rho(5)\). If the sole predecessor is \(r\), only \(R\) can owe, with \(h=w=1,f=3\). The \(M\) reading has \(h=w=2,f=3\), and \(L\) has \(h\ge3\), so is nonnegative by the first guard. The combined \(R,M\) entries on \(k=3,\ldots,7\) are \((-171,-96,192,717,1431)\), giving \(2202\rho(5)\).

**Case (ii).** If the sole predecessor of \(D,F\) is \(s\), the \(L\) reading has \(w=2\) or3, \(M\) has \(w=3\), and \(R\) has \(h=f=2,w=3\). For \(L\) use the pointwise lower of its two actual expressions (rather than assuming one is universally worse). On \(k=2,\ldots,7\) the resulting joint envelope is \((-90,-270,-195,168,840,1764)\), giving \(1278\rho(5)\). If the sole predecessor is \(r\), \(R\) has \(w=3\), \(M\) has \(h=f=2,w=3\), and \(L\) is nonnegative (\(h\ge3\)). Their \(R,M\) entries on \(k=3,\ldots,7\) are \((-132,-78,168,630,1260)\), giving \(2052\rho(5)\).

**Case (iii).** The only possibly owing prefix is \(L\), with actual \(D\) requiring \(s\), and actual \(F,W\) requiring \(7\). Its \(R\) partner has \(h=2,f=w=3\). Their joint entries on \(k=2,\ldots,7\) are \((-69,-129,-60,210,705,1377)\), giving \(2118\rho(5)\). The \(M\) prefix has \(h=1,f=w=3\) and the first scalar guard already pays it.

The predicates assigning these cases use actual predecessor sets and so are unchanged across a three-word class: \(D,W\) sharing a sole root with \(F>7\), versus \(D,F\) sharing one with \(W>7\), versus \(D\) at \(s\) and \(F,W>7\). There is therefore no overlap of the charged donor within a class. Classes with no genuine debt are left as already proved, and no deficit or supply is transmitted between distinct fixed suffixes.

## The earlier-root exchange with the same five other roof names for \(\epsilon=1\)

The only potentially owing cases here have \(h=f=1\) and \(w=4,5,6\). In particular \(D,F\) genuinely have exactly the same single roof predecessor, say \(R_0\in\{r,s\}\), fixed by the original actual poset. Accordingly the other root \(R_1\) is not first in those words. With \(f=1\) the three signed sequences from (1) are respectively \((-105,-42,105,294)_{4:7},(-81,18,147)_{5:7},(-39,60)_{6:7}\). They have a single change from negative to positive. Their deficits against any actual \(c_g\) are at most 42, 60, 18, respectively: their unrestricted sums are \(-42,-60,-18\) and multiplying by a nondecreasing \(0<\rho_g\le1\) cannot lower those bounds.

Fix the actual relative stratum of the other five roof labels \(6,7,8,9,10\), deleting just \(r,s\). Group all actual roof words inducing that same stratum. The true donor inserts \(R_1\) first and \(R_0\) second before that fixed stratum. This is legal under both true cross relations, since all nonroot order is unchanged (notably \(6<9\) in #1099), and both roots now precede their original descendants. In the donor \(h=f=2\). Moving the other root to first in an owing word keeps all other relative orders, and increases the actual rank of any name by at most 1. Thus if its new true W cutoff is \(w'\), each owing word sending to this donor had \(w'\le w+1\). No comparison of \(g\) across those words is needed; the donor bounds below cover every actual \(g'\).

There are at most four actual owing words in the group. Indeed when the sole required root \(R_0\) is \(r\), \(s\) must be inserted before the first actual B descendant. Before this descendant the fixed stratum has at most the three A descendants \(6,8,10\), giving at most four insertion positions after \(r\). If \(R_0=s\), \(r\) must precede both the first A descendant and \(9\); at most the single label \(7\) can occur before it, giving at most two positions. Extra true restrictions only remove positions, and the donor is used once for all debts in this group.

At \(h=f=2,\epsilon=1\), direct use of (1) gives for \(w'=4,5,6,7\) nonnegative sequences with sums 924,588,357,171 at unit carrier (respectively the nonzero entries \((105,294,525),(45,186,357),(108,249),(171)\)). Since every actual \(c_{g'}(k)\ge1\), these are lower bounds. For \(w'=1,2,3\) it already suffices to keep the final positive entries \(1941,1239,798\), respectively, and bound all truly negative early entries using \(c_{g'}(k)\le8-k\). Those debts are at most \(9\cdot6=54,\ 21\cdot6+6\cdot5=156,\ 21\cdot5=105\), so the donor still exceeds 357. Therefore if \(w'\le6\), it pays the at most four charges of 60 each. If \(w'=7\), every owing word has \(w=6\) and the at most four charges of 18 are paid by the donor's 171. All remaining genuine words of the same group are nonnegative. No independent reweighting of source and target roof distributions has been used.

This closes the promised fourth-variable class. It uses one finite signed frontiers calculation in the same original poset; it gives no statement for a group in which \(W\) itself is fourth or is among the names reinserted in an actual removed suffix. It does not yield complete native-key coverage.

## Independent review

The same two original fixed comparisons and 8Q+V were retained throughout. Independent review reproduced the three-word floors (615, 2202, 1278, 2052, 2118), the one-sided low-slot bound and the 357/171 single-donor bounds, including the at-most-four genuine inverse words per donor. This remains a conditional paper result, not whole-key coverage.
