# Width five: the two late-t reference orders at the (39,47) entrance

Original physical masks are \((0,0,1,1,2,7,15,39,47)\) on \(a,b,u,v,c,R,W,f,t\), under the true complete canonical naming of \(K_c=P\setminus U_P(c)\) with the first five heads prescribed. All names have the full strict predecessors indicated, and D9 holds. The actual exterior consists of all successors of \(c\). The original head orientation is \(a,b,u,v,R,c\), with \(W,f,t\) later. The two additional orientations in this note are:

- r9 literal \(\texttt{012354768}\): \(f\prec_T W\prec_T t\).
- r11 literal \(\texttt{012354678}\): \(W\prec_T f\prec_T t\).

Both share the two fixed true inverse directions \(P=[t<f]\), \(J=[t<W]\). Their other usable inverse is \(K=[W<f]\) in r9 and \(K=[f<W]\) in r11. Also \(C=[c<R],F=[f<c],V=[v<u]\) retain their original orientation. Write \(\delta(A)=3N(A)-Z\) under the actual full uniform law.

Use the [shared width-five proof](https://github.com/YinzhuCheng/one-third-two-thirds/blob/97e49ec1de4d53f4cc4cf4dcf9fe6854a5500280/research/d9/D9_W5_V312_39_47_R1_R3_FIXED_COMPARISONS.md) for the width-free old branches and the complete new H3, W-dependent and f-supported H4 branches. The actual structural reduction is independent of these two new reference orientations: the inverse banks in that companion only involve v,R,c,W,f,t in comparisons honored by all six opposites. In particular a second v-free minimum with true D39 would preempt the ninth mask 47, so \(f\) is the actual least v-free roof without assuming width four. H has at most four points by real incomparability of \(c\) with the five other named heads \(a,u,v,R,W\).

We prove the remaining \(H=\{f,t,q,i\}\) with no roof following \(W\), and t,q both having complete true D47. They are elementary only in lower support; their full true upper supports can be arbitrary and different. The remaining exact cases are: i is \(v\)-free, in which case write \(g=i\) and \(f<g\); or i is \(v\)-dependent and its real roof support is exactly \(\{t\}\), \(\{q\}\), \(\{t,q\}\), or \(\{f,t,q\}\). A third elementary D47 would give the genuine six-antichain \(\{c,W,f,t,q,i\}\), and is impossible in width five. A fourth i needing f and at most one of t,q is already covered by the companion. Each fourth point plus its exact roof predecessor set is chosen from actual P before any extension is read.

Use the following banks of centered readouts. Symbol \(Q_+=[c<q]\), \(Q_-=[q<c]\) only appear in the paired r9 fallback; they are the two directions of one fixed real pair, not changed across fibers.
\[
\begin{array}{c|l|l|l}
 &\text{actual case}&\text{r9}&\text{r11}\\\hline
G&v\text{-free }g>f&19C+6F+J+2K&11C+J+2K\\
A&i\text{ requires just }t&7C+P+K&5C+P+K\\
B&i\text{ requires just }t,q&7C+P+K&5C+P+K\\
S&i\text{ requires }f,t,q&19C+6F+J+2K&11C+J+2K\\
Q&i\text{ requires just }q&2C+Q_+\quad\&\quad37C+2J+3K+8Q_-&12C+7V+P+2K .
\end{array}
\]
The Q row below is an optional statement about a larger named geometry; the canonical source excludes it, as proved in the last section. In r9 Q, if any of \(C,J,K\) is at least 1/3 then the prescribed fixed forward reference is excluded. Otherwise the two strict inequalities exhibit a true balanced pair \(c,q\). No arbitrary majority order of an unprinted label and no choice made per extension is needed.

## Unified signed head identity

Hold the true set I of early roofs before first exterior, and the entire actual suffix including the exterior word and exact chronological locations of late roof names. The admissible early words are precisely the literal orders of I extending its true roof predecessor relations. In particular a held upper cutoff of q/t never constrains the order among those actually placed before **all** exterior labels; nor are their actual late positions altered in a group. These groups partition the projected original orders.

Let \(x\) be the actual number of positive c slots, equal to \(|I|\); \(y,z\) are the analogous real v,W cutoffs. There is no W-descendant roof, so \(x\le z\le7\), \(y\le\min(z,5)\), and z is common to the actual early shuffles. The degree bounds spend true \(W\)-incomparables c,R and true \(v\)-incomparables b,u,c,R. If R is actually positive, exterior is first and c must be initially placed; therefore \(C\) is true pointwise and, for each bank below, three times its coefficient strictly exceeds total weight. Otherwise restore the heads with R initially present.

For a held roof mark \(d\in\{t,f,q\}\) put \(m_d=\min(x,\operatorname{rank}(d)-1)\). A true c slot \(p>0\) lies after d iff \(p>m_d\), for all admissible positive c slots. A conservative \(t<W\) hit is counted only when \(m_t<x\) and \(w>m_t\) (w is W's gap with 0 initially); this is then a true hit and it omits at most actual later hits. Likewise \(f<W\) is counted only when \(m_f<x,w>m_f\), and \(W<f\) is counted when \(w\le m_f\). The latter retains actual initial W hits and discards only possibly true later hits when f is late. \(P=t<f\) is counted when t is early and its literal retained position before f, else it is conservatively zero. These lower indicators discard only their own nonnegative numerators and leave the shared denominator and all other real terms unchanged.

Here is an explicit kernel for the arithmetic certificates below. Denote by \(\alpha,\nu,\rho\) the weights on \(C,V,P\), by \(\omega\) the total bank weight, and by \(\epsilon\) the conservative P flag. At each W slot w, let \(\Psi(w)\) be the weighted sum of the above W-related flags \(J,K\). Let \(c_0\) be the weight of \(Q_+\) (c initial has \(c<q\) true); it is zero for all other listed banks. For positive c at gap p let \(U(p)\) be the weighted sum of \(F=[p>m_f],Q_+=[p\le m_q],Q_-=[p>m_q]\), including only the relevant bank weights. With statuses both v,W initial (type 0), only W positive (type 1), both positive in real order v<W (type 2), the fixed seven-head factor data are
\[
(Z_j,C_j,V_j)=(87,54,36),(40,26,14),(9,6,0),\qquad
(n_j,\widehat V_j)=(19,8),(11,4),(3,0).
\]
For each type at its actual w, put
\[
 I_j(w)=3(\alpha C_j+\nu V_j)+Z_j\{3[c_0+\rho\epsilon+\Psi(w)]-\omega\},\qquad
 H_j(w,p)=3\nu\widehat V_j+n_j\{3[U(p)+\rho\epsilon+\Psi(w)]-\omega\}.
\]
The original conservative total is exactly the sum of these three expressions:
\[
\begin{split}
&I_0(0)+\sum_{p=1}^x H_0(0,p),\\
&\sum_{w=1}^z\left\{ I_1(w)+\sum_{p=1}^x H_1(w,p)+[w\le x]H_1(w,w)\right\},\\
&\sum_{1\le v'\le y,\ v'\le w\le z}
 \left\{I_2(w)+\sum_{p=1}^x H_2(w,p)+[v'\le x]H_2(w,v')+[w\le x]H_2(w,w)\right\}.
\end{split}\tag{*}
\]
Indeed, for each endpoint coinciding with the c slot, exactly one actual additional c chronology exists; when all three tie there are two extras and the true v<W order is preserved. The gap relative to a held d never changes on these genuine internal ties. The kernel counts one held law and makes no extreme-tail independence claim.

When at least one v-dependent roof is early, \(y\) is its first literal zero-based position. All cut indicators in (*) only change at fixed integer indices \(\le x\). The extension of the W tail from z=x to z≥x adds the same head increment each time because all \(m_d\le x\), and v stays in its same fixed slots. Thus each actual early shuffle contributes an affine function of z with an exact formula, and its whole group is the sum of those fixed affine functions. To perform the summation one can choose the order of the elementary roofs in I, and if the fourth is early insert it after the last of its genuine parents. In G both free names before dependent give \(y=2\); every other dependent group has \(y=0,1\). For no-dependent early blocks put \(L=yz-y(y-1)/2\). Then \(x\in\{0,1,2\}\) (x=2 only G), \(m_t=m_q=x,\ m_f=0,\ \epsilon=0\), and \(y\ge x\). The true v/W pair endpoint count through x is \(x(z+1)\), proving the coefficients of the affine \(a+bz+dL\) below directly. This algebra does not evaluate a list of actual exteriors or ranks.

## Exact affine certificates

In the two next tables \((a,b)\) means \(a+bz\). The common columns merge G/S or A/B only where the **bank** is the same; \(ftqi\) distinguishes the true support of i as labelled. Entries are from (*), using all true literal orders of the displayed early roof set. For spot verification of the tight r9 \((Q_-,ft)\) entry the two legal words have \(x=2,m_q=2\) and \(m_t=1,0\) respectively, while \(y=1,0\); insertion gives their sum \(-369+190z\), whose worst z=2 gives 11. In r11 \((A,q)\), \(m_f=m_t=1\) while \(y=0\), yielding \(-9+33z\ge24\). In r9 no-W v-free G full early, precisely 12 genuine orders with f<g (6 f-first, of which 2 start fg); the same bank in S has i necessarily last and six orders of the elementary prefix. All tabulated sign bounds are analytic over the whole interval \([|I|,7]\); entries depend on no actual outer order.

### r9

| Early set | G/S | A/B | Q- | Q+ |
|---|---|---|---|---|
| t | (843, 207) | (936, 240) | (1722, 642) | (324, 156) |
| q | (810, 54) | (585, 87) | (2376, 600) | (234, 123) |
| ft | (1290, 512) | (978, 126) | (-369, 190) | (648, 348) |
| fq | (1422, 86) | (537, -60) | (2127, 202) | (369, 240) |
| tq | (1089, -136) | (2130, 348) | (4152, 1108) | (378, 213) |
| ftq | (2160, 384) | (2781, -135) | (972, 912) | (837, 585) |
| ftg | (834, 654) | - | - | - |
| fqg | (1572, -192) | - | - | - |
| ftqg | (-135, 600) | - | - | - |
| ti | - | (1065, 174) | - | - |
| fti | - | (1656, 42) | - | - |
| qi | - | - | (2523, 314) | (144, 90) |
| fqi | - | - | (3042, -420) | (234, 222) |
| tqi (A) | - | (3780, 324) | - | - |
| tqi (B) | - | (2520, 216) | - | - |
| tqi (Q) | - | - | (6966, 1134) | (252, 204) |
| ftqi(A) | - | (6894, -774) | - | - |
| ftqi(B) | - | (4389, -600) | - | - |
| ftqi(S) | (1371, -120) | - | - | - |
| ftqi(Q) | - | - | (450, 246) | (216, 588) |

No-dependent early groups: ((a,b,d)) in (a+bz+dL), for (x=0,1,2) respectively (only G has x=2). All have nonnegative variable coefficients; for the one negative intercept use (zge x), (Lge x(x+1)/2).

| Bank | x=0 | x=1 | x=2 (G only) |
|---|---|---|---|
| G/S | (1164, 362, 90) | (948, 222, 60) | (732, 82, 30) |
| A/B | (612, 186, 45) | (372, 60, 18) | - |
| Q- | (2427, 886, 216) | (948, 186, 66) | - |
| Q+ | (324, 156, 36) | (324, 156, 36) | - |

### r11

| Early set | G/S | A/B | Q |
|---|---|---|---|
| t | (177, 297) | (342, 186) | (729, 345) |
| q | (144, 144) | (-9, 33) | (378, 192) |
| ft | (-906, 1204) | (-108, 488) | (111, 926) |
| fq | (-774, 778) | (-549, 302) | (-330, 740) |
| tq | (-639, 352) | (444, 284) | (822, 440) |
| ftq | (-7236, 3144) | (-1971, 1257) | (-3159, 2301) |
| ftg | (-2958, 1758) | - | - |
| fqg | (-2220, 912) | - | - |
| ftqg | (-20151, 5880) | - | - |
| ti | - | (222, 142) | - |
| fti | - | (-720, 738) | - |
| qi | - | - | (-30, 34) |
| fqi | - | - | (-2376, 822) |
| tqi (A) | - | (306, 294) | - |
| tqi (B) | - | (204, 196) | - |
| tqi (Q) | - | - | (279, 285) |
| ftqi(A) | - | (-6390, 2646) | - |
| ftqi(B) | - | (-4467, 1680) | - |
| ftqi(S) | (-9813, 2784) | - | - |
| ftqi(Q) | - | - | (-14094, 3672) |

No-dependent early groups: ((a,b,d)) in (a+bz+dL), for (x=0,1,2) respectively (only G has x=2). All have nonnegative variable coefficients; for the one negative intercept use (zge x), (Lge x(x+1)/2).

| Bank | x=0 | x=1 | x=2 (G only) |
|---|---|---|---|
| G/S | (564, 298, 72) | (186, 426, 102) | (-192, 314, 78) |
| A/B | (201, 110, 27) | (12, 174, 42) | - |
| Q | (786, 350, 18) | (396, 450, 24) | - |

## Strict conclusions and scope

Every listed dependent group's affine lower score is strictly positive on its real interval, using z=x for nonnegative slope or z=7 for negative slope. The minima in branches G,A,B,S,Q-,Q+ of r9 after including actual R-late pointwise words and no-dependent groups are respectively \(29,12,12,29,11,3\); for G,A,B,S,Q in r11 they are respectively \(19,8,8,19,14\). These certify each stipulated whole geometry. In the paired r9 Q, if all three actual fixed inverses \(C,J,K\) have negative centered count, the two proved positive banks force \(\delta(c<q)>0\) and \(\delta(q<c)>0\), hence the real fixed pair is balanced. Otherwise the corresponding original strict majority reference is already ruled out. In every other case at least one displayed fixed inverse must be at least 1/3. The source status, anti-join, and proof-grade acceptance remain separate.

## Canonical sharpening: an asymmetric fourth roof cannot require q without t

This additional bridge simplifies the actual frozen source application, although the signed arithmetic above was deliberately derived under the weaker structural assumptions. If \(H=\{f,t,q,i\}\), with printed \(t\) and later real \(q\) both of full strict lower mask \(47\), then \(q<i\) and \(t\nless i\) is impossible in the actual complete canonical naming of \(K_c\). Indeed, both elementary names have the same strict lower set; exchange their positions in the full genuine topological naming. Since both names then still precede i (old \(q<i\)), and f and the seven heads are fixed, this remains a true K_c naming, with all masks strictly before i unchanged. The mask of i strictly decreases: its q bit moves to the earlier printed t position, and the former later bit clears since t is not a true predecessor of i. This lowers the lexicographic full tuple. The argument uses the exact four-roof cap and makes no equality claim for exterior upper sets of t,q; true exteriors are not named in K_c at all. It also applies when i is above W.

Thus the Q case (fourth requires q but not t and not f), and the sibling case fourth requires f,q but not t, are noncanonical. Their signed inequalities remain true on the larger structural statement. In particular **the canonical r9 source may omit the unprinted-q pair fallback entirely**. If a calibration lists complete mask 559 with q occupying the later raw9 position, it is only a width5 structural diagnostic for that asymmetric naming, not a native continuation with the same physical printed t. Canonicalizing exchanges the two D47 names and replaces eventual mask 559 by 303.
