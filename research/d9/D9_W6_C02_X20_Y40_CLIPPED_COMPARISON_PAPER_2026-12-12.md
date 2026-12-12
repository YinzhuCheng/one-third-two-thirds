# A comparison bound for the windows [L₄,U₃], [L₂,U₁], and [0,U₁]

**Proposition.** Under the uniform law of linear extensions, let H be the weighted sum of signed comparisons along any fixed path on the six named windows, with weights (5,6,6,6,5), and let Z be the common unnormalized mass. For the windows below, all compatible exterior orders together satisfy H ≤ 8.91 Z; equivalently, 28Z−3H ≥ 1.27Z.

Scope: actual C02=[L4,U3], X20=[L2,U1], Y40=[0,U1] and three mixed named windows in any of four canonical support rooms:
0 K22, L11/21/31, R11/12/13;
1 K11/21, L21/31, R11/12/13;
2 L21/31, A12, B12/13;
3 K11, A11/12, B13.
Physical dual, any fixed actual path with weights 5/6/6/6/5, all true cutoffs, including q1=2. Full-depth gate used only to delimit original tracked source, not in positivity for the displayed labeled rooms. Cover original scope with proof-key anti-join separately.

## True clipped C area
Nonempty source forces L2<U1 from X and L4<U3 from C. Thus q1≥2, q3=4, and only six possible true cutoff downsets (the proof will not generate them). Every non-C window's left endpoint is at most L3, so L4 enters no non-C endpoint. Condition on reduced outer order and integrate L4,C exactly. Origin L3; R=U3−L3. If b is first U index requiring L4 before it then T=U_b−L3, 0<T≤R. Allowed C coordinate 0≤v≤R, C density min(v,T), total C mass C_T=(R²−(R−T)²)/2. If segment endpoints l,r relative to L3, doubled unnormalized C-before-segment defect is G(r;T,R)−G(l;T,R), with
G(u;T,R)=[u_+³−(u−T)_+³]/3−T(u−R)_+².
Indeed without upper clip the doubled-integral primitive is that cubic difference; for v≥R, min(v,T)=T, so subtraction is T(u−R)_+². Works if a real segment crosses either bound or is wholly beyond R; do not omit lower endpoint or squared tail. Then M_iC=Z−Q_iC, all other windows intact. For non-C pair use exact signed area as in C04 proof: (r_j−l_i)_+²−(l_j−l_i)_+²−(r_j−r_i)_+²+(l_j−r_i)_+²−ell_i ell_j. Multiply by all real cofactor lengths in same true mass.

## Cohort geometry and optional signed coefficients
Reduced chart J is #U before L3, J=0,1,2 and actual reduced order L1,L2,U1…U_J,L3,U_(J+1)…U4. Gate J<a, a=first U index requiring L3, and b≥a. Only gaps after L3 up to U3 enter C_T. Tag a constituent gap by its following U's original index minus 1, ordered pair/triple min-tag, admitted exactly k<b. Terms beyond R in the cubic can still contribute when their minimum tag is before R; terms with all constituents past R never contribute. The clipping term T(u−R)_+² expands with exactly one T gap and two post-R gaps, and is assigned the true T-gap tag, so the same linear signed bookkeeping is valid. Actual cohorts J≤k≤2. If q1≥3, J=0 only, mandatory tag (0,0), optional (0,1),(0,2). If q1=2, mandatory (0,0),(0,1),(1,1), optional (0,2),(1,2),(2,2); possible extra L3 cut removes one of those, we charge only negatives. This proves all true prefixes without enumerating cuts. 
True 14! scale via eight independent unit-exponential reduced gaps, product coeffs against Gamma factorials. For each actual adjacent shell interpolation use auxiliary density 1_base+p 1_added shell (empty base genuinely zero), actual at p=0,1. Compare every scalar price polynomial by tensor degree-2 Bernstein (at 0,1/2,1 transform rows [1,0,0],[-1/2,2,-1/2],[0,0,1]). Products of linear forms evaluated by n_{e+unit_i} += n_e coefficient_i and integral Σn_e prod e_i!. For 100[(a_i+c_j+d_i−d_j)Z−M_ij] evaluate each coefficient's mandatory sum + sum of negative optional contributions. This is one local comparison table covering continuous auxiliary shell domains, not configurations, paths or cuts.

## One common column rule
Set c_j=.10 for the sixth actual role (R/B), else 0. All row/potential constants in hundredths, fixed independently of q entrance. A line gives d data (x,y,h,p,k,q,l,s) with d=(0,x,y,h+pα,k+qβ,l+sγ)/100, then outgoing caps a×100; room interpolation parameters as in C04 X20: room0 α=0, β=a_L−1, γ=b_R−1; room1 α=a_K−1, β=a_L−2, γ=b_R−1; room2 α=a_L−2, β=0, γ=b_B−2; room3 α=0, β=b_A−1, γ=0. Domains with length2 are split at the intermediate physical shell as before. The last two arrays are minimum signed coefficient per outgoing row after mandatory/optional envelope, high and low q entrance respectively:
0: (89,89,57,0,51,14,55,-11); (22,12,30,2,11,2); (21590,97500,108000,13220,30550,14000); (161140,32600,41160,120000,21195,40000).
1: (93,98,56,19,71,9,60,-12); (24,12,24,3,8,3); (10040,63576,59193,64432,20145,6760); (139672,4920,32837,9943,12789,145236).
2: (84,87,70,8,36,0,38,-8); (18,14,29,4,3,2); (6720,67264,68256,91240,3696,11202); (211840,14848,13608,14391,82512,106878).
3: (84,85,53,0,53,-14,30,0); (14,16,28,6,1,2); (9300,58140,52200,25600,17864,5472); (157500,13620,18600,14400,22632,55818).

All positive; e_ij=m_ij−d_i+d_j≤a_i+c_j under same law. Thus actual common column contest counts once only. Let B=sum a+sum c, R=max d−min d, R_nonC=range of positive non-C d; dmax fixed envelope, d_C=0. For any actual s,t second/penult v,w, edge potential exactly 5(d_s−d_t)+d_v−d_w. Since two ends have actual weight 5, residual budget ≤6(B−a_t−c_s)−a_s−c_t. Therefore if t=C, 
H/Z≤R_nonC+6(B−a_C)+max_(s≠C)(5d_s−a_s−6c_s),
and t≠C,
H/Z≤R+6B+max_s(5d_s−a_s−6c_s)+max_(t≠C)(−5d_t−6a_t−c_t).
Apply positive/negative extrema of each affine d_i in its actual domain. No pair-endpoint enumeration or reselected path. The two bounds by room are (8.91,8.69),(8.88,8.60),(8.35,8.01),(8.37,7.79). Hence 28Z−3H≥127Z/100. Fixed local coefficient arithmetic disclosed; no full model verifier dependency. The clipped primitive, the 48 outgoing-row bounds, and the endpoint budgets were independently reproduced.


## Appendix: normalized source coverage

The pinned v22 source has 240 previously structured keys in the screened bank, 120 per physical orientation. Cutoff totals after enforcing the real window constraints: 20 at 2244, and 44 each at 2344, 2444, 3344, 3444 and 4444. All 240 contain at least one depth-four mixed window and admit one of the four displayed role assignments. All-shallow keys remain outside this coverage entry. Sorted decimal IDs, one per LF-terminated line, have SHA-256 `49d1f3120e8f1a1c3d6a4cf5b5f54b3d8f4a1d6e74ef5574bab1581467922c96`.
