# D9 W7 C01: all assignments of the first q223 window key

**Claim.** For true cut \(q=(2,2,3)\), the seven labeled windows with multiset \(02,02,10,10,11,11,20\) have \(40Z-3H>0\) for **every fixed labeled path** with edge weights \(6,7,7,7,7,6\). The proof aggregates the actual complete words and covers all wing assignments, including mixed labels split between wings or on the right, and the 20 label at either available left slot. It also proves the same score for each whole exterior prefix of this key and for the physically reflected key with the path reversed. The native source and old-credit checks for this key and its reflection are recorded below.

## One bound for a genuinely disjoint account split

Let \(Z_0,H_0\) be the separated account, and \(Z_+,H_+\) the other legal exterior words of the actual cut. All normalized masses here are multiplied by \(13!\). Choose any fixed potentials \(b_i\) on the original labels and write \(T_{ij}=b_i-b_j+e_{ij}\) for the separated, unnormalized moments. If \(|e_{ij}|\le E\), then for every actual path, using its original labels, the telescoping potential term is at most \(7(\max b-\min b)\): it is exactly \(6(b_{i_1}-b_{i_7})+(b_{i_2}-b_{i_6})\). Thus
\[
40Z-3H\ \ge\
40Z_0-21(\max b-\min b)-120E-80Z_+.
\]
The final coefficient follows solely from \(h\le 40\) on every individual complete word. Each added outer order is counted with its true completion mass. This test does not need a favorable path, separate maximal prices by each outer state, or a bound for each wing allocation.

## Exact mass and pair moments for this key

Write \(a,b,c,d,e\) for lengths of gaps 1 through 5, excluding the two gaps unused by these windows. After the shared scaling they may be taken independent unit exponentials: the corresponding functional \(\mathcal L\) sends \(a^i b^j c^k d^l e^m\) to \(i!j!k!l!m!\), by equal-volume simplices or exponential integration. Window types \(A=10,B=20,C=11,D=02\) have multiplicities \((2,1,2,2)\). For the three true exterior orders the window length vectors and their products' moments are:
\[
\begin{array}{c|cccc|r}
& A&B&C&D&\mathcal L(A^2 B C^2 D^2)\\
\texttt{LLLUUU}&b+c&a+b+c&b+c+d&c+d+e&46928\\
\texttt{LLULUU}&b&a+b&b+c+d&d+e&2552\\
\texttt{LLUULU}&b&a+b&b+c&e&440
\end{array}
\]
These are the only three orders: \(U_1,U_2\) must follow \(L_2\) and \(U_3\) must follow \(L_3\). No order is given equal completion mass by assumption.

For the first row, write \(P=A^2 B C^2 D^2\) for the full length product. The separated moment \(T_{ij}\) is \(\mathcal L((P/(\ell_i\ell_j))K_{ij})\), where \(K_{ij}\) is the sum of gap length products with sign \(+1\) for a true ordered pair of distinct allowed gaps and \(-1\) for a reversed pair. The same-gap orientations cancel; the weight of same-gap words is still in the integral. The six explicit kernels and evaluated moments are:
\[
\begin{array}{c|l|r}
AB&-ab-ac&-6128\\
AC&bd+cd&9080\\
AD&bc+bd+be+cd+ce&26384\\
BC&ab+ac+ad+bd+cd&13808\\
BD&ac+ad+ae+bc+bd+be+cd+ce&28848\\
CD&bc+bd+be+ce+de&17512
\end{array}
\]
Same-type comparisons are zero by exchange of the two real names. Every entry follows by expanding the displayed linear forms and using \(\mathcal L\); this is a fixed moment identity, not a scan over configurations or paths. For example, in the third outer order the \((a,b,c)\) part of the mass is \(b^2(a+b)(b+c)^2\), with moment \(440/2=220\); \(e^2\) contributes the factor \(2\). For a separate verification, enumerating actual legal gaps from the three named outer words and weighting the occupancy factorials gives the same mass and pair moments.

Take potentials \((b_A,b_B,b_C,b_D)=(10000,14000,0,-16000)\). The six residuals in the displayed orientation are \((-2128,-920,384,-192,-1152,1512)\). In particular, \(E\le2200\) and the potential range is 30000. With \(Z_+\le2552+440=2992\), even if every added word has maximal positive path score,
\[
40Z-3H\ge 40(46928)-21(30000)-120(2200)-80(2992)
=\boxed{743760}>0.
\]

## Dependency and reusable idea

For this particular window key there is enough separated margin to pay for the entire true interleaved mass rather than closing each marked wing arrangement. This subsumes the previously isolated C01 right-split and alternative-left-placement score obligations **for this key only**. The earlier right-split theorem remains necessary proof evidence for its broader window types. It is not established that the same simple bound is strong enough across the other C01 window keys. **Native join.** The original fixed-majority-path outer bridge requires this true score for every unchanged named path in the complete fiber, exactly the quantifier above. The normalized key is `223:02,02,10,10,11,11,20`; the reflected key is `133:01,01,02,11,11,20,20`. Both meet the true cut endpoint rules. Each contains shallow labels, no 00, all capacities satisfied, and three labels with a wing deeper than one; neither is a separated q333 key nor a q222/q033 single-mixed key. Both therefore lie outside all six previous paper buckets and are distinct in the original non-reflection-quotiented directory. This removes two structured obligations, not one obligation for each wing assignment. The route does not select a new majority path after conditioning.
