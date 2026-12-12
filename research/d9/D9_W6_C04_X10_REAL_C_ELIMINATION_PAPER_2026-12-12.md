# W6 C04/10/20 or 30: paper all-cut price for two mixed rooms
Exact scope: six actual labels C04,X10,Y20 or Y30,K11,A11 or A12,B13, all feasible cutoffs, any fixed real path with weights 5,6,6,6,5, physical dual. Term Y-depth parameter u=a_Y−1∈{1,2}; ε=0 for A11, 1 for A12. The result includes the two mixed rooms specified here. A distinct reproduction of every named price coefficient and the source membership passed; other rooms outside this document remain ungraded.

Integrate L4 first, then C. Neither L4 nor C enters any of the other five intervals. True L3<U1 is forced by X. Other fixed cutoff comparisons are automatic after this. Write x_j (j=0,...,4) for consecutive gaps from L3 via U1,U2,U3,U4 to 1, and l for the earlier Y-shell L_(4−aY)→L3. At origin L3, R=sum x_j, T one of x0,x0+x1,...,R (the upper cutoff for L4). The conditional unnormalized C density is min(v,T)dv on 0≤v≤R. Exact C mass C_T=[R²−(R−T)²]/2. The non-C lengths in order X,Y,K,A,B are x0,l+x0,x0+x1,x0+x1+εx2,x0+x1+x2+x3. Their order by both endpoints is Y,X,K,A,B; Y lower endpoint is −l, the others 0; all non-C upper endpoints r_i are the corresponding lengths excluding l.

Use the order simplex/Gamma gap identity: x_j iid unit exponential, l independent Gamma(u,1); preceding unused gaps integrate out. All displayed integrands stay degree 7 after integrating L4,C; Gamma moments agree on common 14! normalization. Z=E[C_T product(non-C lengths)]. For non-C i,j comparison M_ij, let τ_ij be +1 if i before j in endpoint order and −1 otherwise. Then M_ij=τ_ij(Z−Q_ij) with Q_ij=E[C_T min(r_i,r_j)² product(non-C lengths except i,j)]. For comparisons involving C, τ_iC=+1 for all i; M_iC=Z−Q_iC where Q_iC=E[(r_i³−r_{i,post T}³)/3 product(non-C lengths except i)]. This follows from doubling the inverted mass: 2∫_0^r min(v,T)(r−v)dv=(r³−(r−T)_+³)/3. For true ε endpoints, r_{i,post T}=(r_i−T)_+ is exactly the sum of r_i's constituent variables lying after the cutoff. For continuous ε interpolation only use that same constituent restriction, not the numerical positive part (which might otherwise be misleading). In all expressions l appears with degree ≤1, so E l=u.

Write d=(0,72,87,56,56−15ε,30)/100, a=(10,13,19,4,4,9)/100, indexed C,X,Y,K,A,B. Claim e_ij=M_ij/Z−d_i+d_j ≤ a_i+(4/25)[j=C]. Every i,j satisfies the same signed polynomial certificate: let
F_ij=100(a_i+(4/25)[j=C]+d_i−d_j)Z−100τ_ij(Z−Q_ij).
Expand squares in C_T and cubes in Q_iC only, tagging each ordered tuple of x-indices by its smallest index k. A term occurs iff tag k belongs to the actual pre-T prefix. In particular all tag 0 terms always occur. Write F_ij(k) for tagged polynomials. They are affine u and at most quadratic ε. For each ε Bernstein index b=0,1,2, use coefficient β_b of F_ij(k), explicitly β_0=F(0), β_1=2F(1/2)−[F(0)+F(1)]/2, β_2=F(1). On u∈[1,2], sign verification reduces to β_b at u=1,2, since F affine. Put base β_b(F_ij(0)) plus sum over k>0 of min{0,β_b(F_ij(k))}. It bounds every actual prefix, with no cutoff selection nor 0/1 depth test. It is positive at u=1,2 by the scalar comparison certificate below, min over the three Bernstein positions and two u endpoints. Routine multiplication uses E x^r=r! and E l=u; no enumeration of depth tuples, cuts or endpoints.

Rows indexed C X Y K A B; the diagonal is unused:
C: -,186460,12910,189980,189980,218000
X: 405170,-,208660,33880,32821,203460
Y: 669740,94380,-,55500,62000,351360
K: 145720,154160,101810,-,22296,38480
A: 77045,127725,34050,60680,-,39480
B: 199500,113990,16040,99310,99310,-

All bounds are fixed scalar comparison coefficient calculations for named roles. Neither endpoint maxima nor any configured window/cut sign are computed. For example explicit term extraction for K→A is particularly short: Q_KA=E[C_T(x0+x1)^2 x0(l+x0)(x0+x1+x2+x3)], and M_KA=ε E[C_T(x0+x1)x2 x0(l+x0)(x0+x1+x2+x3)] (same-left nested intervals). Tags are min index in the C_T ordered degree-two factor, shared in both terms.

Then use path telescoping, with fixed endpoints s,t, second and penult v,w. Exact potential contribution is 5(d_s−d_t)+d_v−d_w, hence at most 6·.87 if t=C. Otherwise, d_t≥.30 so at most 5(.87−.30)+.87=3.72. Use only valid outgoing rows i≠t, positive caps, and charge column C's 0.16 once if present. If t=C, residual ≤6(.59−.10+.16)=3.90, total H/Z≤9.12. Otherwise residual ≤6(.59+.16)=4.50, total ≤8.22. Thus 28Z−3H≥(16/25)Z. Reflection flips coordinate signs and reverses the path, preserving the weighted score. 

## Room 2 follows from the same theorem
True roles C04,X10,Y20/30,L21/31,A12,B12/13 (and physical dual). Use l1=L3−L2 and l2=L2−L1, both independent unit exponentials; all x_j as above. Let y=[Y30], α=[L31], β=[B13]. Left extents (negatives of left endpoints) of X,Y,L,A,B equal 0, l1+y l2, l1+α l2, 0, 0. Right endpoints r_i are x0,x0,x0+x1,x0+x1+x2,x0+x1+x2+βx3. The true mass and QiC are unchanged. For each non-C pair (i,j), use unnormalized signed area numerator 
A_ij=(r_j−l_i)^2−(l_j−l_i)_+²−(r_j−r_i)_+²−ell_i ell_j,
where now l_i denotes the actual left endpoint (nonpositive). This follows from integrating [u_i<u_j] over its rectangle. Each positive part is either whole difference or zero, on the continuous α,β rectangle for each y separately; printed coefficients need no case of random sign. M_ij=E[C_T A_ij product(ell except i,j)], skew. C, L4 integration is unchanged.

Choose d=(0,70,84,70+8α,42,42−10β)/100, a=(12,15,23,5,5,4)/100, column C bonus 0.16, same F=100(a_i+.16[j=C]+d_i−d_j)Z−100M_ij. Minimal tensor-Bernstein coefficient (degree 2 each α,β) after the exact same signed tagged debt, over each y separately, appears below. This is a single polynomial comparison proof; no endpoint/cut/type table. As before for each moment expand just C_T or QiC and tag by least constituent x_j index.
C: -,313464,127376,57636,284040,284040
X: 481692,-,353292,164340,55776,55776
Y: 815716,92598,-,81658,203280,203280
L: 445986,107388,103446,-,30516,38578
A: 138249,214284,155796,85484,-,43770
B: 113433,177786,83892,32198,73968,-

If t=C, H/Z≤6(.84+.64−.12+.16)=9.12. Else H/Z≤5(.84−.32)+.84+6(.64+.16)=8.24. Both rooms therefore have reserve at least 16Z/25.

## Source-grade replacement

Proof-bearing arithmetic is the displayed set of signed named-coefficient identities on a continuous sector, not configured cut, endpoint, or path sign evaluation. The two tables were independently reproduced from tagged factorial moments. The 80 newly paperized keys are 30 from 04/10/20 and 50 from 04/10/30; already-paper 04/10/20 room-3 keys are excluded. All-shallow room-2 keys are also excluded by the source screen. Pinned source digest f8b556678f73c9a2cd93c409cf0253f16208f423d4149e369e7772865d92b1ae. Sorted decimal LF checksum 1879557acae41d8653f8e298e2f6c1fcadfad914bec721832ae0c6d49e0e2218. Exact source matches (D=physical dual):

- 041020 / D / 12,13,21: 20515 (0444), 20516 (1444), 20517 (2444), 20518 (3444), 20519 (4444).
- 041020 / D / 12,12,31: 20732 (0444), 20733 (1444), 20734 (2444), 20735 (3444), 20736 (4444).
- 041020 / D / 12,13,31: 20758 (0444), 20759 (1444), 20760 (2444), 20761 (3444), 20762 (4444).
- 041020 / W / 12,12,31: 113328 (3333), 113329 (3334), 113330 (3344), 113331 (3444), 113332 (4444).
- 041020 / W / 12,13,21: 113453 (3333), 113454 (3334), 113455 (3344), 113456 (3444), 113457 (4444).
- 041020 / W / 12,13,31: 113468 (3333), 113469 (3334), 113470 (3344), 113471 (3444), 113472 (4444).
- 041030 / D / 11,11,13: 23226 (0444), 23227 (1444), 23228 (2444), 23229 (3444), 23230 (4444).
- 041030 / D / 11,12,13: 23481 (0444), 23482 (1444), 23483 (2444), 23484 (3444), 23485 (4444).
- 041030 / D / 12,13,21: 23806 (0444), 23807 (1444), 23808 (2444), 23809 (3444), 23810 (4444).
- 041030 / D / 12,12,31: 24023 (0444), 24024 (1444), 24025 (2444), 24026 (3444), 24027 (4444).
- 041030 / D / 12,13,31: 24049 (0444), 24050 (1444), 24051 (2444), 24052 (3444), 24053 (4444).
- 041030 / W / 11,11,13: 112513 (3333), 112514 (3334), 112515 (3344), 112516 (3444), 112517 (4444).
- 041030 / W / 11,12,13: 112693 (3333), 112694 (3334), 112695 (3344), 112696 (3444), 112697 (4444).
- 041030 / W / 12,12,31: 113388 (3333), 113389 (3334), 113390 (3344), 113391 (3444), 113392 (4444).
- 041030 / W / 12,13,21: 113488 (3333), 113489 (3334), 113490 (3344), 113491 (3444), 113492 (4444).
- 041030 / W / 12,13,31: 113528 (3333), 113529 (3334), 113530 (3344), 113531 (3444), 113532 (4444).
