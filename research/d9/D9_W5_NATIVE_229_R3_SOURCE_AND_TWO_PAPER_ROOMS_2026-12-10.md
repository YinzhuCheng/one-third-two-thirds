# Width five: native #229 reference 3, source correction and two paper rooms

The bank contains **three** original references, not only the two scored \(\,32+43+54\,\) in the existing paper notes. In Fathi v22's `continuation_085/verification/degree_nine/two_chain/length_two_certificates.json`, the uncompressed member SHA-256 is `7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83`. Record 229 (zero-based index) occupies bytes \([43537,43712)\); its third reference occupies \([43672,43710)\). Its actual tape is `012345867`, mode 0, with one occurrence of \(5<4\) and two of \(6<8\) in the paid directions. Deleting the true label 8 reaches #112 r5 (mode 1 there), but does not make r3 terminal. We work with
\[
T=[5<4]+2[6<8]-1.
\]
The marked predecessor masks are \((0,0,1,1,2,5,13,47,47)\). Preserve the original exterior word; \(h_i\) is the number of exterior points that can precede \(i\) on that word. Each marked core is an ideal. By the true D9 cap, \(h_6\le4,\ h_8\le6\): these marks respectively have five and three incomparable core points. Neither is ordered with the other.

## I. Genuine \(h_6\le h_8\)

Since \(D_Q(6)\subset D_Q(8)\) and both are core maxima, every word with \(8<6\) has a legal partner obtained by swapping actual 6 and 8: the later position formerly held by 6 is still no later than 8's cutoff. The swap preserves \(5<4\), literal exterior order and all actual slot multiplicities. Each pair has summed score \(2[5<4]\); unpaired words have \(6<8\) and score \(1+[5<4]\). There is a strict positive contribution since an all-core-early word with \(5<4\) is legal on every permitted fixed exterior order. This proves the original score on this whole room, not an artificially joined cutoff range.

## II. Genuine \(h_8=0\)

The actual points \(0,1,2,3,5,8\) are early (before the first exterior point). If 4 is late, \([5<4]=1\) and the score is wordwise nonnegative. For early 4 take a real base order of \(0,1,2,3,4,5\): interleave the chain \(1,4\) with one of \(0235,0253,0325\). For that base let \(a,b\) be the number of early slots permitted for 8 and 6 respectively (the slots for 7 equal those for 8), and \(F=[5<4]\). Then \(a\le b\); use the genuine common suffix of \(a\) slots and the earlier \(b-a\) private 6 slots.

If 6 and 7 are both early, the literal insertion count is \(a(a+1)(b+2)\), and the count with \(6<8\) is \(a(a+1)(b+1-a/2)\). Indeed put 6 either in a private slot (ordered before 8) or in the common suffix; each common pair retains both literal same-slot orders, and the insertion of 7 provides \(a+1\) or \(a+2\) choices according to whether 6 used a private or common slot. With 6 early but 7 late, these two counts are \(a(b+1)\) and \(ab-a(a-1)/2\). With 6 late but 7 early the mass is \(a(a+1)\); with both late it is \(a\), and neither of those states earns \(6<8\).

For reproducibility, \((F,a,b):\) multiplicity of the base interleavings is
\[
(1,1,1):4,\ (1,2,2):4,\ (1,2,3):7,\ (1,2,4):4,\quad
(0,1,1):6,\ (0,1,2):12,\ (0,1,3):6,\ (0,1,4):2.
\]
These are just the ordered two-label insertions \(1,4\) into the three listed base words. In the four early/late situations, respectively, \((N,N_{54},N_{68})\) is
\[
(690,474,420),\quad(210,128,135),\quad(150,98,0),\quad(60,34,0).
\]
A late slot amount is per actual placement of late labels and ordered within ties. With 7 early there are at most \(h_6\le4\) genuine late 6 slots (all other relevant marks early), so net \(624-4\cdot52\ge416>0\). Per genuine late 7 slot, there are at most \(h_6+1\le5\) genuine late 6 placements: holding 7 fixed splits at most one slot into two ordered choices. Net \(188-5\cdot26\ge58>0\). Early 4, late 4, and the two statuses of 7 are disjoint. No mode-1 supplier is used; no finite cutoff guard remains for these two rooms.

**Scope boundary.** The union \(h_8=0\) or \(h_6\le h_8\) is proved in the stated native r3 account. The residual \(1\le h_8<h_6\le4\) is not closed and there is no new whole-width-five fraction. The first two reference proofs remain valid for their own fixed score.
