# One common upper miss: independently reproduced failure of the fixed pair (2,3)

**Status:** exact counterexample reproduced by independent original order-ideal DP. This note credits the contributed *01223-shared.pdf* construction and records its audit without redistributing the attachment. It refutes the fixed pair, not balance in the five controlled points or the conjecture. Claims about the sharp uniform upper bound and the additional release hypothesis are kept separate from this counted result.

In an inclusion-maximal seven-point antichain \(C=\{1,2,3,4,5,e,f\}\), nodes 2,3,4,5 all require the complete true lower side \(L\). Node 1 precedes the complete upper side \(R\) and misses between one and three lower points. The four upper miss sets \(T_2,\ldots,T_5\) have sizes 1,2,2,3 with the only intersection \(T_3\cap T_5=\{t\}\). Let \(B_j\) mean the first upper point is before \(j\), and \(J=B_3\cap B_5\). The clean comparison \((2,4)\) remains available; the question here was whether the **same** pair \((2,3)\) survives.

## Exact true poset and independently recomputed counts

Take a three-point lower chain, with all three points preceding 2,3,4,5, and none preceding 1. Make \(e,f\) isolated. On the upper side use \(t<u<c_1<\cdots<c_{230}\), \(t<q_1<q_2\), \(w_1<w_2\), and an otherwise isolated (within the upper side) \(v\). Add \(1<R\) and \(j<R\setminus T_j\) for \(j=2,3,4,5\), where
\[
T_2=\{v\},\quad T_3=\{t,u\},\quad T_4=\{w_1,w_2\},\quad T_5=\{t,q_1,q_2\}.
\]
No other generating edges. Each miss set is an ideal of the upper-side order, so transitive closure does not fill in a miss. Every exterior label is genuinely comparable to some member of \(C\), hence \(C\) is inclusion-maximal.

Removing the two isolated marked labels leaves 245 points. Counting original completions by appending a currently eligible point uses 4228 reachable ideals in the base DP. Restore those two named isolated labels by the exact common factor \(246\cdot247\). The same count with one or two additional true-order constraints gives:

| Quantity | Exact original count |
|---|---:|
| \(N\) | 3797067124000290816 |
| \(N(2\prec3)\) | 2531411277978227112 |
| \(N(B_2)=N(v\prec2)\) | 1912692392825760 |
| \(N(B_3)=N(t\prec3)\) | 1267668124348989168 |
| \(N(J)=N(t\prec3,\ t\prec5)\) | 382010500182830688 |

Here \(t<u\) and the specified miss sets justify the event identifications; they are not substitutions under a marginal law. In particular
\[
3N(2\prec3)-2N=99585934099704>0,\qquad
\Pr(2\prec3)=513801639/770692352>2/3.
\]
The prior small-\(s_2\) gap is genuine: \(s_2\) is about 0.000504. The four-preimage collision of the candidate fourth-image map is also physically realizable: \(2435tu\) is a common target of \(24t53u,24t5u3\) through the three-position map and of \(245t3u,245tu3\) through the fourth map, when lower and exceptional points are already placed and the legal upper suffix is the same.

## Independently signed uniform bound and sharp 39-miss threshold

Fix the true internal orders of \(L\) and \(R\), and integrate the two exceptional points by the exact common-hole weight \(H=|J_e||J_f|+|J_e\cap J_f|\). Once the two sides are fixed, a controlled point moved from the central gap past an upper marker (or 1 moved into an earlier lower gap) can only decrease these three cardinalities. This uses the actual cutoffs of the anomalous labels, never a uniform law after deletion.

If the first two upper labels are \(t,u\), only 3 and 5 may be late. The central pool has five placements available as named labels; there are at most three earlier positions for label 1, each leaving four central labels. For each such group, as in the manuscript, \(P\) and \(Q\) count \(B_3\) and its complement. With \(H_1\) denoting the first-gap single-late weight, monotonicity gives \(P\le18H_1,\ Q\ge30H_1\) in each four-central-label group, and \(P\le66H_1,\ Q\ge144H_1\) in the five-central-label group. Normalizing the sum of early \(H_1\)'s by the central one gives \(0\le x\le3\) and the original probability bound \((18x+66)/(48x+210)\le20/59\). The other first-upper alternatives give at most \(7/23\): first \(u\) gives that bound directly, first \(t\) followed by a non-\(u\) gives at most \(1/4\), all other first labels make \(B_3\) impossible. The long-chain construction makes the \(t,u\) case dominate and attains the supremum \(20/59\) in the limit while \(s_2\to0\).

If \(e<t\) is true, then in that potentially dangerous \(t,u\) case let \(m\) be the maximum number of e's real holes without late labels. The bound \(m\le |L\setminus D(e)|+6\) follows by counting actual lower and central holes. Moving \(q\) of the central labels past \(t\) removes exactly \(q\) holes of \(e\) and exactly \(q\) common holes; \(f\)'s hole count cannot increase. Hence \(H_{\rm late}\le(1-q/m)H_0\). The original group upper bound for \(2P-Q\) has coefficients at most \(6-42/m\) for an early group, and \(-12-144/m\) for the central group. The early group weights are no bigger than the central weight and there are at most three of them. Thus \(m\le45\), guaranteed by at most 39 misses, forces \(2P-Q\le0\), giving \(s_3\le1/3\) and preserving the fixed pair.

The boundary 40 is sharp in this unrestricted-width/degree formulation. Increase the lower chain to 40, let 1 require the first 37, let \(D(e)=\varnothing\) and add \(e<t\), while \(f\) stays isolated. Then \(m=46\), and the conditional signed margin for a \(t,u\)-first upper word before restoring \(f\) is \(6m-270=6\) for the combined count \(3(N(B_3)-N(B_2))-N\). The ratio of remaining true upper words to \(t,u\)-first words is less than \(8/n\) for a chain of length \(n\). Each remaining order has at most \(408\cdot49\) words before restoring \(f\), and each word costs at most four in this margin. For \(n=120000\) the total cost per \(t,u\)-first word is less than six. Restoring \(f\) is a common positive factor. This proves genuine violation with 40 misses, not just failure of a sufficient estimate. The whole bound and conditional threshold are analytic, and no D9 grade moves.

## An independent sufficient condition: at most two lower misses for label 1

No actual relation \(e<t\) and no bound on either exception's degree are required for this distinct criterion. In the same true overlap family, if label 1 misses at most **two** lower-side labels, the original fixed pair satisfies
\[
\frac25\le\Pr(2\prec3)\le\frac23.
\]
Indeed, in a \(t,u\)-first real exterior group the number of early lower-side gaps of 1 is at most its lower-side miss count, and each true early-group weight is no larger than the central-group weight. Consequently the original weighted ratio \(x\) from the preceding proof is at most 2. The dangerous-group bound becomes \((18x+66)/(48x+210)\le102/306=1/3\); the other groups already have bounds at most \(7/23\). This upper argument also works with three misses provided the actual early-weight ratio is at most 2 in every such group. The known four-image operation for label 2 gives \(s_2\le1/5\), and the exact equal-prefix swap gives \(\Pr(2\prec3)=(1+s_3-s_2)/2\). Combining both ends gives the assertion. Thus with unrestricted exception geometry the number-of-misses boundary at label 1 is genuinely two versus three, as the earlier 247-label counterexample has three.
