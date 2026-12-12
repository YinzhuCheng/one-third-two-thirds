# Native #1092/#1099: W above the whole roof, moving G, and X above 10

Use the genuinely marked native roof \(A=(r,6,8,10),B=(s,7,9)\) with \(A_c<B_3\), \(c=1,2\) respectively. The original width is four and incomparability degree at most nine. The actual roof-free group is \(K_1<K_2\), both incomparable to u. The five nonK are \(W,D,F,G,X\), with \(W\parallel K_2\), D,F,G,X truly above \(K_2\), \(X>D,F\) and \(X\parallel G,W\), and \(W\parallel G\). In this note assume that W truly succeeds the entire roof, X truly succeeds 10, and G has at least one genuine predecessor among D,F. The latter includes the requested exactly-one predecessor case. This covers moving G in a genuine outer gate, not a choice of a late G in some conditioned word. The conclusion uses the same fixed \(15Q+2V\) or supplies a genuine fixed pair in one actual diagram exception; \(Q=3N_q-Z,V=3N_{v_0}-Z\) are the original fixed inverse excesses for \(q=[u\prec b]\), \(v_0=[v\prec u]\). As before scoring rules out simultaneous strict \(2/3\) majorities in the original two directions; inferring balance directly from a score also requires both directions to be majorities.

## 1. One terminal W insertion, not a fake terminal G

X must succeed roof7: if X omitted it, the actual two K, D,F,X account for five exterior incomparables at 7 whose allowance is four. Since X>10 as well, its true roof ideal \(I_X\) is the whole roof or all roof except literal 9. Hence its actual gap cutoff \(u_X=u\) is 7, except \(u=6\) when the sole omitted 9 is actually last. Do not assume G is after X. Fix an actual relative order of D,F, naming the first D in that count class, with true earliest cutoffs x and y (using the running maximum y). The three ordered names \(D,F,X\) have cutoffs \(x\le y\le u\). G cannot precede either as a true relation (that would imply \(G<X\)); let \(m\in\{1,2\}\) be its deepest actual predecessor among the two, indexed in the fixed actual order. Both true D/F orders are allowed if the pair is incomparable, with m changing as dictated by genuine ancestry. Let \(g\) be G's true roof cutoff combined with x, so \(g\ge x\). This maximum merely records that G must be after D in the selected order class, even if only the later F is G's actual predecessor. We need not force \(g\ge y\) before doing the actual insertions for m=2.

For a fixed actual order of the four names D,F,G,X, let \(a\le b\le c'\le z\) be its true effective cutoffs. W must be in roof gap 7, but otherwise is independent of those four. If \(d_1\le d_2\le d_3\le d_4\) are their actual chosen gaps, with exactly \(n_7\) at gap 7, W contributes exactly \(1+n_7\) named positions. The signed contribution in each is \(S(d_1)\) except when all four are at 7 and W is inserted literally first, in which case \(S(7)\) is replaced by \(H(7,7)=10-19\epsilon\), \(\epsilon=[W\parallel K_1]\). The true K insertions were already summed in S/H; intervening K cannot split or duplicate any W/G placement. Hence define the one-order primitive
\[
C(a,b,c',z)=
 \sum_{\substack{d_1\le d_2\le d_3\le d_4\\d_i\ge \text{cutoff}_i}}
 (1+n_7)S(d_1) -(17+19\epsilon).
\tag{1}
\]
The actual b-slot increments omitted by this b-zero calculation add nonnegative Q,V, with unchanged later slots and multiplicity. All signed floors can take \(\epsilon=1\) as the loss is exactly one constant per order. Put \(z=\max(u,g)\), \(v'=\max(y,g)\). In m=1 or2 the exact joint score of the four labels plus W, for that D/F order and actual roof word, is
\[
 P_m(x,y,u,g)=C(x,y,u,z)+C(x,y,v',z)+[m=1]C(x,\max(x,g),v',z).
\tag{2}
\]
The real positions are G after X, G after F before X, and (only m=1) G after D before F. Equal-gap placements of G in these positions are distinct original words. In particular (1)–(2) use the exact moving-G carrier, not a terminal truncation.

For concise scalar arithmetic in (1), use \(B_a(k)=\sum_{j=a}^kS(j)\) and \(M_{a,b}(k)=\sum_{l=b}^kB_a(l)\), with empty sums zero. Since \(z\ge6\), the primitive is also
\[
C(a,b,c',z)=[z=6]\sum_{k=c'}^{6}M_{a,b}(k)
 +2\sum_{k=c'}^{6}M_{a,b}(k)+3M_{a,b}(6)+4B_a(6)+108+10-19\epsilon.
\tag{3}
\]
The first two terms correspond to the fourth label at 6/7 and third gap at most6; the third and fourth terms have respectively two or three later labels at 7; the last term is \(5S(7)+(H(7,7)-S(7))\). This makes all envelope arithmetic below explicit using only the same \(S=(-36,-18,5,27,42,44,27)\).

If \(x\ge2\), every actual order in (2) is individually positive. For \(x\ge3\) all earlier S are positive and the all-seven state has \(108+H(7,7)\ge99\). For \(x=2\), \(B_2(2..6)=(-18,-13,14,56,100)\) has \(M_{2,2}(2..6)=(-18,-31,-17,39,139)\), each suffix ending at6 nonnegative (total112 at start 2). Raising the second cutoff from 2 to3 or4 deletes only negative terms of \(B_2\) from surviving \(M\)'s, and can eliminate only initial negative \(M\)'s; for second cutoff ≥4 all eligible \(B_2\)'s are already positive. Thus the truncated sums and remaining terms in (3) are nonnegative, strictly positive including the all-seven state. This proves in particular every shape whose first actual D has at least two genuine roof predecessors without further tally.

## 2. One crossing of each true G/F cutoff layer

We treat a fixed D/F order whose first name has singleton true roof ideal, hence a genuine root \(\tau\in\{r,s\}\), and \(x=\operatorname{pos}(\tau)\) on each actual roof word. For each fixed \(u=6\) or7, when minimizing (2) with \(y_0\le y\le u\) and \(g_0\le g\le u\), its minimum is at the four rectangular endpoints \(\{y_0,u\}\times\{g_0,u\}\). A true singleton y or g is of course kept fixed. For \(u=6\) the option \(g=7\) is considered separately, and its minimum in y is likewise at the interval endpoints. We prove these assertions by summing the whole layer that is removed when the corresponding lower cutoff increases, rather than estimating successive G positions independently.

For m=1 and \(g=k<u\), the removed layer puts G in actual gap k, D in gap \(d\le k\), and X in gap at least u. F can share G's gap in either true order, if allowed. For each d the true W/G completion weight, after summing F and X locations, is
\[
\begin{cases}
17-2\max(d,y)+2[k\ge y], &u=7,\\
24-3\max(d,y)+3[k\ge y], &u=6.
\end{cases}
\tag{4}
\]
For example with X at 7, F below7 has two W positions and F at7 has three, producing \(2(7-\max(d,y))+3\), with the extra 2 for the actual shared F/G gap. The additional X at6 contributes \(7-\max(d,y)+[k\ge y]\). Likewise removing F at gap \(k<u\), with G still truly after D, gives a completion-weight factor for each \(d\le k\)
\[
\begin{cases}
20-2\max(d,g)+2[k\ge g], &u=7,\\
30-3\max(d,g)+3[k\ge g], &u=6,\ g\le6,\\
8, &u=6,\ g=7.
\end{cases}
\tag{5}
\]
For X at7, G can occupy any gap \(\max(d,g),\ldots,6\) with two W positions, can share F's gap if allowed, and can share X's gap in two named orders with three W positions. At X gap6 the additional contribution is \(10-\max(d,g)+[k\ge g]\) if \(g\le6\); if \(g=7\), G contributes two W positions at X=6 and six named positions at X=7. In the removed early layers W is not first, so only \(S(d)\) occurs.

In (4)–(5) the signed layer is the sum over \(d=x,\ldots,k\) of \(S(d)\) times the indicated positive weight. Before k reaches the displayed competing cutoff t (y or g), the weight is constant in d and its sign criterion is the signed prefix \(B_x(k)\). At k=t it is still constant, with only a positive rescaling, so no new sign reversal is introduced. Later the previous weights no longer change when k grows; the added \(S(d)\)'s are negative only at d=1,2, and then positive, and their weights stay positive. Therefore the signed removed layer has at most one negative-to-positive crossing. Increasing a cutoff subtracts these layers, so the minimum is at an endpoint.

For m=2, removal of an actual G gap \(k<u\) uses precisely \((9-u)\sum_{f=y}^kB_x(f)\), since F must occur by k and there is a single same-gap F,G order, and all X placements at 6/7 occur strictly later than k. This again has one sign change (prefix sums of a single-crossing \(B_x\)). Removal of F at k has a positive carrier for the remaining G and X independent of d≤k, hence its sign is that of \(B_x(k)\) for any fixed g. This proves both endpoint claims. These are analytic bounds on the actual same \(P_m\), not tests at depth-box vertices of original P.

## 3. Actual marked roof rank sum of the endpoint floors

For \(\tau=s\), use \(y_0=g_0=x\), and include \(g=7\) if \(u=6\). For \(\tau=r\), define small witness indices \(f_*,g_*\) respectively for the true roof ideals of F and G. Index 0 means the ideal is exactly \(\{r\}\), so its effective cutoff is exactly x. Otherwise it contains \(s\) or 6 (including the case \(G\)'s ideal does not contain r, but then it necessarily contains s). Choose one such true witness once: index 1 for s, index 2 for 6. A nonzero witness gives lower cutoff \(\max(x,\operatorname{pos}(\text{witness}))\) for that label, with upper u; for G also include the separate possible endpoint 7 if \(u=6\). The witness lower bound uses the true roof rank of the same name through all roof words; no scored comparison changes. X's ideal contains both witness names, so all endpoints are in range. If \(m=1\) and both indices zero with \(I_X\) missing 9, a direct original fixed pair exists independently of any score: if \(D\parallel F\), their true predecessors agree and only D may have the extra successor G; if \(D<F\), then F,G have the same true predecessors (the roots, both K, D and literal r) and only F has the extra successor X. Both follow from the original swap or one-successor rotation. The opposite order \(F<D\) cannot occur when the actual fixed order is D,F. This exceptional diagram is not counted as a nonnegative weighted case.

For exact reproducibility, let \(i,j,k,l\) be the genuine roof ranks of \(r,6,s,9\) respectively. Require distinct indices in \(1,\dots,7\), \(i<j,k<l\), and \(l>i\) or \(l>j\) for the native \(c=1\) or2. Let \(T=\{1,\dots,7\}\setminus\{i,j,k,l\}\). Then the whole-roof multiplicity of this marked rank quadruple is
\[
\mathcal N(i,j,k,l)=
\begin{cases}
|T\cap(k,l)|,& T\cap[1,j]=\varnothing,\\
[k<t<l],& T\cap[1,j]=\{t\},\\
0,& |T\cap[1,j]|\ge2.
\end{cases}
\tag{6}
\]
Indeed select the true rank of B2=7 in \(T\cap(k,l)\); the remaining two positions must be after A2=6 and then uniquely house A3,A4 in order. The sum of these genuine multiplicities is 34 for c=1 and 31 for c=2. In a term of (6), set \(x=i\) or k according to \(\tau\); \(u=6\) only for \(I_X\) missing9 and \(l=7\). Its lower score is the minimum of the values (2)–(3) at the certified endpoints. The following table is the sum against (6), with each column keeping one genuine \(\tau\), \(I_X\) type and m. For brevity the \(\tau=r\) rows list the lower envelope across the possible witness indices **after** summing with fixed witnesses, not within an individual roof term; the two index-zero exceptions are skipped in the respective m1/omits9 columns by the actual direct-pair argument. This is small marked-rank moment arithmetic, not an evaluation of signs for every roof word, original poset, or path.
\[
\begin{array}{c|c|c|rr}
\text{native}&m&I_X&\tau=r&\tau=s\\\hline
1092&1&\text{full}&9088&680\\
1092&1&\text{omits9}&7077&1613\\
1092&2&\text{full}&12258&6464\\
1092&2&\text{omits9}&5937&10617\\
1099&1&\text{full}&2794&3591\\
1099&1&\text{omits9}&1056&4524\\
1099&2&\text{full}&8098&7546\\
1099&2&\text{omits9}&1777&11699
\end{array}
\]
For a working check on weakest r column \((1099,m=1,I_X\text{ omits9})\), ordering the 9 fixed witness pairs as \((0,0),(0,1),(0,2),(1,0),\dots,(2,2)\) gives \((-8381,4892,1056,12964,17929,23095,8069,21951,12882)\); the negative first entry was replaced by the explicit genuine fixed-pair argument, not by a different scoring coefficient. Under the same method the other negative unused index-zero exception gives \(-2087\) in #1092; these can be genuine order-class obstructions, not claimed counterexamples on a full original P. Each original D/F relative order now either supplies an original fixed pair or has positive total at one fixed score. In the latter case for all such orders, their sum is the desired full original P inequality.

The proof leaves open the moving cases in which X omits actual 10, or G has no genuine D/F ancestor, or W is not truly above the entire roof. It does not re-prove joint-late W/G from the earlier manuscript or credit any frozen keys without exhaustive source coverage.

## Independent review

The exact G and W real ordered insertion weights, one-sign-change deletions, and literal rank bounds were independently reproduced, including the smallest reserve 680. The exceptional fixed-pair rotation is on the unconditioned true poset. This document remains conditional and changes no complete original key grade.
