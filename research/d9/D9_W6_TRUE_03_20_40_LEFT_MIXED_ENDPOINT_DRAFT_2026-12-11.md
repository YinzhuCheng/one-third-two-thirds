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
