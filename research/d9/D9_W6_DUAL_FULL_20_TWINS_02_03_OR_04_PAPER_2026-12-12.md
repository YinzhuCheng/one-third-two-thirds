# Double true 20, true 02/03 or 02/04, two different actual full mixed windows

## Exact capacity, actual charts and conclusion

Take real named \(T_1,T_2=20,\ R=02,\ S=0b\) with \(b=3,4\), and two different full-depth mixed names in \(\{31,22,13\}\). Name A the one with both earlier interval endpoints and B the later one; do not change their positions in the originally fixed path. Thus the true pairs are (31,22),(31,13),(22,13). Capacity does not remove any of them. Each distinct full mixed type occupies one of \(f_1,f_2,f_3\). On true right (02,03), \(n_0=1\) and \(f_0=0\); on (02,04), \(n_0=0\), \(f_0=1\). Even when real 13 is present, \(n_0+f_0+f_1\le2\). All other adjacency sums are at most 2 because these four pure windows add no other near-full or full slot. True 20 copies and R/S are separate actual names.

Keep all six real windows, all true exterior cuts, the original fixed path with weights \(5,6,6,6,5\), and its physical dual only by simultaneous actual path reversal. Then
\[
\boxed{H/Z\le8.97<28/3,\qquad 28Z-3H\ge1.09Z>0.}
\]
True 20 imposes \(L_2<U_1\), true R02 imposes \(L_4<U_3\), so charts are genuinely \(LL\,U^iL\,U^{j-i}L\,U^{4-j}\), \(0\le i\le j\le2\). Separation (0,0) is mandatory, and all other possibilities are retained only as allowed by the real cut and actual interval nonemptiness. The greater right upper bound does not create a new chart with \(j>2\), because the real 02 still exists.

## Real nested right difference and double-full moment on the same law

On a true chart write \(x=|20|,\ c=|02|,\ e=|S|-c,\ O=(U_1-L_4)_+\). Both true right windows start at \(L_4\), and the exact earlier-positive right edge and true overlap difference are
\[
 M_{RS}=\int ce\,x^2\ell_A\ell_B,\quad M_{SR}=-M_{RS},\quad
 (Z-M_{TR})-(Z-M_{TS})=\int O^2e x\ell_A\ell_B .
\]
Here e is \(|[U_3,U_4]|\) for S03, or \(|[U_3,U_4]|+|[U_4,U_5]|\) for S04; the first piece can actually be occupied by B13. The second piece is a genuinely unused right gap for every other label and may be added to S03 by the usual one-Gamma insertion, but the first piece is not unused. When comparing a right label with A/B, preserve the actual signed overlap under the other real right factor. None of these terms assume a shallow right endpoint for B13.

By the actual earlier/later ordering of full A and B their mutual moment is \(M_{AB}=Z-\int |I_A\cap I_B|^2x^2 c(c+e)\) and \(M_{BA}=-M_{AB}\). It may reach the entire actual chart mass when they are disjoint; no shallow-mixed bound on this chord is imposed. Set
\[
 D_T=(Z+M_{TR})/2,\quad D_R=(Z-M_{TR})/2,\quad D_S=D_T-M_{TS},
\]
with same \(D_T\) for the two distinct real pure-left labels, and
\[
 W=(M_{AR}+M_{AT}+M_{BR}+M_{BT})/4,\quad
 D_A=Z/2+W+M_{AB}/2,\quad D_B=Z/2+W-M_{AB}/2.
\]
Thus actual T–pure interior directions and A↔B are exactly zero after subtracting potential (the actual raw \(M_{AB}\) is retained at the path ends). The real R→S interior residual is \(\int ex(cx-O^2)\ell_A\ell_B\ge0\). Both unlike right labels still have their own rows and columns and their actual signed comparison, including at the last edge.

## One joint same-chart coefficient bound, not two normalized shape prices

As a proof square use the exact true interval densities \(A_0=B_0=22,\ A_1=31,\ B_1=13\), with both A/B expanded linearly in \(\alpha,\beta\in[0,1]\). The point (0,0) is only an algebraic baseline, not another D9 pair. These four density coefficients use true endpoints; in particular B13 ends at its real U4. For each fixed actual right label geometry and true chart, a cleared signed role slack is \(s_{00}+\alpha c_A+\beta c_B+\alpha\beta c_{AB}\), with coefficients
\[
 (c_A,c_B,c_{AB})=(s_{10}-s_{00},s_{01}-s_{00},s_{11}-s_{10}-s_{01}+s_{00}).
\]
Use in each \(s\) the actual two right lengths and signed rectangles from their combined geometric law, preserving the true B13/right tail interaction. The signed earlier-positive area on a pair of intervals is
\[
 (r_j-\ell_i)_+^2-(\ell_j-\ell_i)_+^2-(r_j-r_i)_+^2+(\ell_j-r_i)_+^2-|I_i||I_j|,
\]
times the other four true named factors. True degree-six gap monomials integrate by exponent factorial products at scale \(14!\). This also reproduces the exact unused tail append \([U_4,U_5]\) when S04 is used, without treating \([U_3,U_4]\) as independent.

For each of the four signed polynomial coefficients \(c_{\bullet}\) (with baseline \(c_0=s_{00}\)), take the minimum over b=3,4 of its true compulsory separated value, plus \(\min(0,\min_{b=3,4} c_{\bullet,i,j})\) over each other genuine chart. Call these lower numbers \(l_0,l_A,l_B,l_{AB}\). Then all true cut sums of this signed role slack are at least
\[
 l_0+\min(0,l_A)+\min(0,l_B)+\min(0,l_{AB}).
\]
Indeed the four actual term multipliers \(1,\alpha,\beta,\alpha\beta\) are nonnegative and the last three at most one. Each joint right-shape and signed A/B cofactor is formed on the same chart **before** taking these lower bounds. The two pure right roles are not exchanged. This is a uniform cofactor coefficient bound on the entire proof square, not a scan of complete true configurations or their cuts/paths. It proves both right geometries separately as specializations.

## Common actual 4-interior price, with one genuine endpoint diagnostic

In order R,T,S,A,B the role caps \(E,F,G\) in \(1/100\) units bound \(m_{ij}-d_i+d_j,\,5m_{ij}+6d_j,\,5m_{ij}-6d_i\), \(m=M/Z,d=D/Z\). The T,T entries denote two different actual names, never a loop. Interior T–pure and A/B zeroes are exact identities, not strict checks. Subtract the relevant form from the cap at \(10^4Z\) scale and apply the signed rectangle plus coefficient bound above. The strict role minima, aside from those exact zeroes, are \(1588800,1598400,1923200\) respectively at \(14!\times10^4\) scale.
\[
\begin{pmatrix}-&0&29&12&13\\0&0&0&3&5\\-3&0&-&22&4\\5&12&16&-&0\\3&13&19&0&-\end{pmatrix},\quad\begin{pmatrix}-&172&200&247&162\\466&548&464&532&531\\61&149&-&272&129\\484&643&435&-&533\\292&385&334&384&-\end{pmatrix},\quad\begin{pmatrix}-&-428&100&-221&73\\-134&-493&-114&-318&-95\\-116&-423&-&-246&-19\\-72&-437&0&-&-52\\-71&-343&41&-219&-\end{pmatrix}
\]
For actual fixed \(s,t\), \(I=V\setminus\{s,t\}\), use \(a_i=\tfrac12\max(0,\max_{j\in I\setminus\{i\}}E_{ij}/100)\), \(c_j=\max(0,\max_{i\in I\setminus\{j\}}(E_{ij}/100-a_i))\), one for each genuine interior name. Restore true s→v and u→t at the actual distinct interior neighbors v,u:
\[
 H/Z\le6\sum_{i\in I}(a_i+c_i)+F_{sv}/100+G_{ut}/100-6(c_v+a_u).
\]
Highest true endpoint class is T first/B last with v the other actual T and u=R, giving 8.97. The actual internal vectors on (R,other T,S,A) at scale 200 are \((29,3,22,16),(0,8,29,22)\), and the base is \(774/200\). The next endpoint role bounds are A,S with 8.90, T,S with 8.10 and A,B with 8.03. No fixed middle-order exception is needed. Counting distinct neighbor seats here prevents adding two hypothetical penalties on the same named role.

One genuine old identical-right terminal cap fails: take separated chart, true double20, R02,S03,A31,B13. Then \(Z=19570,\ M_{RS}=3086,\ D_R=2746\), so actual \(G_{RS}=-1046/19570>-.58\), the valid old 02/02 equal-type end cap. On the unchanged real fixed path \(T_1\to A\to B\to T_2\to R\to S\) one has \(H=94554,\ 28Z-3H=264298>0\). The obstruction is to an old local role estimate, not to the true score; this proof supplies a strict common all-cut bound for both geometries instead.



## Independent audit and frozen source join

The four coefficients, the actual shared tail and private final gap, the old-cap countercontrol, and the true endpoint maximum were independently reproduced. This is a paper proof using fixed moment arithmetic. Exactly 72 new source keys occur, 6 per combination of physical orientation, right pair, and full-mixed pair: 39922–39927, 39934–39939, 39946–39951, 39964–39969, 40502–40507, 40520–40525, 46663–46668, 46675–46680, 47135–47140, 51744–51749, 51756–51761, 52216–52221. Sorted decimal IDs with LF SHA-256 `7bbc9779f1c58af8c0d61cdffffaca35dc1a30d19e12b24629f3a595a9e202c4`. The frozen input TSV SHA-256 is `f8b556678f73c9a2cd93c409cf0253f16208f423d4149e369e7772865d92b1ae`. Disjoint from the original 3,659-key pure-paper overlay and from subsequent accepted no-00 pure-pair scopes: prior cases have at most one full mixed window, both shallow anchors, or two pure twins on each wing. This source check measures coverage, not positivity.
