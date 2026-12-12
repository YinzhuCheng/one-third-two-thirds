# Three true minima, middle c: fixed-score obstruction and a genuine common-support theorem

Let a,b,c be the original three true minima of a D9 poset. The full second layer is \(\mathcal C=\min(P\setminus\{a,b,c\})\). Let d,e be the two actual points with full strict predecessor set \(\{a\}\), with \(\mathcal C\setminus\uparrow b=\{d,e\}\). Fix the original reference \(a,b,d,c,e\) on the five names. All probabilities below are for the original uniform full linear extensions. The proof is by original-P gates, never switching comparison weights after choosing a retained word.

## What b having no true private child does and does not imply

If \(b\) has no actual \(\{b\}\)-child, all other second-layer masks are among \(\{a,b\},\{b,c\},\{a,b,c\}\). The \(\{a,b\}\) option cannot be ignored. Indeed choose true exterior chain \(x_1<\cdots<x_6\), impose \(a<d,e\) and \(b<x_1\), let e have no successor, and take:
1. \(d<x_1,\ c<x_4\);
2. \(d<x_1,\ c<x_5\);
3. \(a<x_1,\ d<x_2,\ c<x_5\).
Unlisted relations are only transitive consequences. The retained endpoint ranks \((A,B,C,D,E)\) are respectively \((1,1,4,1,7),(1,1,5,1,7),(1,1,5,2,7)\), with 7 the actual endpoint. In cases 1/2, \(\mathcal C=\{d,e\}\); in case 3, \(\mathcal C=\{d,e,x_1\}\) and \(x_1\) has exact predecessor set \(\{a,b\}\). All satisfy true D9: e is incomparable with exactly b,c,d and six exterior names; c has the four marked incomparable and at most four exterior incomparable; b,d,a and each exterior have at most four incomparable. Each has antichain \(\{b,c,d,e\}\) and an explicit four-chain cover, with first chain a,d,x1,…,x6 in cases 1/2 and a,d,x2,…,x6 in case 3 (then add chain b,x1 instead of singleton b; c and e are singletons in all cases).

Here is the exact fixed-score countercontrol. Columns use the indicated **ordered** inverse events, followed from left to right as written.
\[
\begin{array}{c|r|rrrrrrrr}
 &Z&b<a&c<a&d<b&c<b&e<b&c<d&e<d&e<c\\\hline
1&199&61&34&69&56&24&73&32&57\\
2&228&70&34&79&56&27&73&36&77\\
3&377&140&59&79&83&36&146&81&126\\\hline
37\cdot1+248\cdot2+20\cdot3&71447&22417&10870&23725&17620&8304&23725&11732&23725
\end{array}
\]
The integer rows can be recovered by successive adjunction of an unplaced mark within its allowed retained rank, or the next exterior chain point once its mark predecessors have appeared. This is a five-name recurrence: a state consists of the placed mark set \(S\) and number j of placed exterior points; add any mark whose cutoff rank exceeds j subject to having a placed before d/e, or add the next exterior position if all marks with cutoffs at most \(j+1\) have been placed. For an inverse column count the transition that places the first member before the second. All eight combined inverse values are strictly below \(71447/3\). This is an exact obstruction to **one nonnegative global linear score of these eight comparisons across the b-no-private gate**, even though each individual actual P may have a balanced pair. The combination is not a single original P and is not used as a distribution in the positive proof.

The earlier three-P countercontrol used the same first two rows and \((2,1,5,2,7)\) as its third, obtained by dropping \(a<x_1\) from case 3. Then \(x_1\) is a true b-private child. For preservation of that previous diagnostic, its exact third row in the same column order is \((438;201,80,79,90,36,175,90,141)\). The multipliers \((9,70,4)\) give \((19503;6253,3006,6467,4784,2250,6467,3168,6467)\), again all inverse columns strictly below a third. The new table shows why merely excluding that old third P does not solve the gate.

## A complete positive subgate: all other second-layer points above both b,c

This is exactly the b-no-private branch with **no true \(\{a,b\}\)-only child**. The three fixed inverse events satisfy
\[
\Pr(d<b)+\Pr(c<d)+\Pr(e<c)\ge1.
\]
Consequently the three corresponding forward comparisons in the fixed original order cannot all be strictly >2/3. No strictness beyond \(\ge1\) is needed.

Remove the five actual marks and keep the complete true retained order, as in the prior proofs. Given the ordered exterior coordinates, their joint domain is \(a\in[0,A],b\in[0,B],c\in[0,C],d\in[a,D],e\in[a,E]\). Here cutoffs are the coordinates of first true retained successors, or 1. The first possible exterior coordinate is \(\xi\). Each real retained point is either above d/e or above **both** b,c, by the complete layer. Hence
\[
\min(B,D,E)=\xi=\min(C,D,E),\qquad A\le\min(D,E).
\]
Degree bounds are \(\operatorname{rank}(B),\operatorname{rank}(C)\le6\), \(\operatorname{rank}(D),\operatorname{rank}(E)\le7\), using four or three marked incomparable points respectively. The exact joint weight at a=t is \(BC(D-t)(E-t)\), not a uniform choice of retained word. The target minus its unit baseline has the conditional sign kernel
\[
\Pr(d<b\mid t)-\Pr(d<c\mid t)+\Pr(e<c\mid t).
\]
It is nonnegative pointwise if \(B\ge C\) by stochastic monotonicity of the root windows, or if \(E\le D\) by stochastic monotonicity of the two child windows. This includes every \(A>\xi\) case since then \(B=C=\xi\); no mass is dropped. In the remaining case \(B<C,D<E\), the simultaneous two minima-of-cutoffs equalities force \(D=A=\xi\). If \(E\le B\), the true kernel is still nonnegative: its nonnegativity is
\[
2C-(E+t)\ge (C-B)(D+t)/B.
\]
The left side is at least \(2(C-B)\) by \(t\le D\le B\) and \(E\le B\), the right side at most that.

Thus assume \(D=A=\xi\le B<C\) and \(E>B\). Multiply by the entire conditional true mass and integrate \(t\) throughout its actual interval \([0,D]\). The signed integral is
\[
P(E)=\frac{D^2}{2}\left[(B-C)\left(\frac23 ED-\frac14 D^2\right)+B\left(\frac12 C^2-\frac13 CD+\frac1{12}D^2-\frac12(C-E)_+^2\right)\right].
\]
The \(-\frac12(C-E)_+^2\) term is the clipped triangular moment; it is not a new term attributed to a different word. In particular \(P(E)\) is concave in E for fixed \(D,B,C\), and affine decreasing for \(E\ge C\).

Work with unnormalized Gamma gaps of the same ordered simplex; the homogeneous fifth-degree signed integral differs by a common positive radial factor. If \(B<E<C\) in actual cutoff order, conditional on the unnormalized \(D,B,C\) the location fraction \(v=(E-B)/(C-B)\) has the Beta law with actual shapes \(\operatorname{rank}(E)-\operatorname{rank}(B)\) and \(\operatorname{rank}(C)-\operatorname{rank}(E)\), independent of \(D,B,C\). Thus the pointwise concavity chord survives integration with its **constant** weight \(Ev\), and it suffices to prove \(\mathbb E P(C)\ge0\), since \(P(B)\ge0\). For \(E\ge C\) use its actual independent increment E−C. With \(i=\operatorname{rank}(B)-1,\ j=\operatorname{rank}(C)-\operatorname{rank}(B),\ k=\operatorname{rank}(E)-\operatorname{rank}(C)\), \(i,j,k\ge0,\ i+j+k\le6\). This contains the endpoint comparison \(E=C\) at k=0, even if the question being analyzed has \(E<C\).

Indeed put unnormalized \(D=U,B=U+X,C=U+X+Y,E=U+X+Y+V\) with independent Gamma increments of shapes \(1,i,j,k\). From the above polynomial with no clipping one obtains
\[
24\mathbb E P(E)=12(30+4j-4jk-j(j-1))
+504i+144ij+312\binom i2+24i\binom j2+48\binom i2j+72\binom i3 .
\]
For example apply \(\mathbb E U^s=s!\) and the rising factorial moments \(\mathbb E Y^s=j(j+1)\cdots(j+s-1)\) to the displayed \(P(E)\); the E increment enters linearly so its only possibly negative term is \(-48jk\). The first bracket is at least \(30+4j-4j(6-j)-j(j-1)=(j-3)(3j-10)\), nonnegative for every nonnegative integer j. All other terms are nonnegative. Thus the full true signed mass is nonnegative per retained order and the stated original fixed comparison sum follows.

This closes exactly the subgate without b-private and without \(\{a,b\}\)-only real second-layer child. It is not proof of the separate branch where an actual \(\{a,b\}\)-only child exists. Here the degree cap and actual shared stopping rank permit an unweighted three-edge guard; no source or conditional window signs are enumerated in the positive proof.

## Independent review and original source alignment

Independent review reproduced the three full-poset ledgers in the negative control and the exact positive same-weight Beta–Gamma moment in the additional common-support class. The positively weighted combination of three poset ledgers is only a witness against using one universal nonnegative weight vector on the larger class; it does not refute the existence of a fixed balanced pair in any of the original posets. The positive argument preserves the fixed projection of the original majority reference.

Normalize the same frozen `minima/coverage.json` as the [c-first proof](D9_W4_THREE_MINIMA_DOUBLE_PRIVATE_FIXED_ABCDE_PAPER_2026-12-12.md), SHA-256 `87e83f77484aa6dc6048077962394c7ab54681cc74cd2851ab945ac7207206bd`. Among b-qualified c-middle keys, require every other real second-layer label to be above both b and c, on all source aliases. Exactly 17 complete keys (92 aliases), with no partial keys, satisfy the criterion, disjoint from the earlier paper floor and both c-end subfamilies. Sorted comma-numeric LF digest `b9bf1f5b9dfb59474e01f6eb7c94f695e6ac7f6a017f9f270f9aa4cfdb79eb80`. Example accepted normalized sequence (0,0,1,0,1) has all four type-4 aliases 01324,01423,02314,02413; adjacent type-14 (0,0,1,0,1,2) is excluded. The remaining 43 c-middle keys at this entrance are not promoted.
