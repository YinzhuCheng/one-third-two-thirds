# True double 20, right 03/03 or 03/04, and the unique true two-full mixed pair

## Exact capacity and actual three cut coordinates

Use true distinct names \(T_1,T_2=20,\ R=03,\ S=0b,\ b\in\{3,4\}\), and two unlike full mixed windows. Each true 03 is depth 3, so on (03,03) one has \(n_0=2,f_0=0\); on (03,04), \(n_0=f_0=1\). The sum \(n_0+f_0=2\) excludes \(13\) because that would give \(f_1=1\). The two full windows must be different, so the unique true pair is \(A=31=[L_1,U_2]\), \(B=22=[L_2,U_3]\). Both coexist because \(f_2=f_3=1\) and intervening near-full slot \(n_2=0\); all other adjacent sums are at most 2. The two actual left 20 windows add no such counts. Actual path positions of A and B are not exchanged.

Keep all six genuine weights, true exterior cuts, the same fixed path and weights \(5,6,6,6,5\). Reflection also reverses the actual path. Uniformly
\[
\boxed{H/Z\le7.01<28/3,\qquad 28Z-3H\ge6.97Z>0.}
\]

True 20 forces \(L_2<U_1\); true 03 forces \(L_4<U_4\) (not \(L_4<U_3\)). Thus the true external charts are \({\cal Q}_3=\{(i,j):0\le i\le j\le3\}\) with word \(LL\,U^iL\,U^{j-i}L\,U^{4-j}\). In a lower-cut encoding, let \(q_\ell\) mean the number of initial left points the given cut requires before \(U_\ell\). Its three nontrivial lower gates on this chart are
\[
 q_\ell\le 2+\mathbf 1_{i<\ell}+\mathbf 1_{j<\ell},\quad \ell=1,2,3.
\]
The fourth U gate is automatic since all four L precede U4. This gives the actual changed cut support; no inherited 02 gate \(j\le2\). Both genuine full intervals are nonempty in these charts since \(L_1,L_2<U_1\). If extra cut constraints remove another word, the lower bound below allows all nonseparated charts to be optional; separation \((0,0)\) remains mandatory.

## Actual mixed and right-tail diagrams

Write \(x=|20|,\ r=|R|,\ e=|S|-r,\ O=(U_1-L_4)_+\) on one real chart. The true ordered full pair shares precisely \([L_2,U_2]\); its actual signed compare is \(M_{AB}=Z-\int (U_2-L_2)^2x^2r(r+e)\), with \(M_{BA}=-M_{AB}\). The corresponding actual intersections of the two full names with R are \([L_4,U_2]_+\) and \([L_4,U_3]_+\): they are not interchangeable old 02 intersections. In real j=3 charts both full names finish before L4, so both directed comparisons A→R and B→R have raw moment exactly Z. For instance, on genuine \((i,j)=(2,3)\), the (03,03) numbers are \(Z=M_{AR}=M_{BR}=136,\ M_{AB}=56\); for true (03,04) they are \(Z=M_{AR}=M_{BR}=204,\ M_{AB}=84\) at \(14!\) scale. These positive chart masses would be lost if one re-used an 02 cut. Mixed roles are genuine distinct names and neither their support nor their original path positions are swapped.

The two true right names share L4, so \(M_{RS}=\int r e x^2\ell_A\ell_B\), \(M_{SR}=-M_{RS}\). For actual S03 \(e=0\) exactly; for S04 the only appended interval \([U_4,U_5]\) is a single unused real gap in all other five factors. Its Gamma mean is 1. Under the very same true chart, when S is a spectator the added integral keeps the original signed five-name box with this real gap; when S takes part the appended interval lies after every other actual window, giving \(+Z_e\) to each actual \(M_{iS}\), and \(-Z_e\) to \(M_{Si}\). For true chart j=3 the base right support is \([L_4,U_4]\) in both versions, not some extension from a nonexistent 02 window.

Set \(D_T=(Z+M_{TR})/2\) for both actual T labels, \(D_R=(Z-M_{TR})/2,D_S=D_T-M_{TS}\). Put \(W=(M_{AR}+M_{AT}+M_{BR}+M_{BT})/4\), \(D_A=Z/2+W+M_{AB}/2,D_B=Z/2+W-M_{AB}/2\). All T–pure interior residuals and both directions of A/B interior residual vanish exactly. The actual R→S residual equals \(\int ex(rx-O^2)\ell_A\ell_B\ge0\), following from the actual overlap-deficit difference \(\Pi_R-\Pi_S=\int O^2ex\ell_A\ell_B\) with \(\Pi_i=Z-M_{Ti}\). In particular one does not erase actual mixed/short-end first or last moments when these residuals vanish.

## Same cut, shared right-tail bound and actual endpoint price

For each cleared signed cap define \(s_{b,i,j}\) to be the exact actual signed chart integral, using the original six windows. For reproduction the earlier-positive area of the ordered intervals i,j is
\[
(r_j-\ell_i)_+^2-(\ell_j-\ell_i)_+^2-(r_j-r_i)_+^2+(\ell_j-r_i)_+^2-|I_i||I_j|
\]
times the four other genuine factors. One actual chart's elementary gap monomial integrates by its exponent factorial product, at homogeneous degree six and \(14!\) scale. The real S append is formed on the same chart before optional sign allowance; namely \(s_4=s_3+\delta_e\), with the genuine sign and exact same other moments just described. Therefore the simultaneous lower scalar for every real cut and either right geometry is
\[
 \min(s_{3,0,0},s_{4,0,0})
 +\sum_{(i,j)\in{\cal Q}_3\setminus\{(0,0)\}}\min(0,s_{3,i,j},s_{4,i,j}).
\]
Both full windows are their one true density here; no enumeration or convex mixture of nonexistent full choices is needed. The fixed local role/cell arithmetic is not a sign scan of all actual cuts or original full paths.

In order \(R,T,S,A,B\), the common role caps \(E,F,G\), in \(1/100\), bound \(m_{ij}-d_i+d_j,\ 5m_{ij}+6d_j,\ 5m_{ij}-6d_i\), \(m=M/Z,d=D/Z\). T,T entries are between two actual distinct real names. Exact zero entries for T–pure and A↔B interior are identities, not strict coefficient tests. Apply the preceding chart integral and lower rule to each cap-minus-signed form after multiplying by \(10^4Z\). Strict minima at \(14!\times10^4\) scale are \(2680000,2580000,2860000\) respectively.
\[
\begin{pmatrix}-&0&15&5&0\\0&0&0&4&5\\2&0&-&5&0\\0&3&1&-&0\\9&2&12&0&-\end{pmatrix},\quad\begin{pmatrix}-&146&119&155&108\\473&558&473&561&540\\68&146&-&155&108\\422&515&426&-&483\\333&381&349&376&-\end{pmatrix},\quad\begin{pmatrix}-&-454&35&-394&-298\\-127&-532&-120&-490&-360\\-45&-452&-&-394&-298\\-127&-514&-113&-&-360\\-55&-496&-32&-456&-\end{pmatrix}
\]
For actual endpoints \(s,t\), \(I=V\setminus\{s,t\}\), charge each of the four true interior labels separately:
\[
 a_i=\tfrac12\max(0,\max_{j\in I\setminus\{i\}}E_{ij}/100),\qquad
 c_j=\max(0,\max_{i\in I\setminus\{j\}}(E_{ij}/100-a_i)).
\]
With actual distinct first and last neighbors \(v,u\), the three genuine weight-six middle comparisons telescope, then restore two actual ends so that \(H/Z\le6\sum_{i\in I}(a_i+c_i)+F_{sv}/100+G_{ut}/100-6(c_v+a_u)\). Highest actual endpoint class is T first/S last: on (R,other T,A,B) the real \(1/200\)-scaled vectors are \((5,5,3,9),(9,3,5,5)\), base \(264/200\). True v=other T, u=R yields 7.01; v=A,u=R gives 6.98. Other high classes A,S and T,R give 6.49 and 6.39 respectively. No special real end or middle-order exception is necessary.



## Audit and exact source coverage

Independent review reproduced the three actual cut gates, the actual saturated moments, and the shared fixed endpoint bound. The frozen source selections (including physical reflection) are models 40094–40103, 40114–40123, 73105–73114, and 81472–81481. These 40 keys are disjoint from the initial paper union, all one-full or shallow-anchor scopes, and earlier genuinely double-full 02 right-pair scopes. Sorted decimal IDs with LF SHA-256 `3c68dcb31886bb2b0c5c1a910ad4adfde8482efc36b98fd559663a669135e2d6`; input TSV SHA-256 `f8b556678f73c9a2cd93c409cf0253f16208f423d4149e369e7772865d92b1ae`. No positivity depends on the source scan.
