# Width 4 #498 r1: both real roof roots early in the h3=0 remainder

Keep the original pivot, core, native reference and score of [the #498 r1 proof](./D9_W4_NATIVE_498_R1_H8_ZERO_PAPER_2026-12-10.md). At a fixed true exterior word, consider h3=0, h6,h7,h8>0 and h4=h5=0. The actual roots 4,5 are forced before the first exterior, but neither real roof 7,8 is forced early by those assumptions. This note gives positive score for that entire scope, without assuming the pivot is exhausted.

## Late pair and its true swap

Write h=h6≤4 and q=h7≤5, and note h8≤5. The bounds are immediate from the numbers of actual core incomparables plus D9. Consider both roofs late, with actual 7 before 8 in exterior gaps k≤l; when k=l this means the literal order 78. Remove 3 and 6 only from the insertion skeleton, and sum the two genuine early orders 45 and 54. Put N=3+h+[k≤h]+[l≤h], A=min(N,3+k). The exact subtotals using the two-insertion identity are
\[
 S=5N-168A+360,\qquad S'=173N-168A'+468,\quad A'=\min(N,4+l),
\]
where S′ is for the swapped true order (8 in k, 7 in l, including literal 87 if tied). For transparency, before reinsertion the sums of Q and L5 over the two early shuffles are −8,3 for S and 4,3 for S′; the sums of L7 are 2A and 2A′. The three after-base holes for 3 are shared with 6, and the early L4 sums to 3. Substitution into the genuine insertion identity proves both expressions. The swap is a true bijection on the roof skeletons whenever both directions are legal (k≤h8 and l≤q as well as the source conditions); the conditional signed subtotal includes all legal 3/6 orders, even for a shared original hole.

All unpaired actual orders with 8 before 7 are individually positive: A′≤N implies S′≥5N+468. Each such order is counted only once and cannot be a spent target twice.

## Bound the remaining paired debt

The sum of paired subtotals is \(178N-168(A+A')+828\). For k≤2, this is at least \(10N-12>0\) since \(A≤5,A'≤N\). For h≤2 and k≥3 both extras vanish and \(A=A'=N≤5\), also positive. For h=3, k≥3, every negative term either has k=3<l (−110), or has k≥4 (−120). For h=4, k≥3, the only negative pairs \((k,l)\) are \((3,5),(4,4),(4,5),(5,5)\), with debts \(100,90,268,278\) respectively. These follow by substituting the two indicator regimes h=3 or 4; nonnegative terms may be omitted. In particular paired debt is zero when q≤3; when q=4 it is at most 230, and when q=5 it is at most 736.

## Bound unpaired debt in the 78 direction

If the source is legal then \(k≤q\) and \(l≤h8≤5\), so \(k≤h8\) automatically. Thus absence of its swap requires \(l>q\). There are at most \(5-q\) such real positions for each actual k. When k≤h the debt is at most \(124-5h+168k\) using \(N≥4+h\) and \(A≤3+k\); when k>h it is at most \(129+163h\) using \(N=3+h,\ A≤N\). Summing this arithmetic progression to \(\min(h,q)\) and the constant portion for larger k yields the conservative bound
\[
 (5-q)\left[m(124-5h)+84m(m+1)+(q-m)(129+163h)\right],\quad m=\min(h,q).
\]
For h=1 its maximum is 1,742, and for h=2 it is 2,374 (the maximum in each case is q=3). For h=3,4 and q≤3 this expression is at most 2,670. For q=4 it is at most 2,096 before paired debt; q=5 has zero unpaired debt. Thus total both-late debt is at most 2,670 for h≥3. These are sums of the common envelope, not tests on individual true exterior words.

## Single common supplier, no double credit

If only 7 is late, the t=3 proof in the h8=0 case has a nonnegative subtotal on each real skeleton. If only 8 is late, the t=3 formula from the h7=0 proof gives \(120-21N\) with \(N≤5+h\), so all such debt is at most \(5(21h-15)\). The disjoint all-early supplier has genuine score \(438(5+h)-330=1860+438h\). Subtract both late debts together from this single supplier, only once for the fixed actual exterior word. The remaining score is at least \(526,227,159\) for \(h=1,2,≥3\), respectively; the last uses \(1860+3\cdot438-2670-5(4\cdot21-15)=159\).

## Independent actual width-four control

Use additional chain E1<E2<E3<E4 whose points all have core predecessor mask63, and F with core predecessor mask215, incomparable with that chain. The true exterior word can put F last. The actual cutoffs are (0,0,0,0,0,0,4,4,5). F is truly incomparable with pivot3, so h3=0 does not assert source exhaustion. E's incomparable core set is {6,7,8}, F's is {3,5,8}, and their common set is {8}. Any antichain containing a true exterior point therefore has size at most four. Core marks 3,6,7,8 give width four. Core mark8 has nine true incomparables, no core mark has more (check each stated exterior set and the native masks), and the exterior marks have at most seven. In the fixed exterior word the isolated gap4 78 score is −771 and its legal 87 partner is +681; the pair needs real additional supply. Independent full labeled counts reproduce those scores, the all-early score 3,612, and total score 13,756 over 11,942 orders. This is a control on the proposed one-swap payment, not a counterexample to the full source score.

Only h4=h5=0 in the remaining h3=0,h6,h7,h8>0 domain is discharged here. No promotion of another reference or of the entire width-four source.
