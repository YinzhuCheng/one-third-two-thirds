# Width six: actual 31 and 13, a true center, and three shallow marks

Take one true \(00\), one actual \(31\), one actual \(13\), and any three original marks in \(\{10,01,11\}\). The actual \(00\) forces the fully separated real cut; all six original window lengths and the same fixed path weights \(5,6,6,6,5\) are retained. This note gives a paper proof of \(3H<28Z\) for the stated family. It does not use a complete path or original-key sign scan.

## The opposite mixed window improves the central potential

Use ordinary true Gamma gap coordinates and the common center \(c\). For an actual label \(i\), let \(d_i\) be the normalized probability of occupying the left minus the right, so that the exact comparison is \(M_{ij}/Z=d_i-d_j+E_{ij}\). The real \(00\) has potential zero and gives zero residual on its actual incident edges.

For the true \(31\), fix one of its private long left slots \(g\), not the common nearest left slot. The true \(13\) cofactor is \(c+\sum_{s\in Q}s\), where \(Q\) consists of its four actual exterior slots (none equal \(g\)). All remaining true factors are denoted \(P\), apart from the central mark's explicit factor \(c\). Write
\[
 D=\langle c^2(c+\textstyle\sum_{s\in Q}s)P\rangle,\qquad
 A_g=\langle cg(c+\textstyle\sum_{s\in Q}s)P\rangle .
\]
For each \(s\in Q\), \(\langle c^2 gP\rangle\ge 2\langle cgsP\rangle\): in the genuine split \(c+s\) all other actual window factors are either constant or nondecreasing in \(c\). Hence the term selecting \(c\) from the 13 cofactor is at least a third of \(A_g\). In the corresponding \(c+g\) split, that term gives ratio at least 3 from \(A_g\) to \(D\), whereas each exterior term gives ratio at least 2. These are the same one-anchor beta moment ratios recorded in the [earlier genuine pair estimate](./D9_W6_ONE_REAL_CENTER_ONE_MIXED_DEPTH_PAPER_2026-12-10.md); they follow for each nonnegative central-power term separately and use the actual gap-length factors. Thus \(D\ge(7/3)A_g\). For the common nearest left slot, the ordinary transfer still gives \(D\ge 2A_g\). The three left slots therefore have total mass at most \((3/7+3/7+1/2)D=(19/14)D\). The lone right slot has probability at most \(1/3\). This proves \(|d_{31}|\le19/33\) and, by the physical dual calculation, \(|d_{13}|\le19/33\). Each shallow mark has \(|d_i|\le1/3\) by the ordinary transfer. No artificial centrally fixed mark or normalized cofactor has been substituted.

## Actual residual budgets

The shared outside-slot square of two marks cancels by actual named exchange. If the surviving positive support contains \(n\) distinct pairs of outside slots, with maximum degrees \(d_L,d_R\) at the two labels, the true residual satisfies
\[
 E_{ij}\le\left(1+\frac6n+\frac2{d_L}+\frac2{d_R}\right)^{-1}.
\]
Indeed for each positive double-outside mass the two one-outside masses pay at least twice it, and the common double-central mass at least six times it, using the true beta splits successively. Dividing these charges by their respective maximum multiplicities gives the expression above. Holes with neutral signs remain in the denominator; a zero positive set gives residual at most zero.

For the two deep marks, the direction \(31\to13\) has \(n=4\) from the two genuine same-side exterior pairs on each side, with degrees at most 2 on either label. The reverse \(13\to31\) has \(n=8\) from the \(3\times3\) opposed-wing rectangle with its one shared pair removed, with degrees at most 3. Thus either directed charge is at most \(p=12/37\). With one actual \(10\) or \(01\), the positive set has at most three choices against its only outside slot after the shared square is removed; with a true 11 it has at most two choices against one of its two shared outside slots in each sign. Hence deep–shallow edges cost at most \(t=3/17\). Between two shallow marks at most one distinct outside pair remains in either sign, costing at most \(l=1/11\). These are statements about the common law, not separately optimized conditional path orders.

## One path, six physical topology bounds

Write \(d=19/33\). Telescoping on the true path gives the potential coefficients \((5,1,0,0,-1,-5)\). The surviving genuine edge weight is at most 23, because the actual \(00\) edges cost zero. Bound the potential and signed residual on the same path as follows:

| Actual positions of the two deep marks | Potential bound | Residual bound |
|---|---:|---:|
| Both endpoints, \(00\) at position 3 or 4 | \(10d+2/3\) | \(10t+6l\) |
| Both endpoints, \(00\) next to an endpoint | \(10d+2/3\) | \(5t+12l\) |
| Exactly one endpoint, deep marks adjacent | \(6d+2\) | \(5p+6t+12l\) |
| Exactly one endpoint, not adjacent | \(6d+2\) | \(17t+6l\) |
| Neither endpoint, adjacent | \(2d+10/3\) | \(6p+12t+5l\) |
| Neither endpoint, not adjacent | \(2d+10/3\) | \(23t\) |

For example, exactly one endpoint with adjacent deep marks uses one actual edge of weight 5 between them and at most one other deep edge of weight 6. Without adjacency their combined incident weight is at most \(5+12=17\). The two internal deep positions can touch two exterior deep–shallow edges of weight at most 6 each on either side of their own deep edge. These budgets only improve when a deep neighbor is the actual center. In every row the sum is below \(37/4<28/3\) (the largest displayed bound is \(60/11+60/37+18/17+12/11<37/4\)). This completes the paper guard for all fixed original paths in this stated family.

The result uses the actual two opposite mixed cofactors and must not be applied to a nonexistent anchor, to interleaving exterior orders or to one-sided pure configurations beyond the separately proved extension below. ## Conservative native credit

Rejoined the original `models_w6.tsv` (48,120 rows, SHA-256 `f8b556678f73c9a2cd93c409cf0253f16208f423d4149e369e7772865d92b1ae`) by actual ordered window parameters and cut, without its comparison scores. Exactly ten q4444 rows match this scope. The older tracked no-table union already claims eight of them (3143, 3478, 4803, 4968, 9659, 9704, 9869, 10364); they are not added again. The two outside that union are 3433 and 4758, corresponding to shallow triples (01,01,10) and (01,10,10). They are in the earlier quantitative/structured union and had no credited replacement from the subsequent paper families: one real center, no actual pure depth-two wings, and two depth-four mixed wings puts them outside all the previously added multi-center, both-pure-wing, single-high, bounded-wing, and special shoulder/cut scopes. Thus the first subfamily adds exactly **2** previously uncredited original keys, not ten. The common original denominator is unchanged.

## Extension when all three ordinary marks are actually pure on one side

The same two-long argument closes the additional family with all three remaining roles in \(\{10,20\}\) and a true \(20\), and its physical reflection. Take the pure side on the left. Write \(A=31,\ B=13,\ l=1/11,\ s=2/9,\ u=3/11,\ p=12/37,\ d_L=19/33,\ d_R=6/11\). True low potentials lie in \([0,1/2]\). The one-sided estimates are \(d_A\in[-1/3,d_L]\), \(d_B\in[-d_R,1/3]\). For \(d_R\), reserve one actual opposite \(20\) factor: for each of the three right gaps of \(B\), the central term in the reserved factor contributes at least half of the one-outside mass, by the same beta comparison against its two real left slots. Its central transfer ratio is then at least \(5/2\), bounding total right mass by \(6D/5\) and probability by \(6/11\).

The signed pair prices after actual shared-square cancellation are: low to low at most \(l\); \(A\) to low at most \(s\), low to \(A\) nonpositive; \(B\) to low at most \(u\), low to \(B\) at most \(l\); \(A\to B\) at most \(s\), \(B\to A\) at most \(p\). These follow from the same support count above. For example, low to \(A\) has all its left slots shared and any private left slot of \(A\) is earlier, while its actual right wing gives no positive cross term in that direction. For \(B\) to low the positive cross support has at most six pairs and maximum degrees two and three, giving \(u\). There are no actual right-sided low markers in this argument.

The table groups only by whether \(A,B\) are true endpoints and in which direction; ordinary core labels are not assigned an artificial common position. The at most 23 total active weight, the actual end-edge weights of 5, and the directional prices above give these bounds:
\[
\begin{array}{c|c|c}
\text{true high endpoints}&\text{potential upper bound}&\text{residual upper bound}\\\hline
A\text{ first},B\text{ last}&5(d_L+d_R)+1/2&5s+12l\\
B\text{ first},A\text{ last}&10/3+1/2&5u+12l\\
A\text{ first only}&5d_L+1/2+d_R&5s+6u+12l\\
B\text{ last only}&5/2+5d_R+5/6&6s+17l\\
B\text{ first only}&5/3+5/6&5p+6s+12l\\
A\text{ last only}&5/2+5/3+1/2+d_R&\max(5p+18l,6u+17l)\\
\text{neither}&5/2+d_L+d_R&\max(6s+6u+11l,\ 6p+6s+11l)
\end{array}
\]
In the first two rows the center strips either both middle edges or one end edge and its adjacent inner edge, so at most 12 ordinary weight survives. In the one-endpoint rows the internal high can touch the end high only on the same end edge: for instance with \(B\) last, the only edge more expensive than \(l\) is the outgoing \(A\) edge, of weight at most six, in either placement. With \(A\) last, adjacency gives a single \(B\to A\) weighted end edge; without it the exceptional charge is only \(B\)'s outgoing low edge. In the last row the only charges above \(l\) are actual outgoing high edges. Each displayed line totals less than \(37/4\). Physical reflection reverses the actual fixed path and leaves its weights and true law unchanged, proving the counterpart with \(01,02\).

The original q4444 rejoin adds six further conservative native keys: 3234, 3689, 5509 and their physical reflections 9774, 10164, 11255. Each is in the previously structured quantitative union, outside the tracked old no-table union, and cannot meet the subsequently paperized both-real-pure-wing criterion because all ordinary pure marks are on only one side. The two deep marks again rule out the prior one-high, bounded-wing, multi-center and shoulder cases. With 3433 and 4758 above, the net new conservative credit of this paper is **8**, not the 16 total profiles considered.
