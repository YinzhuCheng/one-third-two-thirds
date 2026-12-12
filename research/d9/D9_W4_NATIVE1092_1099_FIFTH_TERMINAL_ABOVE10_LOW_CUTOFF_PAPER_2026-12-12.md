# Native #1092/#1099: terminal fifth nonK and W above 10, all low cutoffs

Use the exact original model of the fifth terminal companion: same native roof \(A=(r,6,8,10)\), \(B=(s,7,9)\), original exact width four and D9, true roof-free \(K_1<K_2\) incomparable to u, exactly five nonK \(W,D,F,G,X\), \(W\parallel K_2\), \(X>D,F,G>K_2\) and \(W\parallel X\). In this note \(W>10\). The only actual possibility for X to miss a roof label is literal 9 in #1099, in which event \(W>9\). All four comparisons of W to D,F,G,X are actual incomparabilities, because no D/F/G predecessor of X can succeed W (and no K2-successor can precede W). Deleting X keeps true width four. Restore its exact extension factor from the previous note: one base insertion, another when W follows all roof and D/F/G, and one before-9 insertion only if \(9\parallel X\), actual roof last is 9, and all D/F/G are before it. We use one fixed \(15Q+2V\) for the original inverse events \(q=[u\prec b]\), \(v_0=[v\prec u]\), \(Q=3N_q-Z,V=3N_{v_0}-Z\). The result forbids both original directions from having probabilities \(>2/3\); it gives an original fixed balanced pair if both stated original directions are majorities.

## 1. Preserve one order with the same true roof ideal

Fix a true relative order of D,F,G and call them D,F,G in that order here. This is not a choice of scored pairs. The union \(\mathcal J=I_D\cup I_F\cup I_G\) is a single genuine roof predecessor ideal, fixed before considering any roof word. It contains literal 7: its allowance four has two K occupants, and among W and the three names at least two must succeed 7 since X truly succeeds 7. In particular at least one of D/F/G succeeds 7. Choose a single true roof root \(\tau\in\{r,s\}\) contained in the first label's nonempty true roof predecessor ideal \(I_D\); this root is fixed for the entire order class over all roof words. It is contained in \(\mathcal J\).

For one genuine roof word let \(x\le y\le z\) be the three true effective earliest gaps (running maximum of the legal cutoffs), \(w\) the true W cutoff, \(\epsilon=[W\parallel K_1]\), and \(e_9=[9\parallel X,\ \text{actual roof last is }9]\). We have \(w\ge4\) since \(W>10\), \(x\ge\mathrm{pos}(\tau)\), and \(z=\max\{\mathrm{pos}(p):p\in\mathcal J\}\). If \(e_9=1\), \(w=7\). Write \(C_X\) for the b-zero contracted signed total. The true positive b slots still add nonnegative Q and V because actual X multiplicity depends only on the later arrangement. From the true K and X reinstatements:
\[
\begin{split}
B_x(k)&=\sum_{i=x}^k S(i),\qquad M_{x,y}(g)=\sum_{k=y}^g B_x(k),\\
A_{x,y}&(k)=[k\ge\max(w,y)]\left(\sum_{a=y}^k B_x(a)+\sum_{j=w}^k B_x(j)+\sum_{j=w}^k\sum_{d=\max(x,j)}^k H(j,d)\right),\\
C_X(x,y,z)&=\sum_{k=1}^7(8-\max(z,k))A_{x,y}(k)
 +\sum_{g=z}^7(9-\max(w,g))M_{x,y}(g)+e_9\sum_{g=z}^6 M_{x,y}(g).
\tag{1}
\end{split}
\]
Here \(H(j,d)=S(j)+(d-j+1)L(j)+\epsilon\binom{d-j+2}{2}J(j)\) and
\[
S=(-36,-18,5,27,42,44,27),\quad L=(7,18,23,22,15,2,-17),\quad J=(17,11,5,-1,-7,-13,-19).
\]
Each W placement is actual. In the W-last term, the count of W admissible gaps is \(8-\max(w,g)\), followed by a second terminal placement only at W gap 7, and the possible before-9 placement counted in the last term. Other W positions do not get either placement. All equal-gap orders are dictated by the chosen actual D/F/G order and actual W position. No terms are conditioned by a score-dependent choice of case.

## 2. One middle-gap sign change reduces all intensities to three boundaries

Set \(h=1\) if \(\tau\) is the actual first roof label, and \(h=2\) otherwise; \(x\ge h\). For each fixed z,w,\(\epsilon,e_9\), the signed lower envelope
\[
 C_X(x,y,z)\ \ge\ \min\{C_X(h,h,z),C_X(h,z,z),C_X(z,z,z)\}
\tag{2}
\]
holds for all \(z\ge y\ge x\ge h\). The proof retains the same true roof and extra X placements on each comparison.

* If \(x\ge3\), we may raise both first two cutoffs to z to get a lower bound. Every state removed has actual first or second successor gap at most \(z-1\le6\), so if W is first its signed K contribution is a nonnegative H (the only possibly negative H is at \(j=d=7\)); otherwise its contribution is a positive S of actual first gap at least 3. Actual X multipliers cannot change those signs.
* For \(x=2,h=1\), lowering x to 1 only adds signed-negative states with first successor in gap 1, since W cannot precede it and its S is \(-36\). It suffices for the remaining cases to prove the minimum of the two y-endpoints at fixed \(x=h\in\{1,2\}\).
* Raising y by one at \(y<z\) removes exactly the states whose actual second successor is in gap y. For W first or second, the total of those states is
\[
 (8-z)\sum_{j=w}^y\left(\sum_{d=\max(x,j)}^y H(j,d)+B_x(j)\right).
\]
Indeed G sits at a gap at least z, and neither extra X placement is possible when W is before that second successor. W third or last gives \(B_x(y)\) times a nonnegative carrier: all later W/G and true X placements are independent of the actual first gap \(d\le y\). For \(y\le3\) the first displayed term is empty and \(B_x(y)<0\). For \(y\ge5\) the contribution is nonnegative: all H terms are nonnegative for \(d\le y\le6\), and only the term \(B_x(4)\) could be negative among \(j\ge w\ge4\). If it occurs, \(H(4,4)\ge48\) already pays it (\(B_1(4)=-22\), \(B_2(4)=14\)). At y4 the sign can be either; there is still only the negative-to-nonnegative crossing of the removed layer. Subtracting these layers when raising y first increases, then decreases, the signed total. The minimum occurs at \(y=x\) or \(y=z\), proving (2).

Substitution of the three boundary shapes into (1) gives the following common lower sequences on \(z=2,\ldots,7\). For \(e_9=0\), take the lower endpoint over \(w=4,5,6,7\) and \(\epsilon=0,1\); for \(e_9=1\), use only \(w=7\). This is rank-boundary arithmetic, independent of D/F/G geometric or order possibilities. Each row is a lower bound, not a new score:
\[
\begin{array}{c|c|rrrrrr}
e_9&h&2&3&4&5&6&7\\\hline
0&1&-1890&-1530&-974&-384&-30&99\\
0&2&1140&1176&1238&1167&495&99\\
1&1&-1700&-1430&-1013&-530&-107&99\\
1&2&1252&1306&1399&1337&539&99.
\end{array}
\tag{3}
\]
For reproduction, the two prefix vectors needed for endpoints \(h=1,2\) in (1) are \(B_1=(-36,-54,-49,-22,20,64,91)\), \(B_2=(0,-18,-13,14,56,100,127)\); at \((z,z,z)\), use \(B_z(k)=B_1(k)-B_1(z-1)\) for \(k\ge z\). For example at \(w=4,\epsilon=1,e_9=0,z=2\) the \(h=1\) endpoint \(C_X(1,1,2)=-1890\); at \(w=7,\epsilon=1,e_9=1,z=6\) it is \(-107\), already matching the old late debt. Substitution of a fixed number of local polynomials here is not a check of roof words or normalized source keys.

## 3. Actual roof-rank counts by two-prefix binomial coefficients

It is essential not to sum a floor minimised separately over *different* \(\mathcal J\) in different roof words. The actual \(\mathcal J\) is fixed and has exactly the two-chain prefix form \(A_{1..a}\cup B_{1..b}\), \(2\le b\le3\), and \(0\le a\le4\), with \(a\ge1\) when \(\tau=r\). Put \(c=1\) in #1092 and \(c=2\) in #1099; the original native cross condition is exactly that \(B_3\) may occur only after \(A_c\). If \(b=3\), \(a\ge c\) since \(\mathcal J\) is a genuine ideal. With a genuine early-X option (possible only in #1099), X misses 9, hence no predecessor D/F/G of X succeeds 9, and \(b=2\). These are exact ideal conditions; in particular this bound does not use a freely-chosen per-roof z.

Here is a closed counting formula for the joint constraints h and z, with actual last roof 9 also retained for the appropriate row. Fix the first roof letter \(\xi\) equal to A or B, starting with \((i_0,j_0)=(1,0)\) or \((0,1)\). Let \(F(i,j)\) be the number of allowed true prefix words ending at \((i,j)\) after that fixed first letter. Use zero below the starting coordinates. For \(j\le2\), \(F(i,j)=\binom{i+j-1}{i-i_0}\). For \(j=3\), \(F(i,3)=\sum_{m=c}^i F(m,2)\), by the one actual B3 insertion at A-count m followed only by A labels. The independent true continuation count is
\[
G(i,j)=
\begin{cases}\sum_{m=\max(i,c)}^4\binom{m-i+2-j}{m-i},&j\le2,\\ 1,&j=3.\end{cases}
\]
For continuations ending in B3 from a split at \(k\le6\), use instead \(G_9(i,j)=\binom{6-i-j}{4-i}\) when \(j\le2\), and \(G_9(i,3)=0\). This enforces the same true cross relation, as A is exhausted before the actual final B3. For \(k\ge1\) the number of exact roof orders in this first-letter stratum with \(z\le k\) is the binomial prefix product
\[
 N_\xi(k)=\sum_{\substack{i+j=k,\;i\ge a,\;j\ge b\\
 0\le i\le4,\ 0\le j\le3\\j<3\text{ or }i\ge c}} F(i,j)G(i,j),
\tag{4}
\]
Replacing G by \(G_9\) similarly gives \(N_{\xi,9}(k)\) for \(k\le6\). At the terminal boundary put \(N_{\xi,9}(7)=F(4,2)\): these are precisely the genuine prefixes with both initial chains complete except for the actual last \(B_3=9\), which is then appended. A split after all seven labels must not count every roof word in this observed-last-9 class. Use \(N_\xi(0)=N_{\xi,9}(0)=0\). Formula (4) follows by splitting each original ordered roof word at its literal kth label, so weights are whole extension multiplicities, not arbitrary averages of local rank states. The exact-rank counts are differences at k and \(k-1\). For first root \(\xi=\tau\) use \(h=1\), otherwise \(h=2\). In the true early-X case use row \(e_9=1\) only for the differences of \(N_{\xi,9}\) and use row \(e_9=0\) for the rest; otherwise use the ordinary row alone. The two \(e_9\) rows have the same coefficient \(99\) at \(z=7\), so correcting the final boundary allocation changes no summed reserve and in particular does not require re-estimating \(652\).

For clarity, collecting the two prefix lengths in (4) with the common coefficients (3) gives the following signed reserves. The only structure recorded is \((a,b)\) of one true union ideal, not a list of either roofs or allowable label windows. Each column counts every actual roof word exactly once. Omitted entries are excluded by \(\tau\notin\mathcal J\), cross ancestry, or the absence of a true early-X option.
\[
\begin{array}{c|rr|rr|rr}
 (a,b)&\multicolumn{2}{c|}{\#1092}&\multicolumn{2}{c|}{\#1099,\ X>9}&\multicolumn{2}{c}{\#1099,\ 9\parallel X}\\
&\tau=r&\tau=s&\tau=r&\tau=s&\tau=r&\tau=s\\\hline
(0,2)&-&3714&-&5958&-&7124\\
(1,2)&1563&5154&741&7038&652&8114\\
(1,3)&7136&5974&-&-&-&-\\
(2,2)&4731&10959&2781&10560&2615&11389\\
(2,3)&7584&7083&5634&6684&-&-\\
(3,2)&7458&14712&6498&14277&6038&14812\\
(3,3)&5640&6165&4680&5730&-&-\\
(4,2)&4056&6681&3759&6384&3209&6439\\
(4,3)&3366&3366&3069&3069&-&-
\end{array}
\tag{5}
\]
Every reserve is positive, even in the generous envelope that forgets W's actual fourth and later roof predecessors other than W>10 and that ignores additional native degree restrictions. No particular roof orientation or local G order receives a different scoring coefficient. Since each actual D/F/G relative order has some true \(\tau\) and the fixed union \(\mathcal J\), the same proof applies to its entire original count. Summing over legitimate D/F/G orders closes the full original P. This is a closed two-chain rank-moment argument with fixed small binomial and scalar arithmetic, not a per-poset or per-roof-word sign test.

Together with the fifth-terminal companion for \(W\parallel10\) and true \(W<X\), this completes the fifth-name gate \(X>D,F,G\) with no further exterior names, all actual relations between W and X, and the stated true K-chain/nonK premises. No claim is made about genuine X not above all D/F/G, arbitrary exterior tails, absence of a true W, different K, or exhaustive native-key entrance alignment. Do not credit original keys without that source proof.
## Independent audit

The genuine stop-rank formulas, signed scalar envelopes, and shared source-entrance cutoffs were independently checked. This version includes the corrected terminal cumulative count of literal roof 9; the minimum remains 652. With the independently audited other cases, this closes the fifth-element-above-all-three-successors gate under the same retained width and true exterior assumptions. No entire source key is credited.
