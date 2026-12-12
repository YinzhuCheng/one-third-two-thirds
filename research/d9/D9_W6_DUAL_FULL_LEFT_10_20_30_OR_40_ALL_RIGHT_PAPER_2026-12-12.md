# Width 6: three distinct true left windows 10/20/30 or 10/20/40, any lone true right pure, two different full mixed windows

Author proof note; mathematical review and source joins are separate. Names are \(R,X,L,Y,A,B\), where \(X=10,\ Y=20,\ L=k0\) with \(k=3,4\), \(R=0b\) with \(1\le b\le4\), and \(A,B\) are the earlier- and later-endpoint types of a distinct actual pair in \(\{31,22,13\}\). Naming these intervals does not change any path. The genuine D9 capacity allows all three mixed pairs: on the left \(n_3=[k=3], f_4=[k=4]\) so \(n_3+f_3+f_4=1+f_3\le2\); on the right \(n_0=[b=3], f_0=[b=4]\), so \(n_0+f_0+f_1\le2\); interior near-full counts are zero and every full type occurs at most once. Then for every actual legal cut and original fixed path with edge weights \((5,6,6,6,5)\),
\[
H\le 9.06Z,\qquad 28Z-3H\ge 0.82Z>0.
\]
The **same global prices** apply to short and long true right windows. No extremal endpoint or interior ordering changes under conditioning.

## 1. Real cuts and the extra signed pure chord

True \(X=10\) forces \(L_3<U_1\), so the actual feasible supports are \(\omega_j=LLLU^jLU^{4-j}\) with \(0\le j\le b\), after retaining only those meeting the actual cut. In chart \(\omega_j\) the number of lower labels before \(U_\ell\) is \(3+[j<\ell]\); separation (j=0) is mandatory. We conservatively treat the other charts as optional by charging their negative contributions once. 03 ends at true \(U_4\) and forbids \(j=4\); 04 adds the real last chart and the real unused tail \([U_4,1]\). Real \(B=13\) always ends at \(U_4\), even if \(R=01\) or 02. Real \(31\) can use \(L_1\) to \(L_2\); only the 40 addition \([0,L_1]\) is unused by all other windows. In particular, the true 10→20 extension \([L_2,L_3]\) is not a private append.

Set \(x=|X|,\ y=|Y|,\ l=|L|,\ \nu=|R||A||B|\) at fixed outer coordinates; all three left intervals have the same true right endpoint \(U_1\). Their three directed raw integrands are
\[
M_{LX}: xy(l-x)\nu,\qquad M_{LY}:xy(l-y)\nu,\qquad M_{YX}:xl(y-x)\nu.
\]
The first two formulas follow by applying the conditional signs \(1-x/l\), \(1-y/l\) to the same genuine product \(xyl\nu\). In particular their integrated residual combination is exactly
\[
M_{LY}-M_{LX}+M_{YX}=\int x(y-x)(l-y)\nu >0.
\]
The twin-10 conclusion that the added pure interval gives a zero second chord cannot be used. The other shape changes need no new geometric convention: direct signed areas below preserve the true early and late support.

A genuine check: at \(j=b=4\) and mixed pair \(A31/B13\), changing true L from 30 to 40 changes the scaled tuple \((Z, M_{BR}, M_{AB}, M_{YX}, M_{LY}-M_{LX}+M_{YX})\) from \((714,714,378,206,38)\) to \((827,827,439,239,71)\). No value substitutes for the actual 03 cut. At \(j=b=2\) with L30, the true tuple \((Z, M_{BR},M_{AB})=(924,504,588)\), demonstrating that forcing the short right support on B would change both score and mass.

## 2. One global row price and one global column price

In the same genuine six-window measure write \(C=M_{XR}\), \(W=(M_{AR}+M_{AX}+M_{BR}+M_{BX})/4\), \(K=M_{AB}\). In name order \(R,X,L,Y,A,B\), put
\[
D=\big((Z-C)/2,\ (Z+C)/2,\ (Z+C)/2+M_{LX},\ (Z+C)/2+M_{YX},\ Z/2+W+K/2,\ Z/2+W-K/2\big).
\]
Here \(D_L-D_Y=M_{LX}-M_{YX}\), and the true residual for \(L\to Y\) is precisely the positive chord above, not zero. Use \(E_{ij}=M_{ij}-D_i+D_j,\ F_{ij}=5M_{ij}+6D_j,\ G_{ij}=5M_{ij}-6D_i\), and the following four integer vectors in hundredths:
\[
a=(25,2,0,0,9,14),\quad c=(0,5,15,11,0,5),\quad
P=(140,500,675,590,570,380),\quad Q=(-285,-475,-620,-560,-440,-380).
\]
For any two distinct true names the same weight gives
\[
100E_{ij}\le(a_i+c_j)Z,\quad
100F_{ij}\le[P_i+6(a_i+c_i+c_j)]Z,\quad
100G_{ij}\le[Q_j+6(a_j+c_j+a_i)]Z. \tag{1}
\]
For the actual path with actual ends \(s,v,\ldots,u,t\), the three interior edges use each of four interior rows except \(u\) and each interior column except \(v\) once. Interior \(D\) telescopes, and the two actual endpoint contributions are exactly \(F_{sv}+G_{ut}\). The missing prices \(c_v,a_u\) are restored exactly once, giving
\[
100H\le [6\sum_i(a_i+c_i)+P_s+Q_t]Z\le(516+675-285)Z.
\]
Thus the global price argument does not require an endpoint table, a path optimization, or an optional end-neighbour guard.

## 3. Exact local moment arithmetic for (1)

This is coefficient arithmetic for three fixed inequalities, not sign-checking original paths or cut configurations. For each chart use nine chronological gaps. The span \(w(l,r)\) is the sum of these gaps strictly between the listed endpoints, taking 0 if \(l\ge r\). The exact earlier-positive signed area for names \(i,j\) is
\[
w(l_i,r_j)^2-w(l_i,l_j)^2-w(r_i,r_j)^2+w(r_i,l_j)^2-|I_i||I_j|.
\]
Multiply by the four other real interval lengths. Independently, the product of all six spans gives \(Z\). The \(14!\)-scaled integral of each homogeneous degree-six form is its rate-1 Gamma moment. A span product with list of gap supports \(S_1,\ldots,S_m\) is evaluated at \(e=0\) by the recurrence
\[
B(S_1,\ldots,S_m;e)=\sum_{g\in S_1}(e_g+1)B(S_2,\ldots,S_m;e+\mathbf1_g),\quad B(\varnothing;e)=1.
\]
If a span is empty the corresponding branch is zero. The support sets are read from \((0,L_1,L_2,L_3,U_1,\ldots,U_j,L_4,U_{j+1},\ldots,U_4,1)\). \(R,X,L,Y\) have actual endpoints \((L_4,U_{b+1}),(L_3,U_1),(L_{4-k},U_1),(L_2,U_1)\).

Each signed slack \(10^4(\mathrm{cap}\,Z-\mathrm{form})\), with cap the right-hand coefficient of (1) divided by 100, is bilinear in the two named densities. Algebraically use \(\alpha=0,1\) along \((A_0,A_1)=(22,31)\), and \(\beta=0,1\) along \((B_0,B_1)=(22,13)\). The \((0,0)\) shape is merely a coefficient baseline, not a claim of a permitted full-window repetition. At each \(\alpha,\beta\), compute the slack \(s_{\alpha\beta}\) with the genuine intervals and both original roles fixed.

For a coefficient or signed difference \(C\), let \(\lambda_j(C)\) be its minimum over the two permissible left supports and true opposite truncations \(b\ge\max(1,j)\), always subtracting within one geometry before minimising. Let \(\Lambda(C)=\lambda_0(C)+\sum_{j=1}^4\min(0,\lambda_j(C))\). Each true cut gives at least \(\Lambda(C)\). Exact two-axis affine grouping gives the valid lower slack
\[
\max\left\{
\min_{i=0,1}\{\Lambda(s_{i0})+\min(0,\Lambda(s_{i1}-s_{i0}))\},
\min_{i=0,1}\{\Lambda(s_{0i})+\min(0,\Lambda(s_{1i}-s_{0i}))\}
\right\}.
\]
This follows by expanding in the inner affine axis and taking a convex combination over the outer axis. Both bounds apply to the same fixed path and same true measure. Picking the larger lower bound per exact inequality does not select a geometry or change the sign comparison.

Minimum positive clearances (units \(10^4\cdot14!\)):
- E: \(1,556,000\) for \(A\to X\) (A-axis outer). Baselines \((7068400,634400,2104400,1347200,1347200)\), \((6286800,537000,530400,641400,641400)\); the two respective signed \(\beta\) increments \((-1445200,-214800,-132400,840200,464600)\), \((-3941400,-573600,-215800,232200,343200)\). Each 5-tuple lists chart \(\lambda_j\) for \(j=0,\ldots,4\).
- F: \(4,705,200\) for \(L\to Y\) (A-axis outer). Baselines \((144439600,-59985600,-43072800,-19471200,-9735600)\), \((134062800,-61069200,-37281600,-20671200,-10335600)\); respective signed \(\beta\) increments \((3530200,2637600,2637600,6400,2113400)\), \((3904700,2724500,2200300,-188100,2200300)\).
- G: \(2,096,800\) for \(A\to B\) (B-axis outer). Baselines \((182392800,22084800,30904800,29582400,29582400)\), \((2096800,2924800,11549600,14610800,17075600)\); respective signed \(\alpha\) increments \((38910800,3770400,-14252400,-840000,-420000)\), \((44978800,4410400,-2878800,1200400,261200)\).

For reproduction initialize all span moments at \(e=0\), construct \(M,D,Z\) before the caps, and for each of the three forms evaluate the recurrence over distinct name pairs, taking the minimum of the lower slack above. The narrow coefficient arithmetic tests true local forms on support intervals; there is no scan of complete models, cut prefixes, or path scores. 

## Independent review and exact net source join

The positive true pure chord, actual tail length and endpoint incidence subtraction, and three fixed role coefficient families were independently checked. The raw scope has 168 original models (84 per left deep window), sorted decimal LF digest `5bd4ca6a77e1608ab4a76bda61192d9dad0bc80a1cf81b028e3fcc813ad0b676`. Twelve had already been credited in the actual `01,10,20,30,A,B` two-shell family: 18285, 18286, 18289, 18290, 18319, 18320, 28119, 28120, 28127, 28128, 28289, 28290. The raw shape is disjoint from the initial exact overlay, and other credited three-plus-one double-full families have true pure twins. The 156 net source models are: 18529–18531, 18535–18537, 18550–18558, 18563–18566, 18571–18575, 18620–18622, 18697–18700, 18705–18709, 18942–18943, 18946–18947, 18976–18977, 19186–19188, 19192–19194, 19207–19215, 19220–19223, 19228–19232, 19277–19279, 19354–19357, 19362–19366, 28123–28124, 28133–28134, 28295–28296, 54708–54710, 54714–54716, 54720–54722, 54729–54731, 54963–54965, 54972–54974, 85234–85237, 85242–85245, 85250–85253, 85262–85265, 85574–85577, 85586–85589, 114033–114037, 114043–114047, 114053–114057, 114068–114072, 114458–114462, 114473–114477. Sorted decimal IDs with LF have digest `21901748df263a734a8d99fffbab501a4945db0b066e4ba7b0db4bc7786df547`. Frozen TSV SHA-256 `f8b556678f73c9a2cd93c409cf0253f16208f423d4149e369e7772865d92b1ae`. Source matching measures coverage, not positivity.
