# 1205ci — independent Neon B2 audit of Q0130 1216 m=1 XWKYZ and WXKYZ

Scope: two specific actual m=1 selected-only physical cap orders, not m=2 nor all1216. Original true B chain x<y<z and isolate w, actual selected zero c cap K, original fixed x→w→c→y→z, score J=2Sax+5Sxw+4Scy+5Swc. Use exact common formula source1437il (original shared formula), m1 H(q)=1, base true g,t independent Gamma1. True post-g caps chain≤6,W≤4,K≤5; first actual cap g at m1. Physical XWKYZ means X=g,W=g+A_gap1,K=g+gap1+gap2,Y=K+gap3,Z=Y+gap4; WXKYZ means W=g,X=g+gap1,K=...,Y=...,Z=.... Write A_i actual ordinary Gamma shapes, not gap values. Thus XWK A1≤4,S=A1+A2≤5,V=A3+A4≤6−S; WXK S≤5,V≤6−S. All nonnegative. Actual source spectator transport not re-proven, and these are two cap words, no whole group count.

## Independent exact reconstruction
From1437il, m1 write L=t+g, F=(K−g)L+tg+g²/2, C=XYZ−XY²/2−ZX²/2+X³/6, C0=YZ−Y²/2. In these two physical orders W≤K, X≤K≤Y, n=min(X,W)=g. Exact primitives:
A=C0(Kg²/2−g³/3)−(Z/2)(Kg³/3−g⁴/4)+(Kg⁴/4−g⁵/5)/6.
P_w=WF−[t W²+W²g−Wg²+g³/3]/2.
M_x=n C−[C0 n²/2−Zn³/6+n⁴/24].
Q_y=L[ZKX²/2−(Z+K)X³/3+X⁴/4 + X(ZK(K−X)−(Z+K)(K²−X²)/2+(K³−X³)/3)]−Zg⁴/24+g⁵/60.
Then J=FCW−6WA+15CP_w−15FM_x−12WQ_y. These are just literal true score1437il primitives specialized to actual order, no changes in score or mass.

I independently expanded this raw expression with exact rational polynomial arithmetic (all six actual gap variables), applied true Γ moment identity E[g^i t^j∏gap_r^e]=i!j!∏(A_r)_e, obtaining42 nonzero terms each order. Substitute A3=r,A4=V−r; exact remainder from following U2 form is identically zero:
EJ=P0(A1,A2)+P1(A1,A2)V+C_U(A1,A2)r(2V−r+1).
XWK C_U=39A1²/4+21A1A2+137A1/4+25A2+12.
WXK C_U=3A1²/2+3A1A2/2+14A1+25A2+12.
Both match B2 report, strictly positive on real guard. XWK P1=3A1³/2+51A1²A2/2−41A1²/2+24A1A2²+113A1A2/2−118A1+2A2²−37A2−96.
WXK P1=−9A1³/2−27A1²A2/2−24A1²−15A1A2²−99A1A2/2−117A1/2+2A2²−37A2−96.
P0 endpoint E1 below. These exact identity replay coefficients are not finite per-geometry signs.

For fixed actual V≥0, r↦r(2V−r+1) increases on [0,V] (derivative≥1), hence EJ bounded above by r=V,A4=0. Then expression P0+P1 V+C_U V(V+1) convex in V, so max on true V∈[0,6−S] attained at V0 or V=6−S. This is exact scalar endpoint proof holding all real allowed shapes, no per-native scan.

## XWKYZ discriminants independently verified
Write S=A1+A2. Endpoint0 exact
E1=(−45S²/4−345S/4−165)A1²+(9S³+185S²/4−127S/4−289)A1−7S³−72S²−245S−310.
Endpoint6−S exact
E2=−2175A1²/2+(6S³−126S²+1126S−773/2)A1+16S³−336S²+523S−382.
Computed directly from independent raw formula and agreed exactly with B2. Both negative leading for S≥0. Discriminant D1 scaled16 coefficients by ascending S powers:
[-1937264,−4004776,−2747511,−777982,−65399,8280,1296].
On 0≤S≤5, positive high terms≤(2025+2587.5)S⁴, combine −65399/16 S⁴ leaves 8401/16 S⁴≤42005/16 S³, dominated by −388991/8 S³. All other terms negative; strict negative constant. 
D2 shift u=S−3/2∈[−3/2,7/2], exact discriminant scaled16 ascending:
[-3564551,−16844,−11719028,−1184832,308208,−19008,576].
For u≥0, 36u⁶−1188u⁵≤0, 19263u⁴−74052u³≤−13263u³/2; remaining negative. For u=−v≤0,v≤3/2, positive powers v³..v⁶ bounded by (317223/2)v², dominated by −2929757/4 v²; positive linear≤12633/8 dominated by −3564551/16 constant. Thus both exact discriminants negative throughout S, so both endpoints strict. No need claimed numeric grid max.

## WXKYZ monomial payments independently verified
E1 raw P0 coefficients all negative, exact
−5A1⁴/2−10A1³A2−157A1³/6−15A1²A2²−157A1²A2/2−112A1²−21A1A2³/2−80A1A2²−225A1A2−805A1/3−7A2³−72A2²−245A2−310.
E2 exact matches B2:
7A1⁴/2+25A1³A2/2+18A1²A2²+6A1A2³−104A1³/3−72A1²A2−78A1A2²+16A2³−609A1²/2−1693A1A2/2−336A2²−274A1/3+523A2−382.
Under A1,A2≥0,S≤5, pay first positive monomial by −104A1³/3 using A1≤5 (35/2<104/3); second by −72A1²A2 (125/2<72); third by −1693A1A2/2 using A1A2≤25/4 (225/2<1693/2); fourth by −78A1A2² (30<78). All payments distinct. 16A2³−336A2²≤−256A2². Remaining negative A1 terms discard, E2≤−256A2²+523A2−382 whose discriminant −117639<0. Thus strict on entire real guard.

## Grade/scope conclusion
Both actual m1 XWKYZ and WXKYZ analytic sign proofs PASS mathematically: original common formula, exact U2 identity, true real cap simplex, convex endpoints, exact discriminants/monomial payment. No Bernstein coefficients, no per-native shape test. B2 claims other orders/m2 require separate proof/audit; these two do not imply full1216. Exact source reconciliation: original b0=one-mark selected-only, b1=spectator. WXKYZ=30412 is the unique literal physical word of b0:32, so exactly one original group is retired. XWKYZ=03412 is in b0:02 alongside 01423=XYKZW and 01432=XYKWZ; that whole group remains. Strict 1216 now 1/18; the complete earlier structured finite proof of all18 remains a backup. No other counts.
