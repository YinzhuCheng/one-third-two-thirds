# Three initial pairs and a first-place bound for one real exception

## Statement

Let \(P\) have exactly two minima \(a,b\) and two distinct genuine children \(u,v\) with complete strict predecessor sets \(D(u)=D(v)=\{a\}\). Suppose every remaining point truly waits for at least two of \(b,u,v\). Write \(R=P\setminus\{a,b,u,v\}\). When there is at most **one actual remaining point not above \(u\)**, at least one of the two fixed original-law comparisons \(u\prec b\), \(v\prec u\) has probability strictly greater than \(1/3\). This is an exclusion by two specified inverse directions, not a universal weighted ratio nor a claim that either resulting pair is automatically balanced. No width bound, D9 number, or canonical mask assumption is needed for this mathematical statement.

This proof uses the first-place monotonicity of [Bai–Chan, *A finite roadmap*, v2, “Deleting an ideal”](https://hexagonmath.org/api/v1/works/2612.01981v2/source?path=finite-roadmap_v7.tex). We reproduce the needed monotonicity from the shared-window argument, without invoking the preprint's width claims or any finite checker.

## Exact head counts on one retained law

For a genuine word \(\omega\) in \(\mathcal L(R)\), let \(j_x(\omega)\) be the one-based ordinal of the first **actual** \(R\) successor of \(x\), or \(|R|+1\) when none exists. Define
\[
 W=e(R),\qquad A=\sum_\omega j_v(\omega),\quad
 B=\sum_\omega j_u(\omega),\quad C=\sum_\omega j_b(\omega).
\]
An outside point waits for three actual predecessors whenever it waits for two of \(b,u,v\): it also needs \(a\). Hence none can occur among the original first three labels. Their literal choices split into the sets \(\{a,b,u\},\{a,b,v\},\{a,u,v\}\), with respectively three, three and two actual orders. Once one such head has occurred, the remaining named point has exactly its \(j_x\) literal insertion places into the held word. Thus
\[
 Z=3A+3B+2C,\qquad N(u\prec b)=A+2C,\qquad N(v\prec u)=3B+C.
\]
Equivalently
\[
 \delta_U=4C-3B,\qquad \delta_V=6B-3A+C.
\]
The original projection onto \(R\) is not assumed uniform: a fixed \(\omega\) has original multiplicity \(3j_v+3j_u+2j_b\). Uniform \(R\)-averages are only a notation for the three exact sums in these identities.

## First-place monotonicity and the finite run bound

For a true ideal \(J\), let \(\pi_i(J)\) be the chance that actual available \(i\) is chosen first in the uniform extension of the remaining poset. If \(J\subseteq K\) and \(i\) is available after both, then \(\pi_i(K)\ge\pi_i(J)\). Here is the shared-window proof. On the uniform order polytope of \(Q=P\setminus(K\cup\{i\})\) with unit ceiling, take \(X\) as the first upper coordinate for reinserting \(i\), and \(Y\) as the joint permissible volume for \(K\setminus J\). Both are coordinatewise nondecreasing: each inserted point is either free above the floor or constrained above by actual remaining successors, and freeing their upper bounds only enlarges the joint region. No remaining label is a predecessor of a deleted point of \(K\setminus J\), by ideal closure. These deleted labels are all genuinely incomparable to \(i\), since \(i\) is available after \(J\), and no successor of \(i\) can belong to the ideal \(K\) without \(i\). Thus their joint volume is \(XY\), not a product of independently averaged cutoffs. The order polytope is closed under coordinatewise meet and join, so the uniform measure is positively associated by FKG. If \(n=|Q|\), \(\ell=|K\setminus J|\), conversion from geometry to extension counts gives
\[
 \frac{\pi_i(K)}{\pi_i(J)}
 =\frac{n+\ell+1}{n+1}\frac{\mathbb E(XY)}{\mathbb E X\,\mathbb E Y}\ge1.
\]
The prefactor is particular to this unit-ceiling normalization; for the required monotonicity it can be dropped.

For \(x=b,u,v\), let \(p_x\) be the true probability that the first \(R\)-letter is in the class missing \(x\). The three classes are disjoint. Its initial run length has expected value \(\overline j_x-1\), where bars mean true uniform \(R\)-averages. At each step before the run ends, all initially available labels in the complementary class remain present and genuinely available. Their combined conditional probability of appearing next is at least \(1-p_x\), by monotonicity applied after the actual deleted ideal. For finite \(R\),
\[
 \overline j_x-1\le \sum_{k=1}^{m_x}p_x^k\le\frac{p_x}{1-p_x}\quad(0\le p_x<1),
\]
where \(m_x\) is the number of actual points of that class. The last inequality is strict when \(0<p_x<1\). No hazard inequality is asserted after freezing the full future exterior word.

In the sole-exception case, let \(X_0\) be the one possible point missing \(u\). It is a genuine minimum of \(R\): any \(R\)-predecessor would also miss \(u\). Put \(p=\Pr_R(X_0\text{ first})\), or \(p=0\) if absent. Then \(B/W=1+p\) exactly. If \(p<1/3\), \(C/W\ge1\) implies \(\delta_U>0\). Otherwise the actual \(X_0\) remains available during every initial run of points missing \(v\); its hazard is at least \(p\). Therefore \(A/W<1/p\le3\) (the sum has finite horizon, and if \(p=1\) the \(v\)-run vanishes). Now \(6B/W+C/W\ge9\), so \(\delta_V>0\). Every branch still gives an inverse selected by the true poset, not a choice conditioned on a particular extension.

One general sufficient consequence is worth retaining. Let \(p_0\) be the chance that the first actual \(R\)-letter genuinely waits for all three. If both inverse margins are nonpositive, putting \(w=C/W\) forces \(B/W\ge4w/3\), \(A/W\ge3w\). On the other hand the run inequalities give
\[
 2+p_0\ \le\ \frac{W}{A}+\frac{W}{B}+\frac{W}{C}\ \le\ \frac{25}{12w}.
\]
When both inverses are nonpositive, the relevant \(u,v\) means exceed one, and their finite run inequalities make the first comparison strict. Thus \(w\ge25/24\) or \(p_0\ge1/12\) suffices. This condition alone does not handle the actual two-exception case at \(w=1,p_0=0\).

## Genuine native application, and first remaining premise

In width-four cid769 with exactly one actual B genuinely waiting for \(b\), every roof waits for \(b,u\), the B waits for \(b,v\), and all normals wait for \(u,v\), including both possible specials in the no-extra-roof case. Thus the two-of-three gate is true and the sole-B signed cutoff analysis can be replaced by the argument above. This covers both roof-present and roof-absent native applications for which the first B already requires \(b\). It does not replace the signed fixed-weight estimates if some later use specifically needs those weights rather than merely excluding an original reference. The native row is already paper; there is **no** new grade credit here.

For illustration, append \((183,11,2063)\) to the original cid769 ten-point ideal. Then \(W=3996,\ p=2/9,\ \delta_U=1332\). Appending instead \((503,11,2063,6159,14351)\) gives genuine exact width four and D9 with strict \(b\)-minority; \(W=21450,\ p=4/11,\ (A,B,C)=(51480,29250,21450)\), so \((\delta_U,\delta_V)=(-1950,42510)\). The two cases genuinely use different exits. These exact counts merely illustrate the criterion.

The first new analytical obstruction for two actual misses of \(u\) is precise: \(B/W-1\) then includes a possible second position of the run, not only its first-place probability. The same finite hazard lemma survives, but relates the whole run to a first-place hazard too weakly on its own. The next proof should constrain the actual joint first/second occurrence mass, or use an additional true shared-release condition.
