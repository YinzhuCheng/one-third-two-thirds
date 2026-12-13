# Three terminal chains of followers without a shared finite sign check

## Exact original scope

The original zero-based records and one-based references in the pinned two-chain catalog are #336/r2, #362/r3, #475/r1. Their raw predecessor masks are respectively
\[
(0,0,1,1,2,7,13,39,239),\quad
(0,0,1,1,2,7,15,39,239),\quad
(0,0,1,1,2,7,15,47,239,495).
\]
The literal references are \(012345678,012345678,0123456789\), in true mode 1. Keep \(s=[3\prec2]+[4\prec3]+[5\prec4]-1\), the original normalized-by-three per-extension score. These are exact original true-terminal bounds, not an assertion about an unexhausted parent ideal. No hypothesis that the ambient width equals four or five enters.

Fix an original exterior word and the true gap caps for the displayed points. The original entrance gives \(h_0=0\), the true terminal test gives \(h_4=0\), and \(1<_P4\) gives \(h_1=0\). If 3 is positive then \(4\prec3\) holds, and if 3 is zero and 2 is positive then \(3\prec2\) holds. These groups are pointwise nonnegative. Work on the rest, where both heads are in gap zero. The true D9 caps for labels from 5 onwards are respectively \((6,5,6,8),(6,6,6,8),(6,6,7,8,8)\). Actual caps along the follower chain \(7<8\) or \(7<8<9\) are nondecreasing. In all three cases \(5<7\), \(6<8\) and 5 is incomparable with 6. We never use an available position past its own true cutoff.

## The shared count in gap zero

After fixing all positive positions and the actual zero occupants, delete \(1,4\). In any fixed resulting zero-gap word let \(D\) be its length plus one, and \(k\) the rank of the first retained true successor of 1, or \(D\) in its absence. The [ordered-pair count](D9_CHAIN_INSERTION_DETERMINANT.md) gives
\[
 W(r)=\sum_{i=1}^{\min(k,r)}(r+1-i),\qquad N=W(D).
\]
For a zero label of rank \(r\), this is the number with \(4\) before it. Write \(U=[3\prec2]\), determined by the retained zero word. If 5 remains zero the score is \(UN+W(r_3)-W(r_5)\); if 5 is positive it is \((U-1)N+W(r_3)\).

First keep \(6=0\) and \(5=0\), with all followers positive. The five possible zero words are \(02356,02365,02536,03256,03265\). The displayed formula gives respectively \((-4,-9,3,11,8)\) for the first mask of 6, and \((-4,-8,3,11,7)\) for the second; in either case the sum is 9. If 7 is positive and 5 is positive, the two zero words \(0236,0326\) give \(-6\) or \(-5\) in total per real 5 slot. To verify this, \(W(r_3)\) is 6 in the first word and 3 in the second; the \(-N\) term in the first is \(-15\) or \(-14\), since 6 is a true successor of 1 only in the second mask. Thus, if the first follower is at any positive gap \(t\), the actual zero-6 subtotal is bounded below by
\[
 \phi(t)=9-d\min(t,6),\qquad d=6\text{ or }5.
\]
This charges every possible 5 slot before or at \(t\) and counts its true order before 7 only once.

For the two-follower cases, bringing 7 into zero inserts it after 5 but not necessarily after 3 or 6. In the five words above, the totals after all its legitimate positions are \((-8,-9,12,30,13)\) for the first mask, \((-8,-8,12,30,11)\) for the second. Specifically \(02356\) has two positions after 5; \(02365\) has one; \(02536\) has three of which the one before 3 adds \(k=3\) to \(W(r_3)\); \(03256\) and \(03265\) have two and one positions, each contributing \(kU\) to the base score. This gives 38 or 37. If 8 is also zero it must follow 5,6,7 and append after the whole word. In precisely the U-hit words with 7 already present it adds \(kU\) with total \(2\cdot4+5=13\) or \(2\cdot4+4=12\); the complete zero stock is 51 or 49.

In the three-follower case, 7 is genuinely after both 3 and 5. Its number of allowed insertions into each base zero word is \(g=1+[5\prec6]\). The base score sum is 9, the sum of \(kU\) is 8; restricted to the base orders \(5\prec6\) these sums are 10 and 4. The zero-prefix with one follower therefore has \(9+10+8+4=31\). Every further zero follower must append after the entire zero word, and increases this fixed sum by \(8+4=12\). With two or three zero followers the stocks are 43 and 55. These are fixed central-word formulas, not checks over exterior cutoff tuples.

Now let 6 be positive. If the first follower 7 is zero then 5 is zero and the later followers cannot be zero because they require 6. In the two-follower case the words \(03257,02357,02537,02573\) give \(11,-4,3,6\), sum 16, by the same \(W\) formula. The three-follower case excludes the last word (since 7 requires 3); it yields 10. If all followers are positive, for any fixed actual position of 6 and actual follower slots and orders, a zero 5 gives stock 6, and each legal positive slot of 5 gives \(-1\). Before first follower gap \(t\) there are at most \(\min(h_5,t)\) such slots, with at most **one** added position if true 6 is before that follower and splits a slot. True tied follower/6 orders are distinct and only the 6-before-follower order can introduce that addition. Hence this part can owe only if \(h_5=6,\ t\ge6\), and then at most one per fixed suffix/6 placement.

## Two followers: one elementary cap argument instead of the old mean

With zero 6, let \(A=h_7\le6\) and \(B=h_8\le8\), with the true \(A\le B\). Both original cases are bounded together, using \(d\le6\), by
\[
 49+37B+\sum_{t=1}^{A}(B-t+1)(9-6t).
\]
For a fixed \(B\) the \(t=1\) term is positive and all later terms are negative. Thus the worst prefix is either empty or the full prefix through \(A_*=\min(B,6)\). For \(B\le6\) the full value is
\[
 49+37B+\tfrac{B(B+1)}{2}(5-2B)\ \ge 49+37B-\tfrac72 B(B+1)>0.
\]
For \(B\ge6\) the full value is affine decreasing in \(B\); at \(B=8\) it is 54. In particular, when there can be a positive-6 debt, \(A=B\) need not be assumed: the real \(A\ge6\) and \(B\ge A\) yield the bound 54 anyway. The only potentially owing follower schedules have the first at 6 and the second at 6,7,8 (one true chain order when tied). Each has at most \(h_6\le6\) positive 6 slots, hence at most 18 in all. The original word's true zero-6 stock pays these once.

## Three followers: sum first over the earliest real follower slot

With zero 6 and fixed positive terminal follower gap \(k=g_9\), either 7 and 8 are both zero, giving 43, or \(j=g_8\ge1\), where \(j\le\min(k,h_8)\). For each such actual \(j\), there is a real alternative \(7\) zero (stock 31), plus the first-follower choices \(t=1,\ldots,\min(j,h_7)\) with lower bounds \(9-5\min(t,6)\). These are mutually disjoint actual orders. The first term at \(t=1\) is positive, the others negative, so the lower sum for this fixed \(j\), including its zero option, is at least the smaller of 31 and the sum through \(\min(j,7)\) including 31. As a function of \(j=1,\ldots,8\) this lower sequence is
\[
31,\ 31,\ 28,\ 17,\ 1,\ -20,\ -41,\ -41.
\]
This is one explicit cumulative formula, not a scan of the three true cap choices. Its total is 6, and every prefix is nonnegative since its negative terms occur only after the nonnegative ones. So for each positive \(k\) the exact original total of the zero-6 states is at least 43. For \(k=0\) the three followers are all zero, giving 55.

If positive-6 debts occur, the first follower is at 6 or 7, so \(h_9\ge6\) and the zero-6 stock is at least \(55+6\cdot43\). For \(t=6\) there are at most six ordered weak pairs of remaining follower gaps in 6 through 8, and for \(t=7\) at most three in 7 through 8. There is one actual order for each tied chain. Multiplying by the at most six positions of positive 6 gives debt at most 54, paid once by that same original exterior word.

Thus every fixed true exterior has strictly positive total of the original score in all three cases. The finite list of five actual central words is explicitly summed with the same ordered-pair rank formula; there is no finite sign verification covering the possible exterior profiles. The proof keeps the true \(h_4=0\) mode and does not sign any other literal original reference.


# Two genuinely possible follower orders: #340 and #365

## 入口、固定分数及规则

只做原真的 mode1 引用，原固定字面 \(012345678\)。两种完整前驱掩码
\[
(0,0,1,1,2,7,p_6,47,111),\qquad p_6=13\text{ 或 }15.
\]
分别对应 #340r4、#365r5。真实核心是原 \(P\) 的下理想；固定全部原外点的一条真实保留词。各核心实名可回插在初次真实外后继前的完整隙前缀，末真实隙作哨兵。保留实际条件
\[
h_4=0,\quad h_5\le6,\quad h_6\le6,\quad h_7\le6,\quad h_8\le7,\quad
h_5\le h_7,h_8.
\]
原 #340 的 \(h_6\le5\) 可保留但不必另用。每个实际完整回插保持单位原质量，不视不同截帽下的概率为同一个分布。证明原三逆的等权净额
\[
T=[3\prec2]+[4\prec3]+[5\prec4]-1
\]
在每个真实保留词上严格正。原分数为 \(3T\)。独立来源核验见本文末尾；不外推别的终端。

由 \(1<4\) 有 \(g_1=g_4=0\)。若 \(g_3>0\)，则 \(4\prec3\) 付掉常数；若 \(g_3=0<g_2\)，则 \(3\prec2\) 付掉常数。这两类原词逐词非负，只需合掉 \(g_2=g_3=0\) 的其余真实部分，此时 \(g_0=0\)。注意 \(5<7,8\)，\(6<8\) 而 \(6\parallel7\)，\(7\parallel8\)；\(5\parallel6\) 且 \(1<5\)，而 \(1<6\) 当且仅当 \(p_6=15\)。

## 1. 同一零隙的两标签秩公式

固定删去 \(1,4\) 后其余零隙标签的真实内序，长度 \(D-1\)。令 \(k\) 为该内序首个真正的 \(1\)-后继之秩，无则 \(k=D\)。真 \(1\) 的合法插槽编号为 \(i=1,\ldots,k\)，真 \(4\) 在槽 \(j\ge i\)，同隙只有 \(1\prec4\)。到秩 \(s\) 前的计数是
\[
W(s)=\sum_{j=1}^s\min(k,j)
=\min(k,s)(2s+1-\min(k,s))/2,
\quad N=W(D).
\]
若 5 中央，\(T\) 的真实合额为
\[
[3\prec2]N+W(\operatorname{rk}3)-W(\operatorname{rk}5).
\]
若 5 晚，\(5\prec4\) 不可能，故合额为 \(([3\prec2]-1)N+W(\operatorname{rk}3)\)。

## 2. \(6\) 在零隙：固定中央骨与两真外尾序

若 5 中央，在不计任何中央7/8前，实际骨序恰是
\(02356,02365,02536,03256,03265\)。上式直接得到基础合额
\[
C=(-4,-9,3,11,8)\quad\text{或}\quad(-4,-8,3,11,7)
\]
以及 \(k[3\prec2]\) 向量 \((0,0,0,4,5)\) 或 \((0,0,0,4,4)\)。这是五条固定中央内序的秩计算，不依赖任何外截帽。令 \(J=[5\prec6]\) 在该骨序内取值。对两种掩码都有 \(\sum C=9,\ \sum JC=10,\ \sum Jk[3\prec2]=4\)，而 \(\sum k[3\prec2]=9\) 或 8。

真实 7、8 都在 3、5 后，也在第一真 \(1\)-后继后；添入 \(s\) 个这类中央名，两个比较秩和 \(k\) 都不变，唯一变化是 \(N\) 增 \(sk\)，所以每个真内序的净额增 \(sk[3\prec2]\)。其中 8 需要 6，必须在基骨之后；7 不需 6，有 \(g=1+J\) 个真槽。在二者都中央时，若 7 在基骨末隙，就是两个真同隙次序；若 7 在更早唯一槽，则只有真 \(7\prec8\)，所以有 \(g+1\) 个真实次序。故：
\[
\begin{aligned}
K_7&=\sum g(C+k[3\prec2])=32\text{ 或 }31,\\
K_8&=\sum (C+k[3\prec2])=18\text{ 或 }17,\\
C_0&=\sum (g+1)(C+2k[3\prec2])=72\text{ 或 }68.
\end{aligned}
\]
\(K_i\) 是只有该 \(i\) 中央的储备；\(C_0\) 是二者都中央的整库存。若 5 晚，两个 follower 也晚；零骨只是 \(0236,0326\)，秩式分别给 \(-9,3\) 或 \(-8,3\)。故每个真实正隙的 5 回插总贡献为 \(-d\)，其中 \(d=6\) 或 5；而 5 中央且两 follower 晚给前面的 \(\sum C=9\)。

设 \(m=\min(h_7,h_8)\)。两 follower 占据任意固定有序隙 \(1\le t\le u\le m\) 且指定一个真实先后时，5 的选择给 \(9-d\min(h_5,t)\ge9-6t\)。同隙时两个真实 follower 次序分别计入，贡献等价不意味着重数可删。两 follower 的两个真实排序合并，在共享帽内，有 \(C_0\) 个净正单位来自二者皆中央，有尺寸 \(m\) 的一中央条带，其单位净额 \(K_7+K_8\ge48\)，以及两套真 \(t,u\) 三角。共同整库存至少
\[
S(m)=68+48m+2\sum_{t=1}^m(m-t+1)(9-6t)
=68+53m+3m^2-2m^3.
\tag{*}
\]
这只是合计同一原帽下实际共有的完整 true schedules，无任何均值单调假设。

共享帽以外，只有帽较大的 follower 能充当后来一名。固定其一枚真实超额后隙，首 follower 为零给真储备 \(K\)，首 follower 占正隙 \(1,\ldots,m\) 给上式，因此每个这类后隙净额至少
\[
K+9m-3m(m+1)\ge17+6m-3m^2.
\tag{**}
\]
两类尾位彼此不交。若 \(0\le m\le3\)，( ** ) 至少 8（下凹二次在区间两端均至少 8），而 \(S(m)\ge68\)。若 \(4\le m\le5\)，( ** ) 至少 \(-28\)，超额后隙最多 \(7-m\le3\)，而
\[
S(m)\ge68+18m\ge140
\]
因为 \(53+3m-2m^2\ge18\) 对 \(0\le m\le5\)。于是前者总余至少68，后者至少56。若 \(m=6\)，共享库存 \(S(6)=62\)；非空超额条带只能是 7 先、8 在其真第七隙，首零储备因而 \(K_7\ge31\)。这一条带至多欠 \(126-54-31=41\)，净余额至少21。

## 3. \(6\) 真在正隙：只有一个可能欠债入口

固定真 follower 7、8 的隙及两者在真同隙的一个实际次序。若某个 follower 中央，它只能是 7（因为 \(6<8\)），且 5 也中央。三条基础骨 \(0235,0253,0325\) 给 \(-4,3,7\)，和为6；添 7 中央且真在 3、5 后，唯一末槽再增 \(k[3\prec2]\) 共4，净额10。固定的正隙 6、8 不改变这一分数。

若两 follower 都晚，5 中央仍给储备6；5 晚的每一个真实插位，在零骨 \(023,032\) 中给 \(-4,3\)，合为 \(-1\)。固定 6 的正隙和它相对于 follower 的真实局部次序后，5 的正隙插法，除一次可能与 6 同隙的第二合法实名顺序外，就是先于第一 follower 的每个真隙各至多一笔，共至多 \(\min(h_5,t)+1\)，其中 \(t=\min(g_7,g_8)\)。若额外第二顺序可用，则 6 必须真的先于第一 follower：5 若同隙却遇到该 follower 在 6 前，则 \(5<7,8\) 固定 5 在它们前，不可能借该第二顺序。这是每一个固定尾序内的计数，不跨真实同隙顺序重复支取。

因此任何负额最多 1，且必须 \(h_5=6,\ t\ge6\)，从而 \(m=6\)。这时 \(g_7=6\)，8 隙只能 6 或 7；真实分开的尾后缀只有 \((6,6)\) 的两序与 \((6,7)\) 的一序。每个尾后缀中，6 在第一 follower 之前有至多 \(h_6\le6\) 个真实选择，即使碰到同隙也只有一个合资格的 6 顺序。故 6 正隙的全部净亏至多18。

这正由同一真实保留词第2节的 \(m=6\) 净库存21 支付，净余额至少3。两档 \(m\le5\) 根本无此债务。两个骨型遂都严格过线。全证仅用真实固定内序的短秩式、一个共有三角求和及真实单条带；不枚举完整截口、原参考或真模型，不依赖热浴、跨帽平均或旧验号。

## Entire original terminal set, after the source join

The two manuscripts' original comparisons, real terminal guards, central rank sums, positive-gap shuffles, and independent debt payments were separately checked. The exact sources are phase 0, true mode 1, with one literal alias each: #336/r2, #340/r4, #362/r3, #365/r5, #475/r1 (zero-based record and one-based reference). Their net normalized key digest is 755bfce4f06e07cbe89736682294d48c03aeff773873faaefaf4340aa9d0fefb and their full original-alias digest is 9989bf58db6728a561dbd18f305675a2415780d77e55df85df6593220fcc4769. These keys are identical in the frozen width-four and width-five catalogs and do not intersect the paper union already counted in either.

These are the last five accepted paper replacements for the original terminal two-chain subcatalog. It contains **145 normalized keys from 160 literal occurrences**, and all 145 now have independently verified complete paper proofs in the two ledgers. This is the subcatalog with the **actual terminal mode and cutoff**, not the two-chain nonterminal continuation tree or an ambient-width theorem. The common calculation is the same ordered-pair return count with true labelled follower gaps; no new independent small sign table is required.
