# W6: two genuine depth-four mixed windows with genuine 10/01 anchors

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
