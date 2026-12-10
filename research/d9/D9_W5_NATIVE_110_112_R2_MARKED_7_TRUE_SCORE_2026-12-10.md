# Native #110 r2 and #112 r2: shared marked slot, distinct scores

These two true width-five source references both have literal 01235476, mode 0, delete canonical 7 to #23 r6, but **do not have identical scores**. Pinned rows:

| Row | Core predecessor masks | Raw colex | Paid events |
|---|---|---|---|
| #110 r2 | (0,0,1,1,2,5,13,39) | [[1,1],[8,1],[9,2],[14,1],[15,1]] | \(21+53+2\cdot45+74+67\) |
| #112 r2 | (0,0,1,1,2,5,13,47) | [[1,1],[9,2],[13,1],[14,2]] | \(21+2\cdot45+74+2\cdot67\) |

In both cases \(S=3T\), with \(T\) paid events minus \(2N\). The older bank lacks the marked \(3<7\) relation, and one copy of paid \(67\) is replaced by \(53\). Parent mode 1 does not make the child terminal.

## One exact marked-gap formula, no transported sign

Retain the real exterior word and native labels 0 through 6. Let \(r_i\) be the position of \(i\) in this retained word, with insertions denoted by the number of preceding retained elements. The actual allowed \(J\) for missing label 7 begins after \(0,1,2,5\) and additionally 3 in #112, and ends at its actual cutoff. Denote the weight of the retained-word comparisons by \(A\), and the coefficient of \(67\) by \(d\):
\[
(A,d)=
\begin{cases}
([2<1]+[5<3]+2[4<5],1)&\#110,\\
([2<1]+2[4<5],2)&\#112.
\end{cases}
\]
Then the exact contribution in units of \(T\) is
\[
(A-2)|J|+\#\{g\in J:g<r_4\}+d\#\{g\in J:g\ge r_6\}.
\]
Both scores are computed on true full lifts with actual completion mass. Dropping one edge, changing a coefficient or equating the two real lower gates is unsafe.

## Common recurrence, exact separate bounds

On any true fixed exterior tape use the number \(k\) of exterior letters placed and the subset \(M\) of native labels already placed. Start with 1 at \((0,\varnothing)\). Appending a core label requires all its real predecessors and \(k\le h_i\); update the paid count along that transition by the exact displayed paid events; only advance the exterior tape once every deadline expiring at \(k\) is met. At \((\max h,[8])\), subtract twice the total mass. The original ancestry orders \(h\); the D9 boxes are \((7,4,6,4,3,5,5,6)\) and \((7,4,6,5,3,5,5,7)\), respectively. Parent/reference orientation is not imposed on every tape.

| row | monotone signatures | \(\sum N,\sum T\) | min \(S\) | uniform ratio \(S/N\) |
|---|---:|---:|---:|---:|
| #110 r2 | 22176 | 501178643, 247099794 | 264 | at least 399/6025 |
| #112 r2 | 28998 | 776513882, 801323677 | 9 | at least 9/1430 |

The common recurrence is a structured finite proof; the marked-gap identity is paper. Independent signed mask arithmetic agrees. These are separate sign obligations even though the recurrence is shared.

A sharp #112 real D9 width-five example has exterior masks (39,447,447,447,447), with the first below the other four and those four incomparable. On the identity true exterior tape the vector \((N,N_{21},N_{45},N_{74},N_{67})=(1430,618,460,433,446)\). One retained-word block owes four units of \(T\) and another disjoint block on that same tape gives five. Omitting the actual \(74\) event, or removing one copy of \(45\) or \(67\), fails on the full true tape. This is not a counterexample to the original signed score. For #110, the corresponding sharp broader instance uses (191,447,447,447,447), gives \(N=622,S=264\), and one negative retained block remains negative if only the single \(67\) event is restored; restoring the true extra events matters. Structures show physical realizability and true weights, not necessarily native majority admission or canonical terminality.
