# Width five: native #229 ref 3, the entire true h8=1 room

Use the [original marked core and reference score](./D9_W5_NATIVE_229_R3_SOURCE_AND_TWO_PAPER_ROOMS_2026-12-10.md). All calculations are on one actual fixed exterior tape, with original mode 0 and \(T=[5<4]+2[6<8]-1\). The known rooms \(h_6\le h_8\) and [\(h_4=0,h_8=1<h_6\)](./D9_W5_NATIVE_229_R3_H8_ONE_H4_ZERO_PAPER_2026-12-10.md) leave only \(2\le h_6\le4,\ h_8=1,\ h_4>0\) here.

An exterior gap \(j\) is preceded by precisely \(j\) exterior points. Since \(5<8\), the true 5 is always before exterior point 2. Words placing 4 at gap at least 2 have \([5<4]=1\) and are pointwise nonnegative. In the remainder, cap 4 at gap 1, with both gaps 0 and 1 genuinely available. Also \(1<8\) implies \(h_1\le1\). Keep literal 7 at its actual gap \(j\).

## Rank identity for the ordered pair 1,4

The ordered stem on \(0,2,3,5\) is one of 0235, 0253, 0325. Mark the first exterior point at the actual split. Insert 8 after its stem predecessors and through gap 1, and 7 after its stem predecessors, at its given gap. When both fit in a common slot retain both named orders. Eligible late atoms among \(0,2,3,5,8\) are
\[
\varnothing,\quad 8,\quad38,\quad58,\quad358,\quad258,\quad2358,
\]
using the original \(h_0=0\). Real caps may delete whole atoms; the first two always fit. In a stem with those insertions let \(a=\mathrm{pos}(8)\), \(d=\max(\mathrm{pos}(2),\mathrm{pos}(3))\), \(b=\mathrm{pos}(5)\). A slot \(i\) is after \(i\) symbols. Insert 1 in slot \(i\) before both 7 and 8, within its prescribed actual gap, then insert 4 in one of the original slots \(g\in[i,H]\), where \(H\) is the last slot before exterior point 2. For \(g=i\) use the unique order 1,4. This is reversible by removing 1 and 4 and retains every actual order exactly once.

Put
\[
 X=a-d+[d\le i<a],\qquad V_0=5-\mathrm{gap}(8)+[8<7,\ j\le4].
\]
Here \(X\) gives the number of slots for 6 before 8 after 1 is placed; placement of 4 adds one precisely for \(d\le g<a\). After 8 the number of slots for 6 is at most \(V_0+[g\ge a]\), using \(h_6\le4\). Holding 7 at a genuine late gap beyond the fourth makes no contribution to this bound. The replacement of \(h_6\) by 4 can only enlarge losses after 8; every slot counted before 8 is genuine since \(h_6\ge2\).

Cut the interval of \(g\)'s into \(G_0=[i,\min(H,b-1)]\) and \(G_1=[\max(i,b),H]\), with empty intervals counted as zero. Since \([5<4]=[g\ge b]\), summing the score over returning 6 and 4 gives the lower bound
\[
 |G_0|(X-V_0)+|G_0\cap[d,a-1]|-|G_0\cap[a,\infty)|
  +2|G_1|X+2|G_1\cap[d,a-1]|.
\]
Counts here are integer interval lengths, not a test over a set of cutoff signatures.

## Same-tape balance

For explicit hand checks, summing the interval expression over the three listed stems, the legal 7/8 orders and the slots for 1 gives the following values. The columns are the seven atoms in the listed order. The first array uses 1 before the first exterior point; the second uses 1 in gap 1 (only when permitted by the true tape).
\[
\begin{array}{c|rrrrrrr}
j &\varnothing&8&38&58&358&258&2358\\\hline
0&566&598&0&0&0&0&0\\
1&178&986&108&392&102&66&98\\
2\text{--}4&118&298&16&84&-15&-3&-22\\
\ge5&144&324&22&112&6&9&3
\end{array}
\qquad
\begin{array}{c|rrrrrrr}
j &\varnothing&8&38&58&358&258&2358\\\hline
0&0&0&0&0&0&0&0\\
1&0&168&66&244&216&126&412\\
2\text{--}4&0&50&18&72&54&32&90\\
\ge5&0&50&18&74&58&35&105
\end{array}
\]
Zeros may indicate infeasible atoms. The four lower bounds are \(1164,1164,376,468\), keeping only the mandatory atoms in the first array and debiting every negative entry even when its atom is actually absent. The second array adds no debt. Each exterior tape and gap of 7 is accounted for separately, with no reuse of a positive word. Hence the complete room is strictly positive.

Combining with the previous two papers, native #229 ref 3 is now paper-covered when \(h_8\le1\) or \(h_6\le h_8\). The remaining room is \(2\le h_8<h_6\le4\). This is not an ambient width-five coverage fraction.
