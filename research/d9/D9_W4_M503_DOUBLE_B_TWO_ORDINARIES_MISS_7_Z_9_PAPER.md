# M503 double B: two ordinary points genuinely missing 7, z and 9

Use the original D9 exact-width-four M503 double-B head, true \(X_1<X_2\) of masks 11 and 2059, and every genuine continuation as in the [single-exception theorem](D9_W4_M503_DOUBLE_B_ONE_LOW_ORDINARY_ONE_AND_ZERO_ROOF_PAPER.md). The optional \(C^*\) keeps its actual roof ideal and true t0 or t1. Assume exactly two actual ordinary points fail to wait for 9, and both also genuinely fail to wait for 7 and \(z\). The other ordinary points actually wait for 9. No exterior order or earliest subfamily is specified.

Under the original law, the globally fixed score
\[
      6\delta(u\prec b)+\delta(v\prec u)>0
\]
excludes the original reference throughout this actual subdomain. This includes both ordinary points with zero roof predecessors and mixed nonempty roof ideals; it does not cover either exception with true \(7\) or \(z\) predecessor.

## Structural reductions and the exact head

The exceptional two points are incomparable to each of the actual antichain \(\{7,9,z\}\), so true width four forces them into an actual chain \(O_1<O_2\). Their real roof ideals \(I_1\subseteq I_2\) are subsets of \(\{r,s,6\}\), since \(M\) genuinely needs \(7,z\). Each of \(7,z,9\) has seven fixed incomparable points before counting these two ordinaries. It follows that all other genuine ordinaries and a true \(C^*\), if present, actually wait for \(7,z,9\), and therefore for all six old roofs \(r,s,6,7,z,9\). In particular \(O_i\parallel C^*\): \(C^*<O_i\) would transmit 9, and \(O_i<C^*\) would transmit \(X_2<C^*\). For a present special point, the \(7-|I_i|\) roof misses and the true miss \(C^*\) leave at most \(1+|I_i|\) ordinary incomparabilities at \(O_i\). All other ordinary points really follow \(O_i\) unless they are incomparable to it, since a predecessor would transmit 9.

Fix the actual retained word after deleting the same six head labels and \(O_1,O_2\). Write \(F\) for its first ordinary point other than these two, \(m\) for its roof gap, or \(m=7\) at terminal. Necessarily \(m=6,7\). Let \(r_i\) be the last rank in the genuine roof support \(I_i\), zero for empty. Then \(r_1\le r_2\le5\): among the six old roofs, \(r,6\) precede 9 and \(s\) precedes \(z\); \(M\) can precede a remaining old roof only when that remaining roof is 9. At price 6, the exact heads from the previous binomial formula, at \(n=0,\ldots,7\), are
\[
g=(-14,-9,0,10,18,21,16,0).
\]
With \(C^*\) before the first ordinary and in roof gap \(a\), use
\[
 G_1(n,a)=g(a)+(n-a+1)p(a),\quad
 G_0(n,a)=G_1(n,a)+\binom{n-a+2}{2}q(a),\quad
 p(a)=(-3a^2+17a-4)/2,\quad q(a)=10-3a .
\]
These follow from the exact price-7 formula by subtracting the genuine \(U\) contributions \(1,a-2,(a-5)(a+2)/2\) in the corresponding true B-chain prefixes.

If \(C^*\) is absent or after \(F\), the two-before-\(F\) scores use weight \(m+1-\max(n,r_2)\) at the first gap \(n\ge r_1\). Relative to the original full factor \(m+1-n\), the ratio is nondecreasing (extend it by zero below \(r_1\)). Since the signs of \(g(n)\) change only from nonpositive to nonnegative, the true weighted score is nonnegative: the full factors give 0 at \(m=6\) and 42 at \(m=7\). It is strict at \(m=7\), either by this acceptance bound or because the genuinely retained positive \(n=6\) slots survive when the ratio at the sign change is zero. If \(O_1\) is before \(F\) and \(O_2\) after, the score per allowed latter slot is \(\sum_{n=r_1}^m g(n)>0\). When both follow \(F\) it is \(g(m)\ge0\) per placement. This uses only true slots and includes terminal groups.

## Special-first exact counts and the single possible debt

Suppose \(C^*\) precedes \(F\) or terminal and its roof gap is \(a=6,7\). For both exceptional labels before \(F\), jointly count their true positions. When \(O_1\) precedes \(C^*\) with roof gap \(n\), \(O_2\) has the extra true chronological side of the special point in that roof gap, so the score of these first-label positions is
\[
 P_m(r_1,r_2)=\sum_{n=r_1}^a (m+2-\max(n,r_2)) g(n).
\]
When \(O_1\) follows \(C^*\), the remaining contribution is \(\sum_{n=a}^m(m+1-n)G_t(n,a)\). These two counts include both genuine sides at the shared gap \(a\); the chain order itself gives exactly one chronological side at a shared \(O_1,O_2\) gap. All \(O_i\)-before-\(F\) placements allowed by their support genuinely exist: the special point and roofs cannot constrain either \(O_i\) by another true edge, no other ordinary can be a real predecessor, and all ordinary successors remain later. If just \(O_1\) is before \(F\), each true latter slot for \(O_2\) contributes \(\sum_{n=r_1}^a g(n)+\sum_{n=a}^mG_t(n,a)\). If both follow \(F\), each contributes \(G_t(m,a)\).

For \(m=6,a=6\) the latter special-first scores are positive. The former \(P_m\) is at least 42 for \(r_1=0\) and at least 95 otherwise, by the endpoint argument below. Terminal has no after-\(F\) slots. In the potential losses \(m=7\), all roofs and \(C^*\) have already occurred before \(F\). The actual after-\(F\) gaps for the two labels are independent consecutive ranges of lengths \(L_1\le L_2\) before their respective first true ordinary successors (zero when \(F\) itself is such a successor). This means standalone ranges before respecting their mutual chain. We have \(L_i\le1+|I_i|\le4\). The true same-gap-aware chain joint count is
\[
 T=\sum_{j=1}^{L_1}(L_2-j+1)=L_1(2L_2-L_1+1)/2,
\]
and the single late count is \(L_2\).

It suffices to use the t0/7 roofs at \(C^*\) estimate for every \(m=7\) special-first group. The pre-special sum is identical at \(a=6\) and 7 since \(g(7)=0\); when \(a=6\) the three corrections (both early, one late, both late) are \(-12,-15,-18\), all larger than the worst \(a=7\) correction \(-27\) in each column. In both cases t1 is larger. Thus in all these groups the signed count is at least
\[
 P_7(r_1,r_2)-27 +L_2 K(r_1)-27T,\qquad
 K(r_1)=\sum_{n=r_1}^a g(n)-27 .
\]
For fixed \(r_1\), increasing \(r_2\) by 1 changes \(P_m\) by \(-\sum_{n=r_1}^{r_2}g(n)\). The single sign change of \(g\) places the minimum at \(r_2=r_1\) or \(r_2=5\). Comparing endpoints, the differences in \(P_m\) are \(68,-2,-38,-38,-18,0\) at \(r_1=0,\ldots,5\). Thus at \(r_1=0\) use 0, and otherwise use 5. The resulting \(P_7\) lower bounds are \(84,208,244,244,204,132\), and \(K=15,29,38,38,28,10\). For fixed \(L_2\) the pessimistic \(L_1\) is \(\min(L_2,1+|I_1|)\). With that substitution the signed expression in \(L_2\) is concave up to the cap and then linear, with nonincreasing consecutive slopes across the join. It suffices to take endpoints 0 and 4, using \(|I_1|\le r_1\). This gives per-word lower bounds \(9,108,126,99,19,-125\) for \(r_1=0,\ldots,5\), derived from true rank identities rather than checking cutoff signatures.

## Whole-group payment, retaining the actual side of M

Only \(r_1=5\) may cause an individual retained-word debt. Keep the exact remaining word after additionally deleting the six old roof labels, and keep the real side of \(M\) relative to those roofs. If \(M\) follows all six, all 45 real internal orders are allowed. If \(M\) precedes the final old roof, that roof must be 9, so take the 20 actual orders with 9 last. This grouping keeps the exact later order \(C^*,F\) and the two true after-\(F\) ranges unchanged. All held labels except \(M\) genuinely see all six, while \(M\)'s five true predecessors remain earlier. Thus no real predecessor or successor is violated, and the two groups or their outer words cannot reuse a receiving slot.

For nonempty \(I_1\), put \(A=\max(\operatorname{rank}(r),\operatorname{rank}(s),\operatorname{rank}(6))\). The lower bound for \(r_1\ge1\) can be made nonincreasing, namely 99 through rank 3, then 19 and \(-125\). Applying it at \(A\ge r_1\) is valid. Among all 45 orders the multiplicities of \(A=3,4,5\) are \(18,18,9\); among 9-last orders they are \(6,8,6\). To get these counts, interlace \(s<z\) with the three true orders of \(r,6,7,9\), where 6 is second in two and third in one. For \(A\le k\) the first \(k\) positions must contain at least that many letters of this projection and at least one from \(s<z\). At \(k=3,4\) the unrestricted cumulative counts are \(18,36\). With 9 fixed last use two orders of the \(r,6,7\) projection on the first five, giving \(6,14\). The all-orders group gives \(18\cdot99+18\cdot19-9\cdot125=999>0\).

The 9-last crude bound is \(-4\). If \(I_1\) is a proper nonempty subset of \(\{r,s,6\}\), recover a strict surplus on one explicitly legal order: when it misses 6 use \(r,s,7,z,6,9\) (improvement at least 224); when it includes 6 but omits \(s\), use \(r,6,7,s,z,9\) (at least 80). If \(I_1\) is maximal, also \(I_2=I_1\), so \(r_2=r_1\). In the six rank-3 and eight rank-4 orders do not replace \(r_2\) by 5; this adds \(6\cdot38+8\cdot18=372\). Empty \(I_1\) is individually positive. This proves all joint special-first groups positive. Since an original all-roof head is always possible, it also establishes overall strictness in cases where ordinary-first groups may include zeros.

## True diagnostics and limits

For the native ten masks \((0,0,1,1,7,7,23,23,39,87)\), append \((503,11,2059,6159,14351)\). This is exact width four/D9 and strict root minority, with two genuinely roof-free ordinaries. Exact \((Z,N_U,N_V,N(ba))=(292110,94380,116220,83070)\). The single-exception 7:1 price fails on the whole original law by \(-6240\); this 6:1 price yields \(+2730\). A tight mixed-support diagnostic appends \((503,11,2059,2047,6271,22655,16383,81919,212991,475135)\): both ordinary exceptions have support \(r,s,6\), the true special point waits for all roofs, and four normal points are incomparable to both exceptions. The exact \((Z,N_U,N_V,N(ba))=(1410715,476040,436220,409755)\), width four and D9. Both chronological sides are present and the score is \(2375=2007+368\). Neither count is used to prove positivity.

The genuine grouping, formulas, strict endpoint and both diagnostic posets were independently checked. The result only concerns the complete stated M503 subdomain, not all cid769, a grade change or a counterexample to balance.


## Extension to every true extra roof compatible with the same two misses

In the native one-extra-roof scope of the [arbitrary-\(M\) chain theorem](D9_W4_CID769_ONE_EXTRA_ROOF_COMMON_B_CHAIN_PAPER.md), the same true condition “both ordinary exceptions miss \(7,z,9\)” forces \(M\) to genuinely wait for \(7,z\): each of these old roofs has five fixed old misses, both B labels and the two exceptions, hence no place for \(M\) to miss it. By strict closure in the original ten-mark ideal, the only possible masks are **439, 503, 1015** (the prerequisites \(r,s,7,z\), optionally 6 and then 9). The two ordinary exceptions still form a genuine chain and have nested true roof prerequisites \(I_1\subseteq I_2\subseteq\{r,s,6\}\). Every other normal waits for the six old roofs; \(C^*\) genuinely waits for \(r,s,7,z\) and is incomparable to both exceptional labels. The same original price \(6:1\) covers all three actual masks. The preceding M503 proof, with the following extra literal side payments, gives the proof.

**M1015.** \(M\) always follows all six old roofs. \(C^*\) may genuinely miss 9, so its new early gaps are \(a=4,5\). No genuine exception can need \(C^*\) (that would transmit \(7,z\)). At either new gap, the \(G_t\) heads are nonnegative, as are all one-before contributions (the original prefix sums at 4 and 5 are 5 and 26; discarding initial negatives or retaining only the later positive entries helps). The true both-before formula uses precisely the split side counted above. If \(r_1\ge3\), every actual head in these gaps is nonnegative, with a positive late choice. Otherwise set \(r_1=0\) for a lower bound, deleting only initial nonpositive \(g\) rows in the actual count. For \(r_2=0,\ldots,5\) the genuine t0 both-before untrimmed sums are:
\[
\begin{array}{c|rrrrrr}
 (m,a)&0&1&2&3&4&5\\\hline
 (6,4)&105&119&142&165&178&144\\
 (6,5)&60&74&97&120&133&128\\
 (7,4)&222&236&259&282&295&261\\
 (7,5)&117&131&154&177&190&185
\end{array}
\]
These are direct original head sums, not shape tests: for \(r_2\le a\) the consecutive difference is \(-\sum_{n=0}^{r_2}g(n)\); at \(a=4\) the last step loses \(2\sum_{n=0}^4g(n)+G_0(4,4)=34\). Thus even the lower endpoints are strict. Because the actual t1 heads are no smaller here, these genuine earlier gaps require no other payment. At \(a=6,7\) or with special after \(F\), retain the signed M503 argument using just the allowed \(M\)-after-all-six side.

**M439.** \(M\) genuinely misses 9, so 9's saturated capacity forces a genuine \(C^*\) above 9 too. The two familiar sides \(M\) after all six old roofs or between 6 and a literal final 9 are as before. The new side is \(M\) before 6, hence before 9: the first four old roofs are \(r,s,7,z\), then comes \(M\), then 6 and 9. There are six true old-roof orders on this side, by interleaving \(r<7\) and \(s<z\). If \(C^*\) is before \(F\), both now see all seven, \(a=m=7\); if special follows \(F\), the ordinary-first monotone acceptance remains true, including a real possible exception release at rank 6 (there is a genuine positive \(n=6\) slot).

At \(a=m=7\), keep the exact held \(C^*,F\) and actual normal suffix, and use the earlier proof's \(P,K,L_1,L_2,T\) with a possible new roof release \(r_i=6\) when \(I_i\) contains 6. If \(I_1\) does not contain 6 its rank is at most 3 (only \(r,s\) possible), and the genuine \(P_7\) endpoint lower bounds at \(r_1=0,1,2,3\) now read \(84,168,195,195\) when \(r_2\le6\), from the same consecutive-difference computation. The after-special deduction is at most 27, the single-late \(K\) values are \(15,29,38,38\), and the double-late count obeys \(L_1\le |I_1|+1\le3,L_2\le4\). Thus the literal lower margins are \(9,68,77,77\), with the rank-1 capacity at most 2. All six new roof orders are separately strict in these shapes.

If \(6\in I_1\), then \(6\in I_2\), and on this side \(r_1=r_2=6\). The genuine early-pair score is \(21\), the single-late score is \(-11\), and the worst double-late heads at t0 cost 27 each. The worst debt is therefore at most \(293\) per order when \(I_1=\{r,s,6\}\), or 266 when \(I_1=\{r,6\}\) (the latter has \(L_1\le3\)). To pay the six orders jointly, restore \(M\) also on its two genuine later sides, after the six old roofs or between 6 and a literal final 9, **before the same held \(C^*,F\)**. This is legal irrespective of actual true later requirements of \(M\): all seven roofs are seen by the exact held special and normal suffix, and \(M\)'s own true prerequisites are only \(r,s,7,z\). Thus every held suffix and the actual post-\(F\) capacities \(L_i\) are unchanged. These are the earlier proof's unrestricted and 9-last donor groups on this exact \(a=m=7\) side; no \(a=6\) or \(C^*\)-later positive mass is borrowed. For maximal \(I_1=I_2\), their lower totals \(2007+368\) pay \(6\cdot293\), leaving 617. For \(I_1=\{r,6\}\), the rank-of-6 multiplicities are \(12,15,12,6\) at ranks 2,3,4,5 on all old orders and \(3,5,6,6\) with 9 last (interlace \(s<z\) with the same true projections as above). The fixed literal lower values at those ranks are \(126,126,46,-98\), using \(L_1\le3\). Thus \(3366+696-6\cdot266>0\). The exact held suffix and the distinction of the before-6, between and after-six roof orders make each account disjoint.

This proves the original \(6:1\) score for all three genuine masks satisfying the stated simultaneous misses, including arbitrary actual special and normal tails. The three-mask forcing, exact new cutoffs, later-slot caps and the two genuine donor groups were independently checked. It does not cover an exception actually requiring 7 or \(z\), or grant a catalog grade.
