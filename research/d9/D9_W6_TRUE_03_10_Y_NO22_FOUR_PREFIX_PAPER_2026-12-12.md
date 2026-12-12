# True C03/X10/Y: all remaining non-22 rooms of the original 528-key bank

**Paper replacement; all source claims are restricted to the screened original bank.** Let \(C03,X10,Y20/30/40\) be actual named windows. Use the original fixed path with original end weight five and interior weight six, true tied ranks, and physical dual. The real conditions \(L_3<U_1,L_4<U_4\) leave four genuine tapes \(j=0,1,2,3\): \(\texttt{LLLLUUUU},\texttt{LLLULUUU},\texttt{LLLUULUU},\texttt{LLLUUULU}\), of which each actual cut keeps separation and its allowed prefix. The companion [actual K22 proof](./D9_W6_TRUE_03_10_Y_FOUR_PREFIX_DRAFT_2026-12-11.md#actual-k22-a-common-rate-eight-separation-bound-and-three-true-shortened-tapes) covers the distinct 216-key room. This proof establishes the remaining three named groups of 192, 72 and 48 screened keys.

## Same true mass and one genuine competition for each paid edge

An interval label \(ab\) is placed in the actual gaps between \(L_{4-a}\) and \(U_{b+1}\), including initial gap when \(a=4\). An allocated slot \(g\) of label \(i\) gets coefficient \(a_i(g)\); an optional shell belongs to that same label. For independent unit exponentials \(G_g\) set \(P_i=\sum_g a_i(g)G_g\); then
\[
 Z=\mathbb E\prod_iP_i,\qquad
 M_{ij}=\mathbb E\left[\prod_{\ell\ne i,j}P_\ell\sum_{g<h}
 (a_i(g)a_j(h)-a_i(h)a_j(g))G_gG_h\right].
\]
Use \(\mathbb E G_g^k=k!\) on the actual shared slot. Define \(d_i=M_{Yi}\), \(r_{ij}=M_{ij}+d_i-d_j\). Charge C at most one true incoming fee \(c\) and one true outgoing fee \(w\); the latter is needed only on separation in these groups. The Y residuals vanish. No positive residual enters X. On the other three labels, the positive fragments retained from the original path are subpaths; they can be extended to a local order to bound the positive sum, with X first if its outgoing arc is present. If X goes to C or Y, its actual edge is already charged or zero; a fictitious positive local X continuation only increases the upper bound. Thus one upper \(Q\) for the six local orders and either selected subset of their two internal arcs, in the same residual matrix, suffices. These comparisons test true signed coefficient inequalities, not any complete-path score.

The actual end-weight potential telescopes to \(5(d_{\rm end}-d_{\rm start})+d_{\rm penultimate}-d_{\rm second}\), with four distinct names. We use a true upper \(P\) for this expression. Hence \(H\le P+6(c+w+Q)\). Throughout \(Y=Y20+s(Y30\setminus Y20)+t(Y40\setminus Y30)\) on actual slots, \(0\le t\le s\le1\), and write \(b_0=1-s,b_1=s-t,b_2=t\). These are the shared nested coefficients used to check named differences. In all rooms the normalized mass bounds needed below are
\[
 4 Z_1\le Z_s,\qquad 15 Z_2\le2Z_s,\qquad18Z_3\le Z_s .
\]
Here \(Z_s\) denotes separation, not another choice of path.

## One/two left-bearing room (192 screened keys)

Use \(K=11\) or \(21\), \(L21\) with real extra slot \(e\) for \(31\), \(R11\) with two same-name right shells \(0\le v\le u\le1\). Write \(B_0=1-u,B_1=u-v,B_2=v\). For a list of three pairs \(a,b,c\), denote
\(\mathcal M(a,b,c)=b_0[(1-e)a_0+ea_1]+b_1[(1-e)b_0'+eb_1']+b_2[(1-e)c_0+ec_1]\),
where \(b_0',b_1'\) are the entries of pair \(b\); they are not Y support variables.

C is the highest potential, R is the next, and the smaller remaining potential after Y is the minimum of X and L. Use \(P=5d_C+d_R-d_L\) plus the following corrections, zero elsewhere:
- tape 0, K11: \((1-e)(272-20u-20v)\);
- tape 1: \((1-e)(328+38u+38v)\) for K11, \((1-e)(276+16u+16v)\) for K21.

Set \(c=r_{XC}\) on separation. On other tapes take \(c=r_{RC}\) plus the indicated raw competitor amount:
\[
\begin{array}{c|l|l}
j&K11&K21\\\hline
1&B_1\mathcal M((246,278),(350,414),(454,534))+B_2\mathcal M((688,780),(944,1116),(1200,1412))&
 B_1\mathcal M((0,0),(32,76),(288,368))+B_2\mathcal M((252,288),(712,884),(1172,1412))\\
2&B_1t(12+10e)+B_2\mathcal M((108,126),(198,252),(288,360))&
 B_2\mathcal M((0,0),(12,46),(132,190))\\
3&B_2\mathcal M((0,0),(18,28),(48,64))&0
\end{array}
\]
The actual C outgoing price is zero off separation, and on separation is \(b_0[(1-e)18v+e(736+107u+107v)]\) for K11 or \(b_0e(890+137u+137v)\) for K21.

**K11 triangle.** Use \(Q=\sum B_i Q_i\) with the true R support endpoints \(R11,R12,R13\) and the same Y,L coefficients. For R11, the actual K and R windows are twins. Take \(Q_0=r_{XK}+r_{KL}+2\theta\), where \(\theta\) in tape order is
\[
 220(1-e)t,\quad50(1-e)t,\quad(1-e)(4b_1+28b_2)+8et,\quad
 (1-e)(2b_1+14b_2)+4et.
\]
For R12 and R13 take \(Q_i=r_{XK}+r_{KR}+\phi_i\). The real single outgoing \(R\to L\) positive part is bounded by \(\phi_1=e[b_0(609,147,49,29)_j+b_1(60,0,0,2)_j]\) and \(\phi_2=eb_0(508,44,40,20)_j\), respectively. This is the upper fee for that edge, **not** an increment added to the original R-to-L price.

**K21 triangle.** Write \(Q=r_{XR}+S_R+\Lambda\). Set \(\Lambda=r_{KL}\) on tapes 0 and 1, adding \(2et(2+5u+3v)\) on tape 2 and \(2et(1+u+3v)\) on tape 3. Let
\[
 S_R=B_0\mathcal M(S_j)+e[B_1(b_0 A_j+b_1 B_j)+B_2 b_0 C_j],
\]
where \(\mathcal M(S_j)\) means the three Y pairs in
\[
 ((312,900),(0,588),(0,5)),\ ((118,318),(22,222),(0,43)),\
 ((28,88),(0,52),(0,0)),\ ((14,44),(0,26),(0,0)).
\]
The correction sequences \(A_j,B_j,C_j\) are \((789,195,73,41),(87,0,0,3),(678,72,64,32)\). This pays one actual outgoing R branch and the K/L sign, not two competing incoming uses of R.

To obtain the named comparison inequalities, expand the true gap cofactor on disjoint Y, L, R supports. For each local order the four subset inequalities after removing its X obligation follow from the nonnegative signed differences in \((b_0,b_1,b_2)\times(1-e,e)\times(B_0,B_1,B_2)\). For direct replay, the minima in order KLR,KRL,LKR,LRK,RKL,RLK by tape are K11
\((0,0,150,364,0,0),(0,0,94,166,0,0),(0,0,26,36,0,0),(0,0,10,18,0,0)\);
K21
\((502,190,502,190,0,0),(48,48,48,48,0,0),(56,28,56,28,0,0),(28,14,28,14,0,0)\).
They are minima of **fixed linear edge gaps**, not of case scores. The same support comparison gives the P,c,w inequalities.

Take \(G=(8\text{ if separation, else }12)Z-P-6(c+w+Q)\). At each actual K tier and \(e=0,1\), raw coefficient rows are \(1,s,t\), each triple over \(1,u,v\):
\[
\begin{array}{ccl}
K&j,e&\text{rows}\\\hline
11&0,0&(34686,1020,-528);(-3876,-4341,-2853);(-6516,-1701,-2961)\\
11&0,1&(30232,-847,-847);(-1324,-1421,-3581);(-3198,-5820,-3780)\\
11&1,0&(6956,64,-476);(-188,-1213,-793);(-788,-613,-793)\\
11&1,1&(6860,37,37);(-500,-619,-1699);(146,-1760,-920)\\
11&2,0&(2644,-98,330);(-48,-441,-495);(-288,-273,-423)\\
11&2,1&(2648,-231,399);(-96,-363,-765);(24,-738,-462)\\
11&3,0&(1322,-142,186);(-24,-153,-243);(-144,-33,-315)\\
11&3,1&(1324,-231,231);(-48,-63,-417);(12,-210,-390)\\
21&0,0&(38210,3408,1536);(-4344,-4878,-3006);(-6216,-3006,-3006)\\
21&0,1&(30158,867,867);(-1208,-900,-3384);(-1923,-6090,-3636)\\
21&1,0&(7780,3326,2618);(-152,-564,-2004);(-596,-1464,-660)\\
21&1,1&(6656,3453,3453);(-524,354,-3162);(741,-2469,-639)\\
21&2,0&(3052,438,1674);(-12,-428,108);(-180,-260,-540)\\
21&2,1&(2824,225,1899);(-84,-182,-102);(258,-564,-612)\\
21&3,0&(1526,-78,594);(-6,-184,-60);(-90,-100,-60)\\
21&3,1&(1412,-207,639);(-42,-28,-144);(129,-246,-54)
\end{array}
\]
Every s slope is nonpositive with \(v\le u\); on t slopes discard only positive constants to make every t slope nonpositive. Set \(s=t=1\) on this lower expression and discard positive residual \(u,v\) terms. The resulting strict margins for K11 by tape and e are (12930,9414),(2156,1436),(908,392),(454,196), and for K21 (18698,14751),(6986,5784),(2610,2219),(1068,889). Interpolate affinely in e on these signed inequalities. The respective same-weight mass difference lower bounds (all negative raw atoms charged once against the constant) are \((1110,9330,1737)\) for K11 and \((1001,8666,563)\) for K21. Thus this room has actual prefix balance at least \(22 Z_s/45\).

## True L21/31, A12, B12/13 (72 screened keys)

Use one L extra \(e\) and one B right extra \(v\), both in \([0,1]\). Use \(P=5d_C+d_B-d_L+(1-e)p_j\), \(p_0=192-40v,p_1=408+40v,p_2=p_3=0\). C base is \(r_{XC}\) on separation, \(r_{AC}\) thereafter, plus on tape 1
\[
 b_1((1-e)26(1-v)+e(78-30v))+b_2((1-e)(308+4v)+e(402+12v)).
\]
Its tail is \(w=b_0[(1-e)15v+e(994+129v)]\) on separation only. Define
\[
 Q^\uparrow=r_{XA}+r_{LB}+v\lambda+eb_0[2m_j(1-v)+n_jv]+etv\epsilon_j .
\]
Here \(m=(726,164,84,36),n=(617,43,75,27),\epsilon=(12,0,18,0)\); \(\lambda=\mathcal M(\lambda^{(0)},\lambda^{(1)},\lambda^{(2)})\) uses the pairs \((436,1802),(0,1188),(0,96)\) on tape 0; \((34,442),(0,240),(0,0)\) on tape 1; \((38,306),(0,152),(0,0)\) on tape 2; \((76,186),(38,172),(0,114)\) on tape 3. This correction upper bounds \(r_{AB}-r_{LB}\) for actual B13 as a single named head competitor. When true Y20 and L31 reverse both L arcs, the exact additional compensation is restricted to the corresponding \(eb_0\) term. In the ordinary orientation \(L\to A,B\), the only X-to-B overflow beyond X-to-A with its remaining actual terminal candidate is paid by \(etv\epsilon_j\). Raw support comparisons certify all six local upper branches, including the reverse orientation, with the same true moment.

Use \(G=\kappa_jZ-P-6(c+w+Q^\uparrow)\) with \(\kappa=(8,12,25/2,25/2)\). For fixed e=0/1, the raw rows in \(1,s,t\) each have coefficients \((1,v)\):
\[
\begin{array}{c|rrl}
j&e& & \text{rows}\\\hline
0&0&&(42236,-1319);(-14298,-1233);(-14298,-3939)\\
0&1&&(35962,-3291);(-3246,-5155);(-17880,1899)\\
1&0&&(11040,-1);(-2154,-587);(-3690,-1127)\\
1&1&&(12112,-161);(-882,-1361);(-4704,83)\\
2&0&&(4735,118.5);(-1515,-310.5);(-1515,-538.5)\\
2&1&&(5291,-550.5);(-819,-252.5);(-2031,145.5)\\
3&0&&(1679,-139.5);(-375,-190.5);(-375,-190.5)\\
3&1&&(1663,-226.5);(-43,-664.5);(-525,-160.5)
\end{array}
\]
Y slopes are nonpositive; deepen to \(s=t=1\) and drop positive v terms. Resulting margins are (7149,8289),(3481,5087),(974.5,1783.5),(408.5,43.5). Raw signed mass bounds yield (814,3971,2269) for the three standard mass differences.

## True K11, A11/12, B13 (48 screened keys)

Use actual A extra right shell \(e\), keeping true B13. The potential bound is \(P=5d_C+d_B-d_X\), and the core residual DAG is \(K\to A\to B\). Choose one common named price
\[
 Q=r_{XK}+r_{KA}+r_{AB}+e\delta_j,\qquad
 \delta=(39+267(s+t),\,51(s+t),\,13+69(s+t),\,3t).
\]
Correcting the competing AKB branch is a competition for the same three real labels, not three independent maxima. Set \(c=r_{XC}+(1-s)(8+68e)\) on separation. On crossing take \(r_{KC}\), plus \(e[86(1-s)+32(s-t)]\) on tape 2, or \(16(1-s)(1-e)+60e\) on tape 3. The actual C tail fee is \((1-s)(86+13e)\) only on separation. The same named support differences verify each inequality with these choices.

For \(G\) as in the 72 room, raw rows \(1,s,t\) have two columns e=0/1:
\[
\begin{array}{c|rrr}
0&(32406,33981)&(-8994,-12963)&(-9558,-14013)\\
1&(6138,6531)&(-1854,-2889)&(-1854,-2889)\\
2&(3196,3472.5)&(-684,-1417.5)&(-684,-1549.5)\\
3&(1502,1306.5)&(-246,-499.5)&(-342,-517.5)
\end{array}
\]
Again Y-shell slopes are negative, giving deepest-Y margins (13854,7005),(2430,753),(1828,505.5),(914,289.5). The mass difference floors from raw signed coefficients are (1308,5751,3996).

In the two right-heavy rooms the actual cut reserve is at least
\[
 (4-8/4-(19/2)(2/15+1/18))Z_s=(37/180)Z_s .
\]
The left-bearing 192 room has the stronger \(22Z_s/45\) bound. Both independent audits recomputed the real factorial support, signed named edge gaps, Y monotonicity and the true mass-difference coefficients without testing assembled original profile signs. This closes only the described original screened non-22 rooms, including their physical dual.
