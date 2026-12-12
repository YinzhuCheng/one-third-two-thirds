# Three different-depth pure windows on one wing and two shallow mixed windows

**Theorem.** Let the six labelled width-six windows be \(10,30,40,0b,A,B\), where \(1\le b\le4\) and \(A,B\) are actual mixed windows of depth at most three. Their names remain distinct even if their intervals coincide. Under every genuine cut, each fixed path with edge weights \(5,6,6,6,5\) satisfies \(H\le9.3208Z\) and \(28Z-3H\ge0.0376Z\). The physical dual is included by reflection and reversal of that same path.

The proof uses a fixed row/column majorant on one signed comparison matrix. Write \(e_{ij}=M_{ij}/Z-d_i+d_j\). For roles C,X,L,Y,A,B and the potential specified below, use \(a=(.0298,.1414,.0324,.1062,.0001,.0001)\) and \(c=(.1960,.0001,.0925,.0819,.1524,.1524)\). For the actual first edge and last edge use \(F_{ij}=5M_{ij}/Z+6d_j-6(a_i+c_i+c_j)\) and \(G_{ij}=5M_{ij}/Z-6d_i-6(a_i+a_j+c_j)\). Removing the first and last edges from the path leaves three inner edges, using the three remaining genuine rows and columns once each. The bounds \(e_{ij}\le a_i+c_j\), \(F\le4.5620\), \(G\le-1.1530\) therefore give \(6\sum(a_i+c_i)+F+G\le5.9118+4.5620-1.1530=9.3208\). The sections below establish these inequalities by interval comparison, exact low-degree Gamma moments and common shell inequalities, without Bernstein sign tests on whole window types. Independent recomputation confirmed the coefficient calculations.


Scope W6 D9 no00, actual X10,L30,Y40 on one wing, C=0b b=1,2,3,4 on the other, and independent two actual mixed names A,B∈{11,12,21}. Fixed original six-name path weights (5,6,6,6,5); all true cuts, physical reflection with simultaneous reversal of that path. Uniform H/Z≤9.3208, strict reserve ≥.0376Z. This covers only remaining three distinct same-wing depths from this request, not 10/20/30,10/20/40,20/30/40 already proven; no source audit or promise for arbitrary repeated pure triple. 

## Exact original weight and true common right shell sign
Actual X10 forces L3<U1; C forces L4<U_(b+1) if b≤3. All actual exterior words are an initial prefix of j=0,…,b, lane L1,L2,L3,U1…U_j,L4,rest U. Separation j=0 mandatory; others optional. If b=4 and earliest q_h=4 absent, j=4 really contributes. Both actual mixed A/B factors kept even if equal or non11. All eight exterior points remain, nor delete common right endpoint U1. For actual pair windows use signed area (r_j−l_i)_+²−(l_j−l_i)_+²−(r_j−r_i)_+²+(l_j−r_i)_+²−ell_i ell_j multiplied by every other actual cofactor; earlier positive. Z product of all six true lengths. Homogeneous degree6 over nine consecutive gaps via independent unit-Gamma factorial moments at actual 14! normalization, hence original same-gap multiplicities retained.

The three left nested intervals share actual U1, with distinct real lengths ell_X<ell_L<ell_Y. At fixed exterior m_LX=1−ell_X/ell_L,m_YL=1−ell_L/ell_Y,m_YX=1−ell_X/ell_Y. Thus actual double-shoulder triangle
Delta=M_YL+M_LX−M_YX=E[ell_X(ell_L−ell_X)(ell_Y−ell_L)ell_C ell_A ell_B]≥0.
The middle 30 and remote 40 are not identified or collapsed. With true full original-law P=M_LC,W=(M_AC+M_AL+M_BC+M_BL)/4 set
D_C=.5Z−P/2, D_L=.5Z+P/2, D_X=D_L−M_LX,D_Y=D_L+M_YL,
D_A=.5Z+W+M_AB/2,D_B=.5Z+W−M_AB/2.
Thus C/L, X/L, L/Y, A/B are exact potential differences under same six factors. Remaining e_YX=−Delta/Z (reverse +Delta/Z). Raw signed edge on actual path, including real termini, never removed. This is the same real signed chord architecture as.

True q3333 (04,10,30,40,12,21) exterior masses j0..4=(22938,4620,2724,1472,736), total Z=32490. M_YL=3936,M_LX=11400,M_YX=13920 gives Delta1416, including actual j4 shell correction 100+306−364=42. Also M_LC=28274,M_AC=19038,M_AL=−18576,M_BC=24390,M_BL=−10430,M_AB=−10134. This makes actual A→C residual 6362.5/32490≈.195829, exceeding previous 10/20 middle guard .156 under the correctly recomputed same moment formula; true price failure, not path inequality failure. Width6 and D9: actual opposite pure C/X compare with respective full exterior chains, six real incomparable window names, each depth≤4 with actual adjacent capacities (n3+f3+f4=2 left). No deleting latest lane to rescue old price.


## The six same-wing pure interior edges

For \(X\leftrightarrow L\) and \(L\leftrightarrow Y\) the residual is zero by the potential. For \(Y\to X\) it is \(-\Delta/Z\le0\). For \(X\to Y\) it is \(\Delta/Z>0\). Put \(D=\ell_L-\ell_X\) and \(S=\ell_Y-\ell_L\). The latter is an independent unit-Gamma gap; the five-factor expression \(\rho=\ell_X D\ell_C\ell_A\ell_B\) does not involve it. Thus lane by lane \(\Delta=\mathbb E\rho\) and \(Z=\mathbb E[\ell_X\ell_L(\ell_L+1)\ell_C\ell_A\ell_B]\ge\mathbb E[(\ell_L+1)\rho]\). The latter is at least \(6\mathbb E\rho\): \(\ell_L\) contains at least three elementary gaps and each monomial of \(\rho\) has degree at least two inside it. The Gamma rising factorial adds these increments. This gives \(\Delta/Z\le 1/6 <.2233=a_X+c_Y\) on each genuine cut.

## A/B→Y40 row only: symbolic shell/slab positivity in C01..04 + 10,30,40

This is an improvement to ONE genuine row inequality of the relevant calculation above No claim of completing other edges/end guards or deleting the 168-key finite core. Use same true labels C0b,X10,L30,Y40,A/B in {11,12,21}, fixed actual six-factor law, signed earlier positive. Work per actual exterior lane j and only after retaining full true cofactor products.

## Signed simplification and Gamma-increment control

At fixed exterior write origin L3, X=[0,t], L=[-h,t], Y=[-h-s,t], with the additional independent unit-Gamma leftmost gap s=L1. A=[-a,r] with 0≤a≤h and r≥t. Then normalized conditional comparisons satisfy
m_AL=−1+(t+a)^2/(ell_A ell_L), and
m_AY+m_YL=(ell_L/ell_Y)m_AL exactly.
The identity extends linearly in the unnormalized pair-atom formula. Let ν=ell_C ell_X ell_L ell_A ell_B (omit only Y length), and ρ=−m_AL ν. Then
(M_AY+M_YL)−M_AL=E[ρ],
−M_AL=E[(ell_L+1)ρ].
All brackets use the same true exterior lane. With H=t+a, Lminus=ell_L−H, Aplus=ell_A−H, the polynomial ρ is [H(Lminus+Aplus)+Lminus Aplus]ell_C ell_X ell_B, with nonnegative actual gap coefficients. The bracket contributes at least one factor from within L, and ell_X supplies a second. Hence Gamma degree add gives E[ell_Lρ]≥(g+2)E[ρ], where g is number of gaps in L (for C01: 4 in separation, 3 in first crossing). Therefore the signed excess of A→Y over A→L price ≤−M_AL/(g+3), i.e. ≤−M_AL/7 or /6 respectively after clearing the same Z. This estimate alone is too coarse on the tight real double12 family; we now combine exact signed A/B shell effects instead.

## True C01 inequality without comparing configured A/B type corners

Use true common core K=[L3,U2], left shell P=[L2,L3], right shell Q=[U2,U3], all actually disjoint (boundary measure zero). Densities are A=1_K+x1_P+y1_Q, B=1_K+u1_P+v1_Q with x,y,u,v≥0 and x+y≤1,u+v≤1. This fits every real type and more. Define P0=M_LC, W=(M_AC+M_AL+M_BC+M_BL)/4. Exact unnormalized price slack for A→Y
S=10000[.082 Z−M_AY−M_YL−P0/2+W+M_AB/2].
This expression is bilinear in A/B densities (for every true lane separately); each coefficient is the actual whole-density substitution of the two disjoint atoms, not a configured window endpoint sign check. In particular constant and linear terms carry actual core/cofactor mass. Do not delete ell_A ell_B when another edge is scored.

Reproduction of atom arithmetic: keep nine real gaps for lane ordering LLL U^j L U^(4−j), and form each actual length as the sum of gaps on its signed endpoints. For two entries of the pair use (r_j−l_i)_+²−(l_j−l_i)_+²−(r_j−r_i)_+²+(l_j−r_i)_+²−ell_i ell_j and other four actual lengths. For S combine these linearly using the coefficients above; expand multiplication with ∏g^n expectation ∏n!. This gives real original 14! units. One computes coefficients of a *single bilinear signed identity*, not evaluating any actual triplet of A/B type choices or taking their individual negative parts.

For C01 separation, the exact bilinear identity is
S=5960880+x(2009580+400240u−836300v)+y(−5511040−166300u−1709040v)−100420u+1288960v.
The x bracket is at least 1173280, so drop that nonnegative part; y bracket is nonpositive, so bound it by y=1. Remains 449840−266720u−420080v ≥29760 because u+v≤1. No sign on a whole A/B corner tested. True first crossing analogously:
S=1526720+x(284820+18720u−101300v)+y(−828560−91300u−280640v)+54820u+231440v.
Drop x, take y=1 for lower bound, and use u+v≤1 to give ≥648960. This locally proves strict .082 price for actual A→Y and B→Y (exchange real names) on either lane independently.

## Extend the same row to C02..04 by true slabs, not A/B corners

For any unchanged lane j, growing right endpoint of C from U_b to U_(b+1) is exactly replacing its physical density by old density plus genuine slab [U_b,U_(b+1)]. S is linear in C density, even with W and pure P0; every named cofactor and M_AB uses the same C slab. For newly legal final lane j=b, C itself is the one slab [L4,U_(b+1)], with L4 after U_b. Past U3 all A/B and L end before the new actual slab, so m_AC=m_BC=m_LC=1 for that component; these terms cancel in the cleared row, and unused intermediate gap sums do not enter this common slab coefficient. In particular j=3/j=4 newest slab coefficient is the same formal contiguous gap law.

For reproducibility let s_{ij} be coefficient of S for A atom i and B atom j, i,j=K,P,Q. The following symbolic bound consumes every true atom once:
S≥s_KK+min(0,s_KP,s_KQ)+min(0, s_PK+min(0,s_PP,s_PQ), s_QK+min(0,s_QP,s_QQ)).
This follows twice from nonnegative shell selectors with sum≤1. For the slab bounds here s_KP,s_KQ≥0 and s_PK+min(0,s_PP,s_PQ)>0, leaving only the single possible A-right debit. Using the true gap factorial formula above in this one uniform bound gives:
- C01→C02 added precise U2–U3 slab on old lanes j=0,1: respectively 4,028,480 and 1,455,440.
- new j=2 layer with C02's real [L4,U3]: 916,560.
- whenever extending beyond U3 on prior lanes j=0,1,2,3: ≥1,260,320; values are 5,446,960, 2,123,840, 1,260,320, 1,260,320 respectively where the lane exists. Proof by same eligible C slab area and independent new gap; for j=2, c_KQ differs from new j=3 due interval order but enters only its nonnegative sign.
- newly reached j=3 and j=4 slab: each 1,260,320, since all other labels end no later than U3 and new gap is the same actual relative C law in the factorial product.

Hence e_AY≤.082 strictly for all b1..4 and every truly admitted original outer prefix, plus reverse naming swap for e_BY. No true A/B type grid rerun; explicitly uses the real two-shell mass constraints and live C slab, not a table of A/B configured signs. Remaining outgoing edge slacks and true F/G caps still require independent analytic replacement; no grade/source progress yet.


---

## Real same-wing pure first/last block with no A/B configured angle scan

Local replacement for the relevant calculation above: the six directed edges among true X10,L30,Y40, whenever one is the real first or last edge. Covers all C01..04 and every real exterior prefix. Both old hats certified on this block, and last hat strictly improved. Does not assert the other edges or end cases analytically closed, and no 168-key credit.

## One signed true three-pure chord, no A/B laws split

Write t=ell_X, H=ell_L−t, S=ell_Y−ell_L, C_len=ell_C, o=(U1−L4)_+ (zero unless actual separation). Let lambda=ell_A ell_B in true full exterior. Then with common true 14! integral E define
Z=E[t ell_L ell_Y C_len lambda],
Pi=Z−M_LC=E[t ell_Y o² lambda],
Q=M_LX=E[H t ell_Y C_len lambda],
R=M_YL=E[S t ell_L C_len lambda],
Delta=M_YL+M_LX−M_YX=E[t H S C_len lambda].
All five actual factors are on the same original exterior and real cut; only the first four pure length factors are rewritten in the numerator products. The overlap deficit Pi is not inferred from a new marginal law. Signed comparison conventions earlier positive. Let p=M_LC/Z, q=Q/Z, r=R/Z, delta=Delta/Z; d_L=.5+p/2,d_X=d_L−q,d_Y=d_L+r under original mixed projections. Because C starts no earlier than real X and ends no earlier than it, m_LC ≥ m_LX at fixed exterior, hence p≥q≥0. Also 0≤delta≤r, by conditional formula (1−ell_X/ell_L)(1−ell_L/ell_Y). These inequalities preserve true weights when averaged.

For each true same-wing first edge i→j, the part 5m_ij+6d_j before subtracting its own end price is 6−3Pi/Z plus the corresponding signed linear form:
XL: −5q; XY: −5q+r+5delta; LX: −q; LY: r; YX: −q+5r−5delta; YL: 5r.
Thus Δ is used only with actual correct sign. In real q3333 fixture (04,10,30,40,12,21), true Y→X has F=4.518445… under actual old row/column prices. Deleting the negative 5delta makes the resulting upper expression 4.736358…, which falsely exceeds first cap4.562. Delta=1416 and final j4 contributes genuine part42 therein. The original full fixed path is not compared to some replacement path in this calculation.

## Actual last edges: analytical with no coefficient signs

For either L→X or Y→X, raw 5m−6d_source≤5q−6d_L≤−1 by p≥q and q≤1. True costs for those edges give G_LX≤−1−6(.0324+.1414+.0001)=−2.0434 and G_YX≤−1−6(.1062+.1414+.0001)=−2.4862. For X→L and X→Y, the raw expression is ≤q−6d_L≤−3 (using delta≤r for X→Y). For L→Y or Y→L, raw ≤−6d_L≤−3. Their nonnegative actual charges only improve. In particular every true same-wing last edge G≤−2.0434 < original −1.1530. This uses one geometric order and Γ-free pure ratio inequalities.

## Actual first edges: shared two-shell bound, no A/B corner score test

Use x,y and u,v as nonnegative real left,right shell selectors for A and B, with x+y≤1,u+v≤1, common core K=[L3,U2], left shell P=[L2,L3], right shell Q=[U2,U3]. Same two physical density atoms (each plus core) as earlier mixed row proof the relevant calculation above A/B appear in the five pure moments only through product lambda. The cleared F slack is 
S_ij=10000[(4.5620−6+6(a_i+c_i+c_j))Z+3Pi−Z B_ij],
where B_ij is the signed linear combination of q,r,delta listed above. For each actual lane and each selector bilinear coefficient, evaluate the indicated five pure gap products directly by E[∏g^n]=∏n!; no mixed signed pair comparisons are needed. For reproducibility: put true gap positions into t,ell_L,ell_Y,C_len,o (only separation contributes overlap), and substitute core/shell length for each of the two factors of lambda. Carry factorial occupancy increment e_g+1 each time choosing gap g. Define s_{ij} to be the separation coefficient plus negative parts of same coefficient in genuine extra lanes, allowing all j≤b. This is valid for every real prefix and each nonnegative monomial in selector parameters. To give one set of constants across the four depths, one can lower each s by its minimum across b; never take separate maxima of the actual path contributions. In particular coefficients from j4 must be included in the C04 envelope.

For any one such lower coefficient map define
b_i=s_(i,K)+min(0,s_(i,P),s_(i,Q)), for i∈{K,P,Q}.
A single two-simplex inequality gives S≥b_K+min(0,b_P,b_Q): use u+v≤1 within each B-row then x+y≤1 across A's two shells. The actual pure moment coefficients are symmetric in swapping A/B, but no mass factor deleted. To reproduce the constants directly, the common lower-packed symmetric coefficient arrays are given by upper triangles (KK,KP,KQ,PP,PQ,QQ), then the one symbolic margin:
XL (229747440,48525540,33068480,23751120,8513100,11294480) ⇒229747440.
XY (198028416,41852256,28143872,20525568,7251840,9462272) ⇒198028416.
LX (14190720,3573120,−1120320,2517760,305280,−1495680) ⇒10454400.
LY (26713968,−362472,−1547208,−2827456,−1754568,−3612192) ⇒20007360.
YX (8964672,6714912,−2761632,4579584,1204128,−2395968) ⇒1045440.
YL (19146336,−1478544,−5484816,−3187712,−2707536,−7113984) ⇒1062720.

Thus 6 true same-wing first edges all have F<4.562 using sign structure of pure chord and one shared Gamma factor, and terminal counterparts have Γ-free sharper G. This is a local substitute for the finite A/B-angle endpoint checks on this complete block, not a claim that every actual endpoint has that form. For example mixed→C or X/L/Y→mixed still require the remaining true gains/competition; no source/coverage claiming.


---

## Symbolic actual C↔mixed end block, 10/30/40 + C01..04

This replaces the actual C↔A/B portion of the original 10/30/40 two-end proof (not all endpoints). Reuse true z,m, d, prices and original path conventions in the relevant calculation above, not other path or weights. A/B are actual shallow mixed names; use whole true shell density
A=1_K+x1_P+y1_Q, B=1_K+u1_P+v1_Q,
K=[L3,U2], P=[L2,L3], Q=[U2,U3], x,y,u,v≥0, x+y≤1,u+v≤1. All relevant forms after clearing Z are bilinear in those densities. True C01..04 lanes j=0,..,b (with C0b) include j=4 for C04; j=0 compulsory, only a genuine initial prefix contributes. All true six lengths and eight exterior points retained. No A/B type-corner sweep, source credit or mixed→Y interior-row repetition.

## Signed cofactor recipe
For actual atom pair, earlier-positive signed rectangle is (r_j−l_i)_+²−(l_j−l_i)_+²−(r_j−r_i)_+²+(l_j−r_i)_+²−ell_i ell_j with remaining four real named factors. E[∏g^n]=∏n! on nine genuine exterior Gamma gaps gives degree6 at original 14! scale. To reproduce a coefficient, insert the actual disjoint atom K,P, or Q into that named density, then assemble the single required signed form using these gap products, incrementing gap exponents with occupancy factor e_g+1. This is a fixed bilinear shell identity, not whole configured A/B sign tests. True potential D_A=.5Z+W+M_AB/2, W=(M_AC+M_AL+M_BC+M_BL)/4, D_C=.5Z−M_LC/2, and D_B with opposite sign of the same M_AB.

F_ij Z=5 M_ij+6D_j−6(a_i+c_i+c_j)Z, and G_ij Z=5M_ij−6D_i−6(a_i+a_j+c_j)Z. Test F≤4.5620, G≤−1.1530 with 10000× unnormalized slack. Raw true C/mixed signs are not replaced by potential-only differences. Because A/B roles share actual domains/charges, exchange actual names to obtain both corresponding B edges, not combining their actual seats. Actual first/last edge uses own weight5, middle remains actual unchanged.

## Tight mixed→C terminal: critical right shell must be assembled per lane
The exact signed terminal slack is
S=10000(−1.1530 Z−G_AC Z)
=32024Z−35000M_AC+15000(M_AL+M_BC+M_BL)+30000M_AB.
This identity includes the *same* signed M_AB and true C cofactors; true G cap is not a separate independent-path comparison.

If taking every optional-negative coefficient before adding true A core/right-shell, on C04 it gives lower bound −3,203,632. That is a real lost-bound countercontrol, not a negative true edge. Instead, by linearity in A's density, write on each lane
S=(1−y) S_K + x S_P + y S_(K+Q).
In each term B remains precisely 1_K+u1_P+v1_Q under original weight. In particular compute S_(K+Q) by combining A core and right shell on the very SAME lane, before negative part. For each of these three terms record the B-coeff triple (b0,bP,bQ), after taking mandatory sep plus negative parts of genuine optional lanes for each coefficient. Then its lower over all B is b0+min(0,bP,bQ). This is one simple true B-shell inequality, not testing configured paired corners.

Exact triples for C-depth b, each row S_K | S_P | S_(K+Q):
- 1: (128076320,7046080,19485280) | (52349256,16361568,846840) | (156048288,20693760,29154144).
- 2: (120130304,−9513416,23357056) | (71308632,21551616,4115448) | (139023200,5137072,33633408).
- 3: (110647712,−29087768,30541648) | (90268008,26741664,7189752) | (98574800,−21319616,38301360).
- 4: (99628544,−51676976,37726240) | (109227384,31931712,10264056) | (52710080,−51840320,42969312).

Each left slab S_P stays nonnegative, and both S_K,S_(K+Q) strictly positive on true B (smallest floor is 869760 in the tight C04 last triple). Thus the exact convex combination and nonnegative x contribution prove G_AC≤−1.1530 for all physical cuts, including j4, and same for G_BC by real label swap. No choosing between two different true B shell mixtures for the A core and A-right contribution. This is why the signed construction replaces the too-crude optional coefficient subtraction before joint core/shell.

## Other three C/mixed true end cases on same law
For F_AC,F_CA,G_CA, use the common bilinear two-shell bound. If s_ij is the coefficient after sep + genuine optional negatives (after assembling the actual slack), define l_i=s_iK+min(0,s_iP,s_iQ). Then S≥l_K+min(0,l_P,l_Q) follows by u+v≤1 then x+y≤1. Coefficient reproduction uses the true rectangle/Gamma e_g+1 rule above, not a normalized endpoint table. The l_K,l_P,l_Q summaries with derived strict floors, respectively:
- F_AC and C-depth 1–4: (402036520,14255070,142031840)⇒402036520; (438865360,22090290,189667320)⇒438865360; (475694200,29925510,195585060)⇒475694200; (512523040,37760730,201502800)⇒512523040.
- F_CA and C-depth 1–4: (551333408,68558328,67158336)⇒551333408; (709932544,82938216,121049728)⇒709932544; (868531680,97318104,160525424)⇒868531680; (1027130816,111697992,200001120)⇒1027130816.
- G_CA and C-depth 1–4: (236507072,99092352,−81892032)⇒154615040; (346588096,122511744,−82789504)⇒263798592; (456669120,145931136,−49982592)⇒406686528; (566750144,169350528,−23741696)⇒543008448.

Thus actual C↔mixed edges, whenever true first or true last, obey both old hats independently, without configured window endpoint scanning. Already proven true pure-within-wing six edges or mixed→Y interior-row bound not redone. Other actual cross pure/mixed edges and C↔pure and mixed↔mixed still need independent symbolic end replacements; no theorem-level source claims.


---

## X10/L30/Y40 ↔ genuine mixed: real rows and both real ends

Local fixed-cofactor symbolic replacement for the 10/30/40, C01..04, A/B actual shallow mixed proof in the relevant calculation above Same original six-name path, true Z,M, true d=D/Z and individual old prices. Covers X/L/Y ↔ A/B row and true first/last hats. The already proven A/B→Y interior row is retained from the relevant calculation above, not redone. No same-wing pure ends or C↔mixed ends redone; no source or configured type/cut score scans.

## True weights and tight L→A algebra

Order C,X,L,Y,A,B. Use Q0=M_LC and W=(M_AC+M_AL+M_BC+M_BL)/4, with D_L=.5Z+Q0/2, D_A=.5Z+W+M_AB/2, D_B with minus sign, and original D_X,D_Y. Original a=(.0298,.1414,.0324,.1062,.0001,.0001), c=(.1960,.0001,.0925,.0819,.1524,.1524). Pair price e_ij≤a_i+c_j, actual first/last hats F≤4.5620,G≤−1.1530. For the requested tight L→A row and real first, the exact 10000×unnormalized slacks are
S_row=1848Z+5000M_LC+7500M_AL−2500(M_AC+M_BC+M_BL)−5000M_AB,
S_F=32258Z+35000M_AL−15000(M_AC+M_BC+M_BL)−30000M_AB.
Thus both are evaluated under precisely one truthful cofactor matrix; no guessed A/B mixing order and no independent original end/middle potential. For any other requested edge the literal coefficient-formulas are
10000[(a_i+c_j)Z+D_i−D_j−M_ij],
10000[(4.5620+6(a_i+c_i+c_j))Z−6D_j−5M_ij],
10000[(−1.1530+6(a_i+a_j+c_j))Z+6D_i−5M_ij].
The last-position bound is included for completeness of this block. Actual ends retain original weight5, neither their raw m nor the remaining real middle erased by potential.

## Universal real shell lower envelope and its three specific refinements

As usual take true disjoint core K=[L3,U2], left shell P=[L2,L3], right shell Q=[U2,U3]; A=1_K+x1_P+y1_Q, B=1_K+u1_P+v1_Q with nonnegative shell selectors and x+y≤1,u+v≤1. Compulsory separation j=0 and optional real lanes j≤b use exactly true original repeated Γ weights and keep j4 for C04. For each *scalar signed slack* above its bilinear coefficient is formed by the actual named atom at the appropriate role, using true six-length Z or real pair area
(r_j−l_i)_+²−(l_j−l_i)_+²−(r_j−r_i)_+²+(l_j−r_i)_+²−ell_i ell_j
times all four real cofactors. Exact Γ expectation of degree6 uses nine real consecutive gaps and factorial product (select a gap of existing multiplicity e with factor e+1), original 14! scaling. No comparison of A/B actual type-corner totals is used.

For each coefficient take mandatory j0 plus negative optional contributions. With remaining coefficients s_ij, i,j=K,P,Q, use
S≥b_K+min(0,b_P,b_Q), b_i=s_iK+min(0,s_iP,s_iQ).
This spends B's two shells once then A's two shells once. It handles every edge/slack in the table except three C04 cases. For those, first write A's actual density identically as the convex combination of true core/both possible one-shell densities:
(1−x−y)1_K+x(1_K+1_P)+y(1_K+1_Q).
Keep B exact, and assemble each of the three A branches on each genuine lane BEFORE optional-negative subtraction. Only after that use B's same u+v≤1 to certify each branch. It applies to these three specific expressions, not configuration sweep:
- X→A row C04: B triples for A K,K+P,K+Q are (12591928,5941920,−8640468),(30362920,14340002,−1332496),(14631460,1969160,−14504900), giving strict common floor126560.
- L→A first C04: triples (56359848,40242378,−55508988),(50245356,52962282,−44032936),(153190860,46222980,−42165900), giving common floor850860. Taking all optional negatives before A-core+its shell loses more than the true available slack (−5263632 artificial lower bound), not a genuine F failure.
- Y→A first C04: K+P, K+Q branches have triples (47861100,52215450,−46646600),(186823500,52870500,−31207500), floors1214500,155616000. On A=K branch, B-left coefficient is nonnegative and B-right coefficient nonpositive on each genuine lane, so on a single lane S(K,B)≥S(K,K+Q). This is a monotone signed reduction (no testing B corners). The true K,K+Q coefficient for lanes j0..4 is (99464400,−30926700,−28289700,−12843000,−6421500), hence common floor20983500, including actual j4. Keep all three A branches in one convex sum, yielding floor≥1214500. Deriving signs from signed local cofactor Γ formula gives B-left/ B-right (44353050,−13242000),(4438950,−12615300),(2797650,−17909100),(1865100,−5922600),(932550,−2961300). This is why separately pessimizing the B core and optional right shell on the tight A-core branch would fail.

## Explicit lower bounds, same order C01–C04

The following are fixed lower floors for the 10000-scaled true scalar slacks, using the generic two-simplex proof or the three explicit refinements above. Coefficients obtained by the single actual signed linear form recurrence above; these are not full configured signs or A/B angle tests. List each as interior row; first F; terminal G.
- X→A: (17947840,15388400,10070100,126560); (255551736,270081648,284611560,299141472); (253409520,320722176,395808240,469341072).
- L→A: (15196032,12196400,6529600,81160); (142555440,112274400,59954100,850860); (275358768,360286368,445194960,530103552).
- Y→A: (27022824,29164432,31306040,31028652); (151228200,120920550,62090150,1214500); (352218528,455392704,558566880,661741056).
- A→X: (4723848,9090580,13574090,17436884); (254255232,276179000,293546920,306358992); (327618744,447258992,566899240,686539488).
- A→L: (5984380,13021324,21667188,29536092); (268978240,298730000,325804400,350201440); (419973480,563794640,707615800,851436960).
- A→Y: interior row previously proven, not redone; (230031488,249993500,267193780,281632328); (486095208,645564944,805034680,964504416).

Exchange actual A/B labels since they have same allowable domains and corresponding prices, not combine physical seats. Thus all genuine X/L/Y ↔ mixed rows and real first/last hats are proved with this true bilinear shell construction. Remaining endpoint types C↔pure, mixed↔mixed and any remaining remaining internal row types require separate argument; this is not whole 168-key pure source credit.


---

## 10/30/40 plus two shallow mixed: all real pure-window/C interior and endpoint prices

Scope: six actual windows (C=0b, X=10, L=30, Y=40, A,B\in\{11,12,21\}). Use the fixed path and earlier-positive moments of the 18:30 note. Keep the 18:30 potentials and row/column prices. All eligible exterior lanes are (LLLU^jLU^{4-j}), with (0\le j\le b); any actual initial prefix is allowed, and the formula below even allows omission of optional lanes. The six true factors are retained.

## Common overlap identity

In a lane write (X,L,Y,C) for the corresponding lengths, (D=L-X), (S=Y-L), (O=(U_1-L_4)_+). Let (\Pi_I=Z-M_{IC}), (I=X,L,Y); then for each (I), (\Pi_I) integrates (O^2) against the same four other windows. Write (q=\Pi_X/Z, p=\Pi_L/Z, r=\Pi_Y/Z, u=M_{LX}/Z, v=M_{YL}/Z). Both endpoints of (I) precede the respective endpoints of (C), so the reverse-area triangle proves this identity even when the overlap vanishes. Exactly
\[
M_{LX}=\int D X C Y A B,\quad M_{YL}=\int S L C X A B,
quad \Pi_X-\Pi_L=\int O^2 D Y A B,\quad
\Pi_L-\Pi_Y=\int O^2 S X A B.
\]
Hence (e_{XC}=\epsilon=u-q+p\ge 0, e_{CY}=\eta=v-p+r\ge 0, e_{LC}=0); use skew symmetry for the reversals. The nonnegative assertions follow respectively from (XC\ge  O^2, Y C\ge  O^2) (and nonnegative other factors). Also (0\le r\le p\le q\le 1).

## Two simultaneous bounds, using the same C lifting rule

The unnormalized slacks are
\[
E_\epsilon=Z-3Z\epsilon=\int ABY(XLC-3DXC+3O^2D),\qquad
E_\eta=1117Z-10000Z\eta=\int ABX(1117YLC-10000SLC+10000O^2S).
\]
Expand the two named mixed densities independently in their exact atoms (K=X+R, P=L_3-L_2, Q=U_3-U_2), where (R=U_2-U_1). For example the density for an actual (12) is (K+Q) not an artificial doubled core. Each vector of actual coefficients has form ((1,x,y)) with (x,y\ge 0, x+y\le 1). Each matrix entry is a Gamma integral of the preceding two explicit polynomials with (AB) replaced by one pair of named atoms.

Here is the all-depth lift for these integrals. The separable lower-bound block is the separated lane with (C=O+R). The other entries here can each appear at most once per listed multiplicity, so add their negative parts to that same block. This gives one uniform arithmetic matrix, not a per-depth test:
- In lane 0, (X=G+O) (two unit gaps); (R,Q) each one. Append C increments (Q,F,F).
- In lane 1, (X=G), (O=0), (R=R_1+R_2) split at (L_4); (Q) single. Base (C=R_2), then append (Q,F,F).
- In lane 2, (X=G), (O=0), (R) single and (Q=Q_1+Q_2) split at (L_4). Base (C=Q_2), then append (F,F).
- Lanes 3 and 4, (X=G, O=0), (R,Q) single; every C gap is fresh. Across these two lanes at most three terms have the same law (C=F).

All displayed elementary gaps are independent unit exponentials, (D=P+P_0), (S) is fresh, (L=X+D, Y=L+S); (F) is independent of the other displayed elementary gaps. Base separated term includes the (O^2) contribution; no added slab does, since it is physically above (U_1). When a lane is present its eligible increments are added by linearity in C, so charging each negative term at most once and dropping its positive part is valid for each actual cut and each named mixed atom pair. No other terms appear. To reproduce entries, expand the six linear factors in each monomial and replace each elementary variable power (g^k) by (k!); this is the same (14!) scale as the earlier note. As a short check the separated KK entries are 5004 and 3617028; the optional `C=R2` KK entries are −228 and −327468. The resulting simultaneous lower matrices (atom order K,P,Q) are:
\[
G_\epsilon=\begin{pmatrix}4080&-864&90\\-864&-1440&-552\\90&-552&-480\end{pmatrix},\qquad
G_\eta=\begin{pmatrix}1691652&247242&-461262\\247242&89964&-146302\\-461262&-146302&-694088\end{pmatrix}.
\]
Given any such matrix (G), put (g_i=G_{iK}+\min(0,G_{iP},G_{iQ})); then the full sum is at least (g_K+\min(0,g_P,g_Q)) on the *same* two named single-shell simplexes. Thus (E_\epsilon\ge 912), (E_\eta\ge 75040). In particular (e_{XC}<1/3<.3374) and (e_{CY}<.1117), two positive incoming/outgoing combinations allowed by the old prices. No actual mixed pair, cut, or path is enumerated in this calculation.

## All actual end inequalities from the same overlap algebra

In the overlap lane, (r\ge 4p/5): remove the independent gap (S) from (Y=L+S) in the expression for (\Pi_L); (L) contains four distinct unit gaps so Gamma integration multiplies by at least 4 against any nonnegative cofactor. Also (q\le9p/4): against (O^2YAB) the increment by (D=P+P_0) costs at most (2+3=5), while increment by (X) costs at least (2+2=4). This follows monomialwise, since (YAB) has degree three and (O^2) is supported in (X) not (D). Outside separation all overlap deficiencies vanish. In every lane (v\le 1/4): the Y-only gap (S) contributes factor 1 against (L C X AB), whereas (L) includes at least three unit gaps and contributes at least 3.

For (i=X,L,Y), put (\delta_i=q,p,r) and (j_i=-u,0,v), respectively. If cost denotes the actual subtracted price term from the original F or G formula for that edge, the four forms are
\[
F_{iC}=5-5\delta_i+3p-\mathrm{cost},\quad 
G_{iC}=-1-5\delta_i+3p-6j_i-\mathrm{cost},
quad F_{Ci}=1+5\delta_i-3p+6j_i-\mathrm{cost},\quad
G_{Ci}=-5+5\delta_i-3p-\mathrm{cost}.
\]
For the potentially costly (G_{XC}), use (6u-5q+3p=6\epsilon+q-3p\le 2); its actual cost is 2.2032, giving (-1.2032). For (F_{CX}), (5q-3p-6u=-q+3p-6\epsilon\le 2p). For (G_{CX}), (5q-3p\le 11/3) via (q\le9p/4, q\le 1). For (F_{YC},G_{YC}) use (3p-5r\le 0); (F_{CY}) uses (v\le 1/4, r\le p, p\le 1). The L cases and (G_{CY}) are immediate from (r\le p, p\le 1). Substituting the existing six real price terms in each end family gives (F\le3.0746, G\le -1.2032), within old (4.562,-1.153). These are comparisons of actual edges; no shifted/clipped true endpoint receives a second budget.

The proof replaces only pure-window/C end and row constraints. No original source-key count is added on this basis alone.

## Extension: the two distinct mixed labels

This optional block also covers the two mixed-label directions. Retain (W=(M_{AC}+M_{AL}+M_{BC}+M_{BL})/4) as an unnormalized moment. The same C lift above applies to the three slacks (Z+4W, Z-4W, 3Z-5M_{AB}), since all are linear in the actual C density and bilinear in the A/B named densities. For (M_{AC}) and (M_{BC}), use each real C slab as an interval, not a disjoint comparison by convention: in lane 0 the C base is ([L_4,U_2]), and its first appended slab is ([U_2,U_3]); in lane 1 the base is ([L_4,U_2]) but the exact left R portion lies before L4; in lane 2 the C base occupies precisely the right part \(Q_2\) after L4. All fresh F terms are above U3, so present disjoint comparisons to every mixed atom. The exact earlier-positive area of two intervals is
\[
(r_j-\ell_i)_+^2-(\ell_j-\ell_i)_+^2-(r_j-r_i)_+^2+(\ell_j-r_i)_+^2-|I_i||I_j|.
\]
With the same optional-negative C lift and elementary exponential moments as above, the three respective ordered atom lower matrices are
\[
\begin{pmatrix}7316&3831&-1676\\3831&2700&113\\-1676&113&-2088\end{pmatrix},\quad
\begin{pmatrix}11104&-2458&4184\\-2458&-3704&330\\4184&330&2140\end{pmatrix},\quad
\begin{pmatrix}29052&13752&-8628\\-9252&2196&-2388\\10624&2280&1284\end{pmatrix}.
\]
The same two simplex formula gives respective floors 1876, 2484 and 8784. Exchange the two named A/B atoms to get the same floor for (3Z+5M_{AB}); this changes no orientation of another edge in the proof. Consequently (|W/Z|<1/4, |M_{AB}/Z|<3/5) under the same whole cut. The old potentials give (e_{AB}=e_{BA}=0) exactly. On an actual (A\to B) first edge
\[
F_{AB}=3+6W/Z+2M_{AB}/Z-1.8294<3.8706.
\]
On an actual (A\to B) last edge
\[
G_{AB}=-3-6W/Z+2M_{AB}/Z-.9156<-1.2156.
\]
The B-to-A versions use (M_{BA}=-M_{AB}). Thus these satisfy the old end caps without charging either orientation twice. These are common local coefficient inequalities; the proof does not rely on a list of actual mixed pairs.


---

## True C↔mixed interior edges: final four prices in 10/30/40 family

Scope and normalization as in d9-1830-three-plus-one-103040-two-shallow-mixed.md; this only proves the four interior edges, not the already completed end caps. Actual labels C=01..04, A/B in {11,12,21}, L=30. Keep old prices a_A=a_B=1/10000, c_C=1960/10000, a_C=298/10000, c_A=c_B=1524/10000 and old potentials. Let \(S_{ij}=10000((a_i+c_j)Z+D_i-D_j-M_{ij})\). Then
\[
 S_{AC}=1961Z-7500M_{AC}+2500(M_{AL}+M_{BC}+M_{BL})+5000(M_{AB}+M_{LC}),
 \qquad S_{CA}=3783Z-S_{AC}.
\]
The corresponding actual B edges follow by named relabeling, including changing M_AB sign. No price update is made.

## True cofactor evaluation

Use the two exact density decompositions \(A=K+xP+yQ,\ B=K+uP+vQ\), where \(K=[L_3,U_2], P=[L_2,L_3], Q=[U_2,U_3]\). The coefficients satisfy \(x+y\le1,\ u+v\le1\) and are nonnegative. Prices are bilinear only after clearing the common Z. For atom positions in the true exterior lane \(LLLU^jLU^{4-j}\), define lengths as genuine consecutive gap sums. For each ordered comparison use its signed rectangle \(F(\ell_i,r_j)-F(\ell_i,\ell_j)-F(r_i,r_j)+F(r_i,\ell_j)-Z\), where \(F(l,r)\) integrates the square of the positive part length from l to r against the other four true factors. For each monomial replace the product of powers of elementary gaps by the product of their factorials. This specifies each coefficient on the actual \(14!\) scale without scanning genuine mixed window combinations. For a given b, lane 0 is mandatory; all contributions from j>0 that can occur are included once, with any positive optional coefficient discarded. This lower bound does not require pretending any non-prefix is a true cut.

Write \(\ell_i=t_{iK}+\min(0,t_{iP},t_{iQ})\) for the coefficientwise lane lower after minimizing over B's one-shell simplex. Then the sum is at least \(\ell_K+\min(0,\ell_P,\ell_Q)\). In AC and CA directions the resulting triples and lower bounds are:

| b | AC triple | AC lower | CA triple | CA lower |
|---|---|---:|---|---:|
| 1 | (16290324,6058479,6624208) | 16290324 | (20344248,−1760,−3793620) | 16550628 |
| 2 | (13114307,9430473,6656286) | 13114307 | (29183664,−2001998,−940428) | 27181666 |
| 3 | (8065341,12569987,2306326) | 8065341 | (38023080,−4308554,3750450) | 33714526 |
| 4 | use the shared right shell below | 87890 | (46862496,−6921428,8038720) | 39941068 |

## C04 A→C: shared right shell

The raw coefficientwise estimate gives −1093544; it is an estimate failure, not a negative true edge. In each genuine lane write \(S_{AC}=(1-y)S_K+xS_P+yS_{K+Q}\), and only then take the optional deficits in the three separate bilinear coefficients of B. The C04 core and P rows give lower bounds \(11270116-9038414=2231702\) and \(15709501\) respectively. For \(S_{K+Q}\) the exact mandatory and optional coefficient triples, keeping B's same named basis \((K,P,Q)\), are:
\[
\begin{array}{c|rrr}
j & K&P&Q\\\hline
0&17460008&-1348590&7914368\\
1&-2759094&-2221086&1113822\\
2&-3974354&-2233882&764874\\
3&-1854460&-1368948&286924\\
4&-927230&-684474&143462
\end{array}
\]
Thus after optional deficits the triple is \((7944870,-7856980,7914368)\). In particular \(S_{K+Q}\ge87890\) on the true B simplex. Since \(S_K\ge2231702,\ S_P\ge0\), combining on A's true simplex gives \(S_{AC}\ge87890\) for every legal cut. In this calculation Q's true signed interaction with C remains in the same lane and under the same cofactor; Q alone cannot be discarded or charged with an unrelated reserve.

All four real interior inequalities are strictly inside the previously claimed six row/column prices. This is a fixed local moment calculation; no path, full window configuration, or source key was enumerated. Source coverage and final proof-grade classification are separate from the edge result.


## Source coverage

The frozen source join selects 168 distinct keys: actual 10,30,40 on one side, one genuine opposite pure of depth 1 to 4, two shallow mixed, and their physical dual. No 00. Counts by opposite pure depth: 24/36/48/60. Sorted decimal LF SHA-256: `d0a97191847907f2137633f9c5ffa270c530490a52746a4673d5e4c787d63ccd`. IDs: 22193, 22194, 22195, 22196, 22201, 22202, 22211, 22212, 22217, 22218, 22253, 22254, 22283, 22284, 22285, 22286, 22287, 22288, 22289, 22290, 22291, 22292, 22293, 22294, 22295, 22296, 22297, 22298, 22299, 22300, 22301, 22302, 22303, 22304, 22305, 22306, 22322, 22323, 22324, 22337, 22338, 22339, 22340, 22341, 22342, 22343, 22344, 22345, 22377, 22378, 22379, 22380, 22381, 22382, 22383, 22384, 22385, 22386, 22387, 22388, 22404, 22405, 22406, 22419, 22420, 22421, 22422, 22423, 22424, 22425, 22426, 22427, 22547, 22548, 22549, 22592, 22593, 22594, 22595, 22596, 22597, 22598, 22599, 22600, 27551, 27552, 27623, 27624, 27751, 27752, 27863, 27864, 27991, 27992, 28341, 28342, 53856, 53857, 53858, 53964, 53965, 53966, 54156, 54157, 54158, 54324, 54325, 54326, 54516, 54517, 54518, 55041, 55042, 55043, 84098, 84099, 84100, 84101, 84242, 84243, 84244, 84245, 84498, 84499, 84500, 84501, 84722, 84723, 84724, 84725, 84978, 84979, 84980, 84981, 85678, 85679, 85680, 85681, 112613, 112614, 112615, 112616, 112617, 112793, 112794, 112795, 112796, 112797, 113113, 113114, 113115, 113116, 113117, 113393, 113394, 113395, 113396, 113397, 113713, 113714, 113715, 113716, 113717, 114588, 114589, 114590, 114591, 114592.
