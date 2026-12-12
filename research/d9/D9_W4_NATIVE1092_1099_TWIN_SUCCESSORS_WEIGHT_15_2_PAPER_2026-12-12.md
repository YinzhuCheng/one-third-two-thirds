# Native #1092/#1099: real twin successors, one shared coefficient \(15/2\)

This is a candidate for independent audit of the exact real twin subfamily, not native-key credit. Fix the same original true lower ideal of masks \((0,0,1,1,7,7,23,39,87,\omega,343)\) with \(\omega=183\) for native #1092 or 247 for #1099. Its chains are \((r,6,8,10),(s,7,9)\), and its true extra gate is respectively \(r<9\) or \(6<9\). The other marked names are \(a,b,u,v\). Work in retained true width four, D9. The actual set of exterior names incomparable to the whole roof is precisely the chain \(K_1<K_2\), both incomparable to \(u\). Exactly four other nonK names occur: \(W,D,F,G\). Here \(W\parallel_P K_2,D,F,G\); both D,F succeed \(K_2\); D,F are actual incomparable twins, with identical genuine predecessors and sole genuine common successor \(G\). In this retained four-name domain there are no other variable exteriors. An ordinal-sum tail may be counted by its exact extension factor only if the retained genuine width-four premise is preserved.

Let \(q=[u\prec b]\), \(v_0=[v\prec u]\) be the fixed inverse events under the uniform original extension law and \(Q=3N_q-Z,\ V=3N_{v_0}-Z\). We prove \(15Q+2V\ge0\). The coefficient is chosen once for the entire original P, and no comparisons or masses are normalized between roof words. Because D,F are actual twins with the same common successor, interchanging their names is a bijection on original extensions, preserves q,v0, and exchanges the D-first and F-first parts. It therefore suffices to prove the inequality on the complete D-before-F part, using all four genuine W positions. Do not merely condition on D-before-F in a non-twin poset and then double.

## Exact marked counts and common four-state contraction

Hold b in its true zero slot temporarily. Given an actual word of roof/exterior after removing the four roots, write t for its initial roof count and U for the number of true positive u slots. The four-root counts give \(Q=1-3U,\ V=4-3t+6U\): the common root zero slot has eight orders (three q, four v0), each true positive v slot contributes three (one q, no v0), and each true positive u slot contributes three (no q, three v0). For another genuine positive b slot the u-zero part contributes (4,1) and the positive u slots earlier, tied, or later contribute respectively (2,2),(1,4),(-1,2); there are at most two. Thus each genuine positive b slot only increases both excesses, so the true b-zero sum suffices. In the fixed coefficient the pointwise signed count is \(23-6t-33U\).

For a first nonK roof gap n, define
\[
 \begin{split}
 T_n&=(n+1)(n+2)/2,\quad I_n=n(n+1)(n+2)/6,\\
 S(n)&=23T_n-6I_n-33(n+2),\\
 L(n)&=23(n+1)-3n(n+1)-33,\quad J(n)=23-6n,\\
 H(j,d)&=S(j)+(d-j+1)L(j)+\epsilon\binom{d-j+2}{2}J(j),\\
 B_h(k)&=\sum_{d=h}^k S(d),\quad M_h(k)=\sum_{d=h}^k B_h(d),
 \end{split}
\]
where \(\epsilon=[W\parallel_P K_1]\), and empty sums are zero. \(S\) counts both K early; \(I_n\) sums their first slot among the weak pairs; \(n+2\) is the total number of leading zero K names in those pairs. \(L(n)\) is the sum with the first K early and the second in one genuine late slot; J is the value at a fixed pair of true late slots. When W is first at j and D is later at d, its allowed K2-late slots stop at the first true successor D, giving d−j+1 genuine positions; a late K1 is legal precisely for \(\epsilon=1\). These facts give H with the genuine shared-slot chain order retained exactly once.

Fix one actual roof word. Let \(h\) be the first true roof gap of D and F (the same because they are true twins), \(g\) that of G and \(w\) that of W. Thus \(g\ge h\). In the first three W positions, the common signed sum when the **last of \(W,D,F\)** is at gap k is zero when k<max(h,w), and otherwise
\[
 A(k)=
  \underbrace{\sum_{b=h}^k B_h(b)}_{D,F,W}
 +\underbrace{\sum_{j=w}^k B_h(j)}_{D,W,F}
 +\underbrace{\sum_{j=w}^k\sum_{d=\max(h,j)}^k H(j,d)}_{W,D,F}.
\]
Configure G in its actual later slot. In the fourth W position, \(D,F,G,W\), fix G's gap \(z\), sum D/F placements to \(M_h(z)\), and allow W all genuine later gaps. The exact common four-state score for this roof word is
\[
 C(h,g,w,\epsilon)=
 \sum_{k=1}^7 (8-\max(k,g))A(k)+
 \sum_{z=g}^7(8-\max(z,w))M_h(z). \tag{*}
\]
Co-gap ties are counted by actual order, including both W orders when both legitimate; each term corresponds to a different actual order state and no signed budget is subtracted twice. Since the roof is an ideal, all roof restrictions on an exterior insertion are its actual lower guards. These formulas use actual root-weighting and no arbitrary independence of roof orders.

## First gap at least two: uniform slot bound

The fixed scalar values of \(S(1..7)\) are \((-36,-18,5,27,42,44,27)\). W never has fewer than \(2+\epsilon\) actual roof predecessors: it is incomparable to K2,D,F,G and also K1 if \(\epsilon=1\), all outside the seven roof labels. Thus \(w\ge2+\epsilon\). In this range H(j,d) is nonnegative whenever \(j\ge2\) except \(H(7,7)=-9\) for \(\epsilon=1\). This follows directly from the displayed quadratic: for \(j=2,3,4,5,6\) the endpoint lower bounds over the available d and the two \(\epsilon\)'s are \(0,28,48,45,9\). For \(j=7\) the two values are 10 and −9. 

If \(h\ge3\), all \(B_h\) are nonnegative and the only potentially bad H at j=d=7 is paid by the actual W-middle term \(B_h(7)\ge27\) in the same k7 entry. Thus (*) is termwise nonnegative. For \(h=2\), \(B_2(2..7)=(-18,-13,14,56,100,127)\), and \(M_2(2..7)=(-18,-31,-17,39,139,266)\). In the W-last term, if any debt exists, the positive positions z5,6,7 are all available with at least unit W multiplicity; total debt is at most \(18\cdot6+31\cdot5+17\cdot4=331\), while those supplies sum to \(39+139+266=444\). If the actual G cutoff omits the earlier debts, that term is termwise nonnegative instead.

For the first term of (*), when \(h=2,w\ge4\), the first queried gap \(k=w\) is nonnegative: for w4 the possible first W-last-of-three subtotal \(\sum_{b=2}^4 B_2(b)=-17\) is directly paid by \(B_2(4)+H(4,4)\ge62\); for w5 or later there is no debt. Thereafter \(A(k)-A(k-1)=2B_2(k)+\sum_{j=w}^k H(j,k)\) is positive, with the possible −9 at k7 paid by \(2B_2(7)\). For w2 or3, the only possibly owing earlier positions are k2,3. Directly summing the same formula gives lower entries at k2,3,4 as \((-36,-16,148)\) if w2 (\(\epsilon=0\)), \((0,-16,112)\) if w3 and \(\epsilon=0\), and \((0,-11,131)\) if w3 and \(\epsilon=1\). At all later k the increment remains positive. At k4 alone the weighted base of each displayed sequence is positive against \(8-k\). The actual ratio \((8-\max(k,g))/(8-k)\) is positive and nondecreasing. Thus this one-change lower bound also pays against the actual carrier. This completes all h≥2, and in particular the genuine untouched donor words below may be reserved for their matching group.

## First gap one: constraints from the actual roofs

Here D,F genuinely have the very same single roof predecessor, a fixed root \(R_0=r\) or \(s\). The label 7 has outside incomparable capacity four, and K1,K2,D,F use all four places. Therefore both W and G genuinely succeed 7, so \(g,w\ge\operatorname{rank}(7)\ge2\). The label 10 has capacity five, so at least one of W,G genuinely succeeds 10 (otherwise K1,K2,D,F,W,G would provide six actual incomparables). For #1092 the same holds at 9, which also has capacity five. Hence
\[
 \max(g,w)=7\text{ for #1092},\qquad
 \max(g,w)\ge6\text{ for #1099}.
\]
In the latter case one of W,G also has the entire A roof chain up to 10, and both already include s,7, so their predecessor union contains the six roof labels other than 9. If the maximum is 6, the actual roof last name is 9. These restrictions use real predecessors, not independently maximal cutoffs.

For \(h=1,g=6,7\) the scalar formula (*) is nonnegative. Its values in actual order \(w=2+\epsilon,\ldots,7\) are
\[
\begin{array}{c|c|l}
\epsilon&g&C(1,g,w,\epsilon)\\\hline
0&6&(2108,1892,1221,605,199,52)\\
0&7&(1814,1598,1102,641,320,129)\\
1&6&(2130,934,368,102,33)\\
1&7&(1724,878,452,236,110).
\end{array}
\]
These and the next values are evaluations of a single scalar polynomial, not tests on individual extensions. They follow directly from \(B_1=(-36,-54,-49,-22,20,64,91)\) and the displayed formulas; e.g. obtain the sequence \(A(k)\) at its first available \(k=\max(h,w)\) and advance using \(A(k)-A(k-1)=2B_h(k)+\sum_{j=w}^k H(j,k)\). The only other bounds needed by the genuine roof-word pairing are shown here (entries are \(C(1,g,w,\epsilon)\) and \(C(2,g,w,\epsilon)\)):
\[
\begin{array}{c|c|rr|rr}
&&\multicolumn{2}{c|}{w=6}&\multicolumn{2}{c}{w=7}\\
\epsilon&g&h=1&h=2&h=1&h=2\\\hline
0&2&-863&-&-479&-\\
0&3&-683&1693&-389&799\\
0&4&-405&1755&-250&830\\
0&5&-83&1789&-89&847\\
1&2&-960&-&-498&-\\
1&3&-780&1596&-408&780\\
1&4&-502&1658&-269&811\\
1&5&-180&1692&-108&828.
\end{array}
\]
The dash is a combination not used by the donor argument. All figures refer to the doubled signed score \(15Q+2V\), not to the \(\lambda=8\) formula of earlier work.

## Preserving the real five-name stratum; the two low-right-root exceptions

Fix a literal order of the nonroot roof sequence \(6,7,8,9,10\). A donor puts the other root \(R_1\) first and \(R_0\) second, followed by that same five-name sequence. It is genuine because both roots precede their actual chain descendants, and the original cross gate (including 6 before 9 in #1099) remains valid. Such a donor has \(h=2\). We account for every possibly owing \(R_0\)-first actual word in this stratum, each with its own exact \(C\) from (*).

**If \(R_0=r\).** The other root \(s\) may be inserted in any actual available position before the first B descendant 7, but it must appear before 7. If \(t_7\) is 7's rank among the five nonroots, there are at most \(t_7\) such source placements after r. Every roof label at or after 7 has unchanged rank when \(s\) is put first. Both W and G genuinely require 7, so their true cutoffs \(g,w\) are unchanged by this pairing. Also \(g\ge3\) since G genuinely requires both r (via D,F) and s,7. There are at most \(t_7=\operatorname{rank}(7)-2\le g-2\) potentially owing sources. For g3,4,5 (w6 or7) every h2 number in the table exceeds \((g-2)\) times the absolute h1 debt, at each \(\epsilon,w\). This pays the entire proper stratum with one actual donor. The g≥6 source classes already pay.

**If \(R_0=s\).** The other root r must precede the first A descendant and 9. Thus at most one nonroot (the actual 7) can be before r, and there are at most two s-first sources. If the five-name stratum does not start with 7, r is second and g,w are unchanged by swapping the two roots. If it starts with 7, the possible s-first prefixes are \(s,r,7\) or \(s,7,r\). In the receiving word \(r,s,7\), any true threshold \(g,w\ge3\) remains unchanged, and a threshold 2 rises to3. This uses their actual requirement of 7. If both sources have g≥3, their paired donor pays by the table except possibly g3, \(w=7,\epsilon=1\), where the deficit is at most36. If one source has g2, G genuinely has no roof predecessor beyond s,7, so the other has g3; the same table gives joint residual deficit at most144 (the four possible residuals for \((\epsilon,w)=(0,6),(0,7),(1,6),(1,7)\) are \(0,69,144,126\)). There is no additional source in either stratum. Any stratum with one of these debts starts its nonroot order with 7, and \(G\)'s true roof predecessors are contained in \(r,s,7\), including s,7.

To pay those residual debts \(R_0=s\), use the real neighboring nonroot order with 6 first and 7 second. If the initial owing order begins \(7,6\), move 7 just past 6. If it begins \(7,9\), which can occur only for #1092, its full nonroot order is necessarily \((7,9,6,8,10)\); change it to \((6,7,9,8,10)\). In all instances the true chains and cross gate are preserved, and the relative order of 9 and 10 is preserved. At most two original strata send to one such neighbor (the sole possible duplication is the preimages starting \(7,9,6\) and \(7,6,9\)). The true receiving donor begins \(r,s,6,7\), followed by the remaining nonroot names in their actual unchanged order. Here \(h=2,g=4\). The true w is unchanged, because the earlier debt had \(g\le3\) and hence G did not succeed 10: the 10 capacity forces \(W>10\), so w is controlled by the position of 10 or of 9 if W also requires it. If the source begins \(7,6\), their ranks are unchanged. If the source begins \(7,9,6\), the rank of 9 can change, but 10 is still the last roof point in both words and W genuinely succeeds it, so \(w=7\) is still unchanged. 

The neighboring stratum has only one original \(s\)-first word (r must already precede the first nonroot 6); to avoid using a reserve twice, first pay its own h1/g4 debt. The same table gives receiving reserve at least \(1755-405=1350\) or \(830-250=580\) when \(\epsilon=0\), and \(1658-502=1156\) or \(811-269=542\) when \(\epsilon=1\), according to w6 or7. This pays up to \(2\cdot144\) in residual debt, once per real neighboring stratum. No g/w ranks or extension masses are imported from a different poset or a different shared W state.

The whole original unnormalized comparison count is the sum over these disjoint real strata (with their explicitly paid neighboring debts). It therefore has \(15Q+2V\ge0\) once positive b slots and the D/F-twin bijection are reinstated. This is a fixed-coefficient paper proof, not an assertion for arbitrary non-twin successor orders, for \(W\) in a deleted variable suffix, or for a full native key.

## Independent audit

The literal comparison polynomial, all low-slot scalar bounds, and both non-reused donors were independently verified. The smallest remaining secondary donor reserve is 542 before paying up to 288. The condition is actual D/F twins and retained width four in the stated domain. Neither complete native key is credited.
