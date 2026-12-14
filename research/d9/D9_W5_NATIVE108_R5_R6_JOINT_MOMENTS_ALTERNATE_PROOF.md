# #108 r5/r6: a six-head alternative and the signed loss of one new edge

This is an independently checked **alternative** proof, not a ledger upgrade. The current [unit-score V311 A proof](D9_V311_A_TWO_FIXED_UNIT_COMPARISONS_PAPER.md) already covers ordinals 340 and 341 with original score \(\delta(u\prec b)+\delta(c\prec R)\). They are not open obligations.

Under the same exact native D9 entrance (085 old zero-based #108, cid109, phase 0/mode 0, complete canonical K_c prefix; \(P\setminus\uparrow a=\{b,c\}\), two actual minima and strict b minority), fix the actual eight-point ideal \((a,b,u,v,c,R,W,S)\) with masks \((0,0,1,1,2,5,13,15)\). Then
\[
F=2\delta(u\prec b)+\delta(c\prec R)>0.
\]
Both comparisons reverse both frozen references, independent of the actual ordinary word.

A minimal new point omitting c,u has no unlabelled predecessor and has mask at most 11. One omitting c,v,R similarly has mask at most 7. Both would preempt the displayed 13 in the complete naming of \(K_c\). Therefore, deleting only the six true head labels and keeping both roofs as actual labels, the first retained point satisfies \(h_a=0\) and one of \(h_b=h_c=0,\ h_u=h_R=0,\ h_u=h_v=0\). The actual retained deadlines satisfy \(h_b\le h_c\), \(h_u\le h_R\), \(h_c\le5\). No equality of real W/S successors is used.

Use independent unit exponentials for the shared gaps, as in the [same six-head method](D9_W5_NATIVE108_R1_R8_SIX_HEAD_PROOF_APPLICATION.md). Normalizing produces uniform ordered exterior coordinates; the sixth moment of their total cancels the ratio of normalization volumes, yielding actual integer counts. Write \(B,C,D\) for the nested high-window bounds for b,c,R, with \(B\le C\), \(\gamma=h_c,\rho=h_R\). Let \(A=BC-B^2/2\), \(K=\int_0^C(D-t)_+\,dt\). With a low-head ideal \(I\) encoded by \((a,b,u,v,c,R)\), the coefficient \(2N_I(u\prec b)+N_I(c\prec R)-Z_I\), where an event whose first label is low and second high is counted, is
\[
(I,\text{coefficient})=(13,2),(15,-2),(19,0),(23,2),(27,0),(31,8),
(37,1),(39,0),(45,3),(47,1),(55,2),(63,11).
\]
These are ordinary head shuffles of \(b<c\) and \(a<u<R,\ a<v\), not deadline signs. The first two gates never admit I=15 and have all-low contribution 11. The third gate gives the shared-law bound
\[
F/3\ge11+8\rho+\gamma+3\mathbb E A+2\mathbb E(DA)-2\mathbb E(CD)+8\mathbb E K .
\]
Here I=15 contributes \(-2CD+8K\), including actual high matches, while I=31 supplies \(8\rho\). If \(D\ge C\), \(K\ge CD/2\). If \(D\le C\), shared prefix moments give \(\mathbb E CD=\rho(\gamma+1)\) and \(2\mathbb E K=\rho(\rho+1)\). The joint contribution is \(\rho(10-2\gamma+4\rho)\ge0\). Thus each actual retained word gives at least 33, irrespective of the earlier actual deadline from \(b<S\).

## General exact edge shortfall

Starting with one actual poset and adding the edge from a minimal \(b\) to an incomparable \(S\), retain any fixed legal word after deleting \(b\). If \(s=\operatorname{pos}(S)\) and \(T\) is the first previous successor of \(b\) (or the endpoint), the lost slots are exactly \(s\le k<T\). Write \(L=(T-s)_+\) and \(L_x=(T-\max(s,\operatorname{pos}(x)))_+\). For each event not involving \(b\) the signed loss is its constant per-word signature times \(L\); for \(x\prec b\) it is \(3L_x-L\) and for \(b\prec x\) it is \(2L-3L_x\). This does not compare two unrelated full posets with the same mask chart.

The two endpoints determine the lost slots but **not their signed score**: on true extension masks \((19,19,37)\) added to the eight-point ideal, consider retained words beginning \(a,v,u,S,R,W,c\) and \(a,u,v,S,R,W,c\) and ending with the three extra labels in order (37, first 19, second 19). In the relaxation with only \(b<S\) removed, both have \((s,T,L)=(4,7,3)\), but \(9\delta(v\prec u)+6\delta(c\prec v)+4\delta(R\prec c)\) loses respectively \(60\) and \(-21\). Keeping the non-b sign data is necessary for an exact signed readout; this obstruction does not preclude a common unsigned upper bound.

Source check: frozen r5 T01235467 (ord340) and r6 T01235476 (ord341), exact independent singleton keys, both already in the live V311 A eight-key/ten-alias receipt. Numerical credit of this alternative is zero.
