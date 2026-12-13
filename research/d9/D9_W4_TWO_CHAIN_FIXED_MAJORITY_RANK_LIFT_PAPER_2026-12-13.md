# 宽四双链：将固定原多数比较变成同一真尾秩的线性增量

沿用已核的 Fathi v22 two_chain 实际入口。原偏序 \(P\) 的两个真极小元是 \(a,b\)，\(P\setminus\uparrow a=\{b<c\}\)，所以严格 \(D_P(c)=\{b\}\)。令 \(K=P\setminus U_P(c)\)（严格后继），实际核心 \(Q\) 是真实 \(K\) 的理想前缀，因而 \(D_Q(y)=D_P(y)\) 对 \(y\in Q\) 成立。所有 \(K\setminus Q\) 的真尾点必须保留。原 D9 给 \(|K|\le11\)，而真终端才可取 \(K=Q\)。

固定原候选多数参考 \(T\)，及一枚真 \(y\in Q\setminus\{a,b,c\}\)，原参考中 \(y<_T c\)。在 \(T\) 中选出 \(y\) 前的真实实名 \(z\in Q\)，但不取 \(a,b,c\) 或任何已在 \(D_Q(y)\) 的标签；这些 \(z\) 与 \(y\) 真不可比，因为原 \(T\) 尊重全部真偏序关系。选标及其每条比较在看任何原扩张或余词前固定。若无平衡对，则 \(P_P(z<y)>2/3\) 对每个选出的 \(z\) 成立，而 \(P_P(c<y)<1/3\)。

## 1. 共同真槽规律

删去 \(b,c\)，固定同一条**完整真实余词** \(\tau\)，保留所有已见、未见的 \(K\) 名及其完整外部。让 \(n,m\) 分别为 \(b,c\) 至首个真保留后继的槽数，\(r\) 为此词中 \(y\) 的 1 基秩。因为 \(b<c\) 且外部全是 \(c\) 后继，
\[
 n\le m\le |K|-1\le M.
\]
对原 D9 的任意合法延展取 \(M=10\)；mode1 若确有真 \(Q=K\)，可取更小的 \(M=|Q|-1\)。\(c\) 的第 \(k\) 槽真实回插数是 \(\min(n,k+1)\)，同隙保留唯一真方向 \(b<c\)，因此
\[
Z_\tau=n(2m-n+1)/2 .
\]
所有条件概率最终都按此真实回插权求平均。在固定余词上，候选标签 \(z\) 相对 \(y\) 的比较不随 \(b,c\) 回插而变；其加权平均就是**完整原偏序**的比较概率。

## 2. 当 \(b<_P y\)：一枚真 \(b\) 后继收两笔秩收益，但只用一次

记 \(d=|D_Q(y)|\)，\(j=|\{w\in D_Q(y): b<_P w\}|\)。将原参考中选出的额外 \(z\) 分成两组 \(X,Y\)：\(X\) 不是 \(b\) 的严格后继、\(Y\) 是。对固定真实余词，\(t\) 和 \(s\) 分别数这两组实际排在 \(y\) 前的实名。

删去 \(b\) 后，\(d-1\) 枚真前驱和额外 \(t+s\) 个真先行名都留在此词，故 \(r\ge d+t+s\)。而真正的 \(j+s\) 枚 \(b\) 后继都已出现在 \(y\) 前，首个 \(b\) 后继至迟在秩 \(r-j-s\)，故 \(n\le r-j-s\)（无这些后继时用 \(b<y\) 给 \(n\le r\)）。这同时使用“多出一个前位”和“更早开始限制 \(b\)”；两者来自同一个 \(\tau\) 的同一个真 \(z\)。

若 \(r\ge m\)，则 \(c<y\) 在该余词所有回插中恒真。否则 \(n\le r<m\)，有
\[
P(c<y\mid\tau)=\frac{2r-n+1}{2m-n+1}
\ge\frac{r+j+s+1}{2M-r+j+s+1}.
\]
比值在 \(n\) 减少、\(M\) 减少或 \(r\) 增加时不减；第一步把 \(n\) 放大到 \(r-j-s\)，把 \(m\) 放大到 \(M\)。置 \(A=d+j+1,\ B=2M-d+j+1\)，再代入 \(r\ge d+t+s\)，得到
\[
P(c<y\mid\tau)\ \ge\ \frac{A+t+2s}{B-t}
\ \ge\ \frac AB+t\frac{A+B}{B(B-1)}+s\frac2B .
\]
这里 \(d+t+s\le |K|-2\le M-1\)（互异实名、全在 \(K\)），故分母为正，且在前一支 \(r\ge m\) 时右侧也至多 1。第二个不等式将 \(t\) 变化的首个差分作为后续差分下界，另用 \(2s/(B-t)\ge2s/B\)。

由真实权平均，得到一条用**同一固定比较**的线性守卫：
\[
 \boxed{ P_P(c<y)\ge \frac AB+
 \frac{A+B}{B(B-1)}\sum_{z\in X}P_P(z<y)+
 \frac2B\sum_{z\in Y}P_P(z<y). }
\]
所以只要将两个和以各自 \((2/3)\cdot\)人数代入后达到 \(1/3\)，原无平衡反设即矛盾。没有额外标签时，它正退化为上一轮 \(2d+j\ge M-1\) 的真秩门。\(b\) 后继即使**不是** \(y\) 的前驱，也能在它确实先于 \(y\) 的原词里带来增益，且不需要它的前驱集合和 \(y\) 嵌套。

## 3. 当 \(b\parallel_P y\)：同一公式的三角基准

记 \(d=|D_Q(y)|\)、\(r_0=d+1\)，令 \(q\) 为所选额外标签实际先于 \(y\) 的数。二枚被删点都不是 \(y\) 的前驱，故 \(r\ge r_0+q\)。在同一真实 \(m\) 槽范围上，权 \(\min(n,k+1)\) 对三角参考权 \(k+1\) 的比值随 \(k\) 不增。对事件 \(k<r\)，以三角权作为基准，两个同向单调函数（比值和该事件指示）具有非负协方差；故真实分布的前缀质量不小于三角分布。若 \(r\ge m\) 仍为 1。因而
\[
P_P(c<y)\ge
 \frac{r_0(r_0+1)+(2r_0+2)\sum_z P_P(z<y)}{M(M+1)} .
\]
证明中先用 \(r(r+1)/[m(m+1)]\) 比较同一支持，继以 \(r_0+q\le |K|-2\le M-1\) 放宽，再用 \(q(q-1)\ge0\) 线性化。仍是固定原比较，不需要真实 \(Q=K\)；只是本来源账中通过这版较粗阈值的两个新键恰好是真终端。

## 4. 源筛选和审核边界

Fathi v22 原文件 `two_chain/length_two_certificates.json` SHA-256 `7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83`。真实暴露宽度至多 4，使用同一 \((0,\mathrm{pos}_T(0..4),p_T,\mathrm{mode})\) 键，重建 1369 规范键／1618 别名。扣除旧 60、上一轮 51 与上一份 55（保持真终端／非终端条件分别扣除）。本轮所有可选的 \(z\) 均纳入（增加它们不弱化界），\(y\) 先试 \(b<y\) 的 §2，再试 \(b\parallel y\) 的 §3，各取原 \(T\) 最早满足者。跨同键的所有原别名，真假分类一致。没有调用原有限评分器或读取旧分数值。

| 本轮新档 | 规范键／别名 | 实际核心大小 | 规范排序紧致 JSON 一键一 LF，SHA-256 |
|---|---:|---|---|
| 真终端 §2 | 10／16 | 9:10 | `86589e8b9efd9fb031eff43f9909e30445b6f7121d1091be49a9ba709fe22dfc` |
| mode0 §2 | 28／32 | 7:11, 8:17 | `fdb934ff4e146485ff9d2327817d7c2ac0165a0bd265ec9e3a53460184409fec` |
| 真终端 §3 | 2／2 | 7:2 | `6b714efc9cb47efbffbfd8e5c5be98c40e67ba893c6834c0471b475236c0ee00` |
| 新并集 | 40／50 | 7:13, 8:17, 9:10 | `0b82acf3d0ba0e60a12b14b3647431c96d320277c325af7e1201537682b17a10` |

代入固定过线阈值后的保守概率下界分别为 \(32/91,\ 158/459,\ 26/63\)，都严格高于 \(1/3\)。§2 的 mode0 细分 \((d,j,|X|,|Y|)=(3,0,1,1),(4,0,1,0),(4,0,0,1),(3,1,2,0)\) 各为 12,8,7,1 键。这显示真正增量不是四前驱形状单独带来的：前面的**固定且互不可比**名也参与回填。两条都是同一原密度下的统一纸笔不等式，无承重的完整窗型、外序或原评分核。

独立数学复核确认同一真实回插分布及两项线性放缩；独立原条目复播确认 40 键及 50 原别名与此前的 166 键均无交。two_chain 已入账 \(206/1369\)，其中真终端尚余 55，非终端尚余 1108。

## 扩展：宽四双链：\(b\parallel y\) 时保留实名 \(b\) 后继的真槽帽

沿用 Fathi v22 two_chain 实际入口：原偏序 \(P\) 的真极小元为 \(a,b\)，且真实私人理想 \(P\setminus\uparrow a=\{b<c\}\)，故 \(D_P(c)=\{b\}\)。记 \(K=P\setminus U_P(c)\)，其中 \(U_P\) 为严格后继；D9 给 \(|K|\le11\)。原已见核心 \(Q\) 是 \(K\) 的理想前缀，故其严格前驱掩码记录原真前驱。取完整原固定参考 \(T\)，固定真 \(y\in Q\setminus\{a,b,c\}\)，满足 \(b\parallel_P y\) 及 \(y<_T c\)；它也与 \(c\) 真不可比。记 \(d=|D_Q(y)|\)，\(r_0=d+1\)。以下统一允许任何已定真界 \(M\ge |K|-1\)：全 D9 原续支取 \(M=10\)，只有实际终端 \(Q=K\) 才可取 \(M=|Q|-1\)。

### 1. 同一真实余词上的截断回插律

删真 \(b,c\) 后保留一条完整原余词 \(\tau\)，包含所有真 \(K\setminus Q\) 尾部和全部真外点。令 \(n,m\) 是 \(b,c\) 相对真正保留后继的可插槽数，槽从 0 数；\(r\) 是 \(y\) 的实际 1 基秩。则 \(n\le m\le M\)，真实 \(c\) 槽 \(u\) 有 \(\min(n,u+1)\) 个 \(b\) 回法；同隙只有真实 \(b<c\)。余词按完全相同的原完成质量 \(Z_\tau=n(2m-n+1)/2\) 加权，不能另取均匀。

设已经知道 \(\ell\) 个不同真实名 \(b\) 后继留在 \(K\setminus\{b,c\}\)。这些点**不必**全排在 \(y\) 前，甚至在固定参考中排于 \(y\) 后也可用于以下帽。到第一个已知真 \(b\) 后继或第一个 \(K\) 外点，至多先遇到 \(|K|-2-\ell\) 个其他标记；每个 \(K\) 外点是真 \(c\) 后继，因而也是真 \(b\) 后继。故
\[
 n\le |K|-1-\ell\le M-\ell.
\]
当 \(\ell=0\) 用 \(n\le m\)。这不把同一实名计两次，也不把已删真 \(c\) 计进 \(\ell\)。

为任意 \(N\ge n\), \(N\le M\)，定义 \(G_{N,M}(x)\) 为 0 至 \(M\) 的截断槽 CDF，在整数 \(x\) 满足
\[
G_{N,M}(x)=\frac{\sum_{u=0}^{x-1}\min(N,u+1)}{N(2M-N+1)/2}.
\]
固定 \(n\) 延长右侧支持从 \(m\) 到 \(M\)，前缀 CDF 只会下降。再把 \(n\) 提为 \(N\)，旧对新权重比 \(\min(n,u+1)/\min(N,u+1)\) 随 \(u\) 不增，故旧前缀质量不小于新（对同一支持使用单调协方差）；二者也涵盖原 \(r\ge m\) 时真实成功率为 1 的情形。因此在每条实际 \(\tau\) 上，只要 \(x\le r\)，都有 \(P(c<y\mid\tau)\ge G_{N,M}(x)\)。

### 2. 前置真 \(b\) 后继：条件联合帽

固定 \(k\ge1\) 个真实额外 \(b<z\)，各 \(z\in Q\setminus\{c,y\}\)，且在参考中 \(z<_T y\)。这些 \(z\) 全部与 \(y\) 真不可比：若是真前驱则会推出 \(b<y\)，若是真后继则不合固定参考。用这 \(k\) 个真人作第 1 节的帽，即 \(N=M-k\)。因 \(d\) 个真前驱与 \(k\) 个此类实名互不相同、全在 \(K\setminus\{b,c,y\}\)，有 \(r_0+k\le M-1\)，特别 \(N\ge r_0+1\)。因此基准概率帽
\[
 L=G_{N,M}(r_0)=\frac{(d+1)(d+2)}{N(2M-N+1)}
\]
在每条真余词均成立。

在同一 \(\tau\) 中，设这些 \(z\) 里有 \(s\) 个真在 \(y\) 前。若 \(s>0\)，则 \(r\ge r_0+s\)，首个实际 \(b\) 后继的秩至多 \(r-s\)，即 \(n\le r-s\)。在 \(r<m\) 时，分别用该真上界及 \(m\le M\) 得
\[
 P(c<y\mid\tau)=\frac{2r-n+1}{2m-n+1}
 \ge\frac{r+s+1}{2M-r+s+1}\ge \frac{A+2s}{B},
 \qquad A=d+2,\quad B=2M-d.
\]
当 \(r\ge m\)，最后的分式仍不超过 1。另 \(L\le A/B\)：函数 \(n(2M-n+1)\) 在 \(n\le M\) 不减，把 \(N\) 下换成 \(r_0\) 即得。故**逐同一原余词**
\[
 P(c<y\mid\tau)\ge L+(A/B-L)[s>0]+2s/B.
\]
在无平衡反设下，每个选定 \(z<_T y\) 给 \(P_P(z<y)>2/3\)；同一个真实平均有 \(Es>2k/3\) 以及 \(P(s>0)\ge Es/k>2/3\)。两种收益系数皆非负，因而
\[
 P_P(c<y)\ge \frac{L+2(A+2k)/B}{3}.
\]
如果右侧达到 \(1/3\)，便与固定原 \(y<_T c\) 矛盾。

对 \(M=10\)，可过线三档 \((d,k)=(3,1),(2,2),(1,3)\) 分别给 \(463/1377,\ 235/702,\ 313/931\)。第二和第三档是真定理，但本次剩余原库没有满足其条件的键。

### 3. 后置真 \(b\) 后继也能供共同帽：凸秩插值

用所有**已知**的、留于 \(Q\) 从而留于 \(K\) 的严格真 \(b\) 后继，但排除真 \(c\)；计数 \(\ell\)，并设 \(N=M-\ell\)。另取 \(j\) 个固定真实额外 \(z<_T y\)，均不是真 \(y\) 前驱，也不含 \(a,b,c\)。这 \(j\) 个秩见证可以不是 \(b\) 后继。若有 \(q\) 个真在 \(\tau\) 中早于 \(y\)，则 \(r\ge r_0+q\)。这里 \(r_0+q\le |K|-2\le M-1\)，因为那些额外名和 \(d\) 个真前驱互异并均保留在真 \(K\) 中。

在 \(0,\dots,M\) 上 \(G_{N,M}\) 的相邻差分正比于 \(\min(N,x+1)\)，非减，故其逐相邻整数线性插值是凸函数；不将其越过 \(M\) 后作平坦延伸。于是 Jensen 在同一个真实余词权下给
\[
 P_P(c<y)\ge E G_{N,M}(r_0+q)\ge G_{N,M}^{\rm lin}(r_0+Eq)
 \ge G_{N,M}^{\rm lin}(r_0+2j/3).
\]
最后一步又只用既定原多数比较。新捕获的真终端档有 \(M=7,\ell=2,d=2,j=1\)，故 \(N=5,r_0=3\)，插值于 \(G(3)=12/50,\ G(4)=20/50\) 得 \(26/75>1/3\)。在这些新键里两个 \(b\) 后继都不在 \(y\) 前参考段；前置比较的真实秩来源与后置截止来源本就不同，各自只付一次。

### 4. 原库的精确增量

使用原 `two_chain/length_two_certificates.json`，SHA-256 `7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83`。只筛真实暴露宽度至多 4，与既有 \((0,\mathrm{pos}_T(0..4),p_T,\mathrm{mode})\) 合并方式相同，1369 规范键／1618 别名。独立排除已收 60 + 51 + 55 + 40 = 206 键，不读取原有限评分。余库中第 2 节先判（各 \(y\) 用全部真实前置 \(b\) 后继）；再判第 3 节（全部真实 \(b\) 后继给 \(\ell\)，排真 \(c\)；额外先行实名给 \(j\)）。两个选择均取首个合格参考位置中的实际 \(y\)，不随余词变。真假跨所有原别名一致。

- 第 2 节剩余候选 \((M,d,k)\) 的原见证只有 \((10,1,1):2,(10,2,1):9,(10,3,1):7\)；真终端余库没有一枚 \(b\) 真后继在这样的 \(y\) 前。全新正例均来自 \((10,3,1)\)。
- 第 3 节扣掉第 2 节后，额外的新档全部为真实终端、核心大小 8；只用上面的全帽 Jensen 分支，就已得到同一批键，无需拿第 2 节公式再次计账。

| 门 | 规范键／原别名 | 原零基 (记录, 参考) 全别名 | 规范排序紧致 JSON 一键一 LF 的 SHA-256 |
|---|---:|---|---|
| 前置后继，mode0 | 6／7 | (13,4),(32,2),(146,2),(146,4),(154,1),(164,1),(171,2) | `8b71c8b75cee39829b99a61a9d7ad0f18a8b27286a75819d49f15b7fdb3da1ac` |
| 后继全帽，真终端 | 5／6 | (121,3),(134,1),(134,2),(141,3),(141,4),(142,1) | `7740a5d1f38a028ba4ddb50f045be744924e12fb1870adec73fbae9fbc658a9b` |
| 净并集 | 11／13 | 两档 mode 不同且已双向排旧 | `2d16cd1257eefd0f1fbb9b53badc17b4d29b1eeed3082e1f7f11626c6534dfec` |

数学与来源分别通过独审，two_chain 为 \(217/1369\)，剩真终端 50 与 mode0 1102。两个不等式均在真原完成律下是纸笔恒等与比较，元数据只用于来源分配。

## Complete insertion of a true release: the mixed comparison

### Statement

Let P be a finite poset with distinct labels a,b,c,v,x, strict predecessor sets \(D(c)=\{b\}\), \(D(v)=\{a\}\), and true \(b<x\). Assume the induced remainder \(P-\{b,c,v\}\) has a as its unique minimum, as in the source where every point other than b,c lies in \(\uparrow a\) (including a). No assumption that x is the actual first b-successor. Write \(K=P\setminus U(c)\) with strict U. If \(|K|\le12\), then under the original uniform law on linear extensions,
\[
\boxed{P(c<v)+P(v<x)+P(b\text{ first})>1.}
The unique-minimum hypothesis on the remainder is needed to start the legal gap prefix immediately after a.
The result remains valid when P has additional minima provided every true remainder word after deleting b,c,v begins with a; in the source this comes from \(P\setminus\uparrow a=\{b<c\}\), which we use explicitly. More generally the proof below requires precisely that \(P-\{b,c,v\}\) have a as its unique minimum. Exactly two minima and \(D(c)=\{b\},D(v)=\{a\}\) alone do not imply this: the source hypothesis \(P\setminus\uparrow a=\{b,c\}\) is part of the statement used here.

Thus in the real two_chain source, for its minority root \(P(b\text{ first})<1/3\), any fixed reference \(x<_T v<_T c\) with real \(b<x\) forces a fixed balanced pair by contradiction under no balance. Indeed \(v\parallel c\); and \(v\parallel x\), since \(x<v\) would make b another predecessor of v while \(v<x\) contradicts the fixed reference. For either a-only marked release u or v as target, the selector is the same. The source D9 condition gives \(|K|\le11\) and is stronger than needed. The requested three-edge score follows with λ=1: \(P(c<v)+P(v<x)>2/3\) before adding \(P(u<b)\). Source anti-join is independent of this proof.

### Exact common weight

Delete b,c,v from a complete word; fix one resulting true word \(\rho\), with a first. This does not impose uniformity on \(\rho\). Let n,m be numbers of its gaps before the first true retained b- and c-successor; if no retained successor use \(|\rho|+1\). Then \(2\le n\le m\). The first inequality follows from a not being above b. The second follows from b<c. Before the first c-successor all retained labels are in K; and b,c,v all belong to K, so \(m\le|K|-2\le10\).

Let V be the first true v-successor rank in \(\rho\), or \(|\rho|+1\) if no successor. The legal gaps for v are exactly \(j=1,\ldots,V-1\) (j counts labels before its gap). Since a is its only predecessor and neither b nor c can be a successor of v, the subsequent b/c completions exactly yield all true original completions, once each. In the new word the two cutoffs are \(n_j=n+[j<n],\,m_j=m+[j<m]\); the rank of v is \(s=j+1\). For a given j the real b/c completion count is
\[
Z_j=\sum_{i=0}^{n_j-1}(m_j-i)=n_j(2m_j-n_j+1)/2.
\]
The \(c<v\) count is \(C_j=\sum_{i=0}^{\min(s,m_j)-1}\min(n_j,i+1)\); the true b-first count is \(m_j\). The latter is obtained by fixing b to gap 0 and allowing c all of its \(m_j\) gaps, including shared gap 0 in the only legal order b<c. If x has rank t in \(\rho\) then t≥n because true b<x. Hence for every \(j<n\), \(v<x\) is certain. For other j dropping this positive contribution is a valid lower bound, without assuming x is the earliest b-successor.

### Strict bound for the combined completion tally

The column for \(N(c<v)+N(v<x)+N(b\text{ first})-Z\) contributed by the j-block has the following lower bound:
\[
\begin{cases}
m+1+\binom{j+2}{2}&1\le j<n,\\
m+1-n(m-j)&n\le j<m,\\
m&j\ge m.
\end{cases}
\]
For the first range the \(v<x\) entry is its full true \(Z_j\) and \(C_j=\binom{j+2}{2}\). For the middle range \(C_j=Z_j-n(m_j-s)=Z_j-n(m-j)\) with \(m_j=m+1\). For the last range c<v is certain in every completion. Each begins at the true gap following a; no gaps may be skipped selectively.

If the prefix finishes within \(j<n\), every term is already positive. Otherwise, let k be its number of terms \(n\le j<m\); any subsequent terms are positive. The lower bound on the sum through this middle prefix is
\[
F(n,m,k)=(n-1)(m+1)+\binom{n+2}3-1
-k\{n(m-n)-m-1\}+\frac{n k(k-1)}2.
\]
For k=0 this is positive. For k≥1 its m-coefficient is \((n-1)(1-k)\le0\), so compare to \(F(n,10,k)\) without changing a slot or its weight. For n=2 this bound is \((k-3)^2+5\); for n=3 it is \(31+3k^2/2-23k/2\ge215/24>0\). For n≥4 the initial deposit is at least 52, and \(n(10-n)\le25\) gives middle contribution at least \(2k^2-16k\ge-32\). In particular the true reserve is at least 5 per base word. Summing exact, unnormalized counts over base words proves the stated original-poset inequality.

### Why the earlier relaxation failed

The previous rank-only obstruction (the mixed-root rank relaxation) allowed only two ranks for v, with shares 7/10 and 3/10, under a selected true n,m. It is not a true poset counterexample: the present proof forces every allowed intermediate v slot to occur with precisely its own completion count. No weights, target x, or reference order are picked after seeing a word. The project proof grade is pure paper: the only finite split n=2,3,≥4 is analytic, not a source or path scan.

### Exact source application

The original exposed true a-only target follows a fixed, actual b-successor `x` in the original reference and precedes the true `c`. Independent literal replay across all 1,369 original normalized keys gives 9 complete hits; 7 are already in the four-mark stopping family. The two newly covered keys are mode-0 original zero-based aliases `(1,0),(3,0)`, both fixed reference `012534`, with full x-predecessor sets `{a,b}` and `{a,b,u}`. The exact disjoint 2-key/2-alias digest, sorted compact JSON LF, is `fcc7feae67184637e4af17ebda4d76b810bbc97300edd21a5db72aa48d2475fe`. The mathematical review independently verified the one true common completion law and all prefix bounds. None of the original scores are used to establish positivity.
