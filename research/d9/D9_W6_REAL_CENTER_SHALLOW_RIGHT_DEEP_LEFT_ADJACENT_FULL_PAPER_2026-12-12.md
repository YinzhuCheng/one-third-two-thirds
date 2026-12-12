# Width six: real center, sole opposite 01, one genuine deep left pure, two adjacent full mixed windows

Consider the genuine multiset \(00,01,X,L,A,B\), \(X\in\{10,20,30\}\), \(L\in\{30,40\}\), \((A,B)\in\{(31,22),(22,13)\}\), excluding \((31,22)\) if X=30. Include reflection with the original true path reversed. The existing split-pure opposite-long papers cover \(31,13\), not these adjacent-full choices; the existing center+31/22 theorem covers a low trio of other windows, excluding true L30/40. The true both-deep-pure shortcut does not apply because the opposite R01 is shallow. Old-floor or other source overlap not otherwise inferred.

Capacity: with \(X=30\), \(n_3+f_4=2\) forces \(f_3=0\); elsewhere \(f_3\le1\) remains admissible. The full window names never repeat. The true 00 forces separation, so the sole supported exterior word is \(LLLLUUUU\), no cut or late chart is invented. The genuine fixed-path bound is
\[
H\le5.68Z,\qquad 28Z-3H\ge10.96Z.
\]

## Anchor and paper computation

Use role order \(R,X,L,C,A,B\) with \(R=01,C=00\), anchored \(D_i=M_{iC}\) including \(D_C=0\) under the same genuine six-window weight. With \(E_{ij}=M_{ij}-D_i+D_j,\ F_{ij}=5M_{ij}+6D_j,\ G_{ij}=5M_{ij}-6D_i\), the common hundredth-unit price vectors are
\[
a=(13,0,0,0,0,3),\ c=(0,13,14,0,0,0),\ P=(-115,170,210,30,165,55),\ Q=(55,-160,-245,5,5,100).
\]
For each distinct named edge, \(100E_{ij},100F_{ij},100G_{ij}\) are bounded respectively by \(Z\) times \(a_i+c_j,\ P_i+6(a_i+c_i+c_j),\ Q_j+6(a_j+c_j+a_i)\). Exact anchor cancellation gives all E slack zero caps that touch C. The other roles' strict inequalities are verified below. On the real path \(s,v,\ldots,u,t\), interior edges consume each real interior row except u and column except v once; the omitted incidences are restored exactly once by the true endpoint forms. Thus \(100H/Z\le6\sum(a+c)+P_s+Q_t\le258+210+100=568\). This holds without rechoosing an endpoint or path.

For every span \(w(l,r)\) use consecutive gaps in \((0,L_1,L_2,L_3,L_4,U_1,U_2,U_3,U_4,1)\), zero when reversed. Exact raw signed earlier-positive area is \(w(l_i,r_j)^2-w(l_i,l_j)^2-w(r_i,r_j)^2+w(r_i,l_j)^2-|I_i||I_j|\), multiplied by the remaining four actual lengths. In \(14!\) scale Gamma recurrence \(B(S_1,\ldots;e)=\sum_{g\in S_1}(e_g+1)B(S_2,\ldots;e+\mathbf1_g)\), \(B(\varnothing;e)=1\), at initial e=0, evaluates the degree-six products. All six true names and their actual same-gap factorials are retained. R ends at U2, C at U1; A/B end at their genuine endpoints. For example true \(L40,X20\) with \((A,B)=(31,22)\) yields \((Z,M_{AB},M_{AC},M_{BC},M_{LX})=(9220,1892,2624,626,2100)\); the adjacent pair \((22,13)\) instead gives \((8714,2002,322,-1874,1934)\). The sign of the real B-to-center moment changes; a single signed full-pair comparison law is used in both.

For each mixed choice, \(X10\to X20\) is an affine axis in the added real shell \([L_2,L_3]\) of its named density, and \(L30\to L40\) a second affine axis in the actual exclusive \([0,L_1]\) for L. They are not independent conditional samples: \(X20\)'s extension may already occur in another true window, and the Gamma factors remain as above. For each fixed local slack \(10^4(\mathrm{cap}\,Z-\mathrm{form})\), take the smaller of the signed baseline-plus-optional-increment lower bounds across the two endpoints of one affine axis; then either ordering is valid and use the greater certified bound. X30 is only relevant for \(A22,B13\); there use its true support and the single L affine axis. This is a compact check of fixed local moment polynomials, not signing complete paths.

Least strict local slacks besides the exact zero E anchor identities are \(421600\) for E (B→X), \(791800\) for F (A→X), \(312400\) for G (B→X), units \(10^4\cdot14!\). Reproducible data for minimal forms, listing their unnormalised slack coefficient values in ordered \((X,L)=(10,30),(10,40),(20,30),(20,40),(30,30),(30,40)\) and columns \((31,22),(22,13)\):
- E B→X: \((3661600,3744800),(4041200,4124400),(4361600,2065200),(4752000,2142400),(-,610400),(-,421600)\).
- F A→X: \((18566800,94695400),(21715100,107743700),(791800,98502100),(1886000,112110200),(-,117049200),(-,133016800)\).
- G B→X: \((15993600,880800),(17405200,312400),(84293600,40749200),(93552000,44690400),(-,76118400),(-,84073600)\).

No source intersections, source coverage gains, or shared edits claimed.

## Independent check and source alignment

Independent review confirmed that the true central interval forces the separated order, the mass retains the real center, and the 30-short-left case is the one excluding true full 31. The exact mixed moments and endpoint budget were rederived without using the model bank.

The pinned source bank `models_w6.tsv` (SHA-256 `f8b556678f73c9a2cd93c409cf0253f16208f423d4149e369e7772865d92b1ae`) gives 20 net keys, including actual reflections. The sole right pure depth is one, unlike the earlier both-deep result, and the full pair is adjacent, unlike the opposite-extremes 31/13 branch. No original pure floor or prior explicit source IDs overlap. Sorted decimal LF digest `d12e7aa9787aed89efb95c35639ed004fd9072aebf85b7073e1165029bce2cfc`:

```text
4250
4267
4536
4553
4881
4883
4931
4934
5271
5273
5299
5301
5356
5359
6070
6087
6356
6373
7452
7738
```
