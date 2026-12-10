# Width five: #229 ref 3, true h8=1 and h4=0

Use the [original native r3 source, fixed score and cutoff conventions](./D9_W5_NATIVE_229_R3_SOURCE_AND_TWO_PAPER_ROOMS_2026-12-10.md), including mode 0. Fix one true exterior tape. Assume \(h_8=1,\ h_4=0,\ 2\le h_6\le4\). The original score is \(T=[5<4]+2[6<8]-1\). We prove positivity of the entire stated true room in this tape, not merely a fixed skeleton with late 3.

## The actual early stem and the eight late atoms

Label 1 really precedes 4, so both are early. Because \(0,1,2,3,5<8\), all of these points precede the second exterior point. Temporarily omit 6, fix the actual exterior gap \(j\) of 7, and distinguish which real names are in the first exterior gap rather than early. Among \(0,2,3,5,8\) the only possible late sets are
\[
\varnothing,\quad 8,\quad38,\quad58,\quad358,\quad258,\quad2358,\quad02358.
\]
Indeed 2 late forces 5 late, 0 late forces 2 and 3 late, and any of the other four late forces 8 late. Nothing assumes \(h_0=0\). A real cutoff removes only whole atoms in this partition; within an available first-gap atom all literal orders still have exactly their true weight. The first two atoms always occur as allowed sets for every permissible actual \(j\); if \(j=0\), only the first two are possible. A necessarily early point remains early in every term it is counted, even if a different cutoff could have allowed it late.

## Actual rank formula for every atom

For each of the three actual linear orders \(0235,0253,0325\) of the shared stem, insert the first exterior point at the unique split for its chosen late set (discard a stem whose suffix is wrong). Insert the ordered pair \(1<4\) in literal early slots, with a shared early hole contributing only its legal literal \(1<4\) order. The base word includes that one exterior point but not 6, 7 or 8. Retain all real before-second-exterior interleavings for 7 and 8. If both are assigned the same gap of the base word, record both real named orders: these labels are incomparable. If \(j\ge2\), hold 7 in the assigned actual exterior gap and do not insert it into the prefix. The first exterior tape order is never changed.

In the resulting true word through the slot just before the second exterior point, let \(\rho(i)\) be its one-based rank. The number \(U\) of genuine positions of 6 strictly before 8 (including the actual adjacent position) is
\[
 U=\rho(8)-\max(\rho(2),\rho(3)).
\]
Label 6 requires 0, 2 and 3, and 0 is already before 2 and 3. The number of true positions of 6 after 8 but still before the second exterior point is
\[
 V_0=1+[8<e_1]+[8<4]+[8<7<e_2].
\]
No other names can lie in that portion. In addition \(L=h_6-1+[2\le j\le h_6]\) genuine later positions are available, counting the one extra literal position if late 7 splits one exterior slot. This works on any actual exterior tape: within each post-\(e_2\) gap, all of 6's core predecessors are already present, and no core successor is required. The first two cases \(j=0,1\) have \(L\le3\); a late 7 gives \(L\le4\).

For the held word with \(F=[5<4]\), its exact contribution after including all real positions of 6 is \(2U\) when \(F=1\), and \(U-V_0-L\) when \(F=0\). It is nonincreasing in added suffix slots. For the stated margin use \(L=3\) for \(j=0,1\) and \(L=4\) for \(2\le j\le4\); for \(j\ge5\) one may again take \(L=3\). The artificial extra late *charges* in these inequalities are not artificial positive words.

## Signed atom arithmetic and strictness

To reproduce the short slot sums: in any base stem with positions fixed, let \(r=\max\{\rho(1),\rho(2),\rho(3),\rho(5)\}\) before 7 and 8 are inserted. Choose the gap for each of 7 and 8 weakly after \(r\) in its true exterior gap (the gap index counts base letters preceding the insertion). In a tied gap count both literal orders, and add one to the before-8 rank difference if the new 7 is before 8. If 7 is held outside the prefix, use the unique 8 insertion alone. For example with both 7 and 8 fixed early and no late names there are \(52\) skeletons with \(F=0\); summing \(U\) on \(F=1\), \(U\) on \(F=0\), and \(V_0\) on \(F=0\) gives respectively \(282,138,130\). The exact score for that atom is \(2(282)+138-130-3(52)=416\). The same formulas yield the common signed atoms below, independent of the exterior cutoff vector.

| True gap of 7 | ∅ | 8 | 38 | 58 | 358 | 258 | 2358 | 02358 | Lower sum |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 0 | 416 | 328 | 0 | 0 | 0 | 0 | 0 | 0 | 744 |
| 1 | 58 | 266 | −12 | −20 | −60 | −24 | −42 | −14 | 152 |
| 2–4 | 58 | 88 | −16 | −30 | −42 | −18 | −30 | −10 | 0 |
| ≥5 | 84 | 114 | −10 | −10 | −30 | −12 | −21 | −7 | 108 |

For further reproducibility, with a nonempty late subset \(S\) of the four-name stem, 8 has a unique slot after that subset. Omit 7 temporarily and write \(U^0\) for the before-8 count. The following are the short base-word sums \((n_{F=0},n_{F=1},\sum_{F=0}U^0,\sum_{F=1}U^0)\):
\[
\begin{array}{c|rrrrrr}
S&3&5&35&25&235&0235\\\hline
n_0&6&20&12&6&9&3\\
n_1&4&0&0&0&0&0\\
\sum_0 U^0&6&70&18&12&15&5\\
\sum_1 U^0&4&0&0&0&0&0
\end{array}
\]
For example \(S=35\) interleaves the early chains \(0<2\), \(1<4\), and the late pair 3 and 5; these give 12 stems, with the two before-8 counts 1 and 2. In the same true first exterior gap, 7 and 8 admit both literal orders. Their combined total is \(4\sum_1 U^0+2n_1+2\sum_0 U^0-8n_0\). For \(j\ge2\) the expression is \(2\sum_1 U^0+\sum_0 U^0-(4+[j\le4])n_0\).

If all four stem names are early, insert \(1<4\) into the three stated stems at original gaps \(i\le g\) in \(0,\ldots,4\). Let \(p\) be the larger original rank of 2 and 3. Their updated larger rank is \(P=p+[i<p]+[g<p]\); \(F=[g\ge\rho_{\rm stem}(5)]\); the release rank \(r\) is 5 if 4 is last (otherwise 6). The only \((r,F)\) groups \((6,0),(5,1),(6,1)\) give \((n,\sum P)=(26,126),(15,60),(4,24)\). Use the summed rank formula above to reproduce both the empty atom (8 early) and the atom containing just 8 (8 at the first true exterior gap).

The last six columns contribute only a debit, so allowing all of them is a valid common lower bound even when a native cutoff deletes some. Each permitted real \(j\) thus has nonnegative sum. The true fixed tape always allows the early-7 class: all marked labels before the exterior gives a legal completion of the marked ideal. Its sum is strictly positive. In particular the optional late-7 zero estimate is not a lack of strictness for the original room. Distinct \(j\) values have disjoint named words, and the positive early-7 room is not loaned twice.

**Scope.** This is only \(h_4=0,\ h_8=1< h_6\) for native #229 r3. It uses fixed true-atom rank sums with no cutoff-pattern or original-branch scan. Neither \(h_4>0\) nor \(2\le h_8<h_6\) is covered here. No ambient width-five percentage changes.
