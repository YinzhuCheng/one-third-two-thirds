# Four mixed windows with the left window [L₃,U₁]

Setting: fixed six-name original path of weights (5,6,6,6,5). The windows are C04=[L4,1], X10=[L3,U1], and four actual mixed windows of depths at most 4, including at least one actual full-depth mixed (source gate). Keep every one of the six actual factors, roles, comparisons and their real adjacency. Claim: H/Z≤9.210 for all genuine cuts and the reflected physical dual. A single F/G cap pair independent of the number of true 11 gives H/Z≤9.320. No source-key counts or configured paths/cuts were evaluated.

## True roles and true integration

Let n be number of actual 11. Use the same roles as C04+X20:
- 0: C,X,A∈{13,12}, named actual12, named actual21,D∈{21,31}.
- 1: C,X,named actual11,A∈{13,12},B∈{12,22,21},D∈{21,31}.
- 2: C,X,actual11,actual11,A∈{13,22,31},B∈{13,12,22,21,31}. Choose one actually full-depth A once.
- 3: C,X,actual11,actual11,actual11,A∈{13,22,31}.

For n=0, n1+n2+f1+f2+f3=4 and adding the two relevant adjacent capacity inequalities gives 4+f2≤4, hence f2=0 and each wing capacity exactly two. Full-depth uniqueness forces true 12 and 21. For n=1, three non11 cannot all sit in {22,21,31} by the right capacity, and cannot all sit in {13,12,22} by the other. Order the three actual names by 13<12<22<21<31, breaking exact ties independently of the original path: uniqueness prohibits middle 13/31. These are role assignments only, not a path change. For n=2, n=3 the lists follow the full-depth gate. The auxiliary product may safely include nonadmissible capacity intersections without counting any such source.

X10 forces L3<U1; thus effective q1≥3 and the reduced true outer order after deleting L4 and integrating it is exactly L1,L2,L3,U1,U2,U3,U4. Let x0,...,x4 be consecutive gaps from L3 to U1,U2,U3,U4,1, with left three actual gaps before L3; all eight are treated as independent unit exponentials in 14!-normalized mass computations. If b is the first U index requiring L4 before it (sentinel 5 when none), let R=sum x and T=sum_(k<b)x_k. C on [0,R] with origin L3 has conditional density min(v,T), so F=(R²−(R−T)²)/2. The square and overlap cubics expand in ordered x-tuples and a term appears iff its min constituent tag k<b. In the true cut k=0 is always admitted. For optional tags use their negative part exactly once per scalar coefficient. No cut selection.

For non-C pair atoms [l_i,r_i],[l_j,r_j], the actual signed comparison area is
(r_j−l_i)_+²−(l_j−l_i)_+²−(r_j−r_i)_+²+(l_j−r_i)_+²−ell_i ell_j.
Multiply by C mass F and all remaining window factors. For C versus a non-C atom [l,r], twice its C-before mass is G(r)−G(l), G(u)=(u_+³−(u−T)_+³)/3; hence M_Ci=Q_i−Z with the true cofactor product and no separate factorial for equal-width names. Z=E[F×the five other lengths]. Area depends on actual named windows and their cofactor lengths. Unit-exponential moments follow from homogeneity degree 7 under the eight-gap simplex; every named label retains original factor and signed comparison.

## Actual mixtures and one common price theorem

A chain of types in a role list indicates a sequence of adjacent local segments. For each segment use actual density (1−p)1_old+p1_new, not moving endpoints. In particular 13→22→31 blows no artificial swept interval into the true mass. Use linear interpolation of endpoint type potentials. Across all n keep d=(0,.80,.60,.34,.45,.58,.74,.86) in type order (C04,X10,11,13,12,22,21,31), a=(.220,.370,.105,.115,.125,.125) in named-role order, incoming only c_C=.100. The actual path has one genuine C incoming edge, not one per competing predecessor. Another repeated type remains its own named row regardless of whether its cap equals a sibling's.

For local signed coefficients expand exact Gamma factors by multiplying linear forms: update n_(e+unit_i) += (coefficient_i)n_e, then factorial dot Σ n_e prod e_i!. On each physical segment, every comparison/cap slack has degree at most 2 per local variable (each name density is affine once, and potential affine); tensor Bernstein from (0,1/2,1) uses transform rows (1,0,0), (−1/2,2,−1/2), (0,0,1). For each Bernstein coefficient of slack sum the mandatory tag coefficient plus the negatives of optional tag coefficient sums; table records scalar lower floors this yields for 1000[(a_i+c_j+d_i−d_j)Z−M_ij]. Then compute two original edge forms by same recurrence, F_ij=5m_ij+6d_j−6(a_i+c_i+c_j), G_ij=5m_ij−6d_i−6(a_i+a_j+c_j), m=M/Z. All six actual seats are used instead of charging shared cap to each tentative endpoint. Internal path rows exclude actual {s,w,t}, cols {s,v,t}; reconnect actual end edges at weight5, hence H/Z≤6Σ(a+c)+F_sv+G_wt. Here 6Σ(a+c)=6.960.

The table records n, six row floors, F/G caps in thousandths, two end-coefficient floors, and H/Z bound:
0: (922320,8104160,407855,1478210,3003500,3003500); (4400,−2150); (4473020,6363520); 9210.
1: (493560,6118480,1444000,130290,1138000,2533000); (4440,−2280); (4968250,2796720); 9120.
2: (237600,5899200,1120450,1316550,15200,15200); (4510,−2350); (2214000,2404800); 9120.
3: (64800,5118600,908100,1077900,1247700,1662900); (4080,−2420); (869400,456000); 8620.

These are fixed inequalities on a cofactor basis, not per-window-tuple, per-cut or per-path certificates. With original X20 row allowances, the X10 coefficient test fails n=0 A→D (−681450), n=1 A→D (−527040), n=2 A→B/B→A (−318400 each), n=3 C→A (−105000). These are coefficient-envelope failures, not original path or necessarily original price counterexamples; that distinction is why one common cap was proven from the true X10 law. Physical reflection reverses the path and preserves weights and signed score, so the bound transports. Δ≥0.370Z after keeping same-n end caps, or Δ≥0.040Z under the common cap F≤4.510/G≤−2.150. An independent reconstruction verified all 24 comparison coefficients and the eight endpoint coefficients, as well as the signs of the old comparison-price tests. The latter tests are countercontrols for reusing old prices; they do not refute the path bound.


## Source coverage

The fixed source join adds 250 new keys, with 30, 100, 90 and 30 keys for zero, one, two and three actual 11 windows. Each count splits equally between the two physical orientations. All matched rows have true 04 and 10, four actually mixed windows, and at least one full-depth mixed window. The sorted decimal LF union has SHA-256 `585d3021c33ecdff3d47fe6bf546c370c0434c98af79a92f02018d75a8371b75`, and is disjoint from the other three pure-window banks.
