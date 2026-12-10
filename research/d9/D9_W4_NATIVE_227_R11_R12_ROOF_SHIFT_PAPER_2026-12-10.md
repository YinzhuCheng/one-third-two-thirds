# D9 W4: a paper roof-shift proof for #227 references 11 and 12

This is a replacement for the former 1,008 four-cutoff check, not an extension beyond the original terminal entrance. Reference 11 is mode 1, literal `01235467`, with score \(S=9N_{21}+3N_{45}+3N_{64}-5N\). Reference 12, `01236457`, uses \(21,54,46\) instead. Swap actual names 5 and 6, including their full outside incidences and true deadlines; this transports every complete word and score and leaves true exhaustion of pivot 3 unchanged. Thus it is enough to prove the first. This proof is different from the \(r9/r10\) payoff, even though the genuine hole shift is the same.

## 1. True terminal reduction

Keep the actual exterior order. Its genuine terminal entrance fixes \(h_0=h_3=0\); the roof consists of the actual chain \(4<7\) and free marks 5 and 6. For effective hole cutoffs \(s=(a,b,c,d)\), place 4,7 in holes \(0\le i<a,\ i\le j<d\), counting their shared hole only in the legal named order. For this chain placement define
\[
 B=b+[i<b]+[j<b],\quad C=c+[i<c]+[j<c],\quad k=i+1,
\]
\[
 N=BC+\min(B,C),\qquad Z=Q-N=B\min(C,k)-C\min(B,k),\quad Q=N_{45}+N_{64}.
\]
The two common-hole terms in the comparisons cancel in \(Z\), not in \(N\). Hereafter \(N(s),Q(s),Z(s)\) sum over the real chain placements.

For completeness, in the early-layer reduction the late common lower hole \(r\ge1\) has \(b,c\le5,\ B,C\le7\). Each chain packet has \(3/8\le Q/N\le13/8\): for \(B\le C\), the smallest ratio is at \(k=B\), giving \((B+1)/(C+1)\); if \(B=1\), the actual \(i\ge1\) improves this to at least \(3/8\). Symmetry gives the upper bound. When \(b\ge2\), retain an entire fixed \(j\) column: \(Q\ge2N/3\). Indeed, if \(b<c\) and \(i<b\) use \(k\le b,\ B\ge b+1,\ C\le7\) in \(3(C-B)k\le B(C+1)\). If \(i\ge b\), negative \(3Q-2N\) can occur only at \((b,c;i)=(2,4;2),(2,5;2\text{ or }3),(3,5;3)\). In those columns the total debts are at most \(4,10,3\); \(i=0\) in the same actual \(j\) column supplies at least \(12,12,23\). When \(r\ge2\) one also has \(Q\ge3N/5\), including \(b=1\): now \(c\le4\). For \(b=1\), the only possible negative \(5Q-3N\) terms have \(i=1,2\) with total debt at most \(6+1\), paid by \(i=0\) in the same column, which supplies at least 8 (the sole \(j=0\) column is positive directly).

Fix an actual roof internal order. In \(D\) unrestricted common holes, a uniform weak assignment of four named ranks has expected minimum \((D-1)/5\), by the five exchangeable spacings. Intersecting with the actual upper cutoffs can only lower it (uniform weak sequences form a lattice, and the cutoff event is decreasing). For \(r\ge2\) this gives a tail at most \(4N/5\). For \(r=1\), the two actual upper cutoffs for names 5,6 exclude the last of six holes, so the second sorted rank is at most 4 in holes 0–5. Under that preliminary cutoff the minimum has mean \(111/120=37/40\): remove six weak assignments of min-sum 15 from the original 126 assignments of min-sum 126. The remaining true cutoffs only decrease that mean. Sum by real internal order.

The actual \(g_1=r\ge1\) and \(g_2=r\) tie pays \(-N+6Q\). If \(b=1\), no later 2 is possible; the tie is positive. Otherwise the tie pays at least \(3N\), and later-\(2\) debt is at most \((16/5)(37/40)N<3N\). Cases \(g_2<r\) pay wordwise. Thus the worst value occurs at \(h_1=0\). Then adding any later 2 contributes \(3(-5N+3Q)<0\) by the upper bound above, so take \(h_2=\min(h_4,h_5,h_6,h_7)\). Exact early core order counts (five with 3 not last, three with 3 last) now give the remaining expression
\[
 R(s)=-7N(s)+15Q(s)-6N(s+\mathbf1)+9Q(s+\mathbf1)
       +3\sum_{l=1}^{\min s-1}[-5N(s-l\mathbf1)+3Q(s-l\mathbf1)].
\]
Here \(1\le a\le d\le7,\ 1\le b,c\le6\). We prove \(R(s)\ge219\) without scanning these profiles.

## 2. The real shift and its three regimes

If \(b\ge c,\ b\ge2\), then \(Z(s),Z(s+\mathbf1),Z(s-l\mathbf1)\) are all nonnegative. The same weak-assignment argument without the layer-\(r\) refinement gives \(\sum_l N(s-l\mathbf1)\le(6/5)N(s)\) (fix each real internal order, then shift all its holes together). Hence \(R\ge(4/5)N+3N(s+\mathbf1)\). The true masses are monotone in each cap, and \(N(1,2,1,1)=15,\ N(2,3,2,2)=72\); this gives \(R\ge228\).

For the other regimes pair \((i,j)\) in \(s\) with \((i+1,j+1)\) in \(s+\mathbf1\), leaving only the new row \(i'=0\). A real tail layer \(l\) shifts into this same original hole whenever \(i\ge l\). This translation preserves the true chain order and transports the two free-mark cutoff intervals. With \(u=\min(B,k), v=\min(C,k), \theta=B-C+v-u\), it gives \(N_l=N-l(B+C+1)+l^2,\ Z_l=Z-l\theta\); the plus shift gives \(N^+=N+B+C+2,\ Z^+=Z+\theta\). Hence \(R=A_0+\sum_{i\ge1,j\ge i}W(L)\), where \(L=\min(i,\min s-1)\); \(A_0\) is the two first-row contributions and
\[
 W(L)=(11-6L)N+(24+9L)Z+3(B+C+2)+9\theta
      +[6(B+C+1)-9\theta]\sum_{l=1}^L l-6\sum_{l=1}^L l^2.
\]

**\(b=1\).** Here \(L=0\). For \(i\ge1\), \(B=1\), \(W=14C+20-33(C-i-1)_+\), and the exact first-row account is
\[
 A_0=9c+267+(d-1)(128-8c)-8(\min(c,d)-1).
\]
Only rows \(i=1,2\) can owe: at most 66 and 33 per column; at \(j=6\) these improve to 47 and 14. For \(3\le d\le6\), decrease \(A_0\) to \(c=6\); after debts the result is at least \(381-27d\ge219\). At \(d=7\) the corrected last column gives \(761-523=238\). At \(d=1,2\) the first rows pay at least 276 and 389, against debts at most 0 and 66.

**\(2\le b<c\).** Because \(i<a\le d\), now \(L=\min(i,b-1)\). For old \(i=0\), the first-row summand after pairing is \((11B-30)C+47B+6\); the new \(i'=0\) summand is \((3B'-9)C'+12B'\). Here \(B=b+1+[j<b]\ge3,\ B'=b+2+[j'<b+1]\ge4\). Both coefficients of \(C,C'\) are positive and these capacities increase with \(c\). Thus lower the complete first row to \(c=b+1\), before paying any losses. At this value the old three summands for \(j<b,\ j=b,\ j>b\) are
\[
 11b^2+72b+76,\quad 11b^2+61b-4,\quad 11b^2+50b+15.
\]
The new summands for \(j'\le b,\ j'=b+1,\ j'>b+1\) are
\[
 3b^2+24b+36,\quad 3b^2+21b+12,\quad 3b^2+18b+15.
\]
No sorted-cone table is needed.

For \(i<b\), \(k\le B\le C\); the coefficient of \(C\) in \(W\) is
\((11-6i)B-(24+3i/2)(i+1)-6<0\).
Compare with \(C=8\) and take the lower of \(B=b+1,b+2\), since the resulting expression is affine in \(B\). For \(i\ge b\), \(B=b\), and the exact expression is
\[
 (14b-3b^2+3)C+b^3-3b^2+16b+6
 -\tfrac12(9b^2+39b+18)(C-i-1)_+.
\]
The part \(C\le i+1\) is positive for \(2\le b\le5,\ C\le8\). Above it the expression decreases in \(C\), so compare with 8; for \(i=6\) the actual \(C\le6\), hence no debt. These formulas give the following looser, uniform row debit bounds (per actual column, in order \(i=1,\ldots,5\)):
 
| \(b\) | Debits |
|---|---|
| 2 | \(90,144,78,12,0\) |
| 3 | \(0,222,234,126,18\) |
| 4 | \(0,102,327,303,144\) |
| 5 | \(0,0,192,372,318\) |

Each debit is used at most \(d-i\) times. For \(d\le b\), the exact first-row lower bound from the constant summands is \((14b^2+96b+112)d+3b^2+24b+36\); the total debit is at most \(353(d-1)\), immediately from the few entries with \(i<d\), leaving at least 276. For \(d\ge b+1\), the first-row lower bound is affine in \(d\) and the debit bound \(\sum_i(d-i)_+\mathrm{debit}_i\) is convex. Compare only \(d=b+1\) and \(d=7\). The lower endpoint pairs, for \(b=2,3,4,5\), are \((720,324),(1415,713),(2357,1657),(4071,3909)\). All are strictly above 219. This is substitution into row formulas, not a roof-profile verification.

The genuine terminal core with five chained exterior predecessor masks \((47,47,63,63,63)\) attains \(219\), so the result is sharp. The corresponding full real swap attains the bound for r12. If the original terminal entrance is removed, a genuine nonterminal r11 outer tape can give \(-141\); this theorem must not be used there. The original checking routine may be kept as independent corroboration; this pair no longer needs a four-cutoff sign kernel.
