# One common threshold for all shallow staircase end slots

This is a **fixed-path** theorem, not an additional canonical-key count. Use the true staircase \(S_i=[L_i,U_{i+1}]\) for \(i=0,\ldots,4\) and one named spectator \(J\in\{00,10,01,20,11,02\}\). The reference score \(H_5\) uses weights \(5,6,6,5\) on the staircase while retaining all six factors. Every legal cut is an intersection with the maximal exterior domain; separation is never deleted.

## Common threshold on the same measure

The broadest-domain pairs \((14!Z,14!H_5)\), for \(00,10,20,11\), are
\[
(20720,115704),\ (57015,403922),\ (99940,808808),\ (123760,1026760).
\]
The last two reflected cases use the corresponding same values. All are strictly below \(25/3\) as normalized scores. On every crossed chart the mean is strictly above \(25/3\). The common-threshold deletion argument therefore proves \(H_5/Z<25/3\) on every real cut: do not claim pairwise monotonicity of crossed charts.

Here are the moment details, with \(D_i=Z-M_{S_iS_{i+1}}\) the reverse-square mass, so \(H_5=22Z-5D_0-6D_1-6D_2-5D_3\). For the fully separated \(00\), use allowed integer gaps \([0,4],[1,5],[2,6],[3,7],[4,8],\{4\}\). A product moment of six named slot supports \(I_i\) is
\[
\sum_{\pi}\prod_{B\in\pi} (|B|-1)!\left|\bigcap_{i\in B}I_i\right|.
\]
For \(D_i\) replace the two factors by two copies of their common support. This follows from the cycle decomposition of the actual within-gap permutations.

For \(10\), put \(a=L_3,b=U_1-L_3,c=1-U_1\), \(u=a+b,R=b+c\), \(X=a-L_1,Y=a-L_2\), and \(0<V<W<S<c\) the offsets of \(U_2,U_3,U_4\). On the broadest domain \(0<Y<X<a\). Integrate \(L_4\) first. With \(P=bR^2/2\), the ordered integrands for \(Z,D_0,D_1,D_2,D_3\) are
\[
P u(b+X+V)(b+Y+W)(b+S),\quad P(b+X)^2(b+Y+W)(b+S),
\quad Pu(b+Y+V)^2(b+S),\quad Pu(b+X+V)(b+W)^2,
\quad bu(b+X+V)(b+Y+W)(b+S)^3/3.
\]
In \(14!\) units a monomial \(a^i b^j c^k X^rY^d V^vW^w S^s\) has integral \((i+r+d+2)!\,j!\,(k+v+w+s+3)!\big/[(d+1)(r+d+2)(v+1)(v+w+2)(v+w+s+3)]\). Thus the reverse-square masses are \(39786,41428,41790,30434\).

For \(11\), set \(a=L_3,b=U_2-L_3,c=1-U_2\), \(X=a-L_1,Y=a-L_2\), \(W=U_3-U_2,S=U_4-U_2\). Integrate \(U_1,L_4\) first. The first three integrands are
\[
\begin{aligned}
Z &: b(a+b)^2(b+c)^2(b+X)(b+Y+W)(b+S)/4,\\
D_0 &: b(b+c)^2(b+X)^3(b+Y+W)(b+S)/6,\\
D_1 &: b(a+b)^2(b+c)^2(b+Y)^2(b+S)/4 .
\end{aligned}
\]
Integrate a monomial by the two ordered-pair rules and the beta simplex rule, giving \(Z,D_0,D_1=123760,65196,87000\); reflection supplies the other two. The \(20/02\) case is [the previously audited true-cut branch](D9_W6_STAIRCASE_THRESHOLD_AND_SHARED_DONOR_UPDATE_2026-12-11.md), with independently verified \((Z,D_0,D_1,D_2,D_3)=(99940,66184,70464,63108,51504)\) in the same scale.

On each chart and cofactor monomial the reverse-square ratio is \(F(C,P,Q)=C(C+1)/[(C+P)(C+Q)+C]\), with actual overlap and exclusive Gamma shapes. For \(10\), any nonnear chart has only \(L_4\) after \(U_1\) among the lower marks. If \(L_4\) is past \(U_3\) but before \(U_4\), the first two ratios are at most \(42/55\), the third \(21/31\) (right exclusive at least two), and the last \(2/11\) (one unshared overlap, at least four left exclusive). If \(U_4<L_4\), use \(42/55\) for the first three and zero for the last. The two near charts LLLULUUU and LLLUULUU have \((Z,H_5)=(9782,82088),(5755,54466)\) by the fixed six-support formula above.

For \(11\), write \(r=4-\#\{L<U_1\}\), \(s=\#\{U<L_4\}\). Interchanging \(r,s\) is physical reflection. If \(r,s\ge2\), the outer ratios are at most \(4/9\) (overlap shape at most three, exclusive shapes one and three), both middle ratios at most \(42/55\). For \(r=1,s\ge3\), the same bounds as for \(10\) suffice. The remaining near chart pairs are \((1,1)\) and \((1,2)\) and the reflection: \((Z,H_5)=(27068,233232),(10155,100582)\). These are fixed overlap moments, not a sign test on the original cuts. Every displayed crossed lower bound exceeds \(25/3\). The \(20/02\) common crossed guard is retained from its separate proof.

## The end-slot implication

In the left end slot the actual change is \(d=5(E_{0J}+E_{J1}-E_{01})+E_{J1}\) in normalized units, integrated in the same mass. The signed endpoint lemma gives \(d\le5/9\); the right slot is physical reflection. The estimate for spectator right endpoint at \(U_2\) is pointwise \(1/5\), and an extra part beyond \(U_2\) contributes negatively; for \(U_1\) it follows after integrating the pair \((L_1,U_1)\) over the true product interval with density proportional to \((U_2-L_1)U_1(U_1-L_r)\). No copy of the six factors is removed when applying this lemma. Consequently \(H_6/Z\le25/3+5/9=80/9\), so \(28Z-3H_6\ge4Z/3\) in both end slots. This does not address the two inner slots or add whole-path coverage to the width ledger.
