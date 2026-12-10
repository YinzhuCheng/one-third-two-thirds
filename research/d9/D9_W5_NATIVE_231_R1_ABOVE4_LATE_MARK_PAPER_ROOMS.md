# Width five #231 r1: true late-mark ledgers in the above-4 entrance

Use the [pinned exact #231 source](./D9_W5_NATIVE_231_R2_TRUE_RELEASE_TRANSPORT_PAPER_2026-12-10.md), real masks \((0,0,1,1,2,5,13,47,79)\), and the **first** original reference \(\texttt{012345678}\), mode 0. Its paid comparisons are \(21+2\cdot32+2\cdot43+54+65\); write \(S=3([2<1]+2[3<2]+2[4<3]+[5<4]+[6<5])-7\). Unlike the other #231 reference, the two maximal returns 7 and 8 carry no paid edge. Preserve their distinct genuine releases: both require \(0,1,2,3\), and 7 additionally requires 5, while 8 additionally requires 6. Fix a real exterior tape whose first point is above 4, so actual 1 and 4 are early. No pairing chooses a new exterior order.

## Complete actual-2-late room

If actual 2 is late, both 5 and 6 are late. Fix every other actual name including 7 and 8, and remove only 3. If \(6<5\) then every allowed insertion of 3 scores at least \(+2\). Otherwise
\[
 S=-7+6([3<2]+[4<3]).
\]
A legal insertion cannot miss both comparisons as \(4<2\) on this tape. A deficit of one unit occurs either in an early slot before actual 4, or a late slot after actual 2. In the early retained stem \(0,1,4\), there are at most two allowed slots after 0 and before 4. In the late part, 3 must occur before actual 6 and 7, and 8 is a successor of 6. Thus the only other retained core name that can contribute a hole between 2 and the true 3 cutoff without passing a successor is actual 5. There are at most \(h_3-g_2+2\le6\) adverse late slots, since \(h_3\le5\) and \(g_2\ge1\).

Put 3 in the final early ordinal after actual \(0,1,4\). This is always legal, preceding every genuine successor of 3 and preserving its release, and pays \(+5\). If any late debt exists, the immediate same-gap slot before actual 2 is legal as well (its gap \(g_2\) meets the original 3 cutoff), and gives another \(+5\). The single real stem account therefore leaves at least \(5-2=3\) with no late debt or \(10-(2+6)=2\) if late debt is present. The inverse is simply deleting true 3 again. This proves the entire actual-2-late room, including both positions of 3, without borrowing from any actual-2-early stem.

## Actual 2 early, actual 3 late: an exact weighted return exchange

Now actual 6 is late. With 5 early, hold actual 3 and 6 in their distinct real literal slots (allowing ties with exterior gaps), and keep the exterior tape. Every actual early interleaving of \(0<2<5\) and \(1<4\) belongs to a common return account: both actual return releases are determined by 3 and 6, not by where 5 was inserted early. There are ten such interleavings. The counts for \(21\) and \(54\) are 3 and 4 respectively; \(43\) is paid everywhere and the other two comparisons are not. Their combined score is \(+11\) per unit of the unchanged genuine return mass.

With 5 also late, fix the three physical slots of actual 3,5,6 on the same exterior and sum the six literal early interleavings of \(0<2\) and \(1<4\). Their signed coefficient is \(-3+18[6<5]\). If \(g_6\le h_5\) in a negative source (so \(5<6\)), pool its two possible named orders \(3,5,6\) and \(5,3,6\) with the order \(3,6,5\) in the same three physical slots. Actual 3 moves only earlier, 6 still follows 3 and its other predecessors, and actual 5 can take the last slot by the real assumption \(g_6\le h_5\). All other release and cutoff restrictions remain genuine. The two possible sources are charged to this one identified target; absent sources need no payment.

To verify the weighted sign, delete 7 and 8 and let \(q\) be the number of actual hole ranks between the releases after the middle and last named slots. In either source, 7 starts earlier, just after the middle mark (the later of 3 and 5), while 8 starts after 6 in the last slot. In the target those two starting holes are interchanged. Let \(A,B\) be the lengths of the two windows from the **later** common starting hole to their respective true caps. Both are positive: a true source reaches the cap of 8, and the last slot satisfies \(h_5\le h_7\). The true masses before and after the change are
\[
 W_{\rm old}=(A+q)B+\min(A,B),\qquad
 W_{\rm new}=A(B+q)+\min(A,B).
\]
The additional intersection term retains both same-hole literal orders. Put \(g=g_6\). All three moving marks are late; only actual exterior separators lie between the middle and last named slots. Thus \(q\le g\le h_5\le4\), and \(B\le 7-g\) because \(h_8\le6\). If \(A\ge B\) the exchange increases mass. If \(A<B\), the ratio is increasing in \(A\) and decreasing in \(B,q\) (after taking \(A=1\)); it is at least
\[
 \frac{B+q+1}{(q+1)B+1}\ \ge\
 \min_{1\le g\le4}\frac{8}{(g+1)(7-g)+1}
 =\frac8{17}>\frac25 .
\]
The target coefficient \(+15\) therefore pays both possible \(-3\) sources with a strict margin. A target is owned uniquely by its physical triple of ranks. A legal late word with \(6<5\) that is not used as such a target is already positive.

In the remaining geometry \(g_6>h_5\), all late-5 locations precede actual 6. The early-5 block above has the same fixed real 3 and 6, and each late-5 location has no larger return mass: moving 5 to its early slot only advances 7's release, with 8 still after the retained 6. At most \(h_5+1\) late 5 locations occur (one extra if it shares the true gap of 3). Thus for \(h_5\le2\), the early supplier \(11\) pays at most \(3\cdot3=9\) in the same block. For the larger cap this argument alone does not suffice, and the early supplier must not be counted a second time if a broader proof uses it.

A real width-five degree-nine example shows the unresolved deficit is not fictional. Append full predecessor masks \((19,19,19,3603,7735)\) to the native core and use exterior order \(9,10,11,12,13\). The first exterior is above 4. Fix real 3 in gap 1 and 6,7,8 in gap 5 in that order, with 2 early. Even after freeing 5 and all true early \(1<4\) interleavings, this packet has exact \(N=40,S=-4\): ten early-5 words supply \(+11\), and five actual late 5 slots each cost 3. This negates neither the entire exterior tape nor the original score. It shows why the smaller account cannot close \(g_6>h_5=4\) by itself.

These are paper rooms in the actual above-4 entrance, not a proof of the complete first reference #231 r1. In particular the actual 2-and-3-early room and the first-exterior-in-\(K\) gate are not discharged here.
