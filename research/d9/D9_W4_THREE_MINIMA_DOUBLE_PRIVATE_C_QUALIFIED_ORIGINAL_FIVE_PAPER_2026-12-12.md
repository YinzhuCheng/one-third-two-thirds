# Three true minima, two actual private children: c qualifies in the unchanged fixed reference

Let P have genuine maximum incomparability degree at most nine, with precisely three true minima a,b,c. Define the complete second layer \(\mathcal C=\min(P\setminus\{a,b,c\})\). Let d,e be actual points with strict full predecessor set \(\{a\}\), and suppose \(\mathcal C\setminus\uparrow c=\{d,e\}\). In the fixed original reference the restriction to these five names is \(a,b,c,d,e\); it is not reversed or reordered by any conditioning. We prove the fixed inequality
\[
\Pr(b\prec a)+3\Pr(c\prec b)+2\Pr(d\prec c)+\Pr(e\prec d)>7/3
\]
under the actual full uniform extension law. In particular the four indicated forward comparisons cannot all be strictly >2/3. No b-qualification assumption is used, so this also handles the original only-c gate. Original-reference source joins are not performed here.

## The full conditional simplex; why b stays in the score

Remove the five names and fix the real complete retained order. Use actual first-successor cutoffs \(A,B,C,D,E\), or the true endpoint 1; the marked-coordinate constraints are exactly \(a\in[0,A],b\in[0,B],c\in[0,C],d\in[a,D],e\in[a,E]\), as no retained point is a predecessor of a mark. Let \(\xi\) be the first genuine exterior coordinate (or 1 when none). Every retained point is above a real member of the complete second layer, hence above c,d or e. Therefore
\[
\min(C,D,E)=\xi,\qquad A\le \min(D,E).
\]
D9 gives B,C true rank≤6 and D,E≤7, because each already has four or three marked incomparable names, respectively. A is also rank≤7 by the actual a<d,e relations. If a cutoff is 1 its rank is \(M+1\) for true retained size M. In particular \(A>\xi\) implies **C**, not B, has true first cutoff. That region is not discarded: it need not become pointwise positive merely because c must occur before a there, since c<a is not one of these prescribed edges.

For context a direct unweighted three-edge skip bound on \(a,c,d,e\) does fail at a true only-c example: take exterior chain \(x_1<\dots<x_6\) with \(a,c<x_1,d<x_2,b<x_6\), \(a<d,e\) and no true e successor. The complete layer is \(d,e,x_1\), with pred \(x_1=\{a,c\}\); width is four by antichain \(\{b,c,d,e\}\) and chains \((a,d,x_2,\dots,x_6),(c,x_1),(b),(e)\), and all degrees are at most nine (b and e reach nine). At cutoff roles \((1,6,1,2,7)\), exact extension counts for total and inverses \(c<a,d<c,e<d\) are \(425;158,89,90\). Their unweighted sum is below one. This is only a failure of that skip bound, not a claim that every skip score fails or of imbalance in the genuine P.

## The signed five-degree moment, with all real t states

For \(t=a\) write \(W(t)=(D-t)(E-t)\) and define
\[
\begin{aligned}
J&=\int_0^A W(t)\,dt,\quad
R=\int_0^A \min(t,B)W(t)\,dt,\quad
L(T)=\int_0^A(T-t)^2\,dt,\\
K&=\int_0^{\min(A,C)}(E-t)\big[(C-t)^2-(C-D)_+^2\big]\,dt,\\
F_{BC}&=\begin{cases}B^2&B\le C,\\2BC-C^2&B>C,\end{cases}\qquad
F_{DE}=\begin{cases}L(D)&D\le E,\\2J-L(E)&D>E.\end{cases}
\end{aligned}
\]
The exact marked-coordinate integral of \(3([b<a]+3[c<b]+2[d<c]+[e<d])-7\) is
\[
P=3CR+\tfrac92 F_{BC}J+3BK+\tfrac32 BCF_{DE}-7BCJ.
\tag{1}
\]
For example, given a=t, the inverse b<a has conditional probability \(\min(t,B)/B\); the inverse d<c contributes \(((C-t)^2-(C-D)_+^2)/(2C(D-t))\) for t≤C and zero otherwise. Multiply by the same full density \(BC(D-t)(E-t)\), not separate conditional mass estimates. This domain integrates all true marked slot multiplicities.

## Two sparse exact rank envelopes

In each real retained order convert the normalized Dirichlet spacings to unnormalized independent Gamma spacings. The homogeneous degree-five signed moment (1) changes by a common positive radial factor. If \(A=\xi\), order the roles B,C,D,E by true cutoff, starting with a role from C,D,E in case of ties, and coalesce A with the first. The independent base shapes are \(1,i,j,k\), the successive integer rank gaps. If \(A>\xi\), use C first and order the other roles A,B,D,E with \(A\le D,E\). Independent base shapes are then \(1,h,i,j,k\). All shapes beyond the first can be zero; their total is at most 6. The same score is used irrespective of numeric role order.

The following are componentwise lower Newton coefficients of \(\mathbb E P\); every unlisted coefficient of the product basis \(\binom{h}{u}\binom{i}{v}\binom{j}{w}\binom{k}{z}\) (omit h in first case) is nonnegative. Zeros at omitted degrees are harmless.
\[
\begin{array}{c|rrrrrrrrr}
A=\xi &000&100&010&001&011&101&111&120&201\\ \hline
&80&127&16&6&-9&-1&-4&-2&-2\\[1mm]
A>\xi &0000&1000&0100&0010&0001&0011&0101&&\\ \hline
&80&214&38&30&6&-6&-5&&
\end{array}
\]
Here is an explicit coefficient derivation by fixed symbolic arithmetic. In (1) write all cutoffs as the relevant prefix sums of \(U_0,U_1,\ldots\), keeping their order roles:
- \(J=ADE-A^2(D+E)/2+A^3/3\), \(L(T)=AT^2-A^2T+A^3/3\).
- Put \(u=\min(A,B)\); then \(R=u^2 DE/2-u^3(D+E)/3+u^4/4+B\big[J-J(u)\big]\), where \(J(u)\) is the same polynomial with A changed to u.
- Put \(s=\min(A,C)\), \(F=C^2-(C-D)_+^2\); then \(K=sEF-\frac{s^2}{2}(F+2EC)+\frac{s^3}{3}(E+2C)-s^4/4\).
Use the order of the compared roles to remove each positive-part symbol. Replace each \(U_0^r\) by \(r!\), each \(U_\ell^r\) for \(\ell>0\) by \(\sum_{q=1}^r r!\binom{r-1}{q-1}\binom{g_\ell}{q}\) for r>0 or 1 for r=0. This is the direct Gamma rising-factorial identity. For the first row the role orders are all suffix orders after the first role C,D, or E, and for the second row they are C followed by any order of A,B,D,E with A earlier than D and E (18 and 8 orders). The table lists their componentwise coefficient lower bounds, dropping all other nonnegative entries. As quick checks, the all-tied value is 80; order C,B,D,E with A=C has coefficient \(-6\) at 011, subsequent E-first orders can lower that coefficient to \(-9\). Order C,A,B,D,E has coefficient \(214\) at 1000 and \(-6\) at 0011. This is expansion of one fixed symbolic moment; no original cutoff rank values, paths or source models are checked for sign.

The lower-bound polynomials now prove positivity uniformly without any rank-case evaluation. For \(A=\xi\) the displayed envelope is
\[
80+127i+16j+6k-9jk-ik-4ijk-2i\binom j2-2\binom i2k.
\]
If \(i>0\), the debt terms involving i divided by i are \(ik+4jk+j(j-1)\le9+36+20<127\) by \(i+j+k\le6\) and integer i≥1. For i=0 there is no such debt. The remaining \(80+16j+6k-9jk\) is positive: when both j,k≥1 it is at least \(80+22-81=21\); otherwise it is at least 80. For \(A>\xi\) the envelope is
\[
80+214h+38i+30j+6k-6jk-5ik\ge 80-6k(i+j)\ge26
\]
because \(h+i+j+k\le6\). Thus both actual regions of every retained word give a strict true integral. The original weighted inequality follows after restoring the true radial normalization and summing the true full retained regions.

This proof keeps all four original adjacent edges of \(a,b,c,d,e\) on the same five-mark mass. It makes no appeal to a sampled order-dependent relabeling, skips no actual cutoff, and does not require any source count.

## Independent review and original source alignment

Review reproduced both strict Newton envelopes. When the integrals use A later than the first genuine exterior point, the real short cutoff is C, not B; the remaining mass is integrated up to A. The proof uses the same fixed original adjacent comparisons before and after each retained-order integration. The auxiliary skipped-edge counterexample does not affect this weighted proof.

Normalize the frozen `minima/coverage.json` (SHA-256 `87e83f77484aa6dc6048077962394c7ab54681cc74cd2851ab945ac7207206bd`) as in the [b-qualified c-first proof](D9_W4_THREE_MINIMA_DOUBLE_PRIVATE_FIXED_ABCDE_PAPER_2026-12-12.md). From the true two-private-child difference after the older 3,207 keys, select keys whose actual complete second layer is above c except for the two real a-only children and whose original c is before both children. Remove the entirety of the already counted b-qualified 172-key class. Exactly 48 complete keys, all 96 original aliases, no partial keys. Sorted genuine source tuple comma/LF digest `06d158b0bf479614dbcdb1b6447c15fe7ec2e854f685e8dadacf83b571172ba2`. Representative (0,0,0,1,1,4), type 14, aliases 021345 and 021435; it has a true child with sole predecessor c, so is not b-qualified. The 25 keys satisfying both b and c qualification were already counted in the b-branch and are not included.
