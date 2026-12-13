# Three fixed comparisons when the first exterior follows c or r

**Theorem.** Let \(P\) be a finite poset and let \(a,b,u,v,c,r,H\) be a true order ideal. In the indicated six-point core the complete strict predecessor sets are
\[
D(a)=D(b)=\varnothing,\quad D(u)=D(v)=\{a\},\quad
D(c)=\{b\},\quad D(r)=\{a,u\}.
\]
Every label of \(H\) is above \(r\) and none is above \(c\); the actual relations between those labels are otherwise arbitrary. Every minimal element of the complement is above \(c\) or \(r\), and the actual incomparability degree of \(r\) is at most nine. Assume the first exterior exists; if it does not, the same bound follows by allowing the terminal slot and treating all labels as initial. In the original uniform extension law,
\[
\Pr(v\prec u)+\Pr(c\prec v)+\Pr(r\prec c)>1 .
\]
This excludes any proposed strict majority order that fixes \(u\prec v\prec c\prec r\). No ambient width assumption, common later cutoff, or fixed dependence of \(H\) on \(v\) is needed.

## Proof

Fix a true exterior word. Call labels before its first letter **initial**. The score \(S=[v<u]+[c<v]+[r<c]-1\) is nonnegative unless all three events fail, in which case the named order is \(u\prec v\prec c\prec r\). In such a word, whenever \(r\) is initial, all four labels \(u,v,c,r\) are initial. Exchange the original positions of \(u,v\), and simultaneously those of \(c,r\), to obtain \(v\prec u\prec r\prec c\), of score \(+1\). This is a legal, invertible transfer. The common predecessor \(a\) is earlier than both \(u,v\), \(b\) precedes the old \(c\), and the new \(r\) is still after the new \(u\). Every member of \(H\) follows the old \(r\); moving \(u\) at most to the old \(v\) and \(r\) earlier cannot harm those successors. The label \(c\) has no successors in \(H\). All moved positions precede the entire fixed exterior word.

Use that transfer for all-fail words in exterior fibers whose first letter truly follows \(r\). In a remaining fiber the first letter truly follows \(c\). Use the same transfer on all-fail words with at least one initial member of \(H\): their \(r\) is initial and membership of this region does not change because the positions of \(H\) have not moved. The two regions and their images do not intersect the following count.

Any remaining all-fail word has the five labels \(Q_0=\{a,b,u,v,c\}\) initial and all labels of \(H\) noninitial. Hold the entire genuine interleaving of the exterior and \(H\), with its actual internal order even when labels use the same gap. Restore \(Q_0\) initially and restore \(r\) in all of its permitted positions on this same retained word. If \(r\) is initial, the order on \((a,u,v,r)\) has exactly the three possibilities \(auvr,aurv,avur\); the independent chain \(b<c\) shuffles with these four labels. Thus there are \(3\binom62=45\) true words. The three event counts are \(15,19,19\): a specified \(j\)-th label in a four-letter word is after \(c\) in \(\binom{j+1}2\) insertions of \(b<c\), and the actual \(v\)-ranks are \(3,4,2\), while the \(r\)-ranks are \(4,3,4\). The centered sum from this initial part is \(8\).

For each permitted positive \(r\) gap the five initial labels have \(2\binom52=20\) orders. The event counts are \(10,9,0\) by the corresponding three-letter shuffle, giving centered sum \(-1\). There are at most six such positive positions. In fact \(r\) already has three named incomparable elements \(b,v,c\), so at most six exterior letters can precede its first true exterior successor with no comparability to \(r\). If \(r\) shares the gap of the first \(H\)-label, it must go before that label and every other that occupies the same gap; the possible placement remains unique. If an \(H\)-label is earlier than a gap, \(r\) cannot use it. No extra positive position is introduced by holding several genuine \(H\)-labels in one gap. The whole fixed book therefore has centered sum at least \(8-6=2\).

All remaining words already have nonnegative sign. The transfers and books described are disjoint. For strictness, put the six labels first in the legal order \(a,b,u,r,c,v\), with \([c<v]=[r<c]=1\) but \([v<u]=0\). It is never a transfer image since every such image has \(v<u\). All these six labels can be placed initially before the held \(H\) and exterior, as their predecessor ideal is genuine. If the resulting extra positive word lies in the disjoint book region, its book is already strictly positive. This proves the strict inequality in each exterior fiber, and summing gives the result.

## Original first-cutoff instances

For the original six mode-0 structures the raw core is \((0,0,1,1,2,5,L,R)\), with \((L,R)\) equal to \((45,45),(45,47),(45,109),(45,111),(47,47),(47,111)\). Both later marks genuinely follow \(r\) and lack \(c\) as a predecessor. The full canonical first-exterior source relation puts it above either \(c\) (minimum support 19) or \(r\) (minimum support 45); these masks refer to complete predecessors, not the marked successor cutoffs of one sampled word. The original fixed score is \([3<2]+[4<3]+[5<4]\). The nine exact original literal ordinals are `431,432,436,437,441,443,445,446,450`; all other uses of the abstract theorem require an independent original-source implication and alias join.
