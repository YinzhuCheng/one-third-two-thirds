# A fixed comparison identity for a path of consecutive incomparabilities

Let \(x_1,\ldots,x_n\), \(n\ge4\), be named elements whose induced order satisfies \(x_i<_P x_j\) exactly when \(j-i\ge2\). Fix the same linear extension of all other elements. Assume there is a common interval of genuine late insertion gaps for every \(x_i\), and that only \(x_1,x_3\) may also use gaps strictly before it. Across the common late interval no additional per-label restriction is allowed, and no named element can be placed after its common right endpoint. The early placements of \(x_1,x_3\) may have arbitrary genuine bounds; their actual order \(x_1<_P x_3\) is retained. Assume the late interval is nonempty on the fibers used. With the uniform law on all genuine completions of the fixed exterior word,
\[
\Pr(x_{n-1}\prec x_{n-2})+
2\Pr(x_n\prec x_{n-1})=1.
\]
This is an exact normalized identity. The two comparison labels and the weights do not depend on the exterior word. If a reference uses both opposite directions, the two inverses cannot both have probability strictly below \(1/3\).

## Proof

For \(m\) ordered labels with these consecutive incomparabilities, the set of inversions of any linear extension is a matching of the path on those \(m\) vertices. Only adjacent pairs may invert, and inverting two adjacent edges would invert a comparable pair. Conversely each matching prescribes disjoint consecutive transpositions, giving a legal order. Write \(M_m\) for the path's number of matchings, with \(M_0=M_1=1\). Then \(M_m=M_{m-1}+M_{m-2}\). For \(m\ge3\), the last edge occurs in \(M_{m-2}\) matchings and the penultimate in \(M_{m-3}\), so
\[
2M_{m-2}+M_{m-3}=M_m.
\]

Now fix **which** labels are genuinely early and **all** their actual early slots and orders. If there are \(q\) genuine common late gaps and \(m\) remaining labels, every possible remaining internal order admits the same \(\binom{q+m-1}{m}\) weak slot assignments. Same-gap named orders count separately because each internal order is kept distinct. Thus the remaining internal law is uniform. The early subset is either empty, \(\{x_1\}\), or \(\{x_1,x_3\}\) because \(x_1<_P x_3\).

- For the empty subset or just \(x_1\), the remaining consecutive path has at least three vertices, and both marked edges survive. The matching identity applies directly.
- If both are early and \(n=4\), \(x_3\prec x_2\) is certain and \(x_4\prec x_3\) impossible.
- If both are early and \(n=5\), \(x_4\prec x_3\) is impossible, while \(x_4,x_5\) have two equally weighted late orders, so \(\Pr(x_5\prec x_4)=1/2\).
- If both are early and \(n\ge6\), \(x_2\) precedes each of \(x_4,\ldots,x_n\). These remaining \(n-3\) labels form a consecutive path of at least three vertices with the same two marked tail edges, so again the matching identity applies.

The conditional right side is one in every nonempty case. Summing with the genuine completion multiplicities proves the identity without assuming equal mass of the early cases.

## Width-four example and actual limitation

For the four names \(X,Z,Y,J\), take them in this order. The three comparisons in the induced order are \(X<_P Y\), \(X<_P J\) and \(Z<_P J\). In the application where \(Y\) has no roof predecessor, \(Z\) and \(J\) share one actual roof threshold, and every genuinely later exterior element is above both \(J,Y\), the common admissible late interval ends just before the first such exterior element. The two marked events are \(Y\prec Z\) and \(J\prec Y\).


For the width-four application the two true successor cutoffs coincide because every remaining exterior lies above both \(Y\) and \(J\), hence also above \(X,Z\). There are no allowed slots after that common cutoff. The required reference orders are not assumed by the slot proof: the true predecessor set of \(Y\) is contained in that of \(J\), and \(U(J)\subseteq U(Y)\). Swapping \(J\prec Y\) injects into \(Y\prec J\), so a strict-majority reference must place \(Y\) before \(J\). Conversely, in reversing \(Y\prec Z\) the only possible missing predecessor of \(Z\) is the sole roof predecessor \(\rho\); \(U(Y)\subseteq U(Z)\). If \(\rho\) is between \(Y,Z\), rotate their three named slots from \(Y,\rho,Z\) to \(\rho,Z,Y\), and otherwise exchange \(Y,Z\). Each branch is injective and legal in the full poset, so \(N(Y\prec Z)\le2N(Z\prec Y)\). The strict-majority reference must therefore put \(Z\) before \(Y\). The fixed equality excludes that common reference.

This application requires the common interval; the displayed identity cannot infer it from a shared immediate predecessor alone. For one genuine width-four degree-nine model, in label order \((a,b,u,v,r,s,H_3,H_4,H_5,H_6,H_7,X,Z,Y,J)\) the full strict predecessor masks are
\[
(0,0,1,1,7,7,23,39,87,247,375,11,31,2063,6175).
\]
The exact counts \((Z_{\mathrm{tot}},N(Y\prec Z),N(J\prec Y))=(502086,124926,188580)\) give equality. Replacing only the mask of \(J\) by \(6207\) adds a second true roof predecessor, removing some of its genuinely earlier legal gaps; the same bank's centered count becomes \(-9384\). Keeping the original \(J\) and appending an element with mask \(14591\) instead gives \(J\) a later true upper bound than the other three, and the same centered count becomes \(-296541\). Both are genuine degree-nine width-four examples, not counterexamples to the conjecture. The sign of the unequal-interval problem is not decided by the matching identity.

## General form: arbitrary early bounds after fixing the same late interval

The restriction to early \(x_1,x_3\) is not needed to identify the possible defect. Keep a common late interval for every marked element but allow any of them its own genuine earlier slots. Put \(A=[x_{n-1}\prec x_{n-2}]\), \(B=[x_n\prec x_{n-1}]\), and write \(I\subseteq[n]\) for the set of marked indices actually early. For the uniform law on genuine completions of the same exterior word,
\[
\mathbb E(A+2B)-1
 =\Pr\!\left(I=[n]\setminus\{n-1\}\right)
  -\Pr(I=[n-1],\,A=0)
  +\Pr(I=[n],\,B=1)-\Pr(I=[n],\,A=B=0).
\tag{*}
\]
In particular if the first \(n-1\) marked elements cannot all be early, the fixed \(1:2\) inequality is nonnegative. If \(x_n\) also cannot be early, it is an equality. The condition concerns genuine legal early subsets, not how many early gaps appear on a diagram.

To verify \((*)\), an early subset is an ideal of the induced order. If its greatest index is \(t\), it consists of \([t]\) or \([t-2]\cup\{t\}\) because all indices at least two places before \(t\) must be present. On fixing the actual early positions and order, any surviving consecutive tail has a uniform internal order by the same weak-slot count as before. If the greatest early index is at most \(n-3\), the tail containing the marked edges is such a path on at least three vertices, possibly preceded by an isolated compulsory leading label \(x_{t-1}\); its centered mean is zero. If the greatest early index is \(n-2\), the last two labels have two legitimate internal orders, \(A=0\), and their average \(2B\) is one. If the greatest is \(n-1\) but \(x_{n-2}\) is not early, then \(A=1,B=0\). The other case with this greatest index is exactly \([n-1]\) and gives the displayed deficit. With greatest index \(n\) and \(x_{n-1}\) not early, \(A=0,B=1\), giving the first term. If all labels are early, \(A\) and \(B\) cannot both hold since \(x_{n-2}<_P x_n\), giving the last two terms. This leaves all three exceptional masses under their original common probability law; it does not balance them by comparing independent normalized samples.
