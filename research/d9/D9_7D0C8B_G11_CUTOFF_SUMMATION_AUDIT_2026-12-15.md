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
