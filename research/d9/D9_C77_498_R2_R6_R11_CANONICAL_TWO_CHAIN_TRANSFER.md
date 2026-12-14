# C77: removing the width gate for both two-chain endpoint scores

Let the nine named labels form a true lower ideal with complete predecessor masks
\[
(0,0,1,1,7,7,7,23,39).
\]
Assume D9 and that these masks are the initial segment of the lexicographically least **complete** topological predecessor-mask sequence of \(K_v=P\setminus U_{\rm strict}(v)\), with the four named initial labels \(0,1,2,3\) fixed. The original retained mode may have additional true \(K_v\) elements. If \(Z\) is the full original extension count, \(L\) the extension count of the exterior, and \(N(ij)\) counts the original event \(i\prec j\), then
\[
3(N(54)+N(78))-2Z\ge66L,\qquad
3(N(45)+N(87))-2Z\ge66L.
\]
Both inequalities are for the original uniform law and need no ambient width bound.

## Keep the old count, not the old width restriction

The [independently audited width-four two-chain calculation](D9_W4_NATIVE_498_R2_R6_R11_SHARED_TRUE_TWO_CHAIN_PAPER_2026-12-10.md) has the right counting identity for these scores. Fix one true exterior word and a true insertion of \(01236\), with its actual order even within a single gap. Let \(A,b,c,d\) be the genuine hole counts for \(4,5,7,8\) respectively, after the latest of \(012\). The real chains are \(4<7\), \(5<8\); the independent root \(6\) remains in the scaffold throughout this step. The marked degrees give \(h_4,h_5,h_7,h_8\le5\), \(h_6\le4\), \(h_3\le2\), with no width argument. Thus nonempty hole lists have \(1\le A\le c\le8,\ 1\le b\le d\le8\), where at most two holes beyond the ordinary exterior-gap count come from \(3,6\).

In putting \(4,7\) in real holes \(i\le j\), respecting their cutoffs, the new hole lists for \(5,8\) have lengths \(B=b+[i<b]+[j<b]\), \(D=d+[i<d]+[j<d]\). With \(y=\min(B,i+1)\), the true mass and two event counts in that row are
\[
W=BD-\binom B2,\qquad H=yD-\binom y2,\qquad T=\sum_{j+2\le t<D}\min(B,t+1).
\]
Here \(H\) counts \(54\), and \(T\) counts \(78\); the extra position in \(j+2\) is a consequence of the two marked labels actually inserted. This gives the fixed score \(3(H+T)-2W\). Since the comparison does not use \(6\), the regrouping that first fixes its actual hole costs no factor: each legal order is included exactly once.

The linked proof's concave-row calculation, which does not yet use width, shows that a nonpositive full scaffold can occur only if
\[
A=1,\quad c=8,\quad (b,d)\in\{(2,2),(3,3),(3,4),(4,4)\}.
\]
The bad \(i=0\) complete rows have signed sums \(-1,-7,-1,-6\), respectively. Removing their last column gives \(2,1,12,9\), and all earlier row prefixes have positive ends by concavity. The \(i=1\) full row pays at least 31, so it covers the whole \(i=0\) debt whenever \(A\ge2\) and \(c=8\). These are analytic endpoint reductions on genuine chains and use no classification of global cutoff profiles.

## Physical obstruction and the two ways to contradict minimality

In a remaining dangerous scaffold, \(c=8\) forces the latest \(012\) into exterior gap zero and \(h_7=5\); the marked labels \(3,6\) are both after the base and before the cap of \(7\). With \(A=1\), \(h_4=0\), and both \(3,6\) must have positive **exterior** gaps: either one in gap zero after the base would give \(4\) a second genuine hole. Thus \(h_3,h_6>0\). Because \(b\ge2\), \(h_5>0\) as neither \(3\) nor \(6\) can produce the extra hole when \(h_5=0\); also \(h_8\ge h_5\). The first actual exterior point has no unmarked predecessor, waits for \(4\), and waits for none of \(3,5,6,7,8\). In the physical naming of the first score its complete predecessor set is exactly \(\{0,1,2,4\}\). This is a second D23 in \(K_v\) available after the first eight names. Taking it before the displayed D39 makes the ninth entry strictly smaller. The chosen topological prefix extends over the whole same \(K_v\).

For the second score apply only the counting and the obstruction diagnosis with both true chains and all their incidences exchanged. In the **original** naming of the canonical problem the dangerous first exterior point instead has \(D=\{0,1,2,5\}\); it is a second D39, tied with the displayed physical \(8\). One cannot declare this point canonically absent in the fixed numbering. Instead choose the legal prefix on physical labels
\[
0,1,2,3,5,4,6,8,f
\]
where \(f\) is the first exterior point. The three roots have identical complete predecessors \(\{0,1,2\}\), so their entries remain \(7,7,7\). The displayed physical \(8\) and \(f\) both have exactly the previously fifth root \(5\), along with \(0,1,2\), as predecessors. They now give two consecutive D23 entries. Both are in \(K_v\), and every true predecessor has already been listed. This gives a legal complete name sequence whose ninth mask is 23 instead of 39. We neither swap upper sets as if they agreed nor ask the renamed list to be canonical; one smaller legal sequence disproves minimality.

For either orientation all nonempty real scaffolds are now positive. The eleven distinct all-gap-zero scaffolds for \(01236\) each have \(A,b\ge2\): \(6\) must follow the base and supplies an extra genuine hole independently of any future cutoff. In each, the \(i=0\) row is at least \(-7\), the genuine \(i=1\) row is at least 13 by the same concave-row endpoints, and remaining rows are nonnegative. This gives \(11\cdot6=66\) per true exterior word and the stated total.

## Native reference scope

Frozen 085, phase 0/mode 0, cid499 (#498 zero-based), unit bank \(\texttt{[[6,1],[16,1]]}\). Literal r2 \(\texttt{012345687}\) and r11 \(\texttt{012364587}\) are pointwise the first score; r6 \(\texttt{012354678}\) is the second. This is not the independent-root \((64,56)\) score for r4/r5. The equal-mask resolution only needs the two truly eligible private children with identical complete predecessors and the freedom to reorder roots having identical complete predecessors in the actual canonical domain. A candidate requiring an unnamed predecessor or outside that domain need not admit this argument.

The new canonical transfer follows the external proof supplied by the project owner, with the decisive strict lexicographic decrease checked directly. The original attachment is not reproduced. Catalogue reconciliation is separate from this theorem.
