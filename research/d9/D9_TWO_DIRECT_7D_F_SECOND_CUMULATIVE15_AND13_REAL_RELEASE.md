# Native 7d0c8b F second, exact G15: jointly late 4 and 5, and a disjoint terminal tie reserve

**Theorem.** Let the true marked ideal of the original independent row 7d0c8b be \(Q=(0,0,1,1,7,7,23,23,39,119)\), with the original raw score
\[
R=-10+12[2<1]+3[4<3]+3[7<5]+6[6<7]+6[8<6].
\]
In a degree-at-most-nine parent, fix any actual complete exterior order E. If its second label \(F\) is the first true tester of 3 and the cumulative real marked support through \(F\) is exactly **15**, the original signed sum is strictly positive. The explicit lower is \(1252\lambda\) where \(\lambda>0\) depends only on the literal first support. No later support or exterior comparability assumption. The row is not author282, F-first15, or F-second cumulative31/47/63. For W519's full finite baseline see D9_TWO_DIRECT_7D_COMPLETE_PHYSICAL_EXTERIOR_W519.md at b8a005f1f826466297e544df604f8707da4abe4c.

## 1. True prefix moments

Cut immediately before actual \(F\), after exactly the first named exterior \(e\). Its true literal support is \(A\in\{1,2,3,5,7\}\), exactly the nonempty marked ideals inside 15 that miss 3. Nonempty is forced because an exterior without marked predecessors is incomparable with all ten marked labels. Eligible marked ideals \(I\) immediately before F are
\[
15,31,47,63,95,127,159,191,223,255,303,319,383,447,511,639,767,895,1023.
\]
For each real marked word of \(I\) count the \(|I|-\max\operatorname{rank}(A)+1\) genuine positions of e, using one-based ranks. Sum this multiplicity for \(N_I\), and multiply it by the raw score with all settled hits (including crossing hits already forced by \(I\)) and sum for \(B_I\). Each remaining hit adds its original weight times \(N_I\) on a true continuation. This cuts the original words without any conditional reweighting.

In \(I=15,31,47,63\) the true suffix may have [6<7] and [8<6]. Also [7<5] is still pending in 15 and31, but is already false in 47 and63. In 159 and191 only [8<6] remains, and in 303 and319 only [6<7] remains. In 95 only [7<5] remains. All other rows have settled original score, nonnegative except possible I255 debt.

## 2. Actual held 6/9 tape and joint 4/5 restoration

Index the real exterior gaps after F, and let \(a,b,d,c\) be the true final admissible gaps of \(6,7,8,9\). Both e and F miss all four. Internal degrees \(4,5,5,3\) give \(a\le3,b,d\le2,c\le4\), and \(6<9\) gives \(a\le c\). Gaps after the 9 cutoff can still exist: no claim \(b,d\le c\) is needed. Hold a genuine pair \(0\le i\le a,\ i\le j\le c\) of actual 6,9 gaps. Define counts of 7 and8 positions before and after 6, respectively:
\[
P=\min(b,i)+1,\quad L=[i\le b](b-i+1+[j\le b]),\qquad
Q_0=\min(d,i)+1,\quad W=[i\le d](d-i+1+[j\le d]).
\]
For before-6 7 slots the actual exterior gaps are \(k=0,\ldots,P-1\), once each. Analogously before-6 8 slots have actual gaps \(\ell=0,\ldots,Q_0-1\). For after-6 8 positions, each \(\ell=i,\ldots,d\) occurs \(1+[\ell=j]\) times, reflecting the real 9 split. In particular, intervals on opposite sides of actual 6 do not have a positional tie.

On each actual old \(6,7,8,9\) tape keep all its names and placements. For I47 the 4 restore has \(r\) admissible slots before actual \(6,7,9\) and its true exterior tester; for I31 the 5 restore has \(s\) slots before actual 8,9 and its real tester. These are initial segments of the same positional tape, including the first genuine post-F slot. Write \(s=s_-+s_+\) with the split at actual 7. For I15, 4 and5 are incomparable, hence the exact joint restore weight is \(rs+\min(r,s)\); an equal positional slot accounts for both true orders. The exact [7<5] population is \(rs_+\): 4 is always before 7, so no equal-position correction enters this hit. In particular the two positive baseline restores are not modeled independently. The proof uses this exact joint count before any debt bound.

### A2 pair lower; transfer to other first literals is below

Put \(h=6([6<7]+[8<6])\). For the four I15/31/47/63 cohorts the actual combined scalar on this old tape at A2 is
\[
(-753+132h)+r(-280+40h)+s(-244+40h)
+(rs+\min(r,s))(-152+20h)+(120+60r)s_+ .
\]
Use these four genuinely disjoint classifications.

- **Neither high hit (actual \(7<6<8\)).** Pair an actual before-6 7 gap \(k\) and after-6 8 position of gap \(\ell\); put \(t=\min(\ell,j)\) and \(x=k+1\). Then \(r,s_-\le x\), \(s\le t+3\) (the only early splits are 7,6), and \(\min(r,s)\le r\). Writing the debt as its \(s_+\) rate plus the differential for \(s_-\) gives debit at most
  \[
  D_x(t)=753+432x+(124+92x)(t+3)+(120+60x)x .
  \]
  Each such \(\ell\) retains the real multiplier \(1+[\ell=j]\). This overcharges actual 4/5 cutoffs only on the debt side.
- **Both 7 and8 before actual 6 (only [8<6]).** The \(s_+\) rate is positive, so the debit is at most \(C(r,s_-)=72r+(4+32r)s_- -39\), using \(\min(r,s)\le r\). For actual gaps \(k,\ell\) with \(k\le\ell\), the 7-before-8 order allows \(r,s_-\le k+1\); if \(\ell\le k\), the 8-before-7 order allows \(r\le k+2,s_-\le\ell+1\). Include both at a genuine gap tie. Define
  \[
  E_k(q)=\sum_{\ell=0}^{q-1}\big([k\le\ell]C(k+1,k+1)+[\ell\le k]C(k+2,\ell+1)\big).
  \]
  This whole debit is \(\sum_{k<P}E_k(Q_0)\).
- **Both 7 and8 after actual 6 (only [6<7]).** The same debit \(C\) applies, but \(r\le i+1,\ s_-\le4\) (at most three exterior gaps to real 8, plus one actual split by 6). There are at most \(L(W+1)\) old tapes including true order ties, giving debit at most \(L(W+1)(200(i+1)-23)\).
- **Both high hits (actual \(8<6<7\)).** There are exactly \(Q_0L\) old tapes. Each allows \(r,s\ge1\) and \(rs+\min(r,s)\ge2\) on the original tape. Keeping this true stock gives \(831+200+236+2\cdot88=1443\) apiece.

Other prefixes on this held 6/9 tape are disjoint:
- **159/191:** when 8 is before 6 retain combined \(558+240=798\), using a true immediate-post-F 5 slot for I159. When 8 is after 6, there are at most \(t+2\) actual 5 restores with \(t=\min(\ell,j)\) (only actual 6 can split before the earlier of 8/9). Debit at most \(1206+156(t+2)\) per actual 8 position.
- **303/319:** if 7 is before 6 at gap \(k\), at most \(k+1\) 4 restores with adverse rate 48, alongside I319 stock 156. If 7 is after 6 retain \(1920+348=2268\), using one legal immediate-post-F 4 restore. The stock 447 is 1284.

Consequently the retained A2 pair bound, with all omitted sums empty when their limits are empty, is
\[
\begin{split}
V_{ij}={}&1284+798Q_0+156P-24P(P+1)+L F_i(Q_0,W)\\
&-\sum_{k<P}E_k(Q_0)
-\sum_{\ell=i}^d(1+[\ell=j])\left(1206+156(t+2)+\sum_{x=1}^{P}D_x(t)\right),\\
F_i(q,w)={}&2268+1443q-(w+1)(200(i+1)-23),\qquad t=\min(\ell,j).
\end{split}
\]

## 3. Disjoint terminal stock: the real triple tie

Let \(U=(d+1)(c+1)+\min(d,c)+1\), \(T=(b+1)(c+1)+\min(b,c)+1\), \(V=(b+1)(d+1)+\min(b,d)+1\), the real independent two-label multiplicities. The full original three-label multiplicity of 7,8,9 with these limits is
\[
M=(b+1)(d+1)(c+1)
+(b+1)(\min(d,c)+1)+(d+1)(\min(b,c)+1)+(c+1)(\min(b,d)+1)
+2(\min(b,d,c)+1).
\]
This is the true independent labeled merge count (three pair ties each add one, and an all-three tie then needs two more to obtain all six). It counts all original I127 continuations. I95 can lift each by putting 5 in the first true post-F position, bringing another \(B_{95}\). Independently count its pending-hit coefficient \(3N_{95}\) on at least \(U\) words by putting actual 7 and then actual 5 first and varying 8,9. Counting a positive coefficient of a single word in addition to its own baseline is the exact original score, not two counted words. I223 lifts I255 by putting 5 immediately after F, absorbing \(B_{223}\) per true two-label tape. This leaves A2 debt 450 per \(U\). I511 gives \(6120(c+1)\), I383 gives \(3324T\); I639 gives \(501V\), I767 \(252(d+1)\), I895 \(5472(b+1)\), I1023 \(16852\). Thus all stock distinct from §2 is
\[
S=6120(c+1)-252U+3324T+306M+501V+252(d+1)+5472(b+1)+16852,
\]
where \(-252=-450+198\). In particular do not borrow 31/47/63 theorem margins or count terminal prefix stock twice.

## 4. Coherent raw coefficient domination

The original §1 identity yields the following debt and stock coordinates. A named \(d\)-coordinate is nonnegative using positive part where needed. For debt take
\[
(-B_{63},-B_{191},-B_{159},(-B_{303})_+,(-B_{255}-B_{223})_+,
 -B_{47},(-B_{47}-6N_{47})_+,\,
 -B_{31},(-B_{31}-3N_{31})_+,(-B_{31}-6N_{31})_+,\,
 -B_{15},(-B_{15}-3N_{15})_+,(-B_{15}-6N_{15})_+).
\]
For stock take \(B_{447}\), the combined early-8 I159/191 minimum, \(B_{319}\), the combined late-7 I303/319 minimum, \(B_{63}+6N_{63}\), the combined double-high minimum, then \(B_{511},B_{383},B_{127}+B_{95},3N_{95},B_{639},B_{767},B_{895},B_{1023}\). In every row the one-high rates in 15 and31 with true [7<5] are positive; the double-high individual rates are positive. This permits the same omission or minimum in each genuine count. For clarity, zero-high debits classify 5 before or after 7 *before* scaling, and separately charge the actual same-slot part with [7<5] false; no subtraction of lower estimates is used.
|A|debt tuple|stock tuple|
|---:|---|---|
|1|(727,1086,98,0,0,280,0,238,82,0,156,66,0)|(2178,1348,504,3076,233,2331,9500,4488,766,240,927,1760,7296,24462)|
|2|(753,1206,156,48,450,280,40,244,124,4,152,92,32)|(1284,798,156,2268,39,1443,6120,3324,306,198,501,252,5472,16852)|
|3|(682,1095,134,32,236,250,28,217,106,0,132,78,24)|(1350,817,198,2212,62,1395,6368,3300,352,186,540,509,5478,17394)|
|5|(447,705,33,0,0,150,0,120,21,0,54,9,0)|(2013,1170,504,2472,237,1695,8850,3858,738,171,879,2013,6474,22887)|
|7|(480,792,69,0,0,160,0,133,49,0,62,29,0)|(1545,885,318,2076,132,1263,7086,3270,492,153,654,1200,5544,18931)|

The maximum debt-coordinate ratios to A2, by row, are \(\lambda=(39/38,1,365/402,149/251,44/67)\); minimum stock-coordinate ratios are respectively \((40/33,1,31/33,19/22,17/22)\). Thus the original signed sum is bounded below by \(\lambda\) times \(S+\sum V_{ij}\). This is positive scaling of a signed lower bound, not exchange of the actual A-slot law.

## 5. Numerical envelope reduction by actual 7 and8 gap columns

Only the explicit lower \(S+\sum V_{ij}\), not the original law, is compared when varying cap parameters. First decrease numerical \(b\) to zero. Raising \(b\) by one to \(m\in\{1,2\}\) increases terminal stock by at least \(3630(c+1)+5973\): count \(3324(c+1)\) from \(T\), \(306(c+1)\) even without the 7/8/9 tie increase, 501 from \(V\), and 5472 from I895.

If \(i<m\), only \(L\) increases in the pair, by \(1+[j=m]\). If \(i\ge m\), \(P\) gains one (new \(k=m\)), adding \(156-48(m+1)\) to the fixed P stock, subtracting \(E_m(Q_0)\) and the new \(D_{m+1}(t)\) weighted by the actual 8-after slots. At \(i=m\), \(L\) also gains \(1+[j=m]\). For \(m=1,2\) the fixed early sums \(E_m(q)\) at \(q=1,2,3\) are \((277,895,1136),(381,894,2016)\), and \(D_2(t)=3021+308t,\ D_3(t)=4149+400t\). These are individual before/after-6 geometry counts, not cutoff-profile scores.

- **Increase to \(m=1\).** At \(i=0\), the gain is at least 2826 for \(j\le2\), twice at \(j=1\), and at least 3003 for \(j\ge3\) (use \(Q_0=1\), \(W\le4\) or 3, respectively). At \(i=1\), when \(W>0\), \(Q_0=2\) and \(F_1\ge3646\) for \(j\le2\) or \(4023\) otherwise. The exact additional debt is bounded by the \(\ell=1,2\) intervals with \(1+[\ell=j]\), so lower pair changes at \(j=1,2,\ge3\) are \(-3530,-7792,-3778\). For \(W=0\), no after-6 debit is taken, and \(F_1\ge3334,E_1\le895\), so this case is positive. At \(i=2\), at most two copies of \(D_2(2)\) when \(j=2\) or one when \(j>2\); together with \(E_1\le1136\) and +60 this bounds changes by \(-8350,-4713\). At \(i=3\) there is only \(60-E_1\ge-1076\). Thus whole \(j\)-columns have changes at least \(2826,2122,-13316,-6564\) for \(j=0,1,2,\ge3\) (missing optional \(i\) only removes charged losses). For \(c\le1\) this is positive outright. For \(c\ge2\), stock plus the pair changes is at least \(8495-2934(c-2)>0\).
- **Increase to \(m=2\).** The \(i=0,1\) gains are nonnegative since \(F_i>0\) in their actual ranges. For \(i=2\) when \(W>0\), \(Q_0=3,d=2\), \(F_2\ge4866\) at \(j=2\) and \(5443\) later. There are respectively two or one new \(D_3(2)\) debits and \(E_2\le2016\); the lower changes are \(-2170,-1510\). If \(W=0\), then \(d<2\), \(F_2\ge3134,E_2\le894\) and the change is positive. At \(i=3\), only \(12-E_2\ge-2004\) is charged. The possible cost per \(j\) is at most 4174; stock exceeds this total since \(5973-544(c+1)>0\).

It now suffices to sign the numerical \(b=0\) envelope. Increase \(d\) by one to \(m=1,2\). With \(P=1\), the paired after-6 debit per new 8 position equals \(3531+372t\). In particular for \(i=0\) there is an additional such position for each \(j\), costing at least \(3531(c+1)\); its late-7 term does not increase as \(W\) grows. For \(i\ge m\), the increase of \(Q_0\) adds at most \(798-69=729\) per pair, since \(E_0(q)=242+69(q-1)\), \(L=0\) there. There are at most \(3(c+1)\) such pairs. The \(b=0\) terminal change is \(54((c+1)+[m\le c])+1059\), since \(M=U+(d+1)+(c+1)+2\) and \(V=d+2\). Thus the whole lower decreases by the bound \(-1290(c+1)+1059+54[m\le c]<0\). Take \(d=2\).

Finally at \(b=0,d=2\), \(i=3\) gives only positive stock and can be dropped. All pairs \(i\le2\) are negative at this *numerical* lower, so take \(a=\min(c,2)\) pessimistically. Indeed for \(i\le2\) their expression is
\[
1219+729(i+1)+[i=0](1+[j=0])(3711-177(W+1))
-\sum_{\ell=i}^2(1+[\ell=j])(3531+372\min(\ell,j)).
\]
At \(j=0,1,2\), the triangular column values in increasing \(i\) are \((-6524),(-10466,-9032),(-11210,-9776,-5144)\), giving total bounds \(33380,23848,7684\) at \(c=0,1,2\), including \(S\). For each new \(j>2\) the same three additive costs are \(-6758,-5501,-869\), and terminal \(S\) gains 9912. The slope is \(-3216\). The minimum at \(c=4\) is **1252**. This uses the real gap band sums and monotone analytic comparisons, not signs of weak profiles.

## 6. Two original labeled physical controls

- True exterior chain with absolute masks \((2,1039,3231,7327,15871,32255)\), literals \((2,15,159,159,511,511)\). All masks are closed. Width5, degree vector \((2,3,3,9,5,8,8,7,9,9,9,6,4,4,1,1)\). Original \(N=158374\), hits \((44436,72420,48412,66716,52158)\), raw **25232**. True caps \(a=2,b=0,d=2,c=4\). In 15 alone raw \(-20716\); its two genuinely distinct zero-high parts (5 before/after 7) have \((N,R)=(1280,-9728),(2000,-9200)\). Its one-high with [7<5] false also has two real debts \(-2688,-2560\). I31,47,63,159,191,255 have distinct raw \(-11380,-9520,-16692,-7200,-26316,-11916\).
- True first labels incomparable: absolute masks \((3,13,3087,7327,15871,32255)\), selected chronology literals \((3,13,15,159,511,511)\), cumulative exactly 15 through F although its literal mask 13 misses 1. Genuine \(b=1\), late 4 and5 have respective true exterior cap 1 and2, so the two restorations are not forced at the first shared post-F slot. Physical width5, degree vector \((1,4,3,9,6,8,8,8,9,9,9,8,6,4,1,1)\). Selected original \(N=219173\), hits \((63604,87636,51901,111489,75177)\), raw **110125**; full ambient \(N=341565,R=274710\). I15 in selected E has raw \(-34134\).
- Both width declarations have antichain \(\{3,5,6,7,e\}\) and chain cover \((0,2,4,6,9),(1,5,8,e_4,e_5),(3,F,e_2,e_3),\{7\},\{e\}\). Independent review reproduced the original counts and the signed envelope using literal closed masks, summing only words whose true exterior permutation matches E. No conjecture counterexample or source-ledger change.
## 7. Direct corollary: exact cumulative support 13

Keep the same original bank and actual exterior order, with F still the first true tester of mark 3 and physically second. Now assume cumulative support exactly 13, so actual marks 0,2,3 must precede F and mark 1 is not yet required. Split the original words by the single genuine comparison of 1 with F.

- If F precedes 1, then 2 precedes 1. Its original +12 against baseline −10 gives at least +2 pointwise, since every other native hit only adds a nonnegative weight.
- If 1 precedes F, add 1<F as a relation, and take transitive closure. Its original words are exactly the words in this part, with the same true E. Mark 1 is originally minimal within the marked ideal and cannot have an exterior predecessor, so this does not add any predecessor of another old mark. The first literal e cannot be above F in the parent because the selected exterior order puts e first, so its literal support is unchanged. The genuine F now acquires exactly mark 1 among old prerequisites not already in the earlier cumulative cut, giving cumulative support 15. The degree bound cannot increase. The preceding theorem applies to this exact conditional family.

For any true E at least the 1<F family is nonempty: take a marked extension followed by E. This proves positivity on all cumulative-13 E, separately from the literal first13 case. The three literal (A,F) support pairs for this cumulative scope are (1,13), (5,9), (5,13). These are diagnostic pairs, not native certificate entries. Independent review verified the exact-edge transfer.
