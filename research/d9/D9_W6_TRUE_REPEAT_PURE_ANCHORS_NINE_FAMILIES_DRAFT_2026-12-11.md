# Draft for independent audit: one repeated-anchor proof for nine width-six families

Fix \(C=0b\), two distinct, identically supported real anchors \(X=X'=a0\), three genuine mixed labels, \(a,b\in\{1,2,3\}\), true D9 capacity, the true same-gap factorial and a single preassigned original path with weights \(5,6,6,6,5\). Include the physical dual of the whole real configuration. The only anchor order gates are \(L_{4-a}<U_1,L_4<U_{b+1}\). The tape lists below are the actual outer orders under these gates. A real cut keeps a subset including separation. Every literal \(ij\) has the actual interval from \(L_{4-i}\) to one before \(U_{j+1}\). With two actual \(30\) windows, \(n_3=2\) excludes real \(31\); there is no such exclusion for \(a=1,2\).

## Shared moment and path price

Use the [two-named-anchor price](./D9_W6_TRUE_02_20_20_REPEAT_ANCHOR_DRAFT_2026-12-11.md) unchanged; it is an arbitrary-length identity. Put \(d_3(i)=M_{iC}+M_{iX}+M_{iX'}\), \(E_3(i,j)=3M_{ij}-d_3(i)+d_3(j)\). The two equal X rows toward mixed label \(j\) are \(h_j=M_{Xj}+M_{jC}-M_{XC}\); the actual C row is \(-2h_j\), and anchor-only edges have zero residual by exact exchange. For each mixed sender \(i\), let \(r_i\) be its largest positive mixed-to-mixed residual (or zero), and \(T_2\) the sum of two largest values in two different actual named positions (pad zero). Then the scaled residual before weighted edges is at most
\[
R_3=T_2(h^+)+2\max h^-+\sum r_i+\max_i(2h_i-r_i)_++T_2((-h-r)_+).
\]
The first \(T_2\) prices the two distinct X tails, which cannot use the same actual mixed head. The last term prices two distinct X heads using different mixed sources. The C extra net amount is on a positive \(h_i\) sender whereas the X extras use negative \(h_i\); neither can bill the same row for a nonzero extra. Keep the same named path in all tapes. Set \(P_3\) to five times the actual potential range plus its second-extrema range; no prescribed endpoint is required. The reserve is at least \(28Z-P_3-6R_3\).

All coefficients use the common factorial insertion identity. Freeze real anchors/focals, and insert \(m\) equal remaining intervals \(I\) with \(\prod n_g!(\sum_{I}(n_g+1))^{\overline m}\); fixed-to-band signed comparisons use the same weighted ranks. A distinct focal slot \(g\) adds factor \(n_g+1\), and the next focal slot \(h\) sees \(n_h+1+[g=h]\). Use the entire real interval, including its true optional private slots, before taking any signed extremes. Equal-window exchange cancels only sign, not weight.

## Actual grouped envelopes

With B=11, L=21 or genuinely unique31, A=12, T=13, R=B/A/T, K=22, the groups are right0=(three right-only, at least one B), oneB=(L,B,R), oneNoB=(L,A,A or T), two=(L,L,R), hybB=(K,B or L,B), hybBR=(K,B,A or T), hybLR=(K,L,A or T). Genuine K stays one interval. This partition uses the per-side bearing capacity two and unique full-depth types, not a path list. For family 33 only split the two-left row into actual right depth 1,2,3; otherwise a lower reserve from a different right window would be used to pay the wrong actual cross expenses.

Index a family by \(ba\). Separation is the first tape. Each compact row gives the whole-cut conservative reserve followed by the separated and crossed signed lower coefficients in tape order. A true cut pays only crossed sources it actually contains; using all negative caps proves every cut. The coefficient envelopes follow the same actual insertion rule on these bands and do not decide original-key or original-path signs by search.

**Family 11.** LLLLUUUU, LLLULUUU.

```
right0 109312 109312,4648
oneB 115248 115248,5096
oneNoB 139532 139532,9176
two 127584 127584,6796
hybB 121184 121184,5096
hybBR 130952 130952,6092
hybLR 147132 147132,9568
```

**Family 12.** LLLLUUUU, LLLULUUU, LLULLUUU.

```
right0 142548 142876,4132,-328
oneB 159576 160248,5820,-672
oneNoB 198486 198556,15818,-70
two 187720 189216,8280,-1496
hybB 161536 162096,5984,-560
hybBR 179042 179392,8972,-350
hybLR 220870 221764,20132,-894
```

**Family 13.** LLLLUUUU, LLLULUUU, LLULLUUU, LULLLUUU.

```
right0 164232 165544,1288,-984,-328
oneB 192756 197196,3120,-3540,-900
oneNoB 236874 240082,15190,-2538,-670
two 219516 232004,2968,-10428,-2060
hybB 199920 204920,6158,-4514,-486
hybBR 224604 227756,8720,-2574,-578
hybLR 278866 290122,20306,-9426,-1830
```

**Family 21.** LLLLUUUU, LLLULUUU, LLLUULUU.

```
right0 129892 129892,5968,700
oneB 135984 135984,6948,496
oneNoB 174968 174968,14044,1636
two 149904 149904,9508,1422
hybB 143824 143824,7120,1960
hybBR 161576 161576,9448,2080
hybLR 181872 181872,16392,2262
```

**Family 22.** LLLLUUUU, LLLULUUU, LLLUULUU, LLULLUUU, LLULULUU, LLUULLUU.

```
right0 144440 152584,-1980,-3474,-1652,-1038,0
oneB 164434 173384,1508,-4524,-3004,-1422,0
oneNoB 252360 258576,14208,-2928,-758,-2238,-292
two 194796 209944,2264,-4656,-5684,-3948,-860
hybB 168514 177256,696,-1392,-5400,-1950,0
hybBR 200202 208984,4164,-4356,-2702,-1724,0
hybLR 274596 287148,17196,-3060,-3276,-4604,-1612
```

**Family 23.** LLLLUUUU, LLLULUUU, LLLUULUU, LLULLUUU, LLULULUU, LLUULLUU, LULLLUUU, LULLULUU, LULULLUU, LUULLLUU.

```
right0 138500 175756,-14848,-11648,-4956,-3114,0,-1652,-1038,0,0
oneB 147346 194328,-16122,-12294,-10968,-3894,0,-2800,-904,0,0
oneNoB 259718 295336,4224,-13502,-6894,-8190,-2142,-2426,-1986,-478,0
two 147580 223596,-14664,-16896,-21812,-12036,-3572,-4772,-1848,-416,0
hybB 174344 220092,-11682,-7874,-17674,-5254,0,-2454,-810,0,0
hybBR 219766 262338,-10026,-13846,-10062,-4866,0,-2498,-1274,0,0
hybLR 276394 342878,-22,-17558,-18998,-14934,-6614,-4614,-2690,-1054,0
```

**Family 31.** LLLLUUUU, LLLULUUU, LLLUULUU, LLLUUULU.

```
right0 138952 139720,6256,140,-768
oneB 146848 148536,8268,-832,-856
oneNoB 201020 203132,13388,-332,-1780
two 166176 166176,11636,358,64
hybB 160876 160876,7988,2920,1680
hybBR 184642 184814,10666,1900,-172
hybLR 214630 215514,17118,654,-884
```

**Family 32.** LLLLUUUU, LLLULUUU, LLLUULUU, LLLUUULU, LLULLUUU, LLULULUU, LLULUULU, LLUULLUU, LLUULULU, LLUUULLU.

```
right0 125284 159292,-9332,-10966,-7066,-3272,-2310,-1062,0,0,0
oneB 141022 178720,-5900,-12378,-8124,-6144,-3164,-1988,0,0,0
oneNoB 214780 256716,3672,-14034,-10454,-5318,-6054,-3286,-1760,-1030,0
two 153670 215156,-3752,-15252,-9156,-11764,-9886,-5916,-2980,-1920,-860
hybB 171554 196048,-3984,-3468,-1226,-9972,-3886,-1958,0,0,0
hybBR 196418 232528,-2514,-12384,-9030,-6094,-3930,-2158,0,0,0
hybLR 237054 304824,4272,-15948,-11466,-11232,-11588,-7118,-5428,-3634,-1356
```

**Family 33.** LLLLUUUU, LLLULUUU, LLLUULUU, LLLUUULU, LLULLUUU, LLULULUU, LLULUULU, LLUULLUU, LLUULULU, LLUUULLU, LULLLUUU, LULLULUU, LULLUULU, LULULLUU, LULULULU, LULUULLU, LUULLLUU, LUULLULU, LUULULLU, LUUULLLU.

```
right0 71544 177784,-33104,-29904,-16656,-9816,-6930,-3186,0,0,0,-3272,-2310,-1062,0,0,0,0,0,0,0
oneB 63198 191460,-38184,-28422,-18552,-20436,-9060,-5220,0,0,0,-5124,-2084,-1180,0,0,0,0,0,0,0
oneNoB 124440 283344,-26036,-39042,-23642,-20430,-19494,-8442,-6354,-2454,0,-5354,-4362,-1838,-1106,-350,0,0,0,0,0
hybB 117704 219500,-27816,-16218,-6450,-29970,-10118,-4882,0,0,0,-4206,-1530,-606,0,0,0,0,0,0,0
hybBR 121328 255948,-33292,-32484,-21220,-20286,-11682,-6138,0,0,0,-5074,-2958,-1486,0,0,0,0,0,0,0
hybLR 52488 315456,-32356,-47230,-30682,-43146,-35446,-19678,-16946,-10266,-4958,-8646,-6226,-3058,-2498,-1226,-606,0,0,0,0
two1 110324 215188,-32296,-14560,-7280,-30120,-9608,-4804,0,0,0,-4396,-1200,-600,0,0,0,0,0,0,0
two2 57156 253900,-39564,-41568,-15976,-40436,-25896,-9500,-8512,-2584,0,-6940,-3588,-1188,-796,-196,0,0,0,0,0
two3 105088 317864,-30640,-34712,-25592,-43260,-27208,-16456,-8360,-5928,-3572,-8380,-4248,-2400,-1016,-600,-404,0,0,0,0
```

The common conservative reserve is **52,488**, attained by the conservative family 33 / hybLR envelope; 57,156 is the separate family 33 / two2 bound. Independent recomputation agrees with the grouped reserves. The path price is symbolic, but the coefficient bounds here still take finite minima over literal mixed-window types within each band. This is a structured finite guard, not a paper-grade replacement until those minima are controlled by structural inequalities. No new original keys are credited here.


## Paper replacement for family 11: two named 10 anchors and one true 01

Fix a named path with weights \(5,6,6,6,5\), two distinct real \(10\) labels \(X_1,X_2\), one \(C=01\), and three named mixed windows with \(a,b\ge1,\ a+b\le4\). The anchors force \(L_3<U_1\) and \(L_4<U_2\), so the only possible tapes are separation and \(LLLULUUU\). Every real cut keeps separation. The fourth gap changes from \((l,u)=(4,0)\) to \((3,1)\), and both permit all three actual mixed labels there. Their supports on the two tapes coincide, each containing the shared core gaps \(3,4,5\), and each has at most two exterior shell slots. The \(X\) supports change from \(\{3,4\}\) to \(\{3\}\) and \(C\) from \(\{4,5\}\) to \(\{5\}\).

Use independent exponential gap variables with mean one: \(E\prod Y_g^{m_g}=\prod m_g!\), preserving exactly the true-slot weight. Conditional samples in a shared gap are uniform and have zero mean comparison sign. Let \(x,y,z\) denote the core variables and \(S=x+y+z\). The pure anchor factors are \(G_s=(x+y)^2(y+z)\) in separation and \(G_x=x^2z\) in the crossed tape; their expectations are 18 and 2. A homogeneous tilt by \(G\) makes \(S\) Gamma of shape six without coupling it to the core proportions. If \(k\) of the mixed labels use their actual shells, then the other \(3-k\) add only the factor \(S^{3-k}\). The two tapes share all shell supports and therefore \(Z_s=9Z_x\) and the same distribution of \(k\).

After removing the factor \(E G\), the mass at \(k=0\) is \(6\cdot7\cdot8=336\). At \(k=1,2,3\), the mass is at most \(3\cdot2\cdot6\cdot7=252,\ 3(4+2)\cdot6=108,\ 8+3\cdot4+4=24\), respectively. The last two use the exact same-gap collision expansion on at most two slots per label: add one for each equal pair and two for an equal triple. Summing these bounds with the sign of \(k-3/4\) gives \(E k\le3/4\), from \(-252+63+135+54=0\).

The directed kernel is forward minus backward. Write \(B\) for any actual mixed label that lands in the core. The core signs \(X\to B,B\to C,X\to C\) are \(2/9,8/27,5/9\) in separation and \(1/2,2/3,1\) in the crossed tape. In separation the first two are \(E(G_sz)/(6EG_s)=24/108\) and \(E(G_s x)/(6EG_s)=32/108\); the third is \(1-E[(x+y)y^2]/18=1-8/18\). In the crossed tape the first two are \(1-E(G_x x)/12=1-6/12\) and \(1-E(G_xz)/12=1-4/12\); the third is deterministic. These formulas use the same proportions even if more mixed labels land in the core. Equal conditional core types have zero sign. Using forward potentials \((0,2/9,5/9)\) and \((0,1/2,1)\) leaves only the positive residual \(C\to B\) of \(1/27\) in separation and \(B\to C\) of \(1/6\) crossed; each is used at most once by the actual path. For every core segment the weighted potential difference is at most six times its range: decompose the real weights into five on all edges plus one on a single consecutive subpath.

A shell segment of \(q\) labels touching a path endpoint costs at most \(6q\), since it has at most \(q\) involved edges. An internal shell segment costs at most \(6q-5\). If its two shell ends are on the same side their connecting core-edge signs cancel up to weight one. If the shell ends go left to right both connecting edges are negative. If they go right to left there is a genuine reverse shell step, saving at least eleven against the trivial edge-wise upper bound. Let \(I\) be the number of internal shell segments, so that there are \(I+1\) core segments; \(I\le\min(k,5-k)\le2\). The same inequality before expectation gives
\[
 H_s/Z_s\le 6E k+10/3+2/9\le145/18,\qquad
 H_x/Z_x\le 6E k+6+1+2\le27/2.
\]
Here in separation \(I(10/3-5)\le0\); in the crossed tape \(I(6-5)\le2\). The separator alone has balance at least \(23Z_s/6>0\), and the fixed-path two-tape balance is at least \((23/6)Z_s-(25/2)Z_x=22Z_x>0\). Physical reflection preserves the same named comparison after reversing the path. This proof removes every window-type sign check for family 11 only; the other eight families in this note still have their finite guards.


## Audited paper migration: C04,10,20 with three right-only mixed windows

Independent audit passed for the exact path inequalities and the five core and shell moments of this separate right-only subfamily; any source credit is accounted for only after the exact anti-join. Fix one named path with weights \(5,6,6,6,5\). The three mixed windows consist of 11, a possible further 11 or 12, and a possible 11,12,13, with at most two right-bearing increments and a unique true 13. Real 10 forces the five true tapes \(LLLLUUUU, LLLULUUU, LLLUULUU, LLLUUULU, LLLUUUUL\); a real cut chooses a prefix. Keep actual supports in each. Use the true 11 support as the common core, split 04 by its real core/outer positions, and condition on the number \(k\in\{0,1,2\}\) of mixed names in the true right shell. Both pure-left labels precede the right shell. The core and shell factorial measures factor in this conditional law. All the following numbers refer to unnormalized true mass.

Write \(m=3-k\), \(d=3\) for the first two tapes and \(d=2\) thereafter; \(N=m+d\). Let \(Y=20,X=10,B\) be a core 11-type mixed name, \(C=04\) when in the core. The normalized core signs are obtained by dividing the indicated moments by their same-row \(Z\); \(t=N+2\) when C is in, \(N+1\) otherwise:
\[
\begin{array}{c|rrrrrrr}
 & Z&YX&YB&XB&YC&XC&BC\\
s,Cin&75+54t&75&75+12t&21+12t&75+30t&45+30t&21+16t\\
s,Cout&20+15t&20&20+3t&5+3t&&&\\
j1,Cin&15+6t&15&15+3t&9+3t&Z&Z&9+4t\\
j1,Cout&10+5t&10&10+2t&5+2t&&&\\
j\ge2,Cout&6+4t&6&6+t&2+t&&&
\end{array}
\]
To restore actual core mass multiply by \(d^{\overline m}\) times respectively \(N(N+1)/180,N/30,N(N+1)/180,N/30,N/12\). These formulas use normalized Gamma expectations in the shared core, with an independent mean-one private left exponential. Let \(x,y,z\) be the core gaps, \(u\) the independent left gap. The real anchor tilts are \((u+x+y)(x+y)(y+z),(u+x+y)(x+y),(u+x)xz,(u+x)x,(u+x)x\) in table order (omit \(z\) in dimension 2). If \(S\) is core total under the \(S^m\) tilt, the common moment is \(\mathbb E_m(\prod y_i^{a_i}/S^b)=(\prod a_i!)(m+d)^{\overline{\sum a_i-b}}/d^{\overline{\sum a_i}}\). Comparisons in a common slot are averaged to zero, never removed from mass.

For core potential use the actual Y-relative signs or, on \(j1,Cin\), the C-relative signs. Write \(R,R_2,r\) for full range, second range, and sum-of-actual-positive-residual bound (a tail can only have one successor). Respectively the bounds are \((2/3,1/5,1/6),(3/8,1/5,1/19),(1,3/8,1/2),(4/7,1/3,1/7),(5/11,1/5,1/11)\). In the second row at \(k=1\) use \(R+r=43/110\), fourth row at \(k=0\) use \(29/45\); final row at \(k=0,1\) use \(7/15,1/2\). For all Cout rows only \(X\to B\) is a positive residual, with exact numerator \(5,5,2\) respectively. For separation Cin only \(X\to B,X\to C,B\to C\) may be positive, and the two X tails mean the same actual tail, so \(r\le(45+\max(0,21-2t))/Z\). For j1 Cin only \(Y\to X,Y\to B,X\to B\) may be positive; the first two share one actual tail, giving \(r\le(12+2t)/Z\).

There are \(l=k+[Cout]\) actual shell labels. Across core/shell every real edge sign is deterministic. The net forward crossing score is at most 6 from core start to shell finish, reduced to 5 if the last run is one shell label. With same-side ends it is at most 1 (only the end weights differ), and from shell to core it is at most −4. Two disjoint nontrivial core chain segments have distinct actual endpoints. Decompose each segment weight into weight five on its whole path and weight one on the consecutive subpath of unpenalized edges. In each of these two sums, the four endpoints (when both subpaths are nonempty) are distinct across the segments, so the total directed difference is at most \(R+R_2\). Their joint potential cost is at most \(6(R+R_2)\). Even with three core chain segments there are at most two nontrivial ones when \(l=2\), and at most one when \(l=3\). Let \(s\) be the two-shell comparison bound; three contiguous shells use the common path bound \(s_3=\max(K_{12}+K_{23},K_{13})\) for their actual ordered-type signs (also bounds any single internal shell edge). Then conditional path score upper bounds for \(l=0,1,2,3\) are respectively
\[
 5R+R_2+6r,\quad
 \max(5+6R,1+6(R+R_2))+6r,\quad
 \max(6+6R+5s,5+6(R+R_2),1+6(R+R_2)+6s)+6r,\quad
 6+6(R+r+s_3).
\]
The first is endpoint telescoping; for \(l=2\) the alternatives distinguish a two-shell suffix, singleton shell ends/runs, or a two-shell internal run. In a two-shell suffix the real shell edge is the last edge of the full path, weight five; an internal two-shell edge may have weight six, but that alternative has same-side endpoints or lower net crossover, so its crossover cap is one. A singleton final shell contributes a weight-five crossing rather than a shell edge.

For separated or first cross Cin, \(s\le1/3\); for Cout, \(s\le1/2\) on these two tapes, \(s\le5/7\) on j2 and \(s\le1\) later. The three-shell bounds are \(8/15,8/15,8/11,4/3,4/3\). To verify the shell moments, actual 12,13,Cout supports are \([6],[6,7],[6,8]\) on the first two; \([5,6],[5,7],[6,8]\) on j2; \([5],[5,7],[7,8]\) on j3; \([5],[5,6],[8]\) on j4. For any actual three shell sets \(I,J,K\), the mass is \(|I||J||K|+|I\cap J||K|+|I\cap K||J|+|J\cap K||I|+2|I\cap J\cap K|\); the sign for \(I\to J\) is \(\Lambda(I,J)|K|+\Lambda(I\cap K,J)+\Lambda(I,J\cap K)\), with \(\Lambda\) the difference in the two strict ordered counts. With two shell names simply remove K and its terms. Nested maximum supports can upper bound mass debits only; they do not replace the actual signs. Two 13 labels are impossible.

Substitution gives score upper bounds in order \(k=0,1,2\): separation Cin \((5,10,13)\), Cout \((8,11,12)\); j1 Cin \((9,14,17)\), Cout \((9,13,14)\); j2 Cout \((8,13,14)\); j3 or j4 Cout \((8,14,18)\). True mass bounds in the same order are \((7098,2718,399),(4500,2640,570),(882,342,51),(1620,960,210),(900,936,363),(600,468,99),(300,156,33)\). All mass numbers for \(k=0\) are exact; for negative states \(k>0\) use the maximum true shell support combination available under uniqueness of 13. The separation reserve is at least 82,689. The four optional cross-debts are at most 19,461,15,378,9126,3042 (positive states may be ignored). Thus the whole true prefix balance is at least 35,682. The finite arithmetic consists of the five low-degree core formulas and the elementary two/three-body shell moments, not the old 165 signed support atoms. Only the actual right-only role is covered by this argument.


**One-left migration boundary (local identity only).** Across the five 10-gated tapes the pure 20 may use gap 2 outside the common 11 core. If the same named 20 is already there, the left shell of actual 21 has insertion mass 2 and directed sign zero against 20. In actual 31 the left shell uses gaps 1 and 2, so the mass is 3 and the directed sign 31-before-20 is 1/3; the only forward unit is gap 1 and the two tied units cancel. If 20 stays in the core, these respective masses are 1 and 2, with deterministic forward sign. These local factors do not by themselves prove the one-left path inequalities. Keep this state in the same core/shell account rather than reusing a right-only bound.


For a later three-group version, deterministic inter-group edge signs have a useful exact accounting identity. Index the left shell, shared core and right shell by \(0,1,2\). Along a fixed named path with first and last groups \(s,t\), the sum of unweighted *inter-group* signs is
\[
 t-s+N_{2\to0}-N_{0\to2}.
\]
It follows by telescoping ordinary group differences: the only disagreements with the sign are direct jumps between the two extreme groups. Since a direct \(2\to0\) edge has one distinct right source and one distinct left destination, \(N_{2\to0}\le\min(n_2-[t=2],n_0-[s=0])\). For the fixed weights \(5,6,6,6,5\), multiply the displayed sign sum by six and subtract exactly the sign of each actual end edge if that edge crosses groups. Same-group edges stay in their own conditional true signed moment; this is not an independent upper budget for each group's extreme. The identity gives a candidate extension for one left-bearing mix, but no extra source credit here.


## Audited two-sided shell: C04,10,20, two named 11, and real 21/31

Use the same true five tapes and actual paths as the audited C04 right-only result. Partition the genuine named \(L=21/31\) into its actual true 11 core support and its private left shell (one or two real gaps). The first state is just the \(k=0\) right-only family with three named core 11 labels. It has separated reserve at least \(13\cdot7098+4\cdot4500=110274\); every crossed \(k=0\) state has path score at most \(9Z\) and is nonnegative. The extension to a true left shell is disjoint from that baseline. Keep \(Y=20,X=10,C=04\). Conditional on L using its private shell, the pair \((L,Y)\) when both are in the shell has true mass at most 3 and true directed \(L\to Y\) sign between 0 and \(1/3\) as above; when Y stays in the core the lone left name has mass at most 2. All other factors retain the same labels and path.

**Shell mass.** In separation and its first cross, the core has \(d=3\) independent gap variables, \(x,y,z\); thereafter \(d=2\). Their total is \(S\); the two named 11s give \(S^2\). The true core support length of \(X\), and of \(Y\) when Y occupies that core, is \(X_0=x+y\) in separation and \(X_0=x\) otherwise. When C is in the core its true support length is \(K=y+z\) in separation and \(K=z\) in the first cross; it cannot be in core on the deeper tapes. Thus the other core weight is \(G=X_0^{1+[Y\ in]}K^{[C\ in]}\). If its degree is \(a\), then the conditional mass from the core is \(E G(d+a)(d+a+1)\) by the Gamma total separate from proportions. C outside the core has three, three, three, two, one real slots on the five tapes and is independent of the left support. Multiplying these exact masses by the left-shell bounds above gives, for the whole set of crossing tapes (whether retained or not):
\[
\begin{array}{c|r}
\text{left-shell state}&\text{mass at most}\\\hline
\text{sep, C in, Y in}&1512\\
\text{sep, C in, Y out}&450\\
\text{first cross, C in, Y in}&168\\
\text{first cross, C in, Y out}&90\\
\text{sep, C out, Y in}&1080\\
\text{all cross, C out, Y in}&840\\
\text{all, C out, Y out}&756
\end{array}
\]
For instance sep \(C,Y\) in gives \(E[(x+y)^2(y+z)]=18\), \(d+a=6\), so mass \(18\cdot6\cdot7\cdot2=1512\). All entries are actual 31-shell weights (and upper bounds for 21); they sum to 4896 (in particular no more than 5390, as in the earlier conservative estimate).

**One score bound for all shell states.** Condition on the shell roles without choosing endpoints. The within-core comparison signs depend only on the core proportions and remain unchanged by the \(S^2\) factor. For C in and Y in: the signed entries X→B,B→C,X→C are \(2/9,8/27,5/9\) in separation and \(1/2,2/3,1\) in the first cross, as in the earlier three-slot proof. Use the respective potentials \(0,2/9,5/9\) and \(0,1/2,1\) for the X/Y, B, C groups. The unique positive residual costs at most \(6/27\) or 1, because C supplies or receives it just once. A sole left name at the true path endpoint has a single crossing of weight at most five, and internal left gives a crossing difference at most one. Two nontrivial core runs use different actual endpoints, and hence at most six times full range plus second range. This yields score at most 10 and 12 respectively.

If C in but Y out, the within-core signs are \(7/25,7/25,3/5\) in separation (tilt \((x+y)(y+z)\); its expectation 5, x and z moments 7, total shape 5), then \(3/5,3/5,1\) in the first cross (tilt \(xz\)). Use the potentials \(0,7/25,3/5\) and \(0,1/2,1\); the residual bound is at most \(6/25\) or \(6/5\). For the first-cross potential, the two potentially positive X→B,B→C edges contribute \(1/10\) each, and the actual path can have at most one of each. There are two B's, so the second range is zero; across two core runs the cost is at most \(6R\). Two true left shell names can use at most one left-shell edge of absolute sign \(1/3\), and inter-group signs cost at most six using real 5/6 weights. This gives a bound at most 12 or 16.

If C out and Y in, the core consists of two X-like and two B names, with exact range \(p=1/5,2/5,1/4\) in separation, first cross, and deeper tapes, from the conditional outside-X proportion under \(X_0^2\). It has no residual, hence at most \(12p\) for at most two nontrivial core runs. Left L and right C are then singleton extremes. If the actual path goes from L to C, no extreme reverse is possible and both true end edges cross forward; cost at most ten. Otherwise the unweighted cross sign is at most one by \(t-s+N_{2\to0}-N_{0\to2}\): if the extreme reverse actually occurs, the singleton extremes cannot be start L or end C. End corrections add at most two, so cross cost at most eight. This yields score at most 13 separation or 15 crossing.

If C and Y are out, the core has actual X,B,B, with exact range \(1/4,1/2,1/3\) under tilt \(X_0\); there is at most one nontrivial core run, so its cost is at most three. Both true left names together cost at most two on the one internal left edge. If the path ends at singleton C, the unweighted crossing sum is at most two, and the last edge is truly forward; a path starting left is at most 11 for crossings, and other starts at most six. If the path does not end at C, the only potential unweighted crossing sum of at least two needs left start, core end, and actual extreme reverse; this reverse enters the other true left name, so the two lefts cannot be consecutive and there is no left internal cost. The first edge then really crosses forward; the last correction increases by at most one, giving at most 12 across all groups and three within core. In all other cases unweighted cross is at most one, true end correction at most two, and left charge at most two. Uniform score bound 16 follows. The pair-sign values in all these cases follow from the same Gamma total/shape computation; neither a price chosen per true window nor an actual cut sign evaluation is needed.

Thus in every genuine cut the possible added left-shell debt is at most \(20\cdot4896=97920\), since \(28-3\cdot16=-20\), while the disjoint base retains at least 110274. Net reserve is at least 12,354. Independent audit reproduced the Gamma masses and the fixed-path inter-group sign and endpoint inequalities. This result covers only true \(C04,10,20,11,11,L21/31\) and its physical dual, not the additional right-bearing mixtures.


**Exact extreme case of three-group crossing (two names in each group).** The unweighted signed crossing total is at most three. If it is three, the path starts in 0, ends in 2, makes exactly one direct 2→0 step and no direct 0→2 step: this follows from the distinct-source/destination bound. Split the path at that reverse step. Each piece now starts in 0 and ends in 2, and each must use an intermediate 1 because direct 0→2 is forbidden. The two pieces exhaust the six labels, forcing 012012. Both true end comparisons cross forward, reducing weight-six crossing from 18 to 16, and there is no same-group edge. The lower crossing cases still require their real conditional within-group moments. This isolates the possible double-shell extremal topology without a full path scan, but does not itself establish the (11,12) or (11,13) C04 migration.


## Audited actual right 12 with one real left 21/31 and 11

Take actual \(04,10,20,11,12,L21/31\), the same five real tapes and fixed named path. The two mixed labels 12 and L independently have a core or an actual shell, yielding four disjoint events. The core-core reserve is at least 110274, as in the preceding small-family proof. Left-only debt is bounded by that same small-family conditional tail as follows: multiply the seven masses \(1512,450,168,90,1080,840,756\) by \(2,8,8,20,11,17,20\) respectively, using their true score bounds. The total is 51048. There is no other use of any of these events.

If the actual 12 alone is out, while L stays on the genuine 11 support, the old single-right-shell score bound applies with two mixed core labels. In order sep Cin/Cout, first cross Cin/Cout, then three deeper Cout states, the masses are \(906,880,114,320,364,104,52\); per-unit debt caps are \(2,5,14,11,11,14,14\). Their sum is 17516. For both real mixed names out, the exact mass upper table (true 31; 21 supports are smaller) in order \((C\mathrm{in},Y\mathrm{in}),(C\mathrm{in},Y\mathrm{out}),(C\mathrm{out},Y\mathrm{in}),(C\mathrm{out},Y\mathrm{out})\) is
\[
(216,75,240,96),\ (24,15,80,48),\ (0,0,112,63),\
(0,0,32,18),\ (0,0,16,9).
\]
Its sum is 1044. To obtain both right-related tables, the genuine 12 shell supports in tape order are \(\{6\},\{6\},\{5,6\},\{5\},\{5\}\); \(C\)-out has supports \(\{6,7,8\},\{6,7,8\},\{6,7,8\},\{7,8\},\{8\}\). When C is out, multiply by the linear product plus intersection of these right supports, \(4,4,7,2,1\) (same-slot factorial retained); C in gives only the 12 shell length. The actual left pair mass is at most three when Y is out and L uses its shell, left singleton at most two when Y in, and no left increment when L is in. Use the preceding core Gamma tilt \(G\), through the moment \(E[G S^m]=E[G](d+\deg G)^{\overline m}\), where \(m=2\) or 1 genuine mixed labels in the core. This computes the displayed masses without a complete-window sign test.

For both mixed names out, one common upper score 22 suffices:
- With C,Y both in, group sizes left/core/right are \(1,4,1\). Cross cost at most 10 by the singleton argument above. Same-core signs and available ranges are unchanged by having one instead of two mixed B labels: max core score at most \(6(5/9+2/9)+6/27\) in separation, and \(6(1+1/2)+1=10\) in the first cross.
- With C in and Y out, sizes \(2,3,1\). The earlier one-right-singleton argument gives inter-group plus actual left edge cost at most 13 (the true left sign has absolute value at most \(1/3\)). There is at most one nontrivial core run, with cost at most \(6+6/5\).
- With C out and Y in, sizes \(1,3,2\). Reflect the inter-group argument for one singleton and one size-two shell: with start left and finish right the net cross charge is at most 11, and the true right edge costs at most 6. With another endpoint achieving unweighted cross score 2 it must be core→right with an actual right-to-left jump, so there cannot be a right internal edge and the weighted crossing cost is at most 12. All other endpoint regimes have unweighted cost at most one and weighted cross at most eight. Inter-group plus right edge is at most 17. There is at most one nontrivial core run, with exact potential range at most \(2/5\), costing at most \(12/5\).
- With C,Y both out, group sizes are \(2,2,2\). Left internal cost at most 2, right at most 6, core at most 3. Unweighted crossing \(N\le1\) gives total at most \(8+2+6+3=19\). At \(N=3\) the unique ordered group word \(012012\) has true weighted score 16 and no internal edge, as proved above. At \(N=2\) with actual endpoints \(0,2\) the weighted crossing is at most 12. If all three internal group edges occur, the word is \(001122\), with the actual two shell edges weighted five and the core at most three, giving \(12+5/3+5+3<22\). If at most two group edges occur the internal score is at most \(6+3\). At endpoints \(0,1\), \(N=2\) forces one actual right-to-left jump into the other genuine left label, no left internal edge, and a true first edge crossing forward; weighted cross at most 12. The \(1,2\) case is reflected, with no right internal edge. The apparent \(1,1\) case would require two right-to-left and no left-to-right jumps with the four shell points consecutive; ordering \(2020\) contradicts that last requirement. Other endpoints cannot reach two by the true distinct-source/destination bound.

Every cut thus has reserve at least \(110274-51048-17516-(3\cdot22-28)1044=2038>0\). Independent true-slot mass recomputation and the fixed-path endpoint audit agree. No bound on the corresponding 13 shell is claimed. Physical reflection carries the true labels, path and cuts.


## Audited actual right 13 with real left 21/31 and 11

Take actual \(04,10,20,11,13,L21/31\). Keep the four disjoint real shell events as in the preceding proof and one actual six-name path. Condition its two regimes by whether the actual terminal label is \(C=04\). Do not assume the terminal label changes with tape, and do not borrow a surplus from an optional crossed tape.

**Compulsory core-core separation reserve.** In the C-in part of the core-core event, split the native \(Y=20\) into its true in/out state. The consecutive common core has gaps \(x,y,z\) and the two tilt factors are \((x+y)^2(y+z)\) and \((x+y)(y+z)\) with expectations 18 and 5. With three mixed-B labels, their exact masses are \(18\cdot6^{\overline3}=6048\), \(5\cdot5^{\overline3}=1050\). In the first state X/Y occupy the common left anchor and C the actual right anchor; use potential range \(5/9\), second range \(2/9\), and only the true C→B residual \(1/27\). The true score is at most \(5(5/9)+2/9+6/27=29/9\). In the second state the core signs are \(7/25,7/25,3/5\); their range \(3/5\), second range zero and lone positive residual \(1/25\). The genuine left Y singleton pays at most five if a path end, at most one if internal; its at most two nontrivial core runs together cost at most \(6(3/5+1/25)\). This yields score at most nine. The C-in reserve is therefore at least \(110880+1050=111930\). The true separation C-out core-core mass 4500 has score at most eight by the old core proof; its reserve is at least 18000. In all cases keep at least **129930** before other shell charges, ignoring any crossed core-core positive surplus. All crossed core-core along the existing proof are already nonnegative.

**Single shell debts.** Left-only is the same conditional truth as in the 12 proof, costing at most 51048. Right-only uses genuine 13 private supports \(\{6,7\},\{6,7\},\{5,6,7\},\{5,6,7\},\{5,6\}\). The true C-out supports are \(\{6,7,8\}\) on the first three, \(\{7,8\}\) on the fourth, and \(\{8\}\) on the fifth. The right factor is the 13 shell size when C in, and \(|R||C|+|R\cap C|\) when C out; the latter gives \(8,8,11,7,2\). The C-out conditional directional right-pair moment is \(q=\Lambda(R,C)/(\lvert R\rvert\lvert C\rvert+\lvert R\cap C\rvert)=(1/4,1/4,5/11,5/7,1)\), keeping its tied mass in the denominator. True Gamma core and actual left cofactors as in the 12 case give paired Cin/Cout masses \((1812,1760),(228,640),(0,572),(0,364),(0,104)\). The existing true single-right-shell caps \((10,11),(14,13),(-,13),(-,14),(-,14)\) yield total debt at most 35500. No fabricated comparisons in any mass state.

**Both real shells occupied.** Exact four-position mass bounds for true 31, in order \((C\mathrm{in},Y\mathrm{in}),(C\mathrm{in},Y\mathrm{out}),(C\mathrm{out},Y\mathrm{in}),(C\mathrm{out},Y\mathrm{out})\), are
\[
 (432,150,480,192),\ (48,30,160,96),\ (0,0,176,99),\
 (0,0,112,63),\ (0,0,32,18).
\]
They sum to 2088. These are the same genuinely disjoint left/core/right packing as in the 12 proof, just using the revised right sizes and intersection. The 22 score bound established there works unchanged (it used at most one for the absolute normalized right-pair sign).

If the true terminal \(t\ne C\), improve **only** separation/core-core/Cout. C then is a genuine right singleton outside the old conditional inner group. When it is not terminal its inter-group score is at most one: if internal its opposite crossing signs cancel up to an actual end-weight unit, and if initial its outgoing crossing is negative. There are at most two true inner runs, paid by distinct-endpoint potential \(6(R+R_2+r)\) in the audited separated Cout state where \((R,R_2,r)\le(3/8,1/5,1/19)\). The score is at most five, saving \(3(8-5)\cdot4500=40500\) **only on the compulsory tape**. The both-out cost is at most \((3\cdot22-28)2088=79344\). Net reserve at least \(129930-51048-35500+40500-79344=4538\).

If the true terminal \(t=C\), use the stronger true-end both-out prices. With C and Y both in, there is one left and one right singleton and C is terminal in core. Inter-group unweighted score is at most one: if the path starts at L it cannot have an extreme reverse, otherwise the endpoint group difference is at most zero. Its true weighted score is at most eight. Same-core potential/residual gives additional at most \(6(5/9+2/9+1/27)\) in separation, ten in the first cross. This gives caps 13,18. With C in and Y out, raw crossing two requires left start and an actual R→left jump into the other left point, so no internal left edge; the true first edge is a forward crossing. Inter plus actual left cost at most 12 (raw at most one would cost at most \(8+2\)). The sole possible nontrivial core run is bounded by \(6(3/5+1/25)\) or \(6(1+1/5)\), giving caps 16,20.

With C out, Y in, the core is three labels with potential range \(p=1/5,2/5,1/4\) in sep, first cross and later. If the actual other right shell 13 is immediately before the actual terminal C, there is no extreme reverse. The cross charge is at most 11 if the path starts in the singleton left (the first edge crosses positively), at most seven otherwise. Then pay the true final edge \(5q\). If the two rights are not adjacent, there is no such edge, and cross charge at most 12: unweighted at most two and the true final edge crosses positively. Thus total \(\max(11+5q,12)+6p\) gives ceilings \(14,15,15,17,18\). With C,Y both out, core has two points with true potential range \(p=1/4,1/2,1/3\). The extremal crossings word 012012 gives exactly 16 and no inside edge. For other words with no right internal edge, terminal crossing is positive and inter plus internal at most \(12+2+6p\). If actual 13 is penultimate, there is no extreme reverse; the right cost is \(5q\). If start is not left, total at most \(7+2+6p+5q\). If start is left, inter cost at most 12; either at most one of the true left and core internal edges occurs, or the left internal edge is the true first one and costs at most \(5/3\). Hence total at most \(12+5q+\max(2,6p,5/3+6p)\). These give ceilings \(17,18,18,20,21\). All of these are explicit boundings of the same fixed-path state, not an alternative endpoint selection.

The t=C both-shell debt from its four regime ceilings and true mass table is 37932. Its all-cut reserve is at least \(129930-51048-35500-37932=5450\). In either actual endpoint orientation there is strict positive reserve (uniform 4538). This audit uses named true slot factors and the single extremal crossing pattern, not a finite check of old original window or path signs. Physical reflection keeps the exact named weighted comparison.
