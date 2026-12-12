# Width 6: two real 10 windows, true same-wing 10/20/30/40 and opposite 01/02, two different actual full mixed windows

Independently reviewed paper proof; source matching is used only for coverage. Let the six true names be ((R,X,L,Y,A,B)): (X=Y=10, L=k0, 1\le k\le4, R=0b, b=1,2), and (A,B) the two different actual types from `31,22,13`, named in earlier-to-later endpoint order without changing the fixed path. All three pairs satisfy D9: full types are distinct; the only possibly nonzero near-full pure count is (n_3=1) for (k=3), with (f_3\le1,f_4=0) in that case. For (k=4), (n_3=0,f_4=1). Thus (n_3+f_3+f_4\le2) always; other near-full counts vanish. Every original fixed path and every genuine feasible cut has
\[
H\le \frac{83}{10}Z,\qquad 28Z-3H\ge\frac{31}{10}Z>0.
\]
The argument uses a single global row/column price and two endpoint envelopes, not an end-pair/path table.

## True chart, right remainder, and retained names

The actual true 10 forces (L_3<U_1). Thus the complete exterior charts are (LLLU^jLU^{4-j}) with (0\le j\le b): the short right pure imposes (L_4<U_{b+1}), and the mixed endpoints are already supported. For a nondecreasing cut, each chart is genuine precisely when its cut lower bounds fit the (3+[j<\ell]) left labels before (U_\ell); separation (j=0) is mandatory and the other two chart terms can each be charged only for their optional negative part. Chart (j=2) exists for real 02 alone. Chart (j=1) for 01 does not justify carrying that window to (U_3). Independently, actual (B=13) always extends to (U_4), retaining sign and volume from both right strips. With (d=L_4-L_3, q=U_4-U_{b+1}), the actual (B13\to R) signed area at fixed outer positions is (r(d-q)), (r=|R|); (R\subset B13) in these charts. Thus a real overlapping contact can contribute either sign. In (j=2,k=1,A31/B13,R02) the exact (14!)-scaled triple ((Z,M_{BR},M_{AB})=(408,240,228)). In the true (j=1,k=1,A31/B13) chart changing 01 to 02 changes ((Z,M_{BR},M_{AB})) from ((528,192,192)) to ((996,468,408)). Neither fixture replaces the signed foil by a zero comparison.

Real common left span (x=U_1-L_3) appears twice, once for each of (X,Y). If (p=L_3-L_{4-k}), then (M_{LX}) integrates (px^2r|A||B|); (p=0) for genuine third 10, not a divide-by-zero limit. (k=2,3) add real gap pieces that may appear in mixed windows; only the 40 increment ([0,L_1]) is unused by any other label. No common right strip or unused early gap is invented.

## True potentials and one global price

Write (C=M_{XR}, J=M_{LX}, V=(M_{AR}+M_{AX}+M_{BR}+M_{BX})/4, K=M_{AB}). Define in name order (R,X,L,Y,A,B)
\[
D=\big((Z-C)/2,\ (Z+C)/2,\ (Z+C)/2+J,\ (Z+C)/2,\ Z/2+V+K/2,\ Z/2+V-K/2\big).
\]
These are all unnormalised true quantities. Let (E_{ij}=M_{ij}-D_i+D_j, F_{ij}=5M_{ij}+6D_j, G_{ij}=5M_{ij}-6D_i). The identity or true moment capacity is always applied to the actual named comparison. In hundredths, choose
\[
a=(15,5,5,5,10,15),\quad c=(5,10,15,10,0,5),\quad P=(140,400,530,400,470,310),\quad Q=(-300,-540,-570,-540,-400,-350).
\]
For distinct true names the following three local inequalities hold:
\[
100E_{ij}\le(a_i+c_j)Z,\quad
100F_{ij}\le[P_i+6(a_i+c_i+c_j)]Z,\quad
100G_{ij}\le[Q_j+6(a_j+c_j+a_i)]Z. \tag{1}
\]
For original actual path (s,v,\ldots,u,t) three interior edges of weight 6 use each interior outgoing row except (u) and each interior incoming column except (v) once. The three interior potential differences telescope; original end edges of weight 5 give exactly (F_{sv}+G_{ut}), not a shortened endpoint chord. Therefore (1) gives
\[
100H\le[6\sum_i(a_i+c_i)+P_s+Q_t]Z\le(600+530-300)Z.
\]
No case distinction on (k,b), neighbour, or endpoint is needed in this final step. Even the endpoint cap maxima involve distinct real names (L,R).

## Fixed symbolic moment arithmetic for (1)

For each role use the signed slack (10000\left(\mathrm{cap}\,Z-E_{ij}\right)) (or (F,G)), with (mathrm{cap}) its exact right-hand constant in (1) divided by 100. At each chart let (w(l,r)) denote the sum of actual gaps from (l) to (r), zero whenever (r\le l). Thus the earlier-positive area is exactly
\[
w(l_i,r_j)^2-w(l_i,l_j)^2-w(r_i,r_j)^2+w(r_i,l_j)^2 - |I_i||I_j|.
\]
Multiply by the other four actual named interval lengths. The (14!)-scaled integral of each homogeneous degree-six form is its independent rate-one Gamma gap moment. For audit, let (B(S_1,\ldots,S_m;e)) be each product-of-span moment with current gap multiplicities (e). Use (B(\varnothing;e)=1) and
\[
B(S_1,\ldots,S_m;e)=\sum_{g\in S_1}(e_g+1)B(S_2,\ldots,S_m;e+\mathbf1_g)
\]
starting at (e=0). Repeated factors and true repeated labels both stay in the span list.

All full pair slacks use the same two affine directions: (alpha\) goes from named (A=22) to (31), (eta\) from named (B=22) to (13). Each moment is bilinear in the two named indicator densities, so slack has the four endpoint forms (s_{00},s_{10},s_{01},s_{11}); (00) in this index pair is a coefficient baseline, not an extra legal full pair or an actual zero window type. For a coefficient (C) defined in each chart, write (lambda_j(C)=\min C_j) over the allowed left depth geometries and right truncations ((b\ge\max(1,j))); put
\[
\Lambda(C)=\lambda_0(C)+\min(0,\lambda_1(C))+\min(0,\lambda_2(C)).
\]
All differences are taken at the same exact geometry before the min. A true cut sum of that coefficient is at least its (Lambda); this is only signed chart aggregation, not changing the fixed path. As (alpha,eta\in[0,1]), either of these common lower bounds is valid:
\[
\min_{a=0,1}\{\Lambda(s_{a0})+\min(0,\Lambda(s_{a1}-s_{a0}))\},\quad
\min_{b=0,1}\{\Lambda(s_{0b})+\min(0,\Lambda(s_{1b}-s_{0b}))\}.
\]
Take the greater bound on each of the three displayed local inequality forms. For exact reproducibility use chart points ordered ((0,L_1,L_2,L_3,U_1,\ldots,U_j,L_4,U_{j+1},\ldots,U_4,1)), interval endpoints ((L_4,U_{b+1}),(L_3,U_1),(L_{4-k},U_1),(L_3,U_1)) for (R,X,L,Y), and ((L_2,U_3),(L_1,U_2)) on the (A)-axis and ((L_2,U_3),(L_3,U_4)) on the (B)-axis. The minimum strict clearances from the recurrence are
\[
\begin{array}{c|r|c}
\mathrm{form}&10^4\cdot14!\ \mathrm{slack\ lower}&\mathrm{tight\ arithmetic\ role}\\
E&3,222,000&R\to L\\
F&4,620,000&L\to A\\
G&2,100,000&A\to X\text{ or }Y
\end{array}
\]
A check on the bounding arithmetic: rows below give ((\lambda_0,\lambda_1,\lambda_2)) for the selected grouped baseline and signed increment.
- (E_{RL}), A-first: (a=0) baseline ((8568000,-3312000,-1656000)), increment ((-324000,-36000,-18000)). (a=1) baseline ((8260000,-3276000,-1320000)), same increment.
- (F_{LA}), A-first: (a=0) baseline ((103080000,-10160000,-8560000)), increment ((420000,30000,30000)); (a=1) baseline ((36840000,-20010000,-12210000)), increment ((5460000,390000,390000)).
- (G_{AX}), B-first: (b=0) (axis, not true right depth) baseline ((7560000,7740000,11340000)), increment ((10932000,288000,-5478000)); (b=1) baseline ((4878000,7554000,11154000)), increment ((4452000,-1036000,-6194000)).

The recurrence only verifies fixed local role-moment coefficients after true signed chart/affine grouping. It does not scan complete paths, real cut choices, or source-key signs. 

## Independent audit and frozen coverage

Both global endpoint deductions and the signed role coefficient inequalities passed independent review, with minimum coefficient reserves 3222000, 4620000 and 2100000 in the stated units. Exactly 120 distinct new source models (48 with 01; 72 with 02). Model ranges: 12285–12286, 12289–12290, 12319–12320, 12529–12531, 12535–12537, 12620–12622, 13240–13241, 13244–13245, 13274–13275, 13484–13486, 13490–13492, 13575–13577, 14039–14040, 14043–14044, 14073–14074, 14283–14285, 14289–14291, 14374–14376, 14696–14697, 14700–14701, 14730–14731, 14940–14942, 14946–14948, 15031–15033, 27089–27090, 27093–27094, 27123–27124, 27319–27320, 27323–27324, 27339–27340, 27343–27344, 27347–27348, 27353–27354, 27383–27384, 27439–27440, 27445–27446, 53163–53165, 53169–53171, 53214–53216, 53508–53510, 53514–53516, 53538–53540, 53544–53546, 53550–53552, 53559–53561, 53604–53606, 53688–53690, 53697–53699. Sorted decimal LF digest `54fbcf8506dcf988bc6b41a5afdae30f97edc1e4523f52a186b0857d5f4c6434`. Input TSV SHA-256 `f8b556678f73c9a2cd93c409cf0253f16208f423d4149e369e7772865d92b1ae`. Disjoint from the initial paper overlay and all previously booked distinct model shapes. Together with right 03/04 this completes the actual double-10 three-plus-one double-full family of 336 models, subtotal not counted again.
