# W5 #229: a paper cross-cutoff block with two true twin deadlines

**Result and scope.** In the known #229 common score, the following whole class of held occupancy blocks pays from disjoint real donors, by moving only label 5. This does not yet replace the sign audit for all tapes. All names are retained when evaluating true multiplicities.

## Conditions and the invertible block

Use native core masks \((0,0,1,1,2,5,13,47,47)\), fixed exterior order \(e_1,e_2,\ldots\), and score \(T=N_{32}+N_{43}+N_{54}-N\). The retained names are \(0,1,2,3,5,6\), with 4, 7, 8 returned later. In the source:
- all four early retained names \(0,1,2,3\) are before \(e_1\);
- \(5,6\) share the same exterior gap immediately after \(e_k\), \(k\ge1\);
- the first exterior successor of 4 is \(e_j\), \(1\le j\le k\).

The donor has 5 instead before \(e_1\) in any true hole after its marked predecessor 2, and leaves 6 just after \(e_k\) in its original gap. There is no exterior predecessor of 5 because the native core is an ideal, and its true exterior successors remain after it. Within the core its only predecessors are 0,2; it is incomparable with 6. Deleting 5 in a donor recovers the original early four-name order and the old gap shared with 6. Pool early orders under swapping 2 and 3. This defines disjoint accounts on this tape, even across different \(k\): the true gap of 6 recovers \(k\). There are at most two source retained words for a fixed early order and \(k\), according to the old order of 5 and 6. Sources have 5 after at least one exterior mark, donors before the first.

Let \(a,b\) denote the two true lengths of the available intervals for returning labels 7 and 8 when 5 comes first in the old late gap, and \(m=\min(a,b)\). Both intervals have the same actual lower end, but their upper ends are individual true exterior deadlines. A nonempty source has \(a,b\ge1\). The latest allowable hole is at most \(6+h_i\le12\) for \(i=7,8\), and the initial hole in the source is \(k+5\). Thus \(a,b\le8-k\). The cap for delayed 5 gives \(k\le5\), obtained directly from its 4 core incomparabilities. These are true upper bounds, not equal-deadline assumptions.

For 4 the legal holes run from just after 1 up to just before \(e_j\). In the source they are strictly before both return intervals; the combined multiplicity for the two old 5/6 orders is
\[
C=(ab+m)+((a-1)(b-1)+m-1)=2ab-a-b+2m.
\]
A zero short interval gives no contribution as the formula requires. In the donor the true return release is hole 5, since all five common predecessors are early. Its intervals grow by \(k\), so the multiplicity in a legal 4-hole \(g\) is \(D+E[g\ge5]\) with
\[
D=(a+k)(b+k)+m+k,\qquad E=a+b+2k+2.
\]
The last term allows both named orders in a shared hole. At no point can a legal 4-hole lie beyond either twin's first successor, since their original release was after \(e_k\).

## Four paper rank identities

Write \(r_i\) for the one-based position of \(i\) in the early four-name order \(p\), and \(W=[r_3<r_2]\). Source sign in hole \(g=r_1,\ldots,j+3\) is \(W+[g<r_3]-1\). Write \(t\in\{r_2+1,\ldots,5\}\) for the donor early rank of 5 and \(\tilde r_i=r_i+[t\le r_i]\). Donor sign in hole \(g=\tilde r_1,\ldots,j+4\) is \(W+[g<\tilde r_3]+[g\ge t]-1\). Summing the interval lengths in these two formulas over \(p\) and its exchange gives:

| Actual early orders | Combined balance |
|---|---:|
| 0123 / 0132 | \((1-j)C+(j+1)D+jE\) |
| 0213 / 0312 | \(-jC+(j+1)D+jE\) |
| 0231 / 0321 | \(-jC+(2j-1)D+2jE\) |
| 1023 / 1032 | \((2-j)C+(j+2)D+jE\) |

These are all early orders because 0 precedes both 2 and 3. The four rows are interval-length identities, not a list of external orders or cutoff counts.

For \(j\ge2\), the second row is the least. Lower its \(D,E\) by setting \(k=j\); the result is
\[
(1-j)(ab+m)+j(j+3)(a+b)+j(j+1)(j+3)>0,
\]
using \(ab+m\le(9-k)(a+b)/2\). For \(j=1\), \(D\ge E\), so the third row is least. Lowering to \(k=1\) reduces it to
\[
-(ab+m)+4(a+b)+10>0
\]
by \(a,b\le7\). Thus every account closes independently, with unequal deadlines and arbitrary allowed exterior tail.

The old true fixture with \(k=j=2,\ a=b=6\) gives four balances 180,108,144,324, and sums to 756. The mechanism covers parameters, not just that fixture. It does not claim tapes where 4 has no successor among the crossed exterior points, earlier exterior constraints split the early four names, or 5 and 6 are not in the same old true gap. No exact-width coverage upgrade is claimed.
