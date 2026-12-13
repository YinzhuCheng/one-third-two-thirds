# W4 v-first b-only: four actual roof ancestors suffice

## The true continuation and the one fixed comparison

In the original phase-0 mode-0 entrance considered here, Q is an actual lower ideal consisting of a,b,u,v and six true roof names R. The two true minima are a,b; D(u)=D(v)={a}; every roof name is really above b,u and incomparable with v. The roof has two actual minima r,s, and r is below every R name except s. The same fixed original majority reference has v before r, so under an original no-balance hypothesis P(v<r)>2/3. This is a hypothesis about the original full distribution, not a poset relation.

The unique outside W∥v, if it is present in the branch studied here, has **full strict predecessor set** D(W)={a,b}. It is truly incomparable with u,v and all of R. By D9 there is at most one additional outside Z∥W. All genuine points outside Q+W are above v. In the absence of Z, W,v are a fixed balanced pair by the original one-blocker swap: the only possible directional blocker is b. The rest of this theorem takes Z present. Write E=P minus (Q+W+Z). Then U(W)=E, U(v)=E∪{Z}, U(Z)⊆E. No E is a true predecessor of Z, since W<E<Z would contradict W∥Z.

**Theorem.** If each actual point of E has at least four of the six actual roof labels as predecessors, then
\[
3N_P(r<v)>e(P).
\]
Thus this continuation cannot realize the original fixed strong comparison v before r. The result works whether or not Z is above b or u, and does not assume Z ever precedes all other exterior points. It includes the former at-least-five-roof subgate; its stronger conclusion is only about this original reference entrance, not an assertion that r,v form a balanced pair without that entrance. Within the same fixed comparisons W<v, Z<W, r<v, it is the already fixed third comparison that eliminates bad layers; no comparison is selected by a word.

## Whole-skeleton form and exact cutoffs

Delete v,W,Z, and hold a true retained skeleton. All remaining names except a,b,u are roof labels or E labels. The first retained exterior E has four roof predecessors and therefore follows the first four roof names; the roof names follow a,b,u. Consequently the first three retained names are one of the three actual orders abu, aub, bau, and all three are legal with the same rest. Their respective values (A,B), the rank of a and the larger rank of a,b, are (1,2),(1,3),(2,2). Let C be the number of retained names before the first E, or 9 if E is empty. Here C=7,8,9. Both W,v truly have upper insertion gap C, with lower gaps B,A respectively. Here and below gap j is after j retained names. The true retained rank L of r is 4 or 5, because any roof name before r must be s and the first E is later.

For Z, let K be the gap following its last retained predecessor (or 0 if none), J the gap before its first retained successor (or actual end). Enforce v<Z, including its same-gap order, on all insertions. There is no E predecessor of Z, so any K≥4 is at a true roof position and is independent of the three initial orders. If there is no roof predecessor, then the possible prefix-dependent K≤3. Every Z successor is a point of E, so J≥C. By transitivity K≤J, and the interval is never empty of true joint insertions: v,W can occupy gaps before the first E, with v ahead of Z if tied.

At each fixed legal Z gap j≤C, take the v gap in A..j and W gap in B..C. Fixing one v gap i, W has C-B+1 basic placements and an extra order on sharing either i or j if that gap is at or after B. If i=j and W also shares it there are three legal orders for W relative to the fixed v<Z, exactly two extras. Thus the exact total at this prefix and gap is
\[
 z_{A,B}(j)=(j-A+1)_+\bigl(C-B+1+[j\ge B]\bigr)+(j-B+1)_+.
\]
The exact count having r<v is
\[
 n_{A,B,L}(j)=(C-B+3)(j-L+1)_+,
\]
since then all participating v and Z gaps are after B. These equations count real same-gap orders, not normalized independent choices.

For any actually legal late Z gap j>C, both v,W are before Z. The actual counts per prefix are
\[
 z^{\rm late}_{A,B}=(C-A+1)(C-B+1)+(C-B+1),\qquad
 n^{\rm late}_{A,B,L}=(C-L+1)(C-B+2).
\]
The extra term is the second order when v,W share an eligible gap. Before putting signs on a piece, sum the three prefixes, and only omit the genuinely illegal Z gaps in that prefix.

## Signed estimates per retained skeleton

Use the raw signed score \(3N(r<v)-N\). Write \(S=3C+2\). For early j≥3 the three-prefix total mass is \(Sj-(C+4)\); for j=1 and 2 it is \(2C-3,5C-2\). Therefore the full (not yet clipped) early mass on a skeleton is
\[
 Z_C=\sum_{j=1}^{C}z(j)=S\,C(C+1)/2-C^2-4C-3.
\]
For each legal early j≥L the three-prefix signed score is
\[
 S(2j-3L+3)+C+4.
\]
All j≤4 are nonpositive even prefix by prefix, for both L=4 and L=5 (at L=4,j=4 the three individual signs are -C, 2-C, 0). At j≥5 for L=4 and at j≥6 for L=5 the combined early score is strictly positive. In particular, omitting illegal j≤4 can only improve the lower bound. For late gaps the summed mass is \(3C^2-2C-3\), the summed r<v count is \((C-L+1)(3C-1)\), and the signed score is positive individually for both L=4 and 5 at C=7,8,9. Its absolute minimum in this range is 50 (L=5,C=7).

If L=4 and the retained word remains unpaired, all early j≥5 contribute nonnegatively. If K≤5, clipping out any early j≤4 only improves the full early score, and
\[
 3S(C-3)(C-2)/2-Z_C=126,\ 333,\ 642
 \quad(C=7,8,9).
\]
If K≥6, use individually positive early gaps j≥6 and all legal late gaps. Hence all unpaired words have a strictly positive true score.

## Pair r,s, then preserve both true retained orders while delaying the exterior

Whenever the roof begins s,r, interchange these consecutive, genuinely incomparable names, obtaining the legal roof beginning r,s. This pairs skeletons, keeping the real E word and the real order of the remaining four roof names. All E occur after the first four roof names. The paired true skeletons consequently have the same legal exterior interleavings: swapping r,s does not affect whether each of them is before any E. If the last true Z roof ancestor belongs to the first two roof names, both K≤5; if a roof name in positions 3--6 is an ancestor, both K≥6, and K agrees for the two same interleavings. With no roof ancestor both K≤3.

When K≥6, each legal early gap is individually positive (or no early gap is permitted), and every late gap is individually positive. When both K≤5, all early j≥5 occur in every prefix of both mates. Dropping illegal j≤4 can only improve. Hence the paired true score has lower bound
\[
 3S(C-3)^2-2Z_C=
 \begin{cases}
 -24 & C=7,\\
 276 & C=8,\\
 762 & C=9.
 \end{cases}
\]
Here late contributions have merely been discarded, not reassigned to another group. In particular the genuinely possible C=7 early debt is bounded by 24 for this fixed comparison; the old three-edge unit score need not be nonnegative in such a paired block.

It remains to couple differing C values only within a fixed actual pair of R words and a fixed actual E word. Let R_5,R_6 denote the last two roof positions of these words. For an exterior prefix length i to occur before R_5, every point in it has no R_5 or R_6 predecessor. Denote the maximal initial such length by I. For a prefix length j to occur before R_6, the initial j points must have no R_6 predecessor; denote its maximum by J_*. There is no E predecessor of any R by true idealhood. Thus for these held actual orders the complete compatible interleavings are exactly
\[
 0\le i\le I,\qquad i\le j\le J_*.
\]
No data about possible completions has been discarded: the first four roof labels stay initial, i counts the E between R_4 and R_5, j-i between R_5 and R_6, and the remaining labels follow. Actual further roof predecessors within the first four are already present; all other constraints are intrinsic to the two held legal orders.

Any E that may precede R_6 is truly incomparable with R_6: Q is a lower ideal so E cannot be its predecessor, and a genuine successor could not precede it in a valid word. Since R_6 already has the two true incomparable names v,W, D9 gives J_*≤7. Consequently there are at most \(J_*(J_*+1)/2\le28\) interleavings with i>0, exactly the ones with C=7. With i=0=j every E is legally delayed until after all roof names; this is the same two retained orders, and the two actual Z deadlines and all weights are recalculated at their genuine positions. This single interleaving has C=9 and contributes at least 762. It pays the total possible debt \(28\cdot24=672\) of the C=7 interleavings once, leaving at least 90. The possible C=8 interleavings are already nonnegative. If K≥6 for the true roof orders, no payments are needed anywhere.

All the grouped real completions are disjoint, distinguish each admitted exterior name and position, and keep all equal-gap orders. Summing strict positive group scores yields \(3N_P(r<v)>e(P)\). This contradicts the original fixed v-before-r preference exceeding 2/3 and proves the stated subgate.

## Scope

This is a structural paper replacement for a **further original continuation subgate**, not a closed formal source key. It does not claim a result for a true E label with fewer than four actual roof predecessors, for other true supports of W, or for W absent. In particular the true paired C=7 old unit-score deficit −46 (a countercontrol to the old per-skeleton proof) is addressed by legal cross-skeleton payment in the same original full law and the original majority inequality, not by declaring that block to be positive.

Independent mathematical review reproduced the true early and late completion formulas, the roof-pairing conditions, and the single use of the real delayed completion. Neither the theorem nor this audit purports to close a complete source key; further actual continuations remain.

## Extension to three actual roof ancestors under a common group budget

This extends the four-ancestor proof above to a limited three-ancestor subgate and gives a genuine counterexample to simply dropping its ancestor threshold. Keep all the theorem's other true conditions: phase-0 mode 0, six-name roof R with roots r,s and r below every roof name except s, one real W with full predecessor set {a,b} incomparable with v and the whole roof, unique further Z incomparable with W, and the same fixed original inverse \(r\prec v\). As in that theorem put E = P minus Q,W,Z. Assume only that every E has at least **three** genuine roof predecessors.

**Adding one earlier roof gap.** The retained skeleton after deleting v,W,Z still begins one of the three true prefixes abu,aub,bau. Each E follows at least three roofs, so the true rank $L$ of r is still 4 or 5; the first E now gives C=6,7,8,9 (C is the number of retained names before the first E). The same published b/v/W/Z slot formulas remain exact with C=6. In addition to the published C≥7 values:
- For L=4 an unpaired C=6 skeleton is strictly positive. If Z's actual lower gap is at most 5, the full early bound is \(3(3C+2)(C-3)(C-2)/2-Z_C=3\), using the published \(Z_C\), and clipping illegal j≤4 only helps. If the lower gap is at least 6, all actually permitted gaps are positive.
- For an actual roof pair beginning rs and sr, if the actual lower gap of Z is at least 6 on both mates, all early and late gaps individually pay. Otherwise group both mates as in the published proof: the lower bounds on the combined raw score \(3N(r<v)-e(P)\) at C=6,7,8,9 are \((-174,-24,276,762)\). The minimum for a late Z gap at C=6 is 9 (L=5). The lower-gap cases agree across the mates: a last Z roof predecessor in positions 1–2 gives cutoffs ≤5, a predecessor at position ≥3 gives ≥6 on both, and no roof predecessor gives a cutoff ≤3.

**Exact same-order aggregate.** Fix the same actual E word and the paired roof words rs and sr. Denote the final three roof positions by R4,R5,R6. Let I,J,K be the maximal initial E prefix lengths that can precede R4,R5,R6, respectively. A prefix may precede Rj exactly if none of its points has a predecessor at position j or later; no E lies below a roof point. The true interleavings are exactly \(0\le i\le I,\ i\le j\le J,\ j\le k\le K\), where i,j,k are the cumulative E counts before those positions. Since the first three roofs precede every E, these same admissible interleavings transport unchanged across the actual r/s exchange; neither real word is reweighted.

C=6,7,8,9 occur \(N_6=\sum_{j=1}^{J}\min(I,j)(K-j+1)\), \(N_7=\sum_{j=1}^{J}(K-j+1)\), \(K\), and 1 times respectively. Hence a strict new sufficient condition for every such paired roof and E word is
\[
 762+276K-24N_7-174N_6>0.
\]
No further count is needed for unpaired roofs or when both true Z lower gaps are ≥6. D9 gives \(K\le7\) as in the original proof. Two easy structural uses: \(I\le1,\ J\le2\) gives a uniform margin at least 120, since \(N_6,N_7\le2K-1\) for K≥1; and \(K\le2\) gives margin at least 546 even without the first two caps. The former is forced, for example, if for every relevant true roof pair at most one E is incomparable with all three of R4,R5,R6 and at most two E are incomparable with both R5,R6. It can allow a genuinely three-ancestor E. These are sufficient subgates of the original continuation, not full source keys.

**Sharp obstruction to extending just the same comparison.** Use strict transitive masks \((0,0,1,1,7,7,55,119,247,503,3,9,3199,7295,15487)\) for \(a,b,u,v,r,s,t_1,t_2,t_3,t_4,W,Z,E_1,E_2,E_3\). The true roof consists of r,s below the chain t1<t2<t3<t4; the E chain sees exactly r,s,t1 in the roof and is above W,Z. The antichain {r,s,W,Z} and chain cover (a,u,r,t1,t2,t3,t4),(b,s),(v,Z,E1,E2,E3),(W) prove exact width four. The incomparability degrees are (1,4,4,9,4,4,3,6,6,6,9,9,3,3,3), so it really is D9. Here I=J=K=3 and the bound is exactly −294: \(e(P)=21,300,\ N(r<v)=7,002\). The exact counts follow from adding each currently eligible name in the prefix-ideal recurrence; for this event count the legal completions when v is added with r already present. As an independent arithmetic check there are only two roof words and one E word and the paired slot sums give the same result. Both Z and E have the stipulated true relations. The fixed inverse r<v falls below one third; r,s are actual twins, so this is not a counterexample to a balanced pair. In this family two E labels instead give \(e(P)=11,958,N(r<v)=4,168\), margin 546. The fork at three E labels is a real limitation of the stronger naive gate, not just slack in the arithmetic.

The three-ancestor extension and the conditional paired budget were independently audited. In the countercontrol the counts of the original directions \(a\prec b,b\prec u,u\prec v,v\prec r\) are \(14952,14510,14354,14298\) out of \(21300\), all strictly above \(2/3\). Thus the single-inverse obstruction persists even under those fixed strong directions. The same example has the genuine balanced pair \(r,s\); no claim is made against a combined comparison argument or against the existence of a balanced pair. No complete original source key is credited for this continuation theorem.

## Stronger conclusion with a second fixed comparison: all three-ancestor b-only continuations

### The actual source entrance and conclusion

In the same original phase-0 mode-0 continuation gate let Q be the specified genuine lower ideal on a,b,u,v and six roof names R. The actual minima a,b have empty strict predecessor sets, D(u)=D(v)={a}, and all roof names are above b,u and incomparable with v. There are two actual roof roots r,s, and r is below every roof name but s. The original fixed reference puts v before r; under a no-balance hypothesis this says \(\Pr_P(v<r)>2/3\) on the complete, original extension law, not that v<r is a poset relation.

This theorem concerns the true b-only continuation. An actual exterior point W∥v has complete strict predecessor set \(D(W)=\{a,b\}\). In particular W is incomparable with u,v and all six roof names. Therefore its degree-nine bound permits at most one additional outside point Z∥W; all other outside points are above v by the original v-first eight-mark bound and idealhood. If Z exists let E be the points outside Q,W,Z, so
\[
 U(W)=E,\quad U(v)=E\cup\{Z\},\quad U(Z)\subseteq E .
\]
No E is a predecessor of Z, since W<E<Z would contradict W∥Z.

**Theorem.** The b-only continuation cannot support the original no-balance majority reference if Z is absent, or if Z is present and every actual E point has at least **three actual roof predecessors**. No condition is imposed on the number or true internal order of E, nor on whether the earliest E is a successor of Z. In the count proof, the only comparisons used beyond the stated original direction v before r are the two genuine named roof roots, or the fixed pair W,Z in the elementary blocker case. No compared label is selected from a random extension.

If Z is absent, W,v have at most one true directional blocker (b) and zero in the other direction, so are a fixed balanced pair by the swap/one-blocker repair. If Z exists and has no roof predecessor, then \(D(Z)=\{a,v\}\cup S\), where \(S\subseteq\{b,u\}\). If S is empty, Z is incomparable with b,u,W and all six roof names, exhausting its D9 budget. Hence \(U(Z)=E\). The two true differences between D(W) and D(Z) each have size one and their successor sets agree, so W,Z are a fixed balanced pair. These exits use full original predicates: the predecessor sets are not merely the sets seen inside Q.

For Z with a true roof predecessor we prove \(3N_P(r<v)>e(P)\). For roof-free Z with \(S\ne\varnothing\) we instead prove
\[
 6\bigl(3 N_P(r<v)-e(P)\bigr)+\bigl(3N_P(s<r)-e(P)\bigr)>0. \tag{1}
\]
In this second case the proof gives \(\Pr_P(s<r)\le1/2\); thus a reference with a strict majority of s before r is impossible. If the reference puts r before s by strict majority, the second summand in (1) is negative, contradicting simultaneous strict v before r. Equivalently, the two fixed comparisons already suffice under the original v-before-r premise.

### True slot counting with one complete retained order

Delete only v,W,Z, retaining the actual order of all other named points. Since each E point is after at least three roofs, and each roof follows a,b,u, the first three retained points are precisely those three points. Their three possible orders are abu,aub,bau. Keep the remainder fixed and use \((A,B)=(1,2),(1,3),(2,2)\) respectively, where A is the rank of a and B is the larger rank of a,b. A gap number is the number of retained points before the gap. Let C be the gap just before the first E (or 9 when E is empty), so \(C=6,7,8,9\). The true insertions of v,W respectively have allowed gaps A..C and B..C. Let L=4 or 5 be the retained rank of the actual r. It is 5 precisely when s precedes r: each other roof is truly above r, and every E begins later than both head roof positions.

The true gap j for Z runs from its last retained predecessor K until the gap J before its first retained successor (or the end). Its successors are in E, so J≥C. Its lower cutoff K only concerns vertices in a,b,u,R and, if any roof predecessor is present, is independent of the three initial orders. Impose the actual maintained order v<Z within a shared gap as well.

For a genuinely legal Z gap j≤C, the corresponding total and r-before-v counts for a fixed prefix are
\[
 z_{A,B}(j)=(j-A+1)_+\bigl(C-B+1+[j\ge B]\bigr)+(j-B+1)_+,
 \qquad
 m_{A,B,L}(j)=(C-B+3)(j-L+1)_+.
\]
Indeed v can use A..j. W has C-B+1 placements and an additional legal order when it shares either the v or Z gap; coincident v,Z gaps give two extra W-orders, so the three true positions of W relative to v<Z are retained. For the r<v count only v in L..j contributes and both tied gaps are then above B. For legal Z gap j>C, both W,v occur before Z. The corresponding counts have a single additional order on a shared v,W gap, giving the sums over all three initial orders
\[
 z^{\rm late}=3C^2-2C-3,\qquad m_L^{\rm late}=(C-L+1)(3C-1).\tag{2}
\]

Put \(S_C=3C+2\). For early j≥3 the three-prefix total mass if all three prefix placements are permitted is \(z(j)=S_Cj-(C+4)\); for j=1,2 it is \(2C-3,\ 5C-2\), respectively. The algebraic sum over the early ranges before filtering any optional b/u/roof predecessor of Z is
\[
 n_C=S_C C(C+1)/2-C^2-4C-3.
\]
It is just a sum of the displayed insertion counts before discarding the illegal initial gaps. The actual three-prefix r<v count at an allowed early j≥L is \(S_C(j-L+1)\). These counts retain their original raw weights whenever legal; none is normalized or rescaled.

Pair every true retained roof word beginning sr with the true word obtained by switching these two adjacent incomparable roof names to rs, keeping all other retained names fixed. No E intervenes because at least three roof names precede every E. The true bound J for Z is unchanged. Other skeletons have r actually first and are left unpaired. Thus the two members have L=4,5; all formulas still use the one fixed actual r.

### Z has a true roof predecessor

Define raw score \(A_r=3N(r<v)-N\) in each summand. At a late Z slot (2) gives strictly positive score even at L=5:
\[
 3(C-L+1)(3C-1)-(3C^2-2C-3)\ge6C^2-37C+15\ge9.
\]
At an early legal j≥L the score on the three initial orders is \(S_C(2j-3L+3)+C+4\). It is positive for any j≥6 regardless of L, and for L=4 at any j≥5. For unpaired L=4 the full unfiltered early sum equals \(3S_C(C-3)(C-2)/2-n_C\), equal to \(3,126,333,642\) for C=6,7,8,9. Removing illegal j≤4 can only help: at j≤3 there is no r-revenue, and at j=4 the three prefix scores are -C,2-C,0. If K≥5, all actually retained early terms are positive.

For a paired skeleton, if any true roof predecessor of Z is at roof position three or later, then K≥6 on both mates, so their actual permitted terms are positive. Otherwise, Z has a nonempty set of true roof predecessors among r,s. The two genuine lower bounds are \((4,5),(5,4)\), or \((5,5)\), depending on whether it needs one root or both. In particular there cannot be two early j=4 deficits. The j=5 and j=6 contributions are present on both mates and their combined A_r is exactly \(10C+20\). If j=4 is present on one mate its score is \(-2C+2\) (L=4) or \(-11C-4\) (L=5). Hence the genuine j≤6 surplus is at least \(16-C\ge7\). All j≥7 and all actual late gaps are nonnegative. Summation over the actual retained partition proves \(3N_P(r<v)>e(P)\) in this entire case, not just for a symmetric roof or a slow exterior. The two orientations at j=4 use the same r, never a reselected reference.

### Z is roof-free and has a true b or u predecessor

The adjacent rs/sr retained mates now have *exactly equal true completion counts*, since Z's lower bound uses only a,b,u, its upper bound only the genuinely ordered E tail, and W/v constraints ignore roof identity. No unpaired retained word has s before r. Consequently, if \(B_r=3N(s<r)-N\), then \(B_r=N/2\) for a genuine paired group and \(B_r=-N\) for an unpaired skeleton. In particular \(\Pr_P(s<r)\le1/2\). These exact signed counts are for the same original pair r,s in every group.

Take the same fixed score \(6A_r+B_r\). Late true Z gaps are already strictly positive, paired or unpaired. In fact (2) gives respectively
\[
 18(2C-7)(3C-1)-11(3C^2-2C-3)=75C^2-392C+159\ge507,
\]
\[
 18(C-3)(3C-1)-7(3C^2-2C-3)=33C^2-166C+75\ge267.
\]
The two displayed quadratics are increasing for C≥6.

For the early positions, having b as an actual predecessor removes at least \(d_C=4C-7\) candidates from the raw sum \(n_C\), exactly that many when b is the sole additional predecessor: abu removes C-1 candidates, aub removes \(3(C-2)\), and bau none. Requiring u alone removes \(5C-1\): abu removes 3C, aub removes C-2, and bau removes C+1. Requiring both is the union of the two actual exclusion conditions on the same candidates; it only expands the removed set. Every discarded candidate has j≤2 and hence zero r<v revenue. No late position, true same-gap order, or hidden predecessor weight is being altered. Each omission adds 7 to the unpaired lower score for the omitted mass (6 times its increase in A_r, plus 1 in B_r); for equal mates it adds 11 times a one-mate omission (6 times 2 in A_r, minus 1 in the exact paired B_r). The following lower coefficients are direct sums of the preceding formulas; none is computed from a scan of original roofs or exterior orders:
\[
\begin{array}{c|r|r|r|r}
 C&6&7&8&9\\\hline
 n_C&357&564&837&1185\\
 (A_r)_{\rm paired,\ before\ early\ clipping}&-174&-24&276&762\\
 (A_r)_{\rm unpaired,\ before\ early\ clipping}&3&126&333&642\\
 (6A_r+B_r)_{\rm paired,\ after\ clipping\ at\ least\ }d_C&-500&651&2768&6076\\
 (6A_r+B_r)_{\rm unpaired,\ after\ clipping\ at\ least\ }d_C&-220&339&1336&2870
\end{array}
\]
Values in the second and third rows are \(3S_C(C-3)^2-2n_C\) and \(3S_C(C-3)(C-2)/2-n_C\), respectively.

Fix genuine retained roof and E orders; for a matched pair keep both head orders, and for an unmatched roof word keep its single actual head order. Denote the last three roof positions by R4,R5,R6. Let I,J0,K0 be the maximal initial E prefix allowed before those positions. A prefix is allowed before Rj exactly when its points have no actual roof predecessor at position j or later. All common exterior points are genuinely above at least three roof points and cannot be predecessors of any roof (Q is a lower ideal). Thus, preserving each of the two held actual orders, the complete legal interleavings are exactly
\[
 0\le i\le I,\qquad i\le j\le J0,\qquad j\le k\le K0
\]
for the three cumulative E counts. This condition is necessary and sufficient because all E internal constraints and all roof internal constraints are retained, all other lower roof-predecessor tests are exactly the three displayed prefix conditions, and the first three roofs precede every E. After the r/s switch the very same interleavings are legal. Z was deleted only for this partition; its actual K and J govern the true insertions counted above.

Every E label permitted before R6 is truly incomparable with R6 (cannot be a predecessor by true idealhood and cannot be a successor by earlier placement). R6 already has v,W,Z as genuine incomparable names; for Z this follows from having no roof predecessor and the idealhood of Q. Hence \(K0\le6\). Group all interleavings once, including the *one* actual all-delayed interleaving. For entries \((-\alpha,\beta,\gamma,\delta)\) in either final row of the table, the true early score of that group is at least
\[
 \delta+\gamma K0+
 \sum_{j=1}^{J0}(K0-j+1)\bigl(\beta-\alpha\min(I,j)\bigr).
\]
Indeed C=6 uses i>0, C=7 uses i=0<j, C=8 uses i=j=0<k, and C=9 uses only the all-delayed triple. Late gaps have already been shown positive. For an honest lower bound replace I by K0, which can only decrease the expression. As j increases the summands have nonnegative sign followed by nonpositive sign; every partial initial sum is therefore at least the smaller of the empty sum and the full sum through K0. The all-delayed and near-tail terms are each charged once. Thus it is enough to compare the positive \(\delta+\gamma K0\) and the polynomial \(\delta+\gamma K0+\beta\binom{K0+1}{2}-\alpha\binom{K0+2}{3}\). Its forward second difference is \(\beta-\alpha(K0+2)<0\) for both rows and all integers K0≥0, hence on 0..6 its minimum is an endpoint. The respective endpoint values are \((6076,8355)\) and \((2870,5685)\), strictly positive.

These groups partition all genuine retained words and the slot formulas count all original completions, so (1) holds in the unconditioned full P. This supplies the fixed additional comparison exactly where the one-inverse generalization was false.

### Scope and check against the known negative control

The true countercontrol \((0,0,1,1,7,7,55,119,247,503,3,9,3199,7295,15487)\) to using only \(3N(r<v)-e(P)\) has Z roof-free with \(S=\varnothing\), and is covered by fixed W/Z two-way single blocking; indeed \(N(Z<W)=8272\) out of 21300. Its negative one-inverse score −294 remains valid. It does not test the optional-b/u higher-weight formula, nor is it repaired by treating a negative single paired block as positive.

The theorem is a complete true-continuation result for the three-roof premise, not a proof for a true E point with fewer than three actual roof predecessors, a different full predecessor support for W, W absent, or all continuations of any of the 77 formal parent keys. No key, alias, or denominator gain is asserted.

Independent mathematical review confirmed all three exits, the exact equal weight of the two head orders when appropriate, and the common grouped positivity. No complete 77-key claim is implied.
