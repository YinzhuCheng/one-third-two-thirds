# Repeated same-wing pure intervals with two shallow mixed windows in width six

Let \(ab=[L_{4-a},U_{b+1}]\) be an actual labelled interval. There are three pure labels on one wing, an opposite pure window \(C=0b\), and two mixed labels of depth at most three, all under the genuine six-window law and one fixed path of weights \(5,6,6,6,5\). The physical dual reverses the physical order and the path together. The two cases below share the signed factorial moment method and retain one factor and one row/column position for each genuine label, even when two intervals coincide. The two mixed labels can be renamed together with their moment roles in a scalar edge proof when the role prices are equivariant; this does not change the path.

For repeated depth one the strict reserve is \(0.9676Z\); for repeated depth three it is \(0.31Z\). In the first family the deeper third pure window has an affine raw Gamma correction. In the second, two genuine crossings can occur and the actual difficult end edges are combined with the signed middle segment. The two stated families are proved independently of configured-window sign tests; small fixed-role coefficient arithmetic is explicit. Repeated depth two is not claimed here.

## Two genuine 10 windows in the width-six 3+1-pure, two-shallow-mixed family

## Statement

Take six actual named intervals \(C=C_{0b},X=10,L=k0,Y=10,A,B\in\{11,12,21\}\), for \(1\le b,k\le4\); here C occupies the opposite wing and X,Y are distinct labels, not a single doubled label. Use the original same fixed path of the six labels with weights \((5,6,6,6,5)\), earlier-positive \(M\), and full six-window mass \(Z\). The physical dual follows by reversing both the exterior orders and the fixed path. For any admissible cut, \(H/Z\le 9.0108\); in particular \(28Z-3H\ge.9676Z>0\). No D9 capacity restrictions on the two mixed names are needed beyond the named windows; any genuine configuration satisfying the ones stated is thus covered.

The two actual 10 windows force \(L_3<U_1\), and \(C=[L_4,U_{b+1}]\) further forces \(L_4<U_{b+1}\). Hence the only exterior orders contributing are lanes \(j=0,\ldots,b\) of \(LLLU^jLU^{4-j}\); separation is required and an actual nondecreasing cut retains a prefix. Always retain the independently named six factors; e.g., in an inactive comparison between the two 10 labels their cofactor contribution can be a square, but an edge incident to a 10 removes only its own assigned factor. In particular \(M_{XY}=0\), not a positive reserve.

## Common signed prices

Put \(P=M_{LC}\) and \(W=(M_{AC}+M_{AL}+M_{BC}+M_{BL})/4\), and define unnormalized potentials
\[
D_C=(Z-P)/2,\quad D_L=(Z+P)/2,\quad
D_X=D_Y=D_L-M_{LX},\quad
D_A=Z/2+W+M_{AB}/2,\quad D_B=Z/2+W-M_{AB}/2.
\]
Let \(d_i=D_i/Z,\ m_{ij}=M_{ij}/Z\). Set \(a_i,c_i\) respectively for each actual row and column, in order \(C,X,L,Y,A,B\). Exact prices below are in units \(1/10000\).
\[
\begin{array}{c|r|r|r|r}
 &10^4a&10^4c&F\ \text{cap}&G\ \text{cap}\\\hline
k=1&(298,1400,1400,1400,1,1)&(1960,700,700,700,1524,1524)&4.050&-2.140\\
k\ge2&(298,1414,335,1414,1,1)&(1960,1,925,1,1524,1524)&4.562&-1.190
\end{array}
\]
In the completely repeated group the 10 prices are equal but still occur separately three times; in the second group the two real 10s each get their own equal row and column. Test every actual directed pair \(i\ne j\) against
\[
 m_{ij}-d_i+d_j\le a_i+c_j,\quad
 F_{ij}=5m_{ij}+6d_j-6(a_i+c_i+c_j)\le F,\quad
 G_{ij}=5m_{ij}-6d_i-6(a_i+a_j+c_j)\le G.
\]
For the actual path \(s,v,\ldots,u,t\), three weight-6 internal edges use all precisely those rows outside \(\{s,u,t\}\) and columns outside \(\{s,v,t\}\), each once. Their exact potentials telescope. Restoring the actual first and last edges gives \(H/Z\le6\sum_i(a_i+c_i)+F_{sv}+G_{ut}\). The base prices cost \(6.9648\) for \(k=1\) and \(5.6388\) for \(k\ge2\), hence the bounds \(8.8748\) and \(9.0108\), respectively.

## No intermediate left-depth sign check

On a fixed true exterior lane, changing \(L\) from 20 to 30 adds the gap \(L_1,L_2\); from 30 to 40 adds \(0,L_1\). Both gaps are strictly before every other named window and absent from all five other span factors, since the mixed left-most endpoint is \(L_2\). The earlier-positive unilateral moments with L's new segment have the same sign for either segment, and against each remaining cofactor they have the same exact multiplier \(E[g]=1\). When L is a spectator its increment to mass or any signed moment is the same by multilinearity. Thus each unnormalized moment \(Z,M_{ij}\) is affine in \(k-2\) on \(k=2,3,4\) at the exact same lane, cut, A/B densities and path. Every slack at \(k=3\) is the average of \(k=2,4\) with the fixed second regime prices. This is a true interval decomposition, not interpolation of ratios or a fake window.

## All C depths share one lift

For each of the three actual price slacks (multiply by \(10^4Z\)), use the same named mixed densities \(A=K+xP_{\rm sh}+yQ,\ B=K+uP_{\rm sh}+vQ\), with \(K=[L_3,U_2], P_{\rm sh}=[L_2,L_3], Q=[U_2,U_3]\); two genuine one-shell simplexes. Decompose A on the exact basis \(K,K+P_{\rm sh},K+Q\) with coefficients \(1-x-y,x,y\). The A core and shell are added in the same exterior lane. B keeps the signed primitive coefficients \(K,P_{\rm sh},Q\); no actual pair (A,B) is swept.

For one such ordered cofactor pair write \(s_{b,j}\) for its exact unnormalized slack in lane j, with the true C depth b. Then it is enough to use the one common scalar
\[
t=s_{1,0}+\min(0,s_{1,1})
 +\sum_{\nu=2}^4\left(\min(0,s_{\nu,\nu})+
       \sum_{j=0}^{\nu-1}\min(0,s_{\nu,j}-s_{\nu-1,j})\right).
\]
Each optional summand is precisely one real annulus \([U_\nu,U_{\nu+1}]\) inside a lane previously eligible, or the entire new lane at its first possible C depth. Because selected B atom and A density are held fixed, subtraction is the actual increment of its mass and signed moment. The separated baseline is compulsory. This bound handles all depths and true cuts together; positive optional terms are simply unused. No comparison of two independently worst physical charges is needed.

For each A basis density, three such scalars \(t_0,t_P,t_Q\) on the same true B density give lower \(t_0+\min(0,t_P,t_Q)\). Take the minimum over the three A basis bounds by the exact convex decomposition. B and A have identical price roles, so one may use the stronger published bound for an A/B exchanged edge: its proof applies to both real named directions by renaming the variables, not by charging the same label twice. X and Y have the same argument and prices (and also L when k=1).

### Reproduction and strict floors

Compute a coefficient in any real exterior chart by taking the nine consecutive actual gaps \(g\). For an atom interval \([l,r]\), its length is the sum of those actual gaps inside it. For an ordered pair i,j its signed area is
\[
(r_j-l_i)_+^2-(l_j-l_i)_+^2-(r_j-r_i)_+^2+(l_j-r_i)_+^2-\ell_i\ell_j,
\]
times the other four named lengths. Gamma monomial integration replaces \(\prod g_i^{e_i}\) by \(\prod e_i!\), the same degree-six \(14!\) normalization. Add lengths and signed areas linearly for core plus one shell *before* the C optional-deficit step. The slack polynomials are \((a_i+c_j)Z+D_i-D_j-M_{ij}\), \((F+6(a_i+c_i+c_j))Z-5M_{ij}-6D_j\), and \((G+6(a_i+a_j+c_j))Z-5M_{ij}+6D_i\), each multiplied by \(10^4\).

Uniform floors for the corresponding finite local **role** expressions after the displayed lift, not minima over actual window families or paths:

| genuine same-wing L depth | interior slack | actual first slack | actual last slack |
|---|---:|---:|---:|
| 10 | 38,874 (A→one 10) | 24,991,500 (A→one 10) | 588,180 (A→C) |
| 20 | 227,256 (A→one 10) | 560,160 (L→one 10) | 78,642,160 (A→C) |
| 40 | 179,676 (L→B) | 413,160 (L→B) | 221,296 (A→C) |
| 30, same second regime | affine average of 20 and 40 | affine average of 20 and 40 | affine average of 20 and 40 |

Quick reproducing checks: for k=1, A→10 interior, its critical A-basis \(K+P_{\rm sh}\) triple is \((1549692,-1510818,-475280)\); for k=2, L→10 actual first, critical \(K+Q\) triple is \((3780060,855240,-3219900)\); for k=4, A→C actual last, critical \(K+Q\) triple is \((29440056,-29218760,18704952)\). These are unsigned only in the price slack, not in the individual recalculated matrix entries.

This is one symbolic lift and role inequality on the entire twin structure, with reproducible fixed small Gamma arithmetic. It does not sweep genuine A/B window pairs, admissible cuts or paths. Proof status and original source anti-join should be audited separately.


---

## 30/30 + a true 10 or 20: exact internal charges, one exceptional actual endpoint class

## Complete repeated pure family reduction

In the width-six 3+1 pure, two-shallow-mixed, no-00 branch, put the wing with three pure windows on the left (physical reflection also reverses the fixed path). If a 10 occurs at least twice, or a 20 occurs at least twice, use the preceding two theorems. If 30 occurs at least twice, no true third 30 or third 40 is possible: \(n_3=\#30\), \(f_4=\#40\), so \(n_3+f_3+f_4\le2\) excludes either addition. A double 40 is already excluded by \(f_4\le1\). Thus the only remaining repeated left pure family is \(30,30,\ell0\) with \(\ell=1,2\). The active side is the opposite of these descriptions under true physical reflection.

Take \(C=0b,\ X=Y=30,\ L=\ell0,\ A,B\in\{11,12,21\}\), distinct real names, \(b=1,\ldots,4\); same D9 admissibility, fixed actual path and edge weights 5/6/6/6/5. Claim \(H/Z\le9.23\) for every true legal cut, giving \(28Z-3H\ge.31Z\). Both true 30 lengths occur separately in the mass; in compare moments each of their own incidences is retained. In particular \(M_{XY}=0\) and \(M_{Xj}=M_{Yj}\) for other named \(j\), not an unidentified merged 30.

## Common true exterior chart

For \(\ell=1\), L forces \(L_3<U_1\); for \(\ell=2\), \(L_2<U_1\) is forced but \(L_3,L_4\) can both interleave after U1. For \(\ell=2\) the exterior chart is \(LL\,U^i L\,U^{j-i}L\,U^{4-j}\) for \(0\le i\le j\le b\); for \(\ell=1\) it is the restriction \(i=0\). In either, separation \((0,0)\) is compulsory. The precise true density atoms are
\[
K=[L_3,U_2]_+,\qquad P_{\rm sh}=[L_2,\min(L_3,U_2)],\qquad Q=[\max(L_3,U_2),U_3]_+.
\]
The \(+\) convention means an empty interval if the endpoints reverse. The true mixed windows are \(K,K+P_{\rm sh},K+Q\); this identity holds even if K is empty, and is the reason no chart with \(U_2<L_3\) can be faked as a full [L3,U2] core. Apply the true signed Gamma rectangle formula, actual chart/C-tail lift and A-shell-before-optional-deficit rules from d9-0154-20-twins-and-10.md. Specifically, fix one selected B coefficient (K,P,Q) and one exact A density from (K,K+P,K+Q); add its core and shell on the actual chart, then take compulsory \(s_{1,0,0}\) plus the negative parts of other C01 charts, old-chart increments \(s_{\nu,i,j}-s_{\nu-1,i,j}\), and newly available charts at \(\nu=2,3,4\). For every A density lower its three B coefficient form by \(t_K+\min(0,t_P,t_Q)\). The bound is common to all true C depths and actual cuts. No true full window lists or path order searches used.

## Prices only on the four genuine interior labels

As in the previous true-twin completion, use anchor X (now actual 30): \(P_0=M_{XC}, W=(M_{AC}+M_{AX}+M_{BC}+M_{BX})/4\); \(D_C=(Z-P_0)/2,D_X=D_Y=(Z+P_0)/2,D_L=D_X+M_{LX}\), \(D_A=Z/2+W+M_{AB}/2,D_B=Z/2+W-M_{AB}/2\). Set \(d_i=D_i/Z,m_{ij}=M_{ij}/Z\). The following matrices in order C,X,L,Y,A,B are upper caps in hundredths for \(m_{ij}-d_i+d_j,\ 5m_{ij}+6d_j,\ 5m_{ij}-6d_i\), respectively. Each entry is verified by subtracting the corresponding true form from the cap, applying the exact signed rectangle and the common C/one-shell lift just defined with all six genuine intervals. Exchange actual A/B labels to transfer an inequality proved in that orientation; X/Y repeat is exact. In particular the upper cap for a repeated edge is deliberately loose for the local price calculation only; for exact end fusion below \(M_{XY}=0\) is used.

For \(\ell=1\):
\[
\begin{pmatrix}-&2&-14&2&4&4\\2&-&2&2&20&20\\33&2&-&2&31&31\\2&2&2&-&20&20\\21&4&-2&4&-&2\\21&4&-2&4&2&-\end{pmatrix},\quad\begin{pmatrix}-&169&61&169&146&146\\476&-&529&563&622&622\\451&400&-&400&506&506\\476&563&529&-&622&622\\418&413&361&413&-&437\\418&413&361&413&437&-\end{pmatrix},\quad\begin{pmatrix}-&-431&-366&-431&-159&-159\\-124&-&-336&-497&-244&-244\\71&-469&-&-469&-134&-134\\-124&-497&-336&-&-244&-244\\20&-436&-330&-436&-&-184\\20&-436&-330&-436&-184&-\end{pmatrix}
\]
The corresponding smallest gamma slack floors on the \(14!\times10^4\) scale are \(1720800,1230800,1176000\).

For \(\ell=2\):
\[
\begin{pmatrix}-&2&-8&2&5&5\\2&-&2&2&24&24\\18&2&-&2&32&32\\2&2&2&-&24&24\\29&4&-2&4&-&2\\29&4&-2&4&2&-\end{pmatrix},\quad\begin{pmatrix}-&165&105&165&146&146\\484&-&558&575&655&655\\477&492&-&492&602&602\\484&575&558&-&655&655\\440&420&390&420&-&450\\440&420&390&420&450&-\end{pmatrix},\quad\begin{pmatrix}-&-435&-411&-435&-144&-144\\-116&-&-432&-503&-208&-208\\-20&-489&-&-489&-132&-132\\-116&-503&-432&-&-208&-208\\69&-438&-401&-438&-&-166\\69&-438&-401&-438&-166&-\end{pmatrix}
\]
The corresponding smallest floors are \(1388800,1406000,1406000\). These are comparisons of finitely many fixed roles under one symbolic all-depth lift rather than checking the 6! true paths.

For the true fixed endpoints s,t and real \(I=V\setminus\{s,t\}\), put \(a_i=(\max(0,\max_{j\in I\setminus\{i\}}E_{ij}/100))/2\), \(c_j=\max(0,\max_{i\in I\setminus\{j\}}(E_{ij}/100-a_i))\). If v is the actual first neighbor after s and u the last before t, the original middle edges (weight 6) telescope in the true path, giving
\[
 H/Z\le 6\sum_{i\in I}(a_i+c_i)
       +F_{sv}/100+G_{ut}/100-6(c_v+a_u).
\]
There are only four actual internal labels, all with one row/column. Thus checking these sums just uses two distinct internal labels v,u; not an unrelated optimization over different paths. Direct substitution gives max 8.12 in the first regime and 9.23 in the second regime outside the exception \(s=X,t=C\) (or Y,C). Within \(s=X,t=C\), for \(\ell=1\) the only combinations not covered by 9.23 are \(v=Y,u\) a mixed label; the next largest local bound is 9.12. For \(\ell=2\) the exception is \(u\) a mixed label (and \(v\) any other genuine interior label); the remaining combination bound is at most 8.43. These are failures of an auxiliary price estimate, not negative true balances.

## Exceptional fixed ends: reuse the two genuine 30s on one signed score

By actual mixed relabeling set \(u=A\). The other real middle labels are \(Y,L,B\). The full actual numerator is always the one common form
\[
5M_{AC}+5M_{Xv}+6(M_{vr}+M_{rw}+M_{wA}),
\]
where r,w are the actual two labels between v and A. If v=Y, the initial true edge \(M_{XY}\) vanishes; if v≠Y, \(M_{Xv}=M_{Yv}\) must be fused in this same form. For example the initial middle arrangements LYBA and BYLA reduce to \(-M_{YL}+6(M_{YB}+M_{BA})+5M_{AC}\) and \(-M_{YB}+6(M_{YL}+M_{LA})+5M_{AC}\), respectively. These reductions use the true repeated pure labels and the true 5–6 weight difference, rather than increasing a common row maximum.

To verify one bound for the held fixed path, insert this entire expression in the same signed true C-lift inequality for \(10^4(9.23Z-H)\). It suffices to retain its two actual orders of the two remaining labels, a topology comparison with no further path choices. Gamma lower floors at \(14!\times10^4\) scale:

| same-wing third depth | actual internal order | full signed lower reserve |
|---|---|---:|
| 10 | YLBA, YBLA | 406227200, 450244400 |
| 20 | LYBA, LBYA | 554145200, 499614800 |
| 20 | YLBA, YBLA | 444078400, 537785200 |
| 20 | BLYA, BYLA | 628757200, 546305200 |

These positive reserves cover precisely the real endpoint direction not already closed by the four-label price bound. The same formulas cover Y-first by X/Y exchange, the other genuine mixed label entering C by A/B exchange, and the opposite wing via physical reflection and simultaneous actual path reversal. Thus this completes the remaining repeated pure types in the stated 3+1/two-shallow-mixed branch. Source joins and evidence classification remain separate.


## Exact source coverage and prior overlap

Repeated depth 1: 672 literal hits. The union of 84 keys in the frozen early floor and the 72 already handled by the old double-11 multi-depth theorem is removed. Net 516, sorted decimal LF SHA-256 `48bdde2e66fd9dd6cac27cbc4a3e5f63f1f5e7338aae281333b032a17bc5cd10`.

Repeated depth 3: 500 literal hits, all with third pure 10 or20, no early-floor overlap. The true capacity rules out a third 30 or a 40 on that wing. Net 500, sorted decimal LF SHA-256 `6c38ee945130633ec2397b48e862ece15a912d0274e26c7ea139c68a0909329e`.

Net keys (depth 1): 12247, 12248, 12253, 12254, 12269, 12270, 12347, 12348, 12349, 12350, 12351, 12352, 12353, 12354, 12355, 12356, 12357, 12358, 12374, 12375, 12376, 12389, 12390, 12391, 12392, 12393, 12394, 12395, 12396, 12397, 12456, 12457, 12458, 12471, 12472, 12473, 12474, 12475, 12476, 12477, 12478, 12479, 13200, 13201, 13202, 13203, 13208, 13209, 13218, 13219, 13224, 13225, 13260, 13261, 13302, 13303, 13304, 13305, 13306, 13307, 13308, 13309, 13310, 13311, 13312, 13313, 13329, 13330, 13331, 13344, 13345, 13346, 13347, 13348, 13349, 13350, 13351, 13352, 13384, 13385, 13386, 13387, 13388, 13389, 13390, 13391, 13392, 13393, 13394, 13395, 13411, 13412, 13413, 13426, 13427, 13428, 13429, 13430, 13431, 13432, 13433, 13434, 13554, 13555, 13556, 13599, 13600, 13601, 13602, 13603, 13604, 13605, 13606, 13607, 13999, 14000, 14001, 14002, 14007, 14008, 14017, 14018, 14023, 14024, 14059, 14060, 14101, 14102, 14103, 14104, 14105, 14106, 14107, 14108, 14109, 14110, 14111, 14112, 14128, 14129, 14130, 14143, 14144, 14145, 14146, 14147, 14148, 14149, 14150, 14151, 14183, 14184, 14185, 14186, 14187, 14188, 14189, 14190, 14191, 14192, 14193, 14194, 14210, 14211, 14212, 14225, 14226, 14227, 14228, 14229, 14230, 14231, 14232, 14233, 14353, 14354, 14355, 14398, 14399, 14400, 14401, 14402, 14403, 14404, 14405, 14406, 14656, 14657, 14658, 14659, 14664, 14665, 14674, 14675, 14680, 14681, 14716, 14717, 14758, 14759, 14760, 14761, 14762, 14763, 14764, 14765, 14766, 14767, 14768, 14769, 14785, 14786, 14787, 14800, 14801, 14802, 14803, 14804, 14805, 14806, 14807, 14808, 14840, 14841, 14842, 14843, 14844, 14845, 14846, 14847, 14848, 14849, 14850, 14851, 14867, 14868, 14869, 14882, 14883, 14884, 14885, 14886, 14887, 14888, 14889, 14890, 15010, 15011, 15012, 15055, 15056, 15057, 15058, 15059, 15060, 15061, 15062, 15063, 27051, 27052, 27057, 27058, 27073, 27074, 27145, 27146, 27151, 27152, 27155, 27156, 27161, 27162, 27167, 27168, 27171, 27172, 27189, 27190, 27203, 27204, 27207, 27208, 27233, 27234, 27239, 27240, 27243, 27244, 27261, 27262, 27275, 27276, 27279, 27280, 27369, 27370, 27403, 27404, 27407, 27408, 53106, 53107, 53108, 53115, 53116, 53117, 53139, 53140, 53141, 53271, 53272, 53273, 53280, 53281, 53282, 53286, 53287, 53288, 53313, 53314, 53315, 53334, 53335, 53336, 53340, 53341, 53342, 53379, 53380, 53381, 53388, 53389, 53390, 53394, 53395, 53396, 53421, 53422, 53423, 53442, 53443, 53444, 53448, 53449, 53450, 53583, 53584, 53585, 53634, 53635, 53636, 53640, 53641, 53642, 83098, 83099, 83100, 83101, 83110, 83111, 83112, 83113, 83142, 83143, 83144, 83145, 83318, 83319, 83320, 83321, 83330, 83331, 83332, 83333, 83338, 83339, 83340, 83341, 83374, 83375, 83376, 83377, 83402, 83403, 83404, 83405, 83410, 83411, 83412, 83413, 83462, 83463, 83464, 83465, 83474, 83475, 83476, 83477, 83482, 83483, 83484, 83485, 83518, 83519, 83520, 83521, 83546, 83547, 83548, 83549, 83554, 83555, 83556, 83557, 83734, 83735, 83736, 83737, 83802, 83803, 83804, 83805, 83810, 83811, 83812, 83813, 111363, 111364, 111365, 111366, 111367, 111378, 111379, 111380, 111381, 111382, 111418, 111419, 111420, 111421, 111422, 111638, 111639, 111640, 111641, 111642, 111653, 111654, 111655, 111656, 111657, 111663, 111664, 111665, 111666, 111667, 111708, 111709, 111710, 111711, 111712, 111743, 111744, 111745, 111746, 111747, 111753, 111754, 111755, 111756, 111757, 111818, 111819, 111820, 111821, 111822, 111833, 111834, 111835, 111836, 111837, 111843, 111844, 111845, 111846, 111847, 111888, 111889, 111890, 111891, 111892, 111923, 111924, 111925, 111926, 111927, 111933, 111934, 111935, 111936, 111937, 112158, 112159, 112160, 112161, 112162, 112243, 112244, 112245, 112246, 112247, 112253, 112254, 112255, 112256, 112257.

Net keys (depth 3): 21536, 21537, 21538, 21539, 21544, 21545, 21554, 21555, 21560, 21561, 21596, 21597, 21626, 21627, 21628, 21629, 21630, 21631, 21632, 21633, 21634, 21635, 21636, 21637, 21638, 21639, 21640, 21641, 21642, 21643, 21644, 21645, 21646, 21647, 21648, 21649, 21665, 21666, 21667, 21680, 21681, 21682, 21683, 21684, 21685, 21686, 21687, 21688, 21720, 21721, 21722, 21723, 21724, 21725, 21726, 21727, 21728, 21729, 21730, 21731, 21747, 21748, 21749, 21762, 21763, 21764, 21765, 21766, 21767, 21768, 21769, 21770, 21890, 21891, 21892, 21935, 21936, 21937, 21938, 21939, 21940, 21941, 21942, 21943, 27547, 27548, 27619, 27620, 27747, 27748, 27859, 27860, 27987, 27988, 28337, 28338, 28750, 28751, 28752, 29075, 29076, 29077, 29536, 29537, 29538, 30051, 30052, 30053, 30512, 30513, 30514, 31676, 31677, 31678, 41831, 41832, 41833, 41834, 41835, 41836, 41843, 41844, 41845, 41858, 41859, 41860, 41867, 41868, 41869, 41921, 41922, 41923, 41966, 41967, 41968, 41969, 41970, 41971, 41972, 41973, 41974, 41975, 41976, 41977, 41978, 41979, 41980, 41981, 41982, 41983, 41984, 41985, 41986, 41987, 41988, 41989, 41990, 41991, 41992, 41993, 41994, 41995, 41996, 41997, 41998, 41999, 42000, 42001, 42002, 42003, 42004, 42005, 42006, 42007, 42034, 42035, 42036, 42037, 42038, 42059, 42060, 42061, 42062, 42063, 42064, 42065, 42066, 42067, 42068, 42069, 42070, 42071, 42072, 42073, 42074, 42130, 42131, 42132, 42133, 42134, 42135, 42136, 42137, 42138, 42139, 42140, 42141, 42142, 42143, 42144, 42145, 42146, 42147, 42148, 42149, 42150, 42151, 42152, 42153, 42154, 42155, 42156, 42157, 42158, 42159, 42160, 42198, 42199, 42200, 42201, 42202, 42203, 42228, 42229, 42230, 42231, 42232, 42233, 42234, 42235, 42236, 42237, 42238, 42239, 42240, 42241, 42242, 42243, 42244, 42245, 42246, 42247, 42248, 42541, 42542, 42543, 42544, 42545, 42546, 42631, 42632, 42633, 42634, 42635, 42636, 42637, 42638, 42639, 42640, 42641, 42642, 42643, 42644, 42645, 42646, 42647, 42648, 42649, 42650, 42651, 53850, 53851, 53852, 53958, 53959, 53960, 54150, 54151, 54152, 54318, 54319, 54320, 54510, 54511, 54512, 55035, 55036, 55037, 55722, 55723, 55724, 55725, 55726, 56287, 56288, 56289, 56290, 56291, 57084, 57085, 57086, 57087, 57088, 58104, 58105, 58106, 58107, 58108, 58109, 59178, 59179, 59180, 59181, 59182, 59183, 61836, 61837, 61838, 61839, 61840, 61841, 84090, 84091, 84092, 84093, 84234, 84235, 84236, 84237, 84490, 84491, 84492, 84493, 84714, 84715, 84716, 84717, 84970, 84971, 84972, 84973, 85670, 85671, 85672, 85673, 86631, 86632, 86633, 86634, 86635, 86636, 86637, 87436, 87437, 87438, 87439, 87440, 87441, 87442, 88569, 88570, 88571, 88572, 88573, 88574, 88575, 90094, 90095, 90096, 90097, 90098, 90099, 90100, 90101, 90102, 91781, 91782, 91783, 91784, 91785, 91786, 91787, 91788, 91789, 96432, 96433, 96434, 96435, 96436, 96437, 96438, 96439, 96440, 96441, 112603, 112604, 112605, 112606, 112607, 112783, 112784, 112785, 112786, 112787, 113103, 113104, 113105, 113106, 113107, 113383, 113384, 113385, 113386, 113387, 113703, 113704, 113705, 113706, 113707, 114578, 114579, 114580, 114581, 114582, 115813, 115814, 115815, 115816, 115817, 115818, 115819, 115820, 115821, 116858, 116859, 116860, 116861, 116862, 116863, 116864, 116865, 116866, 118327, 118328, 118329, 118330, 118331, 118332, 118333, 118334, 118335, 120357, 120358, 120359, 120360, 120361, 120362, 120363, 120364, 120365, 120366, 120367, 120368, 122657, 122658, 122659, 122660, 122661, 122662, 122663, 122664, 122665, 122666, 122667, 122668, 129366, 129367, 129368, 129369, 129370, 129371, 129372, 129373, 129374, 129375, 129376, 129377, 129378, 129379, 129380.
