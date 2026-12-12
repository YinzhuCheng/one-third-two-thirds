# Native width-four #352: literal references and true-roof proof register

**Source.** Fathi v22, continuation_085/verification/degree_nine/singleton_two_leaf/independent/packet.json, The exact pinned hash is below. The zero-based record is packet[0].records[352], masks (0,0,1,1,3,7,23,39,39). The three references are:

| ref | literal | mode | raw coefficients | true score |
| --- | --- | --- | --- | --- |
| 1 | 012345678 | 0 | [[3,1],[5,1],[7,1]] | \(3([3<2]+[4<3]+[5<4])-3\) |
| 2 | 012345687 | 0 | [[3,1],[5,1],[7,1]] | identical pointwise to ref 1 |
| 3 | 012345867 | 0 | [[5,1],[7,1],[12,1],[15,1]] | \(3([4<3]+[5<4]+[7<6]+[6<8])-4\) |

Pinned packet SHA-256: 31d4fd6c3c8b9f02ade216df030037978b8a71af3021be423246aa02c7a52fa1. A historical "r4" label is not a fourth reference in this particular source row and is not part of this register. The duplicated literal score does not assert a new grade for either ref 1 or ref 2.

Fix the original exterior. Let \(h_i\) denote the latest real allowable exterior gap of the named core point. Both actual width-four antichains \(\{3,4,7,8\},\{3,6,7,8\}\) force \(\min(h_3,h_4,h_7,h_8)=\min(h_3,h_6,h_7,h_8)=0\), because a first exterior point must be above a member of each. For no exterior all caps vanish. Also \(h_4\le h_6,\ h_5\le h_7,h_8,\ h_1\le h_4,h_5,\ h_2\le h_5,h_6,\ h_3\le2,\ h_4\le4,\ h_6,h_7,h_8\le5\). Consequently \(h_0=0\): either h3 is zero or a width gate implies h4 or h5 zero, and 0 is an actual predecessor of each.

For signed comparisons, let \(C(w)\) be the score sum after conditioning on the true named far word \(w\), comprising exactly those core labels after the first exterior point, in their actual relative order and fixed positions. Sum over the true legal near words \(u\), with score on \(uw\); at equal gaps all distinct named ranks remain distinct. The conditional sign calculation uses only the fixed nine-label core and no original cutoff-dependent table. Key constants for r3:
\[
(C(\emptyset),C(6),C(46),C(7),C(8),C(67),C(467),C(68),C(86),C(468))
=(1256,414,68,72,510,-68,-14,304,118,70).
\]
The true signed roof difference is \(S=S_0+3([7<6]-[8<6])\), where \(S_0=3([4<3]+[5<4])-1\). Because 7 and 8 have identical actual predecessors in the core, they can exchange when both positions lie in their true common cutoff on the fixed exterior. When \(h_7\le h_8\), unpaired positions give a nonnegative signed difference. In the opposite case, all negative roof corrections involve a real private 7 at \(8<6<7\). This is not a generic positivity claim for each such private shell.

## Independently checked early sections of r3

If \(h_3>0\) with both roofs positive, the two width gates force \(h_4=h_6=0\). All ordered far words among \(\{3,5,7,8\}\) have nonnegative local coefficient (minimum 10 among the legal ones). If \(h_7=0\), real \(h_5=h_2=0\) and the far words in \(\{3,4,6,8\}\) have minimum 6. If \(h_8=0\), the far words among \(\{3,4,6,7\}\) have only three possible negative coefficients: 67,467,3467 at \(-68,-14,-3\). At a true 6 gap \(i\), deleting the named 7 (and 4 if present) gives a true 6 donor. Actual restores are bounded by \(6-i\) for 7 and \(\min(i,4)\) additional earlier 4 slots, so total cost \((6-i)(68+14\min(i,4))\le410\) against 414. For 3467 delete 4 and 7 to the concrete 36 donor, at most \(4\cdot5\) restores of cost 3 against 110. The named donor families are disjoint. This includes the h3-positive and zero-roof branches.

If \(h_4=0,h_3=0\), far words can use only \(\{2,5,6,7,8\}\). Negative coefficients are 67,867,5867,25867. After using true 6 at worst \(5\cdot68\), its residue is 74. For 7 in the common roof, swap 7/8 to the actual partners 768,5768,25768 with adequate scores; placements remain distinct. For private 7, set \(e=h_6,b=h_8\), and let actual 8,6 occupy gaps \(u,j\), with \(1\le u\le b\), \(u\le j\le e\). At each such fixed ordered 86, permissible private-7 count is at most \((6-\max(j,b+1))_+\); 5 has at most \(u\) actual predecessor slots and 2/5 have at most \(u(u+1)/2\) ordered slots. Thus the per-7 debt is at most \(61+58u+7u^2\). Use the same actual 8,68,86 series with reserve \(510+304\min(e,u)+118(e-u+1)_+\). The empty word adds 1256. The resulting true-prefix lower bound begins \(X(0)=1256+510b\) and has difference
\[
 74+304(b-e+1)_++118\min(e,b)
 -(6-\max(e,b+1))\sum_{u\le\min(e,b)}(61+58u+7u^2).
\]
On \(e\le b\) it is concave, after \(b\) convex quadratic; the six lower bounds by b are \(1256,1200,1263,2337,3296,3806\). With \(h_5=0\), both 1,2 are early. The 67/467 family leaves per-6 residue 4. The analogous private costs are 867 and two placements of 4867/8467 totaling at most \(61+11(\min(h_4,j)+1)\le116\) per fixed ordered 86/7, also covered by the displayed polynomial in \(u\). Reducing 74 to 4 in the difference lowers the six minima by at most 350 and still leaves them positive. All these rankings and donor scopes have been independently checked. No full r3 grade change is made in this partial register.

## Real antagonistic shell controls

Use the actual core and an exterior chain \(E_1<\cdots<E_m\), put \(i<E_t\) exactly for \(h_i<t\), and no extra order. Since core 3 belongs to both width-four core antichains and \(h_3=0\), these examples retain true width four; D9 follows from the true core incomparability counts plus exterior deadlines. At \(h=(0,0,1,0,1,1,4,4,1)\), full r3 signed score 7095 over 8538 expansions; true common-roof cutoff alone 7452 over 4464, giving actual shell −357 over 4074. At \(h=(0,4,4,0,4,4,5,5,4)\), the shell score is −9732 over 13,734, but the full score is +51,384. These controls refute local private shell positivity, not the actual r3 conclusion.


## Audited favorable roof baseline and genuine early common roofs

Write \(S_0=3([4<3]+[5<4])-1\). Assume \(h_3=0\). If 6 stays near, so do 1,2,4; if 6 is far with one roof near, so do 1,2,5. In these rooms the local signed coefficients of \(S_0\) are all nonnegative. For the remaining case fix the actual ordered slots of far 6,7,8; \(j=g_6\) and \(b'=\min(h_5,g_7,g_8)\). In each legal far-4 gap \(i\le\min(h_4,j)\), keep just the exact 4 position preceding the already fixed names in its gap. Any other feasible 4 position is after a roof (4 must precede 6), so actual 5 is before 4 and its contribution is nonnegative. A negative term with 4 far has real 5 after 4 and before both roofs. When inserting real 1,2, if their actual available sets have \(r,s\) slots and intersection count \(t\), real conditional completions multiply by \(M(r,s,t)=8+2r+3s+rs+t\). Parts 8,2,3 are genuine near-word weights, and the additional intersection term preserves both true within-gap orders.

The near-4 lower reserve and each retained far-4 accounting rule are as follows (the two negative sums intentionally include potentially forbidden late slots as a lower bound):
\[
\begin{aligned}
 L&=50+\sum_{k=1}^{\min(j,b')}(3+\min(h_2,k))+
           \sum_{k=j}^{b'-1}(3+\min(h_2,j)),\\
 G_i&=22+2\!\sum_{k=1}^{\min(i,b')}M(\min(h_1,k),\min(h_2,k),\min(h_1,h_2,k)),\\
 D_i&=[b'\ge i]\!\left\{
 \sum_{k=i}^{\min(j,b')}M(r,\min(h_2,k)+[h_2\ge i],t)+
 \sum_{k=j}^{b'}M(r,\min(h_2,j)+[h_2\ge i],t)\right\},
\quad r=\min(h_1,i),\quad t=\min(r,h_2).
\end{aligned}
\]
Here \(L\)'s last sum skips the genuine roof's final same-gap position, where the relative earlier roof might be before named 6. Thus it never invents a positive insertion. For a uniform bound drop nonnegative \(\min(h_2,k)\)-type addends in \(L\) and use only negative possible \(G_i-D_i\) terms (actual \(h_4\) may truncate the run). The \(r\) dependence for fixed \(i,j,b',h_2\) is piecewise concave away from \(r=h_2\): positive contributions contain \(\min(r,k)\), the negative term is affine except possibly a \(\min(r,h_2)\) seam. Use \(r=0,\min(h_2,i),i\). Evaluating the small \(h_2\) rank seams by the same coefficient equation gives the following independently checked signed lower table:
\[
\begin{array}{c|rrrrr}
j\backslash b'&1&2&3&4&5\\\hline
1&53&51&35&19&3\\
2&53&43&23&-13&-62\\
3&53&56&15&-40&-98\\
4&53&56&42&-58&-137\\
5&53&56&42&12&-167
\end{array}
\]
For an explicit reproduction formula set \(T_{j,s}=50+3s+\min_{H=0,\ldots,5}\sum_{i=1}^{\min(4,j)}\min(0,\min_{r\in\{0,\min(i,H),i\}}\{G_i-D_i\})\) with \(b'=s,h_2=H,h_1=r\) in the displayed cofactor. These \(H\) values are local rank seams; permitting each \(i\) its own \(r\) only weakens the lower bound. Independent reconstruction with the exact local near mass yields the same table. Here 22 is the exact mandatory near-5 supply in a canonical far-4 slot: the 11 true near orders of \(0,1,2,3,5\) all pay \(5<4\), score 2 each in \(S_0\). Do not use 28 without a separate real donor.

For the favorable \(a=h_7\le b=h_8\), retain both actual roofs even on the true 8 private tail and use the nonnegative signed roof correction. For fixed true6 gap \(j\), define \(L_c(u)=(c-u+1)_++[u\le j\le c]\). The true ordered count of both roof gaps at least \(u\) is \(L_a(u)(L_b(u)+1)\): the first support is nested in the second including the true slot split by 6. Difference of consecutive counts gives the true minimum roof gap \(u\); use the least of the first \(u\) columns of the table. If \(a\le3\), every contribution is positive. Otherwise only \((a,b)=(4,4),(4,5),(5,5)\) is possible. For \(j=1,\ldots,5\), the resulting lower vectors (in this cap-pair order) are \((1438,1649,1866),(1198,1347,1372),(1024,1120,1020),(858,890,648),(934,1254,572)\). Thus each true \(j\) can stand alone. This uses the true nesting and all same-gap name orders, not a late-gap reserve borrowed from an absent earlier slot. For the adverse common chunk use \(a=b\) with the same counted formula.


## Strict inverse roof: a single true private-slot debt formula

Keep \(h_3=0,h_4,h_5>0,h_7>h_8=b\), and \(e=h_6\), whence \(1\le b\le4,\ 1\le e\le5,\ h_4\le\min(4,e)\). Use the corrected baseline table in the preceding section for the true common roof and for the non-inverse private family. We partition conditionings by actual 6 near/far, which actual roofs are far, and whether actual 7 lies within its common cutoff. When 6 is near all true coefficients are nonnegative (4,1,2 also near), and the empty word supplies 1256. With 8 near and 7 far only 67,467 have negative coefficients, paid by true 6; 46 and 76 remain unused. With 7 near and 8 far the words 8,68,86 and 468,486,846 have nonnegative coefficients. With both roofs far and common, exchange is legal and the side contribution sums to zero. With actual 7 private, the only extra loss is \(8<6<7\), when \(S=S_0-3\). In the complementary non-inverse family \(S=S_0\); if \(b\le3\) its ordinary baseline table columns are nonnegative. For \(b=4\) the only negative ordinary shell terms have true 8 at gap4, 7 at gap5, 6 genuinely before 8, with \(j=2,3,4\). There is one remaining such order for \(j=4\); the other tied order is already in the true inverse family. Thus a single cap \(13+40+58=111\) covers them.

### The 22 true negative private words as a weak-chain cofactor

Fix true private 7 after 6, and actual 8 before 6 at \(u,j\) respectively, \(u\le b,\ u\le j\le e\). Extra far roots come from \(\{1,2,4,5\}\). Since 1,2 precede 5 and 5 precedes 8, these roots either all lie before 8 or only 4 can be between 8 and 6. The near coefficients follow from the actual masks: if 4 and 5 stay near, there are 37 near orders of \(0,1,2,3,4,5\) with 15 paying \(43\), 14 paying \(54\), net \(-61\); if 4 stays and 5 goes far, there are 18 or 5 orders according as 2 stays or goes too, with 7 or 2 paying \(43\), yielding \(-51,-14\). If 4 goes but 5 stays, near mass 11 all pays \(54\), net \(-11\). If both go, conditional near masses \(8,2,3,1\) correspond to neither, 1 only, 2 only, or both 1 and 2 far; sign is \(-4\) per order if \(4<5\), minus one otherwise. This gives the following 22-word absolute coefficient sums grouped by \(k\), the number of roots before 8, and \(q\), the latest position among 1 and 4 in that ordered part (zero if none):
\[
\begin{array}{c|l}
 A\ (\text{none between 8 and 6}) & 00:61,\ 10:51,\ 11:11,\ 20:14,\ 21:32,\ 22:8,\ 31:12,\ 32:20,\ 33:5,\ 42:4,\ 43:8,\ 44:2\\
 B\ (\text{4 between 8 and 6}) & 00:11,\ 10:8,\ 20:3,\ 21:2,\ 31:1,\ 32:1
\end{array}
\]
For example \(A_{21}=32\) arises from actual 45 ordered before 8 and \(A_{22}=8\) from 54, while \(B_{20}=3\) from 25 before 8 and the sole 4 between 8 and 6.

Choose any \(r_+\ge h_4\) solely as a debt cap. Genuine 1 and 4 after the first exterior have gaps at most \(a=\min(r_+,u)\) here, whereas 2 and 5 may be relaxed to \(u\). Let
\[
 W_{kq}(u,r_+)=\sum_{\ell=q}^k \binom{a+\ell-1}{\ell}\binom{u-a+k-\ell-1}{k-\ell}.
\]
This sums the weak named-slot chains with \(\ell\) points in the first \(a\) gaps. A zero-length range only admits zero points. Conditional same-gap labelled order has not been dropped. If 4 lies between the fixed 8 and 6 there are at most \((\min(r_+,j)-u+1)_+\) legitimate extra gaps, allowing the same-gap ordinal entry between those two. Only after these genuine conditional counts multiply by the possible actual private 7 gaps. Set
\[
 \mathcal D(e,b;r_+)=\sum_{u=1}^b\sum_{j=u}^e
 (6-\max(j,b+1))\left(
 \sum A_{kq} W_{kq} +(\min(r_+,j)-u+1)_+\sum B_{kq}W_{kq}
 \right).
\]
This bounds only the negative terms of the genuinely inverse private block. The real near-order sum underlying it has not been repriced by a different roof path.

### Actual supplies from disjoint words

Choose \(r_-\le h_4\) as a lower bound for actual real root availability (and \(r_-\ge1\)). Obtain the following reserves using real gap ranks, not cap-enlarged donors:
\[
\begin{aligned}
 P&=\sum_{j=1}^e\bigl(414-(6-j)(68+14\min(r_-,j))+68\min(r_-,j)\bigr),\\
 U&=\sum_{u=1}^b(510+304\min(e,u)+118(e-u+1)_+),\\
 J&=\sum_{u=1}^b\sum_{j=1}^e
 \left(70[j\le u]\min(r_-,j)+28[j\ge u](\min(r_-,j)+[r_-\ge u])\right),\\
 F&=118\sum_{j=1}^e\min(b+1,j).
\end{aligned}
\]
Here \(P\) uses actual 6 to pay 67/467 and then the unused actual 46; using \(r_-\) is valid because \(68-14(6-j)\ge0\) for \(j\ge2\), and the \(j=1\) coefficient uses exactly one. \(U\) uses only 8/68/86, \(J\) uses 468/486/846 (the two same-gap orders have genuinely distinct 4 slots), and \(F\) uses true 76 with at least b+1 possible actual 7 gaps. These four sets have an actual near roof and are mutually disjoint. They exclude all genuinely inverse negatives except the separately paid 67/467.

For the shared double-far roof region define \(L_j(u)=b-u+1+[u\le j\le b]\) for \(u\le b\) and zero thereafter. Let \(T\) be the corrected v22 baseline displayed above; then that genuine region gives
\[
 C=\sum_{j=1}^e\sum_{u=1}^b
 \big(L_j(u)(L_j(u)+1)-L_j(u+1)(L_j(u+1)+1)\big)
 \min_{v\le u}T_{jv}.
\]
The extra one in the available rank count when 6 lies in the segment preserves both orders relative to 6; the two true roofs themselves are named and obey the actual common cap. Their paired direction difference cancels, so this is a bound on their one combined signed baseline, even if some constituent positions are negative. No part of \(C\) uses a private 7. Add the genuine empty-word 1256 and pay all inverse-private debts from the above total, as well as the 111 possible non-inverse debt when \(b=4\):
\[
 S_{\rm sum}\ \ge \ 1256+P+U+J+F+C-\mathcal D(e,b;r_+)-111[b=4].
\]

### Small ordinal inequalities, not a scan of source gates

On \(e\le3\), use \((r_-,r_+)=(1,e)\). On \(e=4,5\), use \((1,4)\) except at \((e,b)=(4,2)\) or \((5,3)\), where split \(h_4=1\) by \((1,1)\), and \(h_4\ge2\) by \((2,4)\). The finite arithmetic below is only the explicit common cofactor rule for true ordinal counts, independent of \(h_1,h_2,h_4,h_5\) throughout each envelope. It does not recheck source signatures or choose a key-dependent ordering. Signed reserves **including** the 111 charge on b=4:
\[
\begin{array}{c|rrrr}
e\backslash b&1&2&3&4\\\hline
1&1806&3258&4780&6229\\
2&1356&2233&5348&8364\\
3&1190&548&3196&8985\\
4&1360&\min(2232,164)&330&7039\\
5&1944&109&\min(5651,676)&4995
\end{array}
\]
For a hand-check of the latter newly needed split, at \(e=5,b=3\), \(r_-=2,r_+=4\), \((P,U,J,F,C,\mathcal D)=(1312,4770,1526,1652,3976,13816)\). At its companion \(r_-=r_+=1\) these are \((1180,4770,896,1652,3976,8079)\). The positive uniform minimum **109** covers the entire inverse room, including the two adverse real examples from the earlier section. Independent audit confirmed the corrected canonical near-5 mass, the nested true favorable and common-roof order counts, the exact 22-word private coefficients, and the disjoint donor families. The three actual width-four entrance cases and both roof orders together complete **r3** for the entire named original scope (uniform inverse surplus 109). This result does not establish the grade for the distinct common r1/r2 score.


## Candidate for the exactly identical r1 and r2 score: the zero-root and late-3 rooms

The literal r1/r2 score is \(S_{12}=3([3<2]+[4<3]+[5<4])-3\) for both source references. These are not scores selected by exterior. Pointwise,
\[
 S_{12}/3=[5<4]+[4<3<2]-[2<3<4].
\]
Hence every negative term requires actual \(2<3<4<5\). In particular under \(h_3=0\) the name 2 must also stay near if a negative term occurs. The fixed actual masks give the following useful proof even when the full r1/r2 score is not yet paper.

If \(h_3>0\) and both roofs are positive, the true width gates force \(h_4=h_6=0\). Then the only possible ordered far names are in \(\{3,5,7,8\}\), with only the two negative far-word coefficients \(578,587\) (both \(-6\)). To see this, the negative condition forces 3 near when 4 is near, and forces 5 to be far for negative conditional sum: if 5 stays near, each legal far-roof subset imposes no new order in the near word beyond the same core. Direct near-word count for 578 or 587 is \(-6\) on 23 near words and the two partner 78/87 coefficients are \(+18\) each. These fixed-core constants are obtained by restoring the actual three subconstraints \(0<2,3,\ 1<4,5,\ 2<5\) in the retained near names (the omitted 6 and roof relations retain their stated order where present). No check on any true cutoff signature is used.

Let \(a,b\) be the smaller and larger real roof deadlines, \(a\le b\le5\). With 5 near, the two true named far roof slots in the current skeleton give \(a(b+1)\) orders (if the gaps coincide count both orders). If 5 is far, its true gap \(i\) cannot exceed \(a\) and the number of continued roof pairs is at most \((a-i+1)(b-i+2)\), including actual ties where 5 precedes both. Thus the number of bad far 5,7,8 slots is at most \(\tfrac12a(a+1)(b+1)\le3a(b+1)\). True 78/87 supplies 18 per position, each source costs six; this pays all of them once. If \(h_3>0\) and a roof cutoff is zero, \(h_5=h_1=h_2=0\); the possible far names are \(\{3,4,6,7\}\) or \(\{3,4,6,8\}\). No negative far-word coefficient occurs in either fixed-core layout (if both 4 and5 near, the score sum is nonnegative under all valid local cut words; if 4 alone is far, \(5<4\) cancels the only potential negative bracket pointwise). The same argument covers either zero roof with h3 zero. The genuine empty far word's signed coefficient 456 has not been spent.

Now let \(h_3=0,h_4=0\) (so \(h_1=0\)). At a negative word, retain true 2 near and note that true 5,7,8 all must be far if its conditional signed coefficient is negative. If actual 6 is near then use the preceding 78/87 payment, with the same coefficients. If 6 is genuinely far, keep its exact actual slot \(j\). The only possible negative words have true 5 before both 7/8 and 6 in one of its actual places relative to them, with score \(-6\) per near-order sum; every real far triple of 6,7,8 with the same actual 6 and true 5 near gives \(+15\). The omitted scopes with actual 2 far have nonnegative score because \(3<2\) and no negative bracket can occur. Cancel no tied name or order. Relative to the fixed real 6 at \(j\), the true available ordered insertion positions for the roofs are nested of lengths \(A=a+[j\le a]\), \(B=b+[j\le b]\) including both sides of that actual 6 in its slot. True 5 support is also an initial segment of these ranks, because \(h_5\le a\); it can precede both roofs in an equal rank as usual. Hence a true far 6 gives exactly \(A(B+1)\) three-name partner positions. The count of negative restores of 5 is bounded by
\[
 \sum_{r=1}^{A}r(B-A+r+1)=A(A+1)(3B-A+4)/6.
\]
If \(A\le5\), the ratio to \(A(B+1)\) is at most \(5/2\) for all \(A\le B\le6\): for \(A\le4\) use the bound 3 on \((3B-A+4)/(B+1)\) except \(A=1\), where the ratio is exactly one; for \(A=5\) the ratio is \(3-4/(B+1)\le17/7<5/2\). Thus true restore costs are paid by the original triple donor. The exceptional \(A=B=6\) can cost at most \(6\cdot112-15\cdot42=42\) for that same fixed 6. The separate true far word 6 with both roofs near gives \(+168\) per such position and has not paid anything else. Hence this whole zero-root regime is strictly covered.

The local constants \(-6,18,15,168,456\) can be independently reconstructed directly from the fixed masks and \(S_{12}/3\), summing only actual named near orders of the listed fixed suffix words. This remains a candidate subdomain until that check; it is not yet a grade for either r1/r2. The unhandled main geometry is \(h_3=0,h_4>0\), with both roofs and 5 possibly far.


### Candidate true initial-segment cofactor for the remaining common r1/r2 score

For \(h_3=0\), an actually negative original word forces real 2 near; other real words with 2 far have nonnegative pointwise score. Fix the actual three far labels 6,7,8, their true gaps and their actual order on all equal gaps. Keep real 2 near. In the rank sequence of admissible insertion slots of this frozen far word, 4 (before actual 6) and 5 (before both actual roofs) each have a true **initial segment**, of lengths \(A,B\); the allowable far 1 slots before choosing these two roots are also a true initial segment of length \(C\). Include all actual split ranks on either side of a frozen label if permitted by the corresponding root's true precedence.

The conditional true score if 4,5 both stay near is \(+15\). If only 5 is far it is \(-6\) at each of its \(B\) positions; if only 4 is far it is \(+12\) at each of its \(A\) positions. In these three statuses 1 stays near because it precedes both 4 and 5. If 4 and 5 are both far, the conditional score is \(+12\) for \(5<4\), \(-12\) for \(4<5\), when 1 stays near. The conditional absolute value is 3 when 1 is also far, with the same sign; the true possible placements of real 1, before both far roots, have count \(\min(C,i)\) when the earlier of 4/5 uses gap-rank \(i\). These constants follow from the same fixed near-word formula \(S_{12}/3=[5<4]+[4<3<2]-[2<3<4]\); in the two-root-far regime real near 2 and 3 are interchangeable, with \(8\) near completions if 1 stays and \(2\) if 1 leaves.

Swapping actual 4 and 5 in their common initial segment is a legitimate signed cancellation: the permitted 1 placements stay the same, both named roots still respect fixed actual 6 and both roofs, and when 4/5 tie the two true rooted orders remain distinct. The only excess pairs have the wider root in its actual private later segment. Hence the whole \(2\)-near fixed-skeleton contribution is bounded **exactly** from below by
\[
 15-6B+12A+(A-B)\sum_{i=1}^{\min(A,B)}(12+3\min(C,i)).
\]
It may be negative on a real skeleton; simply claiming local positivity does not follow. If \(A<B\), the degree-two factor can be bounded above by \(12A+3A(A+1)/2\), while \(A>B\) retains at least \(12B\). This leaves a coarse problem in the three true roof slots (and allows actual early both-roof pieces to repay late ones). The expression neither assigns away a real same-gap 1 nor uses a nonexistent private swap. No remaining r1/r2 scope is yet graded by this candidate.


### Full common r1/r2 candidate by a genuine roof pair endpoint bound

The prior zero-root argument leaves \(h_3=0,h_4>0\), both roofs and 5 allowed far. All negative words have real 2 near. If 6 is near then 4,1,2 are near; this is exactly the previously paid 578/587 room, same actual 78/87 donors, and it uses no far-6 word. If at most one roof is far, 5 is near. When 4 is far, \(5<4\) cancels the only possible negative bracket pointwise; when 4 is near the local coefficients for the fixed far subset of 6,7,8 are nonnegative. We keep their explicit true positive donor counts below rather than discarding them. Thus it suffices to add groups over each actual far 6 rank \(j\), covering the associated both-far roofs and their own at-most-one-roof donor words.

In the genuinely both-far roof group, use \(A,B\) of the preceding cofactor (4/5 far insertion initial segments). Here \(1\le A,B\le6\); for A, use true \(h_4\le4\) and at most two genuine roof-induced split positions, and for B use \(h_5\le5\) with at most one split at 6 before both roofs. If \(A\ge B\), the \(2\)-near signed cofactor is at least \(15-6B+12A+12B(A-B)\); if \(A<B\), it is at least \(15-6B+12A+(A-B)(12A+3A(A+1)/2)\). A direct check of the single integer quadratic/cubic expressions on the two ranges gives a lower profile by \(B=1,\ldots,6\):
\[
 g=(21,0,-21,-51,-90,-147).
\]
For example at \(B=6\) its minimum is reached at \(A=3\), giving \(15-36+36-3(36+18)=-147\). This table reflects only the two initial segment lengths, with maximal allowed real before-root availability; it decides no complete exterior shape's sign. In particular \(g\) is nonincreasing.

Let \(a=h_7,b=h_8\) exchanged in order just for the count of nested allowed slots, not for the original score. The two available lengths for genuine named roofs after fixing real 6, in increasing order, are \(D=\min(a,b)+[j\le\min(a,b)]\) and \(E=\max(a,b)+[j\le\max(a,b)]\); \(1\le D\le E\le6\). The number of actual named roof pairs whose minimum available ordinal is \(u\) is the difference of \( (D-u+1)(E-u+2)\) and \((D-u)(E-u+1)\), hence \(D+E-2u+2\). The same-ordinal pair has two legal name orders, included in the product. The actual 5 threshold gives \(B\le u\), so monotonic \(g\) yields \(\sum_{u=1}^D(D+E-2u+2)g_u\) across the both-roof groups, with the same real 6 and path.

The genuine far word \(6\) (all other relevant roots and roofs near) contributes 168 for this \(j\). If just one roof is far and 4 stays near, its orders relative to 6 are the actual \(67,76,68,86\), each of coefficient \(+45\). Thus the one-roof supply totals exactly \(45(D+E)\). With these two disjoint banks the lower group balance is
\[
 H(D,E)=168+45(D+E)+\sum_{u=1}^D(D+E-2u+2)g_u .
\]
For each D this is affine in E. On \(D=1,\ldots,5\) checking only the endpoints \(E=D,6\) gives respective minima \(300,432,522,498,222\). For \(D=E=6\), it is \(-168\). No earlier/other 6 donor can be assumed to cover that case. Use instead the genuine \(A_0=\min(h_4,j)\ge1\) real far positions of 4 before this same actual 6, with 5 near and the other roots near. The true 46 word contributes 24 per such position. With just one roof far, inserting it anywhere in its own genuine available rank sequence relative to 6 has at least \(A_0(D+E)\) choices combined: 4 has no relation to either roof and in a shared gap may be put on an actually allowed side (additional equal-slot alternatives can be ignored). These actual 4/6/single-roof configurations cost no further borrowing, and the six possible true far name orders with \(4<6\) each contribute \(+12\). Thus the additional supply is at least \(A_0(24+12(D+E))\ge168\) in the only exceptional case, repaying the deficit without using any previously spent 6 or roof word. The original empty-word 456 gives strict positivity after all such actual 6 groups, and other scopes are nonnegative or already paid by the previous disjoint argument.

The short coefficients in this proof are obtained from the same fixed native near-rank formula for the shared score; the only sign table is the six values of an explicit polynomial in A and B. This establishes a candidate full paper replacement for both literal r1 and r2, subject to independent verification of the true short coefficients and the nested slot/supply bookkeeping. It is not part of the already confirmed r3 result.


For independent reproduction of the shared score's small constants, the near counts/signed sums are: empty \((580,456)\), 578 or 587 \((23,-6)\), 78 or 87 \((73,18)\), far 6/7/8 in any true order \((37,15)\), far 5/6/7/8 with actual 5 before both roofs \((18,-6)\), far 4/6/7/8 with 4 before 6 and 5 near \((11,12)\), 6 alone \((186,168)\), 6/one-roof either order \((62,45)\), 46 \((34,24)\), and actual 4/6/one-roof with 4 before6 \((14,12)\). They come from the same nine-name masks. As a fully explicit instance for the far 6/7/8 score \(+15\): after removing 3, the near words of \(0,1,2,4,5\) are \(01245,01254,01425,02145,02154,10245,10254,10425\). Inserting 3 after its actual predecessor 0 gives respective signed sums \(-3,9,3,-6,6,-3,6,3\), totaling 15. The others can be obtained by the same fixed near-word recursion: add the next real omitted-prefix minimal label, and record the indicators paid when it is added. No external deadline signature is assigned a sign by this arithmetic.


## Independent acceptance: all three literal references

The independent check of both shared-score references decoded their identical raw coefficients, reconstructed the named near-word sums, and verified the actual gap ties and the disjoint exceptional 46 donors. The zero-deadline seam \(h_3=0,\ h_4>0,\ h_5=0\) is included: \(B=0\) in the true cofactor, so the far-6/two-roof block is \(15+12A\); with 6 near there is no negative far-5 restore. Thus the positive empty block \(456\) remains unspent. The six roof endpoint minima \(300,432,522,498,222,-168\) are affine endpoint bounds; in the last room the retained 46 and 46/single-roof contributions supply at least \(168\), at their actual original ranks. The zero-4 seam instead uses the distinct same-6 singleton reserve \(168\) for its at most \(42\) debt. The original r1 and r2 now have the same complete paper proof. Together with the separate audited r3 proof, **#352 is 3/3 paper for this exact original row**; this is not a whole-width closure or a claim about the next native row.
