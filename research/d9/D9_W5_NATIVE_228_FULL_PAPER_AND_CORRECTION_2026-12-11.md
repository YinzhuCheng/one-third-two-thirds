# D9 width five: the complete native #228 reference, with corrected supply

**Scope and grade.** This is a paper replacement for the one original mode-0 reference of native row #228; it is not a fraction of width five. It supersedes both occurrences of an asserted coefficient 38 in the [earlier #228 proof](D9_W5_NATIVE_228_TRUE_K_AND_MIXED_EARLY_ROOMS_PAPER.md), including the inside-\(K\) base calculation. The corrected proof retains the true source and fixed score, and adds the entire actual-3-late entrance.

## Source and true tape

The source is zero-based row 228 of Fathi v22 continuation_085/verification/degree_nine/two_chain/length_two_certificates.json, unpacked SHA-256 7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83. Its ideal has predecessor masks \((0,0,1,1,2,3,15,111,239)\); its sole reference is \(012345678\), mode 0, with original entries \([[3,1],[6,1],[9,1],[11,1]]\). Decoding the original incomparable-pair order gives
\[
 S=3([3<2]+[4<3]+[5<4]+[6<5])-4 .
\]
Fix the real exterior order. All exterior points are above 0 in this native entrance, so 0 is early. Let slot zero be before the first exterior point and let the gap deadline \(h_i\) be the largest number of exterior names allowed before \(i\). The ideal has no exterior predecessors. We use \(h_2,h_3,h_5\le5,\ h_6\le7,\ h_7\le h_8\le8\), by the internal incomparable degrees and \(7<8\). The core has \(5,6<7<8\); of the other names, only 4 need not precede the two roofs.

Write \(A=h_7+1\), \(B=h_8+1\). After the last actual 5/6 is in gap \(k\), with 4 already placed before it when \(k>0\), the number of roof returns is
\[
 C_k=(A-k)(B-k)-(A-k)(A-k-1)/2\quad (k<A),
\]
zero otherwise. The same-gap comparable roof pair has only one internal order.

## Three finite hand counts of fixed small shuffles

Here \(N\) and the next four columns count early words and their four paid comparisons, in order. The early masks for \(0,1,2,3,4,5,6\) are \(0,0,1,1,2,3,15\). Put down the eight words on \(0,1,2,3\) with 0 before 2 and 3, insert 5 after 0 and 1 if present, insert 6 after all four early predecessors if present, then insert 4 after 1. When one of 5 and 6 is held late its comparisons are determined by its true later position. This gives the following fixed hand counts (independent rank and linear-extension sums agree).
 
| Actual early/later family | \(N\) | 32 | 43 | 54 | 65 | Sum |
|---|---:|---:|---:|---:|---:|---:|
| Both 5,6 early, \(5<6,4<6\) |70|35|33|32|0|20|
| Both 5,6 early, \(5<6<4\) |18|9|0|18|0|9|
| Both 5,6 early, \(6<5\) |36|18|9|8|36|69|
| 5 early and 6 fixed late |70|35|33|32|0|20|
| 6 early and 5 fixed late |28|14|9|0|28|97|

In particular the whole all-early reserve is \(98C_0\). The same-gap extra 4 slots after an already appended roof cost nothing: 4 then follows 2,3,5, and an exchange pair of early 2,3 has score \(1+6[6<5]\).

## Inside \(K=P\setminus U(4)\)

In this original source state the first exterior \(e_1\in K\), if not above 8, is eligible as the canonical last-ideal choice in place of 8: it has no exterior predecessor, and is not below 8 because the marked set is an ideal. Its mask omits 4 but is at least 239 by the original minimal eligible-mask rule, hence equals 239. If above 8, it has those same predecessors by transitivity. Thus \(0,1,2,3,5,6,7\) are early. If 4 is late, the paired score is \(1+6[6<5]\) by exchanging the two actual early 2 and 3. If 4 is early, the all-early reserve 98 applies, with 7 appended and the admissible 8 slots physically held fixed; extra early 4 slots beyond a roof have the nonnegative paired score just noted. With empty exterior the same all-early argument applies. This covers the full inside-\(K\) and empty entrances.

## Above 4: prior early-3 rooms, corrected

Here 1 and 4 are early. When 2 and 3 are early, all 5,6-early placements give the common reserve \(98C_0\). If both 5 and 6 are late, the 20 early orders of \(0,1,2,3,4\) give score \(-23+60[6<5]\) for each fixed late pair. A late \(5<6\) with \(g_6=k\le h_5\) is paid by the genuine 5/6 swap, preserving the common roof, with net 14. For \(k> C=h_5\) there are at most \(C\) earlier late-5 slots, even with other exterior points held fixed; a true 5-early,6-late bank supplies \(20C_k\). Unused portions of each bank need not be counted. The remaining debt is at most \(\sum_{k>C}(23C-20)_+ C_k\) for \(k\le7\).

For \(C=1,\ldots,5\), the normalized upper bills (units \(C_0/45\)) are \(249,1430,1666,1368,855\); for \(C=0\) zero. Indeed \(C_k/C_0=(1-k/A)(1-k/(2B-A+1))\) when \(k<A\) and zero otherwise. It increases with \(B\), and with \(A\le B\) because \(A(2B-A+1)\) increases at fixed sum of the two factors' denominators. Evaluate at \(A=B=9\) with \(C_0=45\). The bills count only the 2-and-3-early debt; we set aside other donors below. When actual 2 is late but 3 early, actual 6 is late and \([3<2]=1\). If 5 is late, the early \(0<3,1<4\) shuffle has six orders, three hits of 43, giving \(3+18[65]\); if 5 is early there are 16 early orders, with hits 8 and 7 of 43 and 54, giving 29. Both sums multiply their fixed positive return mass.

## Above 4: the actual-3-late room

If 5 is early and 6 late, and 2 early, the early \(0,1,2,4,5\) orders number 16 with seven hits of 54 and \([43]=1\), giving +5. If also 2 late, the five early \(0,1,4,5\) orders have two hits of 54, giving \(1+15[32]\). If 5 and 6 are late and \(6<5\), then both 43 and 65 hold, so each word is positive. An early 6 cannot coexist with a late 3.

It remains to pay true late \(5<6\), in gaps \(j\le k\). Fix their physical slots on the same exterior tape. Hold the final roof return relative to 6, or count it with \(C_k\). With \(m=\min(5,k)\), a late 3 before 6 has at most \(m+1\) candidate placements when 2 is early: its actual deadline is at most 5, and 5 can split only one gap. The six early \(0,1,2,4\) orders cost at most 6 in total per such placement (43 holds). If 2 and 3 are both late, interchange their actual slots whenever legal. Their paired total on the three early \(0,1,4\) orders is nonnegative. Unpaired negative words must have 2 before 3 and \(g_3>h_2\), otherwise the swap can return 2; 3 can always take the earlier position of 2 in that case. Each such rank pair costs at most 3, because 43 holds. The two sides of the cutoff \(h_2\) together offer at most \(m+1\) positions, including at most a single split by 5, so the product of their sizes is at most \(\lfloor (m+1)^2/4\rfloor\). The bound for both kinds of debt, divided by \(C_k\), is therefore \(F(k)=6(m+1)+3\lfloor(m+1)^2/4\rfloor\), giving \(15,24,36,48,63,63,63\) for \(k=1,\ldots,7\).

For each actual late-5 gap \(j\), use the distinct early-(2,3,6), late-5 block, worth exactly \(97C_j\), to pay all of that \(j\)'s debt. That block has not been used in the preceding early-3 room: only the case \(5<6\) when both are late and the 5-early donor were billed there. Higher counts with 6 early and 5 late are nonnegative and were set aside. There is at most one choice of ordered 5 and 6 relative to the tape for each \(j,k\), including \(j=k\) with fixed order \(5<6\). Because
\[
 C_k/C_j=(1-(k-j)/(A-j))(1-(k-j)/(2B-A+1-j)),
\]
the endpoint argument above also applies to this ratio. When \(C_j=0\) there is no debt. Otherwise, bound \((\sum_{k\ge j} F(k) C_k/C_j-97)_+\) at \(A=B=9\), then bound \(C_j/C_0\) at the same endpoint. For \(j=1,2,3,4,5\) this costs at most \(393,629,636,462,227\) units of \(C_0/45\), a total of 2347.

The \(98C_0\) reserve is used once, after merging the two residual bills. It leaves
\[
 (4410-1666-2347)C_0/45=397C_0/45>0.
\]
All counts refer to the original score and names; no source-level scan or finite sign certificate is needed. The old proof and certificate remain historical, not active dependencies for this native row.
