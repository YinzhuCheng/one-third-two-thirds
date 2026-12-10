# Width five #230 r1: real early-pair score without the 42-regime guard

Use true #230 r1, native core \((0,0,1,1,2,5,13,47,77)\), reference 012345678, mode0, score
\[
 T=[3<2]+2[4<3]+2[5<4]+[8<7]-2.
\]
Fix the actual exterior order whose first point is above 4, and condition on **both actual 2 and 3 early**, not on either cutoff becoming zero in the source. The actual 0,1,4 are also early. Write \(A=h_7\le6,\ B=h_8\le5,\ L=h_5\le\min(A,4),\ K=h_6\le B\). We prove that all genuine k=g6, including zero, together yield positive T. This eliminates the proof-bearing 42-regime sign check on this subdomain. The two other real above-4 early/late arrival cases are already [paper on disjoint words](./D9_W5_NATIVE_230_R1_LATE_SHUFFLE_AND_SOURCE_REJOIN_2026-12-10.md). First exterior in K is not addressed here.

## Exact original low-dimensional counts

Use the true held-5/6 slot formula from [the original pooled marked87 guard](./D9_W5_NATIVE_230_R1_POOLED_MARKED87_GUARD_2026-12-10.md), with the original \(8<7\) direction. Write E for the actual **5 early** score at a fixed real k, and \(G_j\) for the actual **5 late** score in real gap j at that same k. The full native score is
\[
 \sum_{k=0}^{K}\left(E(A,B,k)+\sum_{j=1}^{L}G_j(A,B,k)\right).
\]
For compact replication, for integer intervals I,J define \(C=|I||J|+|I\cap J|\), \(F=\sum_{i\in I,j'\in J}[j'\le i]\). A common slot has two legitimate labeled orders, with only the 87 order credited. Use zero for empty intervals. The exact formulas are:
\[
\begin{split}
 E(A,B,0)&=254+9B+\sum_{n=1}^A(158-14B+105\min(B,n)-14[n\le B]),\\
 G_j(A,B,0)&=\sum_{i=j}^A\{ -27(B+[i\le B]+[j\le B]+1)
                  +30(\min(i,B)+[j\le B]+1)-6\}.
\end{split}
\]
For k≥1 put \(M=A+[k\le A]\). Use \(C+45F+5(B-k+1)\) for E with \(I=[0,M],J=[k+1,B+1]\). For \(G_j\) use \(-12C+20F\) on \(I=[j+o,M],J=[k+1-o,B+[j\le B]]\) with actual \(o=[6<5]\); at j=k sum both actual orders. These are rank sums after holding the same true first marks, not independent extreme placements.

## Small A: one true k endpoint estimate

For A=0 there is no late5; all contributions above are nonnegative and E at k0 is positive. For \(A=1,2\) and \(B\le A\), the real k0 balances after adding each negative late5 part are respectively (B starts at zero) 409,474 and 561,726,726. At positive k the checks are the four literal rank rows \((A,B,k)=(1,1,1),(2,1,1),(2,2,1),(2,2,2)\): the E values \(54,100,155,55\) dominate the gross negative terms \(16,8,36,28+16\), respectively. These are explicit short interval sums, not tests on the exterior cutoffs.

For \(A=1,2,\ B\ge A+1\), every late5 contribution is nonpositive in the exact formulas, so including every j up to A gives a conservative **single fixed** lower envelope. For k0 its late5 term is \((A-j+1)(15(j+A)-27B-27)\). For \(1\le k\le A\) the E formula is
\[
 (A+7)(B-k+1)+(A-k+1)+45\binom{A-k+2}{2}.
\]
In each literal late5 row the B increment is \(-12(A+2-j-o)\). At the smallest B=A+1, the literal late5 terms in real \((A,k)=(1,1),(2,1),(2,2)\) are respectively \((-40,-8),(-72,-20,0),(-64,-40,-8)\), so their negativity persists. For k>A there is no credited 87 between the two late-tail intervals: including all j makes the score \([A+6-12\sum_{j=1}^{A}(A-j+1)](B-k+1)\). Combining gives these exact lower rows:
\[
\begin{array}{c|ccc}
 &k=0&k=1&k\ge2\\
 A=1&506-32B&70-28B&-5(B-k+1)\\
 A=2&926-100B&261-63B&
 \begin{cases}141-63B&k=2\\-28(B-k+1)&k\ge3.\end{cases}
\end{array}
\]
After k=1 all available increments are nonpositive. A real prefix up to K is thus bounded below by the smaller of its k0 account and its full k≤B endpoint. The endpoints are \(576-60B-5B(B-1)/2\ge226\) and \(1328-226B-14(B-2)(B-1)\ge30\), respectively, since B≤5. This retains the real tight +30 tape; its true late increments must not be priced separately from k0.

## A≥3: monotone true 7 release and three boundary corrections

Increase A by one with the other genuine parameters held; when the real L itself can be newly larger, take \(G_j=0\) in the old model for the new j=A+1. For A≥B≥1, at k≥1 the new slot of 7 is at \(A+2>B+1\), beyond the last true 8 subslot. Each new tail choice pays 87, so the increments add no debt in any actual j room. A new j=A+1, if allowed, is also beyond all real 8 slots and has nonnegative score. At k0 the new i=A+1>B contribution in a late5 room is \(3B+3[j\le B]-3\ge0\); E increases. With B=0 there is only k0, whose E gain 158 dominates at most four costs of 3 including any newly allowed j.

When \(3\le A<B\le5\), there are only three true boundary corrections. Put
\[
 \delta_k=\Delta E+\sum_{j=1}^{\min(4,A+1)}\min(0,\Delta G_j).
\]
The original score increases by at least the prefix sum of these common lower increments. For replication one may evaluate \(F\) by summing \(\max(0,\min(i,\max J)-\min J+1)\) over the new actual i slots; include one extra allowed order on every old or new shared slot in C. Substitution in the two signed formulas gives:
\[
\begin{array}{c|rrrrrr}
 (A,B)&0&1&2&3&4&5\\
 (3,4)&448&185&139&93&-12&\\
 (3,5)&326&186&140&70&-118&-47\\
 (4,5)&551&231&185&139&93&-16
\end{array}
\]
Columns are k. Every real prefix is positive. This is a check of fixed boundary increments of the release identity, not of the full A,B,K,L configurations. In particular all A≥3 reduce to proving A=3.

For A=3 and B≤2 the lower k0 / positive-k rows obtained by adding only actual negative late5 terms are: \(710\) for B0, \((978,146)\) for B1, and \((1078,247,81)\) for B2. For B≥3 there is a useful monotone opposite release: each added B slot in a k=1,2,3 room falls beyond all actual 7 slots, so the E gain is 10; the negative j1 term has added debit at least 12 (at B=3, its respective values are −60,−60,−40), and no other late5 part increases. At k0 the early term has B slope −33 and the late terms are nonpositive with still negative slopes. At \(k>3\) the row after all optional negative j additions is \(-63(B-k+1)\); use the worst allowable B for that row and add no positive outside the actual prefix. Thus B=5 controls all \(3\le B\le5\). Its lower k rows are
\[
 (599,\ 63,\ -143,\ -244,\ -126,\ -63).
\]
Every prefix has balance at least 86. This completes the above-4 real early-pair room with paper inequalities and constant literal rank arithmetic only.

Together with the old disjoint late-arrival cases this gives a paper proof for the complete first-exterior-above-4 branch of #230 r1. Its complementary K branch and other original references require their own dependencies. The old true B=K=5, A=L=2 tight fixture in the pooled guard is retained as validation, not a sign input.


A separate genuine width-five, D9 boundary tape for the A=3 calculation appends masks \((31,543,31,191,191,16383)\) and fixes their actual numeric exterior order. The first two exterior points form a chain; the last is above all others. The independent exterior antichain \(\{10,11,12,13\}\) plus true old mark 6 certifies width at least five. For the upper bound, the first three exterior names meet a core incomparable set of width two and have exterior width two; if the antichain contains 12 or 13 then its common incomparable old set is contained in \(\{6,8\}\), a chain, and the exterior width is at most four. Direct incomparable degrees have maximum nine. True cutoffs here are \(A=L=3,B=K=5\). Independent complete-word counting by actual k gives signed totals \((599,63,-143,-244,-126,-63)\) on 12635 total words; the true final score is 86. This second boundary fixture is not applied to prove any other case.
