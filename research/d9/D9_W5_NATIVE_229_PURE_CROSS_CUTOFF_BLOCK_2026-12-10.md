# W5 #229: a paper cross-cutoff block with two true twin deadlines

**Result and scope.** In the known #229 common score, the following whole class of held occupancy blocks pays from disjoint real donors, by moving only label 5. This does not yet replace the sign audit for all tapes. All names are retained when evaluating true multiplicities.

## Conditions and the invertible block

Use native core masks \((0,0,1,1,2,5,13,47,47)\), fixed exterior order \(e_1,e_2,\ldots\), and score \(T=N_{32}+N_{43}+N_{54}-N\). The retained names are \(0,1,2,3,5,6\), with 4, 7, 8 returned later. In the source:
- all four early retained names \(0,1,2,3\) are before \(e_1\);
- \(5,6\) share the same exterior gap immediately after \(e_k\), \(k\ge1\);
- the first exterior successor of 4 is \(e_j\), \(1\le j\le k\).

The donor has 5 instead before \(e_1\) in any true hole after its marked predecessor 2, and leaves 6 just after \(e_k\) in its original gap. There is no exterior predecessor of 5 because the native core is an ideal, and its true exterior successors remain after it. Within the core its only predecessors are 0,2; it is incomparable with 6. Deleting 5 in a donor recovers the original early four-name order and the old gap shared with 6. Pool early orders under swapping 2 and 3. This defines disjoint accounts on this tape, even across different \(k\): the true gap of 6 recovers \(k\). There are at most two source retained words for a fixed early order and \(k\), according to the old order of 5 and 6. Sources have 5 after at least one exterior mark, donors before the first.

Let \(a,b\) denote the two true lengths of the available intervals for returning labels 7 and 8 when 5 comes first in the old late gap, and \(m=\min(a,b)\). Both intervals have the same actual lower end, but their upper ends are individual true exterior deadlines. A nonempty source has \(a,b\ge1\). The latest allowable hole is at most \(6+h_i\le12\) for \(i=7,8\), and the initial hole in the source is \(k+5\). Thus \(a,b\le8-k\). The cap for delayed 6 gives \(k\le4\), obtained directly from its 5 core incomparabilities. These are true upper bounds, not equal-deadline assumptions.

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

The old true fixture with \(k=j=2,\ a=b=6\) gives four balances 180,108,144,324, and sums to 756. The mechanism covers parameters, not just that fixture. The preceding formula does not cover later deadlines for 4; the next section covers those. Earlier exterior constraints splitting the four early names and different old true gaps for 5,6 remain outside scope. No exact-width coverage upgrade is claimed.


## Extension: the deadline of 4 may instead be later

If the first actual exterior successor of 4 is \(e_j\) with \(j>k\), its last hole is \(G=j+5\) in source and donor. If 4 has no exterior successor, use \(j=1+\) the tape length as a hole-count endpoint only, not as an added exterior label. The D9 cap \(h_4\le2\) implies \(j\le3\). For a nonempty source both twins have \(h_i\ge k\), so \(a,b\ge2\).

Put \(s=a+b\). The preceding rank calculation now gives the following coefficients of \((C,D,E)\), before accounting for the overlap of returning 4 with the old return interval of the twins:
| Orders | \(G=7\) | \(G=8\) |
|---|---:|---:|
| 0123 / 0132 |\((-3,4,3)\)|\((-4,5,4)\)|
| 0213 / 0312 |\((-4,4,3)\)|\((-5,5,4)\)|
| 0231 / 0321 |\((-4,5,6)\)|\((-5,7,8)\)|
| 1023 / 1032 |\((-2,5,3)\)|\((-3,6,4)\)|

In all four buckets just one early order has \(W=1\). In a source whose 5 occurs at rank \(r=k+5\) or \(k+6\), each hole \(g\ge r\) adds \(W\) with the *full* double return weight for that hole. For \(j=k+1\) the two counts are 2 and 1, inside both twin true intervals. Writing \(C_7=ab+m,\ C_8=ab-s+m,\ E_7=s+2,\ E_8=s\) for the two source weights and increments, add \(2(C_7+E_7)+(C_8+E_8)=3ab+2s+3m+4\). The least bucket for \((k,j)=(1,2)\) gives \(-ab+13s-m+24\); for \((k,j)=(2,3)\) it gives \(-2ab+21s-2m+58\). Both are positive from \(a,b\le8-k\).

For the last case \((k,j)=(1,3)\), the nominal source correction is \(3(C_7+E_7)+2(C_8+E_8)=5ab+3s+5m+6\); the least nominal balance is \(17s+32\). A twin's earlier true deadline can exclude only hole 8 from this nominal overlap. Undo at most \(E_7+E_8=2s+2\) in the source. In the target only \(W=1\) can contribute to that hole, hence \(r_2\ge3\) and there are at most two insertions of 5; undo at most \(2E=2(s+4)\). The actual balance therefore stays at least \(13s+22>0\). This includes a genuine tape ending at \(e_2\) without adding any new point.

Together these cases cover every actual 4 cutoff for the stated early-four / late-same-gap occupancy pattern. They do not claim a full-width or full-#229 paper proof.


## Sharing those same donors with the next gap of 5

Keep 6 after \(e_k\), \(k\ge1\), and now simultaneously allow 5 one real exterior gap later than 6, after \(e_{k+1}\). Use the **same** early-5 donors; charging the two old 5/6 orders and this additional word separately would reuse capacity. The inverse restores the four-name order and the gap from 6, with three possible retained source words. If the added word has positive mass, then \(h_5,h_7,h_8\ge k+1\) and \(a,b\ge3\). In the added word the twin release is delayed by two holes relative to the earlier same-gap 5, so its pre-release weight is \(C_9=(a-2)(b-2)+m-2=ab-2s+m+2\).

If \(j\le k\), replace \(C\) by \(C'=C+C_9=3ab-3s+3m+2\) in the four identities, without altering \(D,E\). For \(j\ge2\) the least row is \(-jC'+(j+1)D+jE\), which after lowering \(k\) to \(j\) is
\[
(1-2j)(ab+m)+j(j+5)s+j(j+1)(j+3)-2j>0.
\]
Use \(ab+m\le(9-j)s/2\) and \(4j^2-9j+9>0\). For \(j=1,k\ge2\), the least row is \(-C'+D+2E=-2(ab+m)+(k+5)s+k^2+5k+2>0\), since \(a,b\le6\). For \(j=k=1\), the 0231/0321 row can really fail (\(-20\) at \(a=b=7\)); combine it with the 0213/0312 row, identified by moving actual label 1 across the later of 2 and 3 in the early prefix. This preserves legality because 1 is unrelated to both and all remain before the real exterior. With both original sets of donors counted once the merged balance is
\[
-2C'+3D+3E=-3(ab+m)+12s+14\ge14.
\]
The other two rows are positive on their own. This is a common-donor obstruction, not an invalidity of moving 5: append the transitive masks \((31,79,1663,3711,1663,1663)\) at labels 9–14 and fix their numerical exterior order. This true width-5 D9 fixture has \(j=k=1,a=b=7\). The old same-gap debt in 0231/0321 is 98, the next-gap new debt is 30, and their own early-5 donor has 108. The neighboring row contributes another 34 after paying its own source.

For \(j=k+1\), the added word has upper 4-hole \(k+5\), still before its 5. Its loss in a paired row is at most \((k+2)C_9\). Subtracting this from the previous two bounds yields \(-4ab+19s-4m+18>0\) if \(k=1\), and \(-6ab+29s-6m+50>0\) if \(k=2\). For the last case \(k=1,j=3\), the added word has 5 at rank 8 and the last 4-hole 8 is in both twin intervals. Its net cost is at most \(4C_9-(s-2)\). Also \(h_7,h_8\ge2\) now prevents the old final-hole truncation, so the prior nominal bound \(17s+32\) is valid. This gives \(-4ab+26s-4m+22>0\). The inequalities again use \(a,b\le8-k\). A virtual terminal boundary is only a way to count actual holes; the next-gap source always requires a real \(e_{k+1}\).

Thus one common donor budget covers the old same-gap and the one-gap-later source, including all actual 4 deadlines. Different gaps of 6 remain disjoint. This does not cover moving 5 farther away, the source with 6 before the first exterior, or an exterior point interrupting the four early labels.
