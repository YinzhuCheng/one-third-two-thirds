# Native #1092/#1099: strictly nested actual roof predecessors, not twins

Conditional paper proof; no whole-source-key claim. Let the actual retained poset have width four and incomparable degree at most nine, with genuine lower ideal of masks \((0,0,1,1,7,7,23,39,87,\omega,343)\) for \(\omega=183\) (#1092) or 247 (#1099). The first four literal marks are \(a,b,u,v\), with seven roof points in the actual chains \((r,6,8,10),(s,7,9)\) and real additional relation \(r<9\) or \(6<9\). The genuine exterior roof-free set consists of the true chain \(K_1<K_2\), both incomparable to \(u\). There are exactly four nonK names \(W,D,F,G\). The real relations satisfy \(W\parallel_P K_2,D,F,G\); \(D\parallel_P F\), both genuinely above \(K_2\) with the same true only successor \(G\); their actual roof predecessor ideals satisfy \(I_D\subsetneq I_F\) (if the opposite inclusion holds, simply fix the corresponding names from the start). If there is an ordinal-sum tail genuinely above the retained names, its exact multiplicity may be removed only while retaining the promised true width-four domain. No variable exterior tail is allowed.

For the original global inverse events \(q=[u\prec b]\), \(v_0=[v\prec u]\) under the uniform complete extension law, put \(Q=3N_q-Z,\ V=3N_{v_0}-Z\). The claim is \(15Q+2V\ge0\) for the entire true domain. D and F are **not** treated as twins. Their two relative orders have different true lower thresholds and different actual masses; both are counted within exactly the same signed contraction.

## Genuine root and K counts

The actual point \(v\) is saturated in the marked ideal, so every exterior follows \(v\); all roof points are above \(a,b,u\), and each nonK above a roof point. After deleting the actual roots \(a,b,u,v\), write \(t\) for the number of initial roof points and \(U\) for the genuine positive \(u\)-slots when \(b\) is held at zero. The b-zero raw excesses are \(Q=1-3U,\ V=4-3t+6U\). With all roots at zero there are eight orders (three \(q\), four \(v_0\)); each genuine positive \(v\)-slot adds three root orders with one \(q\) and no \(v_0\); each genuine positive \(u\)-slot adds three with no \(q\) and all \(v_0\). Each extra genuine positive \(b\)-slot adds \((4,1)\) for \(u\) still zero; the earlier, tied, or later positive \(u\)-slots add \((2,2),(1,4),(-1,2)\), respectively. There are at most two positive \(u\)-slots, so none of those added b-slots harms either excess. The signed b-zero expression is \(23-6t-33U\).

Define the exact signed slot sums
\[
 \begin{split}
 T_n&=(n+1)(n+2)/2,\quad I_n=n(n+1)(n+2)/6,\\
 S(n)&=23T_n-6I_n-33(n+2),\\
 L(n)&=23(n+1)-3n(n+1)-33,\quad J(n)=23-6n,\\
 H(j,d)&=S(j)+(d-j+1)L(j)+\epsilon\binom{d-j+2}{2}J(j),\\
 B_h(k)&=\sum_{d=h}^k S(d),\qquad M_{h,f}(z)=\sum_{k=f}^z B_h(k),\qquad
 \epsilon=[W\parallel_P K_1].
 \end{split}
\]
Here \(S(n)\) sums both genuine K before the first exterior nonK at roof gap \(n\); \(I_n\) sums the first placement of a weak slot pair, and \(n+2\) is the sum of zero-slot occupancies over those pairs. \(L(n)\) applies when only the first K is early and the second is in one stipulated genuine late slot; \(J(n)\) is the value for a fixed late chain pair. When W comes first at \(j\) and the first real K2 successor at \(d\) follows, the \(d-j+1\) late slots stop at that actual successor and a weak late pair is possible exactly when \(\epsilon=1\). This gives H and retains the true same-gap chain order once. Because W really is incomparable with K2 and all of D,F,G, and also K1 when \(\epsilon=1\), D9 implies it has at least \(2+\epsilon\) actual roof predecessors. Its genuine lower roof gap \(w\) is therefore at least \(2+\epsilon\).

## One roof word, two genuinely different orders

Fix a true full roof word and let \(h,f,g,w\) be the actual first allowed gaps of \(D,F,G,W\). Then \(h\le f\le g\); the actual roof ideal of D is nonempty (D is nonK). Strict inclusion gives \(f\ge2\) in every roof word. Under \(D\prec F\) the effective pair of lower gaps is \((h,f)\). Under \(F\prec D\), D does not create an independent earlier opportunity: the effective pair is \((f,f)\), because F must already have fit and D's true restriction is contained in it. These are disjoint genuine subdomains; each possible W placement in either is legal since W is incomparable to these names. No pointwise equal-mass assumption is made.

For a general such ordered pair of thresholds \(x\le y\), its first three W positions have a common signed reading at the last gap \(k\) of W and the pair:
\[
 A_{x,y}(k)=[k\ge\max(y,w)]
 \left(\sum_{b=y}^k B_x(b)+\sum_{j=w}^k B_x(j)+
                    \sum_{j=w}^k\sum_{d=\max(x,j)}^k H(j,d)\right).
\]
The summands correspond to W last among these three, W in the middle, and W first. Insert their actual common successor G afterward in its genuine \(8-\max(g,k)\) positions. The fourth W possibility has G before W; fixing G's actual gap z gives \(M_{x,y}(z)\), and W has \(8-\max(w,z)\) positions. Thus the true signed total of this literal ordered pair is
\[
 C(x,y;g,w,\epsilon)=
 \sum_{k=1}^7 (8-\max(g,k))\,A_{x,y}(k)
 +\sum_{z=g}^7(8-\max(w,z))\,M_{x,y}(z). \tag{1}
\]
Each common-gap label order is the actual ordered state, counted once. Every roof relation is a lower cutoff because the marked ideal is a true lower ideal. Both order states of D,F share the honest outer carriers in (1); we must prove \(C(h,f)+C(f,f)\ge0\). The proof will do so for each actual roof word separately.

## Scalar sign guards

The following are exact evaluations of the single slot polynomial above, not searches through posets or genuine extension words:
\[
 S(1..7)=(-36,-18,5,27,42,44,27),\quad
 B_1=(-36,-54,-49,-22,20,64,91),\quad
 B_2(2..7)=(-18,-13,14,56,100,127).
\]
At j2,3,4,5,6, the lower bounds for H over legal later d and both epsilons are \(0,28,48,45,9\), respectively. At j7 the only possible negative H is \(-9\) if \(\epsilon=1\). These bounds follow from the displayed quadratic (on the discrete intervals ending at seven). In (1), \(8-\max(g,k)\le8-k\), equals 1 at k7, and divided by \(8-k\) is nondecreasing in \(k\). We shall apply the monotone reweighting fact only to a signed sequence after contraction: early nonpositive and late nonnegative terms with nonnegative base sum keep their sign under a nondecreasing positive multiplier.

### 1. The first cutoff is at least two

If \(x\ge3\), \(B_x,M_{x,y}\) are nonnegative. At k7 the genuine W-middle term \(B_x(7)\ge27\) pays the only adverse H if it occurs, so the A part also pays. Suppose \(x=2\). At \(y=2\) the true W-last sequence \(M_{2,2}(2..7)=(-18,-31,-17,39,139,266)\) has at most \(18\cdot6+31\cdot5+17\cdot4=331\) total negative burden, while its positive z5–z7 supplies are at least \(39+139+266=444\) if any debt remains (because then the genuine \(g\le4\)). Larger \(y\) only removes negative B until \(y=4\), and then the W-last part is termwise nonnegative.

For the A-part at \(y=2,w\ge4\), k=w is nonnegative: when w=4, the only negative initial subtotal \(\sum_{b=2}^4B_2(b)=-17\) is paid by \(B_2(4)+H(4,4)\ge62\). After k4 the increments \(2B_2(k)+\sum_{j=w}^kH(j,k)\) are positive, with the possible j=k7 debt paid by \(2B_2(7)\). For w2 or w3 the early lower entries k2,3,4 are \((-36,-16,148)\) if w2 (epsilon0), \((0,-16,112)\) if w3/epsilon0, and \((0,-11,131)\) if w3/epsilon1. In all cases k4 pays under \(8-k\) and subsequent entries are nonnegative. The single-change argument yields the same result under the true carrier. Raising y=2 to3 deletes the only nonzero adverse k2 and adds 18 to retained entries. For \(y\ge4\), \(\sum_{b=y}^kB_2(b)\ge0\) and the remaining other two terms pay: at j2, \(B_2(2)=-18\) is paid by \(H(2,2)+H(2,3)+H(2,4)\ge54\) when k≥4; at j3 \(H(3,3)\ge28\) pays the \(-13\), and the rest are nonnegative, with the exceptional H7,7 covered by \(B_2(7)\). This proves each ordered pair with \(x\ge2\) separately.

### 2. The first cutoff is one, the second at least three

First use \(x=1,y=3\). The W-last sequence at \(z=3,\ldots,7\) is \((-49,-71,-51,13,104)\). If \(g\le5\) the last two supply 130 for \(w\le6\) or 117 for \(w=7\); otherwise there is no W-last debt. Only the following A positions can be negative. The table gives their total weighted debt upper bound using \(8-k\), the largest possible W-last negative burden (before its two listed supplies), and a uniform A7 reserve. If \(w=6\) also retain \(A(6)\ge110\), which when any W-last debt is present has true carrier 2.
\[
\begin{array}{c|r|r|r}
w&A\text{ debt}& \text{W-last debt}& A(7)\text{ reserve}\\\hline
2&586&682&1442\\
3&406&682&1226\\
4&180&633&744\\
5&0&513&458\\
6&0&342&292\\
7&0&171&186
\end{array}
\]
For explicit reproducibility the possible negative A values at k3,4 are \((-106,-14)\) in w2, bounded below by \((-70,-14)\) in w3, and by \((0,-45)\) in w4; for w≥5 none is negative. These and the reserves follow directly from A as a scalar sum. Keeping A7 alone except the specified w6 case pays every bound after the real W-last supplies. If \(g\ge6\), no W-last negative burden survives and A7 already covers every A debt. Increasing y=3 to4 removes only nonpositive k3 A entries and the negative \(B_1(3)\) partial; retained contributions can only improve. For y≥5, W-last terms and \(\sum_{b=y}^kB_1(b)\) are termwise nonnegative. In the two other A terms a negative \(B_1(j)\) for j2,3,4 is paid by the same H sum through k≥5 (at j2 the entries through d5 sum at least108; at j3 the first two sum at least79; at j4 the first is at least48). The remaining j≥5 give no debt, including j7 by its actual \(B_1(7)\). Thus this entire range also pays before adding the reverse order.

### 3. First cutoff one, second two: combine both genuinely different order states

The two real threshold pairs are \((1,2)\) and \((2,2)\), both with the same actual carriers. Sum their two A vectors at each actual k before taking any bound. Sum their two W-last readings at the same z. The latter vector at z=2,…,7 is \((-72,-134,-142,-66,98,316)\) exactly. The combined early A debts and final A reserves read as follows:
\[
\begin{array}{c|r|r|r}
w&A\text{ debt}&\text{W-last debt}&A(7)\text{ reserve}\\\hline
2&1744&1868&3208\\
3&700&1796&2740\\
4&216&1590&1740\\
5&0&1242&1132\\
6&0&828&764\\
7&0&414&516
\end{array}
\]
For reproducibility the only negative combined A entries are \((-144,-176)\) at k2,3 when w2, at least \(-140\) at k3 when w3, and at least \(-54\) at k4 when w4. The corresponding debt bounds multiply by \(8-k\). The W-last bounds multiply the displayed negative M entries by their exact \(8-\max(w,z)\); if any such debt survives, both actual z6 and z7 are available. They supply \(2\cdot98+316=512\) for w≤6 and \(98+316=414\) for w7. If no W-last debt survives, keep its nonnegative contribution. Every row is therefore strictly positive after the actual shared carriers; even w2 leaves at least \(3208+512-1744-1868=108\). It is material here that the two readings were added in an actual common k/z slot and not separately normalized or divided by two.

All possible \(h,f\) satisfy one of these statements. Thus every real roof word pays after adding both unequal actual D/F orders within the same P, and the true b-positive completions only improve the result. This proves the claimed fixed joint score, without scanning roof words, cutoffs, or full extensions.

## Optional direct fixed pair if the predecessor difference has one name

If \(I_F\setminus I_D=\{x\}\), the original actual pair D,F is already balanced. Any genuine \(F\prec D\) word permits swapping the two names (D has the weaker predecessor set, and their true sole successor is common), so \(N(F\prec D)\le N(D\prec F)\). In the opposite direction, if x is not between D and F then the swap again works. When the actual order has \(D,x,F\), rotate their three named positions to \(x,F,D\). The point x belongs to the actual marked ideal, and all its genuine predecessors already precede D: its roof predecessors must belong to \(I_D\) because the difference has size one, and its root predecessors are already below D. Moving F to x's former position crosses no other F predecessor, and moving D to F's former position crosses no D successor because G is genuinely after both. This is an injection separately from each of the two classes into \(F\prec D\); hence \(N(D\prec F)\le2N(F\prec D)\). It is a fixed pair on the complete original law. This proof is optional; the signed theorem above already pays this case without invoking the fixed side comparison.

## Independently reviewed extension: distinct, not necessarily nested

Assume both actual roof predecessor ideals of D and F are nonempty and distinct; they need not be nested. After fixing a genuine roof word, let d_D and d_F be their last occupied ranks, h=min(d_D,d_F), and f=max(d_D,d_F). Their union has at least two real roof points, so f≥2, and the true shared successor G has cutoff g≥f. The two actual orientations have effective threshold pairs (h,f) and (f,f), counted once each with the unchanged W and G cutoffs and the same original fixed comparison score. When the cutoffs tie they give equal contributions in this one roof word, not a global twin symmetry. Every scalar estimate above uses only these thresholds and the genuine common successor, so belongs to this larger case. The separate optional singleton-difference fixed-pair proof still requires nesting. The joint lowest margin 108 was independently reproduced. The retained width and remaining exterior hypotheses are unchanged; no entire native key is credited.
