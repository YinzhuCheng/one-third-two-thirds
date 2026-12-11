# True 03/20/40: the right-only mixed family, with actual endpoint discounts

Take \(C=03,X=20,Y=40\) with three named right-only mixed labels \(11,12,13\), and use the true D9 capacity, weights \(5,6,6,6,5\) on a fixed named six-label path, actual order-polytope window mass, and its physical dual. The correct edge-weight list is \(5,6,6,6,5\). This proves \(S=28Z-3H\ge1000\) on the full range of genuine cuts.

There are ten exterior tapes and ten cut downsets, as in [the true C03 right-only theorem with Y30](./D9_W6_TRUE_03_20_30_RIGHT_ONLY_TRANSFER_2026-12-11.md). The true relations are \(L_2<U_1,L_4<U_4\); adding the real left slot 0 of \(Y=40\) does not create another outer order. Because at most two right-bearing mixed labels can occur, an actual \(11\) is present and three tapes are genuinely empty. Use the following seven possible nonempty tapes in order:
\[
\texttt{LLLLUUUU, LLLULUUU, LLLUULUU, LLLUUULU, LLULLUUU, LLULULUU, LLULUULU}.
\]
Projected cut sets are \(0,01,012,014,0123,01245,0123456\) (concatenated indices). In every tape use each actual interval from the position of its lower end to one before its upper end. In particular \(C03@7\) can genuinely collide with \(13@7\); on a newly admitted tape a right private shell can use slot 6 as well. No common support replaces these slots.

## Common account

Use true mass \(Z\), signed comparison matrix \(M\), \(d_3(i)=M_{iC}+M_{iX}+M_{iY}\), and \(E_3(i,j)=3M_{ij}-d_3(i)+d_3(j)\). When computing the true cofactor of \(m\) labels in the same actual interval with slot weights \(n_g+1\), the mass is \(\prod n_g!\,(\sum(n_g+1))^{\overline m}\). For comparands already fixed, use the corresponding signed weighted slot average; both remaining labels with the same actual interval have mean-zero mutual sign. Inserting a different real focal label first at \(g\) contributes the true factor \(n_g+1\), and increments the common count if \(g\) lies in it. This gives every local coefficient below; same-slot signs average to zero, never their mass.

Let \(P_3\) be five times the range of \(d_3\) plus the difference between the second maximum and second minimum. For any feasible nonnegative row/column price of \(E_3\) of total \(R_3\), the original reserve is at least \(28Z-P_3-6R_3\). Using real column \(C\) as a coupon means taking \(c_C=\max_i(E_3(i,C))_+\) once, and \(r_i=\max_{j\ne C}(E_3(i,j))_+\). The path uses each real row at most once and the actual \(C\) column at most once. When using the shared two 11 rows, take the second-max base in each and charge the largest extra to the one shared actual head. Prices may be compared with a whole incoming-price bound or with its transpose, since the underlying actual path is the same.

## Two true 11, or two true 12

For at least two actual 11, integrate the exceptional label on its *entire* actual support before taking a price (if no exception it is a third 11). The separation supplies \(137896,118788,122736\) for an exceptional label \(11,12,13\) respectively. The total possible crossed debt is respectively at most \(32064,81848,114248\); the combined real-cut budgets are at least \(105832,36940,8488\). The exact local reserve rows by tape are:

```
137896 118788 122736
-18488 -39952 -57280
-4816 -21104 -24912
-2408 -7152 -13016
-5056 -9928 -13360
-864 -2848 -3696
-432 -864 -1984
```

The other repeated-type case is \(11,12,12\). Keep both actual 12 windows complete and share their actual best head (or use the incoming coupon). The separated reserve 144880 pays at most \(45116+28640+8004+13008+5376+1152=101296\) over all crossed tapes. Thus it retains at least 43584 under every actual cut.

## True 11/12/13: use the exact endpoints on the two widest cuts

All blocks here are formed with the exact same original labeled path, and each *entire retained cut* is merged into one signed matrix before selecting a price. Exact \((Z,P_3,R_3)\) from the true C-head coupon are

```
0 25776 383452 35374
01 33192 520396 60510
012 36500 580524 71126
014 34116 538648 65062
0123 37776 603476 75542
01245 37676 603684 77270
0123456 39036 628256 82262
```

The first five margins are \(126032,45920,14720,26228,1000\). The two wider generic prices can overcharge by 12376 and 28820. In those two same matrices, the extremal potentials are from actual \(Y,C\); the real vectors in named order \(C,11,12,13,X,Y\) are
\[
(-65152,-16012,-28540,-38196,21508,43644),
\quad
(-67872,-16292,-29012,-39248,22428,45444).
\]
For actual endpoints \(s,t\), the exact potential is
\[
5(d_3(s)-d_3(t))+d_3(\mathrm{second})-d_3(\mathrm{penultimate}).
\]
The intermediate range can gain at most \(\delta=d_3(Y)-d_3(s)+d_3(t)-d_3(C)\) relative to the second-extrema range, so the actual potential loses at least \(4\delta\) compared with \(P_3\). If \((s,t)\ne(Y,C)\), the displayed true potential gaps yield \(4\delta\ge88544,92064\), respectively, more than the overcharge. If \((s,t)=(Y,C)\), the tail has no outgoing edge; remove its true \(r_C=9178,9618\) from the same price. Do not remove the legitimate incoming coupon \(c_C\). This saves \(55068,57708\) without taking any other credit and leaves \(42692,28888\). Endpoints are never reselected by tape.

Capacity leaves only the five covered cases (the two allowed non-11 labels may be \(12,12\) or \(12,13\), never \(13,13\)). All bounds are on the original scale, and each true moment and endpoint term was independently checked. This is a local cofactor argument with optional scalar arithmetic checks, not a sign scan on the original window/key bank or a path search.
