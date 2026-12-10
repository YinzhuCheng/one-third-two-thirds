# D9 W7: close the split-right (1,4,1,1) fiber in C01

**Scope.** Use the true q=(2,2,3) cut, single pure far name \(f@1\), four near names \(N@2\) (two pure and two mixed), and distinct pure right names \(R@4,S@5\). The two right depths are in \(\{2,3\}\) and at least one is 2. All marked names retain their original depths, and the endpoint weights are 6, the four internal weights 7. The proof is for **all fixed paths** in this placement, not every placement of the original window multiset.

In the third outer word LLUULU, \(R\) cannot be in either its proposed wing gap 4 or center 3, since its true lower endpoint is \(L_3\) at position 5. Thus the fiber has just the base book and the true extra event \(I\), meaning all five pure names remain on their wings. The score threshold is \(40/3\) for both \(W_0\) and \(W_0(1+I)\). If \(J\) denotes both right marks outside, the split law equals the merged right-gap comparator's law divided by \(1+J\), precisely accounting for the lost shared factorial. Use the comparator's laws and scores only in the ways specified below; no original path or assignment is changed.

## Conditional rates and a common, analytic moment bound

Integrate the three singleton wing gaps separately. Conditional on central length \(c\) and common near length \(x\), the true outside rates for the three singleton marks are \(p=d_f/(c+d_f)\), \(b_R=d_R/(c+d_R)\), \(b_S=d_S/(c+d_S)\), and for each near name \(a_i=d_i x/(c+d_i x)\). These marked Bernoulli rates are independent conditional on these variables. Let \(\mathbf E\) denote the split **base** expectation. The old merged B04 bound on \(\mathbf E p\) is inherited: its subset law is log-supermodular (the log of a factorial is convex in the slot occupancy; depth products are modular), and \(1/(1+J)\) is decreasing. FKG says an increasing event's probability cannot rise under this tilt. Thus \(\mathbf E p\le1/2\).

In the split subset law itself, increasing one depth increases the probability of any increasing event, again by FKG. Dominate with all depths 3 except the physical right mark of smaller depth, set to 2. This is an upper comparison of positive mass events, not a different path score. The following exact numerator table is generated at that single dominating distribution, with total 296,568:
\[
\begin{array}{c|r}
a_i &215208\\
\max b_i &154296\\
p a_i\ \text{or largest }a_i b_j &121068\\
\max p b_i &90936\\
b_R b_S &78048\\
I &41472
\end{array}
\]
For clarity, all entries follow by integrating a single univariate polynomial against the unit exponential in \(c\). Write
\[
 L_j(c)=\sum_{k=0}^{4-j}\binom{4-j}{k}3^{k+j}(k+j)!\,c^{4-j-k}.
\]
For the full mass integrate \(L_0(c)(c+3)^2(c+2)\); to require \(j\) specified near names outside replace \(L_0\) by \(L_j\), and to require a singleton mark outside replace its \(c+d\) factor by \(d\). Thus this table uses exact moments at one dominating law, not a finite domain search. We will use the looser rational bounds
\[
 \mathbf E a_i\le .73,\quad \mathbf E b_i\le .53,\quad
 \mathbf E(pa_i),\mathbf E(a_i b_j)\le .41,\quad
 \mathbf E(pb_i)\le .31,\quad \mathbf E(b_Rb_S)\le .27,\quad
 Z_+/Z_0=\Pr_0(I)<.14 .
\]
All displayed decimals in inequalities are terminating rationals. Pointwise the within-near range is \(<.27\) (depth ratio at most 3); the within-right range is \(<.102\) (depth ratio at most \(3/2\)). These follow from \((\sqrt r-1)/(\sqrt r+1)\) for rates \(dt/(1+dt)\) of depth ratio \(r\).

## The positive right edge \(R\to S\)

This is the one edge whose split contribution can exceed the collapsed score: \(R\to S\) has conditional value \(b_S-b_R+b_Rb_S\). A reverse edge subtracts the product instead. Unit-weight signs along the full path sum to \(G\); its fixed weighted score is \(7G-e_1-e_6\) for the two original endpoint signs. The next estimates are on the real path, never on independent endpoint maxima taken from different assignments.

As preparation, along a path of near names and the consecutive right block, telescoping real near differences gives one of three expressions:
\[
 \begin{array}{c|l}
 \text{right block internal} & a_s-a_t+a_v b_S-a_u b_R+b_Rb_S\\
 \text{right block last} & a_s+b_S-a_u b_R+b_Rb_S\\
 \text{right block first} & -b_R-a_t+a_v b_S+b_Rb_S .
 \end{array}
\]
Here \(u,v\) are the real immediately preceding and following near marks when present, \(s,t\) the corresponding near endpoints, and a missing term never supplies positive mass. When both \(u,v\) occur,
\[
 \mathbf E(a_v b_S-a_u b_R)\le .27(.53)+.102(.73)=.21756.
\]

**Far mark internal, neither adjacent edge reverse-crossing.** If both neighbors are near, contracting \(u\to f\to v\) changes the unit-price upper bound by at most \(p(.27)\); its true pair sums to \((1-p)(a_u-a_v)\). If the neighbors are near then right, the unit-price forward chord overestimates after integration. In detail its excess kernel after clearing the three true marked factors is \(d_u d_Rxy(c-d_f)-d_fc(d_u x+d_Ry)\), keeping the actual right neighbor gap \(y\) unintegrated for this comparison. Integrate the other right singleton first. Each monomial of the nonnegative remaining factors induces independent Gamma means \(A,B,C\) with total at most 7, where \(A\) is central. The sufficient inequality is
\[
 (1-d_f/A)(7-A)\le 4d_f/3.
\]
For \(A\le d_f\) the excess is already nonpositive; otherwise its left side is at most \((\sqrt7-\sqrt{d_f})^2\le(\sqrt7-\sqrt2)^2<8/3\). The sufficiency follows from \(d_u,d_R\le3\) and reciprocal AM–GM in \(B,C\). Thus the same upper cost \(.27\mathbf E p\le .135\) works in either case.

For an internal right block the expected unit value is at most \(.27+.21756+.27+.135\), affordable even with two full endpoint corrections. For a first right block it is at most \(.102+.27+.135\), since \(-b_R+a_v b_S\le b_S-b_R\). For a last right block it is at most \(.73+.53+.27+.135=1.665\); crucially its actual final discount contributes at most .102, and the initial one at most \(1/2\). Indeed, it starts near; the first edge is near–near or near→far, of sign at least \(-.27\) or \(-p\). The last edge is the marked ascending pair. Thus this last case is at most \(7(1.665)+.102+.5=12.257\).

**Far mark internal with reverse crossing.** The block is \(R,S,f,v\) with \(v\) near. The actual two-edge reverse sum is \(-(1-p)(b_S+a_v)\). When the right block is internal the expected full unit value is consequently at most \(.27+.27+.31+.41=1.26\): the expression is \(a_s-a_t+b_Rb_S-a_u b_R+p(b_S+a_v)\). When the right block is first the expression is \(b_Rb_S-b_R-a_t+p(b_S+a_v)\), no larger by the same bound. Two full endpoint correction units still fit below 12.257.

**Far mark last.** With near predecessor \(t\), add \(a_t-p(1+a_t)\) to the previous unit expression. The worst of the eligible cases (internal or first right block) is bounded by \(.73+.21756+.27\). With right predecessor \(S\), the previous block was last and the added score is \(-b_S-p(1-b_S)\), giving at most \(.73+.27\). Both fit with two full endpoint units.

**Far mark first.** With right successor \(R\), add \(p+(1-p)b_R\) to the previous first-right expression; the expected unit value is at most \(.5+.41+.27\). With a near successor and right block internal, the added score is \(p-(1-p)a_s\), giving at most \(.5+.41+.21756+.27\), also fine with two full corrections. With near successor \(v\) and right block last, retain the actual end weights. Let \(u\) be the last near name. The exact weighted expression is
\[
 6p+(1+6p)a_v+b_R+6b_S+6b_Rb_S-7a_u b_R .
\]
This is bounded in expectation by \(3+.73+6(.41)+.53+6(.53)+6(.27)=11.52\). Thus **every ascending path** has \(H_0/Z_0\le12.257\).

In the all-pure extra part, the real two right names remain outside, so the split does not change the relative four mixed-state masses: they are \(1,\frac32d_1,\frac32d_2,6d_1d_2\). The expected number of centered mixed names is at most \(8/31\); recentering each increases the score by at most 7. With all names outside the actual ascending score is at most 19: the collapsed non-tight paths have price at most 9 and the right edge adds at most 7. The other collapsed tight topology \(Q,f,N\) with original endpoints near→right would separate the right pair and cannot occur. The remaining tight topology has \(f\) first then near. If its right block ends the path the actual all-outside price is \(6+7+6=19\); if the path ends near, its collapsed price is at most 7 by the three-level telescoping potential, and the correction is at most 7. Hence \(H_+/Z_+\le19+56/31\). With \(r=Z_+/Z_0<7/50\),
\[
 (H_0-\tfrac{40}3 Z_0)+(H_+-\tfrac{40}3 Z_+)
 \le Z_0\left[\tfrac{12257}{1000}-\tfrac{40}3+\tfrac7{50}(\tfrac{645}{31}-\tfrac{40}3)\right]<0 .
\]
This proves the ascending case in both real books even when the extra part alone is negative.

## Other right orders and the native boundary

When the right marks are nonadjacent or appear in descending adjacency, the actual score is no larger than the score obtained by collapsing just those comparisons, with the **split** density unchanged. Here the B04 median/endpoint proofs transfer: separate right singleton rates share the same \(c\) and have the same depth-ratio bound, the forward comparison above still has Gamma total at most seven, and the old increasing-event mass caps hold by the tilt \(1/(1+J)\). In the extra book \(I\) fixes the two right outsides, so its collapsed relative four mixed-state masses are unchanged. Hence the previously proved collapsed two tight bounds and non-tight \(115/9,335/31\) bounds apply to the real split law and give strict positivity as well.

The highlighted obstruction in C01 is now solved for this whole fixed placement, including the actual ascending \(R@4\to S@5\) orientation. Reflection together with full path reversal gives the true q133 dual. Further possible placements and the source-to-whole-key coverage are separate. This does **not** add any exact-width native key or retire the broader finite guard covering different placements.


## Complete right-wing placement for the fixed left assignment

The same physical law also allows the restored right wing assignments \(4,6\) and \(5,6\) when a right name is a true 03. Sorting the two distinct wing slots never changes any signed comparison with a left or central name. In the two orders LLLUUU and LLULUU all these right-assigned names are legal; LLULUU still contributes exactly \(W_0I\). In LLUULU, a right pure name must use a wing slot at least 5. Thus for \(4,6\) the third order is empty, and the above proof transfers without alteration; for \(5,6\) it contributes **one additional real copy** of \(W_0I\). It is not enough to use the previous one-copy mass bound twice.

For \(5,6\), the right types must be \(02,03\): the name at 6 must be 03, the other is right pure of depth at least two, and true capacity forbids a second 03. The two left pure near names have at least one depth 1. Indeed, the far left name and these two near names cannot all be depth ≥2: the only pure left types of depth ≥2 are 20 and 30, and \(n_2+f_3\le2\) and \(f_3\le1\). Also \(n_0=f_0=1\) implies \(f_1=0\), so no 12 occurs; the two mixed near depths are at most \((2,3)\). If a near pure name is 30, then the far name is 20 and \(n_2+f_2+f_3\le2\) forces \(f_2=0\), so both mixed depths are 2.

Consequently the entire positive event \(I\) is dominated, by FKG monotonicity in depths under the actual split law, by one of just two vectors: \(d_f=3\), near pure \((1,2)\), near mixed \((2,3)\); or \(d_f=2\), near pure \((1,3)\), near mixed \((2,2)\), with right depths \((2,3)\) in either case. For any such vector, integrate the single polynomial
\[
 (c+d_f)(c+2)(c+3)\sum_{S\subseteq N}|S|!\prod_{i\in S}d_i\,c^{4-|S|}
\]
against the unit exponential. To require \(I\), replace the three singleton factors by their depths and restrict the inner sum to contain the two specified pure near names. The two resulting \((Z_0,Z_+)\) pairs are \((93636,6408)\) and \((79488,4464)\). Each has \(Z_+/Z_0<7/100\). Thus the **two-copy** signed correction has the same bound \(2Z_+/Z_0<7/50\) used above. The base and extra price bounds did not depend on the actual ordinal distance of the two distinct right slots, so the proof closes the third genuine order as well.

Finally, if both right labels occupy the same slot, that slot is necessarily 4 or 5 under the capacity excluding two 03s. At 5 use the original B04 three-order proof; at 4 the real third contribution disappears, while the base and extra block masses and prices coincide with their gap-5 comparator. The one-copy book is the midpoint of the base and two-copy books and passes. Therefore **all right assignments with both pure right depths at least 2 are covered when the fixed left assignment is the one in this theorem**, including the case 02+03. This does not cover a different left assignment, different mixed placement, or automatically upgrade an original key.
