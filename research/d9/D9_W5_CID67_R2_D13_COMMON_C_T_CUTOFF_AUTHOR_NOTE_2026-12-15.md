# W5 ord236: the genuine common c,t cutoff within the first-u,v branch

**Independently reviewed subtheorem.** One complete original exterior word at a time. The first exterior label actually waits for both \(u,v\), and \(c,t\) have the same actual first exterior successor \(G\). The part of the first-\(u,v\) branch with different \(c,t\) cutoffs and the other first-support branches remain open in this note. No native grade is changed.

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
