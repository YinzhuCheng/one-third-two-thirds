# A nonnegative suffix decomposition for fixed statistics on a lower ideal

## Statement

Let \(P\) be a finite poset with a specified lower ideal \(B\). Write \(H=P\setminus B\), and let \(A\) be a lower ideal of \(B\) contained in the strict predecessor set of every element of \(H\). Both \(B\setminus A\) and \(P[H]\) may be arbitrary posets. Let \(F\) be any real-valued function of the order induced on \(A\) by a linear extension. For any induced subposet \(J\) containing \(A\), put
\[
M_F(J)=\sum_{\lambda\in\mathcal L(J)}F(\lambda|_A).
\]
For an upper ideal \(S\) of \(B\) disjoint from \(A\), define
\[
c(S)=\#\{\eta\in\mathcal L(P[S\cup H]):\text{the first label of }\eta\text{ is in }H\}.
\]
When \(H\) is empty use \(c(\varnothing)=1\), and all other coefficients zero. Then
\[
M_F(P)=\sum_{\substack{S\text{ upper in }B\\S\cap A=\varnothing}}c(S)M_F(B\setminus S).
\]

## Proof

Cut each extension immediately before its first label in \(H\). The prefix is an actual ideal \(J\subseteq B\), and it contains \(A\). Write \(S=B\setminus J\). Conversely, any extension of \(J\) can be followed by any extension of \(P[S\cup H]\) beginning in \(H\). No relation goes from the suffix back to \(J\): this holds for the base labels because \(J\) is a lower ideal of \(B\), and for the added labels because \(B\) is a lower ideal of \(P\). All other cross-cut relations are respected by concatenation. The statistic is read entirely in the prefix. The cut is uniquely determined, so both total weight and signed weight give the asserted identity.

Equivalently, \(c(S)>0\) precisely when some minimal element of \(P[H]\) has no predecessor in \(S\). For each such eligible first label, the contribution is the number of extensions remaining after deleting it. In particular \(c(\varnothing)=|\mathcal L(P[H])|\) when \(H\ne\varnothing\). Hence a weak signed inequality need only be checked on genuinely positive-weight ideals; a strict inequality on \(B\) then implies a strict one on \(P\).

For a pair in \(A\), take \(F=1\) and \(F=\mathbf1_{x\prec y}\) to transport total and hit counts with the same coefficients. If the base complement is two chains, \(S\) is made of two chain tails, but all their real interleavings are counted by \(c(S)\). In general the two remaining lengths do not determine the weight of a given base word. For example, with base antichain \(a,b,c\), added \(z>a,b\) has two placements in the base word \(abc\) and one in \(acb\), despite identical remaining-length vectors after \(a\).

## D377 application with unequal releases

In the marked D377 family with nested releases, the actual first-exterior prefix contains the compulsory twelve labels. After removing cutoff labels it has \(A\) of mask 3071 and a nonempty prefix of \(P_2<C<G_1<G_2\). At each fixed early ideal the number of real exterior suffixes is independent of the early order, so it multiplies both comparison counts equally. The only base ideals required by the theorem have chain-prefix lengths \(s=0,\ldots,4\). The corresponding \((Z,N(xy))\) are \((7992,3996),(15910,9314),(23312,14508),(28307,18203),(33302,21898)\). Each has positive \(2Z-3N\); each nonempty prefix has positive \(2N-Z\), while the empty prefix ties. The theorem therefore yields strict bounds \(1/2<\Pr(x\prec y)<2/3\) in the specified models, regardless of unequal true exterior successors of the cutoff labels. This is an application to a stated continuation family, not a registry update.

The first-added-label cut was supplied in the external D377 reply of 2026-12-14 (proof entitled *不同释放下界下的非负删尾计数*); this note states and verifies its extension to arbitrary internal order on \(H\). No external attachment is reproduced here.
