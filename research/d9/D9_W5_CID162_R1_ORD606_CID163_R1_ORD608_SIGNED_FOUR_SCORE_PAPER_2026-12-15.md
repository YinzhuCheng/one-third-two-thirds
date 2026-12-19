# W5 ord606 与 ord608：W9/T79、W9/T111 共用的原四项纸笔证明

**两条数学证明及下面的另立整组比较均已独立审查。** 本文只冻结数学与历史原参考，不更改现役等级、目录统计或共用索引。所有量均按完整偏序上的原线性扩张计数。

## 1．两条原参考与论域

| 字段 | ord606 | ord608 |
|---|---|---|
| 唯一原别名 | cid162/r1 | cid163/r1 |
| 零基冻结入口（085） | records[161].rows[0] | records[162].rows[0] |
| 原族与 phase / mode | two_chain，0 / 0 | two_chain，0 / 0 |
| 完整物理前驱掩码 | (0,0,1,1,2,7,9,79) | (0,0,1,1,2,7,9,111) |
| 原字 | 01235467 | 01235467 |
| 原 colex | [[3,1],[7,1],[8,1],[11,1]] | [[3,1],[7,1],[8,1],[11,1]] |
| V315 历史一基绑定 | 137，held255 | 139，held255 |
| 旧有限核最小值（仅用于识别） | 325 | 148 |

规范键分别为
\[
\begin{aligned}
606:\ &\texttt{["two\_chain",[0,[0,1,2,3,5],[0,0,1,1,7,2,9,79],0]]},\\
608:\ &\texttt{["two\_chain",[0,[0,1,2,3,5],[0,0,1,1,7,2,9,95],0]]}.
\end{aligned}
\]
**608 的 95 是按原字重排 \(R,c\) 后的规范末掩码，不是物理掩码。** 物理标签仍为 T111，确实真等待 \(R\)，不等待 \(c\)。

历史单键及完整单别名组 SHA-256：
\[
\begin{array}{ll}
606 & \texttt{74a032f0d605990dc613647dd12e35b9d0affc55ea745fb118f98b57360cd013}\\
    & \texttt{e6150c73d48ff4e1e7ae96d648d7129969b0f3353570127b9a5068a9e6ce2b80}\\
608 & \texttt{4bc5b7b12768158059a43d46a757229416f10f2be2ca9e956d9fc406272c4f83}\\
    & \texttt{da089076b61745b652a8b74c2d4a911efb88a8edbb0f27f259a43d0edf6d9010}.
\end{array}
\]
两绑定为 V315 历史 \(\texttt{NEW\_NATIVE\_BINDS.json}\) 的 \(\texttt{q8_positive}\) 原分绑定，sweep149 原记录分别为 \(\texttt{[606,255,0,325]}\)、\(\texttt{[608,255,0,148]}\)，两条也在头八点的 independent59 历史核验证据中。下文不采用历史有限判号。

在 D9（每点至多九枚真不可比点）的完整 native 入口，保留原两链假设 \(P\setminus\uparrow a=\{b,c\}\) 与 \(K_c=P\setminus U_{\rm strict}(c)\) 的上述完整规范选择。每份数学论证中 \(<\) 表真偏序，\(\prec\) 表扩张先后。固定一条真实完整八点外词 \(E\)，令 \(z\) 为首个真 \(T\) 后继前的外点数，无后继时取全长。则原四项分满足
\[
\begin{aligned}
S_{606}(E)&\ge325+\sum_{j=1}^{z}(123-4\min(j,5)), &z&\le7,\\
S_{608}(E)&\ge148+\sum_{j=1}^{z}(123-4\min(j,5)), &z&\le8.
\end{aligned}
\]
两条都不需要 \(b\) 少数前提。主证明的最末孔分别有取等真模型。§4 比较添加真边的完整原组差，属于独立机制结论。

## 2．共同七点投影

### 1. 实名及截止

两键共用七点核心

\[
(a,b,u,v,c,R,W),\qquad D=(0,0,1,1,2,7,9).
\]

第八点分别满足

\[
D(T_{79})=\{a,b,u,v,W\},
\qquad
D(T_{111})=\{a,b,u,v,W,R\}.
\]

原分皆为

\[
\mathcal S=3([v\prec u]+[R\prec v]+[c\prec R]+[W\prec c])-4.
\tag{1}
\]

固定完整真实八点外词 \(E=e_1\cdots e_n\)。令 \(z\) 为首个真实 \(T\) 外后继之前的外点数，无后继时取 \(n\)。

T79 与核心 \(c,R\) 不可比，故 \(z\le7\)。T111 只与核心 \(c\) 不可比，故 \(z\le8\)。

将实名 \(T\) 插入七点外词

\[
F_j=e_1\cdots e_j\,T\,e_{j+1}\cdots e_n,
\quad 0\le j\le z.
\]

每份完整原词唯一决定 \(j\) 和该七点交织，反向也唯一。因此

\[
S(E)=\sum_{j=0}^{z}B(F_j).
\tag{2}
\]

这里的 \(B(F_j)\) 是该位置的全部实际补全分数，不作条件均匀化。

### 2. 真实首支持

七点外词首点必等待 \(c\) 或 \(W\)。

若首点为 \(T\)，由两种真实前驱直接成立。否则假定首外点都不等 \(c,W\)，它也不能等 \(T\)，真实前驱必包含于 \(a,b,u,v,R\)，完整掩码至多47。该点属于 \(K_c\)；按原字把 \(R,c\) 重排后的支持掩码仍不超过 47，故会在规范选择的末掩码 79 或 95 前抢先，矛盾。

固定 \(F_j\)，称首外点之前为早，其后为晚。令 \(y=h_W(F_j)\) 为首个真实 \(W\) 外后继前的外点数。

\(W\) 与七点核心中的 \(b,u,c,R\) 不可比，故 \(y\le5\)。又因为 \(T\) 真等 \(W\)，有

\[
\boxed{y\le\min(j,5).}
\tag{3}
\]

首支持还保证 \(c,W\) 不会同时晚出。

### 3. 早词矩与互斥支付

固定晚序 \(\sigma\)，将其余核心字母作全部合法早词。按早集合 \(I\) 的最大元递推

\[
N(I)=\sum_{q\in\max I}N(I-q),
\]

\[
H_{rs}(I)=
\sum_{q\in\max I}
\bigl(H_{rs}(I-q)+[q=s,r\in I-q]N(I-q)\bigr).
\]

再恢复跨早晚及晚序内部比较。承重矩如下，命中顺序沿式 (1)。

|晚序|词数|四项命中|原分|
|---|---:|---|---:|
|空|111|58,15,71,45|123|
|4|26|14,3,0,26|25|
|5|45|30,0,45,19|102|
|6|40|14,12,26,0|−4|
|25|10|10,0,10,4|32|
|36|9|0,9,6,0|9|
|45|15|10,0,15,15|60|
|54|15|10,0,0,15|15|
|56、65|20|10,0,20,0|10|
|145、154|3|分别为2,0,3,3及2,0,0,3|12、3|
|256、265、625|6|6,0,6,0|12|
|356、365|6|0,0,6,0|−6|
|536|6|0,6,6,0|12|
|2356、2365|3|0,0,3,0|−3|
|2536、3256、3265、3625|3|各有两项全命中|6|

真实同孔分裂照常保留。

#### \(R\) 早出

\(a,b,u\) 必早出。若 \(c\) 晚，则 \(W\) 必早，每处得25。若 \(W\) 晚，\(c\) 必早，早 \(v\) 每孔损失4，晚 \(v\) 每对位置得9。

因此只调用一次全早基项，得

\[
B_{R\text{早}}\ge123-4y.
\tag{4}
\]

#### \(R,c\) 均晚

此时 \(W,v\) 早出。若 \(u\) 晚，每份词均命中 \(v\prec u,W\prec c\)，单词至少得2。

若 \(u\) 早出，分别使用 `45,54,145,154`，全部正。此分支无需动用其他组的供体。

#### \(R\) 晚、\(c\) 早、\(u\) 早

固定真实 \(R\) 孔。早 \(W\) 提供102。晚 \(W\)、早 \(v\) 每孔得10。

晚 \(v\) 仅在 \(v\prec R,\ v\prec W\) 时损失6。设恢复 \(R\) 后的晚 \(W\) 孔数为 \(m\le y+1\le6\)。第 \(i\) 孔至多对应 \(i\) 个不利 \(v\) 孔，包含同孔合法顺序。

本组至少有

\[
102+10m-6\binom{m+1}{2}\ge36.
\tag{5}
\]

#### \(R\) 晚、\(c\) 早、\(u\) 晚

再固定 \(u\) 的实际位置。早 \(W\) 提供32。晚 \(W\)、早 \(v\) 每孔得12。

晚 \(v\) 只有 \(u\prec v\prec R\) 且 \(v\prec W\) 时损失3。仅计 \(u\) 后的 \(W\) 孔，其数 \(m\le y+1\le6\)，因为插入 \(u\) 所新增的、位于 \(u\) 前的一孔不在此组。

所得至少为

\[
32+12m-3\binom{m+1}{2}\ge32.
\tag{6}
\]

各固定余词组互斥。T111 额外要求 \(R<T\)，所以固定 \(R\) 孔时只取 \(T\) 前的真实合法位置；式 (5)、(6) 恢复 \(W,v\) 并不改变 \(R<T\)。

联合上述各块，

\[
\boxed{B(F_j)\ge123-4\min(j,5).}
\tag{7}
\]

### 4. 两种 \(F_0\) 分别处理

T79 首出时，\(a,b,u,v,W\) 均早，\(c,R\) 可晚。保留所有原八点都在 \(E\) 之前出现的裸核心子集。

其晚序为

\[
\varnothing,\ 4,\ 5,\ 45,\ 54.
\]

相应矩相加得到

\[
N_{79}=111+26+45+15+15=212,
\]

\[
H_{79}=(122,18,131,120),
\qquad
S_{79}^{\rm bare}=123+25+102+60+15=325.
\]

T111 首出时，\(R\) 也必须早出。裸核心只剩空晚序与 `4`，故

\[
N_{111}=111+26=137,
\]

\[
H_{111}=(72,18,71,71),
\qquad S_{111}^{\rm bare}=123+25=148.
\]

两边都把各自裸核心的晚队列放在 \(T\) 后、首真实 \(E\) 点前的第一真孔（\(E=\varnothing\) 则为末孔），恢复完整早词矩。全早原子已全部用在这批中；其余补全都属于非负的早 \(W\) 晚 \(c\) 或晚 \(R\) 分支，没有划出某个负原子的一部分。故 \(F_0\) 下界分别为 325、148，不能再叠加式 (7) 的 123。

代回式 (2)，即得本卷结论。完整位置下界如下。

| \(z\) |0|1|2|3|4|5|6|7|8|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|606，T79|325|444|559|670|777|880|983|1086|越D9|
|608，T111|148|267|382|493|600|703|806|909|1012|

两个裸核心常数均恢复了历史有限核的实际最低界。

---

## 3．共同样本和最末孔取等

追加

\[
(63,63,63,63,3903,8063).
\]

两模型均宽度恰五、最大不可比度九，首四外点互不可比，24条完整外词同型。

| \(j\) | \(h_W(F_j)\) |T79词数|T79原分|T111词数|T111原分|
|---:|---:|---:|---:|---:|---:|
|0|0|212|325|137|148|
|1|1|151|119|151|119|
|2|2|191|115|191|115|
|3|3|231|111|231|111|
|4|4|271|107|271|107|
|5|5|311|103|311|103|
|6|5|311|103|311|103|
|合计|—|1678|983|1603|806|

四项命中分别为

\[
H_{79}=(750,348,1077,390),
\qquad H_{111}=(700,348,1017,341).
\]

\(b\prec a\) 分别为579及558份，均不满足少数。这些样本用于校准不附加少数条件的证明。

再追加真正的后续外点，可以分别达到不同末孔：

- T79 追加完整掩码16255，得到 \(z=7\)，每外词1989份、原分1086。
- T111 继续追加16255、32639，得到 \(z=8\)，每外词2225份、原分1012。

两者仍为宽五、最大不可比度九。新增的外点等待 \(W\)，不等待 \(T\)，因而 \(h_W\) 保持五，\(z\) 继续增长。

## 4．新增 \(R<T\) 的严格整组比较

这一节独立于前面的两键证明。

设两模型只相差新增 \(R<T\) 及必要传递闭包。固定共同真实外词 \(E\)，则 T111 的原词正好等于 T79 原词中满足 \(R\prec T\) 的部分。需要核算的是被删除的 \(T\prec R\) 部分；两模型的真实外词必须相同且合法。

单词 `01234675` 的确属于被删集合，原分为 −1。因此逐词正性不成立。

### 1. 固定被删组

仍按 T79 的 \(F_j\) 分组。设 \(\rho\) 为 E 中首个真实 \(R\) 外后继之前的外点数，无后继时取全长。

被删除补全要求 \(R\) 位于 \(T\) 之后。由于 \(T\) 已等完 \(D(R)=\{a,b,u\}\)，\(T\) 后的候选 \(R\) 孔只受它的真外后继截止控制。因此只有

\[
0\le j\le\min(z,\rho)
\]

可能有贡献。固定这样的 \(j\)，被删组的真实 \(R\) 孔数为 \(\rho+1-j\)，含同一原孔中的 \(TR\) 次序。

在每个固定 \(R\) 孔内，\(R\) 都晚出。

- \(c\) 晚时，沿用第二节对应正组，全部非负。
- \(c\) 早、\(u\) 晚时，沿用式 (6)，非负。
- \(c,u\) 都早时，实际 \(W<T<R\)，故 \(R\) 不再分裂 \(W\) 可用孔。真实晚 \(W\) 孔数恰为 \(y_j\le5\)。

最后这组由早 \(W\) 提供102，每个晚 \(W\) 的早 \(v\) 贡献10。晚 \(v\) 不利项至多有 \(\binom{y_j+1}{2}\) 份，每份损失6。故每个被删的固定 \(R\) 孔至少贡献

\[
102+10y_j-6\binom{y_j+1}{2}\ge62.
\tag{8}
\]

所有供体都留在 \(T\prec R\) 的被删除集合中，没有借用任何 T111 保留下来的词。

### 2. \(j=0\) 的严格保留

\(T\) 首出时 \(W,u,v,b\) 都早。\(R\) 紧后第一孔的裸核心被删组含 `5,45,54` 三个晚序，原分合计

\[
102+60+15=177.
\]

其他被删 \(R\) 孔至少各有102。因而进一步有

\[
\boxed{
S_{79}(E)-S_{111}(E)
\ge177+102\rho+
\sum_{j=1}^{\min(z,\rho)}
(\rho+1-j)
\left(102+10y_j-6\binom{y_j+1}{2}\right).
}
\]

右侧各括号至少62。特别得到严格差值下界177。

共同六外点样本中 \(\rho=0\)，恰好取等。具体删除75份原词，四项命中 \((50,0,60,49)\)，总分177。

### 3. 规范95样本复核

追加

\[
(95,95,95,1919,4095).
\]

|模型|每外词数|四项命中|原分|\(b\prec a\)|
|---|---:|---|---:|---:|
|T79|1511|924,78,1270,687|2833|486|
|T111|986|574,78,760,422|1558|321|

两者满足少数。删除525词，命中 \((350,0,510,265)\)，总分1275。

有一项宽度细节需要区分。原95样本的 T79 宽度五、最大不可比度七，T111 宽度四、最大不可比度六，均属于宽度至多五的有效域。

若要求两边恰好宽五，在两模型末端同时追加五枚彼此不可比、完整掩码均为8191的外点。已独立核实两边宽度均为五，最大不可比度仍分别为七、六。固定每条新的完整外词后，原补全数、命中及分差全部不变。

---

## The true H47 exterior branch: two exact cid301 references, ord1033 and ord1034

Keep the full original phase/mode \(0/0\) \(\mathtt{two\_chain}\) entrance, the actual weak-upset private chain \(P\setminus\uparrow a=\{b,c\}\), and the actual complete \(K_c=P\setminus U_{\rm strict}(c)\). The true nine physical names \((a,b,u,v,c,R,S,H,T)\) have complete masks \((0,0,1,1,2,7,9,47,111)\). The separate singleton references \(\mathtt{records[300].rows[0]}\), flat 1032, ordinal 1033, and \(\mathtt{records[300].rows[1]}\), flat 1033, ordinal 1034, have respective original words \(\mathtt{012354678}\), \(\mathtt{012354687}\), each with original natural physical colex \(\mathtt{[[8,1],[11,1]]}\). Both put \(u<v<R<c<S\) in the reference. The four genuine incomparable inversions define the fixed replacement
\[
Q=\delta(vu)+\delta(Rv)+\delta(cR)+\delta(Sc),\qquad \delta(xy)=3[x\prec y]-1.
\]
The stored two-term score \(\delta(cR)+\delta(Sc)\) is **not** asserted positive. The bound here is \(Q_E\ge92\) for every complete genuine eight-head exterior word \(E\), with original multiplicities. The ambient D9 bound suffices and no \(b\)-minority hypothesis is needed.

**Two actual partitions, no renaming.** Retain the seven-head \((a,b,u,v,c,R,S)\) plus the true \(T\) as an eight-name ideal; it is not the original first eight names in the canonical comparison. \(H47\) stays in the full genuine exterior \(E\). Partition its original extensions by the actual insertion of \(T\) into that \(E\), to get an induced exterior word \(F_j\) for the seven-head with \(j\) old exterior names before \(T\). There is one such genuine word per permissible slot \(j=0,\ldots,z\): all strict predecessors of \(T\) lie in the seven-head, so its outside successors only truncate the terminal end. \(T\) is already incomparable with \(c\) in the retained eight-head, so \(z\le8\) by D9, counting the actual missing \(H\) among the exterior labels. Keep the real seven-head constraints and \(T\) throughout; do not recompute the canonical entrance on either projection.

- **\(T\) first.** The true \(T111\) forces \(a,b,u,v,R,S\) early. Its full-early moment is 123, and \(c\parallel T\) gives at least the first actual late \(c\) place of price 25. Thus the \(j=0\) group gives at least 148.
- **First exterior truly follows \(c\) or \(S\), \(j>0\).** Use the previously proved [local true-pocket count for T111](https://github.com/YinzhuCheng/one-third-two-thirds/blob/09f26afb72b8af6f586b08caa942566d478d763c/research/d9/D9_W5_CID162_R1_ORD606_CID163_R1_ORD608_SIGNED_FOUR_SCORE_PAPER_2026-12-15.md#L109-L179), which only reads the genuine seven-head, private chain, first-\(c/S\) gate and actual windows. Here \(T\) still truly waits for \(S,R\); in particular \(h_S\le\min(j,5)\) in \(F_j\). The proof applies to the **same** seven-head exterior word and gives at least \(123-4\min(j,5)\). This is not a claim that every first exterior in the new nine-head continuation follows \(c\) or \(S\).
- **Real extra gate, first exterior misses both \(c,S\) and comes before \(T\).** It can be the retained exterior point \(H\) itself. Any other such first point cannot have a predecessor in the seven-head exterior, and its complete predecessors lie in \(\{a,b,u,v,R\}\), so its full mask is at most 47. If \(<47\), then after the actual fixed first seven it would be available in the full original \(K_c\) and strictly precede the actual eighth \(H47\), contradicting the native lexicographic choice. Thus all these first points really have the exact predecessor set of \(H47\). Then \(a,b,u,v,R\) are early, so only \(c,S\) can be late.

In that extra gate put \(m=h_c\le4,\ y=h_S\le\min(j,5)\) in the real \(F_j\). The fixed seven-head suffixes \(\varnothing,c,S,cS,Sc\) have respective \((N,Q)\) \((111,123),(26,25),(40,-4),(11,-23),(11,10)\). They are obtained by listing the actual early ideal extensions and adding the four comparison hits with their fixed late order. The two legal orders in a shared hole are distinct, and one of them counts \(S\prec c\). The whole group is therefore
\[
B=123+25m-4y-23(my+\min(m,y))+33\sum_{i=1}^m\min(y,i).
\]
For \(m\ge y\), \(B\ge123+\tfrac{29}2y-\tfrac{13}2y^2\ge77\), since \(0\le y\le4\) there. For \(m\le y\), \(B=123-4y+(\tfrac{37}2-23y)m+\tfrac{33}2m^2\); the continuous quadratic minimum is greater than \(25\) for integer \(0\le y\le4\), and greater than \(-39\) at \(y=5\) (for \(y=0\) use \(m=0\)). Thus actual \(j=1,\ldots,4\) contribute at least 25 each and actual \(j>4\) at least \(-39\) each. If \(z\le4\) there is no debt; otherwise the true first four can pay at most four later debts with the independent first-\(T\) group, giving \(148+4\cdot25-4\cdot39=92\). No payment mixes different actual outer \(E\)'s.

**True controls.** Append the chain of full physical masks \((175,687,1727,3775)\); its true eight-head exterior is the physical \(H\) followed by the chain. It has actual width three and maximum degree nine. Its six genuine \(T\)-layers indexed \(0,\ldots,5\) have \((N,\text{old two-term score},Q)\) respectively \((215,230,223),(310,250,236),(405,237,216),(500,191,163),(514,64,35),(587,-4,-38)\). Its complete law is \((N,\text{old score},Q,N(ba))=(2531,968,835,762)\); it is strict \(b\)-minority despite the last genuine negative layer. For another actual strict-minority check append just mask 31 to the frozen nine-head. The complete law is \((1318,1171,1079,430)\), while the actual eight-head exterior \((H,e)\) gives \((649,469,443,201)\). The latter model has width three and maximum degree seven. Appending four (five) distinct incomparable common successors of all ten points with complete mask 1023 gives actual width four (five), keeps the local counts for each fixed terminal order and scales all complete-law counts by \(4!\) (\(5!\)). These controls and fixed head counts were independently reproduced by actual ideal counting. This paper calculation does not retest or count any old certificate flags.

## The true seven-head W9/R7 price for one lone T175 reference and two parallel H47 aliases

Retain the genuine seven-name lower ideal \((a,b,u,v,c,R,S)\) with complete masks \((0,0,1,1,2,7,9)\); here \(S\) is the W9 of the main paper. Work in the original phase/mode \(0/0\) \(\mathtt{two\_chain}\) domain with full actual \(K_c=P\setminus U_{\rm strict}(c)\) and the original weak-upset private chain \(P\setminus\uparrow a=\{b,c\}\). Keep both genuine remaining head names as part of the actual seven-head exterior word \(E\). The score is \(J=2\delta(vu)+\delta(cR)\), \(\delta(xy)=3[x\prec y]-1\), and the result is **\(J_E\ge93\)** for every such complete genuine \(E\).

* **Original-price case:** ord1035/cid302 r1 is frozen \(\mathtt{records[301].rows[0]}\), flat 1034, sole \(\mathtt{012354678}\) with physical natural colex \(\mathtt{[[3,2],[8,1]]}\). The nine-head ends in real masks \(47,175\), the latter waiting for the former. Thus \(J\) is exactly the recorded price.
* **Lawful alternate case:** ord1021/1023, cid296 r1/r3, are **one complete normalized key with two aliases** \(\mathtt{records[295].rows[0]}\)/\(\mathtt{[2]}\), flats 1020/1022, words \(\mathtt{012354678}\)/\(\mathtt{012354687}\), colex \(\mathtt{[[3,2],[8,1],[14,1],[17,1]]}\)/\(\mathtt{[[3,2],[8,1],[16,1],[17,1]]}\), physical final masks \(47,47\). The two 47 points are genuine different and incomparable exterior labels. Both original words rank \(u<v\) and \(R<c\), each an actual incomparable pair, so \(vu,cR\) are legitimate fixed reverse comparisons. The other terms in the two stored scores are **not** asserted positive.

**True first-gate argument.** A genuine first exterior which misses both \(c,S\) has no exterior predecessor, so its complete predecessor set lies in \(\{a,b,u,v,R\}\), with mask at most 47. It lies in actual \(K_c\). If it is not the physical original eighth point itself and has true mask below 47, it is available immediately after the fixed true seven-head and preempts that actual eighth 47. Hence the priority gates are first \(c\), first \(S\) while missing \(c\), or exact full 47 while missing both. The original 47 labels themselves properly enter the third gate. No assumption that the last roof follows \(S\) is used.

**Fixed short moments, pay only in the same \(E\).** An actual early-head mask is written in the physical numbering of the genuine seven-head, not as a hypothetical first-support vector. The score for any fixed late-head order (including its true same-hole order) comes from listing available names in the early ideal, appending that prescribed late sequence, and adding the \(2vu+cR\) hit weights before the \(-3\) per word. In the first-\(c\) gate, \(a,b,c\) really are early. The full possible fixed late orders and corresponding sums are:

| Actual early mask | Actual late-head order(s) and respective \(J\) |
|---:|---|
| 19 | \(uvRS,uvSR,uRvS:0\); \(vuRS,vuSR,vSuR:18\) |
| 23 | \(vRS,vSR,RvS:0\) |
| 27 | \(uRS,uSR,SuR:36\) |
| 31 | \(RS,SR:60\) |
| 55 | \(vS:-9\), in 9 early words |
| 63 | \(S:42\) |
| 91 | \(uR:60\) |
| 95 | \(R:180\) |
| 127 | empty late order: \(228\), in 111 words |

Only the actual 55 with \(v,S\) late can owe. Since \(S9\) truly waits for \(v\), the sole possible same-hole order is \(v\prec S\). Both \(v,S\) have four genuine incomparables within the physical seven-head (the other comparable members differ), so their actual positive windows each have length at most five. There are at most \(\sum_{i=1}^{5}i=15\) genuine paired layouts with \(v\prec S\), with the shared-hole order counted only once. The all-early score \(228\) pays \(15\cdot9\) within the same \(E\), leaving at least \(93\). For first \(S\) missing \(c\), the possible genuine early ideals \(73,75,77,79,91,95,111,127\) have respective minimum scores \(3,12,3,15,60,180,6,228\) over their fixed true late orders. The full-early arrangement is genuinely available, so this gate gives at least 228.

In the exact-47 gate \(a,b,u,v,R\) really are early, and only \(c,S\) may be late. Put \(m=h_c\le4,\ y=h_S\le5\) from their actual incomparable degrees. The respective fixed moments for zero, \(c\) only, \(S\) only, and the two actual double-late orders are \(228,6,42,-9,-9\). Now \(c,S\) really are incomparable; both named shared-hole orders occur and the double-late total is \(my+\min(m,y)\). Thus
\[
J_E=228+6m+42y-9(my+\min(m,y))
 \ge 228-3m+(42-9m)y\ge216.
\]
This exhausts all genuine \(E\)'s under D9 without requiring \(b\)-minority or an exact-width cap.

**Actual strict-minority checks.** The fixed original full-law tuples \((N,N(vu),N(cR),N(ba);J)\) are \((309,138,123,96;270)\) for the real bare T175 and \((618,276,246,192;540)\) for the real bare parallel 47 pair. Both genuinely satisfy strict \(b\)-minority. Four or five distinct incomparable common successors of all nine true points, each of complete mask \(511\), give genuine exact width four or five and preserve the rule and fixed earlier fibre sizes, while the total full-law counts scale by \(4!\) or \(5!\). This covers each indicated complete original group, not other near-neighbor \(S9\) entrances.
