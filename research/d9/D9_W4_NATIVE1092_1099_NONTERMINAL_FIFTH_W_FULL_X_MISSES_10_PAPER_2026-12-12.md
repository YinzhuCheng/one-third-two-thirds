# Native #1092/#1099: W above the whole roof and incomparable to G, nonterminal X misses literal 10

Use the genuinely marked native roof \(A=(r,6,8,10),B=(s,7,9)\), with \(A_c<B_3\), \(c=1,2\). The original retained P has width four and D9. The roof-free names are the actual chain \(K_1<K_2\), both incomparable to u. There are exactly five other exterior names \(W,D,F,G,X\), with \(W\parallel K_2\), D,F,G,X truly above \(K_2\), \(X>D,F\) and \(X\parallel G,W\), and \(W\parallel G\); W truly succeeds every roof name. This note only handles \(10\parallel X\), not the already proved \(X>10\) branches. It allows all actual G dependencies on D/F, keeping the same original \(q=[u\prec b]\), \(v_0=[v\prec u]\), \(Q=3N_q-Z,V=3N_{v_0}-Z\), and the fixed \(15Q+2V\) score. A positive score excludes simultaneous strict \(2/3\) majorities in the original directions (and, given both true majority orientations, gives a fixed balanced pair).

## 1. True degree gates and the same exact W insertion

Literal roof10 has exterior incomparability allowance five in both natives. The two K, D,F, and X already use all five because \(10\parallel X\) and \(D,F<X\). Hence \(G>10\). Literal roof7 has allowance four, so \(X>7\) by the same five-name argument. If X also misses 9 then G must succeed 9 in #1092 (allowance five there); in #1099 9 has allowance six and the true W already succeeds it, so G is not thereby forced above 9. We keep both legitimate possibilities without guessing the last roof position. In every true roof order, the union of G/X roof ideals contains all four A names and the first two B names, so its last occupied rank is at least six.

Fix any actual relative order of D,F and name them D,F in that order for this count. Let \(m=0,1,2\) be the deepest actual predecessor of G among those two, zero if none. Neither can truly follow G (that would force \(G<X\)). Let \(x\le y\le u\) be the actual effective D,F,X cutoffs, and g the true G cutoff. In a given roof order put \(v=\operatorname{pos}(7)\), \(h=\operatorname{pos}(10)\). Then
\[
u\ge \max(x,v),\qquad g\ge h\ge4,\qquad z:=\max(u,g)\ge6.
\]
If D has a singleton true roof ideal, its sole point is a genuine root. In that case, when \(m=2\), G must additionally succeed roof7. Indeed D cannot succeed 7, and if neither G nor its actual predecessor F succeeded 7 then K1,K2,D,F,G are five incomparable names there, above allowance four. Thus for this case \(g\ge \max(v,h)\), a stronger bound using real structure rather than a surrogate correlation. No assumption about G succeeding 7 is made for \(m=0,1\).

For any fixed actual four-name order of D,F,G,X with true effective cutoffs \(a\le b\le f\le z\), W is still genuinely at gap7 and independent of all four names. At each choice of their actual ordered gaps there are precisely \(1+n_7\) W placements, correcting the true W-first possibility only when all four are at gap7. Use the exact previously proved b-zero primitive with \(S=(-36,-18,5,27,42,44,27)\), \(B_a(k)=\sum_{i=a}^k S(i)\), \(M_{a,b}(l)=\sum_{k=b}^l B_a(k)\):
\[
C(a,b,f,z)=(2+[z=6])\sum_{k=f}^{6}M_{a,b}(k)+3M_{a,b}(6)+4B_a(6)+118-19\epsilon,
\qquad \epsilon=[W\parallel K_1].
\]
Empty sums are zero. Each lower bound takes \(\epsilon=1\); this removes only a fixed nonnegative constant. The true positive b-slots can separately add nonnegative Q,V as before. For \(w'=\max(y,g)\), the complete moving-G insertion contraction is
\[
\begin{split}
P_m(x,y,u,g)={}&C(x,y,u,z)+C(x,y,w',z)\\
 &+[m\le1]C(x,\max(x,g),w',z)+[m=0]C(g,\max(g,x),w',z).
\tag{1}
\end{split}
\]
Its terms are G after X, G between F and X, G between D and F if legal, and G first if legal. These are disjoint actual order states even in tied gaps; no fictitious advantage is added for an X/G order. If \(x\ge2\), every first cutoff used in (1) is at least two (g≥4), hence each C strictly positive by the earlier \(B_2,M_{2,2}\) guard. For completeness \(B_2(2..6)=(-18,-13,14,56,100)\), \(M_{2,2}(2..6)=(-18,-31,-17,39,139)\), and the minimum suffix sum of the latter ending at6 is positive. Increasing the second cutoff removes only those negative early entries, or leaves a termwise positive suffix; \(a\ge3\) has only positive S from the outset. Thus if D's actual roof ideal has at least two genuine points we are done word by word.

## 2. One crossing of the true F layer; two scalar cutoff boundaries

For each actual x,u,g, changing y remains within \([x,u]\). The minimum of (1) is at \(y=x\) or \(y=u\). This follows by computing the actual layer removed when y rises from \(k<u\) to \(k+1\): F sits at k, D at \(d\le k\), and X is later in gap at least u. The following details are included to ensure that the statement applies when X can be early, unlike the previous proof for \(u=6,7\).

For \(m=2\), G must be after F in the literal real word. Its possible positions, X and W have a nonnegative common carrier independent of the actual d, and the signed layer has sign \(B_x(k)\). For \(m=1\), G truly follows D but is independent of F and X. Its exact carrier after summing X gaps and W for each \(d\le k\) is
\[
(7-u)(9-\max(d,g))+(7-\max(u,g))_+ +20-2\max(d,g)+(9-u)[k\ge g].
\tag{2}
\]
For each X gap \(l<7\), G below7 has \(7-\max(d,g)\) possible gaps, plus respective true insertions if G shares l or k; G at7 has two W orders. For X at7, a G gap below7 sees two W places, and G at7 gives six labeled W/G/X orders. This gives (2) without requiring the same G order in different X positions. The score of each such completion is \(S(d)\).

For \(m=0\), G may be first and the corresponding signed layer for fixed d is
\[
(9-u)\sum_{t=g}^6 S(\min(d,t))
+\left((9-u)([d\ge g]+[k\ge g])+(7-\max(u,g))_+
       +2(7-u)+6\right)S(d).
\tag{3}
\]
The two indicator terms are additional named G insertions if it shares D or F's gap, including three legitimate orders if it shares both. For X earlier than7 its extra shared-gap insertion can occur only if X is at least g, producing \((7-\max(u,g))_+\); for G at7 there are two W places per early X, or six when X is at7. G cutoffs below7 carry one W placement when X is earlier than7 and two if X is at7. The same earlier X/G or later G arrangements therefore contribute the real \(S(\min(d,t))\), not a substituted terminal score.

For \(k<g\), after summing \(d=x,\dots,k\) each of (2)–(3) gives positive common multiples of \(B_x(k)\). At \(k=g\), weights for d≤g again only change by positive scaling, and (3) may add a positive multiple of \(S(g)>0\). No already positive layer can turn negative then. After k=g, the coefficients of existing \(d\)'s no longer change, and each new term with \(d>g\ge4\) is positive in (2) and (3), including every \(S(\min(d,t))\). Thus the signed removed layer changes from negative to positive at most once. Raising y subtracts these layers; the score first rises and then falls, so its minimum is an endpoint. The argument covers all \(m\) in the same original score, without robustness assumptions about true G precedence of a particular gap.

Among possible u for a fixed g, there are only two upper scalar ranks 6,7. For all \(u\le5\), we necessarily have \(g=6\) or7. In that range and at the endpoint \(y=x\), raising u from k to k+1 removes X at gap k and all G placements are later than this k, giving one positive actual tail carrier times \(M_{x,x}(k)\). When \(y=u\) moves with u, the removed layer consists exactly of words with F at k: old X at k already forces F at k. Since G is still later, its signed total is one positive actual tail carrier times \(B_x(k)\). Each has at most one negative-to-positive crossing. Therefore the only needed lower-range u endpoints are \(u_0=\max(x,v)\) and 5, if \(u_0\le5\); keeping 6,7 separately completes the scalar cutoff boundary reduction. This is a relaxed bound preserving the actual input \(x,v,h\) and one true coefficient; it is not a search of possible X or G roof ideals.

## 3. True three-rank moment, not a roof-by-roof sign check

Assume D's genuine roof ideal is a singleton \(\{\tau\}\), \(\tau=r\) or \(s\). Then \(x=\operatorname{pos}(\tau)\) is the exact first cutoff on each genuine roof word. For each \(m,x,v,h\) define a lower primitive \(\Gamma_m(x,v,h)\) as follows. Let g range from h to7, with floor \(\max(h,v)\) for m2. For each g, take \(u\in\{6,7\}\) at least \(\max(x,v)\), and also the two ranks \(\max(x,v),5\) when allowed by \(g\ge6\) and \(\max(x,v)\le5\). Use both y endpoints for each such u and take the least value of (1) with \(\epsilon=1\). By Section 2 this lower primitive controls the exact signed sum at that same true roof rank triple even before knowing which larger cutoffs realize it. The input rank of roof10 is h, not a free cutoff per word.

Here are explicit count formulas for the joint marked roof ranks. Let \(T=\{1,\ldots,7\}\setminus\{x,v,h\}\), with repeated indices giving count zero. If \(\tau=r\), choose ranks \(b_1\in T\) below v and \(b_3\in T\) above v. The remaining two positions are A2,A3 in increasing order and must each lie strictly between x and h; impose also \(b_3>A_c\), namely \(b_3>x\) if c1, or \(b_3>\min(T\setminus\{b_1,b_3\})\) if c2. The number of choices satisfying these conditions is the exact multiplicity \(N_{c,r}(x,v,h)\). If \(\tau=s\), require \(x<v\), choose \(b_3\in T\) above v, and put A1,A2,A3 at the remaining three positions, all strictly below h and in order; again require \(b_3>A_c\). The number of such choices is \(N_{c,s}(x,v,h)\). These scalar rank-product counts carry all true orders; no per-order signs are tested, and \(\Gamma\) does not vary within a fixed rank triple.

For reproduction, the exact scalar computation is \( \sum_{x,v}N_{c,\tau}(x,v,h)\Gamma_m(x,v,h)\), using the two prefixes \(B_a,M_{a,b}\) in (1). The counts of true roof words by h=4,5,6,7 are \((1,4,10,19)\) for c1, and \((1,4,10,16)\) for c2. The native c2 condition deletes three c1 words only with h7 (if B3 precedes A2, A exhausts last). The signed moment values at h4/5/6 are thus common; the h7 contributions and total are separately:
\[
\begin{array}{c|c|rrr|rr|rr}
m&\tau&h4&h5&h6&h7(c1)&h7(c2)&\text{total }c1&\text{total }c2\\\hline
0&r&548&3240&6952&14584&11510&25324&22250\\
0&s&1428&5708&9511&14374&13626&31021&30273\\
1&r&-465&2343&4950&12703&9926&19531&16754\\
1&s&1329&5145&7425&12493&12042&26392&25941\\
2&r&-214&356&-1552&4446&3094&3036&1684\\
2&s&886&3028&1279&4040&4798&9233&9991
\end{array}
\]
The smaller local values are permitted to be negative; the original roof-word union is required. The positive minimal total 1684 crucially uses the proved true bound \(G>7\) when \(m=2,D\) has a singleton. If one drops that degree fact the relaxed bound can be negative; no claim about a different P is inferred.

This proves \(15Q+2V>0\) on the full moving-G gate \(10\parallel X,W\) genuinely above the whole roof and \(W\parallel G\). It sums all actual D/F orders (possibly with different real m) at that same original score. It completes the stipulated W-full/W∥G nonterminal fifth-X line jointly with the previous \(X>10\) proofs. It supplies no coverage where W itself lies in a true earlier roof slot or is truly below G, and no formal native key without exhaustive source joining.

## Independent review

The reviewed formula covers m=0,1,2. Actual roofs 10 and 7 contribute the necessary capacity gates; deleting the latter required relation gives a spurious negative lower bound, not a counterexample. The true minimum bound is 1684. Both original marked comparisons remain fixed. No whole original key is credited.
