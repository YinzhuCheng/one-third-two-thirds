# Width five #230 r2: paper proof of the whole first-exterior-above-4 branch

Keep core p=(0,0,1,1,2,5,13,47,77), native reference 012345687 mode 0, and the original score \(S=3(N_{43}+N_{54}+N_{65}+N_{78})-4N\). Retain the fixed actual exterior word with its first point above 4. We prove strict positivity for every nonempty true such word. The part with 3 late is the [separate gap-restoration proof](./D9_W5_NATIVE_230_R2_ALL_TRUE_3_LATE_PAPER_2026-12-10.md). The 3-early part for \(h_8\le2\) is already [paper by the three actual gap tables](./D9_W5_NATIVE_230_R2_3_EARLY_SHORT_8_CUTOFF_PAPER_2026-12-10.md). They have disjoint original words. Here we complete 3 early with \(B=h_8\in\{3,4,5\}\), including both positions of 2.

Put \(A=h_7\le6,\ C=h_5\le4,\ D=h_6\le B,\ H=h_2\). These caps and the inequalities \(C\le A,\ D\le B\) follow from the marked incomparable neighborhoods and the genuine edges \(5<7,\ 6<8\). Do not restrict \(h_3\) itself; only the actual selected 3 position is early.

## Common supplier and easy charges

Reserve the original genuine 0-through-7-early slice with all 8 slots, score \(595+477B\). The 5,6-early slice with 7 late is nonnegative for \(B\ge3\) by the [early-shuffle identity](./D9_W5_NATIVE_230_R2_SHORT_TRUE_TAIL_SHUFFLE_PAPER_2026-12-10.md). For 5 early and 6 late, fix the actual pair of 6 and 8 gaps. For \(x=g_8\le A\), its combined 7 score is \(102+135x-66A\), independent of the true 6 gap up to x; if \(x>A\) all such scores are positive. Only \(x=1,2\) can owe, with at most x distinct 6 gaps, so the entire debit is at most 207.

For 5 late and 6 early, fix \(j=g_5\) and put \(u=A-j+1\), \(F=\sum_{r=j}^{\min(A,B)}(B-r+1)\), \(m=(\min(A,B)-j+1)_+\). Its exact signed score is \(90F-3u(B+6)-3m\) when \(j\le B\), else \(-3u(B+5)\). If \(j<B\), set \(k=B-j\ge1\). For \(u\ge2\), \(F\ge 2k+1\), \(u\le 7-B+k\), and \(m\le k+1\). Thus the balance is at least \(144k-45>0\) (use \(B+6\le11,\ 7-B\le4\)); the \(u=1\) estimate from \(F=k+1\) is also positive. If \(j=B\), then \(F=m=1\), giving worst debts 21 at \(B=3\), 3 at \(B=4\), and no \(j=B=5\) by the real cap on 5. If \(j>B\), the only true possibility in this range is \(B=3,j=4\), with debt at most 72. Thus the entire debit of this part is at most 93,3,0 for B=3,4,5.

## Both late: true two-gap reversal pays before the negative part

Let \(j,k\) be the actual late gaps of 5,6. A negative word can only occur when \(5<6\), since the late part uses \(f=[6<5]+[7<8]\). When 2 is early, the score after the 20 genuine early shuffles is \(60f-53\). For each allowable actual restoration of late 2 (six genuine early shuffles), it is \(18f-15\). Here the 43 hit counts are respectively 9 and 3. A late 2 must precede both 5,6; the number of possible restorations is \(\min(j,k,H)\), independent of the literal 7,8 orders. In the gap of the first of 5,6 there is exactly one slot before both; there is one in each earlier gap. Thus the late2 accounting is joint and never taken from a 3-late word.

For \(j<k\) and a fixed actual gap \(x=g_8\ge k\), if \(x>A\) every 78 is paid. Otherwise the mass of actual 7 positions is \(A-j+3\), with \(x-j+2\) paying 78 (true ties split into literal slots). Hence the early2 and per-late2 signed values are
\[
 (E,L)=(60x-7j-53A-39,\ 18x-3j-15A-9).
\]
If \(k\le C\), pool this room with the genuine reversed pair of 5/6 gaps, keeping the same actual x and exterior word. This gives each pair of literal rooms a unique identifier \((j,k,x)\), with j<k, so no donor is spent twice. In the reversed room 65 is paid everywhere. If \(x>k\), its mass is \(A-k+2\), with \(x-k+1\) also paying 78. If \(x=k\), the absolute literal 5/8 orders are both allowed (these are distinct actual labels), giving mass \(2(A-k)+3\) with just one of the 7 placements paying 78. Its true late2 multiplicity is the same \(\min(j,H)\) because the earlier slot of the pair is still j. The combined pair contributes
\[
\begin{array}{c|cc}
 &E&L\\
 x=k&46k-7j-39A+42&12k-3j-9A+18\\
 x>k&120x-7j-46A-67k+35&36x-3j-12A-21k+15 .
\end{array}
\]
All unused reversed rooms (\(j>k\) as named 5/6 gaps) have 65 paid and can be omitted. So there is no demand on the early supplier until the genuine pair has been combined.

For \(j=k\), all literal orders in the common actual gap are summed. If \(x=j\), the true same-gap four-label shuffles give \((N,\sum f)=(6,6)\) and each later 7 gap adds \((3,2)\). If \(x>j\) and \(x\le A\), the mass is \(2(A-j)+5\); the 65 sum is \(A-j+2\), and the 78 sum is \(2(x-j)+3\). Thus
\[
\begin{array}{c|cc}
 &E&L\\
 x=j&42-39(A-j)&18-9(A-j)\\
 x>j&120(x-j)-46(A-j)+35&36(x-j)-12(A-j)+15 .
\end{array}
\]
The case \(x>A\) is positive as before.

## Arithmetic charge on the whole real branch

In all three real categories (unpaired, paired, diagonal), both E and L are nonincreasing as A grows. At most j copies of the late2 contribution can occur. Therefore an upper bound on remaining LL debt is obtained by the **same formula**, with \(A=6\), from
\[
 \mathcal D(B,C)=
 \sum_{j=1}^{\min(C,B)}\ \sum_{k=j}^{B}\ \sum_{x=k}^{B}
 \bigl(-E-j\min(L,0)\bigr)_+,
\]
where for \(j=k\) use the diagonal row, for \(j<k\le C\) use the paired row, and for \(k>C\) use the unpaired row. Extending each nonnegative summation from the true \(D\) to \(B\), and dropping the old bound \(x\le A\) after substituting \(A=6\), is safe. This keeps each genuinely paired refund in the same subtotal before discarding its surplus, then sums the common scalar debt envelope. To hand-evaluate it, for each starting \(j,k\) take the \(x=k\) term and the positive prefix of the declining arithmetic terms for \(x=k+1,\ldots,B\), with the L contribution stopped once L is nonnegative. The resulting integer sums are:

| \(B\) \ \(C\) | 0 | 1 | 2 | 3 | 4 |
|---|---:|---:|---:|---:|---:|
| 3 | 0 | 1038 | 1112 | 833 | 833 |
| 4 | 0 | 1500 | 1814 | 1430 | 935 |
| 5 | 0 | 1804 | 2345 | 2048 | 1413 |

These are fixed sums of the pair envelope, not signs of actual cutoff vectors or an enumeration of complete original paths. The original single supplier \(595+477B\) now pays this net charge, plus at most 207 and the stated LE amount. The retained balances for B=3,4,5 respectively are at least **614, 479, 428**. This completes 3 early. Combined with the disjoint 3-late proof and the B≤2 guard, every true nonempty exterior word with actual first point above 4 is paper for #230 r2.

The complementary first exterior in K remains a shared finite guard in the selected proof. Other original references, native source routing and whole-width-five denominators are not upgraded by this theorem.
