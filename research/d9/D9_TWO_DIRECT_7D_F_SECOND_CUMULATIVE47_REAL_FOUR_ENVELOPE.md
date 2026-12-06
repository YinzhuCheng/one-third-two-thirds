# Native 7d0c8b: F second, exact G47, true 4 release and a two-band envelope

**Theorem.** Keep the original independent 7d0c8b marked ideal
\[
Q=(0,0,1,1,7,7,23,23,39,119),\qquad
R=-10+12[2<1]+3[4<3]+3[7<5]+6[6<7]+6[8<6].
\]
Let the true parent have incomparability degree at most 9 and fix any actual full exterior order E. If its second label \(F\) is the first true tester of 3 and the cumulative true marked support through \(F\) is **exactly 47**, then the total original signed score on E is strictly positive. The bound below is \(8709\lambda>0\), with \(\lambda\) depending only on the literal first support. No width restriction, no condition on the first two actual exterior labels being comparable, and no restriction on actual later supports. This is not F-first47, F-second31/63, or the distinct original bank of author282. The whole-domain finite fallback is W519, D9_TWO_DIRECT_7D_COMPLETE_PHYSICAL_EXTERIOR_W519.md at b8a005f1f826466297e544df604f8707da4abe4c.

## 1. Exact early moments, including the genuinely late mark 4

Cut immediately before actual \(F\), after exactly the first named exterior \(e\). Its literal true support \(A\) is one of \(1,2,3,5,7,39\): these are the nonempty ideals inside 47 missing 3. Nonempty follows since otherwise \(e\) would be incomparable with all ten marks, as Q is an ideal. The eligible marked ideals \(I\) at the cut are
\[
47,63,127,191,255,303,319,383,447,511,639,767,895,1023 .
\]
For each genuine marked extension of \(I\), use the exact \(|I|-\max\operatorname{rank}(A)+1\) positions of e, with ranks one-based. Its score before pending suffix hits uses the original constant \(-10\), existing comparisons, and each true crossing comparison decided by \(I\). Multiplying by that placement count and summing gives \(B_I\), with the original population \(N_I\). A pending hit then adds its native integer weight times \(N_I\). This is an exact cut into complete labelled words, with both exterior labels and their genuine marked requirements retained. In particular, the literal support of \(F\) need not be 47.

Only 47,63,191,255,303 may contribute debt. In 47, both \([4<3]\) and \([7<5]\) are already false, and the only pending hits are the two weight-six hits \([6<7],[8<6]\). In 63 these same hits are pending: each one by itself makes \(B_{63}+6N_{63}>0\) in every coherent row. In 191 the only pending hit is \([8<6]\); \(\nu=B_{191}+6N_{191}>0\). In 303 the hit \([8<6]\) is already included; its only pending hit is \([6<7]\), which leaves a positive signed coefficient. Each 47 prefix with both remaining hits has positive coefficient \(B_{47}+12N_{47}\); one-hit debt is possible and must be paid.

## 2. Hold the actual 6/9 tape, restore the true 4 only in its real positions

Count exterior gaps **after actual F**. Write \(a,b,d,c\) for the respective real last gaps of \(6,7,8,9\) before their first true exterior testers (or the end when absent). Both e and F miss those marks. Their internal incomparable degrees are \(4,5,5,3\), so \(a\le3,\ b,d\le2,\ c\le4\). True \(6<9\) and nested testers imply \(a\le c\). Hold the genuine \(6<9\) gap pair \(0\le i\le a,\ i\le j\le c\), keeping the ordered chain even in an exterior tie. On it define
\[
\begin{aligned}
P&=\min(b,i)+1,& L&=b+1+[i\le b]+[j\le b]-P,\\
Q_0&=\min(d,i)+1,& W&=d+1+[i\le d]+[j\le d]-Q_0 .
\end{aligned}
\]
These are the before-6 and after-6 position counts of 7 and 8, respectively. When both occupy the same positional slot there are two genuine orders, but positions before 6 cannot tie positions after 6. In particular the exact zero-high-hit and double-high-hit counts in I63 are \(PW\) and \(Q_0L\), respectively. Write \(u=-B_{63},v=-B_{191},U=-B_{47},Z=(-B_{47}-6N_{47})_+,T=(-B_{303})_+\); also \(G=B_{447}, J=B_{319}, H=6N_{319}, K=B_{63}+12N_{63}\).
The I63/191/319/447 suffix groups give the following joint lower before charging the two genuine 4-restoration groups:
\[
G+J(P+L)+HL+\nu Q_0+KQ_0L-(v+uP)W .
\]
This retains original positive double hits in I63 and discards only its nonnegative one-hit bands.

Each original I47 suffix deletes its actual 4 to a true I63 reduced suffix. Conversely the restores must put 4 before the real 6,7,9 and before its actual first exterior tester. The following are *upper bounds only* on restoration mass, so ignoring the last true 4 cutoff when bounding debt cannot add fictitious donors.

1. **No high hit: \(7<6<8\).** For the held before-6 7 position whose real gap is \(k=0,\ldots,P-1\), 4 must precede 7; none of 6,8,9 can split a preceding slot. Thus at most \(k+1\) genuine 4 restores for each of the actual \(W\) after-6 8 positions. Total debit at most \(U P(P+1)W/2\).
2. **Only \([8<6]\): both 7 and 8 before 6.** At each such 7 gap \(k\), the \(Q_0\) true 8 slots produce at most \(Q_0+1\) original choices including the possible extra tie order. Hence at most \(k+2\) slots for 4 before 7: one extra split from 8 and none from 6 or9. Debit at most \(Z P(P+3)(Q_0+1)/2\).
3. **Only \([6<7]\): both 7 and 8 after 6.** There are at most \(L(W+1)\) true 7/8 choices, since the genuine same-slot corrections are at most \(L\). True 4 goes before 6, with at most \(i+1\) legal positions. If \(L>0\), then \(i\le b\le2\) and \(W\le4-i\); hence \((i+1)(W+1)\le9\). Debit at most \(9ZL\).
4. **I303, 8 already early.** Delete 4 to an I319 suffix. Its only adverse case is \(7<6\); then 4 has at most \(k+1\) true restores for before-6 7 gap \(k\). Debit at most \(T P(P+1)/2\). This is a separate original prefix and does not reuse any I47 word.

These cover every negative or retained word in those six named prefix ideals. The remaining principal debt I255 and all retained outside stock use disjoint prefix rows. Delete 8 from I255 to its I511 continuation: at most four genuine restores (at most three exterior gaps before 8's real cutoff, plus the possible split by 9). I127 and I383 supply at least \(c+1\) words each by putting their other residual marks immediately after F in a fixed legal order and varying the genuine 9 position. In I639/767/895/1023 retain at least one true completion apiece, putting all residual marks immediately after F in a legal order. Thus retain \(O(c+1)+S\), where
\[
O=B_{511}-4(-B_{255})_++B_{127}+B_{383},\quad
S=B_{639}+B_{767}+B_{895}+B_{1023}.
\]
Every displayed donor is legal under the original E and cut. No raw weight or suffix multiplicity has been normalized or transferred between distinct exterior orders.

## 3. Fixed coefficient ray and two real gap bands; no cutoff-profile signs

The fixed original moments in §1 give these coherent combinations:
|A| \((u,v,U,Z,T)\) | \((G,J,H,\nu,K,O,S)\) |
|---:|---|---|
|1|(727,1086,280,0,0)|(2178,504,2052,966,1193,14612,34445)|
|2|(753,1206,280,40,48)|(1284,156,1764,558,831,7060,23077)|
|3|(682,1095,250,28,32)|(1350,198,1674,579,806,8088,23921)|
|5|(447,705,150,0,0)|(2013,504,1566,861,921,13308,32253)|
|7|(480,792,160,0,0)|(1545,318,1440,648,744,10764,26329)|
|39|(240,456,80,0,0)|(938,212,960,264,372,6546,18906)|

For each row set \(\lambda\) to the maximum ratio of its five debt coordinates to those of A2. All seven positive coordinates dominate the corresponding A2 coordinates multiplied by \(\lambda\) (direct cross multiplication in these fixed tuples). The positivity and exact slot upper bounds use the same geometry for every row, so it remains only to sign the A2 lower, never assuming equality of their original weights.

Use \(48P(P+1)/2\le96P\), since \(P\le3\), and combine \(H-9Z+J=1560\). Put \(D(p)=1206+753p+140p(p+1)\). The retained A2 lower per real chain pair is
\[
1284+60P+558Q_0+(1560+831Q_0)L
-D(P)W-20P(P+3)(Q_0+1).
\]
When \(W=0\), it is positive: \(P,Q_0\le3,\ P,Q_0\ge1\), so the last debit is at most 1440, whereas the fixed stock is at least 1902. Otherwise \(i\le d\le2\) and \(x=Q_0=i+1\in\{1,2,3\}\). Split into genuine release configurations:
- If 7's cutoff satisfies \(i\le b\), then \(P=x,L\ge1\).
- If \(i>b\), then \(P\le x-1,L=0,x\ge2\).

In either case \(W\le5-x\) when \(j\le2\), and \(W\le4-x\) when \(j>2\). Drop \(60P\), use the largest displayed \(P\) in the debt and the smallest \(L\) in the stock. The resulting four elementary cubic expressions have the following lower bounds:
\[
\begin{array}{c|c|c}
& j\le2 & j>2\\ \hline
i\le b &
120x^3+113x^2-1930x-3186\ \ge -5634&
120x^3+253x^2-1037x-1980\ \ge -2644\\
i>b&
120x^3-127x^2-2034x-941\ \ge -4946&
120x^3+13x^2-1421x-488\ \ge -2318 .
\end{array}
\]
The first-row early consecutive differences are \(-751,915\), and its late polynomial is increasing. The second row has just \(x=2,3\); the early difference is \(-389\) and the late difference is \(924\). Thus each bad pair costs at most 5634 in the early real \(j\) band or 2644 in the late real \(j\) band. There are at most \(\binom{\min(c,2)+2}{2}\) early and \(3(c-2)_+\) late such actual pairs; pairs with \(W=0\) need no payment. The bound for the original A2 sum is therefore
\[
23077+7060(c+1)-5634\binom{\min(c,2)+2}{2}-7932(c-2)_+.
\]
It decreases from \(c=0\) to 2 since each new real early column can charge \(2\cdot5634\) or \(3\cdot5634\), greater than 7060, and its slope afterward is \(-872\). The cap \(c\le4\) gives a minimum **8709**. This is a signed envelope using two actual gap bands, not a sign check of enumerated cutoff profiles.

## 4. Genuine physical fixtures

1. Absolute exterior masks \((2,1071,3263,7359,15871,32255)\) give the true chain literals \((2,47,191,191,511,511)\), width5 and degree vector \((2,3,3,9,5,5,8,7,9,9,9,5,3,3,1,1)\). Denote the exterior elements \(e,F,e_2,\ldots,e_5\). Chain cover \((0,2,4,6,9),(1,5,8,e_4,e_5),(3,F,e_2,e_3),\{7\},\{e\}\); true antichain \(\{3,5,6,7,e\}\). The hold \(a=2,b=0,d=2,c=4\) is physical. Original \(N=119172\); hits \((34532,59574,21098,53180,44188)\); raw **48888**. The four native I47 bands in order (neither, only [6<7], only [8<6], both) have \((N,R)=(1280,-8960),(1120,-1120),(1840,-1840),(480,2400)\), giving I47 raw \(-9520\). I303's actual \(7<6\) part has \(N=792,R=-576\); all of I303 instead has raw \(1512\). I63, I191 and I255 have raw \(-16692,-26316,-11916\).
2. Absolute exterior masks \((39,9,3263,7359,15871,32255)\) give the selected actual E literals \((39,9,191,191,511,511)\). The first two labels are genuinely incomparable; \(F\) truly misses 5 and 4, and only the first actual e contributes the prerequisite 5 needed for cumulative G47. The first two actual marked-relative masks do not require 4; the third and fourth do, since each tests mark 7. Physical \(\Delta9\), width5: antichain \(\{3,6,7,8,e\}\), chain cover \((0,2,4,6,9),(1,5,e,e_2,e_3,e_4,e_5),(3,F),\{7\},\{8\}\). Selected native \(N=57722\), hits \((20108,30132,5830,26532,23500)\), raw **72154**; ambient \(N=126178\), raw \(118292\). The theorem never pools the other genuine exterior order.

Independent review reproduced the original prefix moments, disjoint payments, and direct labeled controls. They exhibit real negative subgroups, not a whole-bank failure or a conjecture counterexample. Fixture notation correction: the third and fourth exterior masks include their transitive predecessor 4, forced by 7. The extension counts, score, exact cumulative-47 hypothesis and proof are unchanged. No source-ledger change.