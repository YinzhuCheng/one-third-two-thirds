# Width five #228: common late-release slots in three true paper rooms

> **Superseded proof.** Use the [corrected complete native #228 proof](./D9_W5_NATIVE_228_FULL_PAPER_AND_CORRECTION_2026-12-11.md). The coefficient 38 below was miscounted: the 5-early/6-late block contributes 20, and the full all-early block contributes 98. This older note is retained for history, not as a proof dependency.

In pinned Fathi v22's \(\texttt{continuation_085/verification/degree_nine/two_chain/length_two_certificates.json}\) (uncompressed SHA-256 \(\texttt{7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83}\)), original zero-based #228 has masks \((0,0,1,1,2,3,15,111,239)\). Its only reference is \(\texttt{012345678}\), mode 0, raw \(\texttt{[[3,1],[6,1],[9,1],[11,1]]}\), paying \(S=3([32]+[43]+[54]+[65])-4\) per named word. The marked set is a true ideal and the native pivot is 4. Unlike #231–233, actual 7 follows **both 5 and 6**, and \(7<8\). Other true edges to keep are \(0<2,3\), \(1<4\), actual \(0,1<5\), and actual \(0,1,2,3<6\). Every payment below keeps the true exterior tape fixed.

## Inside \(K=P\setminus U(4)\): complete paper proof

By the original eligible-mask rule in the [same native source state](./D9_W5_NATIVE_232_233_FULL_DISTINCT_RELEASE_PAPER_2026-12-10.md), the first exterior \(e_1\in K\), if not above actual 8, would be eligible to replace its canonical position and must have mask at least 239. It omits actual 4, and among \(0,\ldots,7\) the full remaining mask is 239. Thus \(0,1,2,3,5,6,7\) all precede it. If \(e_1\) is above 8 the same seven are early by transitivity. This is a genuine source constraint, not an assumption of empty complement or inherited mode 1.

Fix the true 8 gap; pair the actual 2/3 orders by exchanging their real early positions. They have identical comparisons to other marked names and no exterior can lie between their actual positions here. If 4 is late, the paired score is \(1+6[65]\) (actual 5 is early). If 4 is early, the paired score is
\[
 -5+3\,\#\{2,3\text{ after actual }4\}+6[5<4]+6[6<5].
\]
It is positive whenever \(6<5\). Otherwise orient the pair by \(2<3\), remove 4 and 5, and use the four early stems \(0123,0213,0231,1023\), each followed by actual 6 and 7. Return 5 after its true predecessors 0,1 and before 6, then return 4 after 1. Summing over the true 4 slots for successive legal 5 ranks gives the lists
\[
 (-3,6,15),\quad(-4,5),\quad(-2),\quad(-2,7,16).
\]
All actual early slots in these lists are present on this tape. Their sum is \(18+1-2+21=38\). If 8 has been held early, it must physically be after 7; its additional early 4 slot has paired score \(+1\) and is not needed. If it is late, its real admissibility does not depend on the early swaps. This closes the entire actual inside-\(K\) entrance on paper.

A true exact-width-five fixture in this entrance appends full predecessor masks \((239,19,19)\) and uses real exterior order \(9,10,11\). The actual first exterior is a matching latest-mask candidate in \(K\), so the canonical choice of existing 8 is unchanged up to the genuine tie. The antichain \(\{2,3,5,10,11\}\) and the five-chain cover \((0,2,6,7,8),(1,4,10),(5,9),(3),(11)\) give exact width five. Its maximum incomparable degree is eight, so it belongs to D9. No assumption about pre-existing balanced pairs in the fixture is required.

## Above actual 4: both actual 2,3 early

The above-4 entrance makes 1 and 4 early; actual 0 is early by the native private-ideal gate. The same 2/3 exchange is allowed when 2 and 3 are both early. Write \(A=h_7+1\le9,\ B=h_8+1\le9\), \(A\le B\). The true baseline whole-chain return mass after one early terminal mark releasing both roofs is
\[
 C_0=AB-\frac{A(A-1)}2.
\]
No second literal order in a same hole is counted for the comparable pair \(7<8\).

When 5 and 6 are both early and \(6<5\), the pair score is nonnegative. When \(5<6\), fix the early stem without 4; actual 6 is last of \(0,1,2,3,5,6\). Exactly the four literal early stems from the previous proof give total signed pair coefficient 38, each with the same genuine base tail mass \(C_0\). The only extra early slot in the common tail created by inserting 4 requires actual 4 after 6; it is then after both 2,3 and 5, and the pair has score \(+1\). Thus the all-early 5/6 block supplies at least \(38C_0\).

If 6 is early and 5 late, \(6<5\) gives pointwise positivity after the genuine 2/3 exchange. If 5 is early and 6 is held at actual late gap \(k\ge1\), the same early pairing and four-stem sum give \(38C_k\), where
\[
 C_k=(A-k)(B-k)-\frac{(A-k)(A-k-1)}2
\]
on \(k<A\), zero otherwise. Actual 4 is early and cannot split any late return hole. Importantly, the four-stem calculation returns 4 into the early gap only (actual 4 is early by the entrance); there is no borrowing from the inside-\(K\) proof.

With both 5 and 6 late, actual early \(0,1,2,3,4\) has 20 shuffles and true \([32],[43]\) hits 10,9, respectively. Their summed score per actual 5/6 slot pair is \(-23+60[65]\), with genuine tail weight beginning after \(\max(5,6)\). If original \(5<6\) and actual \(g_6=k\le h_5\), swap the two distinct marks in their true slots (also allowed in a shared gap). The common release is unchanged, so \(+37\) pays \(-23\) in a disjoint orbit. Otherwise \(k>h_5=C\) and there are at most \(C\) genuine earlier late-5 placements per actual \(k\). The early-5 donor from that same actual 6 gap pays \(38C_k\), leaving at most \((23C-38)_+ C_k\) debt.

Here \(h_5\le5,\ h_6\le7\) by true internal incomparable degrees. For \(k<A\) write
\[
 C_k/C_0=(1-k/A)(1-k/(2B-A+1)).
\]
It is nondecreasing in \(B\); at fixed \(B\) it increases with \(A\le B\) since \(A(2B-A+1)\) increases while \(A+(2B-A+1)\) is constant. Hence it is bounded by the \(A=B=9\) ratio with \(C_0=45\). For \(C=2,3,4,5\), the upper sums of \(C_k\) at this endpoint over \(k>C,\ k\le7\) are \(55,34,19,9\), respectively. Multiplication by \(8,31,54,77\) gives \(440,1054,1026,693\), each less than \(38\cdot45\). For \(C\le1\) there is no debt after the local supplier. Thus \(38C_0\) pays the whole residual once and remains strict. This proves every above-4 word in the actual-2-and-3-early room, with complete 5/6 late placement coverage.

## Above actual 4: actual 2 late and actual 3 early

Actual 6 is late. Hold the real later placements and use \([32]=1\) throughout. If 5 is late, the two early chains \(0<3,1<4\) have six shuffles with three hits of \(43\), so the raw total is \(3+18[65]>0\), on its fixed true return mass. If 5 is early, the early marks \(0,1,3,4,5\) admit 16 literal orders, with 8 hits of \(43\) and 7 of \(54\) (interleave \(0<3\), \(1<4\) and place 5 after \(0,1\)). Their total is \(29>0\); the actual later 6 sets the release for both 7 and 8, independent of these orders. This is a disjoint paper room.

These three scopes are paper results, not the entire original #228 reference. The above-4 cases with actual 3 late remain outside this proof. No cutoff sign scan or guessed ambient-width denominator is used.
