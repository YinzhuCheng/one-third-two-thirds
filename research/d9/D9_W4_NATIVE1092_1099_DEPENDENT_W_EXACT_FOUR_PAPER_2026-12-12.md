# Native #1092/#1099: exact four nonK, genuine dependence of W

Use a genuine marked lower ideal \((0,0,1,1,7,7,23,39,87,\omega,343)\) with \(\omega=183,247\). Roof chains are \((r,6,8,10),(s,7,9)\), with cross relation \(r<9\) or \(6<9\), respectively. The retained poset itself has width four and D9. The actual two-part exterior decomposition is \(K_1<K_2\) roof-free and both incomparable to \(u\), and exactly four true nonK \(W,D,F,G\), with \(W\parallel K_2\) and the other three above \(K_2\). All four are above the four marked roots, as in the original entrance. Keep \(q=[u\prec b],v_0=[v\prec u]\) in the full original extension distribution, and write \(Q=3N_q-Z,V=3N_{v_0}-Z\). A scoring conclusion \(15Q+2V\ge0\) only excludes simultaneous \(>2/3\) in the two original directions; if both original directions are majorities it gives a fixed balanced pair. Existing proofs handle W independent of all three; that case is not repeated.

## Direction is forced but the branch is not empty

Any comparison with \(X\in\{D,F,G\}\) is necessarily \(W<X\): if \(X<W\), then \(K_2<X<W\) contradicts \(K_2\parallel W\). There are three actual numbers \(m=1,2,3\) of such successors.

The included fixtures establish genuine D9 width-four feasibility (not consistency with a no-balance hypothesis). Append the listed six closure masks for \(K_1,K_2,W,D,F,G\) to the preceding native ideal, with zero-based full name indices \(11,12,13,14,15,16\). For \(m=1\) on #1092 take \((11,2059,2079,14367,6847,7679)\). The incomparability degrees are \((1,3,4,9,5,9,9,9,9,9,9,8,9,9,8,6,4)\) and the antichain \(\{5,6,12,13\}\) attains width four; a four-chain cover is \((0,2,4,6,8,10,16),(1,5,7,9,15),(3,11,12,14),(13)\). Both original comparisons actually have the stated majority orientation: the exact counts \((Z,N_q,N_{v_0})\) are \((1660358,554243,588289)\).

For \(m=2\) on #1092 take \((11,2059,31,14367,15039,7679)\). The incomparability degrees are \((1,3,4,9,5,9,9,9,9,9,9,9,9,8,8,5,4)\), with antichain \(\{5,6,11,13\}\), and the same four-chain cover applies. The comparison counts are \((1969494,666930,656649)\), also with both actual majority orientations. Both sets of counts are reproducible using the standard ideal recurrence: for each legal addition of label 1 to an ideal containing label 2, increment \(N_q\) by the count for that prior ideal; for the addition of label 2 with label 3 already present, increment \(N_{v_0}\). There is no need to enumerate any family for the proofs below.

## Full gate: m=3 with any genuine successor diagram

W is always first among the nonK. Fix a genuine roof word. Let \(w\) be W's true earliest roof gap and fix one true D/F/G relative order consistent with their actual induced poset. Let \(j\) be W's actual roof gap and \(d\ge j\) the actual roof gap of the first K2-successor. Let \(\epsilon=[W\parallel K_1]\). The prior exact b-zero reinsertion shows nonnegative positive-b contributions and gives for each such arrangement the signed K sum
\[
H(j,d)=S(j)+(d-j+1)L(j)+\epsilon \binom{d-j+2}{2}J(j),
\]
where \(S=(-36,-18,5,27,42,44,27)\), \(L=(7,18,23,22,15,2,-17)\), and \(J=(17,11,5,-1,-7,-13,-19)\), for \(j=1,\dots,7\). These are from \(15Q+2V\), with all true same-gap orders for W and its following names counted as specified. Unlike the independent-W proof, now \(w=1\) is possible. This must be dealt with first.

If \(w=1\) in this actual roof word, sum W over the real gaps \(j=1,\dots,d\) before taking any bound. Its resulting \(F_\epsilon(d)=\sum_{j=1}^d H(j,d)\) is
\[
F_0=(-29,-22,31,128,255,386,483),\qquad
F_1=(-12,40,171,378,640,918,1155).
\]
Both change sign once from negative to positive. In a fixed true D/F/G order, let \(x\le y\le z\) be its effective earliest roof gaps, obtained by running maximum of the three genuine cutoffs. Given the actual first successor gap \(d\), its true later-two carrier is
\[
[d\ge x]\sum_{e=d}^7 [e\ge y](8-\max(e,z)).
\]
The uncut carrier at the same d is \(M_d=(8-d)(9-d)/2\). The ratio of the two carriers is the nondecreasing multiplier \([d\ge x]\) times the tail mean, on \(e\ge d\) under weights \(8-e\), of the nonnegative nondecreasing function \([e\ge y](8-\max(e,z))/(8-e)\). Use the multiplier at the first positive \(F_\epsilon\) as a common bound (upper on the debts and lower on the positives). The baseline signed totals \(\sum_d M_dF_\epsilon(d)\) are \(3642,14598\), respectively. If the multiplier at the first positive entry is zero, all initial debts vanish and the true last entry is still positive. All same-gap orders are exactly those already fixed. Thus the roof words with \(w=1\) close without using any donor.

For roof words with \(w\ge2\), and for \(j=2,\ldots,6\), \(H(j,d)\ge0\) in the entire range \(j\le d\le7,\epsilon=0,1\), by the displayed quadratic. At \(j=d=7\), \(H=10-19\epsilon\). In a fixed true roof word with \(w\le6\), the possibly negative state \(j=d=7,\epsilon=1\) is paid by \(j=6,d=7\) with the same following order and exact following gaps: \(H(6,7)=9\). It is a valid W placement; all three targets remain later in the actual word, and the true set of K states was already summed in H. If \(\epsilon=0\), no negative state remains.

If W succeeds both roof maxima 9 and 10, then it succeeds the entire roof, and all three D/F/G do also. Width four is then impossible: the roots/roof/K admit a three-chain cover \((a,u,r,6,8,10),(b,s,7,9),(v,K_1,K_2)\); any antichain containing W can include only at most one from the K chain; any antichain containing a D/F/G name can only contain those three. Thus W misses one or both actual maxima. If both are missed, every roof word has \(w\le6\) because its last label must be a roof maximum.

If W misses exactly one roof maximum R, W and the three successors lie above the other whole roof chain. A true width-four antichain cannot contain W (with W the only possible additional names are a single K and a single name on R's chain, total at most three). It cannot consist solely of roots/roof/K. Therefore it includes all three D/F/G, incomparable, and one roof point on R's chain incomparable to all of them. Hence none of D/F/G truly succeeds R. In particular the four nonK names can all occupy gap 6 in the true roof word with R last, provided their actual relative order is respected.

Partition true roof words by deletion of the actual R, preserving the entire true order of the other six. R has at least three genuine roof predecessors, so at most three positions besides the final place. The final placement is legal and supplies a donor, with \(w\le6\). Each same-stratum \(w=7\) word has only the potential debt \(-9\) for each actual successor ordering, since W and D,F,G must share final gap 7. At the donor roof word, use \(j=d=6\) and put all three successors at gap 6 in that identical true relative order. This state gives \(H(6,6)=33\) for \(\epsilon=1\), paying all at most three such debts. Its own \(j=d=7\) debt, if any, was already paid by the disjoint \(j=6,d=7\) state. Both maps are within a single original poset and true roof-order stratum. All unused states are nonnegative. Thus the full stated \(m=3\) gate satisfies \(15Q+2V\ge0\).

## A shared late-carrier principle

For a genuine roof word, fixing the real order of exterior labels does not force equal gaps to lose any orders: each fixed order counts exactly once, and all real order states are added. Set \(B_x(k)=\sum_{d=x}^k S(d)\) (zero for \(k<x\)). If two later names have effective real lower gaps \(y\le z\), then after actual interface \(k\) the late carrier is
\[
P_{y,z}(k)=\sum_{e=\max(k,y)}^7(8-\max(e,z)).
\]
As in the \(w=1\) proof, \(P_{y,z}(k)/\binom{9-k}{2}\) is nondecreasing in \(k\), by a tail mean of the nonnegative nondecreasing function \([e\ge y](8-\max(e,z))/(8-e)\). For only one later name with cutoff \(z\), the corresponding carrier is \(8-\max(k,z)\), whose ratio to \(8-k\) is also nondecreasing. More generally its ratio to \(8-\max(k,z_0)\), for \(z\ge z_0\), is nondecreasing. These properties persist after multiplying by a left-truncation indicator. Thus a signed primitive sequence with negative entries only before positive entries and positive total under a baseline carrier remains nonnegative after any of these true carrier substitutions. If the separating multiplier is zero, there is no surviving initial debt; positivity holds if a positive last entry survives. This assertion compares unnormalized totals with the same true roof word and fixed scoring.

## Full gate: m=2

Let D be the sole W-incomparable successor and fix the genuine relative order of F,G. Neither F nor G can truly precede D, as that would imply \(W<D\); thus D-first is always a legal order. Any of the at most two other D positions requires W to be the first nonK name. In the D-first state W can be first or second, but not later. At their common interface \(k=\max(g_W,g_D)\), if D has true first legal gap \(x\), the two W positions contribute precisely
\[
 [k\ge\max(w,x)]\, A^*_{w,x,\epsilon}(k),\qquad
 A^*_{w,x,\epsilon}(k)=\sum_{j=w}^k H(j,k)+B_x(k).
\tag{2}
\]
The first term has D at \(k\), W earlier in the actual word, and the second has W at \(k\), D earlier in the actual word. This partitions the actual two gap-tie orders. Both use the real carrier \(P_{y,z}(k)\) for the two later successors, where their actual lower bounds, if necessary replaced by a running maximum, are \(y,z\).

When \(w\le6\), the other D positions with W first are covered by the pointwise-in-roof parts of the \(m=3\) argument (including \(w=1\)). For D-first, the minimum over \(1\le x\le k\) of the consecutive ending sums \(B_x(k)\) is
\[
(-36,-54,-49,-22,20,44,27).
\]
To see it, subtract the largest \(B_1(x-1)\) of the eligible cutoffs from \(B_1(k)\), including \(B_1(0)=0\). Adding the sum of H in (2) gives one signed lower sequence for \(w=1\) (valid for both \(\epsilon\)) and another for \(w=2,3\):
\[
\begin{array}{c|r|r}
w&\text{lower sequence on available }k&\sum_k\binom{9-k}{2}\,\text{lower sequence}\\\hline
1&(-65,-76,-18,106,275,430,510)&824\\
2,3&(-54,-21,78,222,352,372)\ \text{on }k=2,\dots,7&2091
\end{array}
\]
The row \(w=2,3\) uses \(k\ge w\) (its first entry is dropped by the indicator when \(w=3\)). To verify these two rows by scalar substitution, the H sums for \(w=1\) are exactly the already displayed \(F_0,F_1\) and are greater with \(\epsilon=1\). For \(w=2,3\), subtract \(H(1,k)\), then for \(w=3\) also \(H(2,k)\); add the listed consecutive-ending minimum. The lower two rows satisfy the late-carrier principle under the actual indicator and actual \(P_{y,z}\). For \(4\le w\le6\) the scalar is nonnegative individually: at \(k=4\), \(H(4,4)\ge48\) pays the possible \(-22\); at \(k=5,6\) both terms are positive; and at \(k=7\) the sole possible \(-9\) term is paid by \(B_x(7)\ge27\). This proves all D orders for \(w\le6\).

When \(w=7\), for each fixed actual F/G order there are at most three possible W-first order states (the three positions of D), and all their W-first configurations have every nonK in gap 7. Their total debt is at most \(3\cdot9\). The guaranteed D-first state also has a W-second contribution \(B_x(7)\ge27\). It is disjoint from all these W-first states and pays all of them in the same original roof word. This proves full \(m=2\). A direct subgate is available too: if \(K_1<W\), \(I_D\subseteq I_W\) with difference at most one and D truly precedes F,G, then W,D give a fixed balanced pair by the Lambda exchange (only K2 is a predecessor difference in one direction, and there is at most one in the other; their successor sets coincide).

## Full gate: m=1

Rename so that W is truly below only G and incomparable to D,F. G cannot truly precede D or F. Fix an actual permitted relative order of D,F and name the earlier D in this local description. This changes neither the global original \(q,v_0\) nor the true subsequent carrier. G-last is always legal. If G-first or G-second is also legal, W must respectively occur first or among the first two, so these signed totals are exactly the preceding W-first and two-W-position calculations for \(w\le6\). In the G-last state W can occupy each of the first three positions before G.

Let \(x\) be D's true earliest gap and \(y\ge x\) the effective earliest gap of F (running maximum), and \(z\ge y\) the effective G cutoff. At the actual frontier \(k\) immediately before the insertion of G (largest gap of D,F,W), the joint earlier subtotal is
\[
 [k\ge\max(w,y)]R(k),\qquad
 R(k)=\sum_{\ell=\max(w,x)}^k A^*_{w,x,\epsilon}(\ell)+\sum_{e=y}^k B_x(e).
\tag{3}
\]
If W is first or second, F sits at \(k\) and (2) accounts for the actual earlier W/D frontier \(\ell\). If W is third it sits at \(k\) and the actual F gap \(e\) yields \(B_x(e)\) from all D insertions. Together their true last carrier is \(8-\max(k,z)\). In particular no part of (3) is a fictitious fourth position for W.

For \(w\le6,x\ge3\), the \(B_x\) terms are nonnegative since each retained \(S(d)\) is positive. If \(w=1\), the H sum in (2) is \(F_\epsilon(k)>0\) at all \(k\ge3\); otherwise each H term is nonnegative except for the last gap 7, where \(H(6,7)\) pays \(H(7,7)\) separately if needed. Thus (3) is already nonnegative. For \(x=2,w\ge4\), (2) is nonnegative as in \(m=2\); at \(k=4\) it supplies at least \(48+14\), which pays the least possible sum of \(B_2(e)\), namely \(-17\). At \(k\ge5\) the suffix sums of \(B_2\) are all nonnegative because its sequence starts with two negatives and the prefix through \(k=5\) is already positive. Hence (3) pays for this range too.

For the remaining \(x\le2\), a scalar lower bound independent of the actual allowed \(y\ge y_0\) is
\[
 L(k)=\sum_{\ell=\max(w,x)}^k A^*_{w,x,\epsilon}(\ell)
       + \min_{y_0\le v\le k}\sum_{e=v}^k B_x(e) .
\tag{4}
\]
Both (3) and (4) are used only at \(k\ge\max(w,y)\). This is the same consecutive-ending-sum minimum as in (2), now for \(B_x\) instead of \(S\). To make the arithmetic reproducible, the second term is \(M_x(k)-\max_{y_0-1\le v<k}M_x(v)\) with \(M_x(k)=\sum_{e=1}^k B_x(e)\). Thus it is a prefix maximum of one of just two scalar sequences \(M_1,M_2\), not an exterior-order or cutoff triple search. Substituting the explicit cubic-range H formula in (4) gives the following shared lower sequences. Within the displayed finite \(w,\epsilon\) ranges the same row is a lower bound, and all missing early entries are skipped by the real \(k\ge\max(w,y)\) condition:
\[
\begin{array}{c|c|c|c|r|r}
x&w&\epsilon&y_0& L(k)\text{ on }k=k_0,\dots,7&\text{baseline sum}\\\hline
2&1,2,3&0,1&2&(-58,-53,103,426,895,1429)&4296\\
1&2,3&0,1&1&(-144,-196,-104,138,574,1136)&438\\
1&4&0,1&1&(-135,23,322,654)&827\\
1&5&0,1&1&(-71,141,368)&437\\
1&6&0,1&1&(20,202)&242\\
1&1&1&1&(-84,-152,-79,255,935,1981,3318)&9210\\
1&1&0&3&(-208,-124,171,685,1337)&1684\\
1&1&0&2,\ z\ge6&(-195,-262,-178,117,631,1296)&1522
\end{array}
\]
For example, in the second row, the \(w=2\) primitive (\(\epsilon=0\)) begins \((-144,-196,-104)\), and for either \(\epsilon\) the \(w=3\) primitive (no gap-2 contribution) is bounded below by the same beginning on surviving indices; its positive suffix is bounded below by \((138,574,1136)\). The table uses \(8-k\) except in the last row, where it uses \(8-\max(k,6)\); the displayed sums follow by a scalar inner product. Every row has at most one change from negative to positive. The late-carrier principle therefore proves the claim on all displayed domains, and nothing about a specific actual configuration is inferred from the floor alone.

It remains to justify the last two rows exhaust \(w=1,\epsilon=0,x=1\), so there is no tacit generic statement at the bad uncut ranks. Both W and D have singleton true roof ideal at this roof word. Neither can succeed literal roof 7. The genuine exterior allowance four at roof 7 already includes the two K; hence both F and G must truly succeed 7. Thus effective \(y=1\) is impossible. If \(y=2\), the literal roof first two names are \(s,7\). Literal roof 10 has at least four symbols in its own chain through itself, so in this word \(10\) is in place at least 6. Literal roof 10 has exterior allowance five; it is incomparable to both K and to W,D,F, so \(G>10\), yielding \(z\ge6\). This is exactly the last displayed domain. Otherwise \(y\ge3\), as in the penultimate row.

For \(w=7\), in each fixed true D/F order at most three actual positions of G yield at most three W-first gap-7 debts of size \(9\). In G-last, the W-second arrangement \(D,W,F,G\) always exists, with \(B_x(7)\ge27\); it pays all of those debts and is counted only once. Any other W-second arrangement contributes another nonnegative \(B_x(7)\). The W-third state (possible in G-last) has signed sum \(\sum_{e=y}^7 B_x(e)\ge0\): for \(x=1\) the consecutive-ending minimum is 14, for \(x=2\) it is positive by the already noted signs, and for \(x\ge3\) each summand is positive. Thus the full \(m=1\) gate is proved.

## Scope of the resulting outer gate

For the exact four nonK with \(W\parallel K_2\), genuine \(K_1<K_2\) roof-free and both incomparable to \(u\), and D,F,G truly above \(K_2\), all actual W directions are now accounted for. In the dependent cases \(m=1,2,3\) there is always \(15Q+2V\ge0\); the independent cases were proved separately. The two original directions are fixed in \(P\); the true relative ordering of other labels only partitions equal-weight extension words, never selects a new comparison. No statement is made about real variable exterior tails, lack of a true exceptional W, K of different shape or size, or exhaustive entry for the four frozen native keys. In particular, there is no automatic change of formal proof coverage.
## Independent review

All three actual W-successor counts, the true small-gap degree gate, scalar coefficient bounds, and maximum-last donor were independently reviewed. This complements the exact-four incomparable-W theorem under the same retained width and K/outer assumptions. It does not advance formal whole-key coverage without an exhaustive source entrance reduction.
