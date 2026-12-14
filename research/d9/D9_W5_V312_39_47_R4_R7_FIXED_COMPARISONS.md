# Width five: the two middle-t reference orders at the (39,47) entrance

Use the canonical entrance and complementary geometries of the [previously reviewed shared proof](https://github.com/YinzhuCheng/one-third-two-thirds/blob/97e49ec1de4d53f4cc4cf4dcf9fe6854a5500280/research/d9/D9_W5_V312_39_47_R1_R3_FIXED_COMPARISONS.md). In particular the true nine-point ideal has masks `(0,0,1,1,2,7,15,39,47)` on `(a,b,u,v,c,R,W,f,t)`, and the complete canonical naming is inside the true lower ideal formed by removing strict successors of c. Only the actual fixed reference differs here. This note proves the two reference exclusions; it does not add a source grade.

The two remaining literal orders are r4 \(\texttt{012354786}\) with \(f\prec_T t\prec_T W\), and r7 \(\texttt{012354687}\) with \(W\prec_T t\prec_T f\). The correct inverses are:
\[
\begin{array}{c|ccc}
& P & J & K\\\hline
r4&t<f&W<t&W<f\\
r7&f<t&t<W&f<W
\end{array}
\]
All old cases plus H3 and the W-dependent fourth remain as previously proved, with no use of P,J,K. Only the remaining H4 with elementary second D47 and no W-descendant needs the following banks. Keep \(C=[c<R]\), \(F=[f<c]\), \(V=[v<u]\), and center each comparison. Use \(g=i\) when the fourth roof is v-free. The cases \(G,A,Q,B,S\) mean, respectively, a v-free fourth above f, or a v-dependent fourth with exact roof predecessors \(\{t\},\{q\},\{t,q\},\{f,t,q\}\):
\[
\begin{array}{c|l|l}
 &r4&r7\\\hline
G&6C+2F+P+J&6C+P\\
A&7C+P+K&8C+P+2J\\
Q&4C+P+2J&9C+6V+P+J\\
B&7C+P+K&8C+P+2J\\
S&6C+2F+P+J&8C+P+2J
\end{array}
\]
For r4, the flag \(W<t\) is conservatively counted when \(w\le m_t\), and \(W<f\) when \(w\le m_f\). For r7, \(t<W\) or \(f<W\) is conservatively counted only when that held roof is early and \(w>m_t\) or \(w>m_f\) respectively. For either orientation, score \(P\) conservatively when its first named roof is early and precedes the other, and score zero otherwise. These are only omissions of nonnegative numerators on exactly the same true law. There is no \(Q_\pm\) readout or unprinted orientation in these banks.

The cuts count actual held gaps. Fix the true early roof set and the full chronological order of the late suffix, including the held locations of late roof labels. Then \(x\) is the number of true positive c gaps, and \(y,z\) are the actual v and W cutoffs, with \(x\le z\le7\). For each held roof d, \(m_d=\min(x,\operatorname{rank}(d)-1)\).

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


Instantiate the kernel (*) with \(\epsilon\) now the respective true lower P flag, \(\Psi(w)\) the appropriate weighted W comparison sum, \(c_0=0\), \(U(p)\) only the F weight on \(p>m_f\). This gives the explicit signed lower counts in the following tables, with pair \((a,b)\) denoting \(a+bz\) after summing the actual literal early shuffles. In particular fixing the actual early set and suffix leaves z fixed; all early dependent groups have their first v-successor index y determined by that literal roof word. Hence every entry is the analytic total on the entire \(x\le z\le7\), not a sampled endpoint proof on actual source cases.

When no dependent roof is early, \(m_t=x,m_f=0\), with \(\epsilon=0\) for r4 and \(\epsilon=[x>0]\) for r7. The same width-free ordered-pair formula gives the last table of each subsection as \(a+bz+dL\). Use \(z\le7\), \(L\le25\) if any coefficient is negative, or simply count all terms nonnegative otherwise. All lower factors remain positive. R late forces c initially and \(C\) true; three times its weight strictly exceeds total bank weight, so no positive R gap borrows from the formulas.

### r4

| Early set | G/S | A/B | Q |
|---|---|---|---|
| t | (471, 111) | (936, 240) | (816, 108) |
| q | (306, -42) | (585, 87) | (837, -45) |
| ft | (993, 62) | (978, 126) | (1701, -112) |
| fq | (1272, -124) | (537, -60) | (2700, -298) |
| tq | (855, 68) | (2130, 348) | (2058, 128) |
| ftq | (3213, -183) | (2781, -135) | (6561, -687) |
| ftg | (1851, -129) | - | - |
| fqg | (3120, -348) | - | - |
| ftqg | (8445, -1152) | - | - |
| ti | - | (1065, 174) | - |
| fti | - | (1656, 42) | - |
| qi | - | - | (1245, -122) |
| fqi | - | - | (5724, -672) |
| tqi (A) | - | (3780, 324) | - |
| tqi (B) | - | (2520, 216) | - |
| tqi (Q) | - | - | (3924, 60) |
| ftqi (A) | - | (6894, -774) | - |
| ftqi (B) | - | (4389, -600) | - |
| ftqi (S) | (3306, -372) | - | - |
| ftqi (Q) | - | - | (16830, -2088) |

| Bank | x=0 | x=1 | x=2 (G only) |
|---|---|---|---|
| G/S | (363, 68, 18) | (528, 12, 6) | (840, -44, -6) |
| A/B | (612, 186, 45) | (372, 60, 18) | - |
| Q | (561, 32, 9) | (924, -66, -12) | - |

### r7

| Early set | G | A/B/S | Q |
|---|---|---|---|
| t | (153, 111) | (75, 369) | (366, 312) |
| q | (153, 111) | (9, 63) | (333, 159) |
| ft | (303, 290) | (-513, 922) | (303, 610) |
| fq | (744, 476) | (192, 256) | (876, 370) |
| tq | (-114, 68) | (-816, 628) | (-9, 460) |
| ftq | (-81, 447) | (-4617, 2415) | (-1269, 1407) |
| ftg | (141, 381) | - | - |
| fqg | (672, 600) | - | - |
| ftqg | (-1140, 672) | - | - |
| ti | - | (-189, 314) | - |
| fti | - | (-1494, 1098) | - |
| qi | - | - | (39, 44) |
| fqi | - | - | (702, 312) |
| tqi (A) | - | (-1863, 777) | - |
| tqi (B) | - | (-1410, 518) | - |
| tqi (Q) | - | - | (-1224, 444) |
| ftqi (A) | - | (-11400, 3744) | - |
| ftqi (B) | - | (-8397, 2580) | - |
| ftqi (S) | - | (-6393, 2172) | - |
| ftqi (Q) | - | - | (-7290, 1998) |

| Bank | x=0 | x=1 | x=2 (G only) |
|---|---|---|---|
| G | (363, 188, 45) | (492, 252, 60) | (360, 196, 48) |
| A/B/S | (339, 184, 45) | (336, 192, 48) | - |
| Q | (627, 274, 9) | (642, 270, -6) | - |

Endpoint inequalities on these fixed affine true-shuffle sums, including actual R-late factors, give strict lower scores \(8,12,5,12,8\) in G,A,Q,B,S respectively for r4, and \(11,13,10,13,13\) for r7. Thus in every actual continuation of either literal, at least one of the specified fixed inverse directions has probability at least 1/3. This is mathematical scope only; there is no source anti-join or increment here.


## Canonical sharpening: an asymmetric fourth roof cannot require q without t

This additional bridge simplifies the actual frozen source application, although the signed arithmetic above was deliberately derived under the weaker structural assumptions. If \(H=\{f,t,q,i\}\), with printed \(t\) and later real \(q\) both of full strict lower mask \(47\), then \(q<i\) and \(t\nless i\) is impossible in the actual complete canonical naming of \(K_c\). Indeed, both elementary names have the same strict lower set; exchange their positions in the full genuine topological naming. Since both names then still precede i (old \(q<i\)), and f and the seven heads are fixed, this remains a true K_c naming, with all masks strictly before i unchanged. The mask of i strictly decreases: its q bit moves to the earlier printed t position, and the former later bit clears since t is not a true predecessor of i. This lowers the lexicographic full tuple. The argument uses the exact four-roof cap and makes no equality claim for exterior upper sets of t,q; true exteriors are not named in K_c at all. It also applies when i is above W.

Thus the Q case (fourth requires q but not t and not f), and the sibling case fourth requires f,q but not t, are noncanonical. Their signed inequalities remain true on the larger structural statement. They are not needed for these two canonical sources. If a calibration lists complete mask 559 with q occupying the later raw9 position, it is only a width5 structural diagnostic for that asymmetric naming, not a native continuation with the same physical printed t. Canonicalizing exchanges the two D47 names and replaces eventual mask 559 by 303.
