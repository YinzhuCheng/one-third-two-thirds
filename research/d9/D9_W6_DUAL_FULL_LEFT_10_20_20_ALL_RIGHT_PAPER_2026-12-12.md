# Width 6: actual 10,20,20 left, one arbitrary actual right pure, two distinct full mixed windows

Independently audited paper proof; source matching is separate. Fix true roles \(R,X,L,Y,A,B\), where \(X=10,\ L=Y=20,\ R=0b,\ 1\le b\le4\). Roles A and B are the earlier- and later-endpoint true mixed windows of a different-type pair chosen from \(31,22,13\); naming does not change the original path. All three pairs are permitted by the stated window capacity: the three left pure windows are not counted in \(n_a,f_a\), on the right \(n_0=[b=3],f_0=[b=4]\) so \(n_0+f_0+f_1\le2\), and the other near-full counts vanish. On each original fixed path and genuine cut,
\[
H\le7.68 Z,\qquad 28Z-3H\ge4.96Z>0 .
\]

## 1. True geometry, two real names, fixed endpoint price

True \(X=10\) implies \(L_3<U_1\). Hence all possible exterior charts are \(LLLU^jLU^{4-j}\) with \(0\le j\le b\), retaining only those genuine for the actual lower cut; the count of left labels before \(U_\ell\) is \(3+[j<\ell]\). Separation is always included. Real \(R=03\) ends at \(U_4\) and as such forbids \(j=4\); real 04 adds the genuinely unused segment \([U_4,1]\) and can support the last chart. Real \(B=13\), when present, ends at \(U_4\) in every chart, regardless of shorter R. For \(A31/B13\) the exact scaled tuples \((Z,M_{AB},M_{BR},M_{LX},M_{YX},M_{LY})\) at \(j=b\) are \((752,468,416,224,224,0)\) with R02, \((752,468,584,224,224,0)\) with R03, and \((584,300,584,168,168,0)\) with R04. In particular the extension 02→03 at its own terminal geometry cannot justify clipping B to follow the shorter R.

True independent names \(L,Y\) both contribute their interval length \(y\), rather than removing one factor. Let \(x=|X|,\ r=|R|\) at fixed outer coordinates. The equality \(M_{LX}=M_{YX}=\int xy(y-x)r|A||B|\) is a positive nesting chord; \(M_{LY}=0\). The true shared left extension is the length \(L_3-L_2\) in both 20 factors and can also enter the mixed lengths. It is not an independent private tail.

Use \(C=M_{XR}, J=M_{LX}=M_{YX}, W=(M_{AR}+M_{AX}+M_{BR}+M_{BX})/4,\ K=M_{AB}\). In the declared role order set
\[
D=((Z-C)/2,\ (Z+C)/2,\ (Z+C)/2+J,\ (Z+C)/2+J,\ Z/2+W+K/2,\ Z/2+W-K/2).
\]
Write \(E_{ij}=M_{ij}-D_i+D_j,\ F_{ij}=5M_{ij}+6D_j,\ G_{ij}=5M_{ij}-6D_i\), all using the same genuine measure. The constant vectors in hundredths are
\[
a=(24,3,0,0,13,14),\quad c=(1,0,5,5,0,3),\quad
P=(110,530,650,650,570,430),\quad Q=(-290,-470,-520,-520,-470,-370).
\]
For distinct true names,
\[
100E_{ij}\le(a_i+c_j)Z,\quad
100F_{ij}\le[P_i+6(a_i+c_i+c_j)]Z,\quad
100G_{ij}\le[Q_j+6(a_j+c_j+a_i)]Z.
\]
The only zero slacks needed are the two anchor identities \(E_{LX}=E_{YX}=0\) at zero cap, not a cancelled actual 20 factor. All named rows and columns are otherwise charged separately, even for L and Y. On the original actual path \(s,v,\ldots,u,t\), the truly three interior edge potentials telescope, making the actual first/last contributions \(F_{sv}+G_{ut}\). Interior rows/columns are used once except \(u,v\), and the missing price charges \(a_u,c_v\) are restored exactly once by the endpoint envelopes. Thus
\[
100H\le (6\sum(a+c)+P_s+Q_t)Z\le (408+650-290)Z.
\]

## 2. Reproducible signed interval-moment arithmetic

At chart j use the real coordinate list \(0,L_1,L_2,L_3,U_1,\ldots,U_j,L_4,U_{j+1},\ldots,U_4,1\). For two endpoints \(l,r\), \(w(l,r)\) sums the consecutive gaps if \(l<r\), and is zero otherwise. Exact earlier-positive area for names \(i,j\) is \(w(l_i,r_j)^2-w(l_i,l_j)^2-w(r_i,r_j)^2+w(r_i,l_j)^2-|I_i||I_j|\); multiply by the true other four factors. The \(14!\)-scaled integral of each degree-six span product is given by the Gamma moment, with recurrence over its list of gap supports:
\[
B(S_1,\ldots,S_m;e)=\sum_{g\in S_1}(e_g+1)B(S_2,\ldots,S_m;e+\mathbf1_g),\quad B(\varnothing;e)=1.
\]
Use initial \(e=0\). The intervals for \(R,X,L,Y\) are \((L_4,U_{b+1}),(L_3,U_1),(L_2,U_1),(L_2,U_1)\). The endpoint axes for A are \(22\to31\) and for B \(22\to13\), always retain real supports \([L_{4-a},U_{b+1}]\). The coefficient baseline \(A=B=22\) is an algebraic density endpoint only, not an extra legal full pair.

For any one local slack \(s=10^4(\mathrm{cap}\,Z-\mathrm{form})\), cap from the proved inequalities divided by 100, the moments are bilinear in the two named mixed indicator densities. Denote the four coefficient corner slacks \(s_{\alpha\beta}\). For a coefficient \(C\) let \(\lambda_j(C)\) be the minimum of \(C\) over the allowable right depths \(b\ge\max(1,j)\), always take signed differences in the same geometry before minima, and let \(\Lambda(C)=\lambda_0(C)+\sum_{j=1}^4\min(0,\lambda_j(C))\). Any genuine cut returns a sum at least its \(\Lambda\), since \(j=0\) is mandatory and no optional chart is charged twice. Bilinearity then gives a lower slack via either
\[
\min_{u=0,1}\{\Lambda(s_{u0})+\min(0,\Lambda(s_{u1}-s_{u0}))\},\qquad
\min_{u=0,1}\{\Lambda(s_{0u})+\min(0,\Lambda(s_{1u}-s_{0u}))\}.
\]
They are valid for the same corner and cut; take the greater guaranteed lower bound per exact local inequality. Both orders have use, for instance the second alone does not prove the A→L E/F roles but proves the B→A G role.

The least positive clearances over the distinct real roles are:
- E: 1,543,600, A→L/Y. For the A-first grouping at \(u=0\), the baseline \(\lambda\)-tuple is \((4360000,-656000,544000,729600,729600)\), and signed increment \((-402000,144400,104400,675600,473200)\); at \(u=1\) use \((4106000,-637600,50400,208000,208000)\) and \((-1898000,3200,-26800,235600,393200)\). The two exact anchor identities are already handled.
- F: 6,782,800, A→L/Y. A-first: at \(u=0\) use baseline \((252060000,10824000,10824000,1401600,1401600)\) and increment \((3498000,1522400,1522400,2077600,1727200)\); at \(u=1\) use baseline \((69778000,-14184000,-26455200,-14904000,-7452000)\) and increment \((9098000,2322400,2527200,477600,2527200)\).
- G: 2,712,000, B→A. B-first at \(u=0\) gives baseline \((50640000,8736000,15936000,18662400,18662400)\) and increment \((122304000,11289600,12201600,5649600,5649600)\); at \(u=1\) use baseline \((2712000,3509600,10469600,19208800,16103200)\) and increment \((111504000,10009600,11548800,5329600,4609600)\).

These clearances use the fixed signed role inequalities, not a scan of original paths, full window structures, or cut configurations. No source join or credit is asserted.

## Independent review and frozen source closure

The true short-left geometry, each actual same-name role, strict local inequalities and the full endpoint price passed independent review. Exactly 84 new normalized source keys: right 01/02/03/04 supply 12/18/24/30. Exact native ranges 17486–17487, 17490–17491, 17520–17521, 17730–17732, 17736–17738, 17751–17759, 17764–17767, 17772–17776, 17821–17823, 17898–17901, 17906–17910, 28099–28100, 28103–28104, 28233–28234, 54678–54680, 54684–54686, 54879–54881, 85194–85197, 85202–85205, 85462–85465, 113983–113987, 113993–113997, 114318–114322. Sorted-ID LF digest `a89e9d2f546a6d1ae53052c81140fad7805b4341ffd2996e9e23aca44b1f870e`. This family is disjoint from the initial paper union and earlier covered shapes. The exact full no-00 three-plus-one two-full-mixed family consists of 1,376 distinct native keys, all now pure paper, sorted-ID LF digest `2a2caccd0daac72f683d752480111c4ebf7f867c35cf5d8e272bc51837412731`. This full subtotal is not added again. Frozen source TSV SHA-256 `f8b556678f73c9a2cd93c409cf0253f16208f423d4149e369e7772865d92b1ae`.
