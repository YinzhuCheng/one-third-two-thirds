# W5 ord236: pure-paper fixed-exterior scoring in all three native gates

**Three independently signed mathematical gates.** The original branches below are retained as narrower proofs. The signed uniform lemma now handles all actual cutoffs in the first-\(u,v\) gate, and the two signed companion lemmas handle the first-\(r\) and first-\(a,b,c\) gates. The final source bridge states the exact native hypotheses. Formal live-source acceptance is separate; this note makes no native grade change.

## Original score and true cutoff

The actual eight-label lower ideal \(a,b,u,v,c,r,s,t\) has complete strict predecessor masks \((0,0,1,1,2,3,13,13)\) in the displayed order. Thus \(D(c)=\{b\}\), \(D(r)=\{a,b\}\), and \(D(s)=D(t)=\{a,u,v\}\). This is physical W5 cid67/r2, one-based ord236, phase 0 / mode 0, original reference 01237456, colex \([[3,1],[9,1],[12,1],[14,1]]\). The original score is
\[
\mathcal R=3([v\prec u]+[r\prec c]+[s\prec r]+[c\prec t])-4.
\]
The exact normalized tag is b4fe44abedf348ff174e2449c6407bbfbeac0ee1d72e8d8c1cd336a78015d57b and the full one-source group hash is 44effeba17059a9ae1cd540f4f1bd626863e67436340ff1ec105d0be973f5c36. The [public V315 Q8 cohort receipt](https://github.com/YinzhuCheng/one-third-two-thirds/blob/a0bc733b5e8396702f0f876fd851ffedac199962/research/d9/D9_TWO_CHAIN_ARCHIVE_STRUCTURED_GRADE_RECONCILIATION.md#L9-L18) is the old structured finite source, not a paper receipt for this new subdomain. Its V315 singleton binding is item 22, held mask 255. The old strict audit reports 40, 20 and 20 flags at the respective minimal gates 13, 19 and 35, with minimum 828. Those numbers are not used in the argument below.

Fix one real complete exterior extension \(E=(e_1,\ldots,e_h)\) with \(u,v<e_1\). Do not weight different \(E\)'s equally. The cutoff of a marked label is the index of its first exterior successor in this actual word, or \(h+1\) if none. A true marked assignment need only honor its true marked predecessors and stay before that exterior cutoff: no exterior is below a marked label because the marked set is a genuine lower ideal. Assume both \(c,t\) have first exterior successor \(G\), with index \(g\). Write \(C_r,C_s\) for the actual \(r,s\) cutoff indices. Both \(u,v\) occur before \(e_1\), and their actual marked successors coincide; thus swapping them is a true word involution on each complete \(E\)-fiber even if their later exterior successors differ. Consequently it suffices to prove that the sum of
\[
A-\tfrac56,\qquad A=[r\prec c]+[s\prec r]+[c\prec t],
\]
is strictly positive in the fiber.

If \(C_s\le g\), the sole zero-hit order \(t\prec c\prec r\prec s\) maps by interchanging \(s,t\) into a double hit. The move is legal since the two complete lower sets coincide and the later of their two positions is before \(s\)'s cutoff, hence before \(t\)'s cutoff too. All other words have at least one hit. This proves a mean of at least 1. Henceforth assume \(g<C_s\).

## Words with at least one of \(r,s\) before \(G\)

If \(s\prec G\), the same zero-to-two injection is legal since both \(s,t\) precede \(G\) and their complete lower sets coincide. It preserves whether \(r\) also precedes \(G\), so these two bands separately have mean at least 1.

If \(r\prec G\prec s\), fix all other positions and the four positions occupied by \(b,c,t,r\). All four positions precede \(G\). Here \(A=[r\prec c]+[c\prec t]\). A zero-hit word has one of the two orders \(btcr,tbcr\). If \(tbcr\) is legal, the first of the four positions is after all of \(a,u,v\), and the actual \(b\)-cutoff permits its second position. The original \(r\) occupies the last of the four, so its actual cutoff permits all four even if it is earlier than \(G\). The \(c,t\) cutoffs permit all four as well. Thus **exactly eight** permutations of these four slots are legal, namely those with \(b\prec c,r\). Among them two have zero hits, one has two and the remaining five have one; the mean is \(7/8\). If only \(btcr\) is legal among the zeros, the true order \(brct\) is legal: \(r\) moves earlier after \(a,b\) and \(t\) moves later without reaching \(G\). This single double hit pays the single zero. A group with no zero needs no payment. Hence this entire band has mean at least \(7/8\), with no comparison between \(C_r,C_s\) assumed. All estimates retain the actual placements of \(c,t\).

## Both roots after \(G\): exact late multiplicities

Only this band needs further analysis, and it is empty if \(C_r\le g\). Here \(r\prec c\) is false. Delete \(r,s\) and call a legal true remaining word \(\omega\); it consists of the whole fixed \(E\) and the six labels \(a,b,u,v,c,t\). All six occur before \(G\): \(a,u,v<e_1\), \(c,t<G\), \(b<c\). Thus the two late insertions have no additional marked release and depend only on the exterior cutoff ranks. In each group with the three actual positions of \(b,c,t\) fixed, the order \(b,c,t\) is an allowed restoration whenever any restoration is allowed: \(b\) moves no later, \(t\) moves no earlier and still precedes \(G\), and \(c\) needs only \(b\). There are at most three orders (all must satisfy \(b\prec c\)). Thus \([c\prec t]\) has mean at least \(1/3\) under the equal-word sum on \(\omega\). Late \(r,s\) completion counts do not vary among these \(\omega\)'s; this factorization is an exact insertion count, not an independence assumption on the original probability space.

When \(C_s\le C_r\), interchanging \(r,s\) from \(r\prec s\) in their late slots is legal: both are released before \(G\), and the earlier of the two cutoffs is \(s\)'s. Thus the late mean of \([s\prec r]\) is at least \(1/2\), giving the required \(5/6\) in this band.

Now let \(g<C_r<C_s\), and put \(\ell=C_r-g\), \(m=C_s-g\). These are the actual numbers of late holes, with \(1\le\ell<m\) and the shorter hole set an initial segment of the longer one. With the two orders in a common hole, the number of late completions of each \(\omega\) is \(\ell(m+1)\), and exactly \(\ell(\ell+1)/2\) hit \(s\prec r\). The late-band deficit on \(A-5/6\) is therefore at most \(\ell(m-\ell)/2\) per \(\omega\), using the preceding bound on \(c\prec t\).

### When \(G\) is not the first exterior

The label \(s\) has four marked incomparable partners \(b,c,r,t\); thus at most five exterior letters can precede its first exterior successor (all of them are genuinely incomparable with \(s\)). This holds equally for an exhausted word and the terminal sentinel. Hence \(m\le6-g\le4\).

For each \(\omega\), let \(L_r,L_s\) be the respective numbers of actual holes before \(G\). We have \(L_r\ge2\): some one of \(c,t\) is after the last \(r\)-predecessor \(a\) or \(b\) and before \(G\), because \(c\) follows \(b\) and \(t\) follows \(a\). We have \(L_s\ge3\): both \(t\) and the first exterior \(e_1\) are after both \(u,v\) and before \(G\). No root upper cutoff narrows these early holes in the case \(g<C_r<C_s\).

The band with \(s\) early and \(r\) late has at least \(L_s\ell\) completions per \(\omega\) and \(A\ge1\). The both-early band has exactly \(L_rL_s+\min(L_r,L_s)\) completions per \(\omega\): the two early hole sets share their right endpoint, and each common hole admits two orders. It has the exact group mean at least 1 proved above. The band with \(r\) early and \(s\) late has \(L_rm\) completions per \(\omega\) and mean at least \(7/8\). The earlier group mean statements are used on whole bands, not on individual \(\omega\)'s. Over all \(\omega\)'s these three surpluses pay the late deficit with remainder at least
\[
\tfrac16(3\ell)+\tfrac16(8)+\tfrac1{24}(2m)-\tfrac12\ell(m-\ell)
   =\tfrac43+\tfrac m{12}+\tfrac{\ell(1+\ell-m)}2 \ \ge \ \tfrac23
\]
per \(\omega\); the last inequality follows from \(1\le\ell<m\le4\).

### When \(G\) is the first exterior

All six labels of \(\omega\) are before the first exterior. Their orders are precisely the interleavings of the four-label rooted arm \(a<(u,v)<t\) and the two-label chain \(b<c\). Counting the two internal orders on the first arm, the last of the six labels lies on that arm with probability \(4/6\). This event is exactly \(c\prec t\). Thus the late-band average of \(A\) is at least
\[
\tfrac23+\frac{\ell+1}{2(m+1)}\ \ge\ \tfrac56
\]
since \(\ell\ge1\) and \(m\le5\). The other bands already have strictly larger means whenever nonempty. In all cases where the late band is merely nonnegative, the early \(s\) band really is nonempty (put the full genuine lower ideal before \(E\)), so the total original score is strictly positive.

## Physical calibrations, not sign inputs

Appending complete masks \((13,159)\) gives a true common \(c,t\) cutoff in the fixed exterior \((8,9)\), with \(C_s=C_r=h+1\). The three actual bands (\(s\) early, \(r\) early but \(s\) late, both late) have (completion count, signed original total) \((2256,4524),(420,354),(168,132)\), hence \((2844,5010)\) in all. The true word \(0,2,3,8,1,7,4,9,5,6\) shows why a simple swap of \(t,s\) or \(c,r\) cannot settle the common-cutoff problem.

The hard interval \(g<C_r<C_s\) also occurs in a true D9 continuation. Append complete masks \((13,159,35,77)\) and hold the actual exterior order \((8,9,10,11)\). Label 9 gives the common \(c,t\) cutoff; label 10 first waits for \(r\) and label 11 first waits for \(s\). Exact counting on this fixed word gives \(3348\) restorations and signed total \(5304\). The degree vector is \((2,7,5,5,9,8,7,7,8,5,8,7)\); the full poset has \(Z=58464\) and \(N(b\prec a)=18360\), although the subtheorem does not require this strict minority premise. Both calibrations retain every true original restoration multiplicity. No cutoff sign table is used above.

## Independently signed companion: \(C_c<C_t<C_s\)

Here the first exterior still waits for both \(u,v\), but the \(c\)-cutoff is strictly before \(G\), which is now defined to be the actual \(t\)-cutoff. Assume \(G\) is strictly before the \(s\)-cutoff. No order between \(C_r\) and these cutoffs is imposed. This extension still concerns one fixed genuine whole exterior at a time.

The \(u,v\) involution and the reduction to the sum of \(A-5/6\) above are unchanged. If \(s\) is early (before \(G\)), the zero-to-two involution swapping \(s,t\) is still legal in its stated direction, leaves the actual location of \(c\) fixed, and preserves whether \(r\) is early. Thus both bands with early \(s\) have mean at least one.

In the \(r\)-early, \(s\)-late band freeze the same four actual slots \(b,c,t,r\). The only zero-hit orders are \(btcr,tbcr\). If only the former is possible, restore \(brct\): \(c\) stays in the third slot, so its earlier cutoff is not crossed. If \(tbcr\) is possible, all eight orders above are possible except potentially
\[
brtc,\quad btrc,\quad tbrc.
\]
These are precisely the three orders with \(c\) in slot four, each has one hit, and either all survive or none survives. Indeed \(tbcr\) verifies the first slot is after \(a,u,v\), the second slot is before \(b\)'s cutoff, the third slot is before \(c\)'s cutoff, and the fourth is before both \(r\)'s cutoff and \(G\). No other order among the eight can violate a real constraint. The shortened group has two zeros, two ones and a two, so the mean is at least \(4/5\). If neither zero is possible there is no loss. The entire band therefore has a deficit on \(A-5/6\) of at most \(1/30\) per completion.

Delete \(r,s\) and write \(\omega=E+a,b,u,v,c,t\). All six heads are before \(G\). In the double-late band the three-slot restoration \(b,c,t\) is still legal whenever any is: \(c\) moves no later, \(b\) no later, and \(t\) stays before its true \(G\). Hence \([c\prec t]\) has mean at least \(1/3\), as before. Write \(g\) for the index of \(G\), \(m=C_s-g\), and let \(L_r,L_s\) count the respective legal early holes (retaining any \(r\)-cutoff). There is a true exterior before \(G\), so \(m\le4\) and \(L_s\ge3\). Also \(L_r\ge1\), since the genuine \(r\)-cutoff, even if before \(G\), follows both \(a,b\). The two early hole sets are nested if \(C_r\ge g\) and need not be nested if \(C_r<g\); in all cases their product is a lower bound for the number of joint early restorations.

If \(C_r\le g\), there is no double-late band. If \(C_s\le C_r\), it is nonnegative by the same late exchange as above. Either way the both-early credit alone is at least \(L_rL_s/6\), paying the \(r\)-early, \(s\)-late debit \(L_rm/30\) and leaving strict surplus.

It remains \(g<C_r<C_s\). Put \(\ell=C_r-g\), so \(1\le\ell<m\le4\), and now \(L_r\ge2\), because \(c\) or \(t\) follows the later of \(a,b\). The genuine completion counts for both early, just \(s\) early, just \(r\) early and both late are respectively
\[
L_rL_s+\min(L_r,L_s),\quad L_s\ell,\quad L_rm,\quad \ell(m+1).
\]
The count of the late hit \(s\prec r\) is \(\ell(\ell+1)/2\). The first formula includes the additional order in each true shared hole. Sum the four band bounds with their actual weights, not necessarily wordwise in \(\omega\): the local grouped mean bounds are applied to the full band, and the exact size of each band is summed over \(\omega\). The remaining credit per \(\omega\) is at least
\[
\begin{split}
&\frac{L_rL_s+\min(L_r,L_s)+\ell L_s}{6}
-\frac{mL_r}{30}-\frac{\ell(m-\ell)}2\\
&\qquad \ge \left(\frac12-\frac m{30}\right)L_r
  +\frac{\min(L_r,3)}6 +\frac{\ell(1+\ell-m)}2
\ge\frac43-\frac m{15}-1 \ge \frac1{15}.
\end{split}
\]
Thus the original score is strictly positive on this entire orientation. The independent reviewer checked the three deleted permutations, the real same-hole count and shortest-case split, and recovered the same strict \(1/15\) bound.

### Physical calibration for the companion orientation

Append true complete masks \((13,19,159,479)\) and keep the complete exterior \(E=(8,9,10,11)\). Then \(C_c=2\), \(C_t=3\), \(C_s=4\), \(C_r=5\) (terminal). The full original count is \(41932\), with \(13952\) words starting at \(b\); the fixed exterior has \(6030\) completions and score \(11679\). The degree vector is \((2,6,5,5,7,9,7,6,7,8,5,3)\). The width is exactly five: \(c,r,s,t,8\) are an antichain and a five-chain cover is \((0,2,6,11),(3,7,10),(1,4,9),(5),(8)\). The true \(K_c\) keeps the actual mask-13 alternative and no smaller new support. In the subfiber with prefix \(0238\) or \(0328\) and the four slots \(\_\_\_\,9\,\_\,10,6,11\) for \(b,c,r,t\), exactly the five listed surviving orders occur on each prefix. The signed original total is \(-1\) over the ten words. This validates the \(4/5\) boundary without implying that the whole exterior is negative.

The numerical worst pair \((\ell,m)=(1,4)\) is used only as a safe inequality. An exterior starting with support \(31\) can witness that pair in the wider first-\(u,v\) hypothesis, but is not claimed to witness a new literal 13 mask or another source key. This historical appendix covers just its stated orientation; the uniform lemma and other gates below cover the additional cases.


## Signed uniform lemma: the first exterior genuinely waits for \(u,v\)

*Proof contributed by the companion independent author and independently reviewed, in the strengthened version not requiring \(C_c\le4\).* This subsumes the earlier two first-\(u,v\) results above. It needs only the one numerical cutoff \(C_s\le6\), with no order restriction among the actual cutoffs and with terminal cutoffs allowed. Here and below \(C_x\) is the first actual exterior successor index of \(x\), or \(|E|+1\) if absent, and \(G_x\) is that successor or a terminal sentinel. D9 gives \(C_s\le6\): the marked points \(b,c,r,t\) are all incomparable with \(s\), so at most five exterior labels may occur before its first exterior successor.

Let \(A=[r\prec c]+[s\prec r]+[c\prec t]\). The legal \(u,v\) exchange preserves this \(A\) and the full exterior. Accordingly \(\sum\mathcal R=\frac12\sum(6A-5)\) on the whole fixed exterior. Delete \(b,c,s\) and freeze one genuine remaining word with at least one real restoration. Let \(w\) be the later of \(u,v\). If \(r\prec t\), \(G_c\prec t\), or \(G_s\prec r\), then each restoration has \(A\ge1\). In the remaining case \(w\prec t\prec r\), \(t\prec G_c\), \(r\prec G_s\). Let \(d\ge1\) be the number of bottom-word holes after \(t\) and before \(\min_\prec(r,G_c)\), including the hole immediately after \(t\).

Restore \(b\) in each true hole before \(r,G_b\), in turn. Now \(L\) is the number of legal \(c\) holes (after \(b\) and before \(G_c\)); \(M\) is the number of legal \(s\) holes (after \(w\) and before \(G_s\)); \(K\) is the number of these \(s\) holes before \(r\); and \(D\) is the number of legal \(c\) holes between \(t,r\). On these words \(A=1+[s\prec r]-[t\prec c\prec r]\). Counting one word per hole pair gives
\[
Q=(6K+M)L-6MD.
\]
This is also a lower bound on the genuine sum: a shared hole contributes an additional legal order, and an additional order with \(t\prec c\prec r\) has \(s\prec r\) as well, making its score \(6A-5\) at least \(1\). All labels in each class stay in the same actual full exterior.

* Before \(w\) there are exactly three \(b\) holes, all legal. From left to right let \(i=3,2,1\). Here \(L\ge d+1+i\), \(K\ge d+1\), \(D=d\), \(M\le8\). Lower \(L,K\) first and use \(d+1+i\le6d\) to substitute \(M=8\) on the resulting signed coefficient. Summing gives at least \(3(d+3)(6d+14)-144d\).
* The hole immediately after \(w\), before \(t\), is legal since it is also before the first exterior. There \(L\ge d+1\), \(K\ge d+2\), \(D=d\), \(M\le9\), giving at least \((d+1)(6d+21)-54d\). If there are further legal \(b\) holes between \(w,t\), there were at least two bottom holes there, so for each further hole \(K\ge d+3\). Each contributes at least \(6d^2-21d+27>0\).
* After \(t\), only the indicated \(d\) holes can hold \(b\), because \(b<c\) implies \(G_b\preceq G_c\) and \(b<r\). Count these holes from right to left by \(i=1,\ldots,d\). Whenever legal, \(D=i\), \(L\ge i\), \(K\ge d+2\), \(M\le9\); hence \(Q\ge(6d-33)i\). The actual late-\(b\) loss is at most \((33-6d)_+d(d+1)/2\). Taking the positive part is essential when the late-hole lower bound is positive but an indicated \(b\) hole may be absent.

The bounds \(M\le8\) before \(w\) and \(M\le9\) after \(w\) follow because at most five genuine exterior letters and the two retained \(t,r\) may follow \(w\) before \(G_s\), plus the inserted \(b\) in the latter case. Summing the classes yields at least
\[
P(d)-(33-6d)_+\frac{d(d+1)}2,\qquad P(d)=24d^2-75d+147.
\]
Here \(P(d)>30\), and subtracting the untruncated term gives
\[
30+3(d-1)(d-2)^2+\frac{51}{2}(d-2)^2-\frac{27}{2}(d-2)\ge30
\]
for every positive integer \(d\). Thus every real restoration group contributes strictly positively, with no bound at all on \(C_c\). The original score is positive on the fixed exterior.

### Uniform-lemma calibrations

For the two true exterior chains with complete added masks \((15,399,975)\) and \((15,399,991)\), the cutoff tuples \((C_c,C_r,C_s,C_t)\) are \((4,4,3,2)\) and \((3,4,3,2)\); full original counts are \(4380,3772\), with score totals \(7638,6500\). Both have width five and satisfy D9. The latter is in \(C_t<C_s=C_c\), not the already proved earlier-\(c\) case.

There is a genuinely negative all-late slice: append \((13,397,927,1983,4031,8191)\). It is a true width-five D9 exterior chain, with \(C_b=C_c=3,\ C_t=2,\ C_r=4,\ C_s=6\). The complete \(6640\) words have total \(7832\); the \(84\) words with \(b,c,r,s\) all after \(G_t\) have total \(-18\). For example, the frozen remaining word \(a,u,v,t,e_1,e_2,e_3,r,e_4,e_5,e_6\) has seven actual \(b\) holes. From left to right its \((N,\sum(6A-5))\) are
\[
(60,132),(52,94),(44,56),(40,28),(30,-24),(20,-16),(10,-8).
\]
These \(256\) restorations sum to \(262\) before the \(u,v\) involution. This is why one must sum actual \(b\) positions, rather than draw a sign conclusion on the all-late slice alone.

Finally the complete masks \((15,271,783,1807,3855,8191)\) are an exterior chain with cumulative core supports \(15^5,255\). It is deliberately **not D9** (the marked \(c,r\) have degrees \(11,10\)), but does satisfy \(C_s=C_c=6\). It contains true \(d=5,6\) groups and its \(34440\) words have original score \(68628\). This calibrates the stronger \(C_s\)-only lemma, not the D9 source gate.



This note concerns the fixed, genuine full exterior of W5 cid67/r2 (ord236, literal reference 01237456). The raw genuine lower ideal is named \(a,b,u,v,c,r,s,t\) with complete masks \((0,0,1,1,2,3,13,13)\). Its original score is
\[
\mathcal R=3([v\prec u]+[r\prec c]+[s\prec r]+[c\prec t])-4.
\]
Both first-exterior lemmas below have been independently reviewed. No source grade changes here.

Fix one actual exterior word \(E\) with first label \(F\); all following probabilities and averages retain exactly the completions of that same actual word, except when a specified deletion base is counted before restoring the true multiplicities. Write \(J\) for the true set of core points present before \(F\). Once \(J\) is fixed, every one of its legal orders has the same set of admissible suffixes. If both \(u,v\in J\), interchange these two within \(J\) to get \(\Pr(v\prec u\mid J)=1/2\). Their complete predecessors are both \(\{a\}\), their marked successors coincide, and no exterior has yet occurred.

## Signed lemma: first true exterior waits r

Here \(a,b,r\in J\). If \(c\) is early, then
\[
\Pr(r\prec c\mid J)\ge1/3.
\]
Indeed the \(c\prec r\) words that cannot interchange \(r,c\) are precisely those with \(c\prec a\). In each, \(b,c,a\) are in that order and precede \(r\). Refill those three positions by \(a,b,c\) and \(b,a,c\), giving two disjoint injections into \(a\prec c\). No marked constraint changes: \(a\) moves earlier, \(b\) stays before its only marked successors \(c,r\), \(c\) has no marked successor, and \(r\) is untouched. All positions are before \(F\). Thus \(\Pr(c\prec a\mid J)\le1/3\). The exchange between the other two \(c,r\) domains gives the claimed \(r\prec c\) bound.

When \(c\) is early and \(t\) is late, this suffices because \(c\prec t\) holds. When both are early, we use \(\Pr(c\prec t\mid J)>1/2\). To prove this bound, use the uniform order polytope of the prefix \(J\), point coordinates in \((0,1)\), and fix \(r=\beta\). The constraints factor into the independent arms \((b,c)\), with \(b<c,b<\beta\), and \((a,u,v,t)\) plus \(s\) if \(s\in J\), with \(a<(u,v)<t\) (and \(s\)), \(a<\beta\). The \(c\)-density is proportional to \(\min(c,\beta)\), so its ratio to the density \(2c\) is nonincreasing. By integrating this single-crossing comparison, the CDF of \(c\) is at least \(x^2\) on \([0,1]\). Conditional on \(a\) in the other arm, \(t\), after rescaling \((a,1)\) to \((0,1)\), is the maximum of three independent uniforms when \(s\) is absent. When \(s\) is present it is the equally likely third or fourth order statistic of four independent uniforms, because \(u,v\) occupy the bottom two slots. The two CDFs are \(x^3\) and \(2x^3-x^4\), each strictly less than \(x^2\) in the open interval. Shifting and rescaling back from \(a\ge0\) preserve the strict comparison. The two arms are independent given \(\beta\); hence \(c<t\) has probability strictly greater than \(1/2\) there, and therefore in the actual prefix. Together with \(v\prec u\) of probability \(1/2\) and \(r\prec c\) at least \(1/3\), this yields strict positivity.

If \(c\) is late, then \(r\prec c\) holds. When both \(u,v\) are early, their half-probability suffices. Otherwise \(d=|\,\{u,v\}\setminus J\,|\) is 1 or 2 and \(t\) is late. Delete \(c,t\) jointly, retaining the full exterior and exact other marked positions, and restrict both restored labels to be after \(F\). The first late hole is legal for \(c\), which only waits for \(b\). Its allowed holes are an initial interval of the late holes, of size at most \(3+d+1\): \(c\) is incomparable with six marked labels, so at most three exterior labels may occur before its first exterior successor (including \(F\)); the additional late marked labels of the base are the \(d\) still missing \(u,v\) and possibly \(s\). Now fix the insertion hole of \(t\). If it is after the \(c\)-cutoff, every \(c\) restoration gives \(c\prec t\). Otherwise it is a common hole and has at least \(d\) strictly preceding holes for \(c\), because both missing predecessors of \(t\), when present, have passed. In that case both orders in the common hole are legal and count, so
\[
\Pr(c\prec t\mid\hbox{base and \(t\) hole})\ge\frac{d+1}{(3+d+1)+1}\ge\frac13.
\]
The same conclusion holds in the true \(J\)-group. Every group has nonnegative score, and \(J=Q\) exists and is strict by the early proof.

## Signed lemma: first true exterior waits a,b,c

In this section \(a,b,c\in J\), with no first-\(r\) or first-\(u,v\) premise. Cases where \(s\) or \(t\) is early are dealt with first. When \(s\) is early and \(t\) late, the two hits of interest have respective probabilities \(1/2\) for \(v\prec u\) and 1 for \(c\prec t\). When \(t\) is early, both \(u,v\) are early; if \(r\) is early, §1 gives enough using only the prefix \(J\). If \(r\) is late and \(s\) early, then \(s\prec r\) contributes 1. Finally, if \(t\) is early and \(r,s\) both late, the head \(J\) is the independent interleaving of the four-point arm \(a<(u,v)<t\) and the two-point arm \(b<c\). Thus the last point of \(J\) is \(t\) with probability \(4/6=2/3\), exactly the \(c\prec t\) event. The two late \(r,s\) are both released immediately after \(F\); their true initial late-hole intervals have lengths \(l_r,l_s\), with \(l_s\le5\) by the four true marked incomparabilities of \(s\). If \(l_s\le l_r\), swapping gives \(\Pr(s\prec r)\ge1/2\); otherwise the exact common-hole count gives \((l_r+1)/(2(l_s+1))\ge1/6\). The suffix choices are independent of the actual order of \(J\) because all these marked releases preceded \(F\). Summing \(2/3+1/2+1/6=4/3\) pays this last case. No weights from these cases are borrowed below.

It remains the genuine band with both \(s,t\) late. Throughout the rest of this proof probabilities are restricted to this band with its actual counts; \(c\prec t\) always holds. We show
\[
\Pr(v\prec u)\ge\frac5{18},\qquad \Pr(r\prec c)\ge\frac2{29}.
\]
These give \(5/18+2/29=181/522>1/3\), so the entire band is strictly positive.

### Real two-arm recovery gives the first bound

Delete the four marks \(u,v,s,t\) and freeze the true exterior. If \(r\) is late, fix its actual bottom-word hole among the exterior, and allow the three early orders \(abc,bac,bca\). If \(r\) is early, the five early orders are \(abcr,abrc,bacr,barc,bcar\). Their corresponding numbers \(L_0\) of admissible holes after \(a\) and before \(F\), before any of the four deleted marks is restored, are \((3,2,1)\) and \((4,4,3,3,2)\). In a fixed band and fixed late \(r\) hole where relevant, every one of the indicated base orders is legal: the early true cutoffs all follow the early slots, and the other constraints are exactly those in \(Q\).

The allowed \(u,v\) holes start together immediately after \(a\), and are nested initial intervals determined by their first actual exterior successors. The extra constraints \(u,v\prec s,t\) are applied by the completion factor below. If \(v\) has the earlier cutoff, interchange \(u,v\) when \(u\prec v\) to obtain the half bound; suppose instead \(u\) has the earlier cutoff. In the common interval there are the \(L_0\) pre-\(F\) holes and, say, \(H\) post-\(F\) holes; \(H\) is fixed across the base orders. Let \(B\) count restorations with both \(u,v\) in the common interval and \(D\) the remaining restorations (the \(v\) hole lies later). The shapes \(B,D\) are disjoint and exhaustive, and the \(v\prec u\) count is \(B/2\); for \(B\) the true \(u,v\) swap keeps both the late release and the original weight.

If the last restored \(u,v\) point is in late hole \(j\), let \(f_j\) be the number of genuine \(s,t\) restorations to its right, still in the late band; their common hole permits both orders, with the restored \(u,v\) preceding the restored \(s,t\). Define \(f_0\) for both \(u,v\) early. The always-nested late \(s,t\) hole sets have respective sizes \(m_j,M_j\) in increasing order, and \(f_j=m_j(M_j+1)\), with \(f_j=0\) if the shorter set is empty. Before the cutoff is reached the two sizes each decrease by one for each successive late hole. Also \(f_1=f_0\): zero late holes of \(s,t\) have been lost when \(u,v\) are placed in the first late hole. Each size is at most six (five exterior positions from the \(s,t\) incomparability budgets, plus at most one extra late \(r\) position). For \(f_H>0\),
\[
\sum_{j>H} f_j\le \frac83 f_H.
\]
For \(H=0\) this follows from \(\sum_{i=1}^6 i(i+1)/(6\cdot7)=8/3\): the normalized summands 
\((1-k/m_H)(1-k/(M_H+1))\) in their nonzero range each increase with \(m_H,M_H\), and the available range only grows. For \(H>0\) the first summand \(k=0\) is not required, so the same bound suffices. Restricting the sum to \(v\)'s true allowed holes only decreases it. If \(f_H=0\), then \(D=0\).

Put \(L=L_0+H\). There are \(L(L+1)\) placements of \(u,v\) in the common interval, counting both internal orders of a common hole; every number of late restorations for these is at least \(f_H\). Asymmetric restorations have exactly \(L\) choices of the earlier point for each late \(v\) hole. Consequently for each base order
\[
B\ge L(L+1)f_H,\qquad D\le \frac83 L f_H.
\]
Each of the two early order lists satisfies \(\sum L(L+1)\ge(10/3)\sum L\). For \((3,2,1)\), after the subtraction the polynomial is \(3H^2+5H\); for \((4,4,3,3,2)\) it has an even larger positive constant and nonnegative coefficients. Thus the actual complete counts give \(B\ge(5/4)D\) after summing these base orders and then all bands. This is exactly the \(5/18\) bound for \(B/(2(B+D))\).

### Restoring r gives the second bound

Delete \(r\) instead, with \(u,v,s,t,E\) retained and \(s,t\) late. Freeze the genuine three positions of \(a,b,c\) in each base. If \(bca\) is legal there, both \(abc,bac\) are legal (moving \(a\) earlier does not cross a predecessor, and \(b,c\) stay in order before \(F\)). Thus \(a\prec c\) holds in at least two thirds of the actual base words. In each, the number of real early \(r\) holes is at least \(1+[a\prec c]\), because \(r\) needs only \(a,b\) and its cutoff is not before \(F\). There are at most eight late \(r\) holes: the five raw incomparabilities of \(r\) leave at most four exterior letters before its first exterior successor, supplemented by at most the four late raw labels \(u,v,s,t\). If \(F\) itself requires \(r\), there is of course no late hole. Hence the true restored fraction with \(r\) early is at least \((5/3)/(5/3+8)=5/29\).

Within the early-\(r\) group, the five genuine base orders above give respectively \(L_0=(4,4,3,3,2)\). Their complete \(u,v,s,t\) multiplicities are the same for the same \(L_0\) and nondecreasing in \(L_0\): adding another hole after \(a\) before \(F\) retains every old restoration. The two \(r\prec c\) orders are \(abrc,barc\), one with \(L_0=4\), one with \(L_0=3\). They therefore take at least \(2/5\) of this actual band. Multiplying \( (5/29)(2/5)\) gives the promised \(2/29\) lower bound. This completes positivity for the whole first-\(c\) gate. The band with \(s,t\) late is really nonempty wherever the original true \(s,t\) cutoffs exceed \(F\); if one is forced early instead, \(J=Q\) (where §1's prefix argument applies) supplies strictness on the whole exterior.

## Physical calibrations for the r and c gates

All calibrations append the following true complete masks, with fixed exterior \((10,8,9)\). Each full poset has the genuine width-five antichain \(\{4,5,6,7,8\}\), and a five-chain cover \((0,2,6),(3,7),(1,4),(5,10),(8,9)\) for the r-gate calibrations (use \((1,4,10),(5)\) in place of \((1,4),(5,10)\) in the c-gate). Width and degrees can also be checked directly from the full masks. The full root count is not the fixed-exterior count.
    
| exterior masks | full \(Z,N(b\prec a)\) | fixed exterior \(N,\sum\mathcal R\) |
| --- | ---: | ---: |
| \((13,269,35)\) | \(21840,6720\) | \(5580,11004\) |
| \((13,269,51)\) | \(14784,4704\) | \(2532,4782\) |
| \((13,269,19)\) | \(22512,7392\) | \(6072,11682\) |
| \((13,269,23)\) | \(21264,6672\) | \(4824,8646\) |

The genuine c-late \(d=2,1,0\) subgroups \(J=35,39,47\) of the first model have \((N,\sum\mathcal R)=(336,816),(360,270),(1080,2160)\). In the last model, the genuine \(s,t\)-both-late \(r\)-early and \(r\)-late bands have \((1032,1632),(1632,2508)\), respectively. Their four literal inverse counts are \((420,468,0,1032)\) and \((600,0,780,1632)\). These are checks of nonempty structural cases, not premises for any sign.


## Original reference bridge, disjoint gates, and acceptance boundary

The result is attached to phase 0 / mode 0, physical W5 cid67/r2, one-based ord236 (zero-based \(\texttt{records[66].rows[1]}\)), literal reference \(01237456\). The raw marked masks are \((0,0,1,1,2,3,13,13)\); the colex slots \(3,9,12,14\) are respectively the original directions \((3,2),(5,4),(6,5),(4,7)\), all with multiplicity 1. No second reference or revised score is substituted. The normalized record is
\[
\texttt{["two\_chain",[0,[0,1,2,3,5],[0,0,1,1,13,2,3,13],0]]}.
\]
The original group and tag hashes are recorded above. The [public finite-source receipt](https://github.com/YinzhuCheng/one-third-two-thirds/blob/a0bc733b5e8396702f0f876fd851ffedac199962/research/d9/D9_TWO_CHAIN_ARCHIVE_STRUCTURED_GRADE_RECONCILIATION.md#L9-L18) is V315 Q8 new binding 22, held mask 255, with the 40/20/20 flags at minimal support representatives 13/19/35. The old flag minima are not used.

The original private-chain entrance includes \(P\setminus\uparrow a=\{b,c\}\), where \(\uparrow a\) includes \(a\). This is a native premise, not a consequence of the eight raw masks. The marked prefix in \(K_c=P\setminus U(c)\) is the lexicographically least **full** predecessor-mask word restricted to its indicated head, with the literal normalization above. Fix any nonempty complete genuine exterior \(E\). Its actual first label \(F\) has \(D(F)\subseteq Q\); hence \(a\in D(F)\). Use the following **disjoint** cases, interpreted by actual containment:

1. If \(r\in D(F)\), use the first-\(r\) lemma (minimum supported mask 35).
2. Otherwise, if \(c\in D(F)\), then also \(b\in D(F)\). Use the first-\(a,b,c\) lemma (minimum supported mask 19).
3. Otherwise \(F\in K_c\). If \(F\) did not wait for both \(u,v\), it could not wait for \(s,t\) either. Its entire support in \(Q\) would be contained in \(\{a,b,u,v\}\) and omit \(u\) or \(v\), hence have mask at most 11. With the existing early marked labels fixed, \(F\) is then already available in \(K_c\) at the first raw 13 slot. Taking this actual label there and extending to an entire \(K_c\) word gives a lexicographically smaller full mask word, contradicting the native canonical choice. Thus \(u,v\in D(F)\), and the uniform lemma applies (minimum supported mask 13).

These minimal representatives are **not** an exhaustive list of literal support masks. Later true supports are unrestricted subject to the original D9 relations and are read through the real cutoffs; no exterior is averaged with an equally weighted synthetic exterior. If an empty exterior is allowed in a convention for the source, append one universally comparable maximum after all the old labels. It has a unique position, preserves D9 and the original score exactly, and lies in the first gate. Therefore the argument gives the same positivity for that empty case. The isolated raw core itself has width four.

The three mathematical gates prove strict positivity for every fixed exterior on this exact stated native domain, and hence strict positivity after summing all genuine extensions. All three gates were mathematically independently signed: the first-\(r\) review included the \(d=0,1,2\) completions and both 35/51 calibration models; the first-\(a,b,c\) review included the late \(s,t\) band and both 19/23 calibration models; the first-\(u,v\) review signed the stronger \(C_s\)-only cutoff statement and the correction \((33-6d)_+\). The literal raw-score and exhaustive first-support bridge have been reconstructed independently of the old sign calculation. **Formal live source acceptance and any directory-grade change are separate; this manuscript does not make or count either.**

The numerical restrictions have not all been removed outside D9. The uniform first-\(u,v\) lemma uses \(C_s\le6\) but not \(C_c\le4\). The first-\(r\) lemma needs the stated bound on the number of exterior labels before the first \(c\)-successor in its \(c\)-late analysis. The first-\(a,b,c\) lemma uses the original \(r,s,t\) miss budgets (the \(8\)- and \(6\)-hole bounds). No general unrestricted-degree analogue, different native reference, or other source-level case is asserted.
