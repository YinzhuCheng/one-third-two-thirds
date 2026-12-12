# Middle c, one actual extra child x before c: fixed two-comparison theorem

Let P be a genuine D9 poset with exactly three true minima a,b,c. The complete second layer is \(\mathcal C=\min(P\setminus\{a,b,c\})\). Assume \(\mathcal C\setminus\uparrow b=\{d,e\}\) with d,e having full predecessor set \(\{a\}\). Among the other second-layer points, exactly one actual name \(x\) is not above c. Its predecessor set is either \(\{b\}\) or \(\{a,b\}\), and every other point of \(\mathcal C\setminus\{d,e,x\}\) is above both b,c. Suppose the fixed original reference restricts to \(a,b,d,c,e\) on its first five marked names and has the new fixed order \(x<c\) (no restriction on the true reference order of x relative to d apart from comparability). Then in the full original uniform law,
\[
\Pr(b\prec a)+\Pr(c\prec x)\ \ge\ \frac7{10}\ >\ \frac23 .
\]
Thus the two original forward comparisons \(a<b,x<c\) cannot both be strictly >2/3. Width four is allowed but is not needed beyond the given layer and degree conditions. No claim about the opposite original direction \(c<x\), multiple exceptional marks, or source keys is made.

## Exact domain and true first-coordinate consequence

Delete the six names, and keep each full original order of the remaining points, using its true ordered simplex, not equating probabilities across retained orders. Write \(A,B,C,D,E,X\) for actual first retained-successor cutoffs or endpoint 1; let \(\xi\) be the first actual retained coordinate (1 if none). The conditional marked constraints are
\[
0\le a\le A,\quad 0\le b\le B,\quad 0\le c\le C,\quad
a\le d\le D,\quad a\le e\le E,\quad b\le x\le X
\]
with the sole extra \(a\le x\) in the shared \(\{a,b\}\) case. These are the complete relations involving marked points once cutoffs are fixed, since none has a retained predecessor. In particular \(A\le D,E,\ B\le X\), and all cutoffs are at least \(\xi\). The actual rank of C is at most five, because c is incomparable with all other five marked points. This includes the endpoint rank \(M+1\) when c has no retained successor.

Where the **complete** second layer matters: every actual retained point has a member of \(\mathcal C\) weakly below it. The latter is either d, e, x, or genuinely above b,c. Hence
\[
\min(C,D,E,X)=\xi.
\]
We need precisely the implication \(x>\xi,\ x<C\ \Rightarrow\ \min(D,E)=A=\xi\). A realizable truncation of the second layer would not suffice. Write the fixed signed test for the entire proof as \([b<a]+[c<x]\); no new reference is chosen below.

## First piece: real x at most \(\xi\)

All of \(B,X,C\) are at least \(\xi\). In the private case, if \(a>\xi\), then \(b<x\le\xi<a\) and the score is pointwise ≥1. In the shared case \(a\le x\le\xi\) by its real relation. We now integrate only \(a\le\xi\) in this piece, with no loss or reuse of the complementary mass.

Use the positive **exact** expansion \((D-a)(E-a)=(\xi-a)^2+(\Delta_D+\Delta_E)(\xi-a)+\Delta_D\Delta_E\), where \(\Delta_D=D-\xi,\Delta_E=E-\xi\). Let \(p=0,1,2\) denote a power of \(\xi-a\) and \(\Delta\) the corresponding gap monomial of degree \(2-p\) (split the middle sum). At fixed outer coordinates, rescale \(a,b,x\) by \(\xi\). In this piece \(c\prec x\) has conditional probability \(x/C\). The exact conditional values per component are
\[
\begin{array}{c|cc|cc}
 &\multicolumn{2}{c|}{\{b\}\text{ at }x}&\multicolumn{2}{c}{\{a,b\}\text{ at }x}\\
p &\Pr(b<a)&E(x/\xi)&\Pr(b<a)&E(x/\xi)\\\hline
0&2/3&2/3&1/2&3/4\\
1&1/2&2/3&2/5&18/25\\
2&2/5&2/3&1/3&19/27
\end{array}
\]
For example in the private case \(a/\xi\) has density proportional to \((1-t)^p\) and the unit triangle \(b<x\) has \(E x=2/3,\ \Pr(b<t)=2t-t^2\). In the shared case the respective mass, b<a numerator and x moment are obtained by integrating \((1-t)^p(1-t^2)/2,\ (1-t)^p t(1-t),\ (1-t)^p(1-t^3)/3\) from 0 to 1. These are three fixed scalar moments, not case tests over any cutoff bank.

The component's true exterior density, up to that fixed positive scalar, is \(C\xi^{p+3}\Delta\). Expand \(\Delta\) in genuine nonnegative ordered-gap monomials. Before retaining the standalone factor C, the degree of the tilt is five and at least \(p+3\) exponents are at the first spacing. In the exact Gamma representation the mean of \(\xi/C\) under each such tilted monomial is at least \((p+4)/(5+5)\). Indeed the tilted cumulative shape at \(\xi\) is at least \(p+4\); its corresponding shape at C is at most real rank 5 plus total tilt 5. The remaining factor C does not tilt this ratio: normalize from independent Gamma variables, split at C, and use the independent (Beta) internal fraction. This handles endpoint 1 and zero gap terms without assigning false ranks. Consequently the two-score conditional sums, with the same true monomial weights, are at least \(4/5\) in the private case and at least \(34/45\) in the shared case. They both exceed \(7/10\).

## Second piece: \(\xi<x<C\)

By the exact complete-layer consequence above, \(A=\xi\) and at least one of D,E is exactly \(\xi\). Thus use the *same* expansion in p, but only \(p=1,2\) can have nonzero weight. Because a is now below x also in the shared case, the same legal region describes both types. Keep the actual x location by placing this real marked point into one genuine exterior slot. It is a new retained coordinate in this calculation only. Fix such a slot and let its coordinate continue to vary over its full real range between consecutive outside points. As \(x<X\) and \(\xi<x<C\), which slots are eligible is determined by the fixed real rank boundaries. No illegitimate cut or uniformly reweighted retained word is added. Conditional b has the complete interval \([0,B']\) with \(B'=\min(B,x)\). Under component p, \(E(a\mid\text{coordinates})=\xi/(p+2)\), so
\[
\Pr(b<a\mid\text{coordinates})\ge \frac{\xi}{(p+2)x},\qquad
\Pr(c<x\mid\text{coordinates})=\frac{x}{C}.
\]
The lower bound for b holds even if \(B'<a\), since \(a/x\le1\) and \(B'\le x\).

The true weight is proportional to \(C B'\xi^{p+1}\Delta\) in this same expanded exterior simplex. Expand the factors other than C into nonnegative gap monomials. Their combined degree is four: one from \(B'\), \(p+1\) from the true first gap, and \(2-p\) from \(\Delta\). The \(B'\) factor contributes exactly one exponent at or before the true x position, because B' is either an actual retained prefix no later than x or x itself; the chosen slot fixes which. Let \(m_\xi,m_x,m_C\) be cumulative Gamma shapes after this monomial tilt (excluding the standalone C). Then
\[
m_\xi\ge p+2,\qquad m_x\ge 2+(p+1)+1\ge5,\qquad m_C\le(5+1)+4=10.
\]
Here the actual rank of x is at least two because it is after \(\xi\), and the true rank of C increased by one on inserting x. The standalone factor C again affects neither internal ratio \(\xi/x\) nor x/C, by independent Gamma splits below C. Thus the joint two-score lower bound in exactly that tilted component is
\[
\frac{m_x}{m_C}+\frac{1}{p+2}\frac{m_\xi}{m_x}
\ \ge\ \frac{m_x}{10}+\frac1{m_x}\ \ge\ \frac7{10},
\]
the last step being \((m_x-5)(m_x-2)\ge0\). No other ratio or true weight has been maximized separately.

Finally when \(x\ge C\) and \(x>\xi\), \(c<x\) is certain up to a null boundary, hence gives at least 1. Summing the disjoint genuine pieces with their real weights proves the result. The same fixed two edges are used in both private and shared predecessor types; only uniform integrations within true legal marked slots are used. The theorem is not reversed if c precedes x in the original reference.

## Independent review and source alignment

Independent review checked the two alternative full predecessor sets of the actual x, the true same-measure Gamma tilt for both inverse comparisons, and the original-reference majority bridge. No conclusion is made about the opposite original direction c<x.

Normalize the original `minima/coverage.json` (SHA-256 `87e83f77484aa6dc6048077962394c7ab54681cc74cd2851ab945ac7207206bd`) as in the [c-first companion](D9_W4_THREE_MINIMA_DOUBLE_PRIVATE_FIXED_ABCDE_PAPER_2026-12-12.md). Starting in the earlier unresolved 43 c-middle keys of the b-qualified true two-private-child branch, require exactly one actual other second-layer point x not above c, and x earlier than c in every original alias. All 15 keys and 30 aliases match, none partially. Sorted normalized comma-numeric LF digest `6229c311a38756f3f8df8ebef66939248254c1498f2d0f34c063b2e93c013f25`; no overlap with earlier proof credits. Example (0,0,1,2,0,1), type 14, has aliases 013524 and 014523. The actual reversal in type 14 (0,0,1,0,1,2) excludes its aliases 013245 and 014235. The other 28 keys are not promoted.
