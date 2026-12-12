# Native #1092/#1099: an actual width-four countercontrol to the four-state \(8Q+V\) guard

This refutes the fixed score \(8Q+V\) when the order \(D\prec F\prec G\) is a fixed extension order of three actual successors of \(K_2\), and **does not** assert that their order is an order relation of the poset. All four \(W\) positions are allowed and counted with their genuine full multiplicities. It is not a counterexample to a global balanced pair, to either complete source key, or to a theorem imposing the stronger genuine chain \(D<_{P}F<_{P}G\).

## Fully specified original posets and original comparison

Use either native marked ideal
\[
 (0,0,1,1,7,7,23,39,87,\omega,343),\qquad \omega=183\text{ (#1092) or }247\text{ (#1099)}.
\]
Append, in order at original zero-based indices 11–16, masks
\[
 (11,2059,2047,6175,6175,55487)
\]
for the actual names \(K_1,K_2,W,D,F,G\). Each mask lists all strict predecessors, already transitively closed. The interpretation is explicit: \(K_1\) succeeds \(a,b,v\), \(K_2\) additionally \(K_1\); both are incomparable to \(u\) and the entire roof. \(W\) succeeds the marked ideal and has no other actual predecessor or successor. \(D,F\) are genuine incomparable twins, each succeeding \(K_2\) and the roof root \(r\) (and the four marked roots). \(G\) succeeds both \(D,F\), and also the genuine roof label 7 and its predecessors. In particular \(W\parallel_P D,F,G\). All closure statements can be read off the masks: 55487 is the sum of bits 0,1,2,3,4,5,7,11,12,14,15; 6175 the bits 0,1,2,3,4,11,12. The roof has its true relation \(r<9\) in #1092 and \(6<9\) in #1099.

The degree lists, in native label order, are respectively
\[
 (1,3,4,9,5,9,9,9,9,9,9,9,9,5,8,8,5),\qquad
 (1,3,4,9,5,9,8,9,9,8,9,9,9,5,8,8,5).
\]
Thus both really are D9. The antichain \(\{9,10,D,F\}\) and the four chains
\((a,u,r,6,8,10,W),(b,s,7,9),(v,K_1,K_2,D,G),(F)\)
give exact width four. Comparison directions are the original fixed \(q=[u\prec b],v_0=[v\prec u]\) in a uniform complete extension, with raw \(Q=3N_q-Z,\ V=3N_{v_0}-Z\). No conditional direction or mark is reselected. Here \(b\) is always in its root zero slot because it is an actual predecessor of every roof and exterior name, including both \(K\). \(D,F\) really are twins: each has identical true predecessor and successor sets. Thus the full counts are exactly twice the counts conditional on \(D\prec F\prec G\).

## Reproducible count without a search over linear extensions

Choose the three positions \(\beta_1<\beta_2<\beta_3\) of the roof's right chain \(s,7,9\) in the seven-point roof sequence; fill the remaining positions with \(r,6,8,10\). These are the genuine roof words exactly when \(\beta_3\ge4\) for #1092 or \(\beta_3\ge5\) for #1099, expressing the true cross gate. There are respectively 34 and 31 words. Write \(h\) for the first position not among the \(\beta\)'s, and \(g=\max(h,\beta_2)\). These are the true roof thresholds of \(D,F\) and of \(G\) in the conditional order \(D,F,G\). \(W\)'s true roof gap is 7 in every case.

For a first nonK at actual roof gap \(d\) that is a successor of both K, its exact completion vector \(\mathbf C(d)=(Z_d,N_{q,d},N_{v,d})\) is
\[
 \begin{gathered}
 T_d=\frac{(d+1)(d+2)}2,\quad I_d=\frac{d(d+1)(d+2)}6,\quad U_d=d+2,\\
 Z_d=8T_d+3I_d+3U_d,\quad Q_d=T_d-3U_d,\quad V_d=4T_d-3I_d+6U_d,\\
 N_{q,d}=(Z_d+Q_d)/3,\qquad N_{v,d}=(Z_d+V_d)/3.
 \end{gathered}
\]
These count actual weak K slots \(i\le j\le d\) (their same-gap order is the true chain), summing the retained first-slot value \(i\) and the number of K's in zero; the four-root completion counts are \(8+3i+3U\) with the two inverse excesses \(1-3U\), \(4-3i+6U\). Thus no equal normalized weight on roof words is asserted; these are their actual integer multiplicities.

If \(W\) is first, it and all three other nonK occupy true roof gap7 and their named relative order fixes their positions. The genuine root/K vector for each roof word is \((747,254,210)\): start with the weak pairs on 0,…,7 while both K before W, then add the eight choices of early \(K_1\) with the one same-gap \(K_2\) after W and before D, and finally the one K pair after W in its actual chain order. The three vectors are respectively \((567,192,171),(151,52,35),(29,10,4)\). For the middle case, \((T,\sum i,\sum U)=(8,28,1)\); in the last case the actual first roof count is seven and there is no positive \(u\)-slot. For the other three \(W\) positions the exact respective vectors for one roof word are
\[
 \begin{array}{c|l}
 D,W,F,G&\displaystyle\sum_{d=h}^7\mathbf C(d)\\
 D,F,W,G&\displaystyle\sum_{d=h}^7(8-d)\mathbf C(d)\\
 D,F,G,W&\displaystyle\sum_{d=h}^7\mathbf C(d)\sum_{f=d}^7(8-\max(f,g)).
 \end{array}
\]
These factors are actual weak positions of the earlier successors, followed by \(W\) at 7. The roof-indices condition above and these formulas suffice to reproduce all following integers.

| Native ideal | Actual W order-state with D,F,G fixed | Z | Nq | Nv | \(8Q+V\) |
|---|---|---:|---:|---:|---:|
| #1092 | W,D,F,G | 25398 | 8636 | 7140 | 102 |
| #1092 | D,W,F,G | 57280 | 19050 | 20030 | 1770 |
| #1092 | D,F,W,G | 143732 | 47044 | 55150 | 918 |
| #1092 | D,F,G,W | 288753 | 93649 | 116016 | −3153 |
| #1092 | All four in this D,F,G order | 515163 | 168379 | 198336 | **−363** |
| #1092 | Full original P | 1030326 | 336758 | 396672 | **−726** |
| #1099 | W,D,F,G | 23157 | 7874 | 6510 | 93 |
| #1099 | D,W,F,G | 52300 | 17391 | 18302 | 1590 |
| #1099 | D,F,W,G | 131522 | 43032 | 50536 | 678 |
| #1099 | D,F,G,W | 262671 | 85169 | 105609 | −3156 |
| #1099 | All four in this D,F,G order | 469650 | 153466 | 180957 | **−795** |
| #1099 | Full original P | 939300 | 306932 | 361914 | **−1590** |

The first-three W total is positive in both cases (2790,2361); its actual unused reserve is not enough to pay the last class. It would be invalid either to reuse part of an earlier proof's spent reserve or to assert the positive state sums cure the actual late deficit.

For a true single roof order \(r,s,7,6,9,8,10\), valid in both sources, \(h=1,g=3\). In the same four state order the vectors \((Z,N_q,N_v)\) are \((747,254,210),(1708,567,602),(4382,1428,1708),(9774,3140,4059)\) with signed totals \(3,42,-42,-429\); the combined one-roof amount is **−426**. If also fixing literal gaps \(D,F\) at 1, \(G\) at 3, and \(W\) at 7, the exact \(\mathbf C(1)=(36,10,21)\) yields **−21**. This distinguishes a negative single slot, a negative fixed-roof combination, a negative full D,F,G order class, and the negative complete original P.

## Necessary coefficient window, not a replacement proof

The full #1099 fixture above has \(Q=-18504,\ V=146442\). Any common score \(\lambda Q+V\) intended to be nonnegative on this genuine width-four entrance must therefore satisfy \(\lambda\le24407/3084<8\). There is also a real lower calibration for the same two inverse directions in a previously treated W-first case: append just \(K_1,K_2,W\) with masks (11,2059,511) to #1092. It is D9 and exact width four, with antichain \(\{K_1,W,9,10\}\) and roof chains plus \(v,K_1,K_2\) and \(W\) as a fourth chain. Its actual counts \(Z=64890,N_q=22070,N_v=18480\) give \(Q=1320,V=-9450\), requiring \(\lambda\ge315/44\). This lower fixture can be counted by the same 34 roof words, with real W gaps from \(\max(\operatorname{rank}(7),\operatorname{rank}(8))\) through 7 and the two-K nested slots used above. Thus a universal replacement over these already studied regimes would have the necessary window
\[
 315/44\le\lambda\le24407/3084.
\]
Necessity is not sufficiency, and a different coefficient cannot simply be chosen for each sampled W position.

If we edit this countercontrol to impose the stronger actual \(D<_{P}F<_{P}G\) by making F succeed D, the resulting W-above-roof fixture has width three (roof width two plus at most one point of the actual K-and-successor chain; W is comparable to all roof points). It is therefore not a counterexample to the genuine-chain width-four subproblem. The proof failure here is the stated conditional-order case with real \(D\parallel_P F\), and in both original fixtures \(V>0\): some other fixed comparison already prevents the specified strict \(u\prec v\) direction. No whole-key credit follows.

## Independent countercontrol audit

An independent ideal-frontier count reproduced the actual transitive closures, all twelve counts, fixed-roof totals and the W-first calibration. The bounds on the common coefficient are weak for a nonnegative guard. The pair (u,v) itself is balanced in both upper countercontrols, so this is a limitation of this proposed common weighted inequality and not a counterexample to the balanced-pair assertion.
