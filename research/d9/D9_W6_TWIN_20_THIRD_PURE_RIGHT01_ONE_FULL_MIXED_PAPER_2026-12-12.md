# Width 6: 20,20,Y against the true 01, one full and one shallow mixed

Fix names \(R,X,L,Y,A,B\) with \(R=01,\ X=Y=20,\ L=k0\) for \(k=2,3,4\), true \(A\in(22,31,13)\) full and true \(B\in(11,12,21)\) shallow. The given full D9 capacity removes **none** of the nine pairs: \(n_3+f_4\le1\), \(f_3\le1\); \(n_0=f_0=0\); each internal near-full inequality receives at most one from B and one from A. This proves all permitted actual cuts and each fixed original path,
\[
H\le6.15Z,\qquad 28Z-3H\ge9.55Z>0 .
\]

## Exact 01 entrances and new pricing

True 20 forces \(L_2<U_1\). True \(R=01=[L_4,U_2]\) forces \(L_4<U_2\), so for \(i,j\) counting upper points before \(L_3,L_4\), only charts \((0,0),(0,1),(1,1)\) exist, i.e. \(LLLLUUUU, LLLULUUU, LLULLUUU\). The cut gates are exact: 00 is mandatory; 01 additionally needs \(q_1\le3\); 11 needs \(q_1\le2\); later \(q_\ell\) are unrestricted by these three charts. Both true delayed charts form a prefix of this ordered list. No further mixed-window emptiness happens, since \(L_3<L_4<U_2\). In 11, R's true overlap with A/B starts at \(L_4\); B still reaches \(U_3\) if 12 and full A13 still reaches \(U_4\), not clipped down to \(U_2\). L40 only alone adds \([0,L_1]\); A31 may share the span between the first two L points.

The old right-02/03 guard does not transfer by dropping tails. In true separation-only, \(k=4,\ A13,\ B21\), scaled \(Z=16550,\ M_{RA}=6,\ D_R=2866\), so the actual reversed-end form \(G_{RA}=5M_{RA}-6D_R=-17166\) exceeds the old bound \(-1.33Z=-22011.5\). This changes only a local bound, not the global statement. In the real 11 chart with \(k=4,A22\), true \((Z,M_{AB},M_{BR})\) is \((288,108,96)\) for B11, \((384,184,0)\) for B12, and \((732,-76,540)\) for B21; they cannot be compared at one fictitious clipped right endpoint.

Use the same genuine signed-moment law and potentials as for right 02/03, not their numerical caps:
\[
C=M_{XR},\ J=M_{LX},\ W=(M_{AR}+M_{AX}+M_{BR}+M_{BX})/4,\ K=M_{AB},
\]
\[
D=((Z-C)/2,\ (Z+C)/2,\ (Z+C)/2+J,\ (Z+C)/2,\ Z/2+W+K/2,\ Z/2+W-K/2).
\]
With \(E_{ij}=M_{ij}-D_i+D_j,\ F_{ij}=5M_{ij}+6D_j,\ G_{ij}=5M_{ij}-6D_i\), in original R,X,L,Y,A,B order choose
\[
a=(9,0,0,0,8,5),\ c=(0,0,14,0,0,4),\
P=(140,520,555,520,440,365),\ Q=(-180,-440,-525,-440,-200,-260).
\]
For each distinct named pair, \(100(E,F,G)_{ij}\) is bounded by \(Z\) times respectively
\[
a_i+c_j,\qquad P_i+6(a_i+c_i+c_j),\qquad Q_j+6(a_j+c_j+a_i).
\]
For the actual ends \(s,v,\dots,u,t\), inside charges each real row/column once except \(u,v\), with the missing prices restored once by the end bounds. Middle potentials leave \(6(D_v-D_u)\), making the original true end forms \(F_{sv}+G_{ut}\). Thus \(100H\le(240+555-180)Z\). Seven E lower bounds may be zero: \(X\to R,Y\to R\) are exact anchor identities; \(X\leftrightarrow Y\) is exact equality but both factors remain; \(L\to X,Y\) are exact nesting anchor identities. Finally \(E_{LR}=-\int p x(xr-O^2)|A||B|\le0\), where \(x=|X|,p=|L|-x,r=|R|,O=(U_1-L_4)_+\). Indeed short/long pure intervals share U1 and have these same overlap lengths with R. Equality for k=2 accounts for the seventh zero lower bound.

## Reconstructing exact local arithmetic

At listed chart use the nine true chronological gaps and span \(w(l,r)\), zero for \(r\le l\). Earlier-positive area for i,j is \(w(l_i,r_j)^2-w(l_i,l_j)^2-w(r_i,r_j)^2+w(r_i,l_j)^2-|I_i||I_j|\), then multiply by four other genuine named lengths. For degree-six forms use the exact \(14!\)-scaled Gamma recurrence \(B(S_1,\ldots;e)=\sum_{g\in S_1}(e_g+1)B(S_2,\ldots;e+\mathbf1_g)\), \(B(\varnothing;e)=1\), starting \(e=0\). Endpoints R,X,L,Y are \((L_4,U_2),(L_2,U_1),(L_{4-k},U_1),(L_2,U_1)\); true A/B endpoints are their listed window types.

For each signed slack \(10^4(\mathrm{cap}\, Z-\mathrm{form})\) use the known bilinearity in the two labelled window indicators (bases \((22,31,13),(11,12,21)\)); k stays fixed in each difference. For a coefficient or signed difference \(g\) one valid common prefix lower is \(\Lambda(g)=g_{00}+\min(0,g_{01})+\min(0,g_{11})\). This deliberately enlarges the possible debts by treating both delayed charts as optional, charging each at most once. For coefficient lattice \(s_{\alpha\beta}\), use the greater of
\[
\min_{\alpha}\{\Lambda(s_{\alpha0})+\min(0,\Lambda(s_{\alpha1}-s_{\alpha0}),\Lambda(s_{\alpha2}-s_{\alpha0}))\},\quad
\min_{\beta}\{\Lambda(s_{0\beta})+\min(0,\Lambda(s_{1\beta}-s_{0\beta}),\Lambda(s_{2\beta}-s_{0\beta}))\}.
\]
Both follow by expansion in one affine simplex, with actual outer axis allowed anywhere in its simplex. The computation above may equivalently use the stronger row-prefix bound \(\min(g_{00},g_{00}+g_{01})+\min(0,g_{11})\); in this two-column case it is the displayed \(\Lambda\).

Strict lower slack minima, besides the E identities: \(328000\) for E, \(3360000\) for F, \(268000\) for G. In units \(10^4\cdot14!\), tight outer-axis coefficient triples \((\Lambda(\mathrm{baseline}),\Lambda(\mathrm{change1}),\Lambda(\mathrm{change2}))\):
- E, \(X\to B\) or \(Y\to B,\ k=4\), A-first: \((1402000,7600400,8577600),(1321000,5425600,8880800),(328000,7196000,9002000)\).
- F, \(B\to X\) or \(B\to Y,\ k=2\), B-first: \((130890000,0,-23235200),(206310000,-8499000,-30654200),(3360000,0,7831200)\).
- G, \(R\to A,\ k=4\), A-first: \((211246400,18715200,72520000),(365781200,56892800,117890000),(20536000,-17930000,-20268000)\).

These are fixed local span coefficient inequalities obtained after grouping, not minima of path scores or any scan of full cut configurations. The picture requires a new reversed-end cap for 01 but no new price aggregation principle. No source claim.

## Independent check and source alignment

Independent review reproduced the three actual outer orders, all nine legal mixed pairs, the three strict integer margins, the former-endpoint-price negative control, and the budget 615. No source enumeration is used in the inequality.

The pinned `models_w6.tsv` (SHA-256 `f8b556678f73c9a2cd93c409cf0253f16208f423d4149e369e7772865d92b1ae`) gives 162 net keys, 54 per third left depth, including physical reflections. There is no overlap with the older floor or later credited named keys. The three independently proved cohorts by actual right depth (01 / 02 and 03 / 04) are pairwise disjoint and span 1,578 original keys; their union digest is `ed8ecaee206eb98120294d180067cbd05bb95ed5ae0b9374fb055cfa49bd79e2`. This is a subtotal, not a second increment.

The 162 sorted decimal IDs, LF terminated, hash to `7134dbeec2a1b8dca70f034a93b78fa218947223e83446ebd1dceed05588d566`:

```text
29273
29274
29275
29282
29283
29284
29288
29289
29290
29452
29453
29454
29458
29459
29460
29482
29483
29484
29488
29489
29490
29494
29495
29496
29503
29504
29505
30249
30250
30251
30258
30259
30260
30264
30265
30266
30428
30429
30430
30434
30435
30436
30458
30459
30460
30464
30465
30466
30470
30471
30472
30479
30480
30481
31076
31077
31078
31097
31098
31099
31103
31104
31105
31502
31503
31504
31508
31509
31510
31562
31563
31564
31568
31569
31570
31574
31575
31576
31583
31584
31585
33316
33317
33318
33325
33326
33327
33331
33332
33333
33340
33341
33342
33349
33350
33351
33355
33356
33357
33367
33368
33369
33403
33404
33405
33409
33410
33411
35036
35037
35038
35045
35046
35047
35051
35052
35053
35060
35061
35062
35069
35070
35071
35075
35076
35077
35087
35088
35089
35123
35124
35125
35129
35130
35131
36434
36435
36436
36443
36444
36445
36449
36450
36451
36458
36459
36460
36467
36468
36469
36473
36474
36475
36485
36486
36487
36521
36522
36523
36527
36528
36529
```
