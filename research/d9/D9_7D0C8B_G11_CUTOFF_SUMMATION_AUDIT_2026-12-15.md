# 7d0c8b G11: fixed true-cut summation replaces the local rank signs

**Review status:** independently checked for the entire G11 branch. The contributed proof *G11.pdf* replaces the load-bearing local rank envelope in [the old G11 argument](D9_TWO_DIRECT_7D_F_SECOND_EXACT_G11_REAL_GAP_BANDS_W629.md), not the whole 7d0c8b source obligation. This audit records the scope and proof mechanism without redistributing the contributed attachment. No source grade changes here.

## Scope

Independent marked-3-first, stage 0, record 769 (zero based), reference 2, mode 0, literal 0123457689. The true ideal has masks \((0,0,1,1,7,7,23,23,39,119)\). Original raw score is
\[
-10+12[2\prec1]+3[4\prec3]+3[7\prec5]+6[6\prec7]+6[8\prec6].
\]
Fix the entire true exterior word. Its second label \(F\) is the first exterior with a real predecessor 3, and the cumulative marked predecessor mask is 11. The true pair of support masks for the first two labels is one of \((1,11),(2,11),(3,9),(3,11)\). With \(A=1,2,3\) the mask of the first exterior, the signed sum is at least \(6982\lambda_A\), where \(\lambda_A\) is \(4/3,1,365/402\), respectively.

## What replaces the finite sign check

After \(F\), write \(a,b,d,c,p\) for the last true gaps of \(6,7,8,9,5\), respectively, with the first gap numbered zero. Cut at the end of \(t=\min(a,b,d)\). Before that cut the intervening tests can only further restrict \(2,4,5\). Thus at gap zero one may retain all signed moments whose state contains \(2,4,5\), and clip other moments to the nonpositive part **for the same remaining named word**. Only then relax the intermediate restrictions. No positive completions are manufactured by relaxing a cutoff. Past the cut at least one of \(6,7,8\) has already occurred.

The fixed-ideal recurrence sums empty and nonempty named words in a single gap; writing its operator as \(1+Z\), the \(t\) gaps have expansion \(1+tZ+\binom t2 Z^2\). All coefficients at this stage are fixed prefix moments of the ten named marks, not a finite sign scan of cutoffs. The review independently recomputed the required moments. Every late score is attached to a true word or debited in a lower bound. In particular the 447 reserve is used on a true \(6,9\) stem either for late \(7,6\) with \(8\) already present, or for the remaining \(8\)-debt, never both. In the latter case \(t=0,p>0\) restores one actual 5 with unique deletion inverse (+378); if \(p=0\), the same stem's post-6 placements cost 1242 less per slot and absorb the respective loss. Summing the actual 9-columns and applying a symbolic difference bound gives \(6988-6t\) for \(t=0,1\); \(t=2\) gives 53512.

The first support transfers use the same downstream real caps. At \(A=1\), the 319 underpayment pairs with an actual 303 word by inserting 4 after \(F\); at \(A=3\), combine the 11/15 terms and use \(m\le3\) actual positions for 2. The remaining comparisons of fixed affine prefix moments use their endpoints. This is fixed finite algebra, not a load-bearing sign check over varying true gap/rank profiles. The independently reviewed status applies only to the G11 branch and its four support pairs.

The next audit target in this same original obligation is G9's dependence on G11: its existing transfer explicitly debits the old modular 3824 component, so the new 6982 full sum is not a drop-in replacement until any local reserves it uses are re-identified.

## Independently signed follow-on: G9 no longer needs the old G11 local envelope

The previous paragraph records why the old transfer could not just substitute a larger total. A different direct splice does work. For the sole G9 pair \((1,9)\), add the genuine relation \(1<F\), keeping the same fixed exterior word. This is exactly the original subfamily in which 1 occurs before \(F\), and belongs to G11 with \(A=1\). It gives a reserve \((4/3)6982\). The only additional original prefixes have ideal masks 9 or 13. Their complete signed sum, on a fixed suffix tape of \(4,5,6,7,8,9\), is
\[
X(w;r,s)=(-20+2w)(rs+\min(r,s))+24\sum_{u=1}^{r}\min(s,u)+(12+6w)r,
\quad
w=3[7\prec5]+6[6\prec7]+6[8\prec6].
\]
Here \(r,s\) are the true slots of 1 and 2 before the earlier of 4 and 5; this counts both same-slot orders. The I9/I13 moments are \((2,-20)\) and \((6,12)\). If \(k\) is the actual gap of that earlier point, \(r,s\le k+1\le3\). Evaluating the two closed expressions for \(r\le s\) and \(r\ge s\) gives losses at most \(4,24,64\) for \(w=0,\ k=0,1,2\), respectively, at most 2 for \(w=3\), and no loss for \(w\ge6\). For example, \(X(0;r,s)=r(12r+4-20s)\) for \(r\le s\), and \((4s+12)r-12s^2-8s\) otherwise; the \(w=3\) expressions follow by adding \(3(2rs+2\min(r,s)+6r)\). They are minimized at the stated integer interval boundaries, not via a cutoff sign table.

For \(w=0\), the first marked positions of the tape read \(4,5\) in either order, then \(7,6\); 8 and 9 both follow 6. If 6 is in gap \(i\), then at a fixed \(k\le i\) the middle two gaps before 6 have at most \(\binom{i-k+2}{2}\) choices. There are at most \(3-i\) choices for 8 and \(6-i\) for 9 after fixing 8; the latter includes both orders when tied with 8. Summing \(2\binom{i-k+2}{2}(3-i)(6-i)\) over \(i=k,\ldots,2\) bounds the numbers of tapes by 144, 44, 8. For \(w=3\), the order begins \(4,7\), then 5 and 6 in either order; 8 and 9 follow both. The corresponding bound is \(2\sum_{i=0}^2\binom{i+3}{3}(3-i)(6-i)=196\). These are upper bounds on physical tape counts, not a new weight or a transfer of positives across exterior words.

The total signed debit is at most \(4(144)+24(44)+64(8)+2(196)=2536\). Together with the restricted G11 sum the original G9 total is at least \(6982(4/3)-2536=\mathbf{20320/3}>0\). The two sets of originals are disjoint by \(1\prec F\) versus \(F\prec1\). Thus G9 and G11 now both avoid the old finite rank envelope; the remaining original 7d0c8b branches still need separate coverage and grade reconciliation.
