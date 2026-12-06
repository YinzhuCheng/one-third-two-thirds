# W628: true width bridge for m5/m6 least-exclusive geometry

**Result.** The two minima of a true two-chain cover give a joint original rank budget even when no single nonleast is always in the first three. Together with the actual three-direct root widths, this closes all genuine width4 **terminal-only-b** m5 least cases under the nested-support branch; in width5 the terminal-only m5 unresolved pointwise-rank shapes reduce to two explicit four-vertex forests. The same budget gives an m6 width2-tail result under a stated actual mass cap. Two actual width4 Δ9 controls use a genuine early (b<y) test (so b is **not** terminal-only); both the root pair and least anchor fail, while the whole-poset alternate is balanced with its original b-weight. No source ledger, conjecture counterexample, or connector work.

## Actual native root-width formula

Assume a genuinely below every point except b, u,v,w exact distinct leaves with strict lower set {a}, and b a genuine global minimum incomparable with u,v,w. In the nested exclusive branch (D(u)=D(v)), (U(u)=U(v)\cup S) where S is the set of actual u-only strict uppers. Then v is incomparable with every s∈S: v<s excluded; s<v would imply u<v. Likewise w cannot follow an s∈S since u<w would follow; b cannot follow s because it is minimal. Write (S_b=\{s∈S:b\parallel s\}), and similarly (S_w) for actual w misses; these are genuine lower ideals of induced S.

The width of the actual induced rooted core on ({a,b,u,v,w}\cup S) is exactly
[
\max\left(4,  1+\max_{A\subseteq S\text{ antichain}}\{,|A|+[A⊆S_b]+[A⊆S_w],\}\right).
]
An antichain meeting nonempty S cannot include a or u, can always include v, and can include b, respectively w, exactly when each misses all of A. b,w,v are genuinely mutually incomparable. Without S its largest antichain is the four roots. This is a true induced-core formula; other ambient labels can increase full width, not decrease it. For example full width4 forces each S triple antichain to include a true b successor and a true w successor, and forces (S_b\cap S_w) to have width at most one. Full width5 forces the analogous two-sided test on every S four-antichain and width≤2 for (S_b\cap S_w). None of these are artificial ribbon comparisons.

If b is **terminal-only**, with sole actual strict successor a common final top T, it misses all of S. Thus full width4 forces width(S)≤2 and any S two-antichain must meet an actual w test; full width5 forces width(S)≤3 and any S three-antichain must meet a true w test. In particular W627's actual width6 star with four exclusive incomparable children cannot satisfy this width4/5 guard. In this common-top terminal-only b setting, m6 is impossible at Δ≤9: the five distinct roots a,b,u,v,w, six exclusives, and true common T are at least 12 actual points, leaving b at least ten incomparable. It can occur with a genuine earlier b-successor as below. This is not a claim that any b-minimum has only T above it.

## Joint rank of two true chains and the m5/m6 bridge

Let e be a genuine least of S (m=|S|), (Q=S\setminus\{e\}). Suppose Q admits a cover by two disjoint labeled true chains of lengths (r,s) (additional real cross edges are allowed). Fix x,y as their respective minima. The two actual ranks in S satisfy
[
r_\tau(x)+r_\tau(y)\le 5+\max(r-1,s-1)
]
in every original v<u target, in fact in every true S order: e always first; whichever chain starts earlier has its first label at rank2, and only the remaining labels of that chain can precede the other minimum. A complementary description is that a nonminimal member of each chain cannot simultaneously precede the other chain's minimum: that would make a true cycle of precedence. No two-chain module or uniform internal draw is needed.

Use W625/W626's actual rank law: if the root pair fails, put (p_0=P(v<u)<1/3); the true least gives (P(v<e)=2p_0). Only (p_0<1/6) requires another anchor. For these m≤6 all nonleast candidates have (P(v<x),P(v<y)≥3/(m+2)≥1/3) by the nested actual inverse-prefix averages. If their average true rank is at most M, the average of their whole comparison probabilities is at most ((M+1)p_0). Thus a choice of fixed min member after summing the entire original distribution works whenever the indicated mass condition holds. Neither minimum need have rank≤3 itself.

* **m5**, Q four points. If some x has ≥2 genuine Q-successors, its true S rank is ≤3 and W625 closes. Otherwise each Q vertex has at most one strict successor, so Q has height≤2 and consists of disjoint stars into maximal vertices, with isolated vertices allowed. If width(Q)≤2, it is two disjoint 2-chains: a true 2-chain cover follows from width2; no length3, and any extra cross edge would give a lower vertex a second successor. Then M≤3, so some fixed x/y balances whenever the least fails, without a further mass restriction or b-free assumption. In particular all true width4 terminal-only-b m5 least cases close. Under width5 terminal-only b, width(Q)≤3; beyond the rank≤3 and two disjoint edges cases, the only possible shapes are the three-leaf star, one edge plus two isolates, or the two-leaf star plus one isolate. The three-leaf star has true three-child first block ranks2,3,4, hence W626 closes. This leaves exactly **one edge+two isolates** and **two-leaf star+isolate** outside these pointwise windows. In either of those shapes no nonempty fixed subset of nonleast always has mean rank≤3 purely by its induced internal order: singleton max rank≥4; every pair can be placed with sum≥7 (two star leaves have both after the isolate, ranks3,4); every three-point set omits a point that can be at rank≤4, so its sum can be≥10; all four average3.5. Every true internal S order extends together with v<u (the induced order is v before u before all S and any such S order), so these are genuine possible target ranks, not unrealizable permutations. An actual mass criterion may still close them.
* **m6**, Q five points. If any vertex has ≥3 genuine successors, W625 closes. Otherwise height(Q)≤3. If width(Q)≤2, a true chain cover then has lengths3+2. Their minima have M≤7/2, so the joint stationary-rank criterion gives an alternate when (p_0≤4/27). This includes the concrete earlier b-test parent below. The interval (4/27<p_0<1/6), or wider Q without another geometric bound, is not resolved by this criterion.

## Two real width4 Δ9 controls, with non-free b and original slot weights

**m5, terminal-only b deliberately not assumed.** Natural labels (a,b,u,v,w,e,x,y,r,s,q,T) and closed masks
[
(0,0,1,1,1,5,37,39,101,167,17,2047).
]
Actual S is e under x<r and y<s; b truly precedes y,s,T, and w truly precedes q, which in turn is genuinely incomparable to the exclusive arms and v. Thus neither b nor the w/q tape is assigned a fictitious constant multiplicity. Incomparability degrees (1,8,4,9,8,4,6,5,6,5,8,0). Width4 via chains (a,u,e,x,r,T), (b,y,s), (w,q), (v); true antichain b,u,v,w. Both x and y attain true rank4, although never together beyond sum6.

Independent exact count has short literal insertion. Keep the core a,u,e followed by one of six true interleavings x<r and y<s, before T. Let t be y's rank in this seven-old-letter core, p be x's rank, and put v into gap j=1,…,7 (after exactly j core letters). Actual b must be before y and has (t+[j<t]) positions, including one before a. Next place the true w<q chain after a before T: when b is before a there are binom(9,2)=36 such placements; otherwise binom(10,2)=45. Thus exact original weight at each core plus v gap is (45(t+[j<t])-9). This is nonconstant and genuinely depends on both v and b positions. y ranks t=4,5,6 have mult3,2,1. Sum gives N9432, v<u1476, least v<e2952, v<x5112, v<y5562. The last two follow by summing j<p or j<t over the six fixed core words, respectively. Full true predecessor DFS confirmed these counts. Original root (P(u<v)=221/262) and least 41/131 both fail. Fixed x (71/131) and y (309/524) each balance.

**m6, actual non-free b.** Natural labels (a,b,u,v,w,e,x,y,r,s,t,T), masks
[
(0,0,1,1,1,5,37,39,101,167,357,2047).
]
S is genuinely e under chains x<r<t and y<s. b truly precedes y,s,T; w is unrelated to the active tail and only below T beyond a. Incomparable degrees (1,8,3,9,9,3,5,5,5,5,5,0). Width4 by chains (a,u,e,x,r,t,T), (b,y,s), (w), (v) and the same true antichain. The long and short chain minima actually reach ranks4 and5, so the rank≤3/three-child shortcut is not used.

Keeping a,u,e and a literal interleaving of the two true chains gives an eight-old-letter core (ten permutations). If y has rank j_y and v is inserted after j=1,…,8 old labels, actual b has (j_y+[j<j_y]) true slots. Then genuine w after a has 9 insertion sites if b was before a, otherwise 10. Thus each core-v packet has full original weight (10(j_y+[j<j_y])-1), not a constant draw for b. y ranks4,5,6,7 have multiplicities4,3,2,1. N4320, v<u590, v<e1180, v<x1965, v<y2460, independently full actual DFS reproduced. For x's count the paired ranks (x,y) in the ten cores are (4,5)×3,(4,6)×2,(4,7),(5,4)×3,(6,4), so the above weighted prefix sum is explicit. Root (373/432>2/3), least (59/216<1/3); actual (p_0=59/432<4/27) and both displayed fixed alternates x=131/288 and y=41/72 balance. This proves use of the actual rank-mass criterion through a genuine earlier b-stopper, not through a hypothetical terminal-only b.

No claim on all non-free width4/5 structures or the remaining m6 mass interval, and no source-ledger increment. Independent review reproduced both genuine controls and the exact induced core width bounds.
