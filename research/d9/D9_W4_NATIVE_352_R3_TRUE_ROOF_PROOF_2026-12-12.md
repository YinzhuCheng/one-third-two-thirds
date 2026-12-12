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


## Favorable roof baseline and genuine early common roofs (candidate under audit)

Write \(S_0=3([4<3]+[5<4])-1\). Assume \(h_3=0\). If 6 stays near, so do 1,2,4; if 6 is far with one roof near, so do 1,2,5. In these rooms the local signed coefficients of \(S_0\) are all nonnegative. For the remaining case fix the actual ordered slots of far 6,7,8; \(j=g_6\) and \(b'=\min(h_5,g_7,g_8)\). In each legal far-4 gap \(i\le\min(h_4,j)\), keep just the exact 4 position preceding the already fixed names in its gap. Any other feasible 4 position is after a roof (4 must precede 6), so actual 5 is before 4 and its contribution is nonnegative. A negative term with 4 far has real 5 after 4 and before both roofs. When inserting real 1,2, if their actual available sets have \(r,s\) slots and intersection count \(t\), real conditional completions multiply by \(M(r,s,t)=8+2r+3s+rs+t\). Parts 8,2,3 are genuine near-word weights, and the additional intersection term preserves both true within-gap orders.

The near-4 lower reserve and each retained far-4 accounting rule are as follows (the two negative sums intentionally include potentially forbidden late slots as a lower bound):
\[
\begin{aligned}
 L&=50+\sum_{k=1}^{\min(j,b')}(3+\min(h_2,k))+
           \sum_{k=j}^{b'-1}(3+\min(h_2,j)),\\
 G_i&=28+2\!\sum_{k=1}^{\min(i,b')}M(\min(h_1,k),\min(h_2,k),\min(h_1,h_2,k)),\\
 D_i&=[b'\ge i]\!\left\{
 \sum_{k=i}^{\min(j,b')}M(r,\min(h_2,k)+[h_2\ge i],t)+
 \sum_{k=j}^{b'}M(r,\min(h_2,j)+[h_2\ge i],t)\right\},
\quad r=\min(h_1,i),\quad t=\min(r,h_2).
\end{aligned}
\]
Here \(L\)'s last sum skips the genuine roof's final same-gap position, where the relative earlier roof might be before named 6. Thus it never invents a positive insertion. For a uniform bound drop nonnegative \(\min(h_2,k)\)-type addends in \(L\) and use only negative possible \(G_i-D_i\) terms (actual \(h_4\) may truncate the run). The \(r\) dependence for fixed \(i,j,b',h_2\) is piecewise concave away from \(r=h_2\): positive contributions contain \(\min(r,k)\), the negative term is affine except possibly a \(\min(r,h_2)\) seam. Use \(r=0,\min(h_2,i),i\). Evaluating the small \(h_2\) rank seams by the same coefficient equation gives the candidate signed lower table:
\[
\begin{array}{c|rrrrr}
j\backslash b'&1&2&3&4&5\\\hline
1&53&56&41&25&9\\
2&53&49&29&-1&-50\\
3&53&56&21&-28&-86\\
4&53&56&48&-46&-119\\
5&53&56&48&20&-149
\end{array}
\]
If \(b'\ge4\) is actually attainable, true roofs also occupy the early gaps 1,2,3, with respectively at least 6,4,2 actual choices of minimum gap at fixed real 6. Late roof gaps 4 and 5 supply the corresponding true upper counts 4:2 for \(j\le3\), 10:2 when real 6 splits gap4, and 6:6 when gap5 splits. When h5=4, larger roof slots use the same threshold column 4, not 5. With feasible actual cutoffs, the \(j\le3\) net reserves are at least 624,468,300; the other two cases cost at most 60,136, paid once by the truly available earliest 6 gap's 624 reserve. This proves positivity for the favorable \(h_7\le h_8\) range once the local table is checked; the actual roof correction on this range is nonnegative by the common exchange. The same table on the **common roof** (both actual roofs within cap \(b\)) also gives the inverse-room early reserve by fixed \(j\): the number of genuine pairs with both gaps at least \(u\) is \((b-u+1+[u\le j\le b])(b-u+2+[u\le j\le b])\). Take successive differences for the actual minimum and use the worst earlier \(b'\le u\) column. This part is disjoint from true private 7 shells; no assumption that an inverse private shell is locally positive is made.
