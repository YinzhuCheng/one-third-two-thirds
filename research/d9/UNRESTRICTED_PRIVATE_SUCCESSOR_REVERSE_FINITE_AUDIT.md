# One private successor: reverse-majority audit (2026-12-15)

**Current status:** independently checked paper-only closure for the specified unrestricted reverse double-blocker geometry with one private successor; not a D9 source-grade upgrade. The earlier computer-assisted proof remains a historical reference. Source of the reverse argument: the contributed manuscript *private-successor-reverse.pdf* and its companion integer checker. This note records the independent audit and the proof dependency; it does not redistribute those attachments. The [forward-majority proof](UNRESTRICTED_DOUBLE_BLOCKER_ONE_PRIVATE_SUCCESSOR_FIXED_DIRECTION.md) remains a separate paper result.

## Original scope and falsified route

Use the same marked labels and full predecessor/successor equalities as in the linked forward theorem. **Notation change:** this reverse note writes \(A\) for the forward theorem's \(A'\), i.e. \(A=(D(x)\cap D(z))\setminus\{r\}=S\setminus\{i,j\}\); its cut never includes \(r\) merely because \(r\in D(x)\cap D(z)\). The reverse branch assumes \(p=\Pr(x\prec z)>2/3\) and \(M=\Pr(a\prec b)<1/3\). The one-sided inclusion estimate gives \(R_a=\Pr(a\prec\max S)\le M^2\). The rotation splitting at \(i\prec x\) or \(x\prec i\prec a\) puts every \(x\prec a\) word into \(a\prec x\) with multiplicity at most two, hence \(X=\Pr(x\prec a)\le2/3\). There is no general reverse \(8p\) bound even with additive slack \(1/9\).

A completely specified control: take a chain \(t_1<\cdots<t_{100}\), a singleton \(v\), and the nine marked labels. Add
\[
t_{99}<i,\quad t_{100}<r,\quad t_{100},i<a,\quad j<b,\quad a<g,\quad
r,v<x,\quad r,i,j<z,\quad x,a,b<h
\]
and take transitive closure only. \(A\) is the long chain, \(V=\{v\}\), \(B=\varnothing\). Direct order-ideal DP gives \(Z=68407728\); counts for \(xz,ab,xa,xb,aj,bg,gh\) are respectively
\[
45635625,\ 3815838,\ 22671669,\ 2662034,\ 59817,\ 66970876,\ 43445546 .
\]
Here an event \(uv\) means \(u\prec v\), and \(R_a=\Pr(a\prec j)\). The proposed reverse score totals \(-23319447\); its amended numerator after multiplication by nine is \(-141467295\). All three old candidates \((a,b),(x,a),(x,b)\) fail, as does \((b,g)\); \((g,h)\) is balanced. This is a counterexample to the proposed route, not to the conjecture.

## Verified replacement and its bearing finite step

Cut after the last actual \(A\)-label (before the word if \(A=\varnothing\)). Write \(U_0=\Pr(r^-,b^+),V_0=\Pr(r^+,b^-),K=\Pr(r^+,b^+)\), \(W=\Pr(g\prec x\ \mathrm{or}\ g\prec b)\), \(F=16U_0+12K-4W-5\), \(J=80V_0+10K-60W-13\). If \(X\ge1/3\), select \((x,a)\). Otherwise select \((g,z)\) for \(W\ge1/3\); \((r,b)\) for \(W<1/3\) with \(F,J\ge0\); and \((g,h)\) for \(W<1/3\) with \(\min(F,J)<0\). These are global original-law counts, not a choice made per word.

The original-law reduction fixes the left word, exterior labels and the union of the remaining active slots. Right-side \(i,a\) have possibilities empty, \(a\), or \(i,a\); similarly \(j,b\), and both pairs cannot be empty because their predecessor union covers \(A\). Right-side \(r\) is optional, and \(x,z,h\) are always present. An early \(g\) is represented by a first-position marker; a \(g\) after some \(B\)-point comes after all active labels. Otherwise keep it active. The residual true restrictions are upper ranks for \(i,j\) and lower ranks for \(x,g\), plus the internal arcs and optional \(j<g\). This treatment retains the complete cutoff from any external \(g\) predecessor and the actual positions of every exterior successor. Each actual word has exactly one physical group.

An independent direct enumeration of each threshold group (filtering explicit legal permutations, not using the supplied four-dimensional prefix sums) reproduced **21,714** nonempty parameter groups, **8,534,892** counted parameter/permutation incidences, and the six signed minima **0, 6, 5, 1, 0, 0**. These are certificate groups, not distinct original posets. The six inequalities average with genuine original multiplicities. The inequalities for the first branch give \(1/3<\Pr(g\prec z)<2/3\); those for the second bound both directions of \((r,b)\) above \(1/3\). For the third, put \(G=\Pr(g\prec h)\). Swapping \(g,h\) when \(g\prec h\) and both \(x,b\) are before \(g\) proves \(G-W\le1-G\); the certificate supplies the lower bound. Thus the reverse case has a fixed balanced pair in the exact scope.

## Historical proof task, superseded

The original replacement target was to remove the six finite inequalities. The sections below now supply every required paper bound, sometimes with a stronger simpler bound than the original row. The genuine reverse-score countercontrol remains relevant to scope; no D9 grade follows.

## Paper-only improvement: the upper endpoint of the \((g,z)\) branch

The finite certificate remains sufficient, but its upper endpoint for \((g,z)\) is no longer necessary. On original words with all of \(S\) before \(a\), inject \(g\prec z\) into \(z\prec g\) **in that same set of words**.

- If \(r\prec g\), swap the positions of \(g,z\). The moved \(z\) has all of \(S\) and \(r\) by the old \(g\) position, and \(g\) moves later without crossing a successor because \(U(g)\subseteq B\), all after \(z\).
- If \(g\prec r\), the four actual slots \(a,g,r,z\) are in that order. Refill them by \(r,z,a,g\). \(D(r)\subseteq A\subseteq S\), so \(r\) is eligible at the old \(a\) position. The moved \(z\) has \(S\) and \(r\). The moved \(a\) stays before \(h\) (which was after the old \(r\)) and before \(g\), hence before all its successors. \(g\) moves later, preserving even arbitrary extra predecessors, and still precedes all of \(B\). No other slots move in either mapping.

Both maps have unique inverses, and the images are disjoint by the order of \(a,z\): the swap image has \(a\prec z\), while the four-slot image has \(z\prec a\). If \(R_a\) is the original mass where not all of \(S\) is before \(a\), it follows that
\[
\Pr(g\prec z)\le \frac{1+R_a}{2}\le \frac{1+M^2}{2}<\frac59 .
\]
This independently checked injection covers arbitrary permitted extra predecessors of \(g\). It does not prove \(W\ge1/3\Rightarrow\Pr(g\prec z)\ge1/3\); the lower endpoint is still the bearing analytic obligation in this branch.

## Paper-only lower endpoint: the full \(W\ge1/3\) exit is now analytic

**Independently audited.** The contributed *gz-analytic.pdf* proves the former finite lower row without a sign scan of rank parameters. Under the same unrestricted original hypotheses,
\[
2(3Z-1)\ \ge\ 3(3W-1)+5(3p-2)+(1-3X)+(1-3M)+(M-3R_a),\quad Z=\Pr(g\prec z).
\]
Together with \(R_a\le M^2\) and the separate upper injection above, this proves \(1/3<Z<5/9\) when \(W\ge1/3,\ p>2/3,\ M,X<1/3\). The contributing manuscript also has a valid but numerically weaker upper bound. This upgrade applies only to the direct \((g,z)\) exit; the \((r,b)\) and \((g,h)\) exits are still backed by the preceding finite certificate, not this argument.

The fixed score is \(9+6[g\prec z]-9[g\prec x\text{ or }g\prec b]-15[x\prec z]+3[x\prec a]+2[a\prec b]+3[a\prec\max S]\). Its union event is preserved, not replaced by a sum of two comparisons. Cut at the last \(S\) label when \(S\) is complete before \(r\), or at the last member of \(A\cup\{r\}\) otherwise. With active slots fixed, the actual last extra predecessor of \(g\) gives a suffix of admissible slots, and the optional relation \(j<g\) is tracked separately. A fixed \(g\) behind a real \(B\) point is a last-slot marker. The lower limit for \(x\) comes from the last \(V\) point; the upper limits for the remaining forks come from their actual external successors.

Review of the bearing compensation: in the case with \(r\) preceding the last \(S\) point, the two fork orders are kept distinct. The first uses at most 27 from a disjoint 35-point both-late block. In the other fork order, the only dangerous extra words have \(g\prec j\) and \(x\) early. Move **both** \(g,x\) to after \(j\), keeping the active slots and exterior positions. The first new tail slot is the former \(j\) slot, after both old release positions, so all extra \(g\)-predecessors are safe. All donor words counted for the resulting \(j\prec g\) block permit the required limits. That block has signed score at least 89 and is charged once, against a total deficit at most \(4\cdot3\cdot4=48\), not once for each negative word. When \(S\) is complete before \(r\), the separate \(r\)-first block contributes at least 36 against the at-most-23 loss of the remaining disjoint three word types; the \(b\)-first group is not charged again. The short-tail sums are fixed named-word identities in three to six slots, not checks over the attainable true exterior cutoffs. Thus these are paper replacements of both bearing finite rows for the \((g,z)\) exit. No D9 source grade is changed.

## Paper-only first \((g,h)\) lower endpoint: the \(F<0\) exit

**Independently verified** contributed manuscript *反向比较gh的第一条下端.pdf*. In the same unrestricted geometry, the exact old \(F\)-row has a paper proof:
\[
46(3G-1)+4F+542(2-3p)+184(3X-1)+143(3R_a-M)\ge0,\quad G=\Pr(g\prec h).
\]
For \(p>2/3,\ X,M<1/3,\ R_a\le M^2,\ F<0\) this gives \(G>1/3\). The valid separate swap when both \(x,b\) precede \(g\) gives \(2G\le1+W\); \(W<1/3\) makes the upper endpoint strict. This does not cover the other \((g,h)\) exit with \(J<0\) or the two \((r,b)\) inequalities.

**Original groups and the disjoint payments.** The cut is after the last \(A\)-label. Preserve the named prefix, actual exterior and active slots. The short-tail identities sum the actual suffix length available to \(g\), preserving the latest of its possibly arbitrary external predecessors and the separate constraint \(j<g\); when it is known after \(B\), its dummy last slot makes both comparison indicators zero, and when it is early, using that dummy underestimates each word. The early restrictions for \(x\) are handled by actual last-three-slot completions or by discarding the first one or two negative layers. Checking these short-tail identities is fixed marked arithmetic, not a scan of four real exterior rank parameters.

If \(g\) has only its final slot and \(r\) is already on the left, the bad \(ji\) block can lose 475. Its two genuine early-\(x\) orders certify the release of the inverse \(ij\) block: when \(j\) can reach its third slot, the \(iaj\) group in particular is available and the inverse block supplies at least 523; with an earlier \(j\) ceiling the baseline is larger. Use that entire inverse block once, never per negative word. If \(r\) is on the right, a naive group with \(r\) first changes the total by \(-16\) for each of 126 words and is genuinely negative. Instead hold the two-fork order and let \(r\) occupy the other legal slots. For \(y=i\), the \(jbri\) prefix has genuine \(x\) release and pays 558 once against the two early debts. For \(y=j\) the lower bound of 330 can be insufficient only when the three early \(x\) placements all occur. In that case, a further putative negative block guarantees the later real \(j\) slot, so the \(rxiaj\) positive family supplies 282 once. It is not among the negative families, all of which require \(a\prec x\). The cases \(r\) still after the last fork and \(r\) already before it, both actual fork orders, and each fixed original prefix are disjoint.

**Independent checks.** The fixed signed short-tail coefficients reproduce by literal permutation counting. Separately, an independent order-ideal DP reproduced all original counts of the 110-point calibration and the 113-point augmentation (base extension counts 68407728 and 46879163753076). Their total signed scores under this row are respectively 897651029 and 642399411551460. These examples check the scope and genuine negative subgroups; they do not supply the sign of the theorem. No D9 source-grade change follows.


## 原词交换的精确余项：单侧私有链的备用比较（2026-12-15）

**状态：纸笔推导，待独审。** 不替换一般 \(J<0\) 的原固定 \((g,h)\) 下端；在下述整类改用一个固定比较则够，不依赖 \(F,J\) 或有限秩表。

设 \(x,b<h,\ g\parallel x,b,h,\ U(g)\subseteq U(h)\)，且
\[
D(h)\subseteq D(x)\cup D(b)\cup D(g)\cup\{x,b\}.
\]
反向模型满足这些关系：\(i<a<g,\ j<b\)。令 \(W=\Pr(g\prec x\text{ 或 }g\prec b)\)、\(G=\Pr(g\prec h)\)，令 \(L\) 为 \(h\prec g\) 方向中，在 \(h,g\) 之间出现 \(D(g)\setminus D(h)\) 或 \(U(h)\setminus U(g)\) 的原词质量。交换 \(g,h\) 的两个成功域互为双射。正向阻断恰为 \(W\)：若 \(x,b\prec g\)，上述前驱包含保证所有 \(h\) 前驱已到；若有一枚在 \(g\) 后，则它确实阻断。故
\[
2G=1+W-L.
\]
特别地 \(W<1/3\) 直接给 \(G<2/3\)。

**只有私有上点，且成链。** 若 \(D(g)\subseteq D(h)\) 且 \(U(h)\setminus U(g)=\{c_1<\cdots<c_k\}\)，置 \(T_i=\Pr(g\prec c_i)\)。各 \(c_i\parallel g\)，由余项得 \(2G=W+T_1\)。交换 \(c_k\prec g\) 的两点给 \(T_k\ge1/2\)：\(g\) 前驱都在 \(h\) 前，\(c_k\) 后继都等 \(g\)。在 \(c_i\prec g\prec c_{i+1}\) 中交换 \(c_i,g\) 也合法：\(c_i\) 后继或者等 \(g\)，或者是尚未出现的更晚链点。该单射给 \(T_{i+1}-T_i\le T_i\)。若 \(G<1/3\)，则 \(T_1<2/3\)，首次达到 \(1/3\) 的固定链位不可能越过 \(2/3\)，可改比该实名与 \(g\)。

**只有私有下点，且成链。** 若 \(U(g)=U(h)\) 且 \(D(g)\setminus D(h)=\{e_1<\cdots<e_k\}\)，置 \(P_i=\Pr(e_i\prec h)\)。各 \(e_i\parallel h\)，且 \(2G=W+P_k\)。交换 \(h\prec e_1\) 给 \(P_1\ge1/2\)，因为 \(D(e_1)\subseteq D(h)\) 且 \(U(h)\subseteq U(e_1)\)（经 \(g\)）。在 \(e_i\prec h\prec e_{i+1}\) 中交换 \(h,e_{i+1}\) 合法：\(e_{i+1}\) 前驱都在 \(D(h)\) 或不晚于 \(e_i\)，而 \(h\) 的后继都等 \(g\)。所以 \(P_i-P_{i+1}\le P_{i+1}\)。若 \(G<1/3\)，从 \(P_k<2/3\) 逆向走到首次达到 \(1/3\)，所得实名与 \(h\) 平衡。

若两私有集均空，则 \(2G=1+W\)。以上每一选点都依全局原概率，不逐词选点。有双侧私有点时，\(L\) 是并事件而非两项之和；有同侧分叉时，相邻交换可能又被另一支阻断。两者暂不覆盖。


### 两侧各一枚：若备用方向反而偏低，可固定选两个阻断点

令 \(D(g)\setminus D(h)=\{e\}\)、\(U(h)\setminus U(g)=\{c\}\)，并保留上文其余假设。记 \(I_*=\Pr(h\prec c\prec e\prec g)\)。交换 \(h\prec e\) 的两点恰在 \(I_*\) 中失败：\(D(e)\subseteq D(h)\)，唯一可能跨过的私有后继为 \(c\)。同理交换 \(c\prec g\) 也恰在 \(I_*\) 中失败：\(U(c)\subseteq U(g)\)，唯一可能跨过的额外前驱为 \(e\)。所以
\[
\min\{\Pr(e\prec h),\Pr(g\prec c)\}\ \ge\ (1-I_*)/2.
\]
若其中一项低于 \(1/3\)，则 \(I_*>1/3\)，故 \(\Pr(c\prec e)>1/3\)。因 \(e\prec c\) 的真关系与该事件冲突，而 \(c<e\) 会推出 \(h<g\)，此时 \(c\parallel e\)。再由 \(D(e)\subseteq D(c)\)、\(U(c)\subseteq U(e)\)，交换 \(c\prec e\) 总是合法，得到 \(\Pr(c\prec e)\le1/2\)，故这对固定阻断点平衡。

因此在 \(W<1/3\) 且 \(G<1/3\) 时，若未得到上述固定比较，尚待处理的形状是两枚新候选方向都高于 \(2/3\)。此时两项反向质量 \(\Pr(h\prec e),\Pr(c\prec g)\) 各低于 \(1/3\)，但扣去交量后的并事件仍可大于 \(1/3+W\)（现有不等式并未排除）。不宣称一般 \(J<0\) 下端已证。纸笔推导，待独审。


**独立审查通过：反向余项、单侧私有链、双单点低方向。** 逐槽重核完整前后继条件及反像唯一性。双单点的两个反向交换失败域完全相同，且 \(I_*=\Pr(c\prec e)\)，因为 \(h<c\)、\(e<g\) 为真关系；因此两笔失败不得相加。双多数与一般 \(J<0\) 的原对下端不在此次通过范围。


### 可比较的双阻断 \(e<c\)：直接保住原对 \((g,h)\)

**状态：作者纸笔短尾推导；原词分组与固定短尾系数已另行复算，待独立审查。** 使用上文完整的反向结构，包括 \(z<c\)（\(c\in B\)）、\(D(g)\setminus D(h)=\{e\}\)、\(U(h)\setminus U(g)=\{c\}\)，本段限 \(e<c\)。则 \(G\ge1/3\)，不要求反向概率门或 \(F,J\)。若 \(W<1/3\)，精确余项给上端 \(G<2/3\)。

令 \(y\) 为 \(x,b\) 较晚的实名，\(s\) 为 \(D(x)\cup\{j\}\cup(\{x,b\}\setminus\{y\})\) 的最后出现者。\(y\) 严格晚于 \(s\)：\(x\) 晚则因 \(j<b\prec x\)；\(b\) 晚则因 \(D(x)\prec x\prec b\)。冻结直到 \(s\) 的原词前缀、尾中未出实名的槽位以及其余实名。移动的实名为 \(y,h,c,g\) 以及尚未出现的 \(i,a,e,z\)。若 \(g\) 已出，因 \(h\) 等 \(y\)，该词直接为正。其余分组中 \(y\) 和 \(s\) 的认定在全部移动后不变。

前驱与外界的接口如下。\(i,a\) 的外前驱在 \(A\) 内，\(g\) 的外前驱除 \(e\) 外落在 \(D(h)\)，其未齐只可能要求 \(i,a\)，其中 \(i<a\)。由 \(e<g\)，\(e\) 的前驱在 \(D(h)\)，且不含 \(x,b,z,a\)（由 \(g\) 的不可比或 \(U(a)\) 的完整式）；其余未齐也只可能是 \(i\)。\(B\setminus\{c\}\) 都等 \(h,z,g\)，所以全在除 \(c\) 外的未出实名之后。\(c\) 真等 \(h,z,e\)，只可末位或倒数第二位（后一情况末位必为 \(g\)）；\(c\) 的真后继也等 \(g\)，总在最末槽之后。故外点对 \(g\) 的上限和对 \(c\) 的下限至多删去 \(g\) 末出、\(c\) 倒二的负词；只需保留 \(i,e\) 的真实尾秩上限，余条件以析出的真头状态决定。

令每一行计分为 \(3N_{g\prec h}-N\)。若 \(i\) 早、\(e\) 晚，按 \((a,z)\) 是否仍在尾内的 \(00,01,10,11\)，按 \(e\) 实际尾秩升序所得行分别为
\[
(2,0,-2),\quad (9,3,-3,-6),\quad (2,2,0,-4),\quad (12,12,6,-6,-16).
\]
这些为同一固定短尾关系的分层和，不是外点截止组合逐格检验；每个前缀和非负。若 \(i,e\) 都未出，先取 \(i\prec e\)。\(i\) 只能首位或紧跟 \(y\)；首位给同一 \(11\) 行，后一行在 \(e\) 尾秩 \(2,\ldots,6\) 给 \((0,1,1,-3,-6)\)。若 \(i\) 截止只许首位则取首行，若允许两位则合成 \((12,13,7,-9,-22)\)，前缀均非负。若 \(i\parallel e\)，还可有 \(e\prec i\)，直到 \(i\) 的尾首分别为 \(ei,eyi,yei\)，对应余分 \(12,1,1\)；各固定尾首可分别删去。若 \(e\) 已出，\(i\) 尚未出，则只余尾首 \(i,yi\)，余分 \(12,1\)。若两点都已出，按 \((a,z)=00,01,10,11\) 的总余分为 \(2,9,2,12\)。有限固定关系中的系数直接对其线性扩张相加即可；每个合法外截止只作上列前缀截断或删除负词。全局按这批不重叠的原词分组加总，得 \(3G-1\ge0\)。

当 \(e\parallel c\)，\(c\) 可能更早，外部下限可改变同一尾组中好坏词的比例；本论证不覆盖该支。


**独审追加：上述可比较分支通过。** 按完整原律核过 \(y,s\) 的固定性、活动真边和固定短尾各系数。特别是 \(g,i,e\) 的留槽约束并不把该证明变成外部截止判号表。本次不签下述不可比子支。

### 不可比双阻断：31 个真尾骨架的有限核

保留完整反向模型，取 \(e\parallel c\)。若其备用方向低于 \(1/3\)，上文已给固定 \((c,e)\)。设两备用方向均高于 \(2/3\)。令 \(L_0=\Pr(h\prec e\prec g\prec c)\)、\(A_c=\Pr(g\prec c)\)。精确余项给 \(2G=W+A_c-L_0\)。

若 \(i\nless e\)，则每条 \(L_0\) 词中 \(D(e)\) 的元素要么全在 \(x\) 前，要么全在 \(b\) 前（\(D(e)\subseteq D(h)\)、不含 \(x,a,b\)，除 \(D(x)\) 外只可能含 \(j\)，而 \(j<b\)）。首先在前一类回填 \(x,h,e,g\to e,g,x,h\)；在前驱不全在 \(x\) 前的余类，必有 \(x\prec j\prec b\)，回填 \(b,h,e,g\to e,g,b,h\)。两类像由 \(g\prec x\) 和 \(x\prec g\prec b\) 区分。\(g\) 除 \(e\) 外前驱都早于旧 \(h\)，两枚移后点的后继 \(h,B\) 不被越过，因该域里 \(c\) 在 \(g\) 后，\(B\setminus\{c\}\) 也在 \(g\) 后。因此 \(L_0\le W\)，\(A_c>2/3\) 时原下端成立。

若 \(i<e\)，置 \(Y=\Pr(x\prec e)\)。切在最后一枚 \(D(x)\) 后，冻结前缀、外词和实名活动槽位。若 \(g\) 已出则逐词 \(Y=0,G=1\)。否则活动词由尚未出的 \(x,h,c,g,i,a,j,b,e,z\) 组成；\(i,a\) 或 \(j,b\) 各剩 0、1（后者）或 2 枚。额外真边 \(j<g\) 或 \(j<e\) 按传递闭包记录，\(i\) 活动强制 \(e,z\) 活动，\(j\) 活动强制 \(z\) 活动。外部限制仅为 \(i,j,e\) 的合法最高槽号与 \(c\) 的合法最低槽号；\(B\setminus\{c\}\) 都等其余活动点，又因 \(U(c)\subseteq U(g)\)，\(c\) 的后继一直在最后槽之后。\(a,b\) 都已出时将 \([a\prec b]\) 下估为 0，其余指标真实读取。由直接正序筛选和四维累积两种计数，覆盖全部真实分组的放宽域有 31 类骨架、16,934 条无遮词、30,614 个非空截止组、41,845,372 个词组关联。逐组精确核得
\[
3 N_Y+12 N_G-5N\ \ge N/7,\qquad 12N+3N_X+N_M-20N_Y\ \ge 0.
\]
所以原律下 \(3Y+12G\ge5+1/7,\ 20Y\le12+3X+M\)。在 \(G,X,M<1/3\) 时改比固定 \((x,e)\)，严格平衡。**证明性质是结构归约加有限整数核；已独立复算整数输出，但不称纸笔，也不替换一般 \(J<0\) 的原固定对。**

[独立累积核复算脚本](https://github.com/YinzhuCheng/one-third-two-thirds/blob/13e79201e21fae3bef793869ee6b207e17e56543/research/d9/reverse-two-single-blockers-prefix-audit.js)。


### \(i<e,\ e\parallel c\)：上端有限检查已替换（独审通过）

在上一节同一完整原律下，\(12+3X+M-20Y\ge0\) 已有纸笔证明。这里只替换上端；\(3Y+12G\ge5+1/7\) 仍依有限核。

切在 \(D(x)\) 齐备处，冻结前缀、余词外部实名及活动槽。若 \(e\) 已出则 \(Y=0\)，原词非负。若 \(j\) 尚未出，先分离 \(e\prec j\) 的词。对其中 \(x\prec e\) 的词，若 \(i\prec x\) 就交换实际槽的 \(x,e\)；否则转 \(x,i,e\mapsto i,e,x\)。原域中 \(j\notin D(e)\)，而 \(x\) 移后也仍在 \(j\prec b<h\) 前，故合法。每一路唯一可逆；若两个逆像同时存在，目标 \(e\prec a\)，两源均 \(x\prec a\)，各亏至多五，目标至少十二。像保留 \(e\prec j\)，不向剩余分组借词。

在剩余域未出叉头都在 \(e\) 前，按它们的真实顺序分组。出齐时若 \(x\) 尚在，剩 \(x,h,e,g,c\) 以及可能仍在尾内的 \(a,b,z\)，后者集合记 \(D\)。固定底列（先排 \(x,a,b\) 中仍在者再接 \(h\)，\(z\) 若在则合法任意交错）。底列长 \(L\)；\(A_0,X_0\) 是底列中 \(a,x\) 的秩，\(a\) 已早则 \(A_0=0\)。固定底列的基分 \(V_0=12+3[x\prec a]+[a\prec b]\)；两标皆早时可下估最后一项为零。把 \(e\) 放在底列第 \(k\) 项后时基分变为 \(P=V_0-20[X_0\le k]\)。

- \(c\) 末位给 \((L+1-\max(k,A_0))P\)，因为 \(g\) 只能在 \(e,a\) 后。
- \(c\) 倒二只有 \(g\) 晚，另加 \(P\)。
- \(c\) 倒三只有 \(c,e,g\) 三个最后实名，在 \(e\) 秩 \(L+2\) 另加 \(V_0-20<0\)。

若 \(B\setminus\{c\}\) 中有未动点先于最末活动槽，该点等全部其他活动点，故必须将 \(c\) 限于末槽。这也只是 \(c\) 下限；其余可放末槽、末两槽或末三槽。放末两槽比放满后三槽更好，因为只删负项。真实 \(e\) 截止取秩前缀。

固定 \(D\) 对底列合计，秩系数先正后负：\(k=0\) 正；若至少一个 \(a,b\) 在尾，\(k=1\) 仍正。仅 \(b\) 时同权比较（坏分至多亏七、好分至少十二）；仅 \(a\) 时 \(L\le4\) 且 \(x\) 首位比例至多 \(1/2\)、亏至多五；两者皆在时 \(L\le5\)，首位比例至多 \(1/3\)、亏至多五。好位置的系数权至少 \(2+\eta\)，坏位置至多 \(L+\eta\)，\(\eta=0,1\) 对应仅末位或连同倒二。\(k\ge3\) 时唯一可能有好词的是 \(D=abz,k=3\)；此时 \(x\) 第四、\(a\) 第四、其余三类比例 \(1/5,1/5,3/5\)，上界 \(\{13(3+\eta)-4(2+\eta)-12(3+\eta)\}/5<0\)。两者皆不在时 \(k\ge2\) 已负。中间一层可任号，不破坏前缀最小在端点的结论。

用三角数 \(T_0(d)=d(d+1)/2\) 对一个底列求和，末位专用（\(\eta=0\)）或末三全放（\(\eta=1\)）的总分是
\[
V_0\{T_0(L+1)-T_0(A_0)+\eta(L+1)\}
-20\{T_0(L+1-X_0)-T_0((A_0-X_0)_+)+\eta(L+1-X_0)\}
+\eta(V_0-20).
\]
依 \(D=\varnothing,z,b,bz,a,az,ab,abz\) 得八个固定底列矩（仅末位／全放）：
\[
12/0,\ 60/20,\ 80/70,\ 480/444,\ 53/48,\ 318/306,\ 310/334,\ 2170/2350.
\]
支付用三行 \(bz,az,abz\) 在 \(e\) 前两秩的和各为 \(696/844,500/656,2476/3156\)。因此若第二秩真合法，这三行分别保底 \(444,306,2170\)。

末叉头之前 \(x\) 已出时，则 \(x\prec e\)。不带截止的亏额已是上界：\(a,b,z\) 都在尾至多 \(5\cdot144-78=642\)；仅 \(b,z\) 时 \(45\) 词各亏四或七；仅 \(a,z\) 时 \(40\) 词各亏五。按两叉头实际先后列亏损早头如下：
\[
\begin{array}{c|l|r}
i\prec j&xij,ixj,xiaj,ixaj,iaxj&1959\\
j\prec i&xji,jxi,xjbi,jxbi,jbxi&1884
\end{array}
\]
若只余 \(i\)，在 \(b\) 已出／未出时亏额分别至多 \(200,\ 642+2\cdot200\)；若只余 \(j\)，在 \(a\) 已出／未出时分别至多 \(315,\ 642+180+315\)。若实际存在亏词，在同一外袋把剩余的叉头按原先顺序占用最早的槽，已齐的前驱不受影响，外部上限只放宽，\(c\) 可末出。其中原亏词的 \(e\) 位置至少比叉头数多二，故主尾的 \(e\) 第二槽真实可用。两叉头和任一伴侧标仍在时由 \(abz\) 的 2170 付，单叉头另一侧标已早时由 \(az\) 的 306 或 \(bz\) 的 444 付；每个主尾只在相同头序、相同槽袋中用一次。余早头无亏或有自己的非负短尾；无未出叉头时直接取八行非负。由此在原律回加得到所述上端。

独审独立重算两条换位的重数、固定矩、首二秩和与所有亏头；结果一致。没有对真实外截止盒进行枚举。


### \(i<e,\ e\parallel c\)：下端有限检查也已替换（独审通过）

设 \(\sigma=3[x\prec e]+12[g\prec h]-5\)。固定真实前缀到 \(D(x)\cup\{i,j\}\) 的最后一个实名，并冻结其后非活动实名、原序和活动槽位。\(h\) 尚未出现：若末点在 \(D(x)\)，则 \(x\) 尚未出；若末点是 \(i\) 或 \(j\)，则 \(a\) 或 \(b\) 尚未出。若 \(g\) 已出，逐词 \(\sigma\ge7\)。否则尾中的活动点为 \(h,c,g\)，\(k\) 枚尚未出的 \(x,b\)，及各自可选的 \(a,z,e\)；\(x,b,a\) 中在尾者真低于 \(h\)，\(a\) 在尾则也真低于 \(g\)，\(e\) 在尾则低于 \(g\)，\(z\) 在尾则低于 \(c\)。\(h<c\)。余下真实外限只需保留 \(e\) 的最高槽号。任何对 \(c\) 的外部下限（包括 \(B\setminus\{c\}\) 先于最末槽而迫使 \(c\) 末出）只删 \(c\prec g\) 词，这些词 \(\sigma\le-2\)。\(B\setminus\{c\}\) 真等全部其余活动点，不能另截正词。故可放宽此下限来证明更强的 \(\sum(\sigma-1/7)\ge0\)。

**无 \(e\) 的子组。** 先不放 \(z\)。\(k\ge1\) 时可把 \([x\prec e]\) 保守置零。将 \(x,b,a\) 中的活动点合法排在 \(h,c\) 前，再回插 \(g\)；若 \(a\) 活动，要求 \(g\) 在它后。晚于 \(h\) 恒有两个孔，早于 \(h\) 的平均孔数在无 \(a\) 时为 \(k+1\)，有 \(a\) 时为 \((k+2)/2\)，故至少 \(3/2\)。早晚分保底分别 \(48/7,-36/7\)，足以使均分非负。若 \(k=0\)，只在已知 \(x\prec e\) 时用此子组；早孔至少一个、晚孔两个，对应分数 \(69/7,-15/7\)，亦正。恢复 \(z\) 时只需 \(z<c\)，正词中 \(c\) 末出，获得最大回插重数；负词重数不超过它，因此保持不等式。初始切口若 \(e\) 已出，则必 \(k\ge1\)：末点若在 \(D(x)\) 有 \(x\) 未出，若为 \(j\) 有 \(b\) 未出，若为 \(i\) 则 \(e\) 还未出。

**尚有 \(e\) 的子组。** 当 \(k+[a\text{ 活动}]>0\)，按真正的活动首字分拆为 \(e\)、\(z\)、\(x,b,a\) 中仍合法者；若首字不是 \(e\)，将 \(e\) 的截止同步减一。首字为 \(e\) 时进入无 \(e\) 型；若 \(x\) 已出则 \([x\prec e]=1\)，否则 \(k\ge1\)。终止组 \(k=0,a\) 不活动且 \(e\) 仍活动时，已知 \([x\prec e]=1\)。无 \(z\) 时两链 \(eg,hc\) 的六词按 \(e\) 秩有 \((N,\sum\sigma)=(3,6),(2,-4),(1,-2)\)。有 \(z\) 时是 \((8,20),(6,0),(4,-8),(2,-4)\)，可直接按 \(z<c\) 的孔数恢复。各个非空截止前缀均达 \(1/7\)，唯一例外是无 \(z\) 且全开，原分 0。初始不可能是此例外，因为末点在 \(D(x)\) 时 \(x\) 活动，为 \(j\) 时 \(b\) 活动，为 \(i\) 时 \(a,e\) 活动。递归中的例外只能由 \(k+[a\text{ 活动}]=1\)、无 \(z\) 的父组去掉唯一的 \(x,b,a\) 得到。同父的 \(e\)-首出组必真实合法，唯一活动点若是 \(x,b\)，四词原分至少 4；若为 \(a\)，三词原分 6。该组足以一次偿付例外的 \(6/7\)，不与其他父组共享。由首字递归完成。

故原概率 \(3Y+12G\ge5+1/7\)，原有限证书的这条数值余量也可纸笔保留。上下端均已分别独审；隔离这一个双单点不可比子支，\(G,X,M<1/3\) 时纸笔可改选固定 \((x,e)\)。**不宣称一般 \(J<0\) 的原固定 \((g,h)\) 下端、两侧多阻断版或 D9 目录等级因此闭合。**


## Original fixed \((g,h)\) when \(J<0\): paper replacement independently checked

Keep the complete original reverse model. Set \(V_0=\Pr(r^+,b^-)\), \(K=\Pr(r^+,b^+)\), \(J=80V_0+10K-60W-13\), and
\[
C_1=2-3p,\quad C_2=3X-1,\quad C_3=3M-1,\quad C_4=3R-M.
\]
The proof below replaces the original lower row, rather than changing the candidate pair:
\[
69(3G-1)+J+613C_1+292C_2+72C_3+171C_4\ge0.
\]
For \(p>2/3,X,M<1/3,R\le M^2,\ J<0\), all terms after \(69(3G-1)\) are nonpositive and the \(J\) term is strictly negative. Thus \(G>1/3\). The earlier swap gives \(G\le(1+W)/2<2/3\) if \(W<1/3\). This removes the true exterior cutoff sign table for this row, not the two \((r,b)\) rows.

### Frozen original word and fixed short-tail moments

Cut at the last \(A\) point; freeze its true prefix, every outside label and its order, and all active slots. The row is the mean of
\[
\sigma=780+80[r^+b^-]+10[r^+b^+]-1839[x\prec z]
+876[x\prec a]+45[a\prec b]+513[a\prec\max_\prec S]
+207[g\prec h]-60[g\prec x\text{ or }g\prec b].
\]
Retain upper bounds for \(i,j\), both true lower bounds on \(x,g\), and the real optional \(j<g\). A fixed \(g\) to the left can be represented by the early virtual extreme with a decrease of 147 in the score; a fixed late \(g\) beyond the \(B\)-block has the same score as the late virtual extreme. These devices use no extra copies of original words. In particular, \(j<g\) forbids treating an unavailable early slot as a donor.

After both forks have appeared, write \(\alpha,\beta,\gamma\) for the short tails where the only \(a,b\) still present are respectively \(a,b,\{a,b\}\). Add a subscript \(r\) when \(r\) is still unplaced; \(\alpha_r^*\) denotes the \(b i\)-first exception described below. The tails include \(x,g,z,h\). With \(g\) taken by its true rightmost allowed slots, their fixed increment vectors, read backwards in the \(g\)-rank, are
\[
\begin{array}{c|r}
\alpha&(549,1791,198,-897)\\
\beta&(1509,2751,2925,2685,2685)\\
\gamma&(4113,9081,3942,-345,-1419)\\
\alpha_r&(91,1747,141,-1314,-657)\\
\beta_r&(1955,3611,3932,3572,3572,3572)\\
\gamma_r&(46,8326,1982,-3990,-4277,-2071)\\
\alpha_r^* &(-679,977,-489,-1734,-867).
\end{array}
\]
These are fixed marked moments, obtained without scanning exterior thresholds. Order \(x,a,b\) (retaining only the active letters), append \(h\), then insert \(z\) anywhere and, if present, \(r\) before the earlier of \(x,z\); call the bottom word \(\omega\). Insert \(g\) in slot \(k\) after \(a\) if present, and add
\(207[k\le\operatorname{pos}_\omega(h)]-60[k\le\max(\operatorname{pos}_\omega(x),\operatorname{pos}_\omega(b))]\)
to its bottom score. If a label has already occurred its position test is false in the current tail. The actual \(x\)-rank is \(\operatorname{pos}_\omega(x)+[k\le\operatorname{pos}_\omega(x)]\). \(\alpha_r\) has the 80 term, \(\beta_r,\gamma_r\) have the 10 term, and \(\alpha_r^*\) has only 10 since \(b\) has just occurred on the right. In \(\alpha,\alpha_r\) the \(a\)-before-\(b\) and early-\(a\) terms are zero; \(\beta,\beta_r\) in the early-\(a\) base case have both equal to one; in \(\gamma,\gamma_r\) retain the actual order.

For an actual \(g\) tail of size \(s\), sum the first \(s\) table terms and remove ranks earlier than \(x\)'s bound. The sign runs in increasing \(x\)-rank for \(\alpha,\beta,\beta_r,\gamma_r,\alpha_r^*\) are respectively \((--++),(-+++),(0--++),(0---++),(0--?+)\), allowing zeros. In \(\alpha_r^*\) the fourth rank can be \(-51\) for \(s\ge5\), to be combined with the fifth-rank \(+5622\); thus its lower bounds are \(-679\) for \(s\le2\) and \(-2792\) for \(s\ge3\). In \(\alpha_r\) the second rank contributes at most 4 and the later signs are \(-++\); the untruncated minimum is 8. In \(\gamma\) the \(x=1,\ldots,5\) vectors are
\[
(-1284,-42,204,27),\ (-234,1008,-585,-2601),\
(816,2058,-1374,0,-2601),\ (4815,6057,0,-1614,-762),\
(0,0,5697,3843,1944).
\]
For a nonempty tail these give at least 4113 if \(s=1\). If \(s\ge2\), and \(x\)'s cutoff admits rank four, the bound is at least \(13194-774-2874=9546\); if it admits only rank five, at least 5697. These fixed lists are used only as signed moment and prefix bounds under genuine restrictions.

An early \(x\) preceding the final remaining fork yields the \(x=1\) row of the corresponding tail without that \(x\), provided \(g\) has not crossed the last fork. In \(\alpha,\beta,\gamma\) these rows are \((-549,-135,48)\), \((-1503,-1089,-942,-1062)\), \((-1284,-42,204,27)\); their losses are bounded by 684,4596,1326. For \(\beta\) with \(x\prec a\) while \(a\) has since occurred, add 876 in every word: the reverse-rank increments become \(1125,1539,1686,1566\). The fixed early \(g\) layers in \(\beta,\beta_r\) have \(x\)-rank contributions \((-1062,777,2970)\) and \((-1032,119,4485)\); removing earliest \(x\) positions preserves nonnegativity.

### True prefix payments

* With \(r\) already out, one remaining fork \(i\) with \(b\) out uses the \(i\)-first \(\alpha\) tail to pay \(xi\). At \(s=1\) the pair is \(549-549\), and otherwise the available positive tail is at least 1641 against at most 684. For one remaining \(j\) with \(a\) out, the \(j\)-first \(\beta\) tail pays \(xj\); at \(s=1,2,3,4\) the resulting remainders are \(6,1668,3651,5274\). At \(s\ge5\) the possible extra \(xgj,gxj\) cost at most \(2\cdot1062\) against \(12555-4596\). The \(gj\) tail itself is nonnegative after any true \(x\) cutoff. If the other branch label is still in the tail, taking it first gives the previous one-fork situation; the \(\gamma\) main tail instead pays \(xi,xbi\) or \(xj\), respectively. Prefixes \(xaj,xagj\) are positive by the preceding \(x\prec a\) correction. When two forks remain, split by their genuine order. In order \(ji\) at most two charges each of 1326 and 684 occur, for 4020 against a \(\gamma\) tail of at least 4113; in order \(ij\) at most 2652 is needed, and the \(x\prec a\) prefixes again have no debt. Existence of an early debt word makes the same-order early fork slots genuinely legal.
* If \(r\) has not yet occurred and both forks remain, first allowed letters \(r,i,j\) reduce to the foregoing or to one remaining fork. For a lone \(j\), an \(r\)-first subword is the previous case, a \(j\)-first subword uses \(\beta_r\) or \(\gamma_r\), and an \(a\)-first subword fixes \(a\) as left in the shorter tail. With \(g\) first, the \(gj\) tail is nonnegative, and \(grj\) (2765) pays \(grxj\) (loss at most 1032); when the latter is feasible the former admits all corresponding \(x\) slots. With lone \(i\) and \(b\) already out, split \(r/i\) and use \(\alpha_r\). With lone \(i\) and \(b\) still in the active part, the \(i\)-first \(\gamma_r\) tail is nonnegative, and \(bri/brxi\) and \(rbi/rbxi\) use their own \(\alpha\) tails. The exception \(bi\) uses \(\alpha_r^*\); it and \(rxi,rxbi\) use a *single* \(ri\) main \(\gamma\) tail. Total charge is at most \(679+1326+684<4113\) if \(s\le2\), and \(2792+1326+684<5697\) otherwise. If the \(bi\) debt occurs, swapping the first \(b\) with the subsequent \(r\) witnesses a feasible \(ri\) tail: \(r\)'s predecessors are in \(A\), \(j\) is already out, and the delayed \(b\) stays before \(x,z\), hence before \(h\) and \(B\). Real \(i,x,g\) slots do not move. This witness proves the payer is nonempty; the image is not a second payment.

These are disjoint physical first-letter groups within each frozen exterior bag. Empty or truly forbidden groups supply nothing. The fixed moments, availability, rank truncations, and all payments were independently checked, including the sign change inside \(\alpha_r^*\). No run over the 21,714 exterior parameter groups is required.


## \((r,b)\), first direction when \(F\ge0\): independently checked paper row

Put \(D_0=\Pr(r\prec b,\ \text{at least one of }r,b\text{ after last }A)\). Under the complete reverse hypotheses,
\[
17(3D_0-1)-3F+24C_1+8C_2+6C_4\ge0.
\]
This section does not cover the other direction. Set \(u_0=[r^-b^+]\), \(k_0=[r^+b^+]\); the original-word expression is
\[
38+3u_0+(51[r\prec b]-36)k_0+12[W]-72[x\prec z]+24[x\prec a]+18[R]-6[a\prec b].
\]
Freeze the true prefix through the last \(A\), the outside labels, and the absolute active slots. Both forks have the real upper bounds, \(x,g\) have their real lower bounds, and preserve optional \(j<g\). At least one of the two \(i,a\), \(j,b\) branches remains, since their retained predecessors together cover \(A\). If \(g\) is in the frozen left prefix, using a virtual late slot replaces \(W=1\) by zero and discards exactly 12 per word. If a \(B\) label lies before the final active slot, every active label except \(g\) must precede that \(B\) label; take \(g\) fixed at the late slot, and preserve true outside restrictions by the choice of slots. A virtual slot is a score device, not a swap across true successors.

### Fixed short tails

After \(i,j\) are available, \(\alpha,\beta,\gamma\) retain only \(a\), only \(b\), or both, respectively. Use subscript 1 if \(r\) is still active and 0 when it was on the left. The constant parts are \(38\) for \(\alpha\), \(41\) for \(\beta_0,\gamma_0\), and \(2+51[r\prec b]\) for \(\beta_1,\gamma_1\). The early \(a\) and \(a\prec b\) flags are zero in \(\alpha\), one in \(\beta\), and counted genuinely in the double-tail type (its early-\(a\) flag is zero). Form the bottom ordering by permuting \(x\) and the remaining \(a,b\), adjoining \(h\), inserting \(z\) freely and \(r\), if present, before \(x,z\). Insert \(g\) at a permissible hole after \(a\). For a bottom length \(l\), insertion after bottom rank \(s\) adds to \(x\)-rank \(t_x+[s<t_x]\) and reverse \(g\)-rank \(l+1-s\) the value
\[
c_0-72[t_x<t_z]+24[t_x<t_a]+18[R]-6[a\prec b]+12[s<\max(t_x,t_b)].
\]
A label already to the left is assigned rank zero, with the events defined in the full word. The reverse \(g\)-rank vectors summed across \(x\)-ranks, and signs of cumulative \(g\)-columns by successive \(x\)-rank, are:
\[
\begin{array}{c|r|c}
\alpha_0&(40,40,12,6)&--++\\
\alpha_1&(10,10,-6,12,6)&--++\\
\beta_0&(64,64,112,160,160)&-+++\\
\beta_1&(58,58,118,190,190,190)&--++\\
\gamma_0&(204,204,174,122,16)&--+++\\
\gamma_1&(38,38,52,102,2,-8)&+--++ .
\end{array}
\]
The first \(x\)-row of \(\gamma_1\) is \((16,16,30,33)\). All actual \(x\)-suffixes and \(g\)-prefixes of these sums are nonnegative; for \(\gamma_1\) check the total and the total after removing row one. The bottom counts before \(g\)-insertion are \(8,11,8,11,30,52\), independently recomputed.

### Earlier-fork payments

If \(r\) is already on the left, use a separate principal tail for each genuine fork order. \(\alpha_0\) pays \(xi\)'s \((-30,-30,-20)\). \(\gamma_0\) pays at most two early-\(x\) prefixes with neither \(a,b\) out, each bounded by \((-80,-80,-42,-3)\); retained amount \((44,44,90,116,16)\). With last fork \(i\) and \(b\) out but \(x\) not, \(bi\) or \(jbi\) gives \((64,64,30,15)\); if \(x\) is also earlier there are at most three losses \((-21,-21,-14)\), so combine the resulting \((1,1,-12,15)\) with the retained amount from \(\gamma_0\). If an early-\(x\) loss truly exists, \(x\)'s first slot in each payer is no earlier and all those \(x\) positions are allowed.

With last fork \(j\) and \(a\) placed before it, \(x\prec a\prec j\) contributes nonnegatively. For \(a\prec x\prec j\) with \(g\) still out, the vector is \((-57,-57,-45,-21)\); early-\(g\) variants cost at most 21 each only in the fifth and sixth reverse columns. The \(\beta_0\) payer leaves \((7,7,67,139,139,-21)\) or better. If \(j<g\) these early-\(g\) costs are absent. For \(g\prec j\) with \(x\) not yet out use the fixed \(g\) tail with re-evaluated \(x\) lower bound in the remaining actual slots; the virtual late position just calculates the score, and the real \(W\) adds 12 per word. Payments do not combine or duplicate different true fork orders.

If \(r\) is still on the right and both forks remain, first \(r\) reduces to the preceding situation with an extra 12 in each word, and first \(i\) or \(j\) leaves one fork. With lone \(j\), an early \(a\) is frozen first; \(j\)-first gives \(\beta_1\) or \(\gamma_1\). An early \(g\) requires early \(a\); if \(x\) precedes \(j\) the score is at least \(53+12+18-6-72=5\), and if not then the fixed early-\(g\) tail is treated with the \(x\) cutoff in the remaining actual slots. With lone \(i\) and \(b\) already out, \(i\)-first gives \(\alpha_1\); \(r\)-first has the earlier calculation.

For lone \(i\) with \(b\) still active, the actual strings through \(i\) are
\[
i;\quad ri,bi;\quad rbi,bri,rxi;\quad brxi,rbxi,rxbi.
\]
The \(i\) main tail is \(\gamma_1\). Sum \(ri,bi\) using \(\gamma_0+12,\alpha_1-36\) (these are per-word offsets) to obtain \(L=(178,178,132,110,10)\). Add \(rbi,bri\) using \(\alpha_0+15,\alpha_0-36\) to obtain \(K'=(90,90,30,59,10)\). The absolute \(x\)-rank is measured from the same one-fork group start, not from each shortened head: first \(x\) is rank 3 after \(ri,bi\) and rank 4 after \(rbi,bri\). Both sign runs are \(+--++\) with first row \((16,16,30,33)\), so the actual suffix is nonnegative. A fork upper bound of only 1,2,3 admits \(\gamma_1,\gamma_1+L,\gamma_1+K'\), respectively, plus any nonnegative \(rxi\). At upper bound 4, \(rxbi\) is nonnegative. If the loss \(brxi=(-138,-138,-92)\) is feasible, so is \(rbxi=(15,15,10)\) and \(x\) is legal by rank 3. Thus \(\gamma_1,K'\) can both be taken in full, with combined net vector \((5,5,0,161,12,-8)\), whose prefix sums are all positive. No other fibers supply these payments.

The case distinctions, offsets, fixed moments, rank cutoffs and no-double-use claims were independently checked. Adding the raw original bags proves the row for every genuine allowed external relation. With \(F\ge0,\ p>2/3,\ X,M<1/3,\ R\le M^2\), it implies \(D_0>1/3\). This replaces this one row's finite sign check.


## \((r,b)\), second direction when \(J\ge0\): independently checked paper row

With \(E_0=\Pr(b\prec r,\ \text{at least one of }r,b\text{ after last }A)\), the original row is
\[
95(3E_0-1)-3J+280C_1+155C_2+18C_3+113C_4\ge0.
\]
The following proof uses original-word sums. Cut after the last \(A\); freeze its prefix, all external labels, and the union of active slots. The tracked score is
\[
331+285[E_0]-240[V_0]-30[K]+180[W]
-840[x\prec z]+465[x\prec a]-59[a\prec b]+339[R].
\]
Keep actual \(i,j\) upper bounds, \(x,g\) lower bounds and optional \(j<g\). Frozen left \(g\) retains its original events. Past a fixed outside \(B\) point, the virtual late \(g\) must use \(W=0\); it is not moved before \(B\).

**Fixed moments.** After both forks, \(\alpha,\beta,\gamma\) have \(a,b\) states “only \(a\), only \(b\), both”, respectively. The flag \(R\) is zero except the already-early-\(a\) \(\beta\) case, where \(R=M=1\); retain actual \(M\) in \(\gamma\). An originally-left \(r\) needs no offset; if \(b\) is left and \(r\) has appeared, dropping \(+45\) is safe. When both were right, use \(-\) for \(r\) already before \(b\) (subtract 30 per word) and \(+\) for \(b\) already before \(r\) (add 255). Subscript \(r\) retains \(r\): \(\alpha_r\) has \(b\) on the left, \(\alpha_r^*\) has \(b\) already out on the right. Cumulative totals by the \(s\) last permitted \(g\) slots follow; after the semicolon is the first \(x\)-rank part, with parentheses for \(x\) preceding an earlier \(a\).
\[
\begin{array}{c|l|l}
\alpha&308,616,532,385&-132,-264,-352\\
\beta&688,1376,2784,4912,7040&-687,-1374,-1881,-2028\ (708,1416,2304,3552)\\
\gamma&900,1800,2604,3008,2424&-588,-1176,-1316,-1085\\
\alpha_-&68,136,-128,-365&-222,-444,-592\\
\beta_-&448,896,2064,3952,5840&-777,-1554,-2151,-2388\ (618,1236,2034,3192)\\
\gamma_-&0,0,84,8,-816&-828,-1656,-1976,-1835\\
\alpha_+&2348,4696,6142,6760&633,1266,1688\\
\alpha_r&116,232,46,22,10&\\
\alpha_r^*&2426,4852,6556,7792,8410&\\
\beta_r&1366,2732,4998,8344,11690,15036&\\
\gamma_r&63,126,451,1228,639,256&
\end{array}
\]
For rechecking, permute the active \(x,a,b\), append \(h\), insert \(z\), then insert \(r\) if active before both \(x,z\). Insert \(g\) in slot \(k>\operatorname{pos}(a)\), adding \(180[k\le\max(\operatorname{pos}(x),\operatorname{pos}(b))]\) to the score without \(W\). Previously seen labels have position zero. The actual \(x\) rank is its bottom rank plus one if \(g\) is inserted before it. Six branch/order types have rank signs \(--++,-+++,---++\) for \(\alpha,\beta,\gamma\) and their minus variants; zero signs are allowed. The possibly negative minus tails need their first \(x\)-rank still present. \(\beta_r,\gamma_r\) have signs \(-+++,---++\) after discarding an identically zero first row; \(\alpha_r,\alpha_r^*\) have \(+?++\), and excluding the first admissible rank costs at most 8, or \(633,1266,1688\) for \(\alpha_r^*\), still leaving nonnegative totals. Positive undebited tails remain nonnegative under true \(x\) cutoff.

**Early \(g\).** The fixed-early \(g\) totals for \(\beta,\beta_-,\beta_r\) are \(2128,1888,3346\) with possible first-\(x\) losses at most \(147,237,237\). The negative active early-\(g\) head is precisely the potentially negative type \(a\prec x\prec j,\ g\prec j\). Remove \(x,g\) from that head. Its first new tail slot is the **old \(j\)'s preceding active slot**, no earlier than either erased slot; both real lower bounds are open. For a fixed payer there are at most three such insertions of \(x,g\), since \(a\prec g,\ i\prec a,\ r\prec x\). The loss is at most \(441\) for a \(\beta\) payer or \(711\) for \(\beta_-\), only when \(s\ge5\); totals then are \(7040,5840\). After pairing the possible \(xj\) and early-\(g\) loss, the \(\beta_-\) minimum for \(s=1,2,3,\ge4\) is \(-329,-658,-87,0\) or better. The ordinary \(\beta\) combination is nonnegative. No such charge exists if \(j<g\).

**Ordinary head.** When \(r\) is left, a lone \(i\) with \(b\) out pays \(xi\) from \(\alpha\); with \(b\) in, \(b\)-first reduces to the preceding case and \(i\)'s \(\gamma\) pays \(xi,xbi\). A lone \(j\) uses the \(\beta\) rule if \(a\) is out, otherwise first \(a\) reduces to it and \(j\)'s \(\gamma\) pays \(xj\); \(xaj\) is positive. For two live forks first \(i,j\) reduce separately if \(x\) cannot be first. If \(x\) can be first, \(i,j\) both have upper bound at least two and \(ij,ji\) are both real payers. When \(i\) can reach three, \(jbi\) pays at most two \(\gamma\)-first losses and three \(\alpha\)-first losses; when \(j\) can reach three, \(iaj\) pays two \(\gamma\)-first losses. If \(iaxj\) is feasible, then \(ixaj,xiaj\) are both feasible positive corrections, paying its loss at most 2028. Early \(g\) is debited at most once to the relevant \(\beta\) head. The signed bound
\[
2\gamma+\min(0,\alpha-2|\gamma_{\rm first}|-3|\alpha_{\rm first}|)
+\min(0,\beta-2|\gamma_{\rm first}|-441[s\ge5])
\]
is 48,96 for \(s=1,2\) and positive thereafter. When \(r\) is right but \(b\) left only \(i\) can be missing: \(i\)-first gives \(\alpha_r\), \(r\)-first reduces to the prior case.

**Both \(r,b\) right.** First split the true fork orders. If a fork is left, delete its letter from the heads below and deduplicate. With lone \(j\) and \(a\) left, \(j\)'s \(\beta_r\) pays the \(rj\) combined \(\beta_-\) head; a real debt gives all the indicated \(x\) positions.

- Order \(ji\): \(ji\) gives \(\gamma_r\). If \(i\) admits slot 3, \(jbi\) gives \(\alpha_r^*\) with at most two \(\gamma_-\) debts \(jri,rji\). If \(i\) admits slot 4, \(jbri\) gives \(\alpha_+\), at most two \(\alpha_-\) full debts and three \(\gamma_-\)-first debts. With slot 5, \(jbrxi\) is positive and at most five \(\alpha_-\)-first debts occur. Availability of these debts admits the true \(x\) positions of \(jbi,jbri\). With \(i\) only to slot 3 the available \(\alpha_r^*\) covers \(2\cdot816\); with slot 4, the minimum for \(s=1,2\) is \(2426+2348-3\cdot828-5\cdot222=1180\) per column. For \(s\ge3\) the remainder is at least \(6556+6142-2\cdot816-2\cdot365-3\cdot1976-5\cdot592=1448\).
- Order \(ij\): \(ij\) gives \(\gamma_r\). If \(j\) reaches 3 then \(iaj\) gives \(\beta_r\), with at most two \(\gamma_-\) debts. At slot 4 at most \(m\le3\) combined \(\beta_-\) heads \(iarj,iraj,riaj\) and \(n\le m\) first-\(x\) \(\gamma_-\) heads \(irxj,rixj,rxij\) occur. If \(i\) only reaches slot one, only \(irxj\) is possible; if \(i\) was frozen, dedup leaves \(n\le1\). At slot 5 each of the latter heads permits inserting \(a\) just before \(j\), giving distinct positive \(x\prec a\) corrections. With a genuine debt, \(x\) is open by slot 4. For \(s\ge4\) we have \(\beta_r\ge8344>2\cdot816+3\cdot1976\). For \(s=3\), slot-4 \(\beta_-\) pays \(1976\) by \(2064\); at slot 5 the \(2034\) corrections leave at most \(3\cdot87\). For \(s=1,2\), at slot 4 the first-\(x\) net losses total at most \(3(828-448)=1140<1366\). At slot 5 the starting amount is \(63+1366-329m-(828-618)n\), nonnegative for \(n\le2\). The possible loss of 188 per column requires \(n=3\), and therefore **the actual head \(rxij\)**. This requires \(x\) open by slot two, \(i\) reaching three, \(j\) reaching five: the opposite-order head \(jbi\) really exists, its earliest tail \(x\) is at absolute slot five, and the last \(s\) possible \(g\) slots are identical. The previously proved \(ji\) net budget is at least 1180 per column (at least 2426 if \(i\) only reaches three), after paying its own debts. Use 188 of that one surplus, with no repeated receiver.

The bounds concern disjoint true heads except for this explicitly once-only cross-order payment. All fixed moments, virtual-slot conventions and contested payments were independently checked. Original-word averaging proves the row. Thus \(E_0>1/3\) for \(J\ge0,p>2/3,X,M<1/3,R\le M^2\).

**Integration.** With the separately signed \(W\ge1/3\) exit for \((g,z)\), the \(F<0\) or \(J<0\) exits for \((g,h)\), and the two now-signed directions of \((r,b)\) when \(F,J\ge0\), the full original reverse certificate has a paper replacement. This refers to the stated one-private-successor structure, not D9 grade admission or a coverage theorem for arbitrary finite posets.


**Independent splice check.** For the stated \(p>2/3,M<1/3\), first take the fixed \((x,a)\) if \(X\ge1/3\) by its original two-image upper bound \(X\le2/3\), including both endpoints. Otherwise \(X<1/3\). If \(W\ge1/3\), choose \((g,z)\) by its paper lower bound and paper upper bound. If \(W<1/3\) and both \(F,J\ge0\), the two independently checked rows yield both directions of \((r,b)\) strictly greater than \(1/3\). If \(W<1/3\) and a selector is negative, choose \((g,h)\), use the \(F<0\) lower bound when applicable and the \(J<0\) lower bound otherwise; the upper bound is \(G\le(1+W)/2<2/3\). Overlap when both selectors are negative is assigned to the \(F\) case but both select the same pair. No omitted boundary case and no dependence on the finite grid in this splice.


## How forward and reverse compose, and the opposite \(x,z\) orientation

The [forward proof](UNRESTRICTED_DOUBLE_BLOCKER_ONE_PRIVATE_SUCCESSOR_FIXED_DIRECTION.md) and the independently checked reverse splice share the same true model after translating the common-set notation at the top of this note. For \(p=\Pr(x\prec z)>2/3\), choose \(a,b\) if \(M=\Pr(a\prec b)\in[1/3,2/3]\); use the original-law forward proof with its signed one-coordinate estimate if \(M>2/3\); and use the reverse splice if \(M<1/3\). For \(p\in[1/3,2/3]\), simply take \(x,z\). Thus no restriction on the internal poset \(V\) is needed when an entry already gives \(p\ge1/3\).

There is also a short direct extension to **all** orientations in the subdomain where \(V=D(x)\setminus D(z)\) is a true chain \(v_1<\cdots<v_k\). This last assertion is a root-checked elementary additional argument, separate from the independently signed reverse splice. Write \(v_{k+1}=x\) and \(q_i=\Pr(v_i\prec z)\). Every \(v_i\) is incomparable to \(z\): being below it contradicts the difference of predecessor sets, and being above it implies \(z<x\). On \(z\prec v_1\), exchanging the two labels is legal: \(D(v_1)\subseteq D(z)\) and every successor of \(z\) belongs to \(B\), waits for \(x\), hence was after \(v_1\). This gives \(q_1\ge1/2\). For adjacent labels in the chain with \(v_{k+1}\) included, the event \(v_i\prec z\prec v_{i+1}\) injects into \(v_{i+1}\prec z\) by exchanging \(z,v_{i+1}\). All prerequisites of \(v_{i+1}\) are in \(D(z)\) or are earlier chain labels, and every successor of \(z\) was after \(v_{i+1}\). Hence
\[
q_i=q_{i+1}+\Pr(v_i\prec z\prec v_{i+1})\le2q_{i+1}.
\]
If \(q_{k+1}=p<1/3\), choose the last fixed index \(i\) with \(q_i\ge1/3\). Then \(1/3\le q_i<2/3\), so \((v_i,z)\) is a fixed balanced pair. This is not a reduction of arbitrary posets to this true geometry, and does not treat \(p<1/3\) with arbitrary branching \(V\).
