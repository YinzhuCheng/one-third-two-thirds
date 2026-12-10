# W7 Q01: two pure deep shells, an ordinary separated paper proof

**Scope.** Seven true named windows in q333 separation, no 00, exactly two pure deep windows from 20,02,30,03; the remaining five are shallow 10,01,11. Keep original full/adjacent D9 capacity and one fixed actual path with weights (6,7,7,7,6). In the original qualified key space this is 108 disjoint residual window multisets, and no crossed cut. We prove \(3H<40Z\) without finite sign checks.

Use the [paper shallow-segment bounds](D9_SINGLE_DEEP_SHELL_2026-12-10.md) on the same true weights: all seven shallow labels, \(H/Z\le51/4\); a single real earliest or latest label and six shallow labels, \(H/Z\le572/45\). With only five remaining shallow labels, each true comparison has magnitude at most \(3/5\), and a shallow connected segment has unweighted sum at most \(37/45\). Its actual weighted score is at most \(7(37/45)+2(3/5)=313/45\), including both possible actual discounts. No private labels are deleted from the original path.

## Exact four-state weights

Take the other five shallow labels as the base true product \(Z_*\). In the three shared gaps use central \(c\), nearest left \(\ell\), and nearest right \(r\). A pure deep window shares \(L=c+\ell\) or \(R=c+r\), and has \(u\) or \(v\) real further independent unit-exponential gaps, with \(u,v\in\{1,2\}\). Split each label by its actual shared/private choice. In the zero-private part both become ordinary 10/01; in each one-private part the single label is genuinely extreme and the other six are shallow. This preserves the actual conditional label order law because the private factors are independent of the shallow common gaps.

In both-private selections the weight relative to \(Z_*\) is \(uv+\#(\text{shared private gaps})\). For same-wing genuine nested private sets this is \(uv+\min(u,v)\); for opposite wings it is \(uv\). Thus a same-gap collision has its true double order, not artificial independence.

## Uniform mass reserves

Under the five-label shallow true weight each named label has probability of choosing center at least that of choosing either available wing. For any chosen wing, pair its exponential coordinate with the center; in the other factors central appears in every window while this wing appears only in the windows containing both, and the weight difference always favors the larger coordinate being named center. Hence mean center occupancy is at least \(5/3\), and each wing's mean occupancy is at most \(5/2\). Given any true named shallow placement, the three gaps are independent Gamma with respective shape one plus actual occupancy. Thus \(EL,ER\ge9/2\), and \(EL^2,ER^2\ge99/4\) by Jensen. For opposite wings, if \(n_c,n_\ell,n_r\) are the five shallow occupancies, the conditional moment is \(E(LR\mid n)=15+8n_c+n_\ell n_r\), so \(ELR\ge85/3\).

Write the signed reserve in units of \(Z_*\) as \(40Z/(3Z_*)-H/Z_*\). Until the both-private penalty, the shared and one-private portions contribute at least
\[
(7/12)\,A+(28/45)\,B,
\]
where \(A=EL^2\) or \(ELR\), and \(B\ge(9/2)(u+v)\).

## Both-private terms on the same actual path

**Same wing.** By reversal consider both earlier than shallow labels. Put \(e_i=1\) at their true path positions, zero elsewhere. The private/shallow incident contribution telescopes to \(6(e_1-e_7)+e_2-e_6\). If they are consecutive, one actual private-private edge must be included, bounded in magnitude by its weight (not assumed zero for 20+30). If consecutive at the first two positions, this term plus the one residual shallow segment is at most \(7+6+313/45<103/5\). The last two positions cost no more. For consecutive internal private points there are at most three shallow edges, so the total is at most \(1+7+3\cdot7\cdot(3/5)=103/5\). For nonconsecutive private points there is no private-private edge. At most three shallow edges remain unless both are endpoints, in which case the telescoping term is zero. These cases cost no more than \(103/5\).

Capacity forbids two 30 (or two 03), so \((u,v)=(1,1)\) or \((1,2)\) up to permutation. In the worse latter case the reserve is at least
\[
(7/12)(99/4)+(28/45)(27/2)+3(40/3-103/5)=83/80>0.
\]
The first case has a larger lower bound.

**Opposite wings.** Give the earlier private label potential \(+1\), the later one \(-1\), otherwise zero. The incident score telescopes to \(6(e_1-e_7)+e_2-e_6\) now with signed \(e\). If they are adjacent, the private-private term was counted twice by the potential, so add its single correction: \(-w\) for early→late and \(+w\) for late→early. In nonadjacent cases: both endpoints give at most \(12+7(37/45)\), one endpoint at most \(7+3\cdot7(3/5)=98/5\), neither at most \(2+3\cdot7(3/5)\). For adjacent beginning/ending pairs the corrected incident score is at most 1 and there is one shallow segment. For adjacent internal pairs at positions (2,3) or (5,6), the corrected contribution is at most 8 and the surviving paid shallow segment is at most \(313/45\). For (3,4) or (4,5) it is at most 7 plus the shallow weights (6,7,6) times \(3/5\). All are at most \(98/5\). Hence the reserve is
\[
\ge(7/12)(85/3)+(28/45)(9/2)(u+v)+uv(40/3-98/5)\ge479/180>0,
\]
where the minimum among \(u,v=1,2\) is at \(2,2\). This is ordinary true mass, with all named pairs retained.

Independent diagnostic only: exact slot-factorial enumeration of all 108 normalized q333 records (all fixed labeled paths) has minimum raw integer \(40Z-3H=639060\). The mathematical proof above uses only common shallow inequalities, independent private moments, and true path edge positions. This upgrades exactly those 108 disjoint q333 keys; no analogous q233 or q222 crossing is claimed.
