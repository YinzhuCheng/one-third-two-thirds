# One true center, two same-wing pure windows, three mixed windows

**Scope.** Six labeled windows with types \(00,a0,b0,I,J,K\), \(1\le a,b\le4\), and mixed \(I,J,K\) of total depth at most four. Repeated types are permitted. Use every original fixed path with weights \(5,6,6,6,5\). Reflect both wings and reverse the path for the two-right-pure case. The \(00\) window imposes separation, hence there is no additional interleaved order to score. No D9 type multiplicity filter is needed in the inequality.

**Result:** \(H/Z\le324/35\), equivalently \(28Z-3H\ge8Z/35\). The signed proof below is independent of the source-key join.

## True moments and the common reservoir

Use independent unit-rate exponential lengths for the nine gaps; monomial moments recover the actual products of same-gap factorials. Let \(z\) be central, \(x\) nearest left and \(y\) nearest right. For a pair of active nonanchor labels write \(K(s,t)\) for their bilinear two-slot moment under the other four true factors. Replacing a gap by one included in every remaining factor that contains the old gap is monotone; replacing it by a gap with \(r\) fixed powers gains a factor at least \(r+1\) if the old gap has no other fixed power. This follows by fixing the sum of the two lengths and integrating each nonnegative monomial against the uniform split of the sum. The central label gives the first fixed power at \(z\).

A useful formulation of the closest-gap ratio is the following. Given \(S=z+x+y\) and all farther lengths, each leftover pure-left factor is \(x+z+\text{constant}\) and every leftover mixed factor depends on \(S\), not on the split. For each term \((x+z)^m\) of the pure-left product, uniform simplex integration gives
\[
\frac{\mathbb E[zx(x+z)^m\mid S]}{\mathbb E[zy(x+z)^m\mid S]}=\frac{m+3}{3}.
\]
A fixed farther-slot multiplier does not change the bound. Thus the ratio lies in \([1,4/3]\) if at most one pure label remains, or in \([1,5/3]\) if two remain.

Take the actual \(00\) comparison as the potential \(d_i=M_{i,00}/Z\). The central slot has at least twice any single outer-slot mass. Consequently \(d_P\in[0,2/3]\) for pure labels, and the closest-gap ratio yields \(d_M\in[-1/3,3/7]\) for mixed labels: the left/right totals are between one and three times their respective nearest-slot masses. No potential is assigned to a fictitious anchor.

## Directed residues

With potential subtracted, central events cancel. Shared same-wing residue cancels by swapping the two active labels; left-to-right contributes minus its simultaneous-shell mass and right-to-left contributes plus. All estimates below divide by the same \(Z\).

For \(t=K(D,A)\) between disjoint shell sets of sizes \(r,l\), the same true denominator contains the four distinct blocks \(t,K(D,z),K(z,A),K(z,z)\) of total at least \((1+2/l+2/r+6/(rl))t\). When \(D\) is the farther left private shell and \(A\) is the near left shared shell, \(K(A,A)\ge(l+1)t/r\): the same-gap replacement has its extra collision factor. The two ordered center/shared contributions then give the stronger factor \(1+2/l+(l+5)/r+6/(rl)\ge7\) for \(r+l\le4\).

- **Pure \(\to\) pure:** only the private/shared term remains, at most \(1/7\).
- **Pure \(\to\) mixed:** only a deeper pure-left window can give positive same-wing residue. Of its \(t=K(D,A)\), the true private/right and shared/right terms subtract at least \(3t/(4l)\) and \(3t/(4r)\), respectively, by the one-pure nearest-gap ratio and monotone replacement along the left wing. Hence the net is at most \(t/4\), i.e. \(1/28\).
- **Mixed \(\to\) pure:** if the pure window is contained, the generic four-block bound gives at most \(2/9\). Otherwise the main positive amount is \(t=K(B,P_L)\), where \(B\) is the mixed right shell and \(P_L\) is the whole pure-left shell. The actual same-left block contributes at least \(t/|B|\) in the denominator since the nearest left gap is available to all nonanchor windows. Combined with the four distinct blocks the ratio is at most \(1/3\).
- **Mixed \(\to\) mixed:** for nested shells, bound the difference of two private/shared moments by the larger; their respective shell-size sums are at most three. For crossing shells, let \(A,B\) be shared left and right, \(X,Y\) private left and right, and \(C=z+A+B\). From left-deep to right-deep the positive terms \(K(X,A)+K(Y,B)\) each have a factor-five budget from the distinct corresponding central blocks. For the reverse, put \(T=K(X,Y),U=K(X,B),V=K(Y,A)\). If \(|A|+|B|=3\), each private shell is a singleton: actual blocks bound \(Z\ge7T+6U+6V\). If \(|A|+|B|=2\), \(A=x,B=y\); the two-pure ratio and nearest-left dominance give residual at most \(T+2V/5\). The four true blocks \(K(X,Y),K(X,C),K(C,Y),K(C,C)\) give \(Z\ge T+2T+3V+(5/2)T\), sufficient for \(1/5\). These allocations use separate terms of the same expanded window product.

## Path budget without a path table

The true potential contribution is \(D=5(d_1-d_6)+d_2-d_5\). Nonanchor residues, bounding harmless positive weights by 6, cost \(6/7,3/14,2,6/5\) for \(PP,PM,MP,MM\). There are only two pure and three mixed labels.

- Anchor first: \(D\le8/3\), and with at most two \(MP\) edges the residual is at most \(32/5\).
- Anchor last, first label mixed: \(D\le22/7\), residual at most \(28/5\); if there are two \(MP\) edges, the intervening \(PM\) replaces a \(6/5\) charge. Anchor last, first label pure: \(D\le13/3\); at most one \(MP\) and its occurrence requires a \(PM\), so the residual is at most \(24/5\).
- Anchor internal: three nonanchor edges. With no \(MP\) cost at most \(6(2/5+1/7)\) and \(D\le6\). With one \(MP\) and two \(MM\), both nonanchor segments end at pure labels; cost at most \(22/5\), \(D\le13/3\). With one \(MP\) and at most one \(MM\), either there is an \(MPP\) segment (then \(D\le101/21\), cost at most \(142/35\)), or no \(PP\), forcing a \(PM\) (then \(D\le121/21\), cost at most \(239/70\)). With two \(MP\), the path starts mixed. If the third edge is \(MM\), both pure labels end a segment (\(D\le22/7\), cost at most \(26/5\)); if it is \(PM\), \(D\le101/21\), cost at most \(59/14\).

The largest of these bounds is \(6+6(2/5+1/7)=324/35\). Both end-edge discounts enter the exact potential before bounding residues.

## Original-key attachment (independent of signs)

Pinned 48,120-row \(\texttt{models_w6.tsv}\), unpacked SHA-256 \(\texttt{f8b556678f73c9a2cd93c409cf0253f16208f423d4149e369e7772865d92b1ae}\). Select one \(00\), exactly two pure windows on the same wing, and three mixed windows. The 496 matching keys are all q4444. Sequentially remove a conservative superset of old coverage within this selector: prior no-table union 64, centered exactly-one-deep 24, centered two-balanced-mixed 16, directed three-high bounded-wing 12, and the exact earlier long/medium increment 20. Recent opposite-wing, four/five-mixed, and no-anchor increments are structurally disjoint. The 136 excluded keys need not all have been credited.

Independently replayed net: **360 keys**, split 180 on each wing, SHA-256 \(\texttt{eef80163bdcc3168716b6d33983bb2e605339b1d8a583f10812d89a1bdccb7e4}\) for sorted decimal IDs with one newline per ID. No original path signs were read to classify a key. This takes the conservative paper count from 6,317 to **6,677 of 48,120**, without changing the denominator or the whole-width coverage.
