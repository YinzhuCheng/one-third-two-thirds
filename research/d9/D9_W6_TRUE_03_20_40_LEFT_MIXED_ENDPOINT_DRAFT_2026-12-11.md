# Structured finite guard: true 03/20/40, mixed labels with a left bearing

**Independent scope and arithmetic review passed; paper grade withheld.** The two actual endpoint cases are symbolic, but all 300 grouped tape coefficients are still finite minima over complete legal mixed-window types. True path/cut coverage remains valid as a structured finite guard; source-key grade is corrected in the crosswalk. This complements [the audited right-only theorem](./D9_W6_TRUE_03_20_40_RIGHT_ONLY_ENDPOINT_PAPER_2026-12-11.md) on the same actual C03/20/40 source gates, six named windows, fixed actual path, true factorial mass and ten genuine cut downsets. Physical dual reverses the path and all actual windows and exterior orders.

The ordered tapes used below are `LLLLUUUU`, `LLLULUUU`, `LLLUULUU`, `LLLUUULU`, `LLULLUUU`, `LLULULUU`, `LLULUULU`, `LLUULLUU`, `LLUULULU`, `LLUUULLU`. Empty terms are included as zero only if a genuine window is empty. Every window \(I_{ab}\) uses the actual interval between \(L_{4-a}\) and one slot before \(U_{b+1}\); \(Y40\) has its genuine outer slot 0 and can share slot 1 with actual \(31\). The complete right \(13\) interval is used before pricing. In particular no negative extra-shell block is charged against a separately chosen central path.

## Common two-regime price, valid on the *same* path on every tape

Use \(C=03,X=20,Y=40\), true signed matrix \(M\), \(d_3(i)=M_{iC}+M_{iX}+M_{iY}\), \(E_3(i,j)=3M_{ij}-d_3(i)+d_3(j)\). Compute all moments with the [same short factorial cofactor](./D9_W6_TRUE_03_20_40_RIGHT_ONLY_ENDPOINT_PAPER_2026-12-11.md): freeze actual focal slots and use a rising factorial for the equal remaining supports. Inserting a different focal slot before that factor uses the actual extra \(n_g+1\), not an assumed constant; ties in sign retain their original multiplicity.

Let \(r_i=\max(0,\max_{j\ne C}E_3(i,j))\), \(c_C=\max(0,\max_i E_3(i,C))\); the total feasible price is \(R_3=\sum_i r_i+c_C\). Let \(P_3\) be five times the largest-to-smallest range of \(d_3\) plus the second-extrema range. Set \(S_0=28Z-P_3-6R_3\). \(Y\) and \(C\) are actual extrema: at fixed outer coordinates both endpoints of \(Y\)'s uniform interval are weakly earlier than each corresponding endpoint of every other window, and \(C\)'s are weakly later. Using independent draws for a self-comparison (mean zero) gives the conditional order for each anchor comparator; the common product of all six true lengths preserves it.

* At non-extreme actual endpoints \((s,t)\ne(Y,C)\), the potential drops by at least four times \(\delta=\min(d_3(Y)-\max_{i\ne Y}d_3(i), \min_{i\ne C}d_3(i)-d_3(C))\). The first reserve is \(S_0+4\delta\).
* At the actual extreme endpoints \((Y,C)\), there is no outgoing C, and the one actual edge into C has weight five. The actual edge from Y has weight five and cannot go directly to C: a six-vertex path has inner vertices. Hence the second reserve is \(S_0+6r_C+c_C+r_Y\). The true incoming C coupon is not deleted.

Both regimes refer to the same originally given path, so one may add separation reserve and all crossed debts in the *same column*. Never take a different regime on a different tape. All displayed intervals are complete by their actual option (base 21 or its one F1 extension, complete 12 or 13 right interval); take the bound only after the option's true moments are merged. At most one F extension appears, since 31 is unique.

## Families and explicit coefficient envelopes

Each pair in a row is (non-extreme actual endpoints, extreme actual endpoints). The first pair is the full-cut reserve after charging every negative crossed tape in that column to its separated reserve. The remaining ten pairs are separated and nine crossed lower coefficients respectively. An unavailable tape is harmless; discarding a potentially negative tape can only make the corresponding prefix estimate better.

Label the left role \(L\) if it is a complete 21 or 31. The distinction between absent left shell (actual \(11\)) and \(L\) is genuine. With one 22, its complete interval stays one factor, and at most one other mixed name lies on either side. Use the grouped register: `one11_ab` uses actual \(11,a1,1b\); `two_b` uses actual \(21,(21\text{ or }31),1b\); `hybRight11` uses actual \(22,11,(11\text{ or }21\text{ or }31)\); `hyb_left11_b` uses actual \(22,11,1b\); `hyb_b` uses actual \(22,L,1b\); `one_no11` uses actual \(L,12,(12\text{ or }13)\). In a grouped flag row each coefficient is a safe lower envelope on its two named endpoint regimes, after **adding** the legal slot into the actual focal interval, not separate negative charges for a fictitious extra label. The finite arithmetic is bounded true interval cofactors for these disjoint families, not original-window or path enumeration.

```
one11_21 147976 148340 [[186472,178408],[-16484,-12230],[-6096,-4500],[-3048,-2250],[-9760,-8232],[-2072,-1904],[-1036,-952],[0,0],[0,0],[0,0]]
one11_31 164204 163980 [[208500,198682],[-18604,-13906],[-7596,-5772],[-3798,-2886],[-10800,-8928],[-2332,-2140],[-1166,-1070],[0,0],[0,0],[0,0]]
two_1 86290 93301 [[198504,190240],[-39993,-33141],[-18894,-16014],[-9447,-8007],[-30245,-27006],[-9090,-8514],[-4545,-4257],[0,0],[0,0],[0,0]]
hybRight11 84815 94561 [[206296,197492],[-40771,-32701],[-27141,-23211],[-8586,-6936],[-30778,-26994],[-9619,-8833],[-4586,-4256],[0,0],[0,0],[0,0]]
one11_22 73014 76662 [[175050,166324],[-39734,-34400],[-26014,-23518],[-8970,-7848],[-18578,-15728],[-6702,-6250],[-2038,-1918],[0,0],[0,0],[0,0]]
one11_32 86907 90490 [[201454,190764],[-43294,-37378],[-29887,-27013],[-10563,-9273],[-20777,-17304],[-7703,-7121],[-2323,-2185],[0,0],[0,0],[0,0]]
two_2 33903 41234 [[229832,216488],[-43983,-38406],[-46504,-42358],[-19365,-17295],[-41804,-35720],[-23956,-22486],[-8983,-8485],[-8640,-7966],[-2694,-2538],[0,0]]
hyb_left11_2 96366 102718 [[209782,200240],[-41378,-34904],[-30466,-26860],[-9374,-8030],[-21026,-17448],[-8910,-8162],[-2262,-2118],[0,0],[0,0],[0,0]]
hyb_2 73154 83849 [[283554,268116],[-37237,-30812],[-50511,-44763],[-20412,-17916],[-41501,-35120],[-30437,-27872],[-10110,-9498],[-15866,-14242],[-4326,-4044],[0,0]]
one11_23 12676 20088 [[161796,152408],[-57440,-51026],[-31908,-28872],[-17908,-16390],[-28108,-23520],[-9068,-8180],[-4688,-4332],[0,0],[0,0],[0,0]]
one11_33 23162 31144 [[188098,176536],[-61450,-54316],[-35862,-32358],[-20332,-18580],[-31494,-25924],[-10406,-9278],[-5392,-4936],[0,0],[0,0],[0,0]]
two_3 37496 48344 [[259288,242388],[-36927,-32480],[-37266,-34170],[-27739,-25563],[-57857,-47066],[-26558,-23414],[-15333,-14171],[-10086,-8334],[-6102,-5498],[-3924,-3348]]
hyb_left11_3 9516 20634 [[185364,175122],[-64340,-56588],[-40456,-36100],[-20456,-18674],[-32696,-27042],[-12444,-11058],[-5456,-5026],[0,0],[0,0],[0,0]]
hyb_3 40875 57152 [[303342,284300],[-36132,-30878],[-39968,-36138],[-32460,-29736],[-60144,-49178],[-35862,-30692],[-18241,-16775],[-22992,-18979],[-10922,-9832],[-5746,-4940]]
one_no11 32374 44035 [[231878,216500],[-43382,-37514],[-50319,-45111],[-28317,-25647],[-33926,-26530],[-21906,-18742],[-9212,-8374],[-9384,-7771],[-3058,-2776],[0,0]]
```

The independent review confirms that the minimum of the source-dependent displayed reserves over the left-bearing strata is at least 9516. Some genuine no-11 forms use the last true tape; it is never dropped by the method. For the union with the separately proved right-only case, the common conservative reserve is 1000.


## Independently checked endpoint-aware shell-split replacement

Independent review rebuilt all 72 reported aggregated entries from the true factorial insertion rule and confirmed the decomposition and path price. This replaces the older 300 whole-window minima by real truncated supports, but still uses finite signed price arithmetic on 284 nonempty support/tape atoms. It is therefore a stronger structured finite proof, not a paper-grade upgrade. Keep actual \((C,X,Y)=(03,20,40)\), true ten tapes and cap, and the same fixed named path on every tape. For each actual tape write \(B=I_{11},L=I_{21},D=L\setminus B,F=I_{31}\setminus L,K=I_{22},J_2=I_{12},J_3=I_{13},R=J_2\setminus B,T=J_3\setminus J_2\), and \(J_1=B\). Capacity permits at most two left-bearing and two right-bearing mixed labels, and at most one of each full-depth type. Thus exactly one of these candidate role rows accounts for each legal family (if roles overlap, choose any one actual role assignment):
- one11_b = \((L,B,J_b)\), two_b = \((L,L,J_b)\), hyb_b = \((L,K,J_b)\), with \(b=1,2,3\);
- no11_b = \((L,J_2,J_b)\) with \(b=2,3\);
- hybB = \((B,K,J_b)\) with \(b=1,2,3\).

If true 31 occurs the first \(L\) role refers to that named point and has the one optional \(F\); no other role receives \(F\). For all rows except two_3, hyb_3, hybB, split that first role into \(B,D,F\) and keep the two other roles' genuine intervals complete. For two_3 and hyb_3 use instead \((L,L\text{ or }K,J_2)\), \((L,L\text{ or }K,T)\), and optional \((F,L\text{ or }K,J_3)\). For hybB split only the third role into \(B,R,T\) while keeping the actual \(K\) and \(B\) complete. All these are disjoint genuine slot events. In particular full \(J_3\) in the optional \(F\) event is not also paid as one of the first two events.

For each atom use the true cofactor formula. Freeze four named slots and let \(n_g\) be their occupancies, \(v=\prod_g n_g!\), and \(I,J\) the other two supports. Write \(D_U=\sum_{g\in U}(n_g+1)\). The remaining mass is \(v(D_I D_J+D_{I\cap J})\); the copair moment is \(v\sum_{g\in I,h\in J}(n_g+1)(n_h+1)\operatorname{sgn}(h-g)\). A frozen \(p\) toward \(I\) contributes \(v\sum_{g\in I}(n_g+1)(D_J+[g\in J])\operatorname{sgn}(g-p)\). Frozen pairs use the exact signed slot difference times restored mass. Sum before pricing. The actual whole path may not change either with tape or with these choices.

Use [the true shared-shell endpoint-price argument](./D9_W6_TRUE_03_20_40_RIGHT_ONLY_ENDPOINT_PAPER_2026-12-11.md#paper-replacement-on-the-13-bearing-credit-one-named-right-shell-at-a-time), keeping the regime \((s,t)=(Y,C)\) or not fixed across all atoms. In hyb_3 and no11_3 only, use the following additional valid prices if needed. On the non-\((Y,C)\) arm one may also use a net price for any single named column \(j\) or its transpose: \(u_i=\max(0,\max_{k\ne j}E_{ik})\), \(v_j=\max_i(E_{ij}-u_i)_+\), all other \(v\) zero. On the actual \((Y,C)\) arm form the same endpoint-weighted, forbidden-edges-zero matrix \(A\). From its nonnegative second-max row prices, sweep once in the order C,X,Y and then the three listed role positions, updating
\[
 u_i=\operatorname{secondmax}_j\bigl(A_{ij}-\max(0,\max_{k\ne i}(A_{kj}-u_k))\bigr)_+.
\]
Finally set \(v_j=\max_i(A_{ij}-u_i)_+\). Any such prices are feasible by construction; the transpose is also feasible after exchanging row and column roles. Use the strongest displayed feasible lower bound, not a matching or path optimization.

For reproducibility, the table's base is the mandatory atom's exact separated reserve less all its possible crossed charges. Subsequent atom columns are the negatives of their largest possible charges (take only negative contributions even in separation). Each coefficient is obtained by independently restoring the four frozen positions and two real remaining labels above before taking the endpoint-appropriate prices. The true cut always keeps separation and omits some of the possible crossed charges. These calculations use the same local atom formulas on every tape, not a test of any complete mixed type's original inequality or true-cut sum.

| roles | non-(Y,C) base, debt1, debt2 | (Y,C) base, debt1, debt2 |
| --- | ---: | ---: |
| one11_1 | 183404,-23156,-33294 | 154180,-21648,-16716 |
| one11_2 | 157604,-37596,-57726 | 122102,-32334,-33190 |
| one11_3 | 138644,-52724,-72406 | 110776,-39712,-53510 |
| two_1 | 183216,-41984,-53155 | 148340,-39034,-25920 |
| two_2 | 161654,-57202,-80189 | 115650,-57302,-48292 |
| two_3 | 216376,-68088,-96338 | 140354,-27772,-73844 |
| hyb_1 | 208854,-47368,-60391 | 170568,-45590,-30106 |
| hyb_2 | 192768,-79410,-94584 | 143396,-81700,-57954 |
| hyb_3 | 244684,-89768,-119376 | 194962,-48380,-92014 |
| no11_2 | 193746,-40992,-70360 | 154014,-41888,-41262 |
| no11_3 | 163422,-61914,-93666 | 129262,-53206,-68704 |
| hybB | 208854,-68178,-72756 | 170568,-54330,-37194 |

All displayed reserves after charges are positive; the smallest displayed residue is 3,742 (hyb_2, actual \((Y,C)\)). The verified proof applies across the stated named left-bearing scope and its physical dual. The 328 source keys retain their structured finite grade until a uniform sign bound replaces the local atom price kernel.


## Audited paper room: two actual 11 and exactly one left-bearing 21/31

Keep the same actual C03, X20, Y40, two named 11 and one actual L21/31. Let \(e\in[0,1]\) be the multiplicative weight of the true slot-1 shell of L, one elsewhere. This interpolates between real 21 and real 31, with the same positive measure for all moments. The ten real tapes of the preceding proof still apply; 11 presence makes the last three empty. Separately in every actual tape use the single potential \(d_i=M_{Yi}\), and residual \(r_{ij}=M_{ij}+d_i-d_j\). Freeze C,X,Y,L's actual slots, obtaining \(W=\prod n_g!\) and \(D=\sum_{g\in I_{11}}(n_g+1)\). Restoring both named 11 labels multiplies by \(D(D+1)\); for an existing slot \(p\) toward one 11 the signed multiplier is \((D+1)\sum_{g\in I_{11}}(n_g+1)\operatorname{sgn}(g-p)\). A frozen pair uses the original slot sign with the full mass. Only the freeze with actual L in slot 1 carries \(e\). This yields elementary linear moments for the three score geometries below; the fourth tape \(\texttt{LLLUUULU}\) has exactly half the third tape's displayed quantities since C lies after everybody and has one instead of two real placements.

| tape | \(Z\) | \(d_C,d_X,d_L,d_B\) for an actual 11 \(B\) |
| --- | --- | --- |
| separation | \(19264+2586e\) | \(15700+2190e,\ 4496+882e,\ 7432-1410e,\ 10216+1542e\) |
| first cross | \(5336+774e\) | \(Z,\ 1696+342e,\ 3200-318e,\ 4114+628e\) |
| second cross | \(1496+260e\) | \(Z,\ 432+108e,\ 680-116e,\ 964+184e\) |

All signs not given in the next display are zero or follow by skew symmetry and equal B rows; in particular Y's whole residual row is identically zero.
\[
\begin{array}{c|rrrrrr}
&r_{XC}&r_{LC}&r_{BC}&r_{XL}&r_{XB}&r_{LB}\\\hline
s&3536+702e&2996-1014e&4300+716e&1088-294e&1928+378e&352-366e\\
1&1696+342e&2400-318e&3114+490e&832-114e&1224+246e&150-172e\\
2&432+108e&680-116e&964+184e&128-36e&240+60e&60-40e
\end{array}
\]
These expressions were independently recomputed from all named slots with the exact factorial identities; there is no choice of optimal price per atom. The same monotonic order \(0=d_Y\le d_X\le d_L\le d_B\le d_C\) holds for \(0\le e\le1\). Define \(R=d_C/Z,\ R_2=(d_B-d_X)/Z\); the first/second and penultimate/last actual labels are all different, giving potential contribution at most \((5R+R_2)Z\). The only available positive residuals charge at most one true incoming C edge, one true X outgoing (apart from its C choice), and one true edge between L and a B. All three C-in entries are positive and \(r_{BC}\) is largest; both non-C X-out entries are positive and \(r_{XB}\) is largest. The last L–B edge can change sign but when positive uses one outgoing L and when negative one incoming L; the two B names cannot use that common head or tail twice. Hence the path score divided by \(Z\) is at most \(5R+R_2+6(c+u+v)\), where \(c=r_{BC}/Z,\ u=r_{XB}/Z,\ v=|r_{LB}|/Z\).

On separation, \((R,R_2,c,u,v)\le(5/6,1/3,1/4,1/8,1/24)\), giving \(H/Z\le7\). On the first, second, and half-scaled third cross it is bounded by \((1,1/2,2/3,1/4,1/16)\), giving \(H/Z\le91/8<12\). Each is an affine comparison on \(0\le e\le1\), so not a full-window sign test. The combined masses of these three cross tapes and the next three possible cross tapes are \(7580+1164e\) and \(924+150e\). They are at most \(0.41Z_{sep}\) and \(Z_{sep}/20\) respectively (check the affine difference). For the latter tapes the trivial \(H/Z\le28\) suffices. Thus the actual cut balance is at least
\[
 \left(7-8(41/100)-56/20\right)Z_{sep}=(23/25)Z_{sep}>0.
\]
This is a single paper proof for the named one11_1 room and its physical dual, not a claim of paper grade for the other eleven mixed-role rooms.


## Audited uniform paper room: actual 11,12 and one left-bearing 21/31

Keep the actual \(C=03,X=20,Y=40,L=21/31,B=11,A=12\). Use the same affine true weight \(e\in[0,1]\) on L's actual slot-1 shell, the same potential \(d_i=M_{Yi}\) and \(r_{ij}=M_{ij}+d_i-d_j\), as in the preceding proof. The real 11 still empties the last three tapes. On the first five useful tapes, from separation through \(LLULLUUU\), the two extrema of \(d\) are the true \(Y,C\) (ties permitted), and the second range is \(d_A-d_X\). The possible positive residuals into C are paid once by \(c=\max_i (r_{iC})_+\). For the ordinary successors \(L,B\), a per-row X reserve of \(x=r_{XB}\ge (r_{XL})_+\) suffices. The only positive edge between L and B costs at most \(|\lambda|=|r_{LB}|\) by their common real edge; operations with reversed X direction are nonpositive. The true A column then adds at most \(h=\max(0,r_{XA}-x,r_{LA},r_{BA})\), since it has only one actual predecessor. The outgoing A row has no other positive residual than the already paid C guard. The Y row is exactly zero and C is nonpositive outward. Thus for every true path the normal score obeys
\[
 H\le D+6(c+x+|\lambda|+h),\qquad D=5d_C+d_A-d_X.
\]

All these bounds are affine except the single displayed actual sign of \(\lambda\). For reproducibility, freeze C,X,Y,L in their true positions, restore B and A by shared cofactor \(W(D_B D_A+D_{I_B\cap I_A})\); a frozen point \(p\) toward B has signed multiplier \(W\sum_{g\in I_B}(n_g+1)(D_A+[g\in I_A])\operatorname{sgn}(g-p)\). For the two restored names use the signed product of their slot weights (the actual equal-slot correction gives sign zero). No shape's optimized path or residual price is an input. This gives the following single affine cofactor register (base plus coefficient of \(e\)); the C price is from B except on tape 3 where it is from A, and the A extra can use \(r_{BA}\) on tapes 0--3 and \(r_{LA}\) on tape 4:
\[
\begin{array}{r|rrrrrr}
 & Z&D&c&x&\lambda&h\\
0&22606+3114e&101094+14290e&5332+914e&2318+468e&450-438e&1896+336e\\
1&6458+966e&35452+5218e&3852+626e&1502+312e&200-212e&890+160e\\
2&2286+425e&12502+2291e&1514+309e&390+105e&110-65e&550+125e\\
3&906+163e&4904+871e&640+125e&150+39e&40-25e&110+25e\\
4&1014+165e&5610+891e&682+115e&474+99e&264-33e&384-33e
\end{array}
\]
The other relevant affine comparisons are \(d_Y=0\le d_X\le d_L\le d_B\le d_A\le d_C\); all \(r_{XC},r_{LC},r_{BC},r_{AC},r_{XL},r_{XB},r_{XA},r_{LA},r_{BA}\) are nonnegative, and the listed head choices dominate the other entries for that head by direct subtraction. These statements can be checked from the displayed cofactor identity on the actual intervals; at endpoints an affine difference retains sign across \(0\le e\le1\). The fixed normalized bounds from the register are \(29/4,49/4,49/4,49/4,17\) on tapes 0--4. One can verify each by multiplying by the true positive \(Z\): \(D+6(c+x+h)+6|\lambda|\) is convex in \(e\), so subtract the affine \(Z\) times the desired bound and check its two endpoint values. This is a two-state parameter comparison, not a check of original configurations or actual cuts.

Remaining tapes 5/6 have masses \(214+45e,74+15e\) and use only trivial path bound 28. The three groups of crossed mass (1--3, 4, 5--6) are at most \(9Z_s/20,Z_s/20,Z_s/70\), respectively, by the same affine comparisons, where \(Z_s\) is separation mass. Every actual cut keeps separation and can only drop some of these capped debts. Therefore its signed balance is bounded below by
\[
 \left(\tfrac{25}4-\tfrac{35}4\cdot\tfrac9{20}-23\cdot\tfrac1{20}-56\cdot\tfrac1{70}\right)Z_s
 =\tfrac{29}{80}Z_s>0.
\]
An independent audit reproduced the factorial moments, the actual common-head inequalities, and the continuous affine shell bounds. This is a paper proof for this room only.


## Audited uniform paper room: actual 11,13 and one left-bearing 21/31

This uses a continuous genuine-slot bound, rather than the older complete-shape sign floor. Retain the same real \(C=03,X=20,Y=40,L=21/31,B=11,A=13\), the true slot-1 weight \(0\le e\le1\) for L, and the shared true factorial moments from the preceding room. Use the same one-real-anchor potential \(d_i=M_{Yi}\), with \(r_{ij}=M_{ij}+d_i-d_j\) on each tape. Let
\[
 a_i=\max\bigl(0,\max_{j\notin\{C,A\}}r_{ij}\bigr),\quad c=\max_i(r_{iC})_+,\quad
 b=\sum_i a_i+\max_i(r_{iA}-a_i)_+ .
\]
This prices A once above the actual predecessor's own reserve and C once independently. It is a valid price even when the same actual source competes for the two heads; overcount is conservative. In particular
\[
 b=\max\Big(\sum_i a_i,\ \max_i(r_{iA}+\sum_{k\ne i}a_k)\Big)
\]
is convex in \(e\) because every named \(r_{ij}\) is affine. The potential price \(P=5\operatorname{rng}(d)+\operatorname{secondrng}(d)\) is convex too: it is the largest linear four-distinct-endpoint potential over all ordered roles. The unconditional tape balance bound \(F=28Z-3(P+6b+6c)\) is therefore **concave on the whole interval**, not just a claim about two separately signed windows.

There are two genuine fixed endpoint regimes. In separation, \(Y,C\) stay true extrema for the whole interval, by the affine comparisons of \(d\). Let \(\delta=\min(\min_{i\ne Y}(d_i-d_Y),\min_{i\ne C}(d_C-d_i))\), which is concave. If the actual endpoints are not \(Y,C\), the potential loses at least \(4\delta\) compared to \(P\), using the same end-range argument as in the shared-shell price. Thus add \(12\delta\) to the separation lower bound. For actual \(Y,C\), the head C can only have an actual incoming edge of weight five; add \(3c\) to the separation lower bound. This is concave *after combining* the C discount with the old cost \(6c\): it is just \(5c\). Keep the base guard unchanged on the six other possibly nonempty tapes; tails with actual 11 empty remain zero. In both regimes every real cut keeps the adjusted separated balance. Dropping positive cross terms gives a uniform concave lower function, since the minimum of zero and a concave cross balance is concave. Its two endpoint values suffice, independent of how any legal cut discards actual tapes.

For this particular room no data-dependent maximizing row is needed. In all seven useful tapes one can take the true fixed expression
\[
 c=r_{BC},\qquad b=r_{XB}+|r_{LB}|+r_{BA}.
\]
Indeed r_{BC} bounds the other actual incoming C entries. The ordinary X reserve is r_{XB}; reserve \((r_{LB})_+\) on L and \((-r_{LB})_+\) on B, with the other non-C, non-A rows nonpositive. The A extra is bounded by the same r_{BA} for either sign of r_{LB}. The X excess is \(r_{XA}-r_{XB}\). For L the unreserved edge \(r_{LA}\le r_{BA}\) throughout all tapes except tape 4; there the true \(\lambda=r_{LB}\) is positive and both affine endpoints give \(r_{LA}-\lambda=240\le r_{BA}\). The B excess is bounded by its full actual r_{BA}. All inequalities are affine across the actual shell except the absolute value in the common price, which is convex. This avoids choosing an optimizing row for either head. The exact named coefficients at \(e=0,1\), as pairs \((c,r_{XB},r_{LB},r_{BA})\), are
\[
\begin{array}{r|rrrr|rrrr}
0&6364&2708&548&3792&7476&3266&38&4464\\
1&4590&1780&250&1780&5352&2158&-2&2100\\
2&1844&480&140&880&2228&612&60&1080\\
3&922&240&70&440&1114&306&30&540\\
4&868&588&336&492&1018&714&294&582\\
5&280&128&96&176&340&164&84&216\\
6&140&64&48&88&170&82&42&108
\end{array}
\]
Here the corresponding true balance coefficients using this fixed price are:
\[
\begin{array}{r|rr}
 & F(0)&F(1)\\\hline
0&131224&149314\\
1&-64378&-72610\\
2&-28500&-33820\\
3&-14250&-16910\\
4&-26748&-30102\\
5&-9056&-10580\\
6&-4528&-5290\\\hline
\delta\text{ in sep}&4556&5088\\
c\text{ in sep}&6364&7476
\end{array}
\]
They follow from the exact two-focal cofactor in the preceding section, with \(A=I_{13}\), keeping the same true shell weight in mass and both sides of every comparison. As checks, the separation potential vector at endpoints (C,X,Y,L,B,A order) is \((21456,6212,0,10096,14008,16900)\), then \((24586,7490,0,8158,16222,19498)\); separation masses are 25948 and 29590. The unadjusted signed all-debt lower endpoints are −16,236 and −19,998. After the non-special endpoint rebate they are at least 38,436 and 41,058; after the special endpoint rebate they are at least 2856 and 2430. Hence the continuous bound gives a uniform minimum at least 2430. This test only concerns the endpoints of **one** concave shell parameter on a fixed actual path, with a common separately proven sign formula; it does not re-price the path by tape or sign any original legal cut. Independent review reconstructed the exact named coefficients and checked convexity, both true end regimes, and the uniform fixed-head inequalities including the tape-4 L reserve.


The independent fixed-head audit also gives an explicitly affine evaluation of this bound. All seven tapes have \(0=d_Y\le\min(d_X,d_L)\le\max(d_X,d_L)\le d_B\le d_A\le d_C\). Use \(P\le5d_C+d_A-d_X+8e\) on tape 2 and the analogous \(4e\) error on tape 3; all other tapes have \(d_L\ge d_X\). For the one possible residual sign change, on tape 1 use \(|250-252e|\le 250-252e+4e\); all other \(\lambda\) are nonnegative. These substitutions give the affine lower line through each pair of printed balance coefficients. All crossed lines are negative, with total all-debt balance at least \(-16236-3762e\). On separation the fixed-endpoint discounts are \(\delta=4556+532e,\ c=6364+1112e\). Consequently the two same-path lower bounds are respectively \(38436+2622e\) and \(2856-426e\ge2430\), with no optimizer choosing a new price at either shell endpoint.

For direct checks of the fixed price, lower bounds by tape order \(0,\ldots,6\) are: C-head dominance over the other incoming choices \(1392,1090,564,124,84,72,36\); \(r_{XB}-r_{XL}\) at least \(1224,600,240,120,168,48,24\); \(r_{BA}-(r_{XA}-r_{XB})\) at least \(2856,1580,720,360,492,176,88\); \(r_{BA}-r_{LA}+(r_{LB})_+\) at least \(776,298,228,114,252,16,8\). These come from subtracting the genuine affine cofactors indicated above; on tape 4 the positive L baseline is indispensable for that last comparison.


## Candidate common three-band score guard for two true left-bearing labels

Keep \(C03,X20,Y40,K21,L21/31,R_b\in\{11,12,13\}\), with no actual 22. Unlike the three original "two" rows, this formulation asks for one normalized path inequality for all depth variants. Give the genuine private slot of L a weight \(e\in[0,1]\), give \(I_{12}\setminus I_{11}\) weight \(u\) and \(I_{13}\setminus I_{12}\) weight \(v\) for the actual single right-bearing name \(R\), with \(0\le v\le u\le1\). The true three windows are precisely the vertices of this support triangle; conditional moments are bilinear in the independent shell parameters (the two right increments attach to the same actual name and enter only linearly). Use \(d_i=M_{Yi}\), \(r_{ij}=M_{ij}+d_i-d_j\). Direct affine comparison of the genuine cofactor moments gives \(r_{LC}\le r_{KC}\), \(r_{XL}\le r_{XK}\), \(r_{LR}\le r_{KR}\), all C outgoing nonpositive, and \(r_{RK},r_{RX},r_{LX},r_{KX}\le0\). In every tape use the **same row and head structure**
\[
 c=\max(r_{RC},r_{XC},r_{KC}),\ \ x=r_{XK},\ \
 \lambda=|r_{LK}|,\ \ h=\max(r_{KR},r_{XR}-x),\ \ w=(r_{RL})_+.
\]
Thus \(H\le P+6(c+x+\lambda+h+w)\), where \(P=5\operatorname{rng}(d)+\operatorname{secondrng}(d)\). Here C receives one head price; X pays one ordinary row price; the shared L/K directed sign uses one edge in whichever direction positive; R receives one price net of X's existing row; and its only remaining possible positive outgoing is to the actual L. For each true mixture these bounds are separately convex in \(e\) and \((u,v)\) when moved to the upper-price side of a linear mass comparison.

The candidate uniform caps by tape region are \(H/Z\le701/100\) in separation, \(23/2\) in crossed tapes 1--3, and 16 in tapes 4--9. The corresponding two crossed mass totals are at most \(13Z_s/25\) and \(7Z_s/40\). In particular the strict resulting universal signed margin would be \((697/100-(13/2)(13/25)-20(7/40))Z_s=(9/100)Z_s\). The independently reproducible initial coefficient diagnostic for \(100(\kappa Z-P-6(c+x+\lambda+h+w))\), using the true gap recovery and the indicated cap \(\kappa\), has the seven/ten nonzero tape minimum values \(29971,689050,99200,27250,458800,23400,2100,90800,1100,62400\); physically empty tapes do not require a positive rate. For \(13Z_s-25Z_{1..3}\) and \(7Z_s-40Z_{4..9}\) the smallest diagnosed paired endpoint reserves are 2673 and 2997.

This is a structural rate target, not a new grade. In the diagnostic, boundary evaluations still span actual right types. To replace them by a genuinely signed coefficient argument, use the true affine moments to bound the fixed C-head alternatives and true \(r_{KR}\) vs. \(r_{XR}-x\) net regimes without deciding signs per complete mixed type. No extra source credit is taken for the diagnostic or this pending proof bridge.


## Fixed named prices and a signed coefficient proof for the two-left-bearing room

This section proves the earlier three-band target without choosing any head optimizer for any complete window type. Its scope is exactly the two-left-bearing room above, with actual \(C=03,X=20,Y=40,K=21,L=21\) or \(31,R=11,12,13\), and its physical dual. Source-key accounting is separate.

### Actual coefficient law

For each of the ten fixed tapes in the register, let \(a_i(g)\) give weight 1 to the actual base interval, \(e\) to the optional private slot of \(L\), and \(u,v\) to the two right increments of \(R\) in order, \(0\le e\le1,\ 0\le v\le u\le1\). Empty actual increments do not supply fictitious slots. Use one independent exponential \(G_g\) per real gap and \(P_i=\sum_g a_i(g)G_g\). Then \(Z=\mathbb E\prod_iP_i\) and
\[
 M_{ij}=\mathbb E\left[\prod_{k\notin\{i,j\}}P_k
 \sum_{g<h}(a_i(g)a_j(h)-a_i(h)a_j(g))G_gG_h\right].
\]
The extraction rule \(\mathbb E G_g^m=m!\) gives the exact coefficients in \(1,e,u,v,eu,ev\) from actual slot intersections. In particular there is no \(uv\) term: both right increments are options for the **same** name. Same-gap score is zero, but the mass and the other edges retain their factorials.

With \(d_i=M_{Yi}\) and \(r_{ij}=M_{ij}+d_i-d_j\), the real interval order gives \(d_C\ge d_R\ge d_K\ge\max(d_X,d_L)\ge d_Y=0\). Use the second-extremum potential bound \(P^\uparrow=5d_C+d_R-d_X+e(\delta_j u+\epsilon_j v)\). The correction dominates \((d_X-d_L)_+\) without relaxing any other potential. The five columns of the following register are organized by where the tape permits each correction:
\[
\begin{array}{c|c|cc|r|cc}
j & \text{fixed C base}&\beta&\gamma& b_j&\delta_j&\epsilon_j\\\hline
0& r_{XC}&1328+62e&0&761&0&0\\
1& r_{KC}&1262&228&389&0&0\\
2& r_{RC}&0&0&94&30&30\\
3& r_{RC}&0&0&47&0&30\\
4& r_{KC}&122&0&0&0&0\\
5& r_{KC}&96&64&0&0&0\\
6& r_{KC}&42+6e&78+12e&0&0&0\\
7& r_{KC}&0&22&0&20&12\\
8& r_{KC}&0&30+6e&0&4&12\\
9& r_{KC}&0&0&0&0&12
\end{array}
\]
Put \(c^\uparrow=\mathrm{base}+\beta(1-u)+\gamma(u-v)\), \(x=r_{XK}\), \(h^\uparrow=r_{KR}+b_j(1-u)\), and \(w^\uparrow=e(1-u)[j=1]\). The coefficient rule gives \(c^\uparrow\ge \max_i (r_{iC})_+\), \(x\ge\max(0,r_{XL})\), \(h^\uparrow\ge\max(0,r_{LR},r_{XR}-x)\), and \(w^\uparrow\ge(r_{RL})_+\). There are no other positive edges after charging \(L,K\) once by \(|r_{LK}|\); its signed direction is negative for \(j=0,1,4,5,6\), positive elsewhere. Y residuals vanish identically, and the only remaining checks are \(r_{Ci},r_{KX},r_{LX},r_{RX},r_{RK}\le0\). In these coefficient comparisons one may collect in the six nonnegative monomials formed by multiplying \(1-e,e\) by \(1-u,u-v,v\). To hand-derive them directly for a difference \(A+Bu+Cv+e(D+Eu+Fv)\), the two triples in that collection are \((A,A+B,A+B+C)\) and \((A+D,A+B+D+E,A+B+C+D+E+F)\), using the actual signed cofactor differences, not full-window scores.

For example on separation the true intervals are \(C=[4,7],X=[2,4],Y=[0,4],K,L_{\rm base}=[2,5],R_{\rm base}=[3,5]\), with L increment 1 and R increments 6,7. The six coefficients of \(Z\) in \(1,e,u,v,eu,ev\) are \((23896,3209,4432,4432,701,701)\). The two high C and R competitors cancel by
\[
 r_{RC}-r_{XC}-(1328+62e)(1-u)=-(768+326e)u-(3464+622e)v,
\]
\[
 (r_{XR}-x)-r_{KR}-(670+91e)(1-u)=-(182+46e)u-(852+137e)v.
\]
The other C competitor satisfies \(r_{KC}-r_{XC}\le-614\), and \(r_{LK}=e(-47+7u+7v)\le0\). Thus there is only one net R price, and its corresponding X edge has already consumed the actual X row price. The two real R increments do not generate independent creditors.

Every fixed path uses C and R as a head at most once, X as a tail at most once, and at most one direction of the L/K edge. Overcounting an absent edge is safe. Thus
\[
 H\le P^\uparrow+6(c^\uparrow+x+|r_{LK}|+h^\uparrow+w^\uparrow).
\]
The same original path is evaluated on every tape; the upper bound does not choose a different actual path, pair, or endpoints.

### Three bands and signed sum

For \(\kappa_j=701/100,23/2,16\) in the respective regions \(j=0,1\ldots3,4\ldots9\), take \(F_j=100(\kappa_j Z-P^\uparrow-6(c^\uparrow+x+|r_{LK}|+h^\uparrow+w^\uparrow))\). The cofactor rule with the single price above gives these explicit polynomials. Each row is \(a+b u+c v+e(d+f u+g v)\); the final column follows by \(v\le u\), \(e\le1\) and preserving the whole positive term against its negative partner, not by signing the completed legal window types.
\[
\begin{array}{c|rrr|rrr|l}
 j&a&b&c&d&f&g&F_j\text{ lower}\\\hline
0&1108496&329832&-923568&-46591&-200499&-237699&29971\\
1&602600&643200&-73800&86450&-76200&-76800&602600\\
2&200400&-64600&364200&17100&-53700&57300&200400-118300u\\
3&100200&-58400&52200&8550&-23100&-7500&100200-81500u\\
4&454000&120400&47200&46100&-7900&-7900&454000\\
5&16800&95200&84000&6600&2000&1200&16800\\
6&12000&-6400&92400&-300&-3200&8400&11700-9600u\\
7&0&90800&75600&0&9500&5700&90800u\\
8&0&2800&80400&0&-1700&9300&1100u\\
9&0&0&62400&0&0&5700&62400v
\end{array}
\]
In particular \(F_0\ge1061905+129333u-1161267v\ge29971\), and \(F_1\ge602600+567000u-150600v\ge602600\), illustrating cancellation before bounding the two right increments. Tape 9 with \(v=0\) has zero mass and does not call for a positive rate.

Under the same weights the mass differences are
\[
13Z_{\rm sep}-25Z_{1\ldots3}=55648-21884(u+v)+e[2567-5887(u+v)]\ge106,
\]
\[
7Z_{\rm sep}-40Z_{4\ldots9}=87912-33456u-41136v+e(9663-8973u-11013v)\ge2997.
\]
Every true cut keeps separation. Since the capped charges are nonnegative, throwing away unavailable crossed tapes never increases the charge. It follows that the signed balance of every true cut is at least
\[
 \left(\frac{697}{100}-\frac{13}2\frac{13}{25}-20\frac7{40}\right)Z_{\rm sep}=\frac9{100}Z_{\rm sep}>0 .
\]
The independent arithmetic check reconstructed true window lengths and signed factorial cofactors, all actual fixed-price inequalities, and the rate polynomials. Neither the per-shape maximizing path nor the old minima over complete window types are needed. There is no source-key count in this section.


## Shared two-wing 22: signed price with the actual terminal regime

Replace \(K=21\) in the preceding price by the **actual** \(K=22\), and retain \(L=21\) or \(31\), \(R=11,12,13\), \(C03,X20,Y40\), same tapes, fixed original path, and the physical dual. The two extra effects must be kept separate: \(r_{RK}\) can now be positive (separation, \(L21,R11\): 1350), while \(r_{LR}\) can exceed \(r_{KR}\) (separation, \(L21,R13\): 4996 versus 2830). The R head is still charged once; the new R tail charge pays a genuinely different outgoing edge. The extended K interval is one window, not two virtual labels.

Use the same exponential cofactor from the preceding proof, with full \(I_{22}\) for the newly changed window. Set \(d_i=M_{Yi}\), \(r_{ij}=M_{ij}+d_i-d_j\), \(x=r_{XK}\), \(\lambda=r_{LK}\). Put \((B,A,T)=(1-u,u-v,v)\). Choose c as the fixed C-base plus its indicated \((B,A,T)\) correction, h as \(r_{LR}\) plus a similar correction, and w as the indicated multiple of B:
\[
\begin{array}{c|c|l|l|r}
j&c\text{ base}& c\text{ correction coefficients}&h\text{ correction coefficients}&w/B\\\hline
0&r_{XC}&(1642+92e,0,0)&(104+725e,64e,0)&1350+187e\\
1&r_{KC}&(1984+278e,1080+110e,1088(1-e))&(190+389e,0,0)&638+89e\\
2&r_{KC}&(580+98e,780+110e,0)&(43e,0,0)&438+91e\\
3&r_{RC}&(0,0,0)&(10+58e,16e,204e)&54+8e\\
4&r_{KC}&(338+48e,358-338e,416(1-e))&(0,0,0)&0\\
5&r_{KC}&(128+22e,108+8e,44(1-e))&(0,0,0)&10+3e\\
6&r_{KC}&(42+6e,78+12e,0)&(0,0,86e)&0\\
7&r_{KC}&(0,0,0)&(0,14e,182e)&0\\
8&r_{KC}&(0,30+6e,0)&(0,14e,26+108e)&0\\
9&r_{KC}&(0,0,0)&(0,0,18+66e)&0
\end{array}
\]
The coefficient law gives \(x\ge(r_{XL})_+,\lambda\ge0,\ c\ge\max_i(r_{iC})_+,\ h\ge\max(0,r_{LR},r_{KR},r_{XR}-x)\), and \(w\ge\max(0,r_{RK},r_{RL},r_{RX})\). Apart from the indicated edges, all residuals are nonpositive; Y residuals are identically zero. In particular if X supplies the incoming R edge, it uses its existing row fee and only the net R demand. There is no second incoming R price from K; w only pays an edge out of R. As in the preceding proof, each raw difference can be collected in the common nonnegative \(1-e,e\) times \(B,A,T\) monomials; the rate proof uses the signed aggregate below, not minima of whole-window scores.

The true potential estimate is \(P^\uparrow=5d_C+d_R-d_X+e(\alpha_j u+\beta_j v)\), with nonzero pairs on \(j=2,3,7,8,9\) respectively \((122,58),(12,42),(66,32),(10,24),(0,18)\). Here \(d_C\ge d_R\ge d_K\ge\max(d_X,d_L)\ge d_Y=0\), with the second smallest true potential handled by that correction. The comparison \(d_R\ge d_K\) for actual 22 is an integrated inequality, not a pointwise stochastic order against R11. Its nonnegative signed coefficient tuples in \(1,e,u,v,eu,ev\) by tape are \((2640,282,2700,2700,360,360)\), \((1212,140,696,696,96,96)\), \((264,32,720,432,120,72)\), \((204,28,144,432,24,72)\), \((354,42,174,174,24,24)\), \((84,12,180,108,30,18)\), \((42,6,36,108,6,18)\), \((0,0,150,90,30,18)\), \((0,0,30,90,6,18)\), and \((0,0,0,90,0,18)\). In separation, with the two true extremal names \(Y,C\), the smaller adjacent extremal gap obeys
\[
 \delta_s\ge d_C-d_R-(1108-381e)(1-u).
\]
This controls the ordinary endpoint rebate without borrowing from any crossed tape.

For a reproducible separation check use intervals \(C[4,7],X[2,4],Y[0,4],K[2,6],L[2,5]+e@1,R[3,5]+u@6+v@7\). In coefficient order \(1,e,u,v,eu,ev\), the nine columns \((Z,d_C,d_R,d_X,r_{XC},x,\lambda,r_{LR},r_{KR})\) read
\[
\begin{array}{r|rrrrrrrrr}
1&27238&22598&15088&6402&5142&2162&1332&644&-1350\\
e&3737&3215&2309&1287&1047&453&-311&-593&-187\\
u&5864&5164&5864&1536&1320&656&592&2324&1732\\
v&5148&4518&5148&1332&1140&452&296&2028&2448\\
eu&975&885&975&375&327&171&-115&-475&341\\
ev&838&758&838&318&276&114&-54&-414&478
\end{array}
\]
This gives \(r_{KR}-r_{LR}\le -1588+224u+1312v\le-52\). Including the existing X row price, the other R competitor satisfies
\[
 (r_{XR}-x)-r_{LR}-[(104+725e)(1-u)+64e(u-v)]
 =-1340(1-e)u-(1148-682e)v\le0.
\]
For C incoming, \(r_{RC}-r_{XC}-(1642+92e)(1-u)=-(1086+442e)u-(4086+758e)v\), and the two competing left-bearing edges are at most \(r_{XC}\). These are inequalities about the same candidate edges, not extreme scores of six original models.

### Same endpoint regime over the whole cut

Let \(F_j=28Z_j-3(P_j^\uparrow+6(c+x+\lambda+h+w))\). If the actual path ends at C and starts at Y, charge **5c on every available tape**, giving \(F_j^*=F_j+3c_j\). When the fixed actual endpoints differ from \((Y,C)\), keep the uncorrected \(F_j\) on every crossed tape and improve the compulsory separated block by \(12\delta_s\). For the latter estimate consider the potential contribution \(5(d_t-d_s)+d_{\rm prev(t)}-d_{\rm next(s)}\); moving either true extreme off its own endpoint loses at least \(4\delta_s\) relative to five times the full range plus the second-extremal range. The score is always that of the exact same original path.

On \(j>0\), the \(F_j^*\) coefficient rows, in \(1,u,v,e,eu,ev\), are
\[
\begin{array}{r|rrrrrr}
1&-38160&4672&-20122&-3570&14850&20646\\
2&-20528&-19052&202&-1206&5268&3036\\
3&-4192&-4880&-5130&-702&906&-1386\\
4&-20948&-15470&-13766&-142&6244&1344\\
5&-7816&-15676&-7050&-440&332&740\\
6&-2780&-3176&-4812&-142&-142&-1422\\
7&0&-11394&-5722&0&-382&-3160\\
8&0&-2348&-4368&0&-424&-1728\\
9&0&0&-3330&0&0&-1194
\end{array}
\]
Pair the \(v,ev\) terms in row 1 to bound it above by \(-38160+4672+14850+524<0\); in row 2 the \(u,eu\) terms are nonpositive and \(v,ev\) cost at most 3238. Other rows are nonpositive after merging each variable with its \(e\) coefficient. Hence \(F_j\le F_j^*\le0\), allowing a single conservative sum over all crossed tapes no matter which actual cut is retained. Unconditionally summing with the compulsory separation guard yields respectively
\[
\begin{aligned}
 \text{other endpoints:}\quad
 &128480-29852u-84120v+e(28798+50748u+31010v)\ge14508,\\
 \text{actual Y to C:}\quad
 &100796-26870u-66240v+e(21760+58158u+30794v)\ge7686 .
\end{aligned}
\]
All work stays in the same true chamber density. Independent reconstruction of the signed factorial moments reproduced the named price inequalities and the full signed polynomials. The bound is an analytic replacement for this room, independent of original per-type sign minima; source intersections are recorded separately.


## Acyclic residual triangle: two right names without 22

Keep actual \(C03,X20,Y40,L21/31,A12,B12/13\), their true cut weights, the original fixed path, and the physical dual. Take \(e\) on the optional real L31 slot and \(v\) on the optional B13 slot, with \(0\le e,v\le1\). The coefficient bank is the four disjoint actual occupancy atoms \(1,e,v,ev\) from the same true exponential gap formula. With \(d_i=M_{Yi}\) and \(r_{ij}=M_{ij}+d_i-d_j\), the Y row vanishes and the C row never requires a positive fee. Give C precisely one head price \(c\). This leaves only positive residual edges following \(X<L<A<B\).

There is a stronger price than buying separate row maxima. Condition on the actual charged X edge (if absent, an unused first head L is available in the relaxed residual graph). If it goes to L, the residual is at most \(\max(r_{LA}+r_{AB},r_{LB})\); if to A, it is at most \(\max(r_{LB},r_{AB})\), since these compete for the same B head; if to B, it is at most \(r_{LA}\). Thus
\[
 Q=\max(r_{XL}+r_{LA}+r_{AB},r_{XL}+r_{LB},r_{XA}+r_{LB},
 r_{XA}+r_{AB},r_{XB}+r_{LA})
\]
is a legitimate bound even when an edge is dropped because its weight, endpoint, or sign differs. It cannot price two different incoming edges to the actual B.

Use the actual baseline \(r_{XA}+r_{LB}\) and add \(v(q_0+q_1e)\), where the only nonzero pairs are \(j0:(0,232),j3:(60,170),j6:(48,0),j8:(22,0)\). Call the bound \(Q^\uparrow\). For C choose \(r_{XC}\) at \(j0\), \(r_{LC}\) at \(j4,j7\), \(r_{AC}\) elsewhere, with \(82(1-e)(1-v)\) added at \(j1\) and \(10(1-e)v+e(64+46v)\) added at \(j7\). These same-name inequalities follow from the four occupancy coefficients before measuring a path; for example in separation the competing \(r_{XA}+r_{AB}\) difference, less its assigned \(232ev\) correction, is
\[
 -(1-v)(2374-824e)-1390v(1-e)\le0 .
\]
The true potential order \(d_C\ge d_B\ge d_A\ge\max(d_L,d_X)\ge d_Y=0\) gives \(P^\uparrow=5d_C+d_B-d_X+e(p_0+p_1v)\), with nonzero pairs \(j2:(88,40),j3:(4,24),j7:(36,14),j8:(4,6)\). The correction handles only the possible true second minimum change \(d_X-d_L\); no shape-specific rank relay is used.

With every actual path weight preserved and at most six on a charged residual, \(H\le P^\uparrow+6(c+Q^\uparrow)\). The four signed coefficients of \(F_j=28Z_j-3P^\uparrow-18(c+Q^\uparrow)\), in \(1,e,v,ev\), are
\[
\begin{array}{r|rrrr}
0&191402&35296&-4384&3521\\
1&-33750&3000&-18994&-1332\\
2&-31520&-1810&-11738&-495\\
3&-8630&-878&-10458&-3483\\
4&-23580&2132&-8106&574\\
5&-12804&-1244&-4554&-490\\
6&-3108&-402&-4146&-402\\
7&-4284&-522&-1846&-403\\
8&-692&-146&-1434&-219\\
9&0&0&0&0
\end{array}
\]
For each crossed tape the constant dominates any positive coefficients even on the whole unit box, so the prescribed true cut may omit any crossed tape without weakening the all-tape lower bound. Adding the signed polynomials first gives
\[
 73034+35426e-65660v-2729ev\ge4645>0 .
\]
No endpoint discount is needed. Independent reconstruction of the disjoint slot atoms and the five competing edge combinations confirmed the sign constraints and the entire polynomial. This proof concerns the named window family only; source scope and de-duplication are separate from the shell calculation.


## Common residual triangle: actual 22 with retained 11 and a second right name

Keep \(C03,X20,Y40,K22,A11,B11/12/13\) on the original fixed path, actual cut, and common true factorial law, with both physical orientations. Parameterize the optional actual B increments by \(v\le u\) as above. Only \(j=0,\ldots,6\) can be nonempty; at \(j=7,8,9\) the retained actual 11 is absent from every legal fiber. Define \(d_i=M_{Yi}\), \(r_{ij}=M_{ij}+d_i-d_j\). The true potential order yields \(P=5d_C+d_B-d_X\). Charge \(c=r_{AC}+64(u-v)[j=3]\) once to the head C. The real comparisons show \(r_{Ci}\le0\) and \(r_{iC}\le c\), and the Y residuals are identically zero.

After removing C's incoming edge from the account, positive residual edges are X outgoing to \(K,A,B\) and edges of the triangle on \(K,A,B\). Denote \(x=r_{XA},y=r_{XK},z=r_{XB},a=r_{AK},b=r_{AB},k=r_{KB}\). On \(j=0,1,2,3,5\) we have \(a,b\ge0\); \(k\) is signed. If the actual residual out-edge of X goes to A, then neither K nor B may enter A. The remaining triangle costs at most \(\max(a,a+k,b,b-k)\), since A can only start one branch. If X enters K, the two remaining possible B charges have the same head and cost at most \(\max(b,k)\). If X enters B, the analogous charge to K costs at most \(\max(a,-k)\). If X has no charged edge, the bound for X toward A without x still covers the triangle. On \(j=4,6\), the order is \(K,A,B\), both K-edges are nonnegative, and \(a'=-a\ge0\); after X to A, K, B, the remaining prices are at most \(\max(b,k),\max(a'+b,k),a'\), respectively. This is a single incidence argument about the actual competing heads, not a sum of separately optimized paths.

A uniform upper price for both orientations of the triangle is \(Q=x+b+m\), where \(m=(1-u)|r_{KB}(0,0)|\). Its seven baseline coefficients are \((1110,506,310,44,72,8,8)\), all from the same actual A/B-equal chamber. For the first five tapes of the signed type above, the defining sufficient differences are
\[
 x-y,\quad z-x,\quad a,\quad b,\quad m+k,\quad b-k,\quad b+m-a-k,\quad b+m-z+x-a,\quad b+m-z+x+k.
\]
These cover all three X choices and the absence of X. For separation, their coefficient triples in \(1-u,u-v,v\) are \((444,468,576),(0,636,1188),(1110,1640,1856),(0,2524,4734),(0,222,2090),(1110,2302,2644),(1110,662,788),(0,248,1690),(0,2110,5636)\). The potentially opposing terms are kept together. For example the seventh is \(1110-448u+126v=1110(1-u)+662(u-v)+788v\); another is \(248u+1442v\). Across \(j=1,2,3,5\) the seventh triples are respectively \((506,274,348),(310,230,172),(44,46,100),(8,70,84)\); the other displayed differences have nonnegative coefficients already in \(1,u,v\). For the DAG rooms \(z=x\), and the needed \(b+m-k,\ x+m-y-a',\ b+m-a'\) are respectively \(70u+54v,\ 96-20u+8v,\ 278u+262v\) at \(j=4\), and \(6u+18v,\ 8-4u,\ 22u+66v\) at \(j=6\). Thus \(H\le P+6(c+Q)\) on the same original path.

All coefficients follow from the earlier exponential cofactor with true disjoint B atoms. For separation the intervals are \(C[4,7],X[2,4],Y[0,4],K[2,6],A/B_{\rm base}[3,5]\), with B alone carrying \(u@6,v@7\). The directly extracted triples in \(1,u,v\) for \((Z,d_C,d_B,d_X,r_{AC},x,y,z,a,b,k)\) are
\[
(21944,4414,3878),(17984,3834,3356),(11678,4414,3878),(5188,1166,1012),(5074,1432,1232),
\]
\[
(2224,530,460),(1780,506,352),(2224,1166,1012),(1110,530,216),(0,2524,2210),(-1110,1332,1868).
\]
In the ordinary endpoint regime use \(\delta_s\ge d_C-d_B-1118(1-u)\) only on separation, since \(d_C-d_B-d_X=1118-1746u-1534v\). For actual \(Y\to\cdots\to C\) use weight five, rather than six, for the true incoming C edge on **every** tape. For \(F_j=28Z-3P-18(c+Q)\) and \(F_j^*=F_j+3c_j\), the crossed \(F_j^*\) triples are
\[
(-17648,-18092,-23470),(-7148,-14864,-10526),(-1384,-3524,-7734),
(-7476,-7616,-7690),(-1884,-5332,-2822),(-864,-756,-2334).
\]
They are nonpositive coefficientwise. Both regimes can therefore safely charge all crossed tapes even when the actual cut keeps fewer. Independent true-cofactor and incidence reconstruction reproduces the totals:
\[
\text{other ends: }180714-55994u-87634v\ge37086,\qquad
\text{actual }Y,C\text{ ends: }152676-50318u-71470v\ge30888.
\]
This is a paper replacement for the named K22/A11/B11–13 room; the true original-key join is recorded separately.
