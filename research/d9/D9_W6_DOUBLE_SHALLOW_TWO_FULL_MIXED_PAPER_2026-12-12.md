# Two actual full mixed windows and two pure extremes: continuous-rank proof, all actual paths

Scope width6 D9 with true double shallow anchors X10,C01, true extra pure extremes Y40,D04 and both mixed windows actual full-depth. Their full types are two distinct of 31,22,13 by true D9 f≤1. One original fixed labelled path of weights (5,6,6,6,5), all legal cuts. No type-corner sign verification or path optimization. H/Z≤9.070, strict reserve .790Z. This supersedes the partial actual YX/CD-end result only on this boundary source shape, not the other other double-anchor configurations. An independent derivation checked the continuous Gamma moments, polynomial bounds and endpoint calculation.

## A common continuous rank parameter and exact cofactor polynomials

The actual X10,C01 tighten q1≥3, q2=q3=q4=4. Thus separation always, plus first crossing L1,L2,L3,U1,L4,U2,U3,U4 if q1=3. Physical full mixed window ranks in either genuine word are (i,i+5) for i=1,2,3, in order 31,22,13. Put h=x3,g=x4,k=x5 for three central elementary gaps and c=h+g+k. Left shell three elementary gaps x0,x1,x2, right shell x6,x7,x8. Each full mixed window contains c and two additional elementary shell gaps: rank1 x1,x2; rank2 x2,x6; rank3 x6,x7. Name the geometrically earlier existing full window A, the other B once independently of the actual path and cut. Both factor lengths remain. Write t for their actual rank distance, s for number of shared left shell gaps, u for number of shared right shell gaps. Then t=2−s−u with s,u≥0,s+u≤1, never needing to evaluate the three genuine shape points separately.

Group independent gap variables by actual memberships. On left, common A/B shell size s, left-only A size t, remaining size 1+u. On right, common size u, right-only B size t, remaining size 1+s. These six disjoint sums have independent Gamma shapes (s,t,1+u,u,t,1+s); h,g,k each shape1. A shape0 term means an absent group, its positive moments zero. Denote A's left/right shell sums L_A,R_A, and B's L_B,R_B. Their common interval length v=c+L_B+R_A. Actual small pure lengths x=ell_X and z=ell_C are x=h+g,z=g+k in sep, x=h,z=k in crossing. Y=ell_Y is x+all left shell groups; D=ell_D is z+all right shell groups. Actual comparison pure overlap is w=g in sep, w=0 in crossing. Actual extra right of X inside the true central mixed core is r=k in sep, r=g+k in crossing; extra left of C is l=h or h+g respectively. Each full mixed contains both true X,C. Use all six true window factors; no coefficient from one truth law substituted on the other. Independent Gamma expectations of homogeneous degree6 give the original 14! scaling, same real factorial count.

For reproduction of the formulas below, raw signed pair area (in role order C,D,X,Y,A,B, then multiply other four actual lengths) is:
- Y→X: x(Y−x); C→D: z(D−z).
- L→R with L=X/Y and R=C/D: ell_L ell_R−w², since only the same overlap-square half gives reversed order.
- X→i: x(r+R_i−L_i); i→C: z(l+L_i−R_i), since both X,C are genuine subintervals of each mixed i.
- Y→i: Y ell_i−(x+L_i)²; i→D: ell_i D−(z+R_i)²; A→B: ell_A ell_B−v², from the same ordered endpoint overlap formula.
To integrate each product, substitute independent Gamma moments E[J^n]=(alpha)_n for each grouped shape alpha listed above, i.e. a product of six linear forms is the sum over which true group is chosen by each factor, weighted by product of corresponding rising factorials. Thus all the formulas below follow in continuous variables s,u (not by interpolation from three types). As one example, put four-pure cofactor P=x z Y D, C_LL=E[P x_l x_l'] distinct left shell, C_LR=E[P x_l x_r] opposite elementary shells. Each mixed shell group has total shape2 and actual overlap same-wing shapes s,u. Then Z=P[c²]+4P[c x_l]+4 C_LR+(2(C_LL−C_LR)+C_LL)(s+u)−2(C_LL−C_LR)su. Here P[f]=E[P f], and group products within a side yield the same elementary moments multiplied by their shape products plus intersection shape. This gives the first line of the table, not a three-shape fit.

Only a few moment polynomials are needed; obtain all omitted comparisons by skew symmetry and actual physical reflection C↔X, D↔Y, A↔B with s↔u and reversal of true comparison direction. E.g. M_YC(s,u)=M_XD(u,s), M_AC(s,u)=M_XB(u,s). Table gives separation and crossing respectively, all in original 14! scale, signed earlier positive:
- Z: 17694+285(s+u)+10su; 1830+33(s+u)+2su.
- M_YX: 6938+299s−25u+10su; 1026+39s+3u+2su.
- M_XC: 9586+157(s+u)+6su; 1830+33(s+u)+2su.
- M_YD: 14350+247(s+u)+10su; 1830+33(s+u)+2su.
- M_XD: 12542+143s+287u+10su; 1830+33(s+u)+2su.
- M_XA: −1030−277s+4661u; 296−31s+521u.
- M_XB: 7738−4661s+277u; 1276−521s+31u.
- M_YA: 5016+13s+3884u+15su−259u²+5su²; 950+3s+404u+3su−39u²+su².
- M_YB: 11346−2522s−315s²+201u−31su−5s²u; 1548−202s−47s²+27u−3su−s²u.

## Only a few symmetric elementary inequalities on the same aggregate

From now Z,M refer to the genuine sep total or sep+cross total (the path is unchanged). Use unnormalized potential D_i=(M_iX+M_iC)/2 and d_i=D_i/Z, e_ij=m_ij−d_i+d_j. Then D_X=M_XC/2=−D_C, e_XC=0 and for each i, e_iX+e_iC=0. Reflection switches s,u and reverses signs consistently for the full law.

The following elementary polynomial lower estimate is used, instead of evaluating shape corners or endpoint candidates. For P(s,u)=Σ p_ab s^a u^b of total degree≤3 on s,u≥0,s+u≤1, put L_s=p_10+Σ_{i≥2} min(0,p_i0), L_u=p_01+Σ_{i≥2} min(0,p_0i). Using s^i≤s,u^i≤u,su≤1/4,s²u,su²≤4/27, drop positive pure higher and cross powers to give
P(s,u) ≥ p_00+min(0,L_s,L_u)+min(0,p_11)/4+4[min(0,p_21)+min(0,p_12)]/27.
This is one continuous-domain signed lower bound, not a test of the three genuine mixed types, Bernstein corners, or original full configurations. All comparisons below follow directly from the displayed formulas by this estimate. For clarity, in the following list the displayed two integers are conservative exact lower bounds of the 1000×cleared slack, except D_X≥0 where unscaled. Each pair is sep and sep+cross respectively. Fractions in the lower estimate have been rounded DOWN to the displayed integer:
- D_X≥0: (4793,5708); .30Z−D_X: (515200,149100).
- D_Y−.50Z: (809500,1324000); .590Z−D_Y: (573585,208550).
- D_A+.280Z: (4757120,5247760); .280Z−D_A: (373120,373760); B handled by reflection.
- .150Z−Ze_YX: (620975,367750); .360Z−Ze_DY: (1235840,859200).
- Ze_AX≥0: (1439000,1568000); .155Z−Ze_AX: (1268882,1411975); analogous B by reflection and e_iX=−e_iC.
- Ze_YA+.220Z: (2520380,2768240); .075Z−Ze_YA: (1665246,1790136).
- Ze_YB+.220Z: (1031939,1048511); .075Z−Ze_YB: (2280425,2507150).
For example the sep+cross .590Z−D_Y multiplied by1000 is 351160−141380s+110620u−4920su, whose stated bound is 351160−141380−4920/4=208550. The other lines use exactly the same elementary coefficient grouping inequality. All actual Z positive.

The signs e_YX≥0 and e_DY≥0 follow directly, not by additional polynomial checking. At fixed exterior let a=x/Y, b=z/D, r=w²/(xz) (all in [0,1]); use pure common-end/overlap formulas to get 2e_YX^ext=(1−a)(1−r)≥0, and 2e_DY^ext=2−a−b−r(a+b−2ab)≥2(1−a)(1−b). Average under same true six-weight. Reflection gives e_CD≥0, ≤.150; the associated e_iX versus e_iC opposite signs follow from the common potential identity.

No polynomial bound for e_AB is needed. Let pure cofactor P=xzYD, signed A→B projected residual before weighting equals [-ab+(L_B−R_A+(h−k)/2)(a−b)]/(ell_A ell_B), using exclusive shell lengths a=L_A−L_B,b=R_B−R_A (each sum of t real shell gaps) and the true rank-fixed comparison m_AB=1−v²/(ell_A ell_B). This follows by clearing the two actual lengths; D_i^ext=(L_i−R_i+(h−k)/2)/ell_i. Under the four-pure cofactor the within-wing distinct moment C_LL, opposite C_LR, and P[h x_l]−P[h x_r] are (295,300,−8) in sep and (35,36,−2) in cross. These fixed pure-only moments follow from E[P|h,g,k]=xz(3+x)(3+z), inserting one left shell replaces 3+x by4+x, two distinct by5+x, and similarly for right. Thus the A→B residual numerator is exactly −C_LR t²+(C_LL−C_LR)t(s+u)+t(P[h x_l]−P[h x_r]), i.e. −295t²−18t in sep and −35t²−4t in cross. Therefore |Ze_AB|≤1216+148=1364<.080Z since Z≥17694. This signed two-full comparison works at once for every actual rank pair, preserving full labels and any original path orientation.

## Symmetric actual edge prices and proof for every fixed path

In C,D,X,Y,A,B order take a=(.115,.180,0,.035,.040,.040), c=(0,.035,.115,.180,.040,.040). Then e_ij≤a_i+c_j: within pure group use e_XC=0, e_iC=−e_iX, .150 bound on e_YX and e_CD, .360 bound on e_DY and nonpositivity of reversed counterparts. Between mixed and X/C use nonnegative k_i=e_iX=e_Ci≤.155 and reversed nonpositivity. Between mixed and Y/D use e_Yi∈[−.220,.075] and genuine reflection, so their two actual prices suffice. Within mixed pair use the above |e_AB|≤.080. No directed edge/candidate path coefficient table is checked. The uncharged X row is valid by its true orientation signs for C,D,Y and the mixed group. Both genuine mixed names keep their own factor and actual row/column.

For real endpoint F_ij=5m_ij+6d_j−6(a_i+c_i+c_j), the row bound implies
F_ij≤5d_i−a_i−6c_i+(d_j−c_j).
Now d_Y∈[.50,.59], d_D∈[−.59,−.50], d_X∈[0,.30], d_C=−d_X, |d_A/B|≤.28. The largest d_j−c_j≤.41, and for j≠Y at most .24. For i=Y this gives F≤2.95−.035−1.080+.240=2.075. For i=X at most1.5−.690+.410=1.220; for mixed at most1.4−.04−.24+.41=1.530; C/D have nonpositive d_i, so F≤.410. By genuine physical reflection (s↔u, C/X and D/Y exchanged, A/B exchanged and directions reversed), a,c exchange and d sign flips, so the corresponding G_ij=5m_ij−6d_i−6(a_i+a_j+c_j) satisfies the SAME 2.075 cap. This is one formula, not per-endpoint numerical verification and not selecting a new path by cutoff.

On an arbitrary original fixed path s→v→…→u→t charge only the three actual internal edges at6, rows excluding {s,u,t}, cols excluding {s,v,t}, restore actual first/last at weight5. Same true two-end inequality H/Z≤6Σ(a+c)+F_sv+G_ut now yields 4.920+2.075+2.075=9.070, strict reserve .790Z. This replaces the finite shape guard on the double-full/double-extra-extreme subdomain by one positive continuous-rank inequality mechanism. 

## Source coverage

In the frozen width-six model list, the literal window multiset is \(01,04,10,40\) plus two different members of \(13,22,31\); the only effective cuts are \(3444\) and \(4444\). This matches six retained model identifiers: 25508, 25509, 25518, 25519, 25610, 25611. SHA-256 of the sorted newline-delimited identifiers: `b6f8bd29de6729f06028e7fb6e45db5540c94679ec6e192514fdff318ff20220`. This lookup verifies coverage, not the signs used in the proof.
