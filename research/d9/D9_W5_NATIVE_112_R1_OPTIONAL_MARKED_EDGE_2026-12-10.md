# Width 5 native #112 r1: actual relation and score must be transported together

Pinned continuation_085 two-chain certificate SHA-256 7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83. The literal mode-0 row is \(\texttt{01235467}\), \(\texttt{[[1,5],[8,1],[9,7],[11,1],[14,1]]}\), core predecessors \((0,0,1,1,2,5,13,47)\), score
\[
 T=S/3=5N_{21}+N_{53}+7N_{45}+N_{64}+N_{76}-5N.
\]
Dropping 7 binds #23 r6 but not its terminal requirement. The original \(P\setminus\uparrow0=\{1,4\}\) imposes \(h_0=0\) on all true exterior words. No \(h_4=0\) requirement is imposed.

## One true intersection law, different signed measures

Compared with #110 r1, the actual relation \(3<7\) adds 3 to the predecessors of any exterior successor of 7 not already above 3. Its other ancestors are already predecessors of 7; exterior order stays unchanged in the native initial-ideal setting. In a fixed exterior tape, \(h_3\) becomes \(\min(h_3,h_7)\); \(h_7\) is unchanged. In particular one may compare on exactly the same old hats only when the earliest true cutoff for 3 does not move (a sufficient condition is that all exterior successors of 7 are already above 3). Concrete valid nonterminal predecessor masks \((19,19,19,167)\) change to \((19,19,19,175)\) and move \(h_3\) from 4 to 0 on order \((11,8,9,10)\). The masks \((19,19,19,239)\) give an unchanged-incidence example. These are original incidence checks, not a global majority assertion.

Even when the marked incidences stay fixed, \(3<7\) removes the actual words with \(7<3\), while the retained words change score. If \(T_{110}(w)\) is the signed contribution of a complete word in the old row, the exact transfer is
\[
 T_{112}=T_{110}
 -\sum_{w:\,7<3}T_{110}(w)
 +\sum_{w:\,3<7}\big([2<1]+2[4<5]-1\big).
\]
For a real common width-five D9 tape from masks \((39,295,39,1919,1919,1919)\), the old total is 1186 on 6250 words; the 680 removed words have signed sum 580 (including negative subtotal -490 and positive 1070), and the retained-score shift is -449. The new total 157 demonstrates both kinds of debt; neither conditioning on a new relation nor taking a subset retains old sign by monotonicity.

For exact counting use the common marked-slot theorem: first fix real 4, then insert independently 6,7 into the actual slit holes including their true predecessor constraints, namely using \(3<7\) in the 7 release. Count \(6<4\) by a unary slot restriction, while \(7<6\) includes one of the two real orders in a shared hole. The retained-prefix signs need pooling: on a sharp actual exterior tape one retained native order \(\texttt{01235}\), summing all actual 4 slots, has subtotal \(T=-666\); a disjoint retained order \(\texttt{02135}\) has \(T=896\). This does not assert universal matching between these two blocks.

## Shared finite sign, independently audited

Use the actual monotone caps \((7,4,6,5,3,5,5,7)\), with \(h_0=0\), and the true prefix recurrence on (native predecessor set, exterior prefix length). Comparisons may be counted by adding their actual precedence separately to the true base. The 16,443 hats give checksums \(\sum N=278452517,\ \sum T=398493844\). The exact minimum \(T=56\) and relative minimum \(T/N=14/1565\) occur together at \(h=(0,0,0,3,3,0,3,7)\), with
\((N,N_{21},N_{53},N_{45},N_{64},N_{76})=(6260,2896,2796,1440,2460,1540)\).
The independent reconstruction from 210 original core words agrees. Hence raw \(S\ge168\) and \(S/N\ge42/1565\).

The true sharp width-five D9 fixture has exterior predecessor masks \((39,295,39,1919,1919,1919,1919)\). Even dropping \(h_0=0\) gives a physical D9 width-five countercontrol, not just a profile: \((2,295,295,1919,1919,1919,1919)\), \(N=14360,S=-1122\). The count is among six ungated negative hats; the bad fixture's first exterior point is not above 0. Neither says anything against the actual native row. This is a separate finite common sign guard, with no whole-width fraction assigned.
