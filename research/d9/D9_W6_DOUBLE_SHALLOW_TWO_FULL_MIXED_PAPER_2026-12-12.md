# Real shallow anchors and at least one full-depth mixed window in width six

**Theorem.** With actual pure anchors `10` and `01`, one further pure label on each wing, and at least one of the two mixed labels full-depth, every fixed labelled path with weights `(5,6,6,6,5)` satisfies (H/Z\le9.03). The two parts use the same true six-window measure and the same prices; only the interval geometry changes. Unconditional signed lane moments are added before normalizing.

## Statement and exact domain

There are six distinct labels with intervals X=10=[L3,U1], C=01=[L4,U2], Y=a0=[L_(4-a),U1], D=0b=[L4,U_(b+1)], a,b in {1,2,3,4}, and two mixed depth-four intervals. X/Y and C/D are allowed to have equal intervals. D9 full-type uniqueness makes the two genuine mixed types distinct among 31,22,13. Label them A,B in the order 31,22,13 (naming only, not sorting the path). This includes all single- and double-extreme and no-extreme extra pure windows and their physical reflections. In any true cut and for any original fixed six-label path with weights (5,6,6,6,5), the true score satisfies H/Z <= 9.03. Thus 28Z-3H >= .91Z>0. No source keys were examined; credit requires a separate source join. The earlier double-full/double-extreme theorem is subsumed at the level of the positive conclusion (this is also a small improvement on its 9.070 estimate).

## True density and the common truncation

X and C force L3<U1 and L4<U2. The only possible exterior words are the separation LLLLUUUU and the crossing LLLULUUU, all true cuts containing separation and possibly crossing. They are added with raw, unnormalized moments; no denominator is carried over from a non-shortened model. Let h,g,k be the three elementary central gap lengths x3,x4,x5, and c=h+g+k. In separation put x=|X|=h+g,z=|C|=g+k,w=g,r=k,l=h. In crossing use x=h,z=k,w=0,r=g+k,l=h+g. Here w is the actual pure cross overlap length, r is the mixed common core portion to the right of X, l its portion to the left of C. All remaining shell lengths below are sums of actual left gaps x0,x1,x2 or actual right gaps x6,x7,x8.

Let the actual common left shell of A,B be S (elementary count s), their common right shell be U (count u), and their actual exclusive left and right shells be alpha and beta, respectively, each of count t=2-s-u. Precisely A is c+S+U+alpha and B is c+S+U+beta. The corresponding left extensions L_A=S+alpha,L_B=S and right extensions R_A=U,R_B=U+beta are nested. The geometry gives s,u>=0, s+u<=1; use that whole continuous triangle, not just its three actual rank values. All variables from disjoint shells are independent unit-rate Gamma with shape equal to their count. Shape zero is the constant zero.

Write Y=x+Y_L,D=z+D_R. For left shell count a-1 there are three genuinely different overlap regimes:
- 0: Y_L=0; X and Y are separate labels. The omitted mixed left pieces beyond Y are A's whole L_A and B's whole L_B.
- 1: split alpha=alpha_in+alpha_out, independent shapes 1-s and 1-u. Y_L=S+alpha_in is the innermost real left gap. The actual excess left of Y is alpha_out for A, zero for B.
- at least 2: Y_L=S+alpha+P with P of shape u+lambda, where lambda=0 means Y=30, lambda=1 means Y=40. Both excess mixed left pieces are zero. Allow the full continuous 0<=lambda<=1.
Likewise on the right, reversing left/right, A/B and s/u: retain zero, one (split beta with beta_in shape 1-u and beta_out shape 1-s), or at least two with added Q of shape s+mu, 0<=mu<=1. Denote the four actual omitted parts by L_i^out,R_i^out, i=A,B. Put L_i^in=L_i-L_i^out, R_i^in=R_i-R_i^out. These are genuine support portions, not length clipping of independent expectations. Only absent Gamma groups are omitted. By physical reflection and reverse orientation it suffices to use the six unordered overlap-regime pairs, not to restrict the placement of any label on the path.

The signed clipping identity needed here: if j's upper endpoint is at least i's and both overlap, then the signed comparison area for i→j is |i||j|-|i cap j|^2-2|i|·length(j strictly before the left endpoint of i). This follows by a single division of the inverse area into the common square (half weight) and the disjoint inverse rectangle (full weight). The dual formula, when j starts at/after i, subtracts 2|j| times the part of i after j's right endpoint. A shortening can change which correction exists; it is not permissible to assume monotone signed comparisons.

## One compact exact moment recipe

For each given lane let lengths be ell=(z,D,x,Y,A,B) in label order C,D,X,Y,A,B. Use lane expectations with all true factors Z=E product(ell). For every displayed area S_ij let M_ij=E[S_ij product_(k not i,j) ell_k], and extend by skew symmetry. The full area list is:
- Y→X: x Y_L. C→D: z D_R.
- each opposite pure i∈{X,Y},j∈{C,D}: ell_i ell_j - w².
- X→i mixed: x(r+R_i-L_i); i→C: z(l+L_i-R_i).
- Y→i mixed: Y ell_i - (x+L_i^in)² - 2Y L_i^out.
- i mixed→D: ell_i D - (z+R_i^in)² - 2D R_i^out.
- A→B: ell_A ell_B - (c+S+U)².
Checks use the exact Gamma moments E[T^m]=(shape(T))_m. In any term with six linear factors, assign each factor to one selected Gamma component and multiply the corresponding rising factorials. This is equality with 14! times the original normalized exterior-gap integral: degree six exterior homogeneous integrands on the nine-gap simplex satisfy this elementary Dirichlet integral identity. There is no coefficient fitting. For an independent direct true occupancy check, (C,D,X,Y,A,B)=(01,02,10,20,31,13) gives Z_sep=9841, Z_cross=733, M_YA=M_BD=801 and 241 in the respective lanes (all fifteen signed moments agree).

Only one factor can involve P (or Q); specifically when using an area in place of two length factors, that area is still at most linear in P and in Q, since these are outside all true mixed overlaps. Consequently every raw moment and raw signed linear combination is affine in lambda or mu separately. In proofs below compute the coefficient with a lambda or mu by using E[P]=u+lambda or E[Q]=s+mu in that one factor. These coefficients are not sampled at depth endpoints.

## Elementary simultaneous cofactor bounds

Let D_i^*= (M_iX+M_iC)/2 (raw), and E_ij^*=M_ij-D_i^*+D_j^*. Let a_i=(10,14,0,2,1,0)/100 and b_i=(0,5,17,20,8,0)/100. Prove
 e_ij=E_ij^*/Z <= a_i+b_j,
 d_i=D_i^*/Z in [l_i,v_i]/100,
 l=(-30,-60,0,0,-30,-30), v=(0,0,30,60,30,5).
Use the following general floor for the signed cofactor polynomials; it is a continuous elementary inequality, not a sign test at type corners. For P(s,u)=sum p_ij s^i u^j, let
 B(P)=p_00+min(0,p_10+sum_(i>=2)min(0,p_i0),p_01+sum_(j>=2)min(0,p_0j))
 + sum_(i,j>=1) min(0,p_ij) i^i j^j/(i+j)^(i+j).
Indeed s^i<=s, u^j<=u for pure higher powers, with s+u<=1, and each mixed product is at most i^i j^j/(i+j)^(i+j). The constant/single-axis/mixed signs are taken after the whole cofactor is added; the two directed mixed moments still lie in the same density.

For a cofactor write G^lane=G^lane_00+lambda G^lane_10+mu G^lane_01+lambda mu G^lane_11, omitting absent parameters. Set B*(G_ab)=B(G_ab^sep)+min(0,B(G_ab^cross)). Thus for any common lane mixture 0<=chi<=1 the whole cofactor is at least B*(G_00)+sum_(ab≠00)min(0,B*(G_ab)), even jointly for all lambda,mu; use the sum only after the raw cofactor is formed. chi genuinely equals 0 or 1 here. This bound is valid on the entire continuous set of all parameters, not an evaluation at their endpoints.

Here are the floors obtained from the stated moment formulas and this single coefficient inequality. Entries are rounded down to integers; all the potential inequalities are strict even though strictness is not needed. E rows ignore diagonal and X→C, whose cofactor is exactly zero because e_XC=0. Capital H in a regime means a shell of at least two (lambda/mu free), not the path score.
| Left/right geometry | least of the 12 bounds for 100D_i^*−l_i Z and v_i Z−100D_i^* | least row bounds among j≠i for 100(a_i+b_j)Z−100E_ij^*, in C,D,X,Y,A,B order |
|---|---:|---|
| 0/0 | 26220 | 22540,49596,33440,13376,6764,19304 |
| 0/1 | 25880 | 22060,49704,57000,16184,4766,18436 |
| 0/H | 25800 | 21980,62196,69700,18928,6588,16668 |
| 1/1 | 24255 | 20355,52054,72050,69032,11083,15713 |
| 1/H | 21355 | 22035,64516,89900,82880,11716,11346 |
| H/H | 13930 | 24130,38618,109000,99237,15698,3316 |

For hand reproduction of the tightest residue entry, H/H with row B, column A uses 8Z-100E_BA^*. Its four separation polynomials G_00,G_10,G_01,G_11 in that order are
16272+93112(s+u)−22400(s²+u²)−44720su;
1760+12144s+14784u−2800s²−3800u²−6600su;
the preceding polynomial reflected;
160+2040(s+u)−500(s²+u²)−1000su.
Its crossing polynomials in the same order are
−384+10176(s+u)−2400(s²+u²)−4784su;
96+1776s+2304u−400s²−600u²−1000su;
the preceding polynomial reflected;
32+408(s+u)−100(s²+u²)−200su.
The four separated floors are 5092,110,110,−90 and the crossing floors are −1580,−154,−154,−18. Their total bound is (5092−1580)−2·44−108=3316. This illustrates preserving the sign of the genuine A,B moment and combining the raw lane contributions before any normalization.

## Actual endpoint pricing

Use m_ij=M_ij/Z=d_i−d_j+e_ij. For a fixed path (s0,v0,...,u0,t0), internal weight-six edges have row multiset omitting actual s0,u0,t0 and column multiset omitting actual s0,v0,t0. Insert the two real weight-five edges and telescope d; exactly the standard actual-endpoint price lemma yields
 H/Z <= 6 sum_i(a_i+b_i)+F_(s0 v0)+G_(u0 t0),
 F_ij=5m_ij+6d_j−6(a_i+b_i+b_j),
 G_ij=5m_ij−6d_i−6(a_i+a_j+b_j).
No extra internal row, column, shortened-path edge, or mirrored path is charged here. In particular from e_ij≤a_i+b_j,
 F_ij<=5d_i−a_i−6b_i+(d_j−b_j),
 G_ij<=−5d_j−b_j−6a_j+(−d_i−a_i).
For F bound the actual j≠i, for G the actual i≠j. The six row caps for F are (.30,−.04,.88,2.00,1.41,.65); the six column caps for G are (1.36,2.41,.29,.14,1.82,1.96), in the stated label order. Therefore the endpoint lemma gives 4.62+2.00+2.41=9.03. Physical reflection is accompanied by path reversal and preserves the given score weights, so it handles reversed overlap regimes without altering the genuine path in a given model.

## Proof grade and scope boundaries

This is a symbolic inequality on the continuous rank triangle and continuous retained Gamma-count variables, organized by the actual twin/one-shell/full-overlap geometry of clipping. The coefficient floors can be derived directly from the linear-factor Gamma product formula; exact arithmetic verified them, but no configured true model, type box, path or set of true cuts is used as a logical positivity input. We do not claim any source-key credit without the root's exact anti-join. The new hypothesis is two genuine full mixed windows; the one-full and other mixed-depth cases cannot be inferred by shrinking a mixed interval under this same price.


## Source coverage

A literal query of the frozen width-six model list matches 96 retained keys: on each of cuts 3444 and 4444 there are 27 with no additional pure extreme, 18 with one, and 3 with two. The six double-extreme keys are included, not additional. Sorted decimal LF SHA-256: `dc3c63b9b298a40d9026884381f8499203977e26825d5d7433e49bd39ffc9de7`.

Identifiers: 15225, 15226, 15229, 15230, 15259, 15260, 15455, 15456, 15459, 15460, 15475, 15476, 15479, 15480, 15483, 15484, 15489, 15490, 15519, 15520, 15575, 15576, 15581, 15582, 19471, 19472, 19475, 19476, 19505, 19506, 19701, 19702, 19705, 19706, 19721, 19722, 19725, 19726, 19729, 19730, 19735, 19736, 19765, 19766, 19821, 19822, 19827, 19828, 22762, 22763, 22766, 22767, 22796, 22797, 22992, 22993, 22996, 22997, 23012, 23013, 23016, 23017, 23020, 23021, 23026, 23027, 23056, 23057, 23112, 23113, 23118, 23119, 25254, 25255, 25258, 25259, 25288, 25289, 25484, 25485, 25488, 25489, 25504, 25505, 25508, 25509, 25512, 25513, 25518, 25519, 25548, 25549, 25604, 25605, 25610, 25611.


---

## Exactly one full-depth mixed label


## Statement

Take the same genuine six-label width-six D9 two-chain model as in the double-full theorem. The real intervals are X=10, C=01, Y=a0, D=0b with a,b in {1,2,3,4}, one full mixed A among 31,22,13, and one actual shallow mixed B among 11,12,21. Both pure same-interval cases still have distinct labels. Keep all full interval lengths, all legal exterior words of the true cut, and any fixed six-label path scored by (5,6,6,6,5). Then the unchanged double-full endpoint prices prove H/Z <= 9.03 and 28Z-3H >= .91Z>0. Together with the audited double-full case, the same prices now prove this for the entire double-shallow-anchor family with at least one real full mixed window. This note makes no independent source-key claim.

The correction when shortening the second mixed window is signed, not comparison monotonicity. In particular, a contained 11 or 12 carries a right inverse rectangle in the comparison A→B, whereas the staggered 12 does not. Neither case changes the actual endpoint prices.

## The actual windows and three overlap regimes

As previously X and C force L3<U1 and L4<U2. The only legal exterior words are LLLLUUUU and possibly LLLULUUU. Let h,g,k be gaps x3,x4,x5. The common mixed core is c=h+g+k. In separation X=h+g and C=g+k as sets of elementary gaps; in crossing they are h and k. The left shell's three gaps are ordered from inner to outer (x2,x1,x0), and the right shell from inner to outer (x6,x7,x8). The pure windows are Y=X plus the first a-1 left gaps, and D=C plus the first b-1 right gaps. This is an exact partition of the complete true intervals.

A has shell counts p and 2-p on left and right, p=0,1,2 respectively for 13,22,31. For B=11 neither shell is occupied. Reflecting exterior order and reversing the original path (weights symmetric) reduces B=21 to B=12; it also reduces B=11, p>=1 to B=11, p<=1. Proof uses the following three regimes with a continuous parameter xi throughout [0,1]:

(a) B=11, p=xi. Split the innermost left unit gap into independent inner Gamma pieces of shapes xi and 1-xi, in that order. Split the second (from the core) right unit gap into inner 1-xi and outer xi. A occupies the inner piece of the first left, the full first right and inner piece of the second right, as well as all three center gaps. B occupies exactly the center gaps.

(b) B=12, p=xi. Same splits and A as (a); now B also occupies the full first right gap. Thus B⊆A.

(c) B=12, p=1+xi. A occupies the first left gap, inner xi of the second left gap (the outer piece has shape 1-xi), and inner 1-xi of the first right (the outer piece has shape xi). B occupies c and the entire first right. There is no A-right excess in the comparison A→B.

All unspecified gaps have shape 1. When a pure window retains at least the first two exterior gaps on a wing, put shape lambda on the third left gap, and mu on the third right, invoking each parameter only when its window retains that outer gap. The extremes lambda=0 and lambda=1 give Y=30,40, respectively; mu=0,1 gives D=03,04. Use the full [0,1] for both. A pure window retaining zero or one gap keeps exactly that corresponding set of complete gaps, including both pieces of a retained split gap. These shells are on the original interval axis, not separately selected in each M. At true integer p, with omitted shape-zero gaps, the assigned positive Gamma pieces are precisely the real elementary gaps.

## Exact signed area, including the two actual excess pieces

For any two genuine intervals i,j in this common coordinate picture let ell_i,ell_j be their lengths, O the common interval length, P the part of j before the left endpoint of i, and Q the part of i after the right endpoint of j. Then the signed comparison area is
 S_ij=ell_i ell_j-O²-2ell_i P-2ell_j Q+2PQ.
Indeed, inverse ordered pairs comprise the two rectangles of areas ell_i P and ell_j Q with common part PQ counted once, and half of the common square. Under separation or overlap this counting also gives the correct signs for disjoint pairs. This one formula replaces any separate assumption about monotonicity of the short edge or separate left/right payments.

For the particular true mixed pair, let L_A,R_A be its shell lengths and R_1 the first right gap. Then
(a) S_AB=c(L_A-R_A);
(b) S_AB=(c+R_1)(L_A-(R_A-R_1));
(c) S_AB=ell_A ell_B-(c+R_A)^2.
In (a),(b) the negative R_A or R_A-R_1 comes from the genuine inverse rectangle, not the common square. This correction also applies when the shorter pure Y or D is contained on one side of a mixed window. Terms P,Q are true physical lengths: in particular 11 is a real central window, whereas even the one-unit skew of 12 changes which part survives a clipping. Examples with (C,D,X,Y)=(01,02,10,20) in separation give M_AB=-1679 for (13,11), and M_AB=-913,1074,2893 for (A,B)=(13,12),(22,12),(31,12), so no uniform unsigned substitution is justified.

## One symbolic cofactor inequality

For each lane, assign the independent Gamma lengths just given. Compute Z=E product_i ell_i and M_ij=E[S_ij product_(k not i,j) ell_k]. In a product of six linear factors expand by choosing a gap for each factor and replace its mth power by the rising factorial (shape)_m; use the same rule term by term on the bilinear signed area. At the actual integer shapes this is exactly the homogeneous degree-six Dirichlet integral, scaled by 14!, or equivalently the true equality-slot factorial sum. For example, for the pure roles just above, the three mixed pairs (A,B)=(13,11),(13,12),(31,12) give separation/cross masses 7597/553, 8969/669, and 8811/655 and cross M_AB=-131,-69,233. Direct independent true occupancy calculations reproduce all fifteen M in these cases.

Keep the old raw potential D_i^*=(M_iX+M_iC)/2 and its raw residual E_ij^*=M_ij-D_i^*+D_j^*. Do not compare normalization to any longer window distribution. All the following coefficients use the actual shorter B and original X,C,Y,D:
 100D_i^*−l_i Z, v_i Z−100D_i^*, 100(a_i+b_j)Z−100E_ij^*.
Here all vectors are in (C,D,X,Y,A,B) order:
 l=(-30,-60,0,0,-30,-30), v=(0,0,30,60,30,5);
 a=(.10,.14,0,.02,.01,0), b=(0,.05,.17,.20,.08,0).
Every such raw cofactor is affine separately in lambda and mu. The outermost left or right variable appears only in the containing pure window and not in any overlapping part of another window; the moment recipe uses it linearly. The coefficient substitution is simply E[y_outer]=lambda or mu where that single factor occurs, not a separate positivity test at extrema.

For P(xi)=sum c_i xi^i on 0<=xi<=1 put
 b(P)=c_0+min(0,c_1+sum_(i>=2) min(0,c_i)).
This is the one-axis version of the old continuous shape simplex bound: xi^i<=xi for i>=2, so it bounds the entire curve. Take the same raw cofactor's coefficients P_ab^sep,P_ab^cross for lambda^a mu^b; put f_ab=b(P_ab^sep)+min(0,b(P_ab^cross)). Both actual cut possibilities are simultaneously bounded by f_00+sum_(ab≠00) min(0,f_ab). Indeed this bounds the actual cofactor even after multiplying crossing by any common real chi in [0,1] and for any lambda,mu in [0,1]. All raw signed areas have already been added before this inequality, and a common mass Z is the output.

The resulting rigorous polynomial floors are as follows; the last tuple gives the minima of the six residual rows (omit diagonals and X→C, the latter identically zero in the residual).
| Mixed geometry | smallest potential floor | residual floors in C,D,X,Y,A,B order |
|---|---:|---|
| (a), central B | 13100 | 30650,60860,7000,10640,5000,7000 |
| (b), contained B12 | 13960 | 27660,50968,28000,12160,13680,28000 |
| (c), staggered B12 | 13340 | 31610,50734,25900,12008,13604,25900 |

For reproducibility, the following table gives, for each possible pure overlap regime, the smallest of the twelve potential floors and six residual row minima. 0 means no shell, 1 a single complete inner gap, H the continuous regime retaining the first two and a third of Gamma shape lambda or mu. These are geometry classes and the same polynomial inequality is applied on each continuous domain, not evaluations at actual parameter vertices.

| Mixed | Pure overlap regimes (L,R) | least potential floor | least residual row bounds |
|---|---|---:|---|
| a | 00 | 21000 | 44200,65480,7000,10640,5320,7000 |
| a | 01 | 21000 | 53000,76600,8000,12800,5200,8000 |
| a | 0H | 20760 | 31800,86608,8800,14744,5000,8800 |
| a | 10 | 20760 | 52120,77288,7800,24860,7092,7800 |
| a | 11 | 19760 | 62720,91558,8750,28800,7197,8750 |
| a | 1H | 18200 | 33150,105828,9850,32740,7302,9850 |
| a | H0 | 20760 | 60040,89096,8700,30728,8864,8700 |
| a | H1 | 17960 | 72440,106516,9650,35788,9194,9650 |
| a | HH | 13100 | 30650,60860,10800,40480,9524,10800 |
| b | 00 | 24000 | 32800,57120,28000,12160,13680,28000 |
| b | 01 | 24000 | 35200,73280,40000,15040,18320,40000 |
| b | 0H | 23720 | 32100,101756,46300,17308,20854,46300 |
| b | 10 | 23720 | 37840,66696,34300,45928,17014,34300 |
| b | 11 | 22320 | 40240,87266,49450,58888,22969,49450 |
| b | 1H | 20440 | 32190,125576,58250,70048,28299,58250 |
| b | H0 | 23720 | 42880,76272,40600,78480,20348,40600 |
| b | H1 | 19800 | 45280,101252,58900,92024,27618,58900 |
| b | HH | 13960 | 27660,50968,69500,98420,34218,64990 |
| c | 00 | 23620 | 32800,57120,25900,12008,13604,25900 |
| c | 01 | 23220 | 35200,71996,35900,14528,16664,35712 |
| c | 0H | 23140 | 34200,80340,41700,16760,19180,41440 |
| c | 10 | 23580 | 38400,67760,32300,48992,19246,32300 |
| c | 11 | 21780 | 40800,87154,45250,61272,24111,38888 |
| c | 1H | 19540 | 35620,84800,52700,71984,27892,45236 |
| c | H0 | 23660 | 43440,77336,38700,75860,22674,38700 |
| c | H1 | 19460 | 45840,102312,54600,86550,30979,42064 |
| c | HH | 13340 | 31610,50734,63700,92738,35523,49032 |

For a short row check, the smallest residual is A→B in (a), 0H: Z−100E_AB^*. Its separated cofactor is 5080+292xi+172mu, the crossing cofactor is −80+88xi−92mu. Hence the lower bound is exactly the stated 5000 using the floor, with the true shortened mixed signed area and current mass. Feel free to reproduce any coefficient with the preceding six-factor construction; no input model list is needed.

## Same actual-endpoint conclusion, not a rerouted path

The normalized potential bounds and every normalized residual price now coincide with the already proved double-full bounds: d_i=D_i^*/Z∈[l_i,v_i]/100 and e_ij=E_ij^*/Z≤a_i+b_j. Invoke its same width-six actual-endpoint lemma, explained here for completeness. For actual path s→v→…→u→t, the interior edges omit rows s,u,t, columns s,v,t, so telescoping the potential on that true subpath and inserting the two weight-five edges gives
 H/Z≤6 sum_i(a_i+b_i)+F_sv+G_ut,
 F_ij=5m_ij+6d_j−6(a_i+b_i+b_j),
 G_ij=5m_ij−6d_i−6(a_i+a_j+b_j).
With m_ij=d_i−d_j+e_ij, F caps by row are (.30,−.04,.88,2.00,1.41,.65) and G caps by column are (1.36,2.41,.29,.14,1.82,1.96), using only the stated potential intervals and that the actual endpoints of any edge differ. The true first and last edges are not changed, nor independently chosen across lanes. Thus H/Z≤4.62+2.00+2.41=9.03 as claimed.

There is one mathematical statement with the previous work: for two actual mixed windows, at least one full, and actual pure anchors 10/01 plus an extra pure on each side, the single price certificate closes every true cut and fixed path. The analytic proof thus absorbs the earlier corner-based double-anchor theorem for these hypotheses. Source masks and exact original counts remain a separate root audit.


### Source application

288 exact literal retained keys: 144 per true cut, split 81/54/9 by zero/one/two additional pure extremes. Sorted decimal LF SHA-256: `a664b3d3c6b8c5325a2c78a1feb2e43a75037cf0e44b79744041f06900e402ad`. IDs: 15189, 15190, 15195, 15196, 15199, 15200, 15205, 15206, 15211, 15212, 15215, 15216, 15223, 15224, 15247, 15248, 15251, 15252, 15311, 15312, 15317, 15318, 15321, 15322, 15327, 15328, 15331, 15332, 15347, 15348, 15351, 15352, 15355, 15356, 15361, 15362, 15383, 15384, 15389, 15390, 15393, 15394, 15399, 15400, 15403, 15404, 15419, 15420, 15423, 15424, 15427, 15428, 15433, 15434, 15453, 15454, 15467, 15468, 15471, 15472, 15507, 15508, 15511, 15512, 15547, 15548, 15551, 15552, 15555, 15556, 15561, 15562, 19435, 19436, 19441, 19442, 19445, 19446, 19451, 19452, 19457, 19458, 19461, 19462, 19469, 19470, 19493, 19494, 19497, 19498, 19557, 19558, 19563, 19564, 19567, 19568, 19573, 19574, 19577, 19578, 19593, 19594, 19597, 19598, 19601, 19602, 19607, 19608, 19629, 19630, 19635, 19636, 19639, 19640, 19645, 19646, 19649, 19650, 19665, 19666, 19669, 19670, 19673, 19674, 19679, 19680, 19699, 19700, 19713, 19714, 19717, 19718, 19753, 19754, 19757, 19758, 19793, 19794, 19797, 19798, 19801, 19802, 19807, 19808, 22726, 22727, 22732, 22733, 22736, 22737, 22742, 22743, 22748, 22749, 22752, 22753, 22760, 22761, 22784, 22785, 22788, 22789, 22848, 22849, 22854, 22855, 22858, 22859, 22864, 22865, 22868, 22869, 22884, 22885, 22888, 22889, 22892, 22893, 22898, 22899, 22920, 22921, 22926, 22927, 22930, 22931, 22936, 22937, 22940, 22941, 22956, 22957, 22960, 22961, 22964, 22965, 22970, 22971, 22990, 22991, 23004, 23005, 23008, 23009, 23044, 23045, 23048, 23049, 23084, 23085, 23088, 23089, 23092, 23093, 23098, 23099, 25218, 25219, 25224, 25225, 25228, 25229, 25234, 25235, 25240, 25241, 25244, 25245, 25252, 25253, 25276, 25277, 25280, 25281, 25340, 25341, 25346, 25347, 25350, 25351, 25356, 25357, 25360, 25361, 25376, 25377, 25380, 25381, 25384, 25385, 25390, 25391, 25412, 25413, 25418, 25419, 25422, 25423, 25428, 25429, 25432, 25433, 25448, 25449, 25452, 25453, 25456, 25457, 25462, 25463, 25482, 25483, 25496, 25497, 25500, 25501, 25536, 25537, 25540, 25541, 25576, 25577, 25580, 25581, 25584, 25585, 25590, 25591.
