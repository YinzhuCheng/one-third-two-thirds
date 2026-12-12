# Two actual shallow pure windows and one full-depth mixed window in width six

**Theorem.** Let the six actual labelled windows be \(10,10,k0,0b,A,B\), where \(1\le k\le4\), \(1\le b\le4\), \(A\) is full-depth mixed and \(B\) is shallow mixed. Retain both genuine 10 factors and actual path vertices. For the original fixed path with weights \((5,6,6,6,5)\), all genuine exterior cuts satisfy \(H/Z\le8.79\) and \(28Z-3H\ge1.63Z\). The improvements for \(k=1,2\) are \(H/Z\le7.20\) and \(H/Z\le7.44\) respectively. The physical dual reflects coordinates and reverses the same fixed path.

The comparison matrices use one true six-window weight and the actual interior points of the path. The full and shallow mixed labels have different actual roles, so they cannot be swapped in the estimates. In the 30 and 40 cases, keep the full 31 overlap with the actual \([L_1,L_2]\) gap. Only the outermost \([0,L_1]\) factor can be removed as an independent addition when comparing 30 and 40. The calculations below use fixed low-degree coefficients, independently reconstructed, not signs tested over configured windows or paths.

## Two true 10 windows plus true 20, one full-depth and one shallow mixed

## Scope and genuine capacity

Use real width-six window names \(C=0b,\ X=Y=10,\ L=20,\ A\in\{13,22,31\},\ B\in\{11,12,21\}\) for \(1\le b\le4\), with X,Y distinct true labels. Keep the same initially fixed real path with weight sequence 5/6/6/6/5, its fixed endpoints, all six window factors, and all true cuts. The physical dual reflects the outer order and simultaneously reverses this path. The conclusion is
\[
\boxed{H/Z\le7.44,\qquad 28Z-3H\ge5.68Z>0.}
\]
No complete path or source-configuration sweep is used.

Check real D9 capacity on this scope. A contributes exactly one of \(f_1,f_2,f_3\); C contributes \(f_0=1\) only when \(b=4\) and contributes \(n_0=1\) only for \(b=3\). B contributes \(n_1=1\) for actual 12 or \(n_2=1\) for actual 21, otherwise contributes none. Left pure windows 10,10,20 contribute no depth-3 or 4 multiplicity. The only adjacent two-positive \(f_a,f_{a+1}\) case is \(f_0=f_1=1\) for C04 and A13, where \(n_0=0\). All other adjacency sums are at most one and each \(n_a\le1\). Thus all named combinations satisfy both capacity collections, including e.g. A13/C03 at exact bound \(n_0+f_0+f_1=2\). Do not eliminate the legal A31 left shell or identify it with a shallow shell.

## True exterior and two-shell density of the full window

The true 10s force \(L_3<U_1\), so exterior chart is \(LLLU^jLU^{4-j}\), \(0\le j\le b\), with separation mandatory and a true prefix determined by the cut. Put
\[
 K=[L_3,U_2],\quad P=[L_2,L_3],\quad P'=[L_1,L_2],
 \quad Q=[U_2,U_3],\quad Q'=[U_3,U_4].
\]
The active full mixed densities are exactly \(K+Q+Q'\), \(K+P+Q\), \(K+P+P'\) for 13,22,31, respectively. The shallow B density is \(K+uP+vQ\) with \(u,v\ge0,\ u+v\le1\). When computing a signed slack, add the three A primitive coefficients in its *same* exterior lane before removing any negative part. This also proves on the convex hull of these three A densities, by linearity, without taking A's two shells independently worst. Keep B's primitive coefficient signs to use one real B shell simplex. Names A and B have different admissible laws and charges here, so no A/B label swap is used. The genuine \(M_{XY}=0\) and \(M_{Xi}=M_{Yi}\) do apply; these are incidences of two actual labels, not mass deletion.

For clarity signed area of two atoms \([\ell_i,r_i],[\ell_j,r_j]\) on their one real chart is
\[
(r_j-\ell_i)_+^2-(\ell_j-\ell_i)_+^2-(r_j-r_i)_+^2
    +(\ell_j-r_i)_+^2-|I_i||I_j|.
\]
Each multiplied by the other four named lengths. Thus the second left atom \(P'\) still contributes exact bracket against the actual 20 and mixed spectator; the second right atom \(Q'\) still contributes a signed area if C begins partway through or at the end of that actual interval. Crossing a real A boundary is not assumed to make the compared factors disjoint. Put \(g\) for the nine true gaps of each chart. Exact degree-six factorial integral at scale \(14!\) follows by replacing \(\prod_e g_e^{r_e}\) by \(\prod_e r_e!\). In particular, all actual windows using part of the common core contribute their own multiplicity there; the true 10s do not extend into \(P\) or \(P'\).

## Common C and mixed-state lift, restoring true fixed endpoints

Fix one signed slack, one basis choice \(A=K+Q+Q',K+P+Q,K+P+P'\), and a B primitive, keeping all multiplicity factors. Let \(s_{b,j}\) be its exact chart integral. For all C true depths and cuts use the same lower expression
\[
 t=s_{1,0}+\min(0,s_{1,1})+
 \sum_{\nu=2}^4\left[\min(0,s_{\nu,\nu})+\sum_{j<\nu}\min(0,s_{\nu,j}-s_{\nu-1,j})\right].
\]
This is exact C interval decomposition followed by optional-negative allowance. In an existing chart \(s_{\nu,j}-s_{\nu-1,j}\) is the signed contribution of the actual extra C slice \([U_\nu,U_{\nu+1}]\), which can overlap A's real \(Q'\) in the chart. The mandatory separated base is unchanged. New eligible \(j=\nu\) is the newly appearing exterior chart, not another charge to an old one. Fixing A's full density and using B's triple gives \(t_K+\min(0,t_P,t_Q)\); all three full-A basis bounds together imply the convex hull bound. No complete A/B window pair or complete legal cut needs separate sign checking.

Take actual 10 X as the left potential anchor \(P_0=M_{XC}\), \(W=(M_{AC}+M_{AX}+M_{BC}+M_{BX})/4\), and
\[
 D_C=(Z-P_0)/2,\quad D_X=D_Y=(Z+P_0)/2,\quad D_L=D_X+M_{LX},
 \quad D_A=Z/2+W+M_{AB}/2,\quad D_B=Z/2+W-M_{AB}/2.
\]
With \(d_i=D_i/Z,m_{ij}=M_{ij}/Z\), the three displayed role matrices \(E,F,G\) below upper-bound \(m_{ij}-d_i+d_j,\ 5m_{ij}+6d_j,\ 5m_{ij}-6d_i\), respectively, in units \(1/100\). Entries are in order \(C,X,L,Y,A,B\), omitting diagonal. To reproduce subtract the relevant slack linear form from the chosen cap at \(10^4Z\) scale, apply the signed atom rectangle/Gamma rule and the true shell/C lift above. The strict role minima are \(1188800,1080000,812800\) respectively on the \(14!\times10^4\) scale. In particular the smallest first slack is C→A and is for the actual full mixed role, not replaceable by applying the B price.
\[
\begin{pmatrix}-&2&18&2&11&16\\2&-&2&2&5&9\\-6&2&-&2&-3&5\\2&2&2&-&5&9\\8&10&16&10&-&2\\10&15&17&15&2&-\end{pmatrix},\quad\begin{pmatrix}-&196&273&196&240&257\\463&-&560&543&528&561\\478&641&-&641&593&621\\463&543&560&-&528&561\\443&590&636&590&-&561\\432&576&609&576&521&-\end{pmatrix},\quad\begin{pmatrix}-&-404&-436&-404&-151&-184\\-137&-&-528&-457&-275&-263\\-222&-471&-&-471&-319&-321\\-137&-457&-528&-&-275&-263\\-71&-376&-419&-376&-&-220\\-68&-399&-447&-399&-202&-\end{pmatrix}
\]
For the actual endpoints s,t put \(I=V\setminus\{s,t\}\). Give each real interior label its own \(a_i=\max(0,\max_{j\in I\setminus\{i\}}E_{ij}/100)/2\) and \(c_j=\max(0,\max_{i\in I\setminus\{j\}}(E_{ij}/100-a_i))\). On the one true fixed path with real first neighbor v and last neighbor u (distinct labels inside I), the three middle potential differences telescope. Thus
\[
 H/Z\le6\sum_{i\in I}(a_i+c_i)+F_{sv}/100+G_{ut}/100-6(c_v+a_u).
\]
This charges the same row/column at most once; if both true 10s are internal there are two rows and two columns of equal geometry, not one artificial representative row. Bounds across the possible true endpoint roles from this single expression have maximum 7.44. For the extremal L,C roles the four interior row/col vectors in units \(1/200\) are respectively \((9,9,10,15)\), \((15,15,1,9)\) on X,Y,A,B. Their cost is \(498/200\). The largest penalty adjustment uses actual X (or Y) as v and actual full A as u, giving 7.44; the competing B,A adjustment instead gives 7.42. Other highest endpoint-class bounds are A,C with 7.42, L,A with 6.97, and X,C or Y,C with 6.76. Thus no special full path subtree of the unlike mixed pair is needed.

The proof covers one full real subfamily; proof grade and source anti-join are separate. It uses fixed small signed role coefficients only, no enumeration of actual complete window or path configurations.


---

## True 10 twins + 30 or 40, one full-depth mixed and one shallow mixed

Take \(C=0b,\ X=Y=10,\ L=k0,\ A\in\{13,22,31\},\ B\in\{11,12,21\}\) with \(b=1,\ldots,4,\ k=3,4\). These are six named true labels including two distinct 10s. Retain all true factors and legal exterior cuts, one originally fixed six-point path and weights 5/6/6/6/5. Then uniformly in both k-regimes
\[
\boxed{H/Z\le8.79,\qquad 28Z-3H\ge1.63Z>0.}
\]
Its physical reflection also reverses the fixed path. No A/B interchange; the A/B laws now differ.

## D9 and true chart

The 30 version adds \(n_3=1\), and the 40 version adds \(f_4=1\) instead; X,Y add neither of these. A contributes one of \(f_1,f_2,f_3\); B contributes \(n_1=1\) or \(n_2=1\) only when B=12,21, respectively. C adds \(n_0=1\) for C03 or \(f_0=1\) for C04, never both. Thus \(f_i\le1\); for the potentially tight top-left group \(n_3+f_3+f_4\le2\) both versions fit even when A=31. The right group \(n_0+f_0+f_1\le2\) covers also A=13 with C03/C04. Intermediate groups have at most one B slot and at most one contributing A slot. All stated combinations fit, and no exclusion of a legal deep 31 is used.

Real 10s force \(L_3<U_1\); the true exterior lanes are \(LLLU^jLU^{4-j}\), \(0\le j\le b\), keeping the actual initial prefix of its true cut. With \(K=[L_3,U_2],P=[L_2,L_3],P'=[L_1,L_2],Q=[U_2,U_3],Q'=[U_3,U_4]\) use A's three actual density decompositions \(K+Q+Q',K+P+Q,K+P+P'\) and B's true simplex \(K+uP+vQ\), \(u,v\ge0,\ u+v\le1\). In each signed slack the three primitive A terms are combined on the same actual exterior lane, before the optional-deficit step. Signed areas use the exact interval rectangle from d9-0214-10-twins-20-one-full-mixed.md; compare weights over \(P'\) and \(Q'\) are the real overlapping rectangles. All six window factors and both real 10s' mass/charges remain separate.

## The actual 30→40 exclusive gap

On every common true exterior lane set \(S=[0,L_1]\). It is a piece of L=40, and no other actual interval includes it, even when \(A=31\) starts \(L_1\). Each true mass or signed moment for L40 is exactly its value for L30 plus the corresponding integral with the L-factor density supported on S. On S the L label is earlier than every other label identically; so every such added \(M_{Li}\) is exactly \(+Z_S\), every \(M_{iL}\) is \(-Z_S\). For comparison not using L, take the original five-name signed weighted moment with S spectator; the single elementary S length integrates to 1 by the unit Gamma factor since the other factors do not use it. This gives the exact additive relation at the same \(14!\) scale. There is no analogous use of \([L_1,L_2]\) as a fresh gap for the full A31: it contributes explicitly in the true L30 beta/Gamma base. In particular this proof does not infer L30 by an average across L20 and L40.

For one signed slack linear in unnormalized \(Z,M\), let \(s_{b,j}\) be its exact chart value at L30 and \(\sigma_{b,j}\) its exact S increment. Hold one of A's three exact full-window basis densities (core and both shells already combined) and one B primitive fixed. For a block pair \((d,e)\) use \(\mu(d,e)=\min(0,d,d+e)\). Then the common lower expression for both 30 and 40, all true cuts, all \(b\), is
\[
\begin{aligned}
 &s_{1,0}+\min(0,\sigma_{1,0})+\mu(s_{1,1},\sigma_{1,1})\\
 &+\sum_{\nu=2}^4\left[
 \mu(s_{\nu,\nu},\sigma_{\nu,\nu})+
 \sum_{j<\nu}\mu(s_{\nu,j}-s_{\nu-1,j},\sigma_{\nu,j}-\sigma_{\nu-1,j})
 \right].
\end{aligned}
\]
Each C increment is one actual endpoint strip in the same chart or a chart newly arising when b permits it. The mandatory separated base is included. This is a sufficient lower bound for all genuine prefixes and for either inclusion choice of the single fresh S, with signed comparison preserved before optional charge. S in a block is not taken independently of that block's true overlap. In particular, the minimum includes \(d+e\), not artificial separate \(\min(0,d)+\min(0,e)\). For this common lower expression, let \(t_K,t_P,t_Q\) be B's three primitive coffactors; then \(t_K+\min(0,t_P,t_Q)\) is valid on the true B simplex. The fact that each of the three explicit true full A densities passes also gives positivity on their convex hull. This uses signed Gamma coefficients of named roles, not scans of path, legal cut or full original configuration.

## Uniform role caps with actual endpoints

Use real X10 as the left potential anchor and C opposite: \(P_0=M_{XC},\,W=(M_{AC}+M_{AX}+M_{BC}+M_{BX})/4\), with \(D_C=(Z-P_0)/2,D_X=D_Y=(Z+P_0)/2,D_L=D_X+M_{LX},D_A=Z/2+W+M_{AB}/2,D_B=Z/2+W-M_{AB}/2\). By this formula every D is linear under the actual early-gap addition. In units \(1/100\), take the following common role caps in order \(C,X,L,Y,A,B\) on \(m_{ij}-d_i+d_j,\ 5m_{ij}+6d_j,\ 5m_{ij}-6d_i\) respectively, where \(m=M/Z,d=D/Z\):
\[
\begin{pmatrix}-&2&34&2&12&18\\2&-&2&2&6&11\\-12&2&-&2&-5&2\\2&2&2&-&6&11\\10&11&24&11&-&2\\12&16&21&16&2&-\end{pmatrix},\quad\begin{pmatrix}-&195&353&195&243&263\\467&-&584&549&538&573\\496&741&-&741&705&712\\467&549&584&-&538&573\\449&601&657&601&-&572\\439&596&610&596&529&-\end{pmatrix},\quad\begin{pmatrix}-&-405&-460&-405&-145&-168\\-133&-&-582&-458&-272&-250\\-276&-483&-&-483&-350&-359\\-133&-458&-582&-&-272&-250\\-60&-374&-450&-374&-&-207\\-56&-396&-478&-396&-196&-\end{pmatrix}
\]
Subtract the corresponding cap formula's signed linear form at scale \(10^4Z\), expand the actual interval area and Gamma monomials as above, insert the exact S rule, and apply the joint two-depth/C lift. Strict minima for these three families of role slacks at \(14!\times10^4\) scale are respectively \(1411200\) (L→C), \(1048000\) (C→one real 10), \(1035600\) (B→A). The first and last caps are used only if the actual edge is in that endpoint position, not on a surrogate chord.

For fixed true ends \(s,t\), set \(I=V\setminus\{s,t\}\), \(a_i=\max(0,\max_{j\in I\setminus\{i\}} E_{ij}/100)/2,\ c_j=\max(0,\max_{i\in I\setminus\{j\}}(E_{ij}/100-a_i))\). Only the four actual middle rows/columns are present; if both 10s are interior they count independently even when coinciding in geometry. Let actual v,u be the first/last inner neighbors of the actual endpoints. Exact telescoping gives
\[
 H/Z\le6\sum_{i\in I}(a_i+c_i)
     +F_{sv}/100+G_{ut}/100-6(c_v+a_u).
\]
Compare actual distinct v,u only. Maximum 8.79 occurs for endpoint role L,C and true v one of X,Y, u the true full A. For L,C the four interior row and column vectors on X,Y,A,B in units \(1/200\) are \((11,11,11,16)\), \((16,16,1,11)\); their cost is \(558/200\). Next neighbor adjustment is v=A,u=B, giving 8.77. The next-highest endpoint roles are L,A (8.36), A,C (7.72), L,B (7.38). No actual endpoint exception is needed, and the same four-label argument is valid in every true chart. This proof settles its real structural family; source accounting remains independent.


## Source coverage

The frozen model list has exactly 252 original keys for each (k=2,3,4), 36/54/72/90 by opposite depth. No initial paper-floor overlap; the no-00 four-pure (3+1) one-full shape is disjoint from already credited 3+1 two-shallow cases, the dual shallow anchors on both wings (2+2), and the three-/four-mixed scopes. Same source keys are not credited twice. Sorted decimal LF SHA-256: `bcb65350d88899498c1c60e6f6e0bd47d13bca4edc0252696081e9f61a3cefdc`. IDs: 13204, 13205, 13210, 13211, 13214, 13215, 13220, 13221, 13226, 13227, 13230, 13231, 13238, 13239, 13262, 13263, 13266, 13267, 13314, 13315, 13316, 13317, 13318, 13319, 13320, 13321, 13322, 13323, 13324, 13325, 13332, 13333, 13334, 13338, 13339, 13340, 13353, 13354, 13355, 13356, 13357, 13358, 13359, 13360, 13361, 13366, 13367, 13368, 13369, 13374, 13375, 13376, 13377, 13378, 13396, 13397, 13398, 13399, 13400, 13401, 13402, 13403, 13404, 13405, 13406, 13407, 13414, 13415, 13416, 13420, 13421, 13422, 13435, 13436, 13437, 13438, 13439, 13440, 13441, 13442, 13443, 13448, 13449, 13450, 13451, 13456, 13457, 13458, 13459, 13460, 13481, 13482, 13483, 13496, 13497, 13498, 13499, 13500, 13501, 13502, 13503, 13504, 13557, 13558, 13559, 13563, 13564, 13565, 13608, 13609, 13610, 13611, 13612, 13613, 13614, 13615, 13616, 13621, 13622, 13623, 13624, 13629, 13630, 13631, 13632, 13633, 14003, 14004, 14009, 14010, 14013, 14014, 14019, 14020, 14025, 14026, 14029, 14030, 14037, 14038, 14061, 14062, 14065, 14066, 14113, 14114, 14115, 14116, 14117, 14118, 14119, 14120, 14121, 14122, 14123, 14124, 14131, 14132, 14133, 14137, 14138, 14139, 14152, 14153, 14154, 14155, 14156, 14157, 14158, 14159, 14160, 14165, 14166, 14167, 14168, 14173, 14174, 14175, 14176, 14177, 14195, 14196, 14197, 14198, 14199, 14200, 14201, 14202, 14203, 14204, 14205, 14206, 14213, 14214, 14215, 14219, 14220, 14221, 14234, 14235, 14236, 14237, 14238, 14239, 14240, 14241, 14242, 14247, 14248, 14249, 14250, 14255, 14256, 14257, 14258, 14259, 14280, 14281, 14282, 14295, 14296, 14297, 14298, 14299, 14300, 14301, 14302, 14303, 14356, 14357, 14358, 14362, 14363, 14364, 14407, 14408, 14409, 14410, 14411, 14412, 14413, 14414, 14415, 14420, 14421, 14422, 14423, 14428, 14429, 14430, 14431, 14432, 14660, 14661, 14666, 14667, 14670, 14671, 14676, 14677, 14682, 14683, 14686, 14687, 14694, 14695, 14718, 14719, 14722, 14723, 14770, 14771, 14772, 14773, 14774, 14775, 14776, 14777, 14778, 14779, 14780, 14781, 14788, 14789, 14790, 14794, 14795, 14796, 14809, 14810, 14811, 14812, 14813, 14814, 14815, 14816, 14817, 14822, 14823, 14824, 14825, 14830, 14831, 14832, 14833, 14834, 14852, 14853, 14854, 14855, 14856, 14857, 14858, 14859, 14860, 14861, 14862, 14863, 14870, 14871, 14872, 14876, 14877, 14878, 14891, 14892, 14893, 14894, 14895, 14896, 14897, 14898, 14899, 14904, 14905, 14906, 14907, 14912, 14913, 14914, 14915, 14916, 14937, 14938, 14939, 14952, 14953, 14954, 14955, 14956, 14957, 14958, 14959, 14960, 15013, 15014, 15015, 15019, 15020, 15021, 15064, 15065, 15066, 15067, 15068, 15069, 15070, 15071, 15072, 15077, 15078, 15079, 15080, 15085, 15086, 15087, 15088, 15089, 27175, 27176, 27181, 27182, 27185, 27186, 27191, 27192, 27195, 27196, 27211, 27212, 27215, 27216, 27219, 27220, 27225, 27226, 27247, 27248, 27253, 27254, 27257, 27258, 27263, 27264, 27267, 27268, 27283, 27284, 27287, 27288, 27291, 27292, 27297, 27298, 27317, 27318, 27331, 27332, 27335, 27336, 27371, 27372, 27375, 27376, 27411, 27412, 27415, 27416, 27419, 27420, 27425, 27426, 53292, 53293, 53294, 53301, 53302, 53303, 53307, 53308, 53309, 53316, 53317, 53318, 53322, 53323, 53324, 53346, 53347, 53348, 53352, 53353, 53354, 53358, 53359, 53360, 53367, 53368, 53369, 53400, 53401, 53402, 53409, 53410, 53411, 53415, 53416, 53417, 53424, 53425, 53426, 53430, 53431, 53432, 53454, 53455, 53456, 53460, 53461, 53462, 53466, 53467, 53468, 53475, 53476, 53477, 53505, 53506, 53507, 53526, 53527, 53528, 53532, 53533, 53534, 53586, 53587, 53588, 53592, 53593, 53594, 53646, 53647, 53648, 53652, 53653, 53654, 53658, 53659, 53660, 53667, 53668, 53669, 83346, 83347, 83348, 83349, 83358, 83359, 83360, 83361, 83366, 83367, 83368, 83369, 83378, 83379, 83380, 83381, 83386, 83387, 83388, 83389, 83418, 83419, 83420, 83421, 83426, 83427, 83428, 83429, 83434, 83435, 83436, 83437, 83446, 83447, 83448, 83449, 83490, 83491, 83492, 83493, 83502, 83503, 83504, 83505, 83510, 83511, 83512, 83513, 83522, 83523, 83524, 83525, 83530, 83531, 83532, 83533, 83562, 83563, 83564, 83565, 83570, 83571, 83572, 83573, 83578, 83579, 83580, 83581, 83590, 83591, 83592, 83593, 83630, 83631, 83632, 83633, 83658, 83659, 83660, 83661, 83666, 83667, 83668, 83669, 83738, 83739, 83740, 83741, 83746, 83747, 83748, 83749, 83818, 83819, 83820, 83821, 83826, 83827, 83828, 83829, 83834, 83835, 83836, 83837, 83846, 83847, 83848, 83849, 111673, 111674, 111675, 111676, 111677, 111688, 111689, 111690, 111691, 111692, 111698, 111699, 111700, 111701, 111702, 111713, 111714, 111715, 111716, 111717, 111723, 111724, 111725, 111726, 111727, 111763, 111764, 111765, 111766, 111767, 111773, 111774, 111775, 111776, 111777, 111783, 111784, 111785, 111786, 111787, 111798, 111799, 111800, 111801, 111802, 111853, 111854, 111855, 111856, 111857, 111868, 111869, 111870, 111871, 111872, 111878, 111879, 111880, 111881, 111882, 111893, 111894, 111895, 111896, 111897, 111903, 111904, 111905, 111906, 111907, 111943, 111944, 111945, 111946, 111947, 111953, 111954, 111955, 111956, 111957, 111963, 111964, 111965, 111966, 111967, 111978, 111979, 111980, 111981, 111982, 112028, 112029, 112030, 112031, 112032, 112063, 112064, 112065, 112066, 112067, 112073, 112074, 112075, 112076, 112077, 112163, 112164, 112165, 112166, 112167, 112173, 112174, 112175, 112176, 112177, 112263, 112264, 112265, 112266, 112267, 112273, 112274, 112275, 112276, 112277, 112283, 112284, 112285, 112286, 112287, 112298, 112299, 112300, 112301, 112302.


---

## Three distinct real 10s, one full mixed, one shallow mixed, opposite C01..04

## Claim and true support

Let \(T_1,T_2,T_3\) be three distinct real 10 labels, \(C=0b\), \(1\le b\le4\), \(A\in\{13,22,31\}\) real full-depth, \(B\in\{11,12,21\}\) real shallow mixed. Keep real six-window weight, all true exterior cuts, one originally fixed 6-vertex path, and weights \((5,6,6,6,5)\). Then \(H/Z\le7.20\), yielding \(28Z-3H\ge6.40Z>0\). Reflection includes actual path reversal. No A/B swap. All nine named A/B combinations are allowed by the same actual D9 capacity as 10/10/20, because replacing an actual depth-two 20 by an actual depth-one 10 adds no \(f_a,n_a\). The true 10s force \(L_3<U_1\), so with C real the only contributing exterior charts are \(LLLU^jLU^{4-j}\), \(0\le j\le b\), with separation required and a true prefix.

## Same role caps, exact real left shortening

Choose one actual T as the potential anchor. \(P_0=M_{TC}\), \(D_C=(Z-P_0)/2\), \(D_{T_1}=D_{T_2}=D_{T_3}=(Z+P_0)/2\). Use \(W=(M_{AC}+M_{AT}+M_{BC}+M_{BT})/4\) and \(D_A=Z/2+W+M_{AB}/2,\ D_B=Z/2+W-M_{AB}/2\). Equality of all T moments with any one other actual name is exact under the original true density; \(M_{T_iT_j}=0\) by real exchange symmetry. Thus any one T role can stand for the actual compared T label for a local inequality, but each of the three labels keeps its own mass and its own path charge. No line in the path bound consumes the same T's row twice.

Take the four old shared role caps from the 10/10/20 proof in order \(C,T,A,B\), in hundredths. The three arrays respectively cap \(m_{ij}-d_i+d_j,\,5m_{ij}+6d_j,\,5m_{ij}-6d_i\) and \(d=D/Z,m=M/Z\). The T,T entry describes any two different actual T labels, not a loop; its interior price is exactly zero:
\[
\begin{pmatrix}-&2&11&16\\2&0&5&9\\8&10&-&2\\10&15&2&-\end{pmatrix},\quad\begin{pmatrix}-&196&240&257\\463&543&528&561\\443&590&-&561\\432&576&521&-\end{pmatrix},\quad\begin{pmatrix}-&-404&-151&-184\\-137&-457&-275&-263\\-71&-376&-&-220\\-68&-399&-202&-\end{pmatrix}
\]
These are exactly the previous C,X,A,B entries plus the previous true X,Y end caps; there is no new raised price. Only the former distinctive 20 role is gone.

To verify the old caps under the new true weight, for each role formula select the actual T incidences from two of the real copies and take the third as spectator. This applies also to its potential comparisons because of the identical-per-T true moments. With that choice every slack is linear in the shortened third interval. Let \(P=[L_2,L_3]\) and use the true interval identity \(10=20-P\) for that spectator only. Thus the signed cleared slack is exactly
\[
 s^{(10)}_{b,j}=s^{(20)}_{b,j}-s^{(P)}_{b,j}
\]
on each one true chart, with \(s^{(P)}_{b,j}\) using the true P spectator and recomputed actual factorial moments with the same other five named intervals and same directed signs. This is not subtraction of two separately normalized endpoint ratios, nor is P an independent gap if A or B genuinely uses it. For example, true A=31 may also use \(P'=[L_1,L_2]\); its entire signed area is kept with K and P in the same chart.

For an independent reproduction, use \(K=[L_3,U_2], P'=[L_1,L_2], Q=[U_2,U_3], Q'=[U_3,U_4]\). A's true basis comprises \(K+Q+Q',K+P+Q,K+P+P'\); B uses \(K+uP+vQ,\ u,v\ge0,\ u+v\le1\). For each true chart evaluate signed rectangle
\[
(r_j-\ell_i)_+^2-(\ell_j-\ell_i)_+^2-(r_j-r_i)_+^2+(\ell_j-r_i)_+^2-|I_i||I_j|
\]
under the other four real lengths. Degree-six Gamma monomials integrate by \(\prod g_\nu^{e_\nu}\mapsto\prod e_\nu!\), which keeps the real repeated factors and scale \(14!\). For each selected A full basis, its core and both actual shells enter before any optional-negative deduction. For each B primitive with actual unnormalized \(s^{(10)}_{b,j}\) as above, the common lower scalar for every real C depth and actual prefix is
\[
 t=s_{1,0}+\min(0,s_{1,1})+
   \sum_{\nu=2}^4\left[\min(0,s_{\nu,\nu})
   +\sum_{j<\nu}\min(0,s_{\nu,j}-s_{\nu-1,j})\right].
\]
Then use \(t_K+\min(0,t_P,t_Q)\) and the three actual A basis bounds. The increment term is exactly the next true C strip under its original signed law. This is a single real shortening and C/shell lift applied to all roles, not a full window or cut table. Slack floor minima on scale \(14!\times10^4\) are \(1176000,448000,84000\), respectively, with zero pure/pure interior retained as an exact equality (not included in strict minima).

There is an additional simple check for the smallest last-edge margin. For distinct T labels, \(G_{TT}^{\mathrm{form}}=-6d_T\), so the actual last cap \(-4.57\) corresponds to \(14300Z-30000\Pi_T\ge0\) at \(10^4 Z\) scale, \(\Pi_T=Z-M_{TC}\). The full deficiency \(\Pi_T\) integrates only the genuine square overlap \((U_1-L_4)_+^2\), hence it vanishes outside separation. Also on the separated chart it is unchanged by extending C beyond U2. All such increments and cross charts contribute positively to this slack. Its compulsory C01 separated B primitive triples for A=13,22,31 respectively are \((84000,10800,12000),(84000,12000,12000),(84000,12000,10800)\), immediately giving the common lower 84000.

## Restore actual fixed first/last edges

For given endpoints \(s,t\), use \(I=V\setminus\{s,t\}\) and give *each* genuine interior name \(a_i=\tfrac12\max(0,\max_{j\in I\setminus\{i\}} E_{ij}/100)\), \(c_j=\max(0,\max_{i\in I\setminus\{j\}} (E_{ij}/100-a_i))\). No repeated T row or column is collapsed. For distinct actual endpoint neighbors \(v,u\in I\), the true fixed path's three interior comparisons telescope so that
\[
 H/Z\le6\sum_{i\in I}(a_i+c_i)
  +F_{sv}/100+G_{ut}/100-6(c_v+a_u).
\]
Its highest role case is endpoints A,C, giving 7.20, via v one of the three T and u=B. In that case, on \(T_1,T_2,T_3,B\) the price vectors in units \(1/200\) are \((9,9,9,15)\), \((15,15,15,9)\), total cost \(576/200\). The next endpoint bounds are T,C (6.82), B,C (6.25), T,A (6.14), so no extra actual end-neighbor restriction is needed. This closes the stated true family without assigning any additional source coverage.


## Source coverage: three real 10 windows

252 literal source keys, with 36/54/72/90 by genuine opposite depth 1/2/3/4. No old-floor collision; not in any of the third-depth 2,3,4 families. IDs: 12249, 12250, 12255, 12256, 12259, 12260, 12265, 12266, 12271, 12272, 12275, 12276, 12283, 12284, 12307, 12308, 12311, 12312, 12359, 12360, 12361, 12362, 12363, 12364, 12365, 12366, 12367, 12368, 12369, 12370, 12377, 12378, 12379, 12383, 12384, 12385, 12398, 12399, 12400, 12401, 12402, 12403, 12404, 12405, 12406, 12411, 12412, 12413, 12414, 12419, 12420, 12421, 12422, 12423, 12441, 12442, 12443, 12444, 12445, 12446, 12447, 12448, 12449, 12450, 12451, 12452, 12459, 12460, 12461, 12465, 12466, 12467, 12480, 12481, 12482, 12483, 12484, 12485, 12486, 12487, 12488, 12493, 12494, 12495, 12496, 12501, 12502, 12503, 12504, 12505, 12526, 12527, 12528, 12541, 12542, 12543, 12544, 12545, 12546, 12547, 12548, 12549, 12602, 12603, 12604, 12608, 12609, 12610, 12653, 12654, 12655, 12656, 12657, 12658, 12659, 12660, 12661, 12666, 12667, 12668, 12669, 12674, 12675, 12676, 12677, 12678, 27053, 27054, 27059, 27060, 27063, 27064, 27069, 27070, 27075, 27076, 27079, 27080, 27087, 27088, 27111, 27112, 27115, 27116, 53109, 53110, 53111, 53118, 53119, 53120, 53124, 53125, 53126, 53133, 53134, 53135, 53142, 53143, 53144, 53148, 53149, 53150, 53160, 53161, 53162, 53196, 53197, 53198, 53202, 53203, 53204, 83102, 83103, 83104, 83105, 83114, 83115, 83116, 83117, 83122, 83123, 83124, 83125, 83134, 83135, 83136, 83137, 83146, 83147, 83148, 83149, 83154, 83155, 83156, 83157, 83170, 83171, 83172, 83173, 83218, 83219, 83220, 83221, 83226, 83227, 83228, 83229, 111368, 111369, 111370, 111371, 111372, 111383, 111384, 111385, 111386, 111387, 111393, 111394, 111395, 111396, 111397, 111408, 111409, 111410, 111411, 111412, 111423, 111424, 111425, 111426, 111427, 111433, 111434, 111435, 111436, 111437, 111453, 111454, 111455, 111456, 111457, 111513, 111514, 111515, 111516, 111517, 111523, 111524, 111525, 111526, 111527.
