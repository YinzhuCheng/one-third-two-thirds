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
