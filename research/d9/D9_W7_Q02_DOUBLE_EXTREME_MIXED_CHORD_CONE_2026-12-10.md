# W7 Q02: one true moment cone pays all mixed chords with both extreme windows

**Status:** complete fixed-path sign in the double-extreme branch, by a shared fixed-coefficient certificate. The 18 true profiles are not tested individually. The common local positivity table is still proof-bearing and is not assigned strict table-free credit. This does not extend to the other 86 multi-deep Q02 profiles without both extremes.

Use actual \(s=10,t=01,L=30,R=03\) in the separated q333 order, and at least one deep mixed window 21 or 12. Retain the true exponential gap measure and all seven named window lengths. The [prior anchor and pure argument](./D9_W7_Q02_ANCHOR_AND_PURE_CHORD_DOMINANCE_2026-12-10.md) treats all shallow-anchor and pure--pure comparisons. The [extreme budget](./D9_W7_CLOSEOUT_PACKET_Q01_Q02_Q04_Q05_AUDIT_2026-12-10.md) on this actual matrix is \(21\operatorname{rng}d+120|e_{LR}|-40Z\le-69218\) in the complete-word scale.

## Clear only the actual named factors

For a mixed competitor \(i,j\), let \(D\) be the union of \(\{s,t,L,R\}\) and \(\{i,j\}\), identifying already-present names. Let \(P\) be the length product on the remaining \(7-|D|\) labels. Because the real 30 and 03 are unique, \(P\) uses only gaps \(g_1,\ldots,g_5\) and is a nonnegative combination of monomials of degree one or two.

For three distinct labels \(u,v,w\), set
\[
 {\cal D}_{uvw}=\sum_{\alpha<\beta<\gamma}
   \det\!\begin{pmatrix}
1_{\alpha\in I_u}&1_{\beta\in I_u}&1_{\gamma\in I_u}\\
1_{\alpha\in I_v}&1_{\beta\in I_v}&1_{\gamma\in I_v}\\
1_{\alpha\in I_w}&1_{\beta\in I_w}&1_{\gamma\in I_w}
   \end{pmatrix}g_\alpha g_\beta g_\gamma ,
 \qquad I_i=\{3-a_i,\ldots,3+b_i\}.
\]
This is the conditional numerator of their signed triangle. Two equal slots cancel under the interchange of their occupants; for distinct slots the signed triangle is the parity of the true assignment. Set the triangle polynomial to zero for a repeated **name**, not by adding extra factors. For a two-anchor chord define
\[
 {\cal C}_{ij}=\sum_{z=s,t}{\cal D}_{ijz}
           \prod_{k\in D\setminus\{i,j,z\}}\ell_k,\qquad
 {\cal F}=-{\cal C}_{LR}.
\]
Use the same \(D\) in both polynomials. Then \(\mathbb E[P{\cal C}_{ij}]=2e_{ij}\) and \(\mathbb E[P{\cal F}]=2|e_{LR}|\). The stronger inequality \(2\mathbb E[m{\cal F}]>3|\mathbb E[m{\cal C}_{ij}]|\) holds on the entire monomial cone.

## Exact coefficient audit

The entries below are \(F=\mathbb E[m{\cal F}], C=\mathbb E[m{\cal C}_{ij}]\), on the same basis. For degree one use \(g_1,\ldots,g_5\); for degree two use \(g_\alpha g_\beta\), \(1\le\alpha\le\beta\le5\) in lexicographic order. Each determinant term times the other real factors and \(m\) is evaluated by \(g^\nu\mapsto\prod_k\nu_k!\). This independent determinant expansion reproduces the other signed-pair expansion and the true named ordering; no per-profile assignment or path is searched. For instance \((21,03)\), \(m=g_1^2\), gives \(F=2540,C=-1660\), with \(2F-3|C|=100\). All entries include original equal-gap factorials.

| Competitor | Degree | Min \(2F-3|C|\) | \(F\) coefficients | \(C\) coefficients |
|---|---:|---:|---|---|
| 21, 30 | 2 | 2032 | 2540, 1588, 2178, 1654, 1190, 3428, 2390, 1938, 1430, 5396, 2400, 1892, 3460, 1388, 1900 | 128, 60, 136, 312, 58, 80, 124, 300, 48, 440, 552, 124, 1024, 248, 104 |
| 21, 03 | 2 | 100 | 2540, 1588, 2178, 1654, 1190, 3428, 2390, 1938, 1430, 5396, 2400, 1892, 3460, 1388, 1900 | -1660, -992, -1282, -742, -666, -1956, -1290, -758, -720, -2444, -776, -810, -804, -382, -780 |
| 21, 02 | 1 | 3120 | 5022, 5758, 9688, 7248, 5180 | -2308, -2374, -3434, -1998, -1822 |
| 21, 11 | 1 | 9420 | 5420, 7756, 10186, 7798, 4710 | -32, 364, -16, -404, 0 |
| 21, 12 | 1 | 9980 | 6610, 9186, 12078, 9186, 6610 | -1080, -750, -1422, -750, -1080 |
| 11, 30 | 2 | 1458 | 1520, 1148, 1562, 1190, 810, 2928, 2032, 1648, 1190, 4560, 2032, 1562, 2928, 1148, 1520 | 116, -32, 124, 276, 54, -140, 12, 204, -6, 416, 492, 118, 948, 228, 100 |
| 11, 02 | 1 | 6464 | 3562, 4870, 8154, 6108, 4230 | -220, -844, -660, -172, -250 |

Since \(P\) has nonnegative coefficients, this proves \(|e_{ij}|<(2/3)|e_{LR}|\) for every unhandled mixed competitor. In fact the sharp ratio within the relaxed coefficient cone is \(83/127\); no assertion of this being attained by a genuine full profile is needed.

## Coverage and return

Reflect physically if 21 is absent. With 21 and 30, left capacity excludes 20. If 12 also occurs, the right capacity excludes 02 and the last unmarked type must be 10 or 01. For 21 alone the other two unmarked types are from 10,01,11,02, with at most one 11 and one 02. These give eight profiles, eight reflected profiles and two profiles with both deep mixed types. Thus exactly 18 are in scope. When a competitor repeats the type of either shallow anchor, exchangeability gives the already certified anchor chord; identical types have zero mutual residual. The remaining competitors are exactly the seven rows or their reflections. This exhausts all actual edges of the same original fixed path, without using a fiberwise majority.

These 18 are distinct from all previous paper credits on the q333 route (they have no 00 and at least three deep windows), and from the q222/q033 Q04 upgrade. For the zero-table objective, the entire case is now one small common coefficient obligation, not an open path or family enumeration. An elementary proof of the moment-cone dominance, or an equally strong direct path argument, would enable upgrading these 18 without the coefficient table. The 86 other Q02 profiles need a different outer-shell geometry guard.
