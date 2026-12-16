# 最后一枚极小元的原律插入：Early Prefixes v2 附录 B.6 的 D9 归约

## 命题

设 \(P\) 为有限偏序，\(D(v)\) 是严格前驱集，\(\nu(v)\) 是与 \(v\) 不可比的元素数。概率取 \(P\) 的均匀线性扩张。令 \(x,y\) 是固定不可比点，\(y\) 极小，\(d=|D(x)|\)。假设 \(P\) 的一个实名编号是真拓扑编号，其中 \(x=m-1,y=m\)，且在前 \(m-2\) 枚标签中，每枚不在 \(D(x)\) 的点 \(v\) 满足 \(\Pr(v\prec x)\ge 2/3\)。则
\[
 \Pr(y\prec x)\ \ge\
 \frac{d+1+\tfrac23(m-2-d)}{\max\{\nu(y)+1,\ d+\nu(x)\}}.                 \tag{1}
\]
特别地，若 \(P\) 是 D9、\(d\ge1\) 且 \(\Pr(y\prec x)<1/3\)，则 \(m\le4\)。

**证明。** 从原扩张删除 \(y\)，记所得完整投影为 \(\rho\)，记 \(R\) 为 \(x\) 在 \(\rho\) 中的一基秩。记 \(K\) 为 \(\rho\) 中首枚真 \(y\) 后继的秩；无后继时，取 \(K=|\rho|+1\)。由 \(y\) 极小，合法插入位置恰为 \(1,\ldots,K\)。给定 \(\rho\)，这些位置等权；而投影 \(\rho\) 在原律下的边际权重恰为 \(K/e(P)\)，其中 \(e(P)\) 是原扩张总数。于是
\[
 \Pr(y\prec x\mid\rho)=\frac{\min(R,K)}K
 =\frac{R}{\max(R,K)}.
\]
首个后继前的 \(K-1\) 个投影元素全与 \(y\) 不可比，故 \(K\le \nu(y)+1\)。出现在 \(x\) 前的元素至多有 \(d\) 枚真前驱及 \(\nu(x)-1\) 枚仍在投影中的不可比点，故 \(R\le d+\nu(x)\)。因此逐词概率至少为 \(R/\max\{\nu(y)+1,d+\nu(x)\}\)。在原律诱导的投影上求期望，
\[
 \mathbb E_{\rm orig}R
 =1+\sum_{v\ne x,y}\Pr(v\prec x)
 \ge 1+d+\tfrac23(m-2-d).
\]
此处 \(D(x)\) 中的 \(d\) 点与其余前 \(m-2\) 点不重复，也没有使用删点后的均匀律。得 (1)。D9 且 \(d\ge1\) 时，分母至多 \(d+9\)；代入得 \(\Pr(y\prec x)\ge(d+2m-1)/(3(d+9))\ge1/3\) 对所有 \(m\ge5\) 成立。因此不能出现假定的严格反向概率。∎

## 原文对应

在 [*The 1/3–2/3 conjecture by early prefixes and conditional insertion*, v2，B.1.2、B.1.3](https://hexagonmath.org/pdf/2612.02085v2#page=55) 的均秩记号中，真关系强制均秩随序严格增加；其多数序性质在严格反例下给出每个早标签对晚标签的正向概率至少 \(2/3\)，若两点不可比，则严格大于 \(2/3\)。B.1.3 先把极小元数限到三个。对 [B.5.1](https://hexagonmath.org/pdf/2612.02085v2#page=60) 和 [B.6 的入口](https://hexagonmath.org/pdf/2612.02085v2#page=64)，两种实名极小元集分别是 \(\{1,m\}\) 与 \(\{1,2,m\}\)；后一种在 \(m>3\) 时另有 \(D(3)=\{1\}\)。当 \(m\ge5\)，\(x=m-1\) 不是极小元，故 \(d\ge1\)。\(x<_P y\) 不可能，因为 \(y\) 极小；\(y<_P x\) 不可能，因为编号是真拓扑编号。于是 (1) 直接排除这两个入口的 \(m\ge5\) 部分。

**原文邻位估计的核对。** 另有一条较弱的独立归约。令 \(p=\Pr(y\prec x)\)，\(c_1=\Pr(f(x)=f(y)+1)=\Pr(f(y)=f(x)+1)\)。相邻交换给等号；把极小点 \(y\) 从紧邻 \(x\) 前方继续左移，至少给前 \(d+1\) 种负距离各 \(c_1\) 的质量，故 \(c_1\le p/(d+1)\)。正距离每档至多 \(c_1\)。B.5.1 援引 [B.9.2 的几何尾比较](https://hexagonmath.org/pdf/2612.02085v2#page=74)，得到
\[
 h_y-h_x\ge \frac{(1-p)^2/2-p^2}{c_1}+(1-p)/2+pd/2.
\]
在本严格多数域，\(h_x\ge1+d+\tfrac23(m-2-d)+p\)，括号分子为正。合并得到
\[
 h_y\ge \tfrac23(m-2-d)+\tfrac12+\frac{d+1}{2p}
 >\tfrac23(m-2-d)+\tfrac12+\tfrac32(d+1).
\]
这段只用邻位局部假设，虽在 B.5 的有限投影中从 \(m\ge8\) 起写，B.6 本身亦用于 \(m=7\)。而逐词均秩为 \((K+1)/2\)，D9 时 \(h_y\le11/2\)。较弱路线排除 \(m\ge6\) 和 \(m=5,d\ge2\)；(1) 也排除了剩下的 \(m=5,d=1\)，不需要几何尾估计或均秩位移上界。

## 固定来源的行数核对

[B.6.5 的印刷表](https://hexagonmath.org/pdf/2612.02085v2#page=67) 与作者固定源码 [certs.jsonl.txt](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/certs.jsonl.txt) 一致。\(t\) 是极小元个数，\(m\) 是最后一枚极小元在原均秩序里的标签。源码固定 commit 为 9ee56af758bdc2bdad18d5cf91be7c474fbde1c9，数据 blob 为 5bfa5b7fcad59cbd295950f3f9a9942fad8c81ae。对该固定 JSONL 只读首两域 \((t,m)\) 分类，不执行原验证器、不重生成目录。所得直方图为：

| \(t\backslash m\) | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 总计 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 2 | 15 | 97 | 34 | 37 | 54 | 51 | 47 | 335 |
| 3 | — | 97 | 173 | 35 | 37 | 88 | 66 | 496 |

直接按不交的两个 \(t\) 支路相加，\(m\ge5\) 为 \(189+226=415\)。从印刷表补集独立计数，\(m\le4\) 为 \(15+97+34+97+173=416\)，故 \(831-416=415\)。其中 \(m\ge6\) 是 \(152+191=343\) 行。余下 \(m=5\) 的 72 行，在 [scope.py](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/scope.py) 的 `full` 模式中使用真实前缀，故第四个掩码的位数确是 \(d=|D(m-1)|\)：

| \(t\) | \(d=1\) | \(d=2\) | \(d=3\) |
|---|---:|---:|---:|
| 2 | 2 | 25 | 10 |
| 3 | 20 | 2 | 13 |

因此较弱均秩归约排除 \(343+50=393\) 行，而 (1) 再排除另外 22 行。对 \(m=7,8\)，源码可能使用带虚拟底点或跳过真标签的所选理想；这里依靠其真实入口字段 \(m\)，不从这些所选理想重新推断 \(m\)。

**范围。** 415/831 是作者 B.6 固定终端行中、在**严格 D9 反例且已进入该均秩多数分支**时不可达的行数；分母不是 D9 原目录。未把此结论外推到作者的不限度数或 \(\delta(P)\le q_0\) 全域，也未处理余下 416 行。B.4/B.1.3 的停词证书和 [B.5.5 的 20 条投影证书](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/projected.py) 是不同的依赖，不计入这 831 行；虽然它们中 B.5.5 的 \(m\ge8\) 入口在同一严格 D9 切片内也不可达，这不替换原不限度数的证明。本文只归档结构引理与来源对应，不更改任何目录等级或覆盖分母。

## 补充：\(m=4\) 的两点插入与真实负组

仍以原律比较 \(x=3\parallel y=4\)，其中 \(y\) 极小，\(d=|D(x)|\in\{1,2\}\)。此段只给 \(m=4\) 的结构子类与局部反控，不宣称关闭剩余 B.6 入口。

### 单删的两侧损失

沿用命题中删除 \(y\) 后的 \(K,R\)，令 \(L=d+7\)、\(J=\max(K,R)\)。有精确恒等式
\[
 L\Pr(y\prec x)-\mathbb E_{\rm orig}R
   =\mathbb E_{\rm orig}\!\left[\frac{R(L-J)}J\right].
\]
在 \(m=4\) 的多数假设下 \(3\mathbb E_{\rm orig}R\ge L\)。上式右侧的损失分为两个不相交事件：\(K\ge R,\ K>L\) 上每词差为 \(-R(K-L)/K\)；\(R>K,\ R>L\) 上为 \(-(R-L)\)。第二种仅是相对于秩下界的损失，实际条件概率为 \(1\)。若直接按**未加权**的删后词计原扩张总分 \(3N(y\prec x)-e(P)\)，每条删后词的贡献是 \(3\min(K,R)-K\)，所以真负组仅有 \(R=2,K\ge7\) 或 \(R=3,K=10\)；前一种要求 \(d=1\)。两种表达都保留了原扩张数：前式由边际乘 \(K\)，后式由直接计每个完整补全。

### 双删的精确负形与一个结构出口

固定删去 \(x,y\) 后的一条真实词。以一个孔之前的实名数给孔编号。设 \(y\) 的合法孔是 \([0,k-1]\)，\(x\) 的是 \([\ell,u-1]\)。\(\ell\) 是最后一枚真 \(x\) 前驱的秩，\(u\) 是首枚真 \(x\) 后继的秩或词尾秩加一。两点不可比，故两孔不同各给一种补全，同孔给两个先后次序。令 \(c=(\min(u,k)-\ell)_+\)。完整补全数和对应原总分为
\[
 N=k(u-\ell)+c,\qquad
 C=3\sum_{s=\ell}^{u-1}\min(k,s+1)-N .
\]
确切地，\(x\) 占孔 \(s\) 时，\(y\prec x\) 有 \(\min(k,s+1)\) 个补全，其中若同孔恰计 \(y\) 在前的一种。用 \(C\) 按真实底词求和，未把不同底词等权当成完整原扩张。

若 \(u\ge k\)，则条件概率至少 \(1/2\)：\(\ell\ge k\) 时为 \(1\)；否则先取 \(u=k\) 得 \((\ell+k+1)/(2(k+1))\)，增加 \(x\) 孔只增加 \(y\prec x\) 的补全。若 \(u<k\)，则
\[
 \Pr(y\prec x\mid\text{双删底词})=\frac{\ell+u+1}{2(k+1)},\qquad
 C=(u-\ell)\left[\frac32(\ell+u+1)-(k+1)\right].
\]
由于 \(\ell\ge d\)、\(k\le\nu(y)\le9\)，完整负形如下：
 
| \(d\) | \((\ell,u)\) | 负分的 \(k\) |
|---|---|---|
| 1 | \((1,2)\) | \(6,7,8,9\) |
| 1 | \((1,3)\) | \(7,8,9\) |
| 1 | \((1,4)\) | \(9\) |
| 1 | \((2,3)\) | \(9\) |
| 2 | \((2,3)\) | \(9\) |

每个负组都有一枚真实的私有后继 \(g\in U(x)\setminus U(y)\) 在底词第 \(u\) 位。因为 \(u<k\)，它不能是共同后继，也不能是尾孔。其全部真前驱除 \(x\) 外都在 \(u\) 前；\(y\) 不是它的真前驱。因此一个可直接检验的充分条件是：对每枚这类 \(g\)，
\[
 3\bigl(d+2+|D(g)\setminus\{x\}|\bigr)\ \ge\ 2(\nu(y)+1).
\]
它给 \(u\ge1+|D(g)\setminus\{x\}|\) 并逐组排除负分。在 D9 中，可分别要求 \(d=1\) 时 \(|D(g)\setminus\{x\}|\ge4\)、\(d=2\) 时至少为 \(3\)。特别是 \(d=2\) 时，唯一负形迫使底词前两枚恰为 \(D(x)=\{1,2\}\)，第三枚 \(g\) 的完整前驱恰为 \(\{1,2,x\}\)。故若不存在这一真私有后继，\(y\prec x\) 的原概率至少 \(1/3\)。仅在 B.6 的所选有限前缀中未见这枚 \(g\)，不等于在原偏序中不存在，不能据此撤掉整行。

**正校准。** 取 11 点，由 \(a<b<x,\ b<c_i,\ x,c_i<g_i\)（\(1\le i\le3\)）以及 \(x,c_1,y<z\) 生成，除此无边。\(y\) 仅有真后继 \(z\)，所以 \(\nu(y)=9\)，单删的统一分母可能超过 \(d+7=9\)。但每枚私有 \(g_i\) 都真等 \(c_i\)，双删充分条件成立。按下理想逐点添加的计数给 \(e(P)=10564,\ N(y\prec x)=5404\)；\(a,b,x,y\) 的秩和依次为 \(11868,23736,49368,49488\)，其余点最小秩和为 \(54894\)。故均秩的前四点确为 \(a,b,x,y\)。

**负校准与换对边界。** 取 \(a<b<x\)，再令 \(x\) 低于六枚两两不可比的点，最后让 \(y\) 与这九点全不可比。此十点偏序是 D9。去掉 \(y\) 后恰有 \(6!=720\) 条词，且 \(R=3,K=10\) 恒定；所以 \(e(P)=7200\)、\(N(y\prec x)=2160\)，原总分 \(3N(y\prec x)-e(P)=-720\)。双删后每组也恰为唯一负形 \((2,3,9)\)。前四枚均秩严格次序为 \(a,b,x,y\)，其值为 \(11/10,11/5,33/10,11/2\)，其余六枚均秩 \(143/20\)。在这四枚中，三个涉及 \(y\) 的固定比较 \(y\prec a,b,x\) 的概率分别为 \(1/10,2/10,3/10\)，其余三对可比；故连换到另一个开头实名对也不能统一修复。若要求 \(y\) 不是孤立点，可以在全偏序上添一个新最大元，原计数及旧秩不变。此反控只满足所述**局部**多数开头，不是假想的全局严格反例；事实上六枚后部点互为可交换标签。余下要读的是早出的真实私有后继、它的实际额外前驱，以及 \(y\) 首后继的实际截止，而不能仅按 \(d\) 或整个开头的均秩排序判断。

## 补充：三个真极小元时的固定三比较

设 \(P\) 恰有三枚极小元 \(a,b,y\)，且 \(D(x)=\{a\}\)。故 \(Q=\{a,b,x,y\}\) 为真下理想。这里先不假设均秩编号；用于 B.6 的 \(m=4\) 子域时，\(a,b,x,y\) 才分别是标签 \(1,2,3,4\)。始终比较同一组逆向事件
\[
 b\prec a,\qquad x\prec b,\qquad y\prec x.
\]
固定 \(P\setminus Q\) 的一条完整实名词，记 \(A,B,X,Y\) 分别为首枚真 \(a,b,x,y\) 后继前的外点数（没有这种后继时，取外词全长）。按孔前外点数编号，这四枚实名分别可插在 \(0,\ldots,A\)、\(0,\ldots,B\)、\(0,\ldots,X\)、\(0,\ldots,Y\)；另须保留 \(a\prec x\)，同孔保留各个合法实名内序。

### \(Y\le4\)：真实补全的符号

先固定 \(a,b,x\) 的插入。若其中 \(x\) 的孔在 \(Y\) 后，则 \(y\prec x\) 恒真；若 \(b\) 在 \(Y\) 后而 \(x\) 不在，则 \(x\prec b\) 恒真。这两批对三指标和减一的总分都非负。其余插法中 \(a,b,x\) 都在 \(y\) 的真后继截止前，有 \(K=Y+4\) 个 \(y\) 孔。若 \(R\) 是此时的 \(x\) 秩，合计符号恰为 \(R-K\)（投影 \(abx\)），否则为 \(R\)（投影 \(axb\) 或 \(bax\)）。

当 \(Y>0\)，首枚外点不等 \(y\)。它有真前驱，且前驱全在 \(Q\)，所以必等 \(a\) 或 \(b\)（若等 \(x\)，也等 \(a\)）；于是 \(A=0\) 或 \(B=0\)。当 \(B=0\) 而 \(a\) 不在孔零，\(b\prec a\) 恒真，亦无负项。\(Y=0\) 时保留的三枚全在孔零。综合起来，只须核算 \(a\) 在孔零的批次。

记 \(j\) 为 \(b\) 的孔，\(k\) 为 \(x\) 的孔，令 \(B'=\min(B,Y),X'=\min(X,Y)\)。对 \(0\le j\le B',0\le k\le X'\)，按同孔的各个真内序相加。以下仅在负投影的扣除项里用 \(K\le8\)，得到下界：

| 孔关系 | 该 \((j,k)\) 的总分下界 |
|---|---:|
| \(j=k=0\) | \(0\) |
| \(k=0<j\) | \(2\) |
| \(j=0<k\) | \(2k-2\) |
| \(0<j<k\) | \(k-5\) |
| \(0<j=k\) | \(2k-3\) |
| \(j>k>0\) | \(k+2\) |

例如 \(j=k=0\) 的三个真内序给 \(x\) 秩 \(3,2,3\)，只有一个内序扣 \(K\)。固定 \(k\) 对 \(j\) 合计，\(k=1,2\) 各至多欠一分，\(k=3,4\) 不欠；\(B'=0\) 时每项均非负，\(B'\ge1\) 时 \(k=0\) 的 \(2B'\) 足以支付所有欠项。因此**每条固定外词**都有
\[
 \Pr(b\prec a\mid\text{外词})+
 \Pr(x\prec b\mid\text{外词})+
 \Pr(y\prec x\mid\text{外词})\ge1.                    \tag{2}
\]
各项按原扩张数回加。极小元 \(y\) 与 \(a,b,x\) 三点真不可比，因此若 \(\nu(y)\le7\)，每条外词的 \(Y\le4\)，排除这三对均严格小于 \(1/3\) 的多数方向。

**端点不能略过。** 取 \(a<_P x\)，四枚彼此不可比的外点都等 \(a,b,x\)，并令 \(y\) 孤立。每条固定外词都有 \(Y=4\)、\(A=B=X=0\)，三项逆概率各为 \(1/3\)。实际均秩前四依次为 \(a,b,x,y\)，均秩是 \(1.5,2.25,3,4.5\)，其余均为 \(6.1875\)。此真例只表明 (2) 的统一余量可以为零，不满足全偏序严格多数假设。

### 两个可通过 \(q_0=0.333334\) 的子类

先看 \(Y\le3\)。合并时总有合法的 \(a,b,x\) 全在孔零且内序为 \(abx\) 的底词，故上表用 \(8\) 代替真实 \(K\) 至少少计一分。D9 下，\(A\le7,B\le6,X\le7\)：这些真实截止之前的外点均与对应实名不可比，而 \(a,b,x\) 与 \(Q\) 中的真不可比点数分别是 \(2,3,2\)。于是至多 \(3\cdot8\cdot7\cdot8=1344\) 条删 \(y\) 的底词，每条至多七个 \(y\) 孔。式 (2) 左端至少 \(1+1/9408>3q_0\)。若 \(\nu(y)\le6\)，这一结论适用于所有真实外词。

还可在 \(4\le Y\le6\) 时要求
\[
 B\ge Y-2.                                                   \tag{3}
\]
此时 \(B>0\) 强制 \(A=0\)。使用完全精确的 \(K=Y+4\)，在 \(B'=Y-2\) 时先按固定 \(k\) 求和，依次得到 \(Y-2k\)（\(0\le k\le Y-2\)）、\(4-Y\)、\(4\)；任意从 \(k=0\) 起的部分和至少是 \(Y\)。若增大 \(B'\)，新增的 \(j\ge Y-1\) 行最多只在 \(j=Y-1,k=Y\) 欠一分，而其 \(k=0\) 有两分。因此对任意 \(X'\) 仍至少净得 \(Y\) 分。一个直接由真关系判定的充分条件是：对每枚外部 \(r\in U(b)\setminus U(y)\)，至多有两枚外部 \(y\)-不可比点不是真小于 \(r\)，其中包含 \(r\) 自身。确实，若首枚 \(b\) 后继早于首枚 \(y\) 后继，则这一段的点全与 \(y\) 不可比，也都不真小于该 \(r\)，故 \(Y-B\le2\)。

由此，D9 中若每条 \(Y\ge4\) 的外词都满足 (3)，则可与任意 \(Y\le3\) 外词联合使用。每组至多 \(1344\cdot10=13440\) 条原扩张，原权归一后，式 (2) 至少有 \(1/13440>3q_0-1\) 的余量。这只排除上述固定三比较同时不超过 \(q_0\) 的子域。

**真 \(Y=6\) 校准。** 取六点外链，首四点等 \(x\) 但不等 \(b\)，末两点等 \(x,b\)，\(y\) 孤立。实名 \(a,b,x,y\) 在前的全部零基前驱掩码为
\[
 (0,0,1,0,5,21,53,117,247,503).
\]
唯一外词有 \(A=X=0,B=4,Y=6\)。共有 70 条原词，三个逆向事件的原计数依次为 \(10,50,16\)，故指标和减一的原总分为 \(6\)。这里只校准真实支持和计算，不要求这四个实名在该例中恰按所述均秩顺序出现。

### \(Y=5\) 的固定局部评分边界

仍用 \(Q\) 的前驱掩码 \((0,0,1,0)\)，再放五点外链，外点的核心前驱支持分别取 \((7,7,7,7,7)\) 或 \((1,3,7,7,7)\)；每个外点另外等待此前全部外链点。这两条完整真外词均有 \(Y=5\)。按 \(b\prec a,x\prec b,y\prec a,y\prec b,y\prec x\) 依次报告原计数和中心化计数：

| 核心支持 | 原词总数 \(N\) | 原计数 | \(3N(\text{事件})-N\) |
|---|---:|---|---|
| \((7,7,7,7,7)\) | 27 | \((9,9,4,6,8)\) | \((0,0,-15,-9,-3)\) |
| \((1,3,7,7,7)\) | 99 | \((27,27,14,26,40)\) | \((-18,-18,-57,-21,21)\) |

把两组的**原计数**按 \(8:1\) 作线性组合，中心化向量为 \((-18,-18,-177,-93,-3)\)。因此对这五项取任何非零、非负且在外词间固定的权重，不可能使每一种允许的真实外词都非负。这里没有把该组合解释为某个真偏序的原律；两个真校准也不满足相应均秩多数入口。它否定的是不读取新结构的固定局部评分，不否定 B.6 的数学结论，亦不撤掉任何完整的原作者证书行。

## 补充：一或两枚同前驱外部极小元的固定出口

仍设 \(P\) 为 D9，恰有三个极小元 \(a,b,y\)，\(D(x)=\{a\}\)，\(Q=\{a,b,x,y\}\)。设 \(P\setminus Q\) 非空，且它的每枚极小元 \(F\) 都满足完整前驱条件 \(D_P(F)=\{a,b,x\}\)。于是 \(F\parallel y\)，且每个外点都真等 \(a,b,x\)：任何外点在外部诱导偏序中都位于某枚外部极小元之上或等于它。以下在 \(a,b,x,y\) 是均秩的前四标签、原逆向比较概率至多 \(q_0=0.333334\) 时使用；证明只需要其中 \(p=\Pr(y\prec x)\le q_0\)。所有比较仍按完整原扩张计。

**原概率恒等式。** 固定完整外词，先放 \(a,b,x\)，其三种合法内序为 \(abx,axb,bax\)。设 \(Y\) 为首枚真 \(y\) 后继前的外点数，再放 \(y\) 时三个内序各有 \(K=Y+4\) 个真孔；\(Y\le6\)，因为 \(a,b,x\) 已占 \(y\) 的三个不可比名额。\(x\) 在三个内序中的秩为 \(3,2,3\)；在每个内序都有恰好四个 \(y\) 孔早于首枚外点。因此按真实补全数回加可得
\[
 \pi_0:=\Pr(y\prec\text{首枚外点})=\frac32\,p\le .500001.
\]
对任一固定外部极小元 \(F\)，有 \(y\parallel F\)，且在每个外词组中 \(y\prec F\) 至少有四个孔，故 \(\Pr(y\prec F)\ge2/5\)。若外部极小元唯一，首枚外点必为 \(F\)，于是直接选 \((y,F)\)。

**两枚外部极小元。** 记为 \(F,G\)。若 \((F,G)\) 平衡就选它；否则对称地可设 \(\Pr(F\prec G)>2/3\)。固定 \(a,b,x\) 的内序以及同时删去 \(F,y\) 后的完整实名外词。令 \(j\) 为插入 \(F\) 的孔之前的外点数。因 \(F\) 的所有前驱均在 \(Q\) 内，\(j\) 的合法值是 \(0,\ldots,s-1\) 的整段；\(s-1\le8\)，因为这些先于首枚 \(F\) 后继的外点与 \(F\) 全不可比，而 \(y\parallel F\) 已用掉另一个名额。

只有 \(j\ge1\) 的词可能满足 \(G\prec F\)；若这种 \(j\) 存在，删后外词首枚必须是 \(G\)，因为完整外词的首枚只能是 \(F\) 或 \(G\)。特别地，若删后首枚真等 \(F\)，没有任何 \(j\ge1\) 可用。令 \(Y_0\) 为删后外词中早于首枚真 \(y\) 后继的外点数（无后继取外词全长）。在可计入的批次里 \(1\le Y_0\le5\)，因为 \(G\parallel y\)，且 \(a,b,x,F\) 都与 \(y\) 不可比。插回 \(F\) 后，\(y\) 的真孔数及其中给 \(G\prec y\prec F\) 的孔数分别为
\[
 K_j=4+Y_0+[j\le Y_0],\qquad D_j=\min(j,Y_0).
\]
\(D_j/K_j\) 随 \(j\) 非降，因此 \(\sum_jD_j/\sum_jK_j\) 在 \(1\le j\le s-1\) 的前缀上至多取八个孔时的值。对 \(Y_0=1,2,3,4,5\)，这五个值分别是
\[
 \frac8{41},\quad \frac{15}{50},\quad\frac{21}{59},
 \quad\frac{26}{68},\quad\frac{30}{77}.
\]
在固定实名底词之间按实际原词数合并，得到
\[
 \Pr(G\prec y\prec F)\le\frac{30}{77}\Pr(G\prec F).
\]
故所选固定比较满足
\[
 \frac25\le\Pr(y\prec F)=\pi_0+\Pr(G\prec y\prec F)
 <.500001+\frac{10}{77}<\frac23.
\]
若 \(G\) 是多数方向的前者，则选 \((y,G)\)。该结构要求有实际实例，例如 \(a<_P x\)，两枚外点 \(F,G\) 都恰等待 \(a,b,x\)，另令 \(y\) 孤立；此例只说明真结构可实现，不作为作者全部均秩假设的校准。

**首出概率的充分条件。** 即使有更多外部极小元，上述固定 \(F\) 的分孔计数仍可用：只把组内的 \(G\) 改成该底词中确实首出的外部实名，用它计两次原插入位置之差，而不按扩张重新选择最后比较的 \(F\)。若 \(j\ge1\) 真实可行，该首枚确是另一枚外部极小元，否则 \(j\ge1\) 的批次为空。令 \(\pi_F=\Pr(F\text{ 是首枚外点})\)。同样得到
\[
 \Pr(y\prec F)\le \frac32p+\frac{30}{77}(1-\pi_F).
\]
所以只要某个**固定** \(F\) 满足 \(\pi_F\ge51500231/90000000\)，即得 \(\Pr(y\prec F)\le2/3\)。对多于两枚外部极小元，本文未从两两多数推出这项首出概率，也不宣称关闭该情形。这是同前驱外部极小元的结构子类，不作任何 B.6 整行升级。

## 补充：三枚同前驱外部极小元的 724 型精确证书

这是下述 D9 子域的**结构化有限证书**，不覆盖任意更大的外部前沿。
The model below retains the same original probabilities and fixed named comparisons. Retain the original
uniform linear-extension law. The four-point ideal is
\(Q=\{a,b,x,y\}\), where \(a,b,y\) are true minima and \(D(x)=\{a\}\).
In the induced poset \(P\setminus Q\), assume the complete set of minima
is exactly \(\{F,G,H\}\), and that each has the same **full** predecessor
set \(D(F)=D(G)=D(H)=\{a,b,x\}\). The intended majority reference
has \(x\) before \(y\) before \(F,G,H\), with the three latter labels
fixed in that order. The comparison bound below uses only the four
specified original reverse caps, not an independently chosen order in
each exterior group.

### 原律投影与真实截止

Delete \(a,b,x\), and write \(R=P\setminus\{a,b,x\}\). Its true
minima are \(y,F,G,H\). Every label outside \(Q\) is one of \(F,G,H\)
or lies above one of them, so all three deleted labels precede every
exterior label. Each fixed word on \(R\) lifts to three original words
if \(y\) is not first in \(R\): only the three orders of \(a,b,x\)
with \(a\prec x\) are free. If \(y\) is first in \(R\), it may be
in any of the four real positions among these three labels before
the first point of \(P\setminus Q\), giving twelve lifts. Dividing
these lift counts by the same factor three retains the exact projected
weight \(1+3[y\text{ first in }R]\).

Among the twelve lifts in the latter case, exactly eight have
\(y\prec x\), as \(x\) has rank \(2,3,3\) in its three bare orders.
In the former case none has \(y\prec x\). Therefore, when probabilities
are taken under the **original** law,
\[
  \Pr(y\text{ first in the projection onto }R)
     =\tfrac32\Pr(y\prec x).
 \tag{6a}
\]
This is not the probability that \(y\) is first in the whole original
word, nor is the projection uniform on the extensions of \(R\).

Now fix a complete legal word \(E\) after deleting the four minima
of \(R\). Each restored minimum has an initial interval of available
gaps. Its number \(d_v\) of gaps is the one-based position in \(E\)
of its first true successor (or \(|E|+1\) if there is none).
Before that cutoff all exterior points are incomparable to the
minimum in question. The original \(y\) is already incomparable to
\(a,b,x,F,G,H\), giving \(d_y\le4\) in D9. Each of \(F,G,H\) is
already incomparable to the other three retained minima, giving
\(d_F,d_G,d_H\le7\). If \(E\) is nonempty, its first label is not
a true minimum of \(R\), yet has no predecessor in \(E\); hence
at least one of the four cutoffs is 1. For empty \(E\) all four are
1. This yields the enlarged set of \(4\cdot7^3-3\cdot6^3=724\)
integer profiles. The check need not suppose every profile is
physically realizable.

### 精确比较计数与有限证书

For any list of \(k\) deadlines \(p\), let
\[
 C(p)=\prod_{i=1}^k(p_{(i)}+i-1),
\]
with \(p_{(i)}\) in nondecreasing order. Inserting the true minima
in that order gives \(p_{(i)}+i-1\) choices at step \(i\), since every
already inserted minimum is before the current deadline and splits
one available gap. The insertion sequence is recovered uniquely
from the full word, including both orders within any common gap.

If the desired order is \(i\prec j\), shorten the longer deadline
of this pair to the shorter one in a new list \(p'\). The two
minima now have identical *conditional windows* in the fixed word
\(E\). Exactly half of the new fillings have \(i\prec j\). Hence
the count \(A(p;i,j)\) in the original unweighted group is
\(C(p')/2\) if \(p_i\ge p_j\), and \(C(p)-C(p')/2\) otherwise.
Indeed when the longer-window point precedes the shorter-window
point both necessarily lie in the shorter window. This does not
change the real poset; equal windows are used only inside this
one conditional counting problem.

In the list \(p=(d_y,d_F,d_G,d_H)\), put \(p_3=(d_F,d_G,d_H)\).
Forcing \(y\) first in \(R\) leaves exactly \(C(p_3)\) unweighted
fillings, with the other three cutoff windows unchanged relative
to \(E\). Write \(N\) for the completion count with projected
weights after the common factor three has been removed. The five
required counts are exactly
\[
\begin{aligned}
 N&=C(p)+3C(p_3),&
 N_y&=4C(p_3),\\
 N_{Fy}&=A(p;F,y),&
 N_{GF}&=A(p;G,F)+3A(p_3;G,F),\\
 N_{HG}&=A(p;H,G)+3A(p_3;H,G).
\end{aligned}
\]
Here \(N_y\) counts \(y\) first in \(R\). The term \(N_{Fy}\)
requires no correction, as it is disjoint from \(y\) first.
All corrections use the same completions, with the same sign.

The following independent integer loop specifies the whole
finite check. Labels are indexed from zero in the displayed
deadline lists; // is exact integer division for the even
shortened pair count.
```python
from itertools import product
from math import prod

def count(p):
    return prod(d + i for i, d in enumerate(sorted(p)))

def ordered(p, i, j):
    pp = list(p)
    pp[i] = pp[j] = min(p[i], p[j])
    twins = count(pp)
    assert twins % 2 == 0
    return twins // 2 if p[i] >= p[j] else count(p) - twins // 2

zeros = []
positive = []
seen = 0
for p in product(range(1, 5), range(1, 8), range(1, 8), range(1, 8)):
    if min(p) != 1:
        continue
    seen += 1
    p3 = p[1:]
    c3 = count(p3)
    N = count(p) + 3 * c3
    fy = ordered(p, 1, 0)
    y1 = 4 * c3
    gf = ordered(p, 2, 1) + 3 * ordered(p3, 1, 0)
    hg = ordered(p, 3, 2) + 3 * ordered(p3, 2, 1)
    margin = 13 * (3 * (fy + y1) + 2 * (gf + hg)) - 51 * N
    assert margin >= 0
    if margin == 0:
        zeros.append((p, N, fy, y1, gf, hg))
    else:
        positive.append(margin)

assert seen == 724 and min(positive) == 31
assert zeros == [((1, 1, 3, 7), 208, 50, 144, 57, 60)]
```
Thus the original-weighted score
\[
 3\big[\Pr(F\prec y)+\Pr(y\text{ first in }R)\big]
       +2\big[\Pr(G\prec F)+\Pr(H\prec G)\big]
 \ \ge\ \frac{51}{13}
 \tag{6b}
\]
in every fixed group and after averaging over the real exterior
words in proportion to their original weights.

For a **true** equality profile, take labels in order
\(a,b,x,y,F,G,H,E_1,\ldots,E_6\) with zero-based complete
predecessor masks
\[
 (0,0,1,0,7,7,7,31,159,447,959,1983,4031).
\]
The \(E_i\) form a true chain; their first true waits for
\(y,F,G,H\) respectively are at \(1,1,3,\text{none}\).
Its maximum incomparable degree is nine and it has \(624=3N\)
original extensions. This is a sharpness calibration for (6b),
not a candidate satisfying all source majority assertions.

Under the original majority/mean-rank hypothesis for the fixed
directions, \(\Pr(y\prec x),\Pr(F\prec y),\Pr(G\prec F)\) and
\(\Pr(H\prec G)\) are all at most
\(q_0=.333334\). Equation (6a) makes the upper bound in (6b)
\[
  3(q_0+\tfrac32q_0)+4q_0=\tfrac{23}{2}q_0
        =3.833341<51/13,
\]
a contradiction. The proof is the stated true three-exterior-minimum
branch with a new small integer certificate. It does not settle a
general four-or-more frontier, alter prior paper-only proofs, or
claim source-row, appendix, or catalogue credit.


## Analytic replacement of the three-exterior-minimum profile check

This section supplies the proof of (6b) without the 724-profile loop.
The previous section is retained unchanged: its loop is now a
cross-check, not an input to the argument. The true exterior word,
insertion deadlines, original weights, fixed labels, and the
interface (6a) with \(q_0=.333334\) are all as in (6a)–(6b).
No other branch of Appendix B.6 or catalogue status is affected.

Write \(C(p)\) and \(A_p(i,j)\) for the exact unweighted window
count and directed pair count above, and put
\[
 \mathcal E=39(N_{Fy}+N_y)+26(N_{GF}+N_{HG})-51N.
\]
All \(N\)'s here are in the original weights divided by the common
factor 3. We prove \(\mathcal E\ge0\) in the following three disjoint
parts of the admissible deadline box:
\[
 \begin{array}{c|c}
 d_y=1 &343\\
 d_y>1,\ d_F=1 &147\\
 d_y,d_F>1,\ \min(d_G,d_H)=1 &234 .
 \end{array}
\]
These are box sizes, not assumptions that every profile is realized.

### 1. The deadline of \(y\) is 1

Sort the three exterior minima by deadline for this calculation.
Write their full insertion multipliers as \(A,B,C\), so the sorted
four-slot vector is \((1,A,B,C)\), \(2\le A<B<C\le10\).
On forcing \(y\) first, the exterior multipliers become
\((A-1,B-1,C-1)\). Thus \(C_4=ABC\) and
\[
 \lambda=\frac{C_3}{C_4}=\frac{(A-1)(B-1)(C-1)}{ABC}\ge\frac14 .
\]
In the unweighted law the probabilities that later-deadline
ranks win the pairs \(21,32,31\) are \(r/2,s/2,rs/2\), with
\(r=(A+1)/B,\ s=(B+1)/C\); after forcing \(y\) first use
\(r'=A/(B-1),s'=B/(C-1)\). These formulas follow by shortening
the longer deadline and taking half the equal-window count.
In particular \(r'\le r,\ s'\le s\), including ties.
If \(F\) has sorted rank \(j\), its probability before \(y\) in
the unweighted law is \(q_j/A\), where \(q_1=1,q_2=r,q_3=rs\);
the reweighted \(y\)-first words do not contribute to \(F\prec y\).

For fixed starting rank \(j=1,2,3\), the minimum outer reverse
sum for the two remaining comparisons occurs at paths
\(123,213,312\), respectively. In these three cases the price
of reversing the suffix is, respectively,
\[
 (1-s)(1-r/2),\qquad (r+s-2rs)/2,\qquad
 (1-r)(1-s/2).
\]
All are nonnegative, and the same holds for \(r',s'\).
Relative to sorted order, the three minimizing paths increase the
outer reverse sum by \(0,(1-r)(1-s/2),1-s(1+r)/2\), respectively,
at least \((1-q_j)/2\) in both laws (use \(q'_j\le q_j\) in the
second law). The loss at \(F\prec y\) is \((1-q_j)/A\).
Consequently \(\mathcal E/C_4\) cannot be below its value for
sorted order: the gain minus loss is at least
\[
 \left(\frac{26+78\lambda}{2}-\frac{39}{A}\right)(1-q_j)\ge0.
\]
This estimates the original fixed path by a lower envelope; it
does not select a path separately in different exterior words.

In sorted order the exact normalized margin is
\(39/A+3\lambda+13(r+s)+39\lambda(r'+s')-51\). Multiplying by
\(ABC\) gives
\[
 C[52A^2-48AB-29A+36B+3]
 +(52A-39)B^2+(42-29A)B-39A^2+42A-3 .
\]
The coefficient of \(C\) is at most \(4A^2-41A+39<0\), by
\(B\ge A+1\) and \(2\le A\le8\). At \(C=10\) the polynomial
becomes
\[
 Q=(52A-39)B^2+(402-509A)B+481A^2-248A+27.
\]
For \(A=2\) this is \((B-5)(65B-291)\ge0\) on integer \(B\ge3\),
with equality only at 5. For \(A\ge3\), setting \(t=A-3\),
four times the leading times the constant coefficient minus the
square of the linear coefficient is
\(100048t^3+514731t^2+840630t+424791>0\).
The only equality of the lower envelope has \(A,B,C=(2,5,10)\).
There \(r,s<1\) and any nonsorted path is strictly worse by the
inequalities just proved. This recovers the unique actual
equality profile \((d_y,d_F,d_G,d_H)=(1,1,3,7)\).

### 2. The deadline of \(F\) is 1 but that of \(y\) is not

For this and the next part, it suffices for a lower bound to put
the earlier-deadline point in the \(G\) role. Indeed if \(d_G\le
d_H\), all \(H\prec G\) words have a legal swap into \(G\prec H\)
words, with the weight \(1+3[y\text{ first}]\) unchanged.
The signed difference \(N_{GF}-N_{HF}\) cancels on these pairs
and is bounded above by the weight of the unmatched
\(G\prec H\) words. Thus \(N_{GF}-N_{HF}\le N_{GH}-N_{HG}\),
so the sum of reverse scores in the order \(F,G,H\) is no larger
than in \(F,H,G\). This compares lower bounds for two assignments
of the same roles, without changing the fixed comparison in
(6b).

Put \(a=d_y,\ b=d_G\le c=d_H\), \(2\le a\le4\). Let
\(C_4=C(a,1,b,c)\) and \(C_4^*=C(1,a,b,b)\). Pair shortening
gives exactly
\[
 \begin{split}
 \mathcal E={}&-12C_4-39(b+2)(c+3)
 +26(\min(a,c)+2)(\max(a,c)+3)\\
 &+13C_4^*+3(b+1)(c+2)+78(c+2)+39(b+1)(b+2).
 \end{split}
\]
On \(a\le b\le c\) the coefficient of \(c\) is
\(-(12a+48)b+2a+31<0\). At the lower-bound endpoint \(c=7\)
the polynomial is
\[
 (a-1)(13b^2-55b+98)+(b-3)(65b-161)>0.
\]
Here the first quadratic is positive everywhere and the second
term is nonnegative for integer \(b\ge1\).
On \(b\le a\le c\) the coefficient of \(c\) is
\((a+2)(14-12b)-36b+3<0\) (for \(b=1\) it is \(2a-29\)).
At \(c=7\) the polynomial is
\((13a+78)b^2-(81a+369)b+166a+385\); it increases with \(a\),
since \(13b^2-81b+166>0\). Reduce to \(a=b\), already covered
(with value 192 at the algebraic endpoint \(a=b=1\)).
Finally on \(b\le c\le a\le4\) the coefficient of \(a\) is
\((14-12b)(c+2)+13(b+1)(b+2)>0\): for \(b=1\) directly, and
for \(b\ge2\) use the lower bound \(13b^2-33b+110>0\).
Reduce to \(a=c\), the previous case. All formulas agree at
ties. In fact these estimates give \(\mathcal E\ge50\) for
\(d_y>1,d_F=1\): in the first case \(b=2\) gives at least 71,
\(b=3\) at least 50, and \(b\ge4\) at least 86; the endpoint
\(b=1\) above gives 192.

### 3. Neither \(y\) nor \(F\) has deadline 1

Use the same \(G,H\) lower envelope to take \(d_G=1\). Now set
\(a=d_y,\ b=d_F,\ c=d_H\), with \(2\le a\le4,\ 2\le b\le7,\
1\le c\le7\). Define
\[
 \begin{gathered}
 C_4=C(a,b,1,c),\quad C_3=C(b,1,c),\quad
 D_b=C(a,1,1,c),\quad D_c=C(a,b,1,1),\\
 P=A_{(a,b,1,c)}(F,y).
 \end{gathered}
\]
The exact margin is
\[
 \mathcal E=39P-25C_4+81C_3+13(D_c-D_b)+78(b-c).
\]
Indeed \(N_{GF}=N-D_b/2-3(c+2)\) and
\(N_{HG}=D_c/2+3(b+2)\). For each order of \(a,b,c\), compute
\(C_4=(x+1)(z+2)(w+3)\) if \(x,z,w\) are the successive labels
in that order, and \(C_3=(\min(b,c)+1)(\max(b,c)+2)\).
Use \(P=C(a,a,1,c)/2\) if \(a\le b\) and
\(P=C_4-C(b,b,1,c)/2\) if \(b\le a\).
At ties either expression gives the same count.

For fixed \(a\), extend each of the six polynomials to the
indicated rectangle, using the indicated order in all minima,
maxima and products even outside its order region. It is affine
in \(c\) and concave in \(b\): if \(a\le b\) it is affine in \(b\);
if \(b\le a\) the coefficient of \(b^2\) is
\(-39(c+3)/2\) for \(b\le c\), and \(-39(c+1)/2\) for \(c\le b\).
Hence every value is at least the minimum of its four corners.
Each corner is at most cubic in \(a\). Put \(t=(a-2)/2\).
For values \(v_0,v_1,v_2,v_3\) of the corner at
\(a=2,8/3,10/3,4\), its cubic Bernstein coefficients on \(0\le
t\le1\) are
\[
 v_0,\quad
 \frac{-5v_0+18v_1-9v_2+2v_3}{6},\quad
 \frac{2v_0-9v_1+18v_2-5v_3}{6},\quad v_3 .
\]
The minimum coefficient at each corner, in order low–low,
low–high, high–low, high–high \((b,c)\), is as follows.
For example the high–high corner in \(abc\) has coefficient
vector \((1422,832,502,432)\).
\[
 \begin{array}{c|c|c|rrrr|r}
 \text{order}& b\text{ range}&c\text{ range}
 &\mathrm{ll}&\mathrm{lh}&\mathrm{hl}&\mathrm{hh}&\min\\ \hline
 abc &[a,7]&[a,7]&642&617&810&432&432\\
 acb &[a,7]&[a,7]&642&647&942&432&432\\
 bac &[2,a]&[a,7]&642&617&642&617&617\\
 bca &[2,a]&[1,a]&631&642&631&642&631\\
 cab &[a,7]&[1,a]&636&642&1356&942&636\\
 cba &[2,a]&[1,a]&636&642&636&642&636
 \end{array}
\]
These are corner coefficients from six fixed polynomial formulas,
not a sign check on exterior deadline profiles. Bernstein basis
functions are nonnegative and sum to one, so this proves
\(\mathcal E\ge432>0\) throughout the final part.

The group inequality (6b) now follows from exact original
insertion counts, a lower-envelope argument, and fixed
low-degree polynomial algebra. Its unique equality profile and
the true sharpness example above are unchanged. Both the
original-weight recombination and the strict \(q_0\)
contradiction following (6b) still apply verbatim.

## 审定更新：作者 \(q_0=.333334\) 下排除 538 条 B.6 真入口

**当前的来源结论是 \(538/831\)，余 293 条。** 这里要求 D9（下述证明实际只用最后极小元 \(y\) 的不可比度至多九），且已经进入作者 B.6 的真实均秩编号分支。更早正文中的 \(415/831\) 是只在严格反例门槛下的历史结论；新推导把那 **同一批** 415 条提升到 \(q_0\)，并另外排除互不相交的 \(m=4\) 原 123 条。不是额外增加 \(415+538\) 条。分母是作者的 B.6 固定终端行，不是 D9/W4/W5 目录，也不是 §13 的评分行。原作者不限度数的证书、其他附录分支均保留。

### 原律接口与三条整数孔数界

令 \(q\) 为所有逆向概率的上限，最后取作者 \(q_0=.333334\)：在原均秩编号中，较大标签在原扩张中先于较小标签的概率至多 \(q\)，若可比则逆向概率为零。这里 \(y=m\) 是最后一枚真极小元，\(x=m-1\) 是相邻的真非极小标签，且 \(x\parallel y\)。记 \(d=|D(x)|\)。删除 \(y\)，固定完整删后词 \(\rho\)，按原律诱导的 \(K/e(P)\) 权重取期望；\(K\) 是首个真 \(y\) 后继的删后秩，无后继取末孔，\(1\le K\le10\)。其他实名 \(v\) 在此词的一基秩记 \(R_v\)。对任一其他实名 \(z\) 令
\[
 p_\rho=\Pr(y\prec x\mid\rho)=\frac{\min(R_x,K)}K,\qquad
 B_z=\min(R_z,K)=1+\#\{v:R_v<R_z,\ R_v<K\},
 \qquad q_\rho=\Pr(z\prec y\mid\rho).
 \tag{7}
\]
于是 \(K=B_z+Kq_\rho\)。式 (7) 中计入 \(B_z-1\) 的每点都与 \(y\) 真不可比；没有假定删后的词均匀。在 \(R_x\ge2,3,4\) 时，\(24p_\rho+K\) 的统一下界分别是
\[
 f_2=97/7,\qquad f_3=17,\qquad f_4=98/5.
 \tag{8}
\]
若截断 \(K<R_x\)，左侧至少 \(25\)，而若 \(K\ge R_x\)，分别用 \(K+48/K,K+72/K,K+96/K\)。三项减去右侧的符号，由 \((K-7)(7K-48)\ge0\)、\((K-8)(K-9)\ge0\)、\((K-10)(5K-48)\ge0\)（\(1\le K\le10\) 为整数）直接给出。在 \(R_x\ge3,K=10\) 时，第三个位置下界另给 \(24p_\rho+K\ge17+.2\)。

### 同一批 \(m\ge5\) 的 415 条，在 \(q_0\) 下全部排除

若 \(R_0\le R_x\) 且 \(R_0\le10\)，则 (7) 逐词给 \(p_\rho\ge R_0/10\)，无须限制 \(x\) 的不可比度。\(m\ge6\) 时，任选四枚原编号早于 \(x\) 的实名，以一加其中先于 \(x\) 的实际个数为 \(R_0\)。它们各以至少 \(1-q\) 的概率在 \(x\) 前，故 \(q\ge (5-4q)/10\)，即 \(q\ge5/14>q_0\)。若 \(m=5,d\ge2\)，用 \(R_0=1+d+\sum_{v\notin D(x),\,v<x\ {\rm in\ labels}}[v\prec x]\)，其中和只含前三个标签。这给 \(q\ge[4-(3-d)q]/10\)，即 \(q\ge4/(13-d)\)，在 \(d=2,3\) 两种情形分别为 \(4/11,2/5\)，均超过 \(q_0\)。

尚余 \(m=5,d=1\)。设 \(r\) 为前三枚实名中两枚非真前驱在删后词先于 \(x\) 的个数，\(R_x\ge2+r,\ \mathbf E r\ge2(1-q)\)。由 (8) 的弦式
\[
 24p_\rho+K\ge97/7+(201/70)r
\]
（\(r=1\) 还剩 \(19/70\)），真权回混给
\[
 \mathbf E K\ge 98/5-(1041/35)q .
 \tag{9}
\]
若第六个真实标签 \(z\) 存在，则 \(z\) 前排除 \(y\) 的四枚实名均与 \(y\) 不可比。若 \(z\parallel y\)，\(z\) 自身也占去一个名额，因此在 (7) 中最多再有四枚编号晚于 \(z\) 的不可比点可使 \(B_z-1\) 增加。它们先于 \(z\) 的概率各至多 \(q\)，所以 \(\mathbf EB_z\le5+4q\)。由 \(Kq_\rho\le 10q_\rho\)、\(\mathbf E q_\rho\le q\)，得 \(\mathbf EK\le5+14q\)。若 \(y<_P z\)，则 \(q_\rho=0\)，最多有五枚额外逆向实名，直接得 \(\mathbf EK=\mathbf E B_z\le5+5q\)。若第六标签根本不存在，逐词 \(K\le5\)。这些情形均与 (9) 在 \(q=q_0\) 不相容；使用最弱的共同上界 \(5+14q\) 已迫使
\[
 q\ge511/1531,\qquad 511/1531-q_0=332823/765500000>0 .
\]
三支合计排除作者原 \(m\ge5\) 的 415 行，不使用 A.9 位移界。

### 新的 \(m=4\) 两条原律出口

**\(d=1\)，首枚按实名编号的真 \(y\) 后继不晚于第 7 标签。** 两种 B.6 真入口均有前四个实名 \(a,b,x,y\)，\(D(x)=\{a\}\)。于是 \(R_x\ge2+[b\prec x]\) 且 \(\Pr(b\prec x)\ge1-q\)。由 (8) 知 \(24p_\rho+K\ge13.8+3.2[b\prec x]\)，进而
\[
 \mathbf EK\ge17-27.2q .
\]
取编号最早的真 \(y\) 后继 \(z\)，所以 \(B_z=K\)。在 \(z\) 之前编号的 \(y\)-不可比实名至多五枚。若实际有 \(s\le5\) 枚，则其它至多 \(9-s\) 枚只能通过逆向先于 \(z\) 才计入 (7)，得 \(\mathbf EK\le1+s+(9-s)q\le6+4q\)。合并给 \(q\ge55/156>q_0\)，排除 108 行。

**\(d=2\)，不要求任何早 \(y\) 后继。** 原入口是 \(a<_P b<_P x\)，且 \(y\) 是第四个标签，所以 \(R_x\ge3\)。由 (8) 及 \(K=10\) 的余量，
\[
 17\le24p_\rho+K-.2[K=10]\le24p_\rho+B_z+9.8q_\rho,
 \tag{10}
\]
其中 \(z\) 为实际第五个标签。后一不等式在 \(K=10\) 时用 \(q_\rho\le1\)，其它 \(K\le9\) 时直接成立。若 \(y<_P z\)，则 \(q_\rho=0,\ \mathbf EB_z\le4+6q\)，由 (10) 得 \(17\le4+30q\)。若 \(z\parallel y\)，则 \(z\) 占一枚不可比名额，前三枚先号实名之外至多五枚可计入 (7)，于是 \(\mathbf EB_z\le4+5q,\ \mathbf E q_\rho\le q\)。由 (10) 得 \(17\le4+38.8q\)，即 \(q\ge65/194>q_0\)。原 15 行都有实际第五实名；若单独用引理而 \(z\) 不存在，直接 \(K\le4\) 也足够。这项排除不要求任何指定的 \(z\) 真前驱。

### 固定原行、排重和两个真校准

来源仍是作者 v2 [B.6.5 印刷表](https://hexagonmath.org/pdf/2612.02085v2#page=67) 所指的[固定 831 行 JSONL](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/certs.jsonl.txt)，其数据 blob 为 5bfa5b7fcad59cbd295950f3f9a9942fad8c81ae。核对作者 [scope.py](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/scope.py#L20-L38)：\(m=4\) 为 full 模式，掩码是原均秩序的实际绝对标签 \(1,\ldots,k\) 的完整严格前驱集；因此后续掩码中的位 \(8\) 恰表示真等 \(y=4\)。原行键为 \((t,m,D)\)，不是无标签形状或仅 \(D\) 的归并。[原 check.py](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/check.py#L9-L37) 采用同一键。始终按固定源码的一基行号：

* 既有 \(m\ge5\) 的 415 行恰为 147–335、606–831。由于 \(m\) 是原真实入口，不会误把 \(m=7,8\) 的虚拟底点或省略实名当本题标签。
* \(m=4,t=2,d=1\) 取 120–124、126–131；第一枚真等 \(y\) 的标签为 5 的有 5 行，为 6 的有 6 行。
* \(m=4,t=2,d=2\) 取 132–146 全 15 行；首等标签为 5 的有 4 行，为 6 的有 5 行，剩余 6 行在所选前缀中无 \(y\) 后继。
* \(m=4,t=3,d=1\) 取 433–605 中第 5 至第 7 掩码至少一枚含位 \(8\) 的 97 行。确切为 438–443、448–451、457–462、466–468、478–483、486–487、489、491–497、500–501、511–516、519–520、522、524–530、533–534、542–547、549、552–553、555、561–566、568、571–572、574、580–585、587、589、591–597、599–605。按首等标签 \(5,6,7\) 分为 \(6,42,49\) 行。

固定 JSONL 的 831 个原行键全不同，新增 123 行甚至没有与其余任何行相同的裸掩码串；和旧 415 行的原键交集为空。余下 293 行中，209 行为 \(m\le3\)，84 行为 \(m=4,d=1\) 且前缀到第七实名仍未见 \(y\) 后继（两、三个极小元支路各 8、76 行）。先前的短截止或同前驱外部极小元子类不另计整行。

两个独立按原线性扩张复算的校准例，完整前驱掩码均为零基：

* 原第 516 行前缀 \((0,0,1,0,5,7,15)\)，追加四枚掩码 \(55\)。最大不可比度为 9，\(e(P)=8136\)，\(N(y\prec x)=2976\)。前七实名秩和为 \((11976,21024,23952,35040,40824,43392,70080)\)，其余四枚各 \(72672\)。此例首枚真 \(y\) 后继确为第七标签，但 \(y\prec x\) 已超过 \(q_0\)。
* 原第 136 行前缀 \((0,1,3,0,7,7)\)，取完整模型 \((0,1,3,0,7,7,7,7,7,7,127,911)\)。最大不可比度亦为 9，\(e(P)=23688\)。前四实名秩和为 \((26208,52416,78624,123984)\)，六枚后继各 \(172368\)，两顶点各 \(266112\)。\(N(y\prec x)=7560,\ N(z\prec y)=7392\)，其余五枚同层实名各有 \(11844\) 词先于第五实名 \(z\)。两个局部比较虽低于三分之一，全局多数条件并不成立。两例都是原律与真实支持校准，不是满足全局 \(q_0\) 假设的实例。

**独审与范围。** 新的 123 行分别通过原文键核对和数学独审；对旧 415 行的 \(q_0\) 加强另外逐支独审。只读原行数据，未执行作者验证器。结论只针对实际均秩编号、上述最后极小元的不可比预算及作者门槛；未改变任何 D9 目录等级。

## 再补三条：当前排除 \(541/831\)，余 290 条

在同一作者 \(q_0=.333334\) 的真实均秩入口下，再排除 [B.6.5 固定源码](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/certs.jsonl.txt#L110-L112) 的一基行 110–112。源码 blob 仍为 5bfa5b7fcad59cbd295950f3f9a9942fad8c81ae。这三个原键的 \(t=2,m=3\)，\(D\) 依次为 \((0,1,0,4),(0,1,0,5),(0,1,0,7)\)。[scope.py L20–24](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/scope.py#L20-L24) 在此使用真实标签全编号，故 \(y=3\) 是真极小元，\(x=2\) 真等标签 \(1\)，且 \(z=4\) 真等 \(y\)。

仍只要求 \(y\) 的不可比度至多 9。删去 \(y\) 后 \(K\le10\) 且 \(R_x\ge2\)，所以 (8) 给 \(24p_\rho+K\ge97/7\)，按原权回加得 \(\mathbf EK\ge97/7-24q\)。又因 \(z\) 是真 \(y\) 后继，(7) 有 \(B_z=K\)。在 \(z\) 前编号且与 \(y\) 不可比的点只有标签 1、2；其它最多七点，只在逆向先于 \(z\) 时才能计入 \(B_z-1\)。故 \(\mathbf EK\le3+7q\)，迫使
\[
 q\ge76/217>q_0 .
\]
这三条的原键 \((t,m,D)\) 与上节已排除的 538 条不交，现为 **541/831，余 290 条**。来源和数学分别经过独审；旧核验器未运行。范围仍是作者门槛下的实际均秩入口与 \(y\) 的度预算，不是 B.6 的不限度数证明，也不改变任何目录等级。


## 边界 \(z_8\)：原律插位、短尾排除和一个非均匀对照

本节只论 \(m=4,\ |D(x)|=1\) 且编号最早的真 \(y\) 后继恰为 \(z=z_8\) 的条件域。前四枚按均秩依次为 \(a,b,x,y\)，约定 \(D(x)=\{a\}\)（若唯一前驱是第二标签，则以下以 \(a\) 指该前驱、以 \(b\) 指另一枚旧实名）。沿用 \(q\) 的逆向比较上界、原律删 \(y\) 投影、\(K\) 和 \(p_\rho=\min(R_x,K)/K\)。这里只给条件排除和反校准，不接收新的整行。

**整数切口。** 令 \(J=[b\prec x]\)。在 \(1\le K\le10\) 内，\(R_x\ge2+J\) 给
\[
 24p_\rho+K\ge \frac{97}{7}+\frac{22}{7}J .
 \tag{11}
\]
若 \(J=0\)，唯一可能取等是 \(R_x=2,K=7\)，用
\(K+48/K-97/7=(K-7)(7K-48)/(7K)\ge0\)；
若 \(J=1\)，则为 \(R_x=3,K=8\) 或 \(9\)，用
\(K+72/K-17=(K-8)(K-9)/K\ge0\)。
若 \(R_x>K\)，直接用 \(p_\rho=1\)。原权回混给
\[
 \mathbf EK\ge17-\frac{190}{7}q ,
 \qquad h_z=1+\mathbf ER_z\ge1+\mathbf EK .
 \tag{12}
\]
最后一个不等式无需指定 \(z\) 在每条词中实际是第一个真后继；\(R_z\ge K\) 即够。

**只余两个合资格的晚点时。** 编号在 \(z\) 前、与 \(y\) 不可比的标签恰有六枚。其余最多三枚与 \(y\) 不可比的晚点，各只能通过编号逆向事件 \(t\prec z\) 贡献到 \(K-1\)。若 \(\nu(y)\le8\)，或者其中有一枚晚点真在 \(z\) 后，则可贡献的晚点最多两枚，故
\[
 \mathbf EK\le7+2q,\qquad q\ge35/102>q_0.
\]
更一般地，只要 \(q=q_0\) 尚可能成立，必有三枚晚点 \(t_i\)，均与 \(z\) 真不可比，且各有
\(\Pr(R_{t_i}<K)\ge10-(204/7)q\)。这是用另两枚贡献各至多 \(q\) 得出的实际事件必要条件。

**真总点数 \(n\le14\) 时。** 此处单独加入作者
[v2 Appendix B.8.1，PDF 页 69–71](https://hexagonmath.org/pdf/2612.02085v2#page=69)
的均秩差下界：在作者的 \(q_0=.333334\) 域，邻位差大于
\(.66399\)，跨三个间隔的差至少 \(2.1\)。
若 \(n<14\)，只在顶部补全序至 14，旧秩分布不变；跨入补点的每个
新间隔至少为 1。故补过的四个连续位置若跨入补点，也满足跨三间隔
下界（\(1+2\cdot .66399>2.1\)）。对 \(0\le j\le6\)，
\[
 h_{8+j}-h_8\ge 2.1\lfloor j/3\rfloor+.66399(j\bmod3).
\]
七枚固定实名的平均秩之和至多 \(8+\cdots+14=77\)，因为每条原词中
这七枚的秩都互异（补点时仍逐词成立）。所以
\[
 h_8\le\frac{77-5\cdot2.1-6\cdot .66399}{7}
       =\frac{3125803}{350000}
       <\frac{3133327}{350000}=18-\frac{190}{7}q_0 .
\]
与 (12) 矛盾。本段用的是 B.8.1 的秩差输入和逐词顶部补点，不用
A.9 位移网格，也不从局部前缀猜测全偏序大小。

**同一真宿主上的非均匀对照。** 下面不是一个满足作者条件的原均匀偏序。
它说明不调用真正的原律关联，只用逐底词恢复 \(y\)、所有固定反向概率
上界、真不可比预算与均秩顺序，不能推出排除。

取实名顺序
\(a,b,x,y,5,6,7,z,T_3,T_1,T_2,U_1,U_2,U_3\)，零基完整前驱掩码为
\[
 (0,0,1,0,7,7,7,127,7,7,519,255,2303,6655).
\]
等价地，由 \(a<x\)，\(b,x<5,6,7,T_1,T_2,T_3\)，
\(5,6,7,y<z<U_1<U_2<U_3\)，\(T_1<T_2,\ T_3<U_3\)
生成并取传递闭包。逐点不可比度依次为
\((2,3,2,9,6,6,6,3,9,9,9,3,3,2)\)，因此宿主为真 D9，
且 \(z\) 确是编号最早的真 \(y\) 后继。

只给下表四条合法删后词正权。在每条词的全部 \(K\) 个真实合法孔中
等权恢复 \(y\)，每个补全的权在同一个分母 7560 下如下。
\[
\begin{array}{l|r|r}
\text{删后实名词}&K&\text{每补全权的分子}\\ \hline
 a,x,b,6,5,7,z,U_1,U_2,T_3,U_3,T_1,T_2&7&360\\
 a,b,x,T_3,5,6,7,z,T_1,T_2,U_1,U_2,U_3&8&126\\
 a,b,x,7,T_3,5,6,z,T_1,T_2,U_1,U_2,U_3&8&189\\
 a,b,x,T_1,T_2,5,6,7,z,T_3,U_1,U_2,U_3&9&280
\end{array}
\]
因此 \(K=7,8,9\) 的各质量恰为 \(1/3\)，\(\mathbf EK=8\)，
且每个 \(T_i\) 先于实际首后继的质量为 \(1/3\)。
秩期望的分子，按上面给出的实名顺序，为
\[
 (8515,19910,22665,34020,47076,49831,54422,68040,
   68481,69160,77000,83160,90720,100800),
\]
严格递增。这里每条底词中实点 \(v\ne y\) 的条件平均秩为
\(R_v+\min(R_v,K)/K\)，\(y\) 为 \((K+1)/2\)。
对不含 \(y\) 的比较，把支持该方向的底词对应 \(K\) 乘每补全权；
对 \(v\prec y\) 使用 \((K-R_v)_+\) 乘每补全权，另一方向取补。
如是得到所有固定反向计数的最大分子是 2520；
\(N(y\prec x)=2505\)，且 \(N(5\prec y),N(6\prec y),N(7\prec y)\)
分别为 2316、2081、1522。故所有这些反向概率均不超过 \(1/3\)。

四条底词及全部逐词补全都是真的，但选择性投影边际并不是
全宿主均匀扩张的真实边际 \(K/e(P)\)。具体地，
\(h_x-h_b=2755/7560\)、\(h_{T_3}-h_z=441/7560\)，均违反
正常原律在作者假设下的邻位间距输入。
这正区分了「如实恢复一枚点」和「投影本身也由完整原律诱导」。
本节不改变 **541/831** 的判定，也不改变目录等级。

## 再补九条：借助 D9 位移界，累计排除 \(550/831\)，余 281 条

仍取作者 \(q_0=.333334\) 和真实均秩编号。下列九条 [B.6.5 原行](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/certs.jsonl.txt) 均为 \(t=2,m=3\)，数据 blob 仍是 5bfa5b7fcad59cbd295950f3f9a9942fad8c81ae。按[作者 full 模式](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/scope.py#L20-L24)，掩码读取真实标签的完整严格前驱集。以下是一基行号和逐行掩码：

| 原行 | 完整前缀掩码 |
|---:|---|
|30|\((0,1,0,1,4)\)|
|31|\((0,1,0,1,5)\)|
|32|\((0,1,0,1,7)\)|
|35|\((0,1,0,1,13)\)|
|36|\((0,1,0,1,15)\)|
|105|\((0,1,0,3,4)\)|
|106|\((0,1,0,3,5)\)|
|107|\((0,1,0,3,7)\)|
|109|\((0,1,0,3,15)\)|

此处 \(x=2\) 真等标签 1，\(y=3\) 真极小，\(z=5\) 真等 \(y\)，而标签 4 不等 \(y\)。由 (7)–(8)，删去 \(y\) 的真孔数 \(K\le10\)、\(R_x\ge2\)，故 \(\mathbf EK\ge97/7-24q_0\)。又因为 \(z\) 真等 \(y\)，每条完整原扩张都让 \(z\) 出现在至少第 \(K+1\) 位：删后词中的 \(R_z\ge K\)，恢复 \(y\) 必在 \(z\) 前。按同一原律求均值得
\[
 h_5\ge \mathbf EK+1\ge104/7-24q_0=6.857126857\ldots .
\]
但[已独审的 D9 位移界 §5.1](https://github.com/YinzhuCheng/one-third-two-thirds/blob/71b2039313e8e3863a46b18abe2f54b8151c7d7d/research/d9/EARLY_PREFIXES_V2_A9_D9_WIDTH4_DISPLACEMENT_PAPER_2026-12-16.md#L146-L185)给 \(h_5\le 5+D_*<5+1.782493\)，矛盾。这里用的是不依赖作者 A.9 网格的 D9 位移替代，不是给 \(y\) 单点加度预算就能推出的位移界。

九个原键与前面排除的 541 个原键不交。因此 **D9 下累计排除 550/831，余 281 条**；此前 541 条仍保留较强的适用范围（只要求 \(\nu(y)\le9\)），新增九条另需上述位移界，在 D9 中可用。来源和计算分别独审。这个计数只针对作者 B.6 真入口，不撤销不限度数的原证书，也不更改任何 D9 原目录等级或分母。


## \(z_8,\ n\le14\)：用原律前七秩和，不必调用 B.8.1

保留 (11)–(12) 的假设与符号：\(m=4,\,|D(x)|=1\)，\(y\) 极小且
\(\nu(y)\le9\)，编号最早的真 \(y\) 后继恰为 \(z=z_8\)，
所有编号逆向概率至多 \(q_0=.333334\)。这里 \(n\le14\) 是整个
真偏序的大小上界，不是某个所选前缀的长度。仍有
\(\mathbf E K\ge17-(190/7)q_0\)，\(h_8\ge1+\mathbf E K\)。

固定一条删 \(y\) 的完整真词，令 \(L\) 为在实际截止 \(K\) 前出现、
编号至少 8 的点数。截止前的 \(K-1\) 个点中，编号至多 7 且
不同于 \(y\) 的点至多六枚，故 \(L\ge(K-7)_+\)。
在这条底词的 \(K\) 个合法孔中等权恢复 \(y\)。每个这类晚点 \(v\)
有 \(K-R_v\) 个孔使它先于 \(y\)；其删后秩互异，故
\[
 \mathbf E\big[\#\{v\ge8:v\prec y\}\mid\rho\big]
 \ \ge\ \frac{L(L+1)}{2K}\ \ge\ \frac{K-7}{8}.
\]
末个不等式在 \(K\le7\) 直接成立；对 \(K=8,9,10\)，下界分别
为 \(1/8,3/9,6/10\)，均不少于右端。晚点均指原实名，
不把条件组或整条删后词等权。逐原词有恒等式
\[
 \sum_{i=1}^{7} f_i
 =28+\#\{(i,v):1\le i\le7<v,\ v\prec i\}.
\]
右侧已包含所有上述 \(v\prec y\) 的跨口逆转。按诱导原权回加，
\(\sum_{i=1}^7 h_i\ge28+(\mathbf EK-7)/8\)。

若 \(n<14\)，在全偏序上面作顺序和、补一条真顶链至 14；
旧词、秩与切口均不变。这里仅用[作者 A.6 的解析邻位差](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/ranks/width-32-gap.tex.txt#L405-L412)
\(\rho=.6666\)，及[已独审四个连续标签间距引理，式 (5)](https://github.com/YinzhuCheng/one-third-two-thirds/blob/c7c71055df36cb8ab5a33590655141e536d94db0/research/d9/EARLY_PREFIXES_A9_FOUR_LABEL_SPACING_AND_SIX_MAXIMA_SUBDOMAIN_2026-12-16.md#L49)在共同反链为空
（\(S=0\)）时的跨三间隔下界 \(s=2.043\)。
跨入补点的邻位差至少为 1，跨三个间隔若有新间隔则至少为
\(1+2\rho>s\)。因而后七个均秩相对 \(h_8\) 的下界为
\(0,\rho,2\rho,s,s+\rho,s+2\rho,2s\)。在同一原律下，
\[
 \begin{aligned}
 105=\sum_{i=1}^{14}h_i
 &\ge 28+\frac{\mathbf EK-7}{8}+7(1+\mathbf EK)+5s+6\rho\\
 &\ge 105+\frac{519}{2800000},
 \end{aligned}
\]
矛盾。最后一步仅代入 \(\mathbf EK\ge17-(190/7)q_0\) 和
\(5s+6\rho=14.2146\)。

这给了同一 \(z_8,\ n\le14\) 子域的第二种排除；前文 B.8.1
的证明仍可选用。新证明不调用 B.8.1 或 A.9 网格，也不要求
\(y\) 之外的点满足 D9 度数约束。只替换该真短尾子域的秩差输入，
不增加整行，不改变 D9 下 **550/831** 或仅用 \(y\) 度预算的
**541/831**，也不改变原目录等级。

## 审定更新：仅用最后极小元的度预算，排除 \(558/831\)，余 273 条

在作者 \(q_0=.333334\) 的实际均秩编号中，记所有逆向比较概率的共同上界为 \(q\)。以下只要求最后一枚极小元 \(y\) 的不可比度至多 9。上文 D9 的 550 条中，九个 \(t=2,m=3\) 的第五标签首等原键现可**不调用 A.9 位移界**排除；它们不是新的净增。新增八个 \(t=2,m=4,d=1\) 原键。因此当前有 **\(558/831\) 条均在单点度预算与原 \(q_0\) 下排除，余 273**。上文的 \(n\le14\) 条件证明仍为独立替代，不作重复计数。以下两项接收完整原键，末项只结算真续接子域。

### 共同实名的原律正相关

对一个固定锚点 \(z\) 及一批不同于它的实名 \(V\)，有
\[
 \Pr(z\prec v\text{ 对所有 }v\in V)\ge\prod_{v\in V}\Pr(z\prec v),
 \tag{11}
\]
所有方向同时反转亦然。证明：在序多面体的均匀坐标 \(T\) 中，每个线性扩张对应等体积的单纯形。固定真实坐标 \(T_z=t\in(0,1)\)，切片具有正体积（任取一个合法同序，在 \(t\) 两侧给其余坐标留开区间）。将余坐标除以 \(t\)，以 \(\Omega_M\) 记真实约束不变、锚坐标固定为 \(1\)、其它坐标共同上界 \(M=1/t\) 的切片。其逐坐标最大、最小封闭，均匀测度满足 [FKG 不等式](https://math.bme.hu/~balint/oktatas/perkolacio/percolation_papers/fortuin_kasteleyn_ginibre.pdf#page=2)：在有限积格上取切片格点的指示密度，格条件成立，由格点逼近取极限。事件 \(T_v/t>1\) 都递增，故条件联合概率至少为各条件概率的乘积。

若 \(M\) 降低，新均匀切片正是原切片对“所有坐标都不超过新上界”这个递减事件的条件律。由 FKG，递增事件的条件概率不增。因此各 \(\Pr(z\prec v\mid T_z=t)\) 都同向单调于 \(t\)。按锚坐标的**真实边际**积分，同向函数的乘积积分至少为各积分的乘积（两项协方差非负，逐项归纳）；这给 (11)。坐标反射 \(T\mapsto1-T\) 转到对偶偏序，给反向版本。这里并未对任意混合直接使用正相关。

### I. 同九个第五标签首等原键，只用 \(y\) 的度

在 \(t=2,m=3\) 的九个原键取 \(a,x,y,w,z=1,2,3,4,5\)，\(D(x)=\{a\}\)，\(z\) 是第一枚按标签真等 \(y\) 的实名。让 \(U\) 计编号大于 5、与 \(y\) 不可比且在原词确实先于 \(z\) 的点数。\(a,x,w\) 都占 \(y\) 的不可比名额，所以最多有六个候选，且 \(\mathbf EU\le6q\)。式 (7) 的孔数满足 \(K\le4+U\)，\(R_x\ge2\)，故
\[
 p_\rho\ge\frac2{4+U}\ge\frac{8-U}{18}+\frac{[U=0]}{18}.
\]
后一式在 \(U=0\) 为等号，其余差为 \((U-2)^2/(18(4+U))\)。由 (11)，\(\Pr(U=0)\ge(1-q)^6\)；即使候选不足六个，这个统一下界仍成立。按原律取期望，得到
\[
 24q\ge 8+(1-q)^6.
\tag{12}
\]
在 \(q=q_0\) 时左边仅 \(8.000016\)，右边大于 \(8.08\)，矛盾。此前依赖 D9 位移界的第 30、31、32、35、36、105、106、107、109 行，现可仅用 \(y\) 的度预算。这九条原键已计在 550 条里，此处不增加计数。

### II. 相同完整前驱的双层回插：新增八条

在 \(t=2,m=4,d=1\) 取 \(a,b,x,y=1,2,3,4\)。极小元只有 \(a,y\)，且 \(D(b)=D(x)=\{a\}\)。令 \(p=\Pr(y\prec x),\ s=\Pr(x\prec b)\)。先删 \(y\)，沿用 (7)。若 \(x\) 不在首个真 \(y\) 后继之前，则 \(p_\rho=1\)，对应贡献已过线。否则固定首后继前的真实点集 \(I\) 与其后的完整实名词。\(I\) 是真的原下理想：其点均与 \(y\) 不可比且其余前驱均已出现。它的唯一极小元是 \(a\)，且这一条件组中 \(K=|I|+1\) 固定。

再固定 \(I\) 中删掉 \(x\) 的词。\(x\) 只真等 \(a\)，所以合法秩为 \(2,\ldots,h+1\)，\(h\ge1\)；每次重插保留同一 \(K\)，原权 \(K/e(P)\) 不变。故该组 \(\mathbf E p_\rho=(h+3)/(2K)\)，且 \(x\prec b\) 的概率至少 \(1/h\)：若 \(b\notin I\) 则恒真，否则把 \(x\) 放在第二位即真。于是
\[
 24p+\mathbf EK-\tfrac15\Pr(K=10)+9s\ge20.
\tag{13}
\]
所需整数不等式是 \(K+12(h+3)/K-\frac15[K=10]+9/h\ge20\)。\(h=1,2\) 使用 \(K+48/K\ge97/7,\ K+60/K\ge15.5\)（\(K=10\) 直接代入）；\(h=3\) 用 \(K+72/K-17=(K-8)(K-9)/K\)，在 \(K=10\) 恰有额外 \(1/5\)。此后增量 \(12/K-9/(h(h+1))\ge1.2-.75>0\)。

取真实标签 \(z=5\)。由 (7)，\(K-\frac15[K=10]\le B_z+9.8 q_\rho\)。若 \(z\parallel y\)，它占一个不可比名额，三个早实名外至多五枚更晚实名能逆序增加 \(B_z\)，故 \(\mathbf E B_z\le4+5q\)，\(\mathbf E q_\rho\le q\)。若 \(y<_P z\)，则 \(q_\rho=0,\ \mathbf E B_z\le4+6q\)。所以 (13) 给
\[
 20\le4+(24+9+14.8)q,\qquad q\ge80/239>q_0.
\]
[作者固定 B.6 原行](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/certs.jsonl.txt#L113-L125)中新增恰为一基 **113–119、125**；它们以 \((0,1,1,0)\) 开头，后缀依次为 \((1),(3),(5),(7,1),(7,3),(7,5),(7,7),(7,23)\)。在 [full 模式](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/scope.py#L20-L24)这些是实际完整严格前驱。按原键 \((t,m,D)\) 与现有 550 条不交；同一 \(t=2,m=4,d=1\) 的另外十一条已由早后继证明计入。

### III. 真第八标签首等：只结算续接子域

设 \(t=3,m=4,d=1\)，实名 \(a,b,x,y=1,2,3,4\) 中 \(a,b,y\) 极小且 \(D(x)=\{a\}\)。现要求 \(z=8\) 是按真实编号的首个 \(y\) 后继。让 \(U\) 计编号更晚、与 \(y\) 不可比而确实先于 \(z\) 的实名，则最多三枚，\(K\le7+U,\ \mathbf EU\le3q\)。令 \(C=[x\prec b]\)，故 \(R_x\ge3-C\)。我们有
\[
 p+\frac{s}{8}\ge\frac5{12}-\frac{\mathbf EU}{24}
                       +\frac1{120}\Pr(U=3).
\tag{14}
\]
当 \(U=1,2,3\)，逐词 \(p_\rho+C/8\ge3/(7+U)\)，此值逐个不小于右边的相应逐词项。\(U=0\) 唯一可能欠账的真词有 \(K=7,\ R_x=2,\ x\prec b\)，其差为 \(-1/168\)。首个 \(y\) 后继之前恰好是六枚早实名 \(a,b,x,5,6,7\)，开头为 \(a,x\)。按删除 \(b\) 后的完整骨架分组，欠账的 \(b\) 可占第 3–6 位，至多四条。两种合法恢复是把极小点 \(b\) 移到 \(a\) 前或 \(a,x\) 之间；它们保持 \(K=7,U=0\)，分别产生 \(R_x=3,\ b\prec x\)，各有真余量 \(1/84\)。这是同一骨架的两条不同词，付足至多四个欠项；各骨架及其支付对象互不重叠，且全按同一 \(K/e(P)\) 回加。故得 (14)。

若 \(\mathbf EU\le.99\)，(14) 的右边至少为 \(5/12-.99/24>.3754\)。否则实际有三枚候选，每枚逆序概率大于 \(.99-2q_0>.32\)，由 (11) 的反向版本 \(\Pr(U=3)>.32^3\)。于是右边大于 \(5/12-3q_0/24+.32^3/120>.37527\)。两者皆大于左边的上界 \((9/8)q_0=.37500075\)。

这里只得到真续接排除：当前 \(t=3,m=4\) 余下 76 个完整前缀中，32 个长六、44 个长七，无一能读取第八标签，故 (14) **不新增整行**。

### 四个真模型及独审口径

以下是原律复算校准，不是满足全局 \(q_0\) 的模型。掩码均为零基且是完整前驱，最大不可比度均为 9。

* 原行 109 取 \((0,1,0,3,15,11,11,11,11,11,11,31,31)\)。共有 \(665280\) 词，\(N(y\prec x)=241920\)，六枚晚候选各有 \(211680\) 词先于 \(z=5\)。\(U=0,\ldots,6\) 的计数是 \(161280,151200,129600,100800,69120,38880,14400\)。
* 原行 114 取 \((0,1,1,0,3,3,3,3,7,7,15)\)。共有 \(109872\) 词，\(N(x\prec b),N(z\prec y),N(y\prec x)\) 为 \(35280,25872,48384\)，且首个 \(y\) 后继是第十一标签。
* 原行 472，第八标签首等：取 \((0,0,1,0,3,5,7,127,55,119,119,255,2303)\)。共有 \(23850\) 词，\(N(x\prec b)=7950,N(y\prec x)=8680\)，三个晚候选先于 \(z\) 的计数是 \(7866,6759,6759\)。真实 \(U=0,K=7\) 词在 \(R_x=2,3,4\) 三档的原词数为 \(3360,5040,1680\)。
* 原行 472，第九标签首等：取 \((0,0,1,0,3,5,7,7,255,119,247,511,2559)\)。共有 \(16188\) 词，\(b\prec a,x\prec b,y\prec x,10\prec9,11\prec9\) 的计数是 \(5396,5396,5312,5118,4470\)，均不超过 \(N/3\)；但 \(N(5\prec y)=6376>N/3\)。此完整真模型的实际外部极小元是 5、6、7、8，原行的长六前缀只显示其中两枚，不能拿前缀极小元数当真总数。该例只打破第九标签的这套固定局部比较，不是全局 \(q_0\) 反例。

共同锚点和两个支付论证、原键排重及四个模型的计数分别经过独审。已撤的 558 条只指作者 B.6 的真源入口，不改变 D9 原目录、任何等级或其它论文分母；未运行旧核验器。

## 审定更新：第六标签首等的同前驱补偿，572/831

在作者 \(q_0=.333334\) 的**完整真实均秩编号**下，再排除 14 个 B.6 原键；只用最后一枚极小元 \(y\) 的不可比度 \(\nu(y)\le9\)。在此前 558 个不同原键上净增 14，现为 **572/831，余 259**。这是对应实域内作者 B.6 原行的解析替代，不是无限度数版本或 D9/W4/W5 原目录等级，也与 §13 的分母无关。

### 同前驱补偿与真投影权

取 \(t=2,m=3\)，原实名 \(a,x,y,4,5,z=1,2,3,4,5,6\)。真极小元只有 \(a,y\)，\(D(x)=\{a\}\)。\(z\) 是**按固定均秩标签**最早的真 \(y\) 后继；实际某条扩张中首个真 \(y\) 后继可能不是 \(z\)。要求 \(w\in\{4,5\}\) 之一满足 \(D(w)=\{a\}\)，不要求 \(U(w)=U(x)\)。

沿用 (7)，在删去 \(y\) 的完整词 \(\rho\) 上，首个**实际出现**的真 \(y\) 后继删后秩为 \(K\)，\(R_x\) 为删后 \(x\) 秩，\(p_\rho=\min(R_x,K)/K\)。投影词真权为 \(K/e(P)\)，且 \(p=\mathbf E p_\rho=\Pr(y\prec x)\le q\)。令
\[
 V=\{v:\text{标签大于 }6,\ v\parallel y\},\qquad
 U=\#\{v\in V:v\prec z\}.
\]
早期四实名 \(a,x,4,5\) 都与 \(y\) 不可比；故 \(|V|\le5\)，\(\mathbf EU\le5q\)。实际首后继之前，除这四枚外只能是已计入 \(U\) 的点，故 \(K\le5+U\)。

设 \(g(k)=(2+1/(k-2))/k\)。给定 \(U=u\)，若 \(K<5+u\)，由 \(R_x\ge2\) 得 \(p_\rho\ge2/(4+u)\ge g(5+u)\)；后一差在 \(k=5+u\) 时为 \((k-3)/(k(k-1)(k-2))\)。若达到 \(K=5+u\)，首个实际后继前的真实点集 \(I\) 必含四枚早实名，特别是 \(x,w\)。固定 \(I\)、其后包括首后继的实名词及 \(I\setminus\{w\}\) 的内序。\(I\) 是原偏序中的真下理想，且 \(a\) 是其唯一极小元；所以把只等待 \(a\) 的 \(w\) 恢复到第二位合法，此次必有 \(w\prec x\)。真实后继可截短合法孔，总数仍至多 \(|I|-1=K-2\)。这些恢复不改变 \(K\) 或 \(U\)：\(z\) 在固定尾词内，\(w\notin V\)，其余点与 \(z\) 的相对次序不动。故组内权同为 \(K/e(P)\)，且
\[
 \mathbf E(R_x\mid\text{该组})\ge2+\frac1{K-2}.
\]
组内 \(R_x<K\)，于是两种情形合并给出 \(\mathbf E(p_\rho\mid U=u)\ge g(5+u)\)。

对整数 \(k=5+u\)，过 \(k=6,7\) 的割线满足
\[
 g(k)-\frac{207-17k}{280}
 =\frac{(k-6)(k-7)(17k-20)}{280k(k-2)}\ge0 .
\]
因此按原权回混，
\[
 280q\ge280p\ge122-17\mathbf EU\ge122-85q,
 \qquad
 \boxed{q\ge122/365>.333334}.
\tag{15}
\]
此证明不假设任意删后均匀律，不限制其它点的度，也未使用 A.9、后缀秩表或旧核验器。

### 原键排重与真边界

来源是作者 v2 [B.6.5](https://hexagonmath.org/pdf/2612.02085v2#page=67) 及其固定的 [831 个源行](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/certs.jsonl.txt#L19-L104)（blob 5bfa5b7fcad59cbd295950f3f9a9942fad8c81ae）。[完整模式](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/scope.py#L20-L38) 用实际编号及完整前驱。按 \((t,m,D)\) 重建，恰有 32 行在 \(t=2,m=3\) 显示真实最早标签 \(z=6\)，即 \(D(4),D(5)\) 都不含 \(y\)，而 \(D(6)\) 含 \(y\)。一基原行及两种覆盖条件如下：

| \(D(4),D(5)\) 完整掩码 | 原行 | 本次作用 |
| --- | --- | --- |
| \(1,3\) | 19–21、24、25、27、29；\(D(6)\) 依次为 4、5、7、13、15、23、31 | 加 7 |
| \(3,1\) | 39–41、43、46、47、49；\(D(6)\) 依次为 4、5、7、15、21、23、31 | 加 7 |
| \(3,3\) | 70–72、88–100、102、104 | 不加，缺 \(w\) |

两个新增族都是完整六标签原键，和此前 558 个键不交；未将另外两种 \(t=2,m=3\) 真域（首后继标签 7，或源前缀尚未显示后继）混入此门。第 43 行的真续接 \((0,1,0,3,1,15,11,11,27,27,27,47,47)\) 有 \(334320\) 个原词，\(N(y\prec x)=127680,\ N(5\prec x)=84000\)。同一模型真有 \(K=5+U\) 和少一孔两种组；例如 \(U=2,K=6\) 的 \(2160\) 词中恰有 \(720\) 词使 \(y\prec x\)，无逐组严格过线的假设。

**补集的部分域，不新增整行。** 若 \(\nu(y)\le7\)，不需 \(w\)：\(|V|\le3\)，且
\[
 p_\rho\ge\frac2{5+U}\ge\frac{7-U}{18}+\frac{[U=0]}{90},
 \qquad \Pr(U=0)\ge(1-q)^3
\]
（后一式用前节的真实锚点 (11)）。故 \(21q\ge 7+(1-q)^3/5\)，仍与 \(q_0\) 矛盾。度八、九的边界是真模型，而非等权抽象组：接在原行 104 上，分别取 \((0,1,0,3,3,31,27^{\times4},63,63)\) 和 \((0,1,0,3,3,31,27^{\times5},63,63)\)。原词数分别是 \(20160,168000\)；\(y\prec x\) 计数是 \(6720,53760\)，每个 \(v\in V\) 先于 \(z\) 的计数是 \(6048,51072\)。它们都逐投影满足 \(K=5+U,\ R_x=2\)。但 \(4\prec y\) 的计数分别为 \(8400,73920\)，且 \(5\prec4\) 分别为 \(10080,84000\)，故二者**不满足全局 \(q_0\)**，只否定丢掉 \(w\) 后沿用上述局部比较就必然过线。

**补集猜想，未证也未计入：** 在 \(D(4)=D(5)=\{a,x\}\) 且 \(\nu(y)\le9\) 的这个真均秩模型中，是否恒有
\[
 \max\bigl(\Pr(y\prec x),\,\Pr(4\prec y),\,\Pr(5\prec4),\,
                 \max_{v\in V}\Pr(v\prec z)\bigr)>q_0
\]
（空 \(V\) 忽略内层最大值）？上面的真反控只说明不能省掉新增比较，不证明此猜想。

数学、源键及三个校准模型计数已分别独审。仅上述 14 条是新的整行排除；18 条补集仍未在 \(\nu(y)\le9\) 下签收。

### (16) 两枚中间点都等待 \(x\)：至多一个晚点可越过 \(b\)

本项只处理上述 \((3,3)\) 补集的真子域，不新增原行。记 \(b=4,c=5\)，故 \(D(b)=D(c)=\{a,x\}\)，保留真标签 \(z=6\)、\(\nu(y)\le9\) 及式 (7) 的原投影权。仍令 \(V=\{v:\text{标签大于 }6,\ v\parallel y\}\)。附加的真实关系条件是：\(V\) 内至多一枚 \(v\) 不满足 \(b<_P v\)。有这种 \(v\) 则记 \(G=[v\prec z]\)，否则设 \(G=0\)。

在固定删 \(y\) 的完整词 \(\rho\) 中，令 \(s_\rho=\Pr(b\prec y\mid\rho)\)、\(C=[c\prec b]\)，并令 \(L\) 为先于 \(b\) 且先于首个**实际出现**的真 \(y\) 后继的 \(V\) 点数。任何这种点既未被 \(b\) 真卡住，又先于 \(z\)，故 \(L\le G\)。原律下还有精确恒等式
\[
 \mathbf E(L/K)=
 \Pr(y\prec b,\ \text{\(y\) 在原词中的紧邻前一枚点属于 \(V\)}).
\]
每枚符合定义的晚点恰贡献其紧后一真插孔。

因为 \(R_x\ge2\) 且 \(K\le10\)，\(p_\rho\ge\min(2,K)/K\ge1/5\)。若 \(b\) 在截止前，删后秩恰为 \(R_b=3+C+L\)，故 \(s_\rho=1-R_b/K\)。若 \(b\) 在截止后，则 \(s_\rho=0\)；截止前只有 \(a,x,c\) 中已经出现者和纳入 \(L\) 的晚点，故 \(K\le3+C+L\)。于是对 \(K\ge4\) 两种情形都给出
\[
 s_\rho+\tfrac32p_\rho\ge1-\frac{C+L}{K}.
\]
第二种情形使用 \(3\ge K-C-L\)，不需要假设 \(x\) 在该词的实际秩等于 2。

逐词有
\[
 \frac{49}{50}s_\rho+\frac85p_\rho+\frac15(C+G)\ge1 .
\]
若 \(K\le3\)，\(p_\rho\ge2/3\) 已足够。若 \(K\ge4\) 且 \(C+G=0\)，在上一个不等式上增加 \(.1p_\rho-.02s_\rho\ge0\) 即得。若 \(C+G\ge1,K\le4\)，用 \(1.6p_\rho+.2\ge1\)。若 \(C+G\ge1,K\ge5\)，设 \(j=C+G\)，下界为 \(.98(1-j/5)+.13(.2)+.2j=1.006+.004j>1\)。按 \(K/e(P)\) 回混得到
\[
 \max\{\Pr(y\prec x),\Pr(b\prec y),\Pr(c\prec b),\Pr(v\prec z)\}
 \ \ge\ \frac{50}{149}\ >\ q_0 ,
\]
无 \(v\) 时第四项为零。因这些都是原编号的逆向比较，排除此真子域。

校准：原行 104 的完整掩码 \((0,1,0,3,3,31,3,27,27,27,63,63)\) 中唯一例外是 \(v=7\)。原词共 \(26640\) 条，上述四方向原计数依次为 \(8640,10800,13320,12528\)。这是真子域的计数校准，不是满足全局 \(q_0\) 的模型。未排除允许两个或更多晚例外的补集，故仍为 **572/831，余 259**；本项无判号表，不修改目录等级。

### (17) 两类真实晚点补完第六标签支：D9 中 590/831

仍取 \(t=2,m=3\)，实名 \(a,x,y,b,c,z=1,2,3,4,5,6\)，只有 \(a,y\) 为极小元，\(D(x)=\{a\}\)，\(D(b)=D(c)=\{a,x\}\)。\(z\) 按**固定均秩标签**是最早的真 \(y\) 后继，但不必是每条词的首个实际后继。令 \(V=\{v:\text{标签大于 }6,\ v\parallel y\}\)。始终用 \(\nu(y)\le9\)，并分别用一枚额外点的度预算：第一类用 \(\nu(v)\le9\)，第二类用 \(\nu(b)\le9\)。这两项在 D9 中自动成立。

**I. 某枚晚点既不等待 \(b\)，也不等待 \(c\)。** 在这样的 \(V\) 点中选标签最早的 \(v\)。\(v\) 的前驱不能等待 \(y,b,c\)，也不能是 \(y,b,c,z\)。编号是拓扑序；若有编号大于 6 的前驱，它也在 \(V\)，且是更早的同类点，矛盾。因此 \(D(v)\subseteq\{a,x\}\)。记 \(p=\Pr(y\prec x)\)、\(g=\Pr(v\prec z)\)。

先删 \(y\)，沿用 (7) 的真权 \(K/e(P)\)，写 \(B_x=\min(R_x,K)\)、\(p_\rho=B_x/K\)。若 \(K\ge2\)，有 \(B_x\ge2,\ K\le10\)，故
\[
 K-B_x+18p_\rho\ge K-2+36/K\ge10
\]
（末差为 \((K-6)^2/K\)）；\(K=1\) 时直接成立。用原完整词的绝对秩 \(A=f(\text{首个实际 }y\text{ 后继})\)、\(i=f(x)\)。逐删后词，若 \(R_x<K\)，恢复 \(y\) 的 \(K\) 个真孔给 \(\mathbf E((A-i)_+\mid\rho)=K-R_x+1-p_\rho\)；若 \(R_x\ge K\)，两边按 \(K-B_x+1-p_\rho\) 同为零。于是
\[
 \mathbf E(A-i)_+=\mathbf E(K-B_x)+1-p\ge11-19p.
\]

再**独立地改删 \(v\)**，不是从已删 \(y\) 的词继续删。设该完整投影词有 \(Q_v\) 个 \(v\) 真孔，真权为 \(Q_v/e(P)\)，对应删后秩记 \(A',i'\)。有 \(Q_v\le10\)，因为连续真孔之间的点都与 \(v\) 不可比。\(x\) 出现后 \(v\) 的真实前驱已齐：若 \(v\) 的首后继在 \(A'\) 之前，全部恢复都早于 \(z\)（且 \((A'-i')_+\le10\)，由 \(y\) 的预算）；否则从 \(x\) 紧后至 \(A'\) 前，至少 \((A'-i')_+\) 个真孔使 \(v\prec z\)。故 \(10g\ge\mathbf E(A'-i')_+\)。删 \(v\) 只可能使这段距离减一，且发生时必有 \(v\prec z\)。按原权回加得到
\[
 \boxed{19p+11g\ge11,\qquad q\ge11/30>q_0}.
\]
这里两项均是原编号的逆向比较，没有用 \(b,c\) 方向的假设。

**II. 所有 \(V\) 点至少等待 \(b,c\) 之一。** 同时删掉 \(b,y\)，固定完整底词；令 \(k\) 为底词首个原真 \(y\) 后继的秩。先恢复 \(b\)，再恢复 \(y\)。若 \(b\) 回插后的秩为 \(j\)，其权重是合法 \(y\) 孔数 \(K_j=k+[j\le k]\)；底词真权是 \(\sum_{\text{真 }j}K_j/e(P)\)。对每个 \(b\) 位置，记 \(p_\rho=\Pr(y\prec x\mid\rho)\)、\(s_\rho=\Pr(b\prec y\mid\rho)\)，其中 \(\rho\) 已恢复 \(b\)、尚未恢复 \(y\)。记 \(s=\Pr(b\prec y)\)、\(C=\Pr(c\prec b)\)。

先处理容易的词。若 \(x\) 在截止后，必有 \(p_\rho=1\)，没有亏额。若 \(x\) 在截止前，底词以 \(a,x\) 开始：\(c\) 及任何可能在截止前的 \(V\) 点都不能越过 \(x\)（后者真实等待 \(b\) 或 \(c\)）。若 \(c\) 在截止后且截止前尚有晚点，则 \(a,x\) 后第一枚只能等待 \(b\)，迫使 \(b\) 回插于第三位，此时 \(s_\rho+\tfrac32p_\rho=1\)。若截止前只有 \(a,x\)，回插 \(b\) 于第三位仍取等；若 \(b\) 放在截止后，则 \(K_j=3\)、\(p_\rho=2/3\)，也取等。若 \(c\) 在截止前但并非底词第三枚，在 \(a,x\) 后的第一枚也只能等待 \(b\)，同样迫使第三位恢复，无亏额。

剩下底词以 \(a,x,c\) 开始且 \(c\) 在截止前，故 \(4\le k\le9\)（删掉 \(b\) 后，最多余八枚 \(y\) 不可比点可在截止前）。\(b\) 真孔对应连续秩 \(3,\ldots,L\)，且 \(L\le11\)：\(b\) 只真等 \(a,x\)，删去 \(y\) 后至多剩八枚与 \(b\) 不可比，故在最晚孔之前至多十枚。\(j=3\) 的恢复零亏额，且 \(c\not\prec b\)；其余 \(j=4,\ldots,L\) 都满足 \(c\prec b\)。因 \(x\) 秩为 2，
\[
 K_j(1-s_\rho-\tfrac32p_\rho)=\min(j,k)-3.
\]
故真实逐位置亏额率 \((\min(j,k)-3)/(k+[j\le k])\) 随 \(j\) 非减。延长位置的加权平均上界可取至 11，尾项只作上界而**不算实际恢复**。这个上界的分子、分母分别为
\[
 F(k)=(k-3)(20-k)/2,\qquad T(k)=9k-3.
\]
恒有 \(9T-20F=10k^2-149k+573>0\)（判别式 \(-719\)）。因此每底词的实际亏额按 \(c\prec b\) 的真实恢复数以 \(9/20\) 足额控制。按原权回加得
\[
 \boxed{s+\tfrac32p+\tfrac9{20}C\ge1,\qquad q\ge20/59>q_0}.
\]
两类择一覆盖完整模型，无按词改比较、整数评分核或旧核验器。

**新增原键与校准。** [作者固定 B.6 原行](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/certs.jsonl.txt#L70-L104)（blob 5bfa5b7fcad59cbd295950f3f9a9942fad8c81ae）的确切一基行是 **70–72、88–100、102、104**。完整模式下它们恰为 \(t=2,m=3\)、前五掩码 \((0,1,0,3,3)\)、第六掩码含 \(y\) 的全部 18 个原键。70–72、102、104 长六，末掩码依次 4、5、7、23、31；88–100 长七，第六掩码 15，第七掩码依次 1、3、4、5、7、11、15、19、23、27、31、47、63。按 \((t,m,D)\) 与既有 572 行无交；与上节同前驱的 14 行合并，正好覆盖该 \(t=2,m=3\)、标签 6 首等的 32 个真原键。

* 第 89 行第一类真模型 \((0,1,0,3,3,15,3,3,11,11,63,63)\)，原词数 \(69120\)，\(N(y\prec x),N(b\prec y),N(c\prec b)\) 为 \(23040,28080,18360\)，两枚不等 \(b,c\) 的例外各有 \(32096\) 词先于 \(z\)。
* 第 93 行第二类真模型 \((0,1,0,3,3,15,11,11,19,19,27,63,63)\)，原词数 \(259200\)，同三计数为 \(86400,108000,111240\)，两枚只经 \(c\) 而不等 \(b\) 的例外各有 \(77940\) 词先于 \(z\)。两例均为 D9 和非降均秩编号，但不满足全局 \(q_0\)。
* 只限 \(\nu(y)=9\) 时，第二类的 \(9/20\) 价格确可失败：真模型 \((0,1,0,3,3,19,51,115,243,499,1015,2039,4087,8183,16375,32759)\) 的 \(\nu(b)=13\)，共有 124 词，同三计数为 \(26,28,114\)，左边原计数为 \(118.3<124\)。此模型不具备对应的均秩编号，也不是 D9；只是否定无 \(b\) 度限制的该插位不等式，不否定只限 \(y\) 度的原猜想。

两种插入证明、源键排重及真模型原计数分别经独审。**572 条仍只限 \(\nu(y)\le9\)；这新增的 18 条另用 \(\nu(v)\le9\) 或 \(\nu(b)\le9\)。故 D9 实域内 B.6 累计 590/831，余 241**。不改变原 D9 目录计数、Notion、证明等级或作者不限度数的断言。

### (18) 第七标签首等且此前晚点已等待 \(b\) 或 \(c\)：D9 中 598/831

保留 \(t=2,m=3\)、前五实名 \(a,x,y,b,c=1,2,3,4,5\) 与完整掩码 \((0,1,0,3,3)\)。令 \(z\) 为**按固定均秩标签**最早的真 \(y\) 后继，要求完整前缀已显示 \(z\)，且标签 6 至 \(z\) 前一标签的每一点都真等待 \(b,c\) 中至少一枚。现取 \(V=\{v:\text{标签大于 }5,\ v\parallel y\}\)。

若 \(V\) 有不等待两者中任一枚的点，选其中标签最早的 \(v\)。由门槛 \(v>z\)；若 \(v\) 有编号大于 5 的真前驱，它也必须与 \(y\) 不可比且不等待 \(b,c\)，与最早选择矛盾。又 \(y,b,c\) 不能为其前驱，故 \(D(v)\subseteq\{a,x\}\)，(17)-I 给 \(19\Pr(y\prec x)+11\Pr(v\prec z)\ge11\)，两项都是原编号逆向。若无这种点，(17)-II 的每个 \(V\) 点等待至少一支的完整真关系成立，给原三项界。两支证明均按原词中**实际最早**的真 \(y\) 后继确定 \(K\)，不曾把该后继固定成 \(z\)，也不需要 \(z\) 的标签等于 6。原两支给出同样的 \(q\ge11/30\) 或 \(q\ge20/59\)，均超过作者 \(q_0\)。

在 [作者固定 831 个源行](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/certs.jsonl.txt#L75-L87)（blob 5bfa5b7fcad59cbd295950f3f9a9942fad8c81ae）中，与既有 590 个完整键排重后，这一门恰新增一基 **75–77、79、81、83、85、87**。原键均为 \((t,m,D)=(2,3,(0,1,0,3,3,11,h))\)，\(h\) 依次为 \(4,5,7,15,23,31,47,63\)；第六标签真等 \(b\) 不等 \(y\)，第七标签真等 \(y\)。七个虽通过已见晚点检验、但未显示 \(z\) 的原键（78、80、82、84、86、101、103）不计；另外十个第六掩码为 3、虽已显示第七标签真等 \(y\) 的原键也不由此接管。

来源与转移分别经独审。新增八行依旧按 (17) 用到 \(\nu(y)\le9\) 及 \(\nu(v)\le9\) 或 \(\nu(b)\le9\)，故 **D9 实域内 598/831，余 233**；仅用 \(y\) 度的已签 572 条数目不变。未运行作者核验器，不改变 D9 原目录等级或其他范围。

### (19) 第六标签同前驱先放行：19 个结构化有限替代，D9 合计 617/831

本项不是纸笔解析撤除。保留作者 \(q_0=.333334\) 与真实均秩编号。设 \(t=2,m=3\)，前六实名为 \(a,x,y,b,c,v\)，完整掩码 \((0,1,0,3,3,3)\)。\(a<_P x\)，\(y\) 极小，\(b,c,v\) 两两不可比且均与 \(y\) 不可比；\(D(b)=D(c)=D(v)=\{a,x\}\)。以下在 D9 下证明四个固定逆向比较 \(y\prec x,b\prec y,c\prec b,v\prec c\) 不能都低于作者门槛。**不要求任何指定标签是真 \(y\) 后继，也不要求 \(y\) 有后继。**

**原律投影。** 删除 \(y,b,c,v\)，固定整条真实余词。孔的一基编号等于其后首枚余词点的秩，末孔取余词长加一。令 \(X\ge2\) 为余词中 \(x\) 的秩，\(d_y,d_b,d_c,d_v\) 分别是相应点的首个真后继的余词秩，无后继就用末孔。四枚互不可比，故合法孔的限制只来自余词。每枚已删去三位不可比同伴，余词至多剩六枚与之不可比的点；首个真后继之前至多再有全部真前驱，所以 \(d_y\le7\) 及 \(d_b,d_c,d_v\le9\)。

若 \(d_y\le X\)，所有恢复都使 \(y\prec x\)。否则 \(2\le X\le6\)，令 \(Y=d_y-X\) 及 \((B,C,V)=(d_b-X,d_c-X,d_v-X)\)，四者均为正整数；\(Y\le7-X\)，\(B,C,V\le9-X\)。三枚同前驱点的合法孔从 \(x\) 紧后开始。先后次序只按同一余词中的真实补全计数计算。

**带符号计数。** 一组等待同一开端的点若相对末孔数为向量 \(r\)，将其非降重排为 \(r_{(1)},r_{(2)},\dots\)。恢复数为
\[
 \mathcal C(r)=\prod_{i\ge1}(r_{(i)}+i-1).
\]
依次插入非降截止的点，已插的 \(i-1\) 点每个增加一个可用的实际位置，因为它们全在当前截止内；同一余词孔中不同顺序已在乘积内。用零基坐标，\(A(r;i,j)\) 表示第 \(i\) 点早于第 \(j\) 点的补全数。把两者的末孔都截成 \(\min(r_i,r_j)\)，得 \(\operatorname{clip}_{ij}r\)。截面内可互换两实名，因此
\[
 A(r;i,j)=
 \begin{cases}
 \mathcal C(r)-\mathcal C(\operatorname{clip}_{ij}r)/2,&r_i\le r_j,\\
 \mathcal C(\operatorname{clip}_{ij}r)/2,&r_i>r_j.
 \end{cases}
\]
未被截面保留的恢复中，短截止实名必先于长截止实名。

记 \(t=(B,C,V),\ s=(Y,B,C,V)\)。把 \(y\) 在 \(x\) 前后的真实恢复分开，完整组的分母为 \(N=X\mathcal C(t)+\mathcal C(s)\)，四项分子依次为
\[
 n=(X\mathcal C(t),\ A(s;1,0),\
           X A(t;1,0)+A(s;2,1),\
           X A(t;2,1)+A(s;3,2)).
\]
令 \(S=53n_1+34n_2+29n_3+33n_4\)，权重和为 149。\(3S-149N\) 对 \(X\) 的系数为 \(10\mathcal C(t)+87A(t;1,0)+99A(t;2,1)\ge0\)。因此可以仅在 \(X=2\) 上核对同一 \((Y,B,C,V)\) 的下界，而不重排任何真实余词。

**固定的有限整数核。** 在 \(1\le Y\le5\)、\(1\le B,C,V\le7\) 的 1715 个整参数上，下表给出 \(X=2\) 时 \(3S-149N\) 的各档最小值：

| \(Y\) | 1 | 2 | 3 | 4 | 5 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 最小值 | 44 | 24 | 56 | 36 | 16 |
| 一组达到最小值的 \((B,C,V)\) | \((1,2,7)\) | \((1,2,7)\) | \((1,3,7)\) | \((1,3,7)\) | \((1,3,7)\) |

复算伪代码（全用整数；截面 \(\mathcal C\) 由交换成对，除以 2 精确）：

```text
for Y in 1..5:
    smallest = +infinity
    for B,C,V in {1,...,7}^3:
        t = (B,C,V); s = (Y,B,C,V)
        Ct = Cprod(t); Cs = Cprod(s)
        N = 2*Ct + Cs
        S = 53*(2*Ct) + 34*A(s,1,0)
            + 29*(2*A(t,1,0)+A(s,2,1))
            + 33*(2*A(t,2,1)+A(s,3,2))
        smallest = min(smallest, 3*S-149*N)
    record(smallest)
```

其中 \(\mathrm{Cprod}=\mathcal C\)，\(A\) 用上式。整数域确实承重：同一带符号公式若形式上允许 \(Y=3,B=1,C=5/2,V=7,X=2\)，得到 \(-32\)；这不是合法偏序孔数，亦非真偏序反例。

实际参数还满足
\[
 N\le(10-X)(11-X)\bigl[X(9-X)+(7-X)(12-X)\bigr]
   =(10-X)(11-X)(84-10X)\le4608 .
\]
故每个非空真实组 \(S/(149N)\ge1/3+16/(3\cdot149\cdot4608)>q_0\)；在前述 \(d_y\le X\) 组，单第一项已给 \(53/149\)，也高于这个统一界。以真实补全数 \(N\)（或容易组的对应真实总数）回加，得到同一四项概率的固定加权平均 \(>q_0\)。没有对投影组等权平均，也没把作者原判号程序当作本证书。

**固定源行与分级。** [作者 B.6 固定原行](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/certs.jsonl.txt#L51-L69)（blob 5bfa5b7fcad59cbd295950f3f9a9942fad8c81ae）中，这 19 个键均为 \((2,3,(0,1,0,3,3,3,h))\)，且与此前 598 个完整原键不交：

* **53–55、57、59、61、63、65、67、69** 的 \(h\) 依次为 \(4,5,7,15,23,31,39,47,55,63\)，原前缀显示标签 7 真等 \(y\)。
* **51、52、56、58、60、62、64、66、68** 的 \(h\) 依次为 \(1,3,11,19,27,35,43,51,59\)，未显示真 \(y\) 后继；本证书不需要补此假设。

投影恒等式、整数核和原行排重分别经过独立核对。**D9 实域内 B.6 现合计 617/831，余 214：已归档的 598 条纸笔替代（其内 572 条仅用 \(y\) 的度）维持不变；新增的 19 条仍依赖这个局部有限整数核。** 未运行作者核验器，不改动原 D9 目录等级或其他分母。

### (20) 真实前沿统一处理全部 \((t,m)=(2,3)\) 入口：D9 合计 643/831

取 \(a,x,y=1,2,3\)，真极小元恰为 \(a,y\)，\(D(x)=\{a\}\)。仍按作者真实均秩编号及原概率。令
\[
 \mathcal F=\min_P\{u:u\parallel y,\ u\notin\{a,x\}\}
 =\{u>3:D(u)=\{a\}\ \text{或}\ D(u)=\{a,x\}\}.
\]
对与极小元 \(y\) 不可比的点，其真前驱也与 \(y\) 不可比；因此所定义的极小点只能等待 \(a\) 或 \(a,x\)，反向也成立。前沿为真实反链，每个其它外部 \(y\)-不可比点等待某个前沿点。此处前沿大小读取完整偏序，不从截断前缀推断上界。

若 \(|\mathcal F|\ge3\)，按均秩标签任取 \(b<c<v\) 三枚前沿。记 \(p=\Pr(y\prec x),\ s=\Pr(b\prec y),\ H=\Pr(c\prec b),\ J=\Pr(v\prec c)\)。证明
\[
 \boxed{16p+12s+8H+9J\ge15+\frac1{90}}.
\tag{20}
\]
这样四比较均为原编号逆向，给 \(q\ge1351/4050>q_0\)。若无真 \(y\) 后继，始终把截止取为末孔。

**三枚前沿均在 \(x\) 后：有限核。** 删 \(y\) 的原投影权仍是 \(K/e(P)\)，\(p_\rho=\min(K,R_x)/K,\ s_\rho=(K-R_b)_+/K\)。\(R_x\ge K\) 时第一项已足额。其余恢复再删 \(b,c,v\)，固定完整余词；在本组只考虑三点都置于 \(x\) 后，故真实前驱条件（各自只待 \(a\) 或 \(a,x\)）恰给共同开端 \(x\) 紧后。复用 (19) 的 \(\mathcal C,A\) 真计数、四个分子 \(n\) 和总数 \(N\)。这里 \(X\) 是删四点后 \(x\) 的秩，\(Y,B,C,V\) 是四个截止相对于 \(X\) 的孔数；由四枚互不可比、真实前驱至多二及 D9，\(1\le Y\le5,\ 1\le B,C,V\le7\)。三点在 \(x\) 后的组内 \(y\) 不受额外排序限制，截短为 \(X=2\) 仍使用同一相对参数。写
\[
 F=16n_1+12n_2+8n_3+9n_4-15N .
\]
对 \(X\) 的斜率为 \(\mathcal C(t)+8A(t;1,0)+9A(t;2,1)\)，而 \(N\) 的斜率为 \(\mathcal C(t)\)，其中 \(t=(B,C,V)\)。故 \(90F-N\) 非减，只须在 \(X=2\) 对以下整参数作局部判号。

```text
for Y in 1..5:
    for B,C,V in {1,...,7}^3:
        t = (B,C,V); s = (Y,B,C,V)
        Ct = Cprod(t); N = 2*Ct + Cprod(s)
        P = 2*Ct; S = A(s,1,0)
        Hc = 2*A(t,1,0) + A(s,2,1)
        Hv = 2*A(t,2,1) + A(s,3,2)
        F = 16*P + 12*S + 8*Hc + 9*Hv - 15*N
        check 90*F >= N
```

\(A,\mathrm{Cprod}\) 取 (19) 的截面与排序乘积式，整数运算即可。1715 组的五档原计数如下；也通过直接给三枚前沿分配余词孔、枚举同孔实名次序后计算 \(y\) 孔数的路径复核。

| \(Y\) | 1 | 2 | 3 | 4 | 5 |
| --- | ---: | ---: | ---: | ---: | ---: |
| \(\min F\) | 6 | 6 | 44 | 24 | 124 |
| \(\min F/N\) | \(3/86\) | \(1/90\) | \(9/247\) | \(4/99\) | \(31/171\) |
| \(\sum F\) | 416157 | 321561 | 344376 | 449256 | 607041 |

\(90F=N\) 的唯一归一参数是 \((Y,B,C,V)=(2,2,4,7)\)，此时 \((N,n_1,n_2,n_3,n_4,F)=(540,180,180,174,186,6)\)。余词的真权为其补全数除以 \(e(P)\)，不把 1715 个参数等权回混。

**三枚中有点早于 \(x\)：纸笔分支。** 若 \(b\prec x\) 且 \(R_x<K\)，则
\[
 16p_\rho+12s_\rho=12+\frac{16R_x-12R_b}{K}.
\]
若 \(c\prec b\)，已有 \(8H\) 的逐词补充；若 \(b\prec c\prec x\)，用 \(R_x\ge4,\ R_b\le R_x-2,\ K\le10\)，两项合计至少 16。其余为 \(b\prec x\prec c\)。当 \(v\prec x\) 时用自身的 \(9J\)，不用作其它组的支付。若 \(v\) 在 \(x\) 后，固定删 \(v,y\) 后的整词，只恢复 \(x\) 后的 \(v\)。合法恢复中 \(x\) 紧后必可用，且使 \(v\prec c\)，其真实 \(y\) 孔数不少于任何更晚位置。恢复数至多九，因为删去了 \(y\) 这一不可比点（以下放宽至十已足够）。因此同组真权下 \(J\) 至少为 \(1/10\)。前两项逐词至少 \(14.4\)，使同组得分至少 \(15.3\)，不借用 \(v\) 在 \(x\) 前的词。

若 \(b\) 在 \(x\) 后、\(c,v\) 至少一枚在 \(x\) 前，则逐词 \(8[c\prec b]+9[v\prec c]\ge8\)。冻结删 \(b,y\) 后的整词，令 \(r\ge3\) 为 \(x\) 的秩，\(k\le9\) 为该余词真实截止；若 \(x\) 已过截止则直接用 \(p_\rho=1\)。否则 \(r<k\)，固定 \(b\) 从 \(r+1\) 起恢复，最晚秩 \(L\le11\)。每次恢复 \(y\) 孔数 \(K=k+[j\le k]\)，而 \(b\prec y\) 的孔数为 \((k+1-j)_+\)。这个分子随 \(j\) 非增，因此实际前缀的每位置平均不少于一直扩到 11 的平均，同时总孔数至多每位置 \(k+1\)。故
\[
 16p+12s\ \ge\ \frac{16r+6(k-r)(k-r+1)/(11-r)}{k+1}
\]
在该组内成立。若 \(r\ge5\)，逐词 \(16p_\rho\ge8\)。对 \(r=3,4\)，上式分子减 \(7(k+1)\) 后分别为
\[
 \tfrac34 k^2-\tfrac{43}4 k+\tfrac{91}2,\qquad
 \tfrac67 k^2-13k+\tfrac{471}7 ,
\]
两者配方均大于 1，且 \(k+1\le10\)。因此也是 \(>7+1/90\)。三枚前沿的所有真实分组均已覆盖，按实际补全数回加得 (20)。

**前沿至多两枚：纸笔分支。** 无前沿时 \(y\) 只与 \(a,x\) 不可比，\(K\le3\) 给 \(p\ge2/3\)。一枚前沿 \(b\) 时，所有其余外部 \(y\)-不可比点等待 \(b\)。若 \(b\prec x\)，逐词 \(s+p\ge1\)；若 \(b\) 在 \(x\) 后，而且两者都在截止前，则 \(R_b=3\) 而 \(s_\rho+\tfrac32p_\rho\ge1\)；若 \(x\) 在截止前、\(b\) 在截止后，则 \(K\le3\) 也够。\(x\) 已过截止直接给 \(p_\rho=1\)。因而 \(q\ge2/5\)。

两枚前沿 \(b<c\) 时，在两者均位于 \(x\) 后的分支，若必要补上 \(x<_P b,c\) 并取传递闭包。这只取原词中两者都在 \(x\) 后的条件子集，不增加不可比度、不改变 \(y\) 的真截止，也不需要条件均秩仍非降。此时 \(D(b)=D(c)=\{a,x\}\)，所有其余 \(y\)-不可比点至少等待其中一枚，(17)-II 的真插位估计直接给 \(s+\tfrac32p+\tfrac9{20}H\ge1\)。若 \(b\prec x\)，仍逐词用 \(s+p\ge1\)。若 \(c\prec x\prec b\)，则 \(H=1\)，沿用上一段只恢复 \(x\) 后 \(b\) 的分组来下界
\[
 s+\tfrac32p\ \ge\ \frac{1.5r+(k-r)(k-r+1)/(2(11-r))}{k+1}.
\]
\(r\ge4\) 时直接有 \(\tfrac32p\ge.6\)；\(r=3\)、\(k>r\) 时右边大于 \(0.55\)，例如以 \(u=k-3\) 写，扣去 \(0.55\) 的符号由 \(5u^2-39u+184>0\) 给出。若 \(k\le r\)，已是 \(p_\rho=1\)。两枚情形因此给 \(q\ge20/59>q_0\)。这三种纸笔分支只用于相应**完整续接**的前沿数量，不把只显示少量前沿的原前缀全按纸笔计入。

**源键、独审和口径。** [固定原行](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/certs.jsonl.txt#L16-L108)（blob 5bfa5b7fcad59cbd295950f3f9a9942fad8c81ae）中，完整模式的 \((t,m)=(2,3)\) 共 97 键，都以 \((0,1,0)\) 起头。按 \((t,m,D)\) 与此前的 617 键排重后，这次只新增一基 **16–18、22–23、26、28、33–34、37–38、42、44–45、48、50、73–74、78、80、82、84、86、101、103、108**，共 26。它们都未显示 \(y\) 后继；其中 17、18、37、38、50、73、74 已显示至少三枚真前沿，十六键显示两枚，三键显示一枚，后十九键尚须按真实续接分流。没有一条只由这些完整掩码便能保证前沿至多两枚。

前沿分流、带符号真计数、全部整参数及源键排重均经独审。**D9 实域内 B.6 合计 643/831，余 188：已有纸笔 598（其内 572 仅限 \(y\) 的度），结构化有限 45（前 19 加本次 26）。** 这已覆盖作者全部 97 个 \((2,3)\) 原键；未处理的源键分解为 15 个 \((2,2)\)、97 个 \((3,3)\)、76 个 \((3,4)\)。未运行作者原核验器，未改变 D9 原目录等级或其比例。

### (21) 两枚开头极小元：三种私有后继臂的纸笔续接

这里只处理作者 \((t,m)=(2,2)\) 的三个完整续接子域，**不新增整条原行**。设仅有极小元 \(a,y\)，它们是原均秩标签 1、2。第三标签 \(z\) 是真 \(y\) 后继（可为 \(y\) 私有，也可为共同后继），正是[作者 B.6 原行 1–15](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/certs.jsonl.txt#L1-L15)的两种固定头。设
\[
 A=U(a)\setminus U(y),\qquad Y=U(y)\setminus U(a),\qquad p=\Pr(y\prec a),
\]
用 \(q\) 作原均秩中全部逆向概率的上界。在 D9 下，\(|A|\le8\)；亦因 \(z\notin A\) 且编号 3，\(A\) 中任何点 \(w\) 都满足 \(\Pr(w\prec z)\le q\)。

**原律两根投影。** 删去 \(a,y\)，固定整条真实余词。若开头是一段 \(A\)（或 \(Y\)），长度 \(r\ge1\)，恰有 \(r+2\) 个真恢复：两根都在首字前的两个方向，或另一根置于该段第 \(1,\ldots,r\) 字之后。最早字对应的根须首先出现；段后首字为另一臂或共同后继，因此另一根不能跨过。若首字为共同后继，仅有两种恢复。双删余词真权是这些恢复数除以 \(e(P)\)。逐余词比较两种根方向得精确恒等式
\[
 \Pr(\exists w\in A:w\prec y)-\Pr(\exists w\in Y:w\prec a)=1-2p.
\tag{21}
\]
例如 \(A\) 首出时，两侧条件差都为 \(r/(r+2)\)。该 \(A\) 初段的所有字在每次恢复中都在 \(z\) 前。

**I. \(A\) 恰有一枚极小点 \(w\)。** 任一 \(A\) 初段都始于 \(w\)，因为 \(A\) 内的前驱必须先出。因此其总原质量不超过 \(\Pr(w\prec z)\le q\)，而每组的正差至多 \(8/(8+2)\)。丢掉 \(Y\) 初段的负差，(21) 得 \(1-2q\le .8q\)，即 \(q\ge5/14\)。

**II. \(|A|\le3\)。** 只删 \(y\)，沿用 (7) 的真权 \(K/e(P)\) 与实际首个 \(y\) 后继的删后秩 \(K\)。截止前除至多一枚 \(a\) 外，其余都是 \(A\) 中真早于 \(z\) 的点。故 \(K\le|A|+2\)，\(\mathbf EK\le 2+|A|q\)，且 \(p\ge\mathbf E(1/K)\)。若 \(|A|\le2\)，Jensen 给 \(q\ge1/(2+2q)\)，即 \(q\ge(\sqrt3-1)/2\)。

当 \(|A|=3\)，仅剩至少两枚 \(A\) 极小点的情况。双删余词中 \(K=3\) 恰对应长度一的 \(A\) 初段：\(A\) 首出时 \(K=r+2\)，而 \(Y\) 或共同后继首出时 \(K\le2\)（所恢复 \(a\) 的位置已计）。在长度一的 \(A\) 初段后，将一枚按固定标签规则选出的不同 \(A\) 极小点 \(w\) 提至余词第二位。它的完整真前驱恰为 \(\{a\}\)，这是真恢复，产生长度二的 \(A\) 初段。删去两根后，\(w\) 原秩至多九：它已失去不可比点 \(y\)，且余词中没有其前驱。于是每目标余词至多对应七个旧位置 \(3,\ldots,9\)，源、目标真重数分别为 3、4。这给 \(\Pr(K=3)\le(21/4)\Pr(K=4)\)，从而 \(\Pr(K\ne3)\ge4/25\)。整数 \(K\ge1\) 上，
\[
 \frac1K\ge \frac13-\frac{K-3}{9}+\frac{[K\ne3]}{36},
\]
因为基本差为 \((K-3)^2/(9K)\)，在整数 \(K\ne3\) 上至少 \(1/36\)。代入 \(\mathbf EK\) 得 \(q\ge1/3+1/300\)。

**III. \(A\) 恰有两枚极小点且 \(|A|\le5\)。** 记 \(a_r,b_r\) 分别为长度 \(r\) 的 \(A\) 初段恰含一枚、两枚 \(A\) 极小点的真实质量。对 \(a_r\) 将未出现的另一枚极小点提前置于第二位，形成长度 \(r+1\) 的 \(b_{r+1}\) 初段。不同 \(r\) 的目标不混用；同一目标的第二字就是所移实名，原位置只能在 \(r+2,\ldots,9\)（余词第 \(r+1\) 位本是首枚非 \(A\) 字）。因此
\[
 a_r\le f_r b_{r+1},\qquad f_r=(8-r)(r+2)/(r+3),\quad 1\le r\le4 .
\]
这里 \(r+2,r+3\) 来自源、目标实际恢复数；\(a_5=0\)，因为长度五会包含全 \(A\)。记
\[
 U=\textstyle\sum_r(a_r+2b_r)\le2q,\qquad
 V=\textstyle\sum_r r(a_r+b_r)\le5q .
\]
这两个界逐项来自所数实名在初段时都必先于 \(z\)。由 (21) 忽略负侧得 \(1-2p\le\sum_r (a_r+b_r)r/(r+2)\)。分出 \(b_{r+1}\) 的 \(a_r/f_r\) 质量和 \(a_r\) 同组支付，剩余 \(b_r\) 独立。以配对中的一单位 \(b_{r+1}\) 为基，\((U,V,\text{正差})\) 系数依次为
\[
 (f_r+2,\ rf_r+r+1,\ f_r r/(r+2)+(r+1)/(r+3)).
\]
未配对 \(b_r\) 的系数是 \((2,r,r/(r+2))\)，\(2\le r\le5\)。按 \(.279U+.088V\) 支付（小数精确），四个配对的单位余量为 \(1643/4000,3/500,7/1200,113/700\)；独立块的最小单位余量为 \(111/500\)。因此 \(1-2q\le .279U+.088V\le .998q\)，即 \(q\ge500/1499>q_0\)。

三种结构均是独审的真续接纸笔证明；这里没有凭固定前缀假设 \(|A|\) 或其极小点总数。例如原行 6 的 D9 真模型 \((0,0,3,1,1,7,1,1,1)\) 有五枚 \(A\) 极小点且 \(|A|=5\)，原词 \(9240\)，\(N(y\prec a)=2520,\ N(4\prec3)=4200\)。该模型只校准边界，后者已超过 \(q_0\)，并非全局反例。**未新增整条原行，仍为 D9 B.6 643/831，纸笔 598、结构化有限 45、余 188；本入口的 15 个源键均维持未覆盖标记。**

### (22) 三极小元：单前驱必要性及前五标签首等，D9 中 664/831

取作者 \((t,m)=(3,3)\)，前三实名 \(a,x,y=1,2,3\) 为全体真极小元。\(z\) 为**按固定均秩标签**最早的真 \(y\) 后继；本节的完整源键均已显示 \(z\)。记 \(p=\Pr(y\prec x),\ s=\Pr(x\prec a),\ h_i\) 为原平均秩。若全部逆向概率至多 \(q_0=.333334\)，作者的 \(\delta(P)\le q_0\) 等价门槛成立。[作者 A.6 固定 TeX](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/ranks/width-32-gap.tex.txt#L351-L359) 的适用域只有该门槛，不要求宽度至少 32；[L405–412](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/ranks/width-32-gap.tex.txt#L405-L412) 给出相邻真均秩间距 \(\ge .6666\)（可比对间距至少一），[L215–217](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/ranks/width-32-gap.tex.txt#L215-L217) 核准逆向编号。这是解析输入，不调用其后 A.7、A.9 或位移核。

**晚单前驱不可能，且须有早期的 \(a\)-单前驱。** 先删 \(y\)，按 (7) 用 \(K/e(P)\) 的原权，取 \(p_\rho=\min(K,R_x)/K\)。\(h_y=(\mathbf EK+1)/2\)。若删后词以 \(a,x\) 开头，记事件 \(E\)；交换两枚极小点得到不同的 \(x,a\) 开头，且 \(K\) 不变，故 \(\Pr(E)\le s\)。当 \(R_x=1,2,\ge3\) 时，\(K+12p_\rho\) 分别至少为 \(7,9.8,12\)。若 \(K<R_x\) 则 \(p_\rho=1\) 已足够；其余依次用三个非负整数孔差
\[
 K+12/K-7=(K-3)(K-4)/K,\quad
 K+24/K-9.8=(K-5)(5K-24)/(5K),\quad
 K+36/K-12=(K-6)^2/K.
\]
于是逐词 \(K+12p_\rho\ge12-5[x\prec a]-2.2[E]\)，原权回加给 \(\mathbf EK\ge12-7.2s-12p\ge12-19.2q_0\)，即 \(h_y\ge3.2999936\)。

若有编号 \(u>z\) 且 \(D(u)=\{t\}\)，其中 \(t=a\) 或 \(x\)，令 \(g=\Pr(u\prec z)\)。在**独立地改删 \(u\)** 的完整真余词上，令 \(F'\) 为首个实际 \(y\) 后继的删后秩、\(f'(t)\) 为 \(t\) 的删后秩；原词对应实际绝对秩为 \(F,f(t)\)。只待 \(t\) 的 \(u\) 有至多十个合法孔。从 \(t\) 紧后到 \(F'\) 前，有 \((F'-f'(t))_+\) 个可用于 \(u\prec z\) 的孔，除非较早遇到 \(u\) 的真后继，此时所有合法孔都给 \(u\prec z\)，且 \((F'-f'(t))_+\le10\) 由 \(y\) 的不可比预算保证。按每条删后词的真实 \(u\) 孔数除以 \(e(P)\) 加权，得 \(10g\ge\mathbf E(F'-f'(t))_+\)。删除 \(u\) 至多使距离减少一，且只在 \(u\prec z\) 时可能减少。由 \(F=K+1\) 及 A.6，
\[
 11g\ge \mathbf E(F-f(t))_+\ge 2h_y-h_t
          \ge h_y+.6666\ge3.9665936>11q_0.
\]
这否定在 \(z\) 之后编号的任一单前驱 \(u\)，不把固定标签 \(z\) 当成实际最早出现的后继。

若全偏序没有完整 \(D=\{a\}\) 的点，则所有 \(a\) 开头的词第二枚只能为 \(x\) 或 \(y\)。原分 \(2[x\prec a]+[y\prec x]\) 在 \(ax,xa\) 开头的真实词上配对合计二分；在 \(ay,ya\) 开头及余下所有 \(y\) 开头的词上至少一分；余下 \(x\) 开头至少两分。特别是 \(xy\) 开头给了多于基准的一分。每步选指定的当前极小点，条件概率至少 \(1/10\)：在当前余偏序中删去它后，最早孔合法，真实同词恢复数至多十。因而 \(2s+p\ge1+\Pr(xy\text{ 开头})\ge1.01>3q_0\)，矛盾。结合上一段，必有一个真 \(D=\{a\}\) 的实名按标签早于 \(z\)。

**第四标签是 \(a\)-单前驱、第五标签首等 \(y\)。** 记第四实名 \(w\)，于是 \(D(w)=\{a\}\)，而在真门槛内它是唯一 \(a\)-单前驱，且没有 \(x\)-单前驱。令 \(U\) 计第五标签 \(z\) 后编号、与 \(y\) 不可比而实际上先于 \(z\) 的点，有 \(U\le6,\ \mathbf EU\le6q_0,\ K\le4+U\)。在删 \(y\) 的真实投影中：

* 固定余词，\(axw,xaw,awx\) 三种头全合法且保持 \(K,U\)，故原权相同。\(R_x\) 的组均值为 2，\(x\prec a\) 的组概率为 \(1/3\)。
* 对第三字不是 \(w\) 的 \(ax,xa\) 开头，交换前两字亦保持同权；对应均值为 \(3/2\) 与 \(1/2\)。
* 其余 \(R_x<K\) 的词若 \(R_x=1\)，第二枚不可能是 \(a\) 或只等待 \(x\) 的点，故是实际 \(y\) 后继，\(K=2\)。若 \(R_x=2\)，必以 \(ax\) 开头；若 \(R_x=3\) 且 \(R_x<K\)，则 \(a\) 已先出，第二枚只能是 \(w\)，属于上述三头组。因此不在上述组的其它词有 \(R_x\ge4\) 或 \(p_\rho=1\)。

给定 \(U=u\)，两组的 \(90p+54s+5U\) 局部下界分别为 \(180/(4+u)+18+5u\) 和 \(135/(4+u)+27+5u\)。第一式减去 58 的差是 \(5(u-2)^2/(4+u)\)，在 \(u=0\) 时为 5；第二式减去 59 的差是 \((u-1)(5u-7)/(4+u)\)，在非负整数上非负，且原式在 \(u=0\) 为 \(60.75\)。其余词：第一档 \(R_x=1,K=2\) 给至少 99；\(R_x\ge4\) 且 \(R_x<K\) 给至少 \(360/(4+u)+5u>60\)，因为减去 60 后的分子为 \(5((u-4)^2+8)\)；\(p_\rho=1\) 直接。按原权回加，
\[
 90p+54s+5\mathbf EU\ge58+2\Pr(U=0).
\]
前五是真下理想；先排前四的任一满足 \(a\prec w\) 的顺序，再接 \(z\)，得 12 个互斥的真前缀，均强制 \(U=0\)。前面逐步极小元下界同样有效，所以 \(\Pr(U=0)\ge12\cdot10^{-5}\)。因此 \(174q_0\ge58.00024\)，却 \(174q_0=58.000116\)，矛盾。各符号不等式均直接得到，没有新增有限判号核。

**固定原键与控制。** [作者 B.6 原行](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/certs.jsonl.txt#L387-L432)（blob 5bfa5b7fcad59cbd295950f3f9a9942fad8c81ae）在 \((t,m)=(3,3)\) 共 97 行；[full 模式](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/scope.py#L20-L24)使用绝对实名与完整前驱。第 4 或 5 标签首次出现真 \(y\)-后继位 4 的恰为 21 个全键，与原 643 个 \((t,m,D)\) 无交：

* 早于 \(z\) 无 \(D=\{a\}\)：**398–401、404–405、423–426、428、429–432**。前三掩码 \((0,0,0)\) 后依次是 \((2,4/5/6/7/14/15)\)、\((3,4/5/6/7/15)\)，或单末掩码 \(4/5/6/7\)。
* 第四掩码 1，第五掩码含位 4：**387–390、393–394**，末掩码依次 \(4,5,6,7,13,15\)。

第 390 行真模型 \((0,0,0,1,7,11^{\times6},31,31)\) 有 \(2237760\) 条原词，\(N(y\prec x),N(x\prec a),\sum U,N(U=0)\) 分别为 \(846720,786240,3810240,725760\)；三头各 \(665280\) 词，实余量 \(90N(y\prec x)+54N(x\prec a)+5\sum U-58N=7922880\)。第 386 行的真对照 \((0,0,0,1,3,31,27^{\times5},63,63,63)\) 则将 \(z\) 移到第六标签，原词 \(2721600\)，同列为 \(816480,1088640,3326400,1008000\)，旧价格余量变成 \(-8951040\)。两者均为真均秩 D9 模型；第 386 行有 \(s=.4\)，只否定旧评分原样延伸到该续接，**不是满足作者全局门槛的反例**。

来源、间距作用域、实际插位及控制计数经独审。**D9 实域内 B.6 更新为 664/831，余 167（15 个 \((2,2)\)、76 个 \((3,3)\)、76 个 \((3,4)\)）；纸笔 619，结构化有限 45。** 仅用 \(y\) 度预算的既有 572 条不变；本次另用若干真点的 D9 预算及作者解析 A.6。未运行作者核验器，不改变 D9 原目录或其他分母。

### (23) 两枚 \(A\) 极小点：纸笔续接放宽至完整 D9 预算

加强 (21)-III：仍在 \((t,m)=(2,2)\)、真极小元 \(a,y\)、第 3 标签 \(z\) 真等 \(y\) 的入口，令 \(A=U(a)\setminus U(y)\)，现只要求 \(A\) **恰有两枚极小点** \(w_1,w_2\)，不再要求 \(|A|\le5\)。D9 自动给 \(|A|\le8\)。第 3 标签 \(z\) 可为 \(y\) 的私有后继或共同后继。结论只针对该真实续接子域。

沿用 (21) 的双删原权，设 \(a_r\)（分别 \(b_r\)）为长度 \(r\) 的 \(A\) 初段含恰好一枚（分别两枚）\(A\) 极小点的原质量。对每条 \(a_r\) 的真实余词，另一枚极小点原在首个非 \(A\) 字之后。它的完整真前驱恰为 \(\{a\}\)；在删去两根的余词中，可将它分别移入第 \(2,\ldots,r+1\) 位，得到 \(r\) 条不同真余词，首字不变，长度 \(r+1\) 的 \(A\) 初段现含两枚极小点。对一个目标，首字确定未动的极小点，另一枚确定所移实名及其新位置；逆像只需指定其旧位置 \(j\in[r+2,9]\)，至多 \(8-r\) 个。上端 9 来自删去与其不可比的 \(y\) 后，余词中至多八枚不可比点，且它在余词中无真前驱。不同 \(r\) 的目标初段长度不同。源、目标权分别取真实恢复数 \(r+2,r+3\) 除以 \(e(P)\)，故
\[
 a_r\le f_r b_{r+1},\qquad
 f_r=\frac{(8-r)(r+2)}{r(r+3)},\qquad 1\le r\le7 .
\]
\(a_8=0\)，因为长度八的初段已含全 \(A\)。

令 \(U=\sum_r(a_r+2b_r)\)。凡 \(w_i\) 在初段内，整批真实恢复都使 \(w_i\prec z\)，而 \(w_1,w_2\) 都在固定标签 \(z\) 之后，故 \(U\le\Pr(w_1\prec z)+\Pr(w_2\prec z)\le2q\)。如 (21)，丢掉负侧后的正差为 \(H=\sum_r(a_r+b_r)r/(r+2)\)。按各 \(r\) 分出 \(a_r/f_r\) 的 \(b_{r+1}\) 质量处理 \(a_r\)，余下的 \(b\) 单独计算。一单位 \(b_{r+1}\) 与 \(f_r\) 单位 \(a_r\) 配对，其正差为
\[
 f_r\frac{r}{r+2}+\frac{r+1}{r+3}=\frac{9}{r+3},
\]
对应 \(U\) 权为 \(f_r+2\)，故比值
\[
 \frac{9r}{r^2+12r+16}\le\frac9{20}
 \qquad\text{（等价于 }(r-4)^2\ge0\text{）}.
\]
未配对 \(b_r\) 的比值至多 \(r/[2(r+2)]\le2/5\)，所以 \(H\le(9/20)U\)。用 (21) 得
\[
 1-2q\le H\le .9q,\qquad \boxed{q\ge10/29>q_0}.
\]
这一续接判据已独审，但不能从作者固定前缀断言完成偏序中 \(A\) 的极小点总数为二，也未新增任何全键。**D9 B.6 仍为 664/831，纸笔 619、结构化有限 45、余 167；\((2,2)\) 的 15 个源键仍未闭合。**

### (24) 恰三枚 \(A\) 极小点：不可移祖先给出统一解析价格

继续使用 (21)–(23) 的 \((t,m)=(2,2)\) 入口与双删原权，假设 \(A\) **恰有三枚真实极小点**。仍有 \(|A|\le8\)，第三标签 \(z\) 可以是 \(y\) 私有或共同后继。下文用 \(t\) 专指某条 \(A\) 初段中已出现的 \(A\) 极小点数，不再指作者入口的极小元字段。

记 \(a_{r,t}\) 为长度 \(r\) 的 \(A\) 初段恰出现 \(t\) 枚 \(A\) 极小点的真实质量，置 \(d=r-t\)。这些余词始于一枚 \(A\) 极小点；且 \(r+3-t\le|A|\) 给 \(0\le d\le5\)。若 \(t<3\) 且 \(d\ge1\)，将每一枚尚未出现的 \(A\) 极小点分别恢复在初段的 \(r+1\) 个位置之一，保持此前其它实名次序。该点唯一真前驱是 \(a\)，均为合法的不同目标，且目标 \(A\) 初段长 \(r+1\)、含 \(t+1\) 枚极小点。在目标段内的一枚非极小 \(A\) 点已在源段出现，因此它至少有一枚真实 \(A\) 极小祖先在源段，该祖先不能是从源段外移入的实名。故目标至多有 \(t\) 枚可逆移的候选，而不是 \(t+1\)。对每枚候选，原位只能在 \(r+2,\ldots,9\)，如 (23)。源、目标仍分别按 \(r+2,r+3\) 份真实恢复计权，故
\[
 (r+1)(3-t)a_{r,t}
 \ \le\ t(8-r)\frac{r+2}{r+3}\,a_{r+1,t+1}\qquad(d\ge1).
\]
若 \(d=0\)，保持初段首字不动，只用其后的 \(r\) 个槽；目标首字这次是不可移的实名，得同一右端、左端系数换为 \(r(3-t)\)。

固定 \(d\)，写 \(u_t=a_{t+d,t}\)，上述关系为 \(u_1\le f_1u_2,\ u_2\le f_2u_3\)。当 \(d\ge1\)，
\[
 f_1=\frac{(7-d)(d+3)}{2(d+2)(d+4)},\qquad
 f_2=\frac{2(6-d)(d+4)}{(d+3)(d+5)} .
\]
当 \(d=0\)，\(f_1=21/8,\ f_2=24/5\)。这组三个非负质量可拆成以下三个规范尾向量的非负组合：
\[
 (f_1 f_2,f_2,1),\quad (0,f_2,1),\quad (0,0,1).
\]
例如依次取系数 \(u_1/(f_1f_2),\ u_2/f_2-u_1/(f_1f_2),\ u_3-u_2/f_2\)。对任一尾向量 \(w\)，定义正向差 \(B=\sum_t w_t(t+d)/(t+d+2)\)、极小点命中数 \(H=\sum_t w_t t\)。不需判号表即可得 \(113B\le36H\)：

- \(d\ge1\) 时，三项尾的 \(36H-113B\) 乘 \((d+2)(d+3)(d+5)\) 恰为 \(18(d-2)(40d-69)\)，在整数 \(d\ge1\) 非负。两项尾乘 \((d+3)(d+5)\) 恰为 \(77d^2-430d+1347>0\)（判别式负）。单项尾的 \(B/H\le4/15\)，因 \(d\le5\)。
- \(d=0\) 时，三、两、单项尾的 \(B/H\) 分别是 \(2/7,5/21,1/5\)。

逐 \(d\) 按原质量合并。每一枚在初段命中的固定 \(A\) 极小点 \(w\) 都早于 \(z\)，而 \(w\) 按均秩标签在 \(z\) 后，故总极小点命中数不超过 \(\sum_w\Pr(w\prec z)\le3q\)。用 (21) 给
\[
 1-2q\le \frac{36}{113}\sum_w\Pr(w\prec z)\le\frac{108}{113}q,
 \qquad \boxed{q\ge113/334>q_0}.
\]
这是独审的完整 D9 预算下恰三枚 \(A\) 极小点的解析续接。未处理四枚及以上，也不把作者的任一固定前缀当作保证恰三枚；**不新增全键，D9 B.6 仍为 664/831（纸笔 619、结构化有限 45），余 167；\((2,2)\) 的 15 个原键仍未闭合。**

### (25) 对侧支付和高预算三点换位：\((2,2)\) 首个完整原键

仍取 (21) 的两个真极小元 \(a,y=1,2\)，第三标签 \(z\) 真等 \(y\)，私有臂 \(A=U(a)\setminus U(y),\,Y=U(y)\setminus U(a)\)，及正式原扩张律。令 \(M=|\min_P A|\)；空臂取 \(M=0\)。所用度预算为 D9，比较门槛仍为作者 \(q_0=.333334\)。

**I. 对侧真支付。** 从 \(Y\) 的真正极小点固定选 \(h\) 枚。对任一 \(A\) 首出的双删余词，将每一枚所选实名分别移至余词首位。其完整前驱恰为 \(\{y\}\)，故是真移动；新词的 \(Y\) 初段恰长一，并有一个让 \(a\) 晚于该首字的真恢复。目标首字确定所移实名，旧位置最多在 \(2,\ldots,9\) 八处（删去不可比的 \(a\) 后，它在余词无真前驱）。因此，若 \(a_{r,t}\) 是 \(A\) 初段长 \(r\)、其中含 \(t\) 枚 \(A\) 极小点的真实质量，则
\[
 S_Y=\Pr(\exists w\in Y:w\prec a)\ \ge\
 \frac h8\sum_{r,t}\frac{a_{r,t}}{r+2}.
\]
这里每条源余词本有 \(r+2\) 份恢复，目标只支取上述一份。由 (21)，净正偏差 \(1-2p\) 至多为 \(\sum a_{r,t}(r-h/8)/(r+2)\)。

令 \(d=r-t\)。沿用 (24) 的不可移极小祖先：对 \(d\ge1\) 有 \(r+1\) 个放入槽，至多 \(t\) 个逆移候选（某枚同段非极小点的至少一枚真极小祖先必须已经在源段）；对 \(d=0\) 则保持首字，只用 \(r\) 个槽，逆像仍至多 \(t\) 个可逆移实名。每个实名的旧位置有至多 \(8-r\) 个，原权比仍为 \((r+2)/(r+3)\)。故固定 \(d\) 时 \(u_t=a_{t+d,t}\) 满足 \(u_t\le f_tu_{t+1}\)，其中
\[
 f_t=\frac{t(8-r)(r+2)}{(M-t)(r+3)}\cdot
 \begin{cases}1/r,&d=0,\\1/(r+1),&d\ge1.\end{cases}
 \qquad(1\le t<M).
\]
有 \(d\le8-M\)。用和 (24) 相同的逐层相减，把质量分解成规范尾：顶层 \(w_M=1\)，由 \(w_t=f_tw_{t+1}\) 向下递推到尾的起点，其下补零；系数非负。每命中一枚固定 \(A\) 极小点的净偏差为
\[
 g(t)=\frac{t+d-h/8}{t(t+d+2)}.
\]
对 \(h=1,2\)，它在 \(t\ge1\) 非增：导数分子的符号由 \(-t^2-2(d-h/8)t-(d-h/8)(d+2)\) 决定，\(d=0\) 也非正。故按命中数 \(tw_t\) 加权的最坏尾总是从 \(t=1\) 起。用上述递推所得有理式，按 \(d=0,1,\ldots,8-M\) 的 \(M\) 倍最坏比值依次为：

| \(M,h\) | \(M\displaystyle\frac{\sum_t w_t(t+d-h/8)/(t+d+2)}{\sum_t tw_t}\) |
| --- | --- |
| \(4,1\) | \(77/81,\ 177/182,\ 257/268,\ 337/369,\ 417/485\) |
| \(5,2\) | \(155/156,\ 525/544,\ 2275/2468,\ 2975/3464\) |

这些是固定有理递推的手算比较，不是偏序参数的有限判号核。实际固定命中数 \(\sum_{r,t}t a_{r,t}\le \sum_{w\in\min A}\Pr(w\prec z)\le Mq\)。因此 \(1-2q\) 在两种情形分别至多为 \((177/182)q\) 和 \((155/156)q\)。结论是 **\(M=4\) 且 \(Y\ne\varnothing\) 时 \(q\ge182/541\)**，**\(M=5\) 且 \(Y\) 有至少两枚极小点时 \(q\ge156/467\)**，均大于 \(q_0\)。

**II. 高预算的三点固定比较。** 令 \(C_0\) 为与每枚 \(A\) 极小点都真不可比的实际共同后继集。若 \(M+|Y|+|C_0|\ge8\) 且 \(M\ge3\)，每枚 \(A\) 极小点已用掉至少八个不可比名额：\(y\)、其余 \(M-1\) 枚极小点、整个 \(Y\) 及 \(C_0\)。取三枚固定 \(A\) 极小点；在这批已知不相容点之外，三枚各只可能再漏一枚点。三枚完整前驱同为 \(\{a\}\)；若两份额外漏集相同，则这两枚有相同的完整后继，可直接交换。否则三份漏集两两不同，非空的都是不同单点。

令 \(r\) 为原词中首个出现的这三枚的**后继并集**成员，令 \(s_i\) 为第 \(i\) 枚在 \(r\) 出现时仍未出的原质量。若发生此事，\(r\) 是第 \(i\) 枚唯一的额外漏点，而其余两枚已出现。任何 \(r\) 的严格后继也在该并集中且不是 \(r\)，都真等第 \(i\) 枚；并集中其它点也都真等它。因此可交换第 \(i\) 枚与 \(r\)，并可把第 \(i\) 枚放到交换后这三枚实际位置的任一位置，保持另两枚的相对顺序。这是真换位：三枚都在 \(a\) 后，原 \(r\) 以前没有任何并集成员；交换后 \(r\) 仍是最早的并集成员。目标中该 \(r\) 唯一识别哪枚漏点，按其在三位置中的位置区分三种像；先将该枚移回三位置末尾再反交换，逐像唯一可逆。因此三支互斥且均落在三枚已齐的目标，\(3\sum_i s_i\le1-\sum_i s_i\)。

对任一固定 \(i,j\)，直接交换的两向失败事件正是缺 \(j\) 和缺 \(i\)：\(U(i)\setminus U(j)\) 中能够阻断的只可能是 \(j\) 的唯一漏点，它若早于 \(j\) 就是最早的并集成员。故 \(2\Pr(i\prec j)-1=s_j-s_i\)。三个 \(s_i\) 非负且总和至多 \(1/4\)，排序后两个相邻差至少有一个至多 \(1/12\)（若两差均大于 \(1/12\)，三数之和必大于 \(1/4\)）。据此可选固定实名对，比较概率属于 \([11/24,13/24]\)。

**III. 只新增完整原行 2。** [作者固定源行 2](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/certs.jsonl.txt#L2)（blob 5bfa5b7fcad59cbd295950f3f9a9942fad8c81ae）在 full 模式下恰为 \((2,2,(0,0,2,2))\)：标签 3、4 都只真等 \(y\)，故都是整个 \(Y\) 的两枚真实极小点，保证 \(Y\) 至少两枚。若 \(M=0\)，(21) 已直接矛盾；\(M=1,2,3\) 分别由 (21)、(23)、(24)；\(M=4,5\) 分别触发 I 的两支；\(M\ge6\) 时预算和至少为 \(6+2=8\)，触发 II。没有把展示出的 \(A\) 数误当成完整结构。

这三项已分别独审。本次只登记原行 2，不断言其余原键都无法由这些或其它机制处理。**D9 B.6 累计 665/831，余 166；纸笔 620，结构化有限 45，只用 \(y\) 度的 572 不变。** 本项不改原 D9 目录等级或其它分母，未运行作者原核验器。

### (26) 七格已用预算：再撤五个 \((2,2)\) 完整原键

继续使用 (21) 的 \(a,y,z,A,Y\)，以及 (25) 的 \(M=|\min_P A|\) 和 \(C_0\)。本节的通用交换适用于 D9 和原均匀扩张律。若 \(M\ge4\) 且
\[
 M+|Y|+|C_0|\ge7 ,
\tag{26}
\]
则这些 \(A\) 极小点之中有固定比较，其两向原概率均严格超过 \(q_0=.333334\)。

**一个通用的逆向质量下界。** 对任意不可比 \(u,f\)，令
\[
 S=(\{u\}\cup U(u))\cap\operatorname{Inc}(f),\qquad
 T=(\{f\}\cup D(f))\cap\operatorname{Inc}(u).
\]
两集不交，也不可能有真 \(S<T\)。保持其它实名的位置，只把 \(S\cup T\) 的位置稳定地排成先 \(T\)、后 \(S\)，各侧各自内序不变。若原词中 \(u\prec f\)，旧 \(u\) 前的选中位置全是 \(T\)，旧 \(f\) 后的选中位置全是 \(S\)，两段不动；任何 \(T\) 的外部真前驱都低于 \(u\)，任何 \(S\) 的外部真后继都高于 \(f\)。因此移动不能越过这些真关系，侧内和跨侧真关系也保留。原词已有 \(f\prec u\) 时操作就是恒等。每个目标只能有给定两侧内序的二元交错为逆像；由 \(|S|,|T|\le9\) 及把**全部**原词（包括恒等像）计入，得到
\[
 \Pr(f\prec u)\ge1/\binom{18}{9}=1/48620.
\]
此界不需要给原词重新加权。

**相交的两点情形。** 条件 (26) 使每枚 \(A\) 极小点除 \(y\)、其余 \(A\) 极小点、\(Y\) 及 \(C_0\) 之外至多再漏两枚点。三种公共类之外的可比较方向只能是 \(A\) 极小点在前（共同的唯一前驱为 \(a\)）。取各点在这个共同候选全集上的额外真漏集。若有两份漏集相同，则是可交换的两点。若有两个不同单点漏集、或两个不同且相交的二点漏集，则取相应 \(x,y'\)，它们各有唯一独占真后继：\(e\) 只等 \(x\)，\(f\) 只等 \(y'\)。令 \(s_{y'}=\Pr(e\prec y')\)、\(s_x=\Pr(f\prec x)\)。两向阻断的差恰为 \(2\Pr(x\prec y')-1=s_{y'}-s_x\)。

从 \(x\prec e\prec y'\) 的词将这三位置分别换填为 \(x,y',e\) 和 \(y',x,e\)。\(e\) 的其它真后继也真等 \(y'\)，不能在旧 \(y'\) 之前阻碍移晚；\(x,y'\) 共享真前驱，原 \(x\) 在旧 \(y'\) 之前的唯一可能真后继就是 \(e\)，故两支真实合法。另一方向对称做两支。像中两枚端点都在 \(e,f\) 前；\(e,f\) 谁先出识别原方向，端点顺序识别分支，故各支互斥、可逆。得到 \(2(s_{y'}+s_x)\le1-s_{y'}-s_x\)，所以
\[
 \min\{\Pr(x\prec y'),\Pr(y'\prec x)\}
 \ \ge\ \tfrac13+\min(s_{y'},s_x)\ \ge\ \tfrac13+\tfrac1{48620}>q_0.
\]
这里 \(e\parallel y'\)、\(f\parallel x\)：它们不是对侧的真后继，若反向可比则令两端可比，亦不可能。

**互不相交的三点情形。** 如果有至少四份不同漏集，且上面的两种两点形状均不出现，则至多一份为空、至多一份为单点，所有二点集两两不交。可取三份两两不交的漏集：三份二点集，或两份二点集加空集。固定对应的三枚实名 \(i\)，令 \(s_i\) 为在三枚的首个**实际后继并集**成员出现时仍缺 \(i\) 的质量。事件之间互斥：任何并集成员至多被其中一枚漏掉。若缺 \(i\)，在旧 \(i\) 之前的并集成员都恰是它的漏点，数目 \(k=1,2\)。在这些成员和旧 \(i\) 的位置，把 \(i\) 放在最早一槽，令这 \(k\) 枚保持内序各向后挪一槽。移动 \(i\) 不越过其唯一真前驱 \(a\)；所挪成员若有真后继在旧 \(i\) 前，该后继也在并集内，故已经同批向后挪且真顺序不反转。首枚并集成员在像中仍是原首枚，而三枚现在均已先出。

可以再让 \(i\) 在三枚真实早出位置中分别占据三种相对秩，保持另两枚顺序。首枚并集成员仍不变，因此从它唯一识别所移动的 \(i\)；先恢复 \(i\) 到三枚中最晚位置，再给定 \(k\) 逆移前 \(k\) 枚并集成员和 \(i\)，至多两种原像。换位三支的相对秩不同，不重用同一原词的目标。于是 \(3\sum s_i\le2(1-\sum s_i)\)，给 \(\sum s_i\le2/5\)。同前驱的两向换位失败事件恰为 \(s_j,s_i\)：真正处于 \(i,j\) 之间的独占后继若阻断，就意味着首枚并集成员也在 \(j\) 前；反过来缺 \(j\) 时该首枚必等 \(i\)。故 \(2\Pr(i\prec j)-1=s_j-s_i\)。排序三个非负 \(s_i\) 后，至少一个邻差至多总和的三分之一，即 \(2/15\)，给同一固定对区间 \([13/30,17/30]\)。连同两点情形完成 (26)。

**五个确切全键。** 重核 [B.6 固定源行](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/certs.jsonl.txt#L3-L13)（blob 5bfa5b7fcad59cbd295950f3f9a9942fad8c81ae），与已归档的 665 个完整键不交。以下全为 \((t,m)=(2,2)\)，前驱掩码按原实名：

| 一基原行 | 完整掩码 | 强制的真实点 |
| --- | --- | --- |
| 3 | \((0,0,2,3)\) | \(3\in Y,\ 4\in C_0\) |
| 4 | \((0,0,2,6)\) | \(3,4\in Y\) |
| 5 | \((0,0,2,7)\) | \(3\in Y,\ 4\in C_0\) |
| 7 | \((0,0,3,1,2)\) | \(5\in Y,\ 3\in C_0\) |
| 13 | \((0,0,3,2)\) | \(4\in Y,\ 3\in C_0\) |

所示的共同后继若未等待任何已示 \(A\) 极小点，就不可能等待后来标签，也不能成为任何 \(A\) 点的真前驱，故确属完整 \(C_0\)。五键皆强制 \(Y\ne\varnothing\)、\(|Y|+|C_0|\ge2\)。\(M=0\) 用 (21)，\(M=1,2,3\) 依次用 (21)、(23)、(24)，\(M=4\) 用 (25) 的非空 \(Y\) 款，\(M=5\) 用 (26)。若 \(M\ge6\)，第三标签至少已保证一枚 \(Y\) 或 \(C_0\) 实名，故也进 (26)。这一分流适用于完整续接，不把看到的极小点个数当最终个数。

两种交换与原键均经独审。净增五个纸笔全键，**D9 B.6 累计 670/831，纸笔 625、结构化有限 45，余 161**。其中 \((2,2)\) 余一基 1、6、8–12、14–15 共九键，\((3,3)\)、\((3,4)\) 各余 76；仅用 \(y\) 度的 572 仍不变。未运行作者核验器，不改变 D9 原目录或其它分母。

### (27) 三极小元、第六标签首等：统一四比较撤除 35 个原键

继续作者 \((t,m)=(3,3)\) 及原均秩假设 \(q\le q_0=.333334\)。前五实名为 \(a,x,y,b,c\)，其中前三枚是**全部**真极小元，后两枚的完整前驱掩码 \((d,e)\) 属于 \(11,12,13,31\)（位 1、2 分别表示 \(a,x\)）。第六标签 \(z\) 是按编号最早的真 \(y\) 后继；它不必是某个真实外词中最先出现的后继。固定四个逆向比较，证明
\[
 3\Pr(x\prec a)+3\Pr(y\prec x)+2\Pr(b\prec y)+\Pr(c\prec b)
 \ \ge\ 3+\frac1{49152}>9q_0.
\tag{27}
\]

**真实外词和首支持。** 删前五实名，固定一条完整真实外词 \(E\)。记 \(A,X,Y,B,C\) 为五者各自首个真实外后继前的外字数；无后继则为外词全长。孔 0 在外词首字前，孔 \(i\) 在第 \(i\) 个外字之后。D9 给
\[
 A\le5+[a<_Pb]+[a<_Pc],\quad X\le5+[x<_Pb]+[x<_Pc],\quad
 Y\le5,\quad B\le6+[d=3],\quad C\le6+[e=3].
\]
若 \(Y>0\)，首外字不等待 \(y\)，不是第六标签 \(z\)，而其所有真前驱都在已删五点内。由 (22) 和作者解析 A.6，编号晚于 \(z\) 的点不能只有 \(a\) 或 \(x\) 一个真前驱；又不能是真极小元。因此首外字必须等 \(a,x\) 两者或等 \(b,c\) 之一，即
\[
 Y>0\ \Longrightarrow\ (A=X=0)\ \lor\ B=0\ \lor\ C=0.
\tag{28}
\]
后两支还因 \(D(b),D(c)\) 非空而至少有 \(A,X\) 中一个为零。

先恢复 \(a,x,b,c\) 的真实孔和同孔次序，记 \(R_i\) 为此删 \(y\) 词的实际秩。合法恢复 \(y\) 的孔数恰为 \(K=1+Y+\#\{i:\text{该实名外孔}\le Y\}\)。该词的带符号原分（按 \(K\) 个原词合计）为
\[
 f=3K[x\prec a]+3\min(K,R_x)+2(K-R_b)_++K[c\prec b]-3K.
\]
设 \(F=\sum f,\ N=\sum K\)，两个和均覆盖同一个 \(E\) 的真实补全集。

**\(Y=0\)：纸笔真配对。** 有 \(R_x\ge K\) 或 \(x\prec a\) 的词，其对应第一或第二项已付 \(3K\)，但以下关于 \(R_x=2\) 的互斥配对与其像须联合计算。其余为 \(a\prec x,\ R_x<K\le5\)。若 \(R_x=2\)，交换头两位 \(a,x\) 得 \(x,a\)，保留 \(K\)；两词第一、二项的每词归一均值为 \(3/2+9/(2K)\)。\(K=3\) 已够；\(K=4,5\) 时，若 \(c\prec b\) 加一，否则 \(b\) 处于第三位，加 \(2(K-3)/K\)，亦够。若 \(R_x=3\)，第二位必是 \(b\) 或 \(c\)；前者有 \(2(K-2)/K\)，后者有 \(c\prec b\) 且在 \(K=5\) 时还有 \(2/K\)，都补足 \(9/K\)。若 \(R_x=4<K=5\)，用 \(R_b\le3\) 得至少 \(16/5\)。这些支付组互斥且保留完整 \(K\)。五点全在首外字前的裸组用下表 \(Y=0\) 的真数，有四种余量 \(20,20,10,11\)，故 \(F\ge10\)。而 \(N\le24\cdot8^4\cdot5=491520\)，得到 \(F/N\ge1/49152\)。

**\(Y>0\)：先合计 \(a,x\) 都在孔 0 的组。** 表中的各数是上述 \(f\) 的整数合计，包含 \(a,x\) 的全部合法头序。若 \(b,c\) 都早，余量按类型为
\[
 F_{11}(0,0)=20+2Y,\quad F_{12}(0,0)=20+6Y,\quad
 F_{13}(0,0)=10+3Y,\quad F_{31}(0,0)=11+4Y .
\]
仅 \(c\) 晚于孔 0、占孔 \(j\) 时，贡献为 \(2\)（\(d=1\)）或 \(Y+1+[j\le Y]\)（\(d=3\)）。仅 \(b\) 晚于孔 0、占孔 \(i\) 时，贡献为
\[
 \begin{array}{c|cc}
 e&i\le Y&i>Y\\ \hline
 1&9+3Y-6i&6-3Y\\
 2&12+6(Y+1-i)&12\\
 3&8+3Y-4i&5-Y
 \end{array}
\]
两者都晚，取 \(b,c\) 各占 \(i,j\)；若同孔，下表两项都必须计：
\[
 \begin{array}{c|cc}
 &b\prec c&c\prec b\\ \hline
 i,j\le Y&Y+2-4i&3Y+8-4i\\
 i\le Y<j&Y+1-4i&\text{不可行}\\
 j\le Y<i&\text{不可行}&5-Y\\
 i,j>Y&-3Y&6-Y
 \end{array}
\]
这些表直接把秩和 \(K\) 代入 \(f\)；例如仅 \(b\) 晚且 \(e=1\) 时早三字有三序，\(x\prec a\) 命中一次，\(R_x\) 的和为六，两种截止位置便给首行二式。两者都晚时两种 \(a,x\) 早序共享 \(K\)，分别按表中方向贡献，未另加同孔系数。

固定 \(B,Y\)，关于 \(C\) 在 \([0,Y]\) 与 \([Y,C_{\max}]\) 分段都有离散凹性，其中 \(C_{\max}=6+[e=3]\)。理由是逐个固定 \(b\) 的孔 \(i\) 检查第 \(j\) 个 \(c\) 孔的新增量：若该段含同孔 \(i\)，先给 \(c\prec b\) 项、同孔给两项、后给 \(b\prec c\) 项；前项非负，后项在 \(i\ge2\) 非正；首段 \(i=1\) 无同孔前的新增量，只需前项非负。其它 \(i\) 及仅 \(c\) 晚的项在该段恒定。因此最小只需看 \(C=0,Y,C_{\max}\)。从 \(C=0\) 加到 \(Y\)，对于 \(i\le Y\)，两晚项总增量为 \((Y+1)(Y+2)+(2-2Y)i\)，随 \(i\) 递减，前 \(Y\) 项和为 \(3Y(Y+1)>0\)，故任意前缀非负；对于 \(i>Y\) 是 \(Y(5-Y)\ge0\)。另有仅 \(c\) 晚的正项，所以 \(F(B,Y)\ge F(B,0)\)。

* **零端 \(C=0\)。** \(e=1\) 时沿 \(B\) 的新增量先递减再恒为 \(6-3Y\)，只看 \(B=0,7\) 即得 \(d=1\) 下界 \(\min(20+2Y,62-19Y+3Y^2)\)；切换 \(d=3\) 裸差为 \(2Y-9\ge-7\)。\(e=2,3\) 的零端新增量全部非负。因 \(1\le Y\le5\)，这给严格正，且至少 8。
* **最末端 \(e=1,C=6\)。** 先用 \(d=1\) 作基准。\(B\le Y\) 时增量关于 \(B\) 递减，仅看 \(0,Y\)；\(Y\le B\le6\) 时设 \(t=B-Y\)，余量等于 \(H_1+(Y+3)t^2+\ell_1t\)，其中 \(H_1=32+8Y+(Y-3)Y(Y+1)\)，\(\ell_1=2Y^2-18Y+9\)。对五个 \(Y\)，配方分子 \(4(Y+3)H_1-\ell_1^2\) 分别为 \(527,479,615,1391,3263\)，除 \(4(Y+3)\) 皆 \(>23\)；\(B=0\) 也 \(>23\)。放宽至 \(B=7\) 的一行增量为 \(42-10Y\ge-8\)。切换 \(d=3\) 再至多损 7，只因裸组差变小，仅 \(c\) 晚的贡献不降。故余量仍 \(>8\)。
* **最末端 \(e=3,d=1,C=7\)。** \(B\le Y\) 同样按递减新增量归到 \(B=0,Y\)。\(B\ge Y\) 的式子为 \(H_3+(Y+3)t^2+\ell_3t\)，其中 \(H_3=24+9Y+Y^2+(Y-4)Y(Y+1)\)，\(\ell_3=2Y^2-19Y+8\)。配方分子依次 \(367,196,191,832,2599\)，除 \(4(Y+3)\) 均 \(>7\)，故整数余量至少 8；\(B=0\) 直接。\(e=2,d=1\) 的裸项和仅 \(b\) 晚项在同孔都不小于 \(e=3,d=1\)，且 \(C\le6\)，由上述全段结论覆盖。

**补回真正晚的极小元。** \(a\) 晚而 \(x\) 早直接有 \(3K[x\prec a]\)。若 \(x\) 晚，(28) 强迫 \(B=0\) 或 \(C=0\)，而处在孔 0 的 \(b\) 或 \(c\) 只能真等 \(a\)，故 \(a\) 已早。先处理 \(B=0\)，随后只处理 \(C=0,B>0\)，不重叠。可只计 \(R_x<K\) 的潜在亏词。

* **\(B=0\)。** \(c\) 也早时 \(R_b\le3,\ R_x=i+4\)（\(i\ge1\) 为 \(x\) 孔）；若 \(R_b=3\) 另有 \(K[c\prec b]\)，因此非负。\(c\) 晚于孔 0、占 \(j\) 时 \(R_b=2\)，分数为 \(3R_x-K-4\)。若 \(c\prec x\)，多出的秩已使它非负。反向 \(x\prec c\) 时，若 \(j\le Y\) 亏额至多 \((Y-3i)_+\)，若 \(j>Y\) 至多 \((Y-1-3i)_+\)，仅 \(i=1\) 可亏。一总额不超过 \(Y(Y-3)_++(7-Y)(Y-4)_+\le12\)，旧早组 \(B=0\) 至少 \(10+3Y\ge13\)。
* **\(C=0,B>0\)。** 此时 \(e=1\)；若 \(b\) 亦早，同上 \(R_b\le3\) 的检查即够。若 \(b\) 晚于孔 0 且 \(b\prec x\)，\(c\prec b\) 与 \(R_b<R_x\) 使分数非负。另一个方向 \(x\prec b\)，\(x,b\) 分别占 \(i\le j\) 时 \(f\ge3i+1-2\min(Y,j)\)；同孔仅计此一真实方向。设 \(u=\min(Y,j)\)，对 \(i\) 加负额，当 \(u=1,\ldots,5\) 至多 \(0,0,2,5,9\)。于是 \(Y=1,2,3,4\) 时 \(B\le7\) 的总损至多 \(0,0,10,22\)，与零端早组下界 \(15,19,23,27\) 比仍为正。\(Y=5,B\le6\) 时损至多 25、零端至少 30；\(B=7\) 则 \(d=3\)，零端 \(31+30-18=43\)，而损至多 34。

因此 \(Y>0\) 时 \(F\ge1\)。由 (28) 至少两个孔截为零，\(K\le10\) 给 \(N\le24\cdot8^2\cdot10=15360\)。综上逐外词 \(F/N\ge1/49152\)，按每条真实补全数 \(N\) 回加即得 (27)。证明只用固定孔公式、两个一元二次式的配方与小整数端点；没有新增多参数判号核。

**原键与验收。** [作者固定 B.6 数据](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/certs.jsonl.txt#L339-L420)（blob 5bfa5b7fcad59cbd295950f3f9a9942fad8c81ae）中，\((3,3)\) 的第六标签首含 \(y\) 位的原行恰为下列 35 个，均与此前 670 键不交。原键皆形如 \((3,3,(0,0,0,d,e,D_6))\)：

| \((d,e)\) | 一基原行 |
| --- | --- |
| \(1,1\) | 339–342、345、346、349、350、353、354 |
| \(1,2\) | 358–361、**364–365**、368、369、371 |
| \(1,3\) | 375–378、381、382、384、386 |
| \(3,1\) | 409–412、414、417、418、420 |

第 366 行 \(D_6=17\) 不含 \(y\) 位，不计。第 386 行的 (22) 真对照有 \(N=2721600\)、四项原计数 \(1088640,816480,1270080,1088640\)，新余量 \(1179360\)，说明旧价失效不等于本价失效。若去掉首支持，第 360 行真续接模型 \((0,0,0,1,3,6,1,1,3,63,63)\) 在实际固定外词 \((7,8,9,6,10,11)\) 上有四项计数 \((228,290,304,347)\)、\(N=864\)、\(F=-83\)，但全偏序余量仍为 \(12072\)；它只否定无入口的逐外词版本。

数学、四型固定支持及原键排重均经独审。**D9 B.6 更新为 705/831，纸笔 660、结构化有限 45，余 126**（9 个 \((2,2)\)、41 个 \((3,3)\)、76 个 \((3,4)\)）。仅用 \(y\) 度的既有 572 条不变。本节仍依赖作者解析 A.6 及 (22)，不改变 D9 原目录，未运行作者原核验器。

### (28) 共用孔域的 1715 点缩至 959 个节点：等级与原键不变

本节为 (19)、(20) 的**同一真实孔数域**提供较短的结构化有限证书。两节原证明仍可独立核验。它们有两种不同固定评分，须在同一个缩短域上分别检查；不把节点数、原键数或原有证明等级混同。

**对第四个相对孔数 \(V\) 的解析缩并。** 用 (19) 的四项原计数 \(\mathbf n\)、总数 \(N\)、排序乘积 \(\mathcal C\) 及截面公式 \(A(r;i,j)\)，仍由两节各自的斜率证明归到 \(X=2\)。记
\[
 S=(53,34,29,33)\cdot\mathbf n,\qquad
 F=(16,12,8,9)\cdot\mathbf n-15N,\qquad
 G_1=3S-149N,\quad G_2=90F-N .
\]
固定整数 \(Y\in[1,5]\)、\(B,C\in[1,7]\)，仅把 \(V\in[1,7]\) 暂视为实变量，作为原公式的形式延伸，不解释作真实孔数。以 \(Y,B,C\) 切开 \(V\) 区间的内部。每段内排序乘积 \(\mathcal C(t),\mathcal C(s)\) 各只有一个随 \(V\) 变动的因子；截 \(y,b\) 或 \(c,b\) 对所得的乘积也至多一个。唯一例外是截 \(v,c\) 的两侧末孔到 \(V\)（\(V\le C\)）时，有两个斜率 \(+1\) 的因子。这一乘积在 \(v\prec c\) 的计数里是按正系数扣去一半，所以在 \(G_1,G_2\) 中都只产生非正二次项；\(V\ge C\) 时相关截面不再依赖 \(V\)。每段的 \(G_1,G_2\) 均凹，边界也连续：排序乘积过并列点连续，而一对末孔相等时，两种截面公式同给 \(\mathcal C(r)/2\)。

因此，每个固定三元组只须验互异的 \(V\in\{1,7,Y,B,C\}\)，即可推出**该三元组内所有实际整数 \(V\)** 的原结论（该形式实区间也成立）。复核可直接在 (19)、(20) 的原计数式上改用如下节点循环：

```text
for Y in 1..5, B in 1..7, C in 1..7:
    for V in distinct(1, 7, Y, B, C):
        calculate N and n by (19), with X = 2
        check 3*(53,34,29,33)·n - 149*N >= 16
        check 90*((16,12,8,9)·n - 15*N) - N >= 0
```

恰得 959 个不同四元组，而非扫遍 1715 个。两项独立大整数核验的最小值分别是 16（\((Y,B,C,V)=(5,1,3,7)\)）和 0（\((2,2,4,7)\)），所以保留先前两套概率余量。减少的是这个共用参数域内的 **756 个节点位置，两种评分各少查这些位置**；不是 756 条作者原行，也没有证明可以删掉内部节点。例：\(Y=2,B=C=1\) 时 \(G_1\) 在 \(V=1,2,3\) 依次 \(1392,1265,1145\)，正二阶差说明不能用全区间凹性只留两端。

**只放宽 \(C\) 时的精确研究边界。** 反过来保持 \(X=2\) 及 \(Y,B,V\) 整数，把 \(C\) 放宽为实数。按四比较的原顺序，以下都是上述公式的形式数值；\(\mathbf 1\) 是四维全 1 向量：

| \((Y,B,C,V)\) | \(N\) | \(3\mathbf n-N\mathbf 1\) |
| --- | ---: | --- |
| \((1,1,11/4,7)\) | \(325/2\) | \((40,-20,-37/2,-217/8)\) |
| \((2,2,4,7)\) | \(540\) | \((0,0,-18,18)\) |
| \((2,2,15/4,7)\) | \(516\) | \((-3,3/2,6,-45/16)\) |
| \((2,3,9/2,7)\) | \(817\) | \((74,-232,107,359/4)\) |

取未归一权 \((100,357,1359,1)\) 合计，得 \((-3,-387/2,-15,-303/16)\)，各坐标严格为负。因此任何非零的**固定非负**四比较权，都不可能在整个形式实 \(C\) 放宽域中达到 \(1/3\)。这不是合法扩张计数或真偏序反例；不排除利用 \(C\) 的整数性作解析证明、进一步限制真实可实现的孔域，或加入另外的固定比较。它也不证明必须扫遍七个整数 \(C\)。

节点缩并、两套最小值及四个形式向量均经核验。这 45 条仍是**结构化有限**，不增加纸笔原键；**D9 B.6 仍为 705/831（660 纸笔、45 结构化有限），余 126**。不涉及作者原判号器或 D9 原目录等级。

### (29) 单前驱的第六标签截断：三极小元再撤 40 个原键

**(27) 来源勘误。** [固定作者 L366](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/certs.jsonl.txt#L366) 的真实原键为 \((3,3,(0,0,0,1,2,18))\)，末掩码 **18** 是 \(\{x,5\}\)，不是 17。它不含 \(y\) 位，故 (27) 正确不计此行，之前的 35 条及其证明无变化。以下本次纳入该行，须用真实掩码 18。

**三极小元真间距。** 取 \((t,m)=(3,3)\)、前三枚实际极小元 \(a,x,y\)；\(s=\Pr(x\prec a),\ p=\Pr(y\prec x)\)，\(q\le q_0=.333334\) 是所有原编号逆向概率门槛。删这三枚，固定完整真实余词，并按三枚的首个实际外部后继截止排序。没有实际后继用末孔（相当于词尾虚拟截止，不增真点）。任何余词首字必等至少一枚原极小元，故最早截止的一枚只有一个孔。依截止顺序恢复三枚，实际孔数为 \(1,j,k\)，\(2\le j<k\le10\)：每恢复一枚都会在下一枚的截止前增加一个位置，D9 给十孔上界。原投影权是 \(jk/e(P)\)。

令 \(A=1+1/j,\ B=(j+1)/2\)。三枚按截止次序的条件均秩为 \(A(1+1/k),B(1+1/k),(k+1)/2\)。后两枚分别早于第一枚的概率是 \(1/j,A/k\)，第三枚早于第二枚的概率是 \(B/k\)。这些来自固定余词的等孔插入：后插点使旧点增秩的期望恰是插到该旧点前的概率。

设 \(G=h_y-h_a+9p+10s\) 取该余词条件量。六个截止方向依次给
\[
\begin{array}{c|l}
axy & k/2-1/2+9/j+(9B-A)/k\\
ayx & 9+B-A+(9A-8B)/k\\
xay & 10-10/j+(k-j)/2+(9A-B)/k\\
xya & 10+j/2-k/2+9/j+(B-10A)/k\\
yax & 9+A-B+(9B-8A)/k\\
yxa & 18.5+A-9/j-k/2+(A-10B)/k .
\end{array}
\]
逐行有 \(G+s/8\ge8.31\)，无需扫整数盒。第一行用 \(k/2+(9B-A)/k\ge\sqrt{9j+7-2/j}\)，故下界为 \(\sqrt{9j+7-2/j}-1/2+73/(8j)\)。\(j=2,3\) 直接平方核准；\(j\ge5\) 下界递增（导数第一项至少 \(9/(2\sqrt{(52/5)j})\)，超过 \(73/(8j^2)\)），用 \(j=5\)。当 \(j=4\)，关于实数 \(k\) 的极小点位于 6 与 7 之间，两个整数值为 \(799/96,1863/224\)。第二行若 \(9A-8B\ge0\) 则至少 9；否则取 \(k=j+1\)，得 \(4.5+j/2+8/j\ge8.5\)。第三行 \(j=2,3\) 用 \(k/2+(9A-B)/k\ge\sqrt{2(9A-B)}\)；\(j\ge4\) 则 \(9A-B\ge5\)、\(k-j\ge1\)、\(k\le10\)，给至少 8.5。

第四行必须对**整个** \(G+s/8\) 关于 \(k\) 取凹性：它的 \(1/k\) 系数为 \(B-(81/8)A<0\)。\(k=j+1\) 时 \(G=10-1/j\)；\(k=10\) 时 \(G=4.05+.55j+8/j\)，并且 \(s=1-A/10\ge.85\)，故总下界至少 \(4.05+2\sqrt{4.4}+.85/8>8.31\)。第五行 \(9B-8A>0\)，取 \(k=10\) 得 \(9+.2A-.1B>8.7\)。第六行 \(G\) 关于 \(k\) 凹，两个端分别化为 \(14-j/2-7/j,\ 14.1-j/2-7.9/j\)；它们关于 \(j\) 也凹，取 \(j=2,9\) 即都超过 8.31。按真实 \(jk/e(P)\) 回加，
\[
 \boxed{h_y-h_a+9p+\tfrac{81}{8}s\ge8.31,\qquad
        h_y-h_a\ge1.93498725.}
\tag{29}
\]

**只真等 \(a\) 的标签至多为 6。** 假设 \(D(v)=\{a\}\) 且 \(v\) 的编号至少 7。若存在编号不超过 6 的真 \(y\) 后继，就以其中首个按标签的后继使用 (22) 的晚单前驱排除。否则第六实名 \(w\) 不真等 \(y\)；它必存在，\(d=|D(w)|\in[1,4]\)。\(v,w\) 不可比（\(v\) 不可能是编号更小的 \(w\) 的真前驱，\(w\) 也不在 \(D(v)\)）。独立删 \(v\)，在固定真实余词中设 \(L=R'_w-R'_a\)，\(g_\rho=\Pr(v\prec w\mid\rho)\)，\(g=\Pr(v\prec w)\le q_0\)。\(v\) 可从 \(a\) 紧后放入，至多十孔；若所有合法恢复在 \(w\) 前也同样够，故 \(g_\rho\ge\min(1,L_+/10)\)。删去一枚 \(w\) 真不可比点后 \(L\le d+8\)。因为 \(v\) 必在 \(a\) 后，按真实 \(v\) 补全数加权精确得到 \(h_w-h_a=\mathbf EL+g\)。作者 A.6 加 (29) 给 \(h_w-h_a\ge3.93478725\)。分别：

* \(d\le2\)：\(g_\rho\ge L/10\)，故上界 \(11q_0=3.666674\)，矛盾。
* \(d=3\) 且 \(w\) 真等第五标签：该对均秩差至少一，故下界提高至 \(4.26818725\)；\(L\le11\) 给上界 \(12q_0=4.000008\)。
* \(d=3\) 且不等第五标签：\(D(w)=\{a,x,4\}\)，\(1\le L\le11\)。在 \([1,11]\) 的端点割线 \(g_\rho\ge .1+.09(L-1)\)，给上界 \(1+(100/9)(q_0-.1)+q_0=3.925934\)，仍小于 \(3.93478725\)。
* \(d=4\)：\(w\) 真等第五标签，下界仍是 \(4.26818725\)；在 \(1\le L\le12\) 用 \(g_\rho\ge .1+(.9/11)(L-1)\)，上界小于 \(4.186\)。

这证明
\[
 \boxed{D(v)=\{a\}\quad\Longrightarrow\quad
    v\text{ 的固定均秩标签}\le6.}
\]
它不要求 \(y\) 真有后继。

**重新选定真实端点。** (22) 的开头交换保证存在一枚 \(a\)-单前驱，这条存在性本身不需要 \(z\)。若完成偏序恰有两枚，按真实均秩编号选它们为 \(b,c\)。与 \(a,x,y\) 构成真下理想，类型 \((1,1)\)。即使有原实名的编号夹在两端点之间，仍保留在完整外词。若恰有一枚 \(a\)-单前驱 \(b_0\) 且另有完整 \(D=\{x\}\) 或 \(D=\{a,x\}\) 的点，则选择该点与 \(b_0\)，仍按标签递增记 \(b,c\)。候选类型为 \((1,2),(1,3),(3,1),(2,1)\)。两种选法中，若某条真外词的首字不真等 \(y,x,b,c\)，其完整前驱只能为空集或 \(\{a\}\)，均不可能。因此有较弱但已足的真门 \(Y>0\Rightarrow X=0\) 或 \(B=0\) 或 \(C=0\)，其中大写字母沿用 (27) 的实际外孔。

具体地，\(B=0\) 或 \(C=0\) 还迫使其真前驱的孔截为零，所以 (27) 的晚 \(x\) 分支和 \(N\le15360\) 不变；若仅 \(X=0\)，晚 \(a\) 增补均非负，而同早组已给 \(F\ge8\)、\(N\le24\cdot8^3\cdot10=122880\)，亦有 \(F/N\ge1/15360\)。\(Y=0\) 原样应用。故前三个已有类型和双 \(a\)-单前驱都用 (27) 四项原分及 \(F/N\ge1/49152\)。补充的 \((2,1)\) 仍用同一四项：\(Y=0\) 的裸组余量 20，原配对不变；\(Y>0\) 且 \(a,x\) 同早的四类贡献，相对 \((1,1)\)，裸组改由 \(20+2Y\) 为 \(20+6Y\)，仅 \(c\) 晚由 2 每孔改为 \(3K-4\)，仅 \(b\) 晚与两者皆晚不变。\(a\) 晚 \(x\) 早直接付清；\(x\) 晚只能进 \(C=0\)，因 \(b\) 真等 \(x\)；(27) 的亏额估计原样由 \(B\le6\) 的早组支付，\(b\prec x\) 方向只是被真关系删去。统一严格余量保留。

若只一枚 \(a\)-单前驱 \(b\) 且没有第二种可选端点，取四点核 \(a,x,y,b\)。实际首外字必真等 \(y\) 或 \(b\)，否则只有空前驱或上述三种单独保留的真类型。对每条完整外词，删后词的三项余分为
\[
 f'=K[x\prec a]+\min(K,R_x)+(K-R_b)_+-K .
\]
若首点等 \(y\)，\(K\le4\)；\(x\prec a\) 或 \(R_x\ge K\) 直接够，其余 \(R_x=2\) 用 \(ax,xa\) 真配对（\(K=4\) 再由 \(b\) 的孔支付），\(R_x=3<K\) 则 \(b\) 居第二亦够。全早裸组的三种删后词 \(axb,xab,abx\) 余分依次为 \(-1,2,1\)，全数合计严格正。若首点不等待 \(y\)，\(b\) 必早；晚 \(x\) 的词由 \(b\prec x\) 使 \(\Pr(y\prec x)+\Pr(b\prec y)\) 的指标和至少一。若 \(x\) 也早，则上述三种早头同 \(K\) 和同原权，三项局部均值和为 \(4/3-2/(3K)>1\)。每条外词的补全数至多 \(6\cdot8^3\cdot10=30720\)，有至少一单位裸余量；按原权回加，三项概率和至少 \(1+1/30720>3q_0\)，也矛盾。不需要虚构第二端点。

**准确原键、真边界和口径。** [固定作者 B.6 原行 336–432](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/certs.jsonl.txt#L336-L432) 的 blob 为 5bfa5b7fcad59cbd295950f3f9a9942fad8c81ae。97 个 \((3,3)\) 原键中，41 条完整前缀没有出现 \(y\) 位。10 条为长五、31 条为长六；除 L336 外，长五前缀至多已经显示一枚 \(a\)-单前驱，故第六标签至多再增加一枚；长六前缀则完整显示全部、至多两枚。没有第六标签时更无增加。与前 705 键按 \((t,m,D)\) 排重后，准确新增：

| 已显示 \(D(4),D(5)\) | 一基原行 |
| --- | --- |
| \(1,1\) | 337–338、343–344、347–348、351–352 |
| \(1,2\) | 355–357、362–363、366–367、370 |
| \(1,3\) | 372–374、379–380、383、385 |
| \(3,1\) | 406–408、413、415–416、419 |
| \(1,9\) 或 \(1,11\) | 391–392 |
| \(2,1;\ 2,2;\ 2,3;\ 2,10;\ 2,11\) | 395–397、402–403 |
| \(3,2;\ 3,3;\ 3,11\) | 421–422、427 |

L366 的真校准 \((0,0,0,1,2,18,13,15)\) 有 321 条原词、严格递增均秩分子 \((652,675,978,1304,1413,2151,2178,2205)\)。未计的 L336 是 \((0,0,0,1,1,1)\)，真续接 \((0,0,0,1,1,1,3,3,7,15,31,127)\) 有 380113 条原词且严格均秩递增。若任取 \(b=4,c=5\) 把第三枚真同前驱点当外点，真实外词 \((6,7,8,9,11,10,12)\) 的真补全 \(N_E=872\)、四项分子 \((228,282,310,436)\)，(27) 余分为 \(-30\)；该偏序完整原余分仍为 \(77621\)。它只否定这一逐外词套用，不是全局门槛反例。

逐余词不等式、截断与端点重选、原键和校准均经独审。依赖作者解析 A.6 及 (22)、(27)，无新增整数判号核。**D9 B.6 现为 745/831，纸笔 700、结构化有限 45，余 86**（9 个 \((2,2)\)，唯一 \((3,3)\) 原行 336，76 个 \((3,4)\)）。仅用 \(y\) 度的既有 572 条不变；未改 D9 原目录，未运行作者原核验器。

### (30) 三枚同前驱的共同释放：完整撤掉原行 336

先证独立的三点原律不等式。设 \(b,c,v\) 具有相同的完整严格前驱集 \(I\)，各自不可比度至多九；三者自然互不可比，不限制偏序其它点的度。令 \(T\) 为 \(I\) 中最后出现者的原秩（空集取 0），\(s=\Pr(c\prec b),\ t=\Pr(v\prec c)\)，\(\lambda=31/144\)。则
\[
 \boxed{h_b-\mathbf ET+\lambda(\mathbf ET-|I|)
     \le \tfrac{33}{4}(s+t)-\tfrac{11}{4}.}
\tag{30}
\]

**同一次放行和原权。** 同时删 \(b,c,v\)，固定完整真实余词。三枚从同一个释放点 \(T\) 紧后可放，按首个真后继的截止非降恢复（无后继取真末孔，平局固定）。三次真实孔数为 \(1\le l<j<k\)，首孔 \(l\)**不要求为一**；先插入的点都在后插点的截止内，并各增加一个可用位置。所有恢复保留 \(T\)，其时已经过的 \(r=T-|I|\) 枚非前驱也不可能是真后继，故对于这三枚都是真不可比。最后一次插入满足 \(k+r\le10\)。真补全数为 \(ljk\)，固定余词内等权，同孔次序已包含，余词原权为 \(ljk/e(P)\)。

令 \(A=(l+1)/2,\ B=(j+1)/2\)。依截止排序的条件相对均秩是
\[
 U=A(1+1/j)(1+1/k),\qquad V=B(1+1/k),\qquad W=(k+1)/2 ,
\]
且 \(U\le V\le W\)。较晚截止者早于较早截止者的三项真概率，按第一与第二、第一与第三、第二与第三为 \(A/j,\ A(1+1/j)/k,\ B/k\)。因此若某两枚条件相对均秩为 \(u\le w\)，较晚者早出的概率恰为 \(u/(2w)\)，秩相等时为 \(1/2\)。

以 \(z\) 记 \(b\) 的条件相对均秩。逐余词证明更强的
\[
 z+\lambda(10-k)\le \tfrac{33}{4}(s_\rho+t_\rho)-\tfrac{11}{4},
\tag{31}
\]
其中下标取同一真实补全集的概率。若 \(b\) 最大，则由比值式有 \(s_\rho+t_\rho\ge1\)：在截止序 \(c,v,b\) 用 \(1-U/(2W)+U/(2V)\)，在 \(v,c,b\) 用 \(2-V/(2W)-U/(2V)\)。所以余量至少 \((10-k)/2\)。在 \(b,v,c;\ c,b,v;\ v,b,c\) 三种剩余非顺序排列中，比值式分别给 \(1+(U-V)/(2W),\ 1-U/(2V)+U/(2W),\ 1+(V-U)/(2W)\)，均至少 \(1/2+z/(2W)\)。又 \((k+1)/(k-1)\le z\le W\)，因此右侧减去 \(z\) 的仿射下界只验两端：上端为 \((10-k)/2\)，下端为 \(\tfrac38+\tfrac{25}{4(k-1)}\)。将下端再减 \(\lambda(10-k)\)，令 \(u=k-1\)，得到
\[
 \tfrac38-9\lambda+\lambda u+\tfrac{25}{4u}
 \ge \tfrac38-9\lambda+5\sqrt{\lambda}>0 .
\]

在顺序 \(b,c,v\) 中，\(z=U,\ s_\rho=A/j,\ t_\rho=B/k\)。余量对 \(A\) 仿射，只验 \(l=1,j-1\) 两端；后者 \(U=V\)，可按上述 \(c,b,v\) 的等秩情况处理。\(l=1\) 时差为
\[
 R(j,k)=\frac{29}{4j}-\frac{15}{4}+\frac{C_j}{k}-\lambda(10-k),
 \qquad C_j=\frac{33(j+1)}8-1-\frac1j.
\]
\(j=2,3\) 用 \(\lambda k+C_j/k\ge2\sqrt{\lambda C_j}\)，分别得 \(>.78,>.12\)（\(C_j=87/8,91/6\)，直接平方）。\(j=4\) 时 \(C_4=90\lambda\)，精确化成
\[
 R(4,k)=\lambda (k-9)(k-10)/k\ge0
\]
于整数 \(k\) 成立。\(j\ge5\) 时 \(C_j\ge C_5>100\lambda\)，故 \(R(j,k)\) 在 \(k\le10\) 递减，末端 \(R(j,10)=(j-4)(33j-143)/(80j)>0\)。这完成 (31)；用 \(\lambda r\le\lambda(10-k)\) 并按真实 \(ljk\) 权回加，得 (30)。只有整数孔的相邻根 9、10 这一解析符号，不用整数参数网格。

**用作者双点解析引理补足间距。** [固定源行 336](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/certs.jsonl.txt#L336)（blob 5bfa5b7fcad59cbd295950f3f9a9942fad8c81ae）的字面键为 \((3,3,(0,0,0,1,1,1))\)，与已归档 745 键无交。前三名真极小，\(a,x,y,b,c,v=1,\ldots,6\)，且 \(I=\{a\},T=f(a)\)。作者门槛 \(s,t\le q_0=.333334\) 使 (30) 右侧至多 \(2.750011\)。另一方面，(22)、(29) 给 \(h_y\ge3.2999936,\ h_y-h_a\ge1.93498725\)。应用作者双点引理到真正不可比的 \(y,b\)，记 \(d=h_b-h_y,\ p=\Pr(b\prec y)\)，\(a_1=\Pr(f(b)=f(y)+1)>0\)。正性来自先列真实下理想 \(D(y)\cup D(b)\)、紧接 \(y,b\)，再补余词；交换相邻不可比点给两向相邻质量相同，故 \(\ell=p/a_1\ge1\)。作者等待和是 \(W'=w_y+w_b=h_y+(h_b-h_a)>5.9\)，其中 \(b\) 的唯一前驱是 \(a\)，而 \(h_b-h_y\ge.6666\) 来自作者 A.6。

假设 \(d\le.76\)。[固定作者 A.6 L351–369](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/ranks/width-32-gap.tex.txt#L351-L369) 在 \(\delta(P)\le q_0\) 的原法下给 \(d\ge.49+.0986\ell\)，故 \(1\le\ell<2.75\)。只用作者 [A.8 的解析双点插位 L431–542](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/ranks/width-32-gap.tex.txt#L431-L542)，不调用其后等待间距的有限核。设 \(\theta=.82,\sigma=1-\theta=.18,c_*=.108=\sigma(1-\tfrac23\sqrt{2\sigma})\)，合法取引理的分数孔偏移 \(u=0\) 和整数 \(j=2,3\)。令 \(r_*=1+1/\ell\)；作者引理精确给
\[
 c_*(W'-2-2p+a_1)\le pG_*+\theta(d-j)-\sigma(2p+a_1(j-1)),
 \quad
 G_*=\ell r_*^j+\frac{r_*^{j-1}}{6\ell}-c_*(r_*^j-1-j/\ell).
\]
置
\[
 F_j=G_*+2c_*-2\sigma-\frac{c_*+\sigma(j-1)}{\ell},\qquad
 d\ge j+\frac{c_*(W'-2)-pF_j}{.82}.
\]
直接展开 \(F_2=\ell+1.856+659/(750\ell)+44/(750\ell^2)\)，
\(F_3=\ell+2.856+2024/(750\ell)+757/(750\ell^2)+44/(750\ell^3)\)。它们正且凸；故以 \(W'>5.9,\ p\le q_0\) 替代后是关于 \(\ell\) 的凹下界 \(j+(.4212-q_0F_j)/.82\)。在 \(j=2\) 对 \([1,1.9]\)、\(j=3\) 对 \([1.9,2.75]\) 取各自两端。下界减去 \(0.76\) 的精确余量依次为

| \(j,\ell\) | 有理余量 |
| --- | ---: |
| \(2,1\) | \(13016477/61500000\) |
| \(2,1.9\) | \(3577701151/111007500000\) |
| \(3,1.9\) | \(265348331669/2109142500000\) |
| \(3,2.75\) | \(507864407/24805000000\) |

全为正，否定 \(d\le.76\)。于是
\[
 h_b-h_a+\lambda(h_a-1)
 =d+(1-\lambda)(h_y-h_a)+\lambda(h_y-1)
 >.76+(1-\lambda)1.93498725+\lambda(3.2999936-1).
\]
这比 (30) 迫使的上界 \(2.750011\) 多 \(67835537/2880000000>0.02355\)，得到全域矛盾。

**真实校准和范围。** 原行 336 的一份真续接 \((0,0,0,1,1,1,31,9,19,95,607)\) 有 \(10782\) 个原词，均秩分子为 \((15252,36069,39312,42120,43695,72318,78624,85752,90462,95544,112464)\)，并满足 D9，但不满足作者的全局原门槛。删 \(b,c,v\) 后的真余词 \((1,8,2,9,3,7,10,11)\) 孔数 \(1,4,10\)，40 个真实补全，\(c\prec b\)、\(v\prec c\)、\(f(b)-T\) 两个计数及秩差总和为 \((10,10,55)\)；余词 \((2,1,8,3,9,7,10,11)\) 孔数 \(1,4,9\)，36 个真实补全，同三项为 \((9,10,50)\)。两组分别在 \(r=0,1\) 达到 (30) 的条件等号。校准与数学及原键排重分别独审。

正好新增 L336 的一个完整纸笔键；作者全部 97 个 \((3,3)\) 现已纸笔替代。**D9 B.6 累计 746/831，纸笔 701、结构化有限 45，余 85**（9 个 \((2,2)\)、76 个 \((3,4)\)）。仅限 \(y\) 度的既有 572 不变。无新增整数网格，不改 D9 原目录或 §13.4，未运行原核验器。

### (31) 第五标签不等 \(y\)、后置 \(a\)-单前驱：十条 \((3,4)\) 原键

取实际均秩实名 \(a,b,x,y,w=1,2,3,4,5\)，其中 \(a,b,y\) 是全体真极小元，\(D(x)=\{a\}\)，\(w\) 不真等 \(y\)。再有固定原标签 \(u\ge6\) 且 \(D(u)=\{a\}\)。只需 \(a,y,w,u\) 各自不可比度至多九；不限制其它点的度或后续关系。令 \(q\) 为五个固定原比较
\[
 y\prec x,\quad x\prec b,\quad w\prec y,\quad u\prec w,\quad b\prec a
\]
的原概率最大值。以下证明 \(\boxed{q\ge237/710>.333334}\)。这些方向在原作者均秩编号中全是逆向。证明不使用作者 A.6、A.9 或新的整数判号网格。

**双删后的真秩差。** 先证
\[
 2h_y-h_a+\tfrac{49}{2}\Pr(y\prec x)+\tfrac{37}{14}\Pr(x\prec b)
 \ \ge\ \tfrac{33}{2},
\tag{32}
\]
其中 \(h_i\) 是原一基均秩。删 \(a,y\) 固定整条真实余词，设 \(x\) 余词秩为 \(R\)，置 \(t=R+1\)。先恢复 \(a\)，按原真前驱、后继有孔 \(1,\ldots,H\)，其中 \(H\le R\) 因 \(a<_P x\)，而删去真不可比的 \(y\) 后 \(H\le9\)。再恢复 \(y\)；对 \(a\) 的第 \(i\) 个孔，\(y\) 有 \(K_i\le10\) 个真孔。无真后继取余词末的虚拟截止，不另增真点。依次插回的每个完成词只计一次；\(a\) 的孔权正比于 \(K_i\)，本条双删余词原权是 \(\sum_iK_i/e(P)\)。

若首个实际 \(y\) 后继在该余词不晚于 \(x\)，所有完成词均有 \(y\prec x\)。\(K_i\) 对 \(i\) 非增，故加权的 \(a\) 起始秩至多 \((H+1)/2\)（同均匀秩平均相比乘以非增权），再回插 \(y\) 至多加一。于是该组 \(h_a\le6,\ h_y\ge1\)，(32) 左边至少 \(2-6+49/2>33/2\)。

若实际首个 \(y\) 后继晚于 \(x\)，或取虚拟终端，所有 \(a\) 孔都早于同一个截止，\(K_i=K\) 恒定且 \(K\ge t+1\)。故
\[
 h_y^{\rm cond}=(K+1)/2,\quad
 h_a^{\rm cond}=\tfrac{H+1}{2}(1+1/K)\le\tfrac t2(1+1/K),\quad
 \Pr(y\prec x\mid\text{该组})=t/K .
\]
\(t=2\) 时余词以 \(x\) 开头，强制 \(x\prec b\)。因而左边至少 \(K+1-t/2+24t/K+(37/14)[t=2]\)。\(t\ge3\) 时随 \(t\) 递增（\(K\le10\)），取 \(t=3\) 后减目标为 \((K-8)(K-9)/K\ge0\)；\(t=2\) 时差为 \((K-7)(7K-48)/(7K)\ge0\)。二者都只是实际整数孔的一元因式符号。按真实补全数回加即得 (32)。

**第五标签的下界与后置单前驱的上界。** 改删 \(y\)，固定真实余词。令 \(K\) 为 \(y\) 的真实孔数、\(T\) 为 \(w\) 的删后秩、\(g=(K-T)_+/K=\Pr(w\prec y\mid\text{该词})\)。条件均秩是 \((K+1)/2\) 对 \(y\)，\(T+1-g\) 对 \(w\)。故 \(h_w^{\rm cond}-h_y^{\rm cond}\ge h_y^{\rm cond}-(K+1)g\)（\(T\le K\) 时等号）。按 \(K/e(P)\) 回加，得 \(h_w-h_y\ge h_y-11\Pr(w\prec y)\)，结合 (32) 即
\[
 h_w-h_a\ge \frac{33}{2}-\frac{267}{7}q .
\tag{33}
\]

再独立地改删 \(u\)。记实际删后秩差 \(L=R_w-R_a\)，\(g=\Pr(u\prec w\mid\text{该词})\)。从 \(a\) 紧后到 \(w\) 前可用 \(L_+\) 个孔，除非 \(u\) 的真后继提前截断，这时所有合法孔都已使 \(u\prec w\)；合法孔至多十。故 \(g\ge\min(1,L_+/10)\)。按每词的真实 \(u\) 补全数加权，原秩差精确是 \(h_w-h_a=\mathbf EL+\Pr(u\prec w)\)，因 \(a<_P u\)，恢复 \(u\) 不会提高 \(a\) 的秩。这里 \(u\parallel w\)：\(D(u)=\{a\}\)，而原标签 \(w<u\) 排除 \(u<_P w\)。若 \(d=|D(w)|\)，删去 \(u\) 后 \(w\) 最多还有八枚真不可比点，故 \(L\le d+8\)。

若 \(d\le2\)，得 \(\mathbf EL\le10q\)，结合 (33) 给 \(q\ge231/688>237/710\)。否则 \(d=3\)，\(D(w)=\{a,b,x\}\)，且 \(a<_P x<_P w\)，故 \(2\le L\le11\)。当 \(L=2\)，\(a,w\) 间只容真前驱 \(x\)，故 **\(b\prec a\) 必真**。对于 \(3\le L\le11\)，\(\min(1,L/10)\) 不低于连接 \(L=3,11\) 的割线；加上 \(L=2\) 的真实必出关系，统一得 \(80g\ge7L+3-[b\prec a]\)。于是
\[
 h_w-h_a\le
 \frac{87\Pr(u\prec w)+\Pr(b\prec a)-3}{7}\le\frac{88q-3}{7}.
\]
结合 (33) 正好推出 \(q\ge237/710\)，即使任意更晚外点拥有不同真实截止也不影响。

**完整源行与真实控制。** [固定作者源码 L433–575](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/certs.jsonl.txt#L433-L575)（blob 5bfa5b7fcad59cbd295950f3f9a9942fad8c81ae），\((3,4)\) 的 full 模式保留原实际绝对标签和完整前驱。前缀 \((0,0,1,0)\)、第五掩码不含位 8、后续一个完整掩码恰为 1 的全部 10 键如下；与先前 746 个全键无交：

| 一基原行 | 固定前四掩码后的完整尾 |
| --- | --- |
| 433 | \(1,1\) |
| 452 | \(2,1\) |
| 469 | \(3,1\) |
| 473 | \(3,7,1\) |
| 502 | \(5,1\) |
| 506 | \(5,7,1\) |
| 535 | \(7,1\) |
| 537 | \(7,3,1\) |
| 556 | \(7,5,1\) |
| 575 | \(7,7,1\) |

L535 的真续接 \((0,0,1,0,7,1,2,23,31)\) 有 \(1356\) 个原词、均秩分子 \((2190,3200,4875,5460,7560,7875,8380,10560,10920)\)，五个原计数按上述顺序是 \((612,384,408,636,486)\)。固定删 \(a,y\) 的真实余词 \((3,2,5,6,7,9,8)\)，\(a\) 仅有一孔、\(y\) 恰七孔，\(h_a^{\rm cond}=8/7,\ h_y^{\rm cond}=4,\ \Pr(y\prec x)=2/7,\ \Pr(x\prec b)=1\)。这是真等号组；(32) 的 \(x\prec b\) 项不能略去。

反过来，L503 真续接 \((0,0,1,0,5,2,5,21,31)\) 有 \(1365\) 个原词、\(h_b,h_y\) 的原秩和 \(4126,5442\)，\(N(y\prec x)=528,\ N(x\prec b)=654\)。若在 (32) 直接用 \(h_b\) 替代 \(h_a\)，左边乘 \(14e(P)\) 为 \(299914\)，低于目标 \(315315\)；它只否定此无条件平移，不否定带真实额外比较的定理。两个模型均是真均秩 D9 校准，不满足全局 \(q_0\)。未声称覆盖 \(b\)-单前驱的各形态。

原律两次恢复、秩差界及完整源键均已独审。**D9 B.6 现为 756/831，纸笔 711、结构化有限 45，余 75**（9 个 \((2,2)\)、66 个 \((3,4)\)）。仅用 \(y\) 度的既有 572 条不变。未运行原核验器，不改 D9 原目录、§13.4 或其他分母。

### (32) 后置 \(b\)-单前驱的三点共同恢复：十个原键的纸笔排除

设原 \((t,m)=(3,4)\) 的前四个实际均秩标签依次为 \(a,b,x,y\)，其中 \(a,b,y\) 是极小元，\(D(x)=\{a\}\)。记第五标签为 \(w\)，并设一个第六或更晚的标签 \(u\) 满足完整等式 \(D(u)=\{b\}\)。只需 \(\nu(y)\le9,\ \nu(u)\le9\)，其中 \(\nu\) 是原偏序中的不可比点数；不限制其他点的不可比度，不调用 A.6、A.9。引理不要求 \(w\) 的指定前驱型。所有概率均取完整偏序的均匀线性扩张。下文证明
\[
 2\Pr(y\prec x)+\Pr(x\prec b)+\Pr(u\prec w)+\Pr(w\prec y)
 \ \ge\ \frac53+\frac1{1350}.
\tag{32.1}
\]
四种事件皆逆于题设的实际均秩标签顺序，所以其中一项至少 \(2251/6750>q_0=.333334\)。

**真孔及恢复权。** 删去 \(b,u,y\)，固定剩余的完整实名词 \(\rho\)。以第 \(i\) 枚外字前为第 \(i\) 孔，词尾也计一孔。设 \(J\) 为 \(u\) 的首个留存后继的孔号，\(H\) 为 \(b\) 的首个留存后继孔号与 \(J\) 的较小者，\(K\) 为 \(y\) 的首个留存后继孔号；无后继用末孔。因为 \(u\) 的唯一真前驱 \(b\) 已删，又删掉一个与 \(u\) 不可比的 \(y\)，所以 \(J\le9\)；而 \(y\) 极小，并删去两个与它不可比的点 \(b,u\)，故 \(K\le8\)。记 \(R,W\) 为 \(x,w\) 在 \(\rho\) 中的一基秩。有一个必要的真关系约束：
\[
H\le2\ \Longrightarrow\ R\ge3.
\]
事实上，若 \(R=2\)，前两字必为 \(a,x\)，它们均不等 \(b,u\)，所以 \(H\ge3\)。

在孔 \(i,j\) 恢复 \(b,u\) 的充要条件是 \(1\le i\le H,\ i\le j\le J\)；同孔必须先 \(b\) 后 \(u\)。再恢复 \(y\)。给定该孔对，按任一原底词截止 \(z\) 限制 \(y\) 的恢复数为 \(f_z(i,j)=z+[i\le z]+[j\le z]\)。特别是三点同孔时，\(y\) 在两点之前、之间、之后均计。设 \(S=HJ-\binom H2\)，各和均遍及真实孔对，
\[
 M_z=\sum f_z,\quad N=M_K,\quad B_R=\sum_{i>R} f_K,\quad U_W=\sum_{j\le W} f_K.
\]
若 \(R\ge K\)，第一项概率已是 \(1\)。其余情形四项命中数为 \((M_R,B_R,U_W,N-M_{\min(W,K)})\)。将 \(W>K\) 形式上降至 \(K\) 只会减少第三项，第四项不变，所以以下令 \(W\le K\)。每个 \(\rho\) 的整数剩余分及两条孔数恒等式为
\[
\begin{aligned}
 F&=6M_R+3B_R+3U_W-3M_W-2M_K,\\
 M_z&=Sz+\sum_{i\le\min(H,z)}(J-i+1)+\sum_{j\le\min(J,z)}\min(H,j),\\
 U_W&=(K+2)\sum_{j\le W}\min(H,j)\qquad(W\le J,K).
\end{aligned}
\tag{32.2}
\]
各前缀和除以 \(z\) 非增（把序列补零），故 \(M_z/z\) 非增。

**三个或更多早孔。** 令 \(F_2\) 为将 \(R\) 置 \(2\) 的式 (32.2)。从 \(R=z-1\) 增至 \(z\le H\) 时，\(M_R\) 增 \(S+J+1\)，\(B_R\) 至多减 \(10(J-z+1)\)。若 \(H\ge4\)，利用 \(S\ge4J-6\) 得总分不减；若 \(H=3\)，只有 \(z=3\) 可能减，最大损失 \(6\)（下界 \(48-6J\)）。超过 \(H\) 只增 \(M_R\)。

若 \(J<W\) 则 \(U_W=N=S(K+2)\)，且 \(M_2=2(S+J+1)\)、\(B_2=(S-2J+1)(K+2)\)。用 \(M_W\le N\) 得
\[
 F_2\ge12(S+J+1)+(K+2)(S-6J+3).
\]
末项系数非负则立即有正余量；否则用 \(K+2\le10,\ S\ge3J-3\) 得 \(F_2\ge18J-24\ge30\)。

现在取 \(J\ge W\)。在 \(R=2\) 逐个加入第 \(i\) 行孔（\(i\ge4\)），令 \(T=\min(J,K)\)，其精确增量为
\[
\begin{aligned}
 \Delta_i F_2={}&(12-3W-3[i\le W]+K+[i\le K])(J-i+1)\\
 &+(T-i+1)_+ +3(K+1)(W-i+1)_+.
\end{aligned}
\tag{32.3}
\]
末项的 \(K+1\) 同计了 \(+3U_W\) 与 \(-3[j\le W]\) 的成本。若 \(i\le W\)，第一括号至少 \(10-2W\)，并且 \(J-i+1\le(10-W)(W-i+1)\)。当 \(W\le5\) 无极端负项；\(W=6,7,8\) 时，每单位的最大亏额为 \(8,12,12\)，末项足付（分别至少 \(21,24,27\)）。若 \(i>W\)，第一括号至少 \(12-2W\)；只有 \(W=7,8\) 可亏，所有这些行合计分别至多 \(6,4\)。加行的亏额仅在 \(H\ge4\) 出现，与之前只有 \(H=3\) 的 \(R\) 损失不能叠加，故 \(F\ge F_2|_{H=3}-6\)。

在 \(H=3,R=2\) 的基组，
\[
 F_2=(45-3K)J-24-3T-3M_W+3(K+2)\sum_{j\le W}\min(3,j).
\]
\(W=1,2\) 分别简化为 \((33-3K)J-12+3(K-T)\ge15\)、\((21-3K)J+6+9K-3T\ge27\)。若 \(W\ge3\)，则 \(M_W=3JW+3J-6\)，关于 \(J\) 非增的式子取 \(J=9\) 作下界，得 \(300-39K-63W+9KW\)。\(W=3,4\) 取 \(K=8\) 得 \(15,24\)；其他取 \(K=W\)，得
\[
 12+3(W-6)(3W-16)\ge12\qquad(5\le W\le8,\ W\in\mathbb Z).
\]
因此这支 \(F\ge6\)。

**一或两个早孔。** 此时真关系给 \(R\ge3\)，故 \(B_R=0\)。若 \(J<W\)，第三项命中率为 \(1\)，且 \(M_R/N\ge R/K\ge3/8\)，已经富余。若 \(W\le J<3\)，则 \(K>R\ge3\)，并有 \(M_3=5S,\ N=(K+2)S,\ M_W\le(W+2)S\)，所以
\[
 \frac{2M_3+N-M_W}{N}\ge1+\frac{8-W}{K+2}\ge1.6,\qquad U_W/N\ge1/3 .
\]
若 \(J\ge3\)，在 \(H=1\) 时 \(M_3=4J+3,\ M_z\le(J+1)z+J\)；在 \(H=2\) 时 \(M_3=8J+1,\ M_z\le(2J+1)z+2J-2\)。代入 (32.2) 得两个关于 \(W\) 的仿射下界：
\[
\begin{array}{ll}
H=1:&(19-2K-3W)J+18-2K+(3K+3)W,\\
H=2:&(38-4K-6W)J+10-5K+(6K+9)W.
\end{array}
\]
在端点 \(W=1\)，分别为 \((16-2K)J+21+K\)、\((32-4K)J+19+K\)，俱正。在端点 \(W=K\)，若 \(J\) 系数非负则也直接为正，否则设 \(J=9\) 分别下界为 \(189-44K+3K^2\)、\(352-86K+6K^2\)，首项正且判别式分别为 \(-332,-1052\)。

这些有限个解析式证明每个条件组 \(F>0\)，没有新增截止组合判号表。整数 \(F\ge1\)，且 \(N\le45\cdot10=450\)，故每组的加权命中率达到 (32.1)。按真实恢复数 \(N\) 回混，不能给不同的 \(\rho\) 等权。对作者的实际均秩顺序，\((5/3+1/1350)/5=2251/6750\)，严格排除 \(q\le q_0\)。

**严格可实现性的校准。** 下列均为完整严格前驱掩码、实际均秩顺序；它们是条件组诊断，不是 \(q_0\) 假想反例。取
\[
 (0,0,1,0,7,2,7,7,7,23,31).
\]
此 D9 模型有 \(46350\) 原词，四项命中数 \((16320,13440,16866,17010)\)。删掉标签 \(2,4,6\) 并固定其余实名原编号递增，得到 \((H,J,K,R,W)=(3,9,8,2,3)\)，\(N=237\)、四项 \((68,69,60,135)\)、\(F=15\)。若错将 \(H\) 放宽为 \(2\)，相同其他参数的虚构组会给 \(N=168\)、四项 \((54,0,50,95)\)，使不等式失败；但该组违反真实 \(R=2\) 所强制的 \(H\ge3\)。再将真模型换成
\[
 (0,0,1,0,7,2,7,7,7,23,23,31).
\]
此模型最大不可比度十。相同固定法给 \((3,10,9,2,3)\)、\(N=294\)、四项 \((76,87,66,180)\)、\(F=-15\)。其全体原词为 \(287280\)，四项 \((95760,84672,87696,120960)\)，总 \(F=18144>0\)。故只否定把本证明逐条件组原样推广到 D10，未否定全律不等式。

**来源及净覆盖。** [原 \((t,m)=(3,4)\) 为 full 的固定入口](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/scope.py#L13-L38) 与[固定原行](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/certs.jsonl.txt#L433-L605) 已独立复核。以下恰为先前 756 键之外、含第六或更晚显示标签的完整掩码 \(2\) 的十个原键（均以 \((0,0,1,0)\) 起头）：

| 原行 | 第五枚起的完整掩码 |
| ---: | :--- |
| 434 | \(1,2\) |
| 453 | \(2,2\) |
| 470 | \(3,2\) |
| 474 | \(3,7,2\) |
| 503 | \(5,2\) |
| 507 | \(5,7,2\) |
| 536 | \(7,2\) |
| 538 | \(7,3,2\) |
| 557 | \(7,5,2\) |
| 576 | \(7,7,2\) |

真孔恢复、两处修正过的下界及完整来源都已独审。**D9 B.6 累计 766/831，纸笔 721、结构化有限 45，余 65**（9 个 \((2,2)\)、56 个 \((3,4)\)）。此前只限制 \(\nu(y)\) 的 572 条不变。此为原 B.6.5 的 D9 适用域，非 D9 原目录或 §13.4 的计数；未运行作者旧核验器。

### (33) 后置共同双前驱 \(\{a,b\}\)：十五键的结构化有限替代

以前四枚实际原均秩标签 \(a,b,x,y\)（\(a,b,y\) 极小，\(D(x)=\{a\}\)）为头，记 \(w\) 为第五标签。令 \(u\) 为第六或第七标签，完整 \(D(u)=\{a,b\}\)；\(D(w)\) 的完整掩码属于 \(1,2,3,5,7\)。保持作者 D9、原均秩和逆向上限 \(q_0=.333334\) 的真实前提。以下按完整原扩张计数。证明依赖两个新的小整数核，并非全纸笔。

**外部预算。** 记 \(e\) 为每条原词中早于 \(u\) 的六点 \(\{a,b,x,y,w,u\}\) 之外的标签数。若 \(u\) 为第七，固定 \(v\) 为实际第六标签；若 \(u\) 为第六，任选一枚与其不可比的外点作 \(v\)，没有则空标记。设空标记的指标为零。D9 中 \(u\) 已与 \(x,y,w\) 真不可比，故至多六枚外部不可比；有标记时，扣除此一枚后，至多五个实际可早于 \(u\) 的外标签均晚于 \(u\) 编号。空标记时 \(e=0\)。\(v\) 始终晚于 \(w\) 编号。因此在所有原逆向概率最多 \(q\) 的假设下，
\[
 B=2e-2[v\prec u]+[v\prec w]\ \ge2(e-1)_+,\qquad \mathbf E B\le11q.
\]
本文的逐词分为
\[
 Q=40[y\prec x]+14[x\prec b]+20[u\prec w]+26[w\prec y]+B-37.
\tag{33.1}
\]
下面证明 \(\mathbf E Q\ge1/2160\)；与 \(\mathbf E Q\le111q-37\) 合并，得到 \(q\ge79921/239760>.333334\)。

**共同孔。** 删 \(u,y\)，固定剩余的完整原序。\(R,W\) 为 \(x,w\) 的实际一基秩，\(L\) 为 \(a,b\) 最后到齐的秩，\(J\) 为 \(u\) 允许的最大在前实名数，\(K\) 为 \(y\) 的首个留存真后继的位置（无后继用末孔）。删 \(y\) 吃掉 \(u\) 的一个不可比名额，故 \(L\le J\le10\)；删 \(u\) 吃掉 \(y\) 的一个不可比名额，故 \(K\le9\)。在恰有 \(i\) 个剩余实名在前的孔恢复 \(u\)，\(L\le i\le J\)。再还原 \(y\)，各量为
\[
 N_i=K+[i<K],\quad P_i=\min(N_i,R+[i<R]),\quad
 S_i=(N_i-W-[i<W])_+,\quad e_i=i-2-[R\le i]-[W\le i].
\tag{33.2}
\]
\(N_i\) 为总恢复数，\(P_i,S_i\) 为 \(y\prec x,w\prec y\) 命中数。由 \(a<x\)，\(x\prec b\) 当且仅当 \(R<L\)；\(u\prec w\) 当且仅当 \(i<W\)。于是实际组分可下界为以下逐孔整数的和：
\[
 f_i=40P_i+26S_i+N_i\bigl(20[i<W]+14[R<L]+2(e_i-1)_+-37\bigr).
\tag{33.3}
\]
甲组改用 \(B\) 的真实值，不用这笔保守预算。

**真实分组与乙组前缀。** 甲组选删后首三点恰为 \(a,b,x\) 的三种原序；乙组选删后首两点恰为 \(a,x\) 且 \(w\prec b\)；其余为丙组。乙组再固定删 \(w,u,y\) 后的整条实名骨架及 \(i\)。\(w\prec b\) 强制 \(w\) 不等待 \(b\)，因而只等待 \(a\)，或等待 \(a,x\)。首两枚固定为 \(a,x\) 时，\(w\) 的合法回插秩恰是连续前缀 \(W=3,\ldots,m\)，\(m\le L-1\)；右端由它的实际后继及 \(b\) 截止。所有 \(u\) 的后继均等待 \(b\)，且 \(w\) 不可能是 \(u\) 的真后继，所以在此前缀中 \(L,J\) 恒定，确可固定同一 \(i\)。\(R=2\) 时前两实名均不等 \(y\)，故 \(K\ge3\)。\(w\) 与 \(y\) 不可比，推迟 \(w\) 时 \(K\)（从而 \(N_W=N_i\)）非增。式 (33.3) 约为
\[
 80+26(N_W-W)_++\bigl(2(i-5)_+-23\bigr)N_W.
\tag{33.4}
\]
作为 \(N_W\) 的函数，它在 \(N_W=W\) 左边递减、右边递增。取最后一个满足 \(N_W\ge W\) 的**回插秩 \(W\)** 为共同 \(N\)，不是取该位置的 \(N_W\)；若没有则取 \(3\)。之前各 \(N_W\) 下移至 \(N\)、之后上移至 \(N\)，每项都不增。固定 \(N\) 后被加项随 \(W\) 非增，故对 \(m\) 的前缀和只需检验端点 \(m=3\) 与放宽的 \(m=i-1\)。代入折线 (33.4)，在 \(1\le N\le10\) 取端点或整数断点即可；对 \(i=4,5,6,7,8,9,10\)，两前缀的共同最小值依次为 \(11,2,3,18,29,35,41\)。这里一次合计固定 \(i\)，至多 \(7\cdot10=70\) 份恢复。

**丙组的解析缩减。** 若 \(K\le R\)，则 \(y\prec x\) 恒真，\(Q\ge3\)。设 \(R<K\le9\)，且 \(K\ne W\)，因为 \(w\) 不等 \(y\)。丙组 \(R=2\) 时必 \(L\ge4\) 且 \(W>L\)；\(R=3,L<R\) 已在甲组，故另两种为 \(R\ge3,L>R\) 或 \(R\ge4,L<R\)。

在 \(R\ge3,L>R\) 时，若 \(i<W\)，同有 \(x\prec b,u\prec w\) 且 \(P_i/N_i\ge3/10\)，严格富余。若 \(i\ge W\)，令 \(d=(i-5)_+\)，用 \(120+(2d-23)N_i+26(N_i-W)_+\) 下界。按 \(W>K\)、\(W<K,i=W\)、\(W<K,i>W\) 分别继续下界为
\[
 120+(2(W-5)_+-23)(W-1),\quad
 172+(2(W-5)_+-23)(W+2),\quad
 146+(2(W-4)_+-23)(W+1).
\]
三式非负：折点以前各自显然，折点以后分别为 \((W-9)(2W-17)\)、\(2W^2-29W+106\)、\(2W^2-29W+115\)；首式在整数 \(W\) 非负，后二式严格正。可能的零分只在 \(W=i=9\)，因 \(L\ne W\) 尚有较早的严格正孔。

现取 \(R=2,L\ge4,W>L\)，或 \(R\ge4,L<R\)。前者所有 \(i<W\) 逐孔严格正，只需从 \(L'=W-1\) 开始支付。后者所有 \(i<R\) 逐孔严格正：此时 \(P_i=R+1\)，若 \(i<W\) 用 \(40(R+1)-17N_i>0\)；若 \(i\ge W\)，则 \(W\le R-1\) 且可用 \(40(R+1)-26W-11N_i>0\)。只保留自 \(L'=R-1-[W=R-1]\) 起的孔（若 \(L>L'\)，则此处 \(W=R-1=L\) 会是同一实名 \(w\) 与 \(a\) 或 \(b\) 占同一位置，故不可能）。若 \(J<L'\)，原组全严格正；若 \(L'\le J<W\)，前者仍逐孔严格正，后者对 \(i\ge R\) 用 \(40R-(17-2(i-4)_+)N_i\)，只可能 \(R=i=4\) 亏至 \(-10\)，但此时 \(W>4\)、\(L'=3\) 的领先项至少 \(30\)。因此只保留 \(J\ge\max(L',W)\) 的第一承重核：
\[
 \Phi=\sum_{i=L'}^J f_i .
\]

| \(R\) | \(W\) 关系 | \((W,K)\) 数 | 所有许可 \(J\) 的最低分 |
| ---: | :--- | ---: | ---: |
| 2 | \(W>L'\) | 37 | 20 |
| 4 | \(W<R\) | 10 | 34 |
| 4 | \(W>R\) | 25 | 3 |
| 5 | \(W<R\) | 12 | 52 |
| 5 | \(W>R\) | 16 | 218 |
| 6 | \(W<R\) | 12 | 86 |
| 6 | \(W>R\) | 9 | 333 |
| 7 | \(W<R\) | 10 | 120 |
| 7 | \(W>R\) | 4 | 454 |
| 8 | \(W<R\) | 6 | 154 |
| 8 | \(W>R\) | 1 | 834 |

~~~text
for R in {2,4,5,6,7,8}, W in 2..10, K in R+1..9:
    skip if W==R or W==K or (R==2 and W<5)
    L = W-1 if R==2 else R-1-[W==R-1]
    s = 0
    for i in L..10:
        s += f_i computed by (33.2)-(33.3)
        if i>=max(L,W): record s     # J=i
~~~

这 142 个 \((R,W,K)\) 查前缀即可；最紧状态 \((R,L',W,K,J)=(4,3,7,8,10)\) 余 \(3\)。丙组在原骨架上每组至多 \(9\cdot10=90\) 词。

**甲组三条原序与第二承重核。** 固定六点之外的原实名词。设 \(Y,Z,U\) 分别是真 \(y,w,u\) 的外词最后合法孔号，以词首空孔为 \(0\)。三枚的完整前驱均在六点内，真截止由首个外后继给出（无后继取末孔）。已有的六点内不可比预算分别给 \(0\le Y\le4,\ 0\le Z\le7,\ 0\le U\le6\)。若 \(w\) 前有 \(t=0,\ldots,Z\) 枚外点，则甲组三种早序按 \((R,L,\text{重数})=(2,3,1),(3,2,2)\) 捆在同一外词。它们都是确切的 \(a<x\) 线性扩张，且到 \(w\) 或 \(u\) 需放行时已满足所需前驱。由真实槽位
\[
 W=4+t,\qquad K=4+Y+[t\le Y],\qquad J=3+U+[t\le U].
\tag{33.5}
\]
若外标记 \(v\) 是外词第 \(h\) 枚，则恢复 \(u\) 后的真 \(B=2e_i-2[h\le e_i]+[h\le t]\)。只需 \(1\le h\le6\)，更晚者不影响减项且末项可舍；连同空标记，将这档写成 \(h=0\)，两个指标取零。对每一真实组用以下第二核（先算 \(t\) 的前缀，然后 \(Z=t\) 取末值；式 (33.3) 中只换预算项）：

~~~text
for Y in 0..4, U in 0..6, h in 0..6:
    s = 0
    for t in 0..7:
        compute W,K,J by (33.5)
        for (R,L,m) in {(2,3,1),(3,2,2)}:
            for i in L..J:
                compute N_i,P_i,S_i,e_i by (33.2)
                B = 2e_i - 2[h>0 and h<=e_i] + [h>0 and h<=t]
                s += m*(40P_i+26S_i+N_i*(20[i<W]+14[R<L]+B-37))
        record s     # Z=t
~~~

固定 \(Y,U\) 后对 \(Z,h\) 取最小值如下；第二核共 **1960** 个参数记录。
\[
\begin{array}{c|rrrrrrr}
Y\backslash U&0&1&2&3&4&5&6\\\hline
0&238&151&94&67&70&103&166\\
1&278&153&83&49&50&48&118\\
2&318&174&78&37&38&53&108\\
3&358&195&86&31&31&79&175\\
4&398&216&94&32&30&83&190
\end{array}
\]
最紧 \((Y,Z,U,h)=(4,0,4,1)\) 有 \(200\) 份恢复、余 \(30\)；甲组至多 \(3\cdot8\cdot9\cdot10=2160\) 词。甲乙丙均正整数，且不重复使用任何原词。按真实原词数回混，得到 (33.1) 的所需余量。两个小核都承重；35 个最小值只是第二核的摘要，不是 35 条独立原义务。

**真旧失败和新修复。** L577 的真实 D9 续接完整掩码
\[
 (0,0,1,0,7,7,3,7,7,7,63,63)
\]
有 \(184128\) 条原扩张；均秩分子向量为 \((277368,403704,571200,883680,1200864,1200864,1434384,1514016,1514016,1514016,1923936,1923936)\)，原实名秩序非降（有并列，仅为真校准）。四项 \((y\prec x,x\prec b,u\prec w,w\prec y)\) 命中 \((60480,56448,69216,58464)\)，故 §32 旧四项分在完整原律是 \(-5376\)，不只是某个局部分组负。真实 \(u=7,v=6\)，扣 \(v\) 后五枚外点在 \(u\) 前的命中和为 \(344736\)，另 \(N(v\prec w)=92064\)。新分为 \(40(60480)+14(56448)+20(69216)+26(58464)+2(344736)+92064-37(184128)=82656\)。没有声称此校准满足反例的 \(q_0\) 假设。

**固定来源与差集。** [作者固定 scope.py](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/scope.py#L13-L38) 给 \((3,4)\) 的 full 入口，按真实连续原均秩标号读取完整严格前驱；[原行 433–605](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/certs.jsonl.txt#L433-L605) 来自固定原文件 blob 5bfa5b7fcad59cbd295950f3f9a9942fad8c81ae。第六或第七显示掩码恰为 \(3\) 的原行有 \(27\)（各自第五掩码均在目标五型中）。先减已有第 5–7 枚真等 \(y\) 的十行 L542–547,549,552,553,555，才剩 17；再减 §31 L537 与 §32 L538，净得以下 15 个完整互异的 \((t,m,D)\) 原键。首四掩码均为 \(0,0,1,0\)：

| 原行 | 第五枚起的完整掩码 | 固定 \(u\) |
| ---: | :--- | ---: |
| 435 | \(1,3\) | 6 |
| 454 | \(2,3\) | 6 |
| 471 | \(3,3\) | 6 |
| 475 | \(3,7,3\) | 7 |
| 504 | \(5,3\) | 6 |
| 508 | \(5,7,3\) | 7 |
| 539 | \(7,3,3\) | 6 |
| 540 | \(7,3,5\) | 6 |
| 541 | \(7,3,7\) | 6 |
| 548 | \(7,3,23\) | 6 |
| 550 | \(7,3,35\) | 6 |
| 551 | \(7,3,39\) | 6 |
| 554 | \(7,3,55\) | 6 |
| 558 | \(7,5,3\) | 7 |
| 577 | \(7,7,3\) | 7 |

L539 两枚均符合，全文固定第六，不逐分组选标签。来源差集、真实恢复界及两核已分开复核。**D9 B.6 累计 781/831＝721 纸笔＋60 结构化有限，余 50（9 个 \((2,2)\)＋41 个 \((3,4)\)）**。先前只限制 \(\nu(y)\) 的 572 条不变；无 D9 原目录或 §13.4 增量，未运行作者原核验器。

### (34) 链前驱 \(\{a,x\}\) 的十三键：真实双回插和两个有限核

设恰有三个实际极小元 \(a,b,y\)，原均秩连续标签的前四枚为 \(a,b,x,y\)、完整掩码 \((0,0,1,0)\)，第五枚 \(w\) 的完整掩码为 \(1,2,3,5,7\) 之一。选第六或第七标签 \(u\) 满足完整 \(D(u)=\{a,x\}\)。若 \(u\) 是第七枚，固定**真正第六枚** \(v\)，要求其完整 \(D(v)=\{a,b,x\}\)。保持原 D9、完整真关系、原均秩和原均匀扩张律。结论排除作者阈值 \(q_0=.333334\) 的这十三个完整原键；以下两类整数核均承重。

**原评分和预算。** 记 \(p,r,c,s\) 分别是 \([y\prec x],[x\prec b],[u\prec w],[w\prec y]\)，\(e\) 是在 \(u\) 前出现的六点 \(a,b,x,y,w,u\) 之外真标签数。令
\[
\begin{aligned}
 Q_6&=3(40p+14r+20c+26s+2e)-112,\\
 Q_7&=3(40p+14r+16c+26s+2(e-[v\prec u])+3[v\prec w]+2[u\prec v])-111 .
\end{aligned}
\tag{34.1}
\]
\(u\) 在核心内漏 \(b,y,w\)，故至多六枚外部真不可比点；在 \(u=6\) 分支它们都晚于 \(u\) 原编号，在 \(u=7\) 则扣掉实际第六标记 \(v\)，最多余五枚。因此若所有原逆向比较概率至多 \(q\)，有 \(\mathbf E e\le6q\)（第六入口）、\(\mathbf E(e-[v\prec u])\le5q\)（第七），故 \(\mathbf E Q_6\le112(3q-1),\ \mathbf E Q_7\le111(3q-1)\)。

**真实双插。** 删 \(u,y\)，固定其余全部实名序。\(R,B,W,T\) 是 \(x,b,w,v\) 的实际一基秩（第六入口忽略 \(T\)）；\(J\le10\) 是 \(u\) 最大前置实名数，\(K\le9\) 是 \(y\) 的首个留存后继秩，无后继用末孔。因 \(a<x<u\)，真孔恰为 \(R\le i\le J\)，\(i\) 表示 \(u\) 前的留存实名数。然后插回 \(y\)，原计数是
\[
 N_i=K+[i<K],\quad P_i=\min(N_i,R),\quad
 S_i=(N_i-W-[i<W])_+,\quad e_i=i-2-[B\le i]-[W\le i].
\tag{34.2}
\]
特别是 \(e_i\) 只扣已经出现的 \(b\)。设
\[
 C_6=20[i<W]+2e_i,\qquad
 C_7=16[i<W]+3[T<W]+2[i<T]+2e_i-2[T\le i].
\]
该固定骨架原分为
\[
 F_j(R,B,W,K,J,T)=
 \sum_{i=R}^J\bigl(120P_i+78S_i+N_i(42[R<B]+3C_j-D_j)\bigr),
 \qquad (D_6,D_7)=(112,111).
\tag{34.3}
\]
同孔按实际顺序一次一词。若 \(K\le R\)，则 \(y\prec x\) 必真，逐词已正；以下分流取 \(R<K\)，且 \(K\ne W\)，因为 \(w\) 不等待 \(y\)。

**逐骨架部分。** 定 \(d_i=(i-3-[i\ge W])_+\le e_i\)，两种入口统一下界为
\[
 G_i=120R+78S_i+N_i\bigl(42[R<B]+54[i<W]+6(d_i-1)_+-111-[d_i=0,\ i\ge W]\bigr).
\tag{34.4}
\]
其理由是 \(i<W\) 时 \(u\prec v\) 或 \(v\prec w\) 至少一项成立，故第七入口至少保留 \(16+2\) 的提前奖励；预算项至少 \(2(d_i-1)_+\)。第六入口有额外的 \(20\) 而不是 \(18\)，且在 \(i\ge W,d_i>0\) 时其 \(2e_i\) 已足以付两入口常数的差 \(1\)。

- \(R<B,\ R\ge4\)：\(i<W\) 直接正。若 \(i\ge W\)，(34.4) 对 \(N_i\) 在折点 \(W\) 取下界（左右斜率异号），\(i\le4\) 最多扣 \(70W\le280\)，\(i\ge5\) 最多扣 \((99-6i)i\le408\)，而 \(120R\ge480\)。\(R=2,3\) 时 \(W<R\) 的仅 \(R=3,W=2\)，(34.4) 直接正。
- \(B<R,\ R\ge5,\ W<R\)：\(e_i=i-4\)，两入口可共同取斜率系数 \(6i-141\)。加上 \(78(N_i-W)_+\) 后关于 \(N_i\) 非增，在 \(N_i=10\) 下界为 \(120R-78W+60i-630\)，除 \(R=5,W=4,i=5\) 外正。临界孔要保留真实 \(e_5=1\)；第六入口至少 \(8\)，第七入口因 \(T>R\) 给 \(i<T\)，\(C_7=4\)，至少 \(78\)。不能在此先把真实标记任意移到 \(x\) 之前。
- \(B<R,\ R\ge7,\ W>R\)：\(i<W\) 直接正；\(i\ge W\) 由同一 \(N_i=10\) 下界得 \(120R-630-18W\ge30\)。对于 \(R=2,3,5,6,\ W>R\)，若 \(J<W\)，所有孔已经由 \(i<W\) 判正。

余下的一项逐骨架核只取 \(R=2,3\) 的 \(R<B\) 和 \(R=5,6\) 的 \(B<R\)。对 \(W>R,\ R<K\le9,\ K\ne W,\ W\le J\le10\) 作以下共用前缀和；表格是 \((R,W)\) 的最小值摘要，而非只有 24 个被验参数。
~~~text
for R in {2,3,5,6}, W in R+1..10, K in R+1..9:
    skip if K==W
    Gsum = 0
    for i in R..10:
        Gsum += G_i from (34.4), with [R<B]=[R<=3]
        if i>=W: record Gsum for J=i
~~~

| \(R\backslash W\) | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 实际核参数数 |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 2 | 289 | 405 | 462 | 510 | 606 | 780 | 1074 | 1494 | 217 |
| 3 | — | 444 | 669 | 900 | 1167 | 1488 | 1881 | 2364 | 141 |
| 5 | — | — | — | 90 | 273 | 354 | 777 | 948 | 46 |
| 6 | — | — | — | — | 378 | 702 | 1164 | 1458 | 21 |

第一核合计 **425 个 \((R,W,K,J)\)**，最紧 \((5,6,9,8)\) 余 \(90\)。逐骨架组均至多 \(90\) 词。

**共同释放部分。** 仍有 \(B<R,\ R=3,4\) 需要同一外词求和。固定六点以外完整外词，\(Y,Z,U\) 是 \(y,w,u\) 的真实外词末孔编号（初孔为 \(0\)）；由六点内的不可比预算，\(0\le Y\le4,\ 0\le Z\le7,\ 0\le U\le6\)。第七入口的标记 \(v\) 在外词的位置为 \(h\)。由于 \(D(v)=\{a,b,x\}\) 全在已删核心，而 \(v\parallel y,w,u\)，其前的外词标签都与它真不可比：没有外部前驱，真后继又不能提前。因此外词中至多六枚在 \(v\) 前，\(1\le h\le7\)。它也不能是 \(y,w,u\) 的真后继，所以 \(h\notin\{Y+1,Z+1,U+1\}\)。第六入口以 \(h=0\) 标记。高度 \(h\ge8\) 的可选松弛不计承重。

固定这一外词，分列互斥的三批：

1. 首三实名正好是 \(a,x,b\)、\(a,b,x\) 或 \(b,a,x\)。三种均真实可行。\(w\) 前有 \(t\) 位外字，则
\[
 W=4+t,\quad K=4+Y+[t\le Y],\quad J=3+U+[t\le U],\quad T=3+h+[t<h].
\tag{34.5}
\]
从 \(0\le t\le Z\) 求 \(A=\sum_t(F(2,3,W,K,J,T)+2F(3,2,W,K,J,T))\)。对于 \(b,a,x\) 与 \(a,b,x\)，在所有 \(i\ge3\) 中 \(b\) 都已出，故统一记 \(B=2\)。第一个骨架可以在 \(b\) 前插回 \(u\)，(34.3) 保留其真数。遇到此前已知正性的同词骨架，仍只在本组合一次。
2. \(R=4\) 且 \(w\) 已在 \(x\) 前。由于 \(D(w)\) 非空，\(W=2\) 时只能从 \(a,b\) 中等一枚才有机会，给定真前驱型至多一序；\(W=3\) 时先放 \(a,b\)，至多两序。若真前驱含 \(x\)，这些提前序不合法，不强添。置 \(E_j=F(4,3,j,5+Y,4+U,4+h)\)（\(j=2,3\)）；两种位置中 \(B\) 都小于 \(R\) 且在每一真回插前已出，使用 \(B=3\) 不改计数。合计至少 \(2\min(0,E_3)+\min(0,E_2)\)。
3. 若 \(R=4,W>4,B<R\)，首三实名为 \(a,b\) 和首枚真实外字，继以 \(x\)。当 \(Y=0\)，真早 \(y\prec x\) 使这批可各自判正；当 \(U=0\) 或 \(h=1\)，首外字尚不能释放，整批不存在。余下情形 \(Y,U\ge1,\ h\ne1\)。首外字不等待还未出现的 \(x,w,u\)，不等 \(y\)，且不是第四个极小点，所以必须等待 \(a,b\) 中至少一枚（只可能等待这两者之一或二者），真首三序至多三种。这些顺序的其余真截止相同。用 (34.5) 置 \(L=\sum_{1\le t\le Z}F(4,2,W,K,J,T)\)；在上述可用分支外以 \(L=0\)。真实负部至多三份 \(L\) 的负部。

故第二核对共同组只需判
\[
 A+2\min(0,E_3)+\min(0,E_2)+3\min(0,L)>0.
\]
下面的循环复现其全部承重位置；\(F\) 根据 \(h=0\) 或 \(h>0\) 使用相应 (34.3)，而不是用同一标记假装两个入口共有放行。
~~~text
for Y in 0..4, Z in 0..7, U in 0..6, h in 0..7:
    skip if h>0 and h in {Y+1,Z+1,U+1}
    A=L=0
    for t in 0..Z:
        W,K,J,T = (34.5)
        A += F(2,3,W,K,J,T)+2*F(3,2,W,K,J,T)
        if t>0 and Y>0 and U>0 and h!=1:
            L += F(4,2,W,K,J,T)
    E3=F(4,3,3,5+Y,4+U,4+h)
    E2=F(4,3,2,5+Y,4+U,4+h)
    record A+2*min(0,E3)+min(0,E2)+3*min(0,L)
~~~
第六入口 **280** 个参数的最小分 \(128\)，在 \((4,0,2,0)\)；第七入口 **1260** 个的最小分 \(54\)，在 \((1,1,4,1)\)。合计真实原词至多 \(3\cdot8\cdot9\cdot10+3\cdot7\cdot10+3\cdot7\cdot7\cdot10=3840\)。以上各组都有正整数分，按原恢复数回混得 \(\mathbf E Q_j\ge1/3840\)，而 \(112(3q_0-1)=.000224<1/3840\)；(34.1) 因此排除原门槛。两类核与真实边界已独立复算。

**实际负组、新旧全律及越界对照。** L476 真续接 \((0,0,1,0,3,7,5,7,23,47,103)\) 有 \(16338\) 词，D9 且原均秩严格递增。固定真实外词 \((9,6,8,11,10)\) 后有 \(240\) 词，六点外截止为 \((0,0,0,4,0,3)\)，真标记 \(h=2\)。用 §33 未乘三的旧分，同一外词为 \(-32\)，全律却为 \(26346\)。用本节第七评分（除以三），外词和全律分别为 \(88,28416\)。按 \(p,r,c,s,[v\prec w],[u\prec v],e-[v\prec u]\)，外词命中和为 \((74,60,40,148,0,140,200)\)，全律为 \((5640,5268,6930,6268,7404,7491,11264)\)。该真外词在核中 \(Y,Z,U,h=(4,0,3,2)\)，有 \((A,E_3,E_2,L)=(216,24,336,0)\)，而真实只允许两枚 \(W=3\) 的早 \(w\) 序，不允许 \(W=2\)，故精确给 \(264=3\cdot88\)。

另一个真实模型 \((0,0,1,0,7,7,7,7,7,63,63,63,63)\) 是 L579 续接，\(528768\) 词，仍 D9，但 \(D(u)=\{a,b,x\}\)。第七入口扣掉实际 \(v\) 后的晚点预算可达六枚，(34.1) 的中心常数相应改为 \(113\)。上述七项命中和现在是 \((193536,176256,124416,155520,264384,124416,1228608)\)，新评分完整全律为 \(-523584\)。这只否定当前评分直接迁移至三前驱，未否定原命题或证明该完整模型达到全局 \(q_0\)。

**完整键与排重。** 固定作者 [scope.py 的 full 入口](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/scope.py#L13-L38) 与[原行 L433–605](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/certs.jsonl.txt#L433-L605)：原证书 blob `5bfa5b7fcad59cbd295950f3f9a9942fad8c81ae`。第六或第七完整掩码 \(5\) 共 \(27\) 原键，第五掩码均在五个目标值中。剔除旧 97 中显示真等 \(y\) 的十条 L561–566,568,571,572,574 得 \(17\)，再剔除 §31 L556、§32 L557、§33 L540,558，净下列 \(13\) 个 \((3,4,D)\) 完整原键。首四掩码均 \((0,0,1,0)\)。

| 原行 | 第五枚起的完整掩码 | 固定 \(u\) |
| ---: | :--- | ---: |
| 436 | \(1,5\) | 6 |
| 455 | \(2,5\) | 6 |
| 472 | \(3,5\) | 6 |
| 476 | \(3,7,5\) | 7 |
| 505 | \(5,5\) | 6 |
| 509 | \(5,7,5\) | 7 |
| 559 | \(7,5,5\) | 6 |
| 560 | \(7,5,7\) | 6 |
| 567 | \(7,5,23\) | 6 |
| 569 | \(7,5,37\) | 6 |
| 570 | \(7,5,39\) | 6 |
| 573 | \(7,5,55\) | 6 |
| 578 | \(7,7,5\) | 7 |

三条 \(u=7\) 的真实 \(v\) 均是完整掩码 \(7\)；L559 固定第六枚，只计一个原键。**D9 B.6 合计 794/831＝721 纸笔＋73 结构化有限，余 37（9 个 \((2,2)\)＋28 个 \((3,4)\)）**。此前仅限制 \(\nu(y)\) 的 572 条不变。本节未增加 D9 原目录或 §13.4 的计数，未运行作者旧核验器。

### (35) 第六标签等三前驱：七点十四键的四点联合回插

保持作者 D9、实际均秩次序与逆向上限 \(q_0=.333334\)。真实连续标签 \((a,b,x,y,w,v,u)=(1,\ldots,7)\) 的完整严格前驱掩码为 \((0,0,1,0,W,7,D)\)，\(W\in\{3,5,7\}\)，\(D\in\{7,19,21,23,39,55\}\) 并满足真实闭包。真正始终等 \(a,b,x\) 的是第六标签 \(v\)；\(D=19\) 的 \(u\) 不等 \(x\)，\(D=21\) 的 \(u\) 不等 \(b\)。故不能截去 \(u\) 的提前恢复。置 \(e=[w<_P u]\)、\(g=[v<_P u]\)（完整掩码位 16、32），都不是扩张指标。此证明有结构化有限核。

**原逆向预算。** \(\mathcal I=\{z\notin\{a,b,x,y,w,v,u\}:z\parallel y\}\) 中至多三枚，因为 \(y\) 已与六枚在列点不可比。记 \(Z=\#\{z\in\mathcal I:z\prec u\}\)。每个这样的 \(z\) 都晚于 \(u\) 的实际原编号；若各原逆向概率最多 \(q\)，则 \(\mathbf E Z\le3q\)。逐词价与其系数总额为
\[
 s=24[y\prec x]+6[x\prec b]+10[w\prec y]+7[v\prec w]+4[u\prec v]+\tfrac23 Z,
 \qquad A=49+4(1-g).
\tag{35.1}
\]
\(g=1\) 时 \(u\prec v\) 无命中。其它指定方向均是固定原逆向，故无平衡反例给 \(\mathbf E s\le Aq_0\)。将证明原律 \(\mathbf E s>.334A\)；两类目标线 \(49\cdot.334=16.366,\ 53\cdot.334=17.702\)。

**四点真孔。** 删 \(y,w,v,u\)，固定剩余完整词 \(\rho\)。\(X\) 为 \(x\) 的一基秩，\(T\) 为 \(a,b,x\) 的最晚秩，故 \(X\ge2\)、\(T\ge3\)、\([x\prec b]=[X<T]\)。设 \(K\) 是留存实名中首个真 \(y\) 后继的秩（无后继用虚末孔）。\(K\le7\)，因为删去三枚 \(y\) 的不可比点后，其余至多六枚留存点在首个真后继前；\(K\ne X,T\)，因 \(a,b,x\) 均与 \(y\) 真不可比，虚末也不会取这些实际秩。先在 \(i,j,l\) 个 \(\rho\) 实名之后分别恢复 \(w,v,u\)，同孔保留全部合法实名序；再恢复 \(y\)。必有 \(j\ge T\)，但 \(l\) 的真放行须按完整 \(D\)。记 \(r_w\) 为三点相对次序中 \(w\) 的零基位置。真计数是
\[
\begin{gathered}
 B=K+[i<K]+[j<K]+[l<K]\le10,\\
 H_{yx}=\min(X,K)+[i<\min(X,K)]+[l<\min(X,K)],\qquad
 H_{wy}=(B-1-i-r_w)_+ .
\end{gathered}
\tag{35.2}
\]
这里 \(H\) 是 \(B\) 条真实 \(y\) 恢复中相应事件的命中数。第一个等式的 \(j\) 在 \(H_{yx}\) 中不出现，正由 \(j\ge T\ge X\) 保证。还有 \(Z\ge(\min(l,K-1)-3)_+\)：扣掉在列的 \(a,b,x\)，剩余早于 \(u\) 又早于首 \(y\) 后继的是真外部不可比点。若 \(K<T,\ l\ge T\)，则前 \(K-1\) 位至多含 \(a,b,x\) 中两枚，所以 \(Z\ge K-3\) 且 \(K\le6\)。

**提前三点的真实补偿。**

- 若 \(K\le X\)，\(y\prec x\) 恒成立。剩余 \(K\le3\) 时只可能 \(X=2,K=3\) 且 \(x\prec b\)。若 \(B=3\) 前两项已有 \(22\)；若 \(B=4,5\)，必 \(i=2\)，且 \(w\) 是三枚中首个（\(l=2\) 时必真等 \(w\)），所以 \(H_{wy}=B-3\)，给 \(6+(48+10(B-3))/B\ge19.6\)。
- 若 \(i<T,\ X=T,\ K<T\)，已由 \(y\prec x\) 恒真支付。若 \(K>T\)，早 \(w\) 只能是 \(W=3\)，有 \(24H_{yx}+10H_{wy}\ge 10B+14T+24\)：\(i<T\) 提供一个 \(y\prec x\) 真孔；即使 \(u\) 跑到 \(w\) 前使 \(r_w=1\)，必 \(l<T\) 又补一真孔。\(T\ge4\) 给至少 \(18\)。\(T=3\) 有 \(i=2\) 和 \(10+66/B\)；只有 \(g=0,K\ge6,l\ge3\) 且 \(v\) 在 \(u\) 前可能欠款。\(l\ge5\) 时 \(Z\ge2\) 足付；\(l=3,4\) 时，**固定同一 \(j\)**，各至多一份 \(v\prec u\) 的坏三点恢复，欠款总量不超过 \(10(1.102+.436)\)。如有该坏词，把 \(u\) 放在真第 3 孔并在 \(v\) 前（\(w\) 已在前，\(g=0\)）；这一个好恢复至少有八个 \(y\) 孔，余量至少 \(8(20.6-17.702)\)，严格偿付，不重复使用另一 \(j\) 的词。若 \(l<3\) 则 \(u\prec v\) 直接付足。
- 若 \(i<T,\ X<T\)，早 \(w\) 只能 \(W=5\)，真 \(w\) 孔从 \(X\) 起。若 \(l<T\)，只能 \(D=21\)，正是 \(w\prec u\prec v\)。若 \(K>T\)，两项 \(x\prec b,u\prec v\) 加早 \(w\) 奖给 \(20+(48-10T)/B>17.702\)；若 \(K<T\)，按 \(i,l\) 都小于 \(K\)、仅 \(i<K\)、都不小于 \(K\) 给下界 \(10+(48+20)/8,\ 10+(48+10)/7,\ 10+48/6\)，均足。
- 仍是 \(i<T,\ X<T\)，若 \(l\ge T,\ K>T\)，固定 \(j,l\) 及二者同孔的顺序。\(i\) 遍及 \(X,\ldots,T-1\) 的一个真实连续前缀，\(B\) 不变，\(\bar i\le(X+T-1)/2\)。再由 \(Z\ge T-3\)，得到均分 \(16+(19X-5T-5)/B+\frac23(T-3)\ge17.8\)（\(3\le T\le6\)）。若 \(l\ge T,\ K<T\)，\(X\ge3\) 时直接够；对 \(X=2\)，固定 \(j,l\) 对同一 \(i\) 前缀平均。\(i<K\) 的 \(24H_{yx}+10H_{wy}\) 均分至少 \(48+5(K-1)\)、\(B=K+1\)，其余 \(i<T\) 至少 \(48\)、\(B=K\)。前者归一价高于后者，最坏可放宽至
\[
 \frac{(K-2)(48+5(K-1))+(10-K)48}{(K-2)(K+1)+(10-K)K}
   +6+\tfrac23(K-3).
\]
晚孔数的放宽用 \(T\le10\)（\(T=b\) 为极小元）；\(K=4,5,6\) 均超过 \(16.366\)。若 \(g=0\)，在同一原律下另固定 \(i,j\) 恢复 \(u\) 的**另一比较分量**：可取真第 \(T\) 孔且在 \(v\) 前，真实恢复数至多 \(12-T\)，且 \(B\) 不随 \(l\ge T\) 改变。于是再加 \(4/(12-T)\) 就超过 \(17.702\)。两笔是不同原指标的均分下界，不宣称它们射入两批可重复支出的像。

**三点都在 \(T\) 后且 \(K<T\)。** 除恒有 \(y\prec x\) 的组，须 \(X<T\)。基础仍为 \(6+48/K+\frac23(K-3)\)，\(K=4\) 已足。\(K=5,6\) 时固定 \(w,u\) 恢复 \(v\)，总真实位置数至多 \(13-T\)（\(g=1\)）或 \(12-T\)（\(g=0\)）；可放最早 \(T\) 孔，在 \(w,u\) 前，且 \(B=K\)。故 \(t=\Pr(v\prec w)\) 至少为相应倒数。若 \(g=0\)，只对 \(w\prec v\) 的那一部分固定 \(w,v\) 恢复 \(u\)：若 \(e=1\)，紧接 \(w\) 放且在 \(v\) 前（既不漏真前驱，也不超过原有可行的右端）；若 \(e=0\) 可取最早 \(T\)。真恢复数至多 \(13-T\)，故额外四分项至少 \(4(1-t)/(13-T)\)。对总根分 \(7t+4(1-t)/(13-T)\) 用其递增性统一代入 \(t\) 的下界，而非把两个分母当独立支出。最紧 \(K=6,T=7,g=0\) 仍至少 \(16+\frac75+\frac{4(1-1/5)}6>17.702\)；\(g=1\) 只需第一项，已过自己的 \(16.366\)。

**余域三轴共同整数核。** 现在 \(3\le T<K\le7\) 且 \(i,j,l\ge T\)。以 \(J,H,L\) 表示 \(w,v,u\) 各真后继的最晚孔（无后继用末孔）。D9 给 \(J\le9+e,\ H\le9+g,\ L\le9+e+g\)，由各点留存的前驱至多三枚，扣去已经删掉的真实不可比点；真等候还给 \(e=1\Rightarrow J\le L,\ g=1\Rightarrow H\le L\)。其中 \(D19,21\) 仅在这段才可与 \(D23\) 共用，不是把早期 \(l\) 当作任意。\(T=3\) 时，对同一外词合计三个真实首序 \(abx,bax,axb\)（后段同一套原孔），\(24H_{yx}+6B[x\prec b]\) 的平均为 \(64+2B\)。若 \(T>3\) 取 \(\min(24T,48+6B)\)。用如下短递推；\(S\) 存三倍分和下界，\(N\) 存真恢复数。
~~~text
for (e,g) in {(0,0),(1,0),(0,1),(1,1)}:
    A=49+4*(1-g)
    for T in 3..6, K in T+1..7:
        initialize S,N to zero
        for i in T..9+e, j in T..9+g, l in T..9+e+g:
            for perm of w,v,u:
                skip if e and pos(w)>pos(u), or g and pos(v)>pos(u)
                skip if slots (i,j,l) along perm ever decrease
                B=K+[i<K]+[j<K]+[l<K]
                W=max(0,B-1-i-pos(w))   # pos zero-based
                Z=min(l,K-1)-3
                C=192+6*B if T==3 else min(72*T,144+18*B)
                N[i,j,l]+=B
                S[i,j,l]+=C+30*W+B*(21*[pos(v)<pos(w)]+12*[pos(u)<pos(v)]+2*Z)
        take cumulative sums of N,S on all three axes
        for J,H,L in the same ranges (replace i,j,l by J,H,L):
            skip if e and J>L, or g and H>L
            record (N[J,H,L],S[J,H,L],500*S[J,H,L]-501*A*N[J,H,L])
~~~

| \((e,g)\) | 截止组合 | 最小整数差 | \(S\) 合计 | \(N\) 合计 |
| --- | ---: | ---: | ---: | ---: |
| \(0,0\) | 2334 | 105640 | 88131826 | 1502268 |
| \(1,0\) | 1782 | 1410 | 48829614 | 863693 |
| \(0,1\) | 1782 | 72471 | 48955149 | 863693 |
| \(1,1\) | 1973 | 31020 | 56723261 | 1017962 |

合计 **7871** 个有界截止参数检查（含安全放宽的形态）。最紧归一状态 \((e,g,T,K,J,H,L)=(1,0,3,6,5,7,10)\) 给 \(58366/(3\cdot53\cdot1098)>.334\)（\(T=3\) 的三首序公因数同约）。所以余域按原 \(N\) 回混也超过其目标；以上互斥组在完整原律相加，得到 (35.1) 的矛盾。此核仍承重。

**两份真的条件组反控。** 真 D9 模型 \((0,0,1,0,7,7,23,95,119,223)\) 有 \(252\) 原词且均秩严格递增；\(v\prec w\) 仅 \(66\) 词，\(u\prec v\) 有 \(120\) 词，所以同前驱单换对不能保证 \(v\prec w\) 过线。固定删后词 \((a,b,x,9,8,10)\) 时有 \(24\) 词、未乘三的 (35.1) 分为 \(414\)，低于 \(53q_0\cdot24\)；同一尾下真合计三首序才有 \(72\) 词、\(1314\) 分。**全部** \(252\) 原词的未乘三分是 \(4740\)，不是负全律。第二份 \((0,0,1,0,7,7,7,23,55,159)\) 有 \(1326\) 原词、最大不可比度 \(8\)。固定删后词 \((a,b,x,8,9,10)\) 有 \(159\) 词、三倍分 \(8235<3\cdot53\cdot159q_0\)；同一尾真合计三首序后，除以共同首序重数三得三倍分 \(8757\)（分母同除后三序等效 \(159\)）。全部偏序的三倍分 \(73992\)。这些区分局部负组和完整原律，不否定原主张。

**冻结完整来源与净覆盖。** [作者 \(m=4\) 的 full 入口](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/scope.py#L13-L38) 与[一基原行](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/certs.jsonl.txt#L433-L605)，原证书 blob `5bfa5b7fcad59cbd295950f3f9a9942fad8c81ae\)。固定真头 \((0,0,1,0,W,7,D)\) 后，以下恰为所有适用完整七标签 \((3,4,D_{\rm full})\) 键，无显示真 \(y\) 后继，与此前 794 键无交集：

| 完整 \(W\) | 第七标签完整 \(D\to\) 原行（\(e,g\) 由真位读） |
| ---: | :--- |
| 3 | \(7\to477,\ 19\to484,\ 23\to485,\ 39\to488,\ 55\to490\) |
| 5 | \(7\to510,\ 21\to517,\ 23\to518,\ 39\to521,\ 55\to523\) |
| 7 | \(7\to579,\ 23\to586,\ 39\to588,\ 55\to590\) |

原律与整数核已独立审查。**D9 B.6 由 794 到 808/831＝721 纸笔＋87 结构化有限，余 23＝9 个 \((2,2)\)＋14 个 \((3,4)\)**；之前只限 \(\nu(y)\) 的 572 条不变。这是外部附录在 D9 的适用域，不增 D9 原目录或 §13.4，不运行作者旧核验器。

### (36) 两极小元的单锚与双锚：三个完整原键的纸笔排除

沿用 (21) 的两真极小元 \(a,y\)，第 3 标签 \(z\) 为真 \(y\) 后继；\(A,Y\) 分别是 \(a,y\) 的私有后继臂，\(C\) 是共同后继，\(M=|\min A|\)，\(C_0\subseteq C\) 由与全部 \(A\) 极小点均不可比的点组成。写 \(p=\Pr(y\prec a)\le q\)，其中 \(q\) 是所有实际原均秩逆向概率的上界。下文的 \(B\) 指净偏差 \(1-2p\) 或它在一个组的未归一原计数，按 (21) 即 \(A\) 先于 \(y\) 的命中减去 \(Y\) 先于 \(a\) 的命中。删去两根后，\(A\) 初段长度 \(r\ge1\) 的真余词有 \(r+2\) 个原恢复，未归一正偏差为 \(r\)；初段中的 \(t\) 枚 \(A\) 极小点都先于一个随后才可出现的锚。记 \(d=r-t\)。所有按余词的合计用上述原恢复数，不用删后均匀律。

**一、L1 只剩五枚 \(A\) 极小点与一枚 \(Y\)-锚。** 原头 \((0,0,2,1)\) 令 \(Y\ne\varnothing\)、\(z\) 为 \(Y\) 的真极小点。由 (21)、(23)–(26) 已知分流，只需 \(M=5,\ Y=\{z\},\ C_0=\varnothing\)。取 \(U=\sum_{w\in\min A}[w\prec z]\) 的原计数或原期望（五枚 \(w\) 都是晚于 \(z\) 的原标签），故 \(\mathbf E U\le5q\)。

若任何 \(A\) 非极小点或 \(C\) 点至多等待一枚 \(A\) 极小点，至少四枚 \(A\) 极小点都额外漏掉它，给这四枚七个已用不可比名额（\(y\)、其它四枚 \(A\) 极小、\(z\) 与该点），由 (26) 的两漏比较立即排除 \(q_0\)。若两枚这样的后点等待的 \(A\) 极小点并集至多二，至少三枚 \(A\) 极小点共享八个已用不可比名额，进 (25)-II。以下故每一后点至少等待两枚，并且没有两枚后点共享同一个二元等待集。

对 \(d\ge1\)，仍用 (24) 的移动，在长 \(r\) 的 \(A\) 初段的 \(r+1\) 个真槽分别插入每枚缺的 \(A\) 极小点。目标段中的第一枚非极小 \(A\) 点已经在源段出现，其**两枚**真实极小祖先均不能逆移，故至多 \(t-1\) 个可逆移实名。每个逆像原位至多 \(8-r\) 种；真根恢复数比仍为 \((r+2)/(r+3)\)。对固定 \(d=1,2,3\) 的质量 \(u_t\) 有
\[
 u_t\le f_tu_{t+1},\qquad
 f_t=\frac{(t-1)(8-r)(r+2)}{(r+1)(5-t)(r+3)},\quad r=t+d,\quad 2\le t<5 .
\]
分成 (24) 的规范尾：顶项 \(w_5=1\)，沿 \(w_t=f_t w_{t+1}\) 到所选的起点，再向下补零；相邻差给非负分解。逐命中比 \(r/(t(r+2))\) 随 \(t\) 递减，故最长的 \(t=2\) 尾给最坏比。以 \(t\) 支付五枚固定比较，最长尾的 \(5B/U\) 对 \(d=1,2,3\) 依次 \(165/181,430/483,530/619\)（代入 \(B=\sum w_t r/(r+2),\,U=\sum tw_t\)）。因此这部分 \(U-5B\) 每原词平均至少 \(32/181\)。没有计入任何 \(Y\) 首出词。

对 \(d=0\)，再删 \(z\)，固定真余词。令 \(s\) 为首个 \(A\) 初段长度、\(\ell\) 为其首个 \(A\) 极小点连续段长度。由前面排除，\(\ell\ge2\)：除 \(z\) 外的非 \(A\) 点属于 \(C\)，非极小 \(A\) 点和 \(C\) 都等待两枚真极小 \(A\) 点。用 \(k\) 表示插 \(z\) 前的留存字数，真孔为 \(0\le k\le J\) 且 \(s\le J\le8\)（首个真 \(z\) 后继前截断；删去与 \(z\) 不可比的 \(a\)，只等 \(y\) 的 \(z\) 已无留存前驱）。\(k=0\) 恰为全部 \(Y\) 首出负量，每余词 \(B=-1,U=0\)；只在本段使用。对 \(1\le k\le\ell\) 有 \(B=k,U=k(k+2)\)。早段净分
\[
 5+\sum_{k=1}^{\ell}k(k-3)
   =5+\ell(\ell+1)(\ell-4)/3\ge1.
\]
若 \(\ell<s\)，更晚 \(k\) 均属于 \(d\ge1\)，不二计。若 \(\ell=s\)，\(k>s\) 的净分为 \((s+2)m(k)-5s\)，\(m(k)\) 是 \(z\) 前实际 \(A\) 极小点数。\(s\ge3\) 时非负；\(s=2\) 只有首个共同后继之后那个 \(k=s+1\) 可欠 \(2\)。下一真实留存点必是新的 \(A\) 极小点，否则两个后点共用先到的二枚极小祖先。在 \(k=s+1\) 真合法时，下一孔也合法（新 \(A\) 极小点与 \(z\) 不可比），精确支付 \(+2\)。其余孔不欠。同一真余词至多 \(3+\sum_{k=1}^8(k+2)=55\) 份恢复，所以 \(d=0\) 按原权有 \(U-5B\ge1/55\)，并与 \(d\ge1\) 合并。形式化地，
\[
 15q-5\ \ge\ \mathbf E U-5(1-2p)\ \ge\ 1/55,\qquad
 q\ge1/3+1/825>q_0 .
\]

**二、L14/L15 的两个真共同锚。** 原第 3、4 标签分别为 \(z,z'\)，\(D(z)=\{a,y\}\)，\(D(z')=\{a,y\}\) 或 \(\{a,y,z\}\)。它们与**全部** \(A\) 真实不可比：若 \(A\) 点在锚上方便不再私有，若在锚下方则违反完整掩码。由 (21)、(23)–(26)，只余 \(M=4,\ Y=\varnothing,\ C_0=\{z,z'\}\)。设 \(U=\sum_{w\in\min A}([w\prec z]+[w\prec z'])\)，这次 \(\mathbf E U\le8q\)。任何 \(C'=C\setminus\{z,z'\}\) 点及非极小 \(A\) 点至少等待一枚真 \(A\) 极小点；两个这类后点不能共用同一个单元素等待集，否则其余三枚 \(A\) 极小点各有八个已用不可比名额，进 (25)-II。

对 \(d\ge1\)，规范尾仍用 (25) 的四极小递推，保护一枚实际祖先，\(f_t=t(8-r)(r+2)/[(r+1)(4-t)(r+3)]\)。另外在每条源余词（长 \(r\) 的 \(A\) 初段后首个共同点出现）把任一缺失的 \(A\) 极小点移动到首个共同点后的第 \(r+2\) 槽，不改变 \(r,t\) 或 \(r+2\) 真根权。其中至少一枚锚还在后，故像额外得到一份锚命中；目标槽唯一识别所移实名，旧位 \(r+2,\ldots,9\)，至多 \(8-r\) 个。此支付不重复支取段内已有的 \(2t\) 份命中，故每层支付下界为 \(2t+(4-t)/(8-r)\)（\(t=4\) 直接用 8）。对固定 \(d=1,2,3,4\)，沿上述 \(f_t\) 逐尾将 \(\sum w_t r/(r+2)\) 除以此支付和，\(8B/U\) 的最大值依次 \(138/145,\ 72/77,\ 1032/1159,\ 318/379\)。这些是四层规范尾的直接分式代入，非原偏序组的整数核。原每词已有至少两项锚命中，这部分 \(U-8B\) 每词至少 \(14/145\)。

对 \(d=0\)，同时删 \(a,y,z,z'\)，保留整个真余词，初段长度 \(s,\ell\) 如上（其首枚一定是 \(A\) 极小点）。对两个锚的每一种合法真相对次序，恢复孔恰为 \(0\le i\le I,\ i\le j\le J\)，\(I,J\ge s\)，\(I,J\le9\)，由真实首后继和末孔给出。同孔在锚可比时只保真序；不可比时两种真序分开。记 \(m(k)\) 为前 \(k\) 个留存字中的 \(A\) 极小点数；重放第一个锚后初段长 \(r=\min(i,s)\)，真净价
\[
 U-8B=(r+2)(m(i)+m(j))-8r .
\tag{36}
\]
若 \(j\le\ell\)，\(\sum_{i=0}^j\) 的正负量精确合为 \(5j(j+1)(j-1)/6\)。若 \(\ell\ge2\)，已有 \(j=2\) 严格正；之后 \(i\le\ell\) 的整个层不会减少（\(I\ge s\) 使这些槽仍齐全，且 \(m(j)\) 不减）。\(i>\ell\) 的词只在 \(s=\ell\) 才属 \(d=0\)，此时净价至少 \(2s(s-2)\ge0\)。

若 \(\ell=1<s\)，\(d=0\) 只用 \(i=0,1\)，后层合计 \(5m(j)-5\ge0\)。第二留存点是非极小 \(A\) 点，只等一个 \(A\) 极小祖先；下一点必为第二枚 \(A\) 极小点，否则两后点共用同一个单祖先。因此 \(s\ge3\)，\(j=3\) 真合法且严格正。若 \(s=\ell=1\)，第二留存点属于 \(C'\)；同理第三点必是另一枚 \(A\) 极小点。\(j=2\) 可能因 \(i=2\) 欠 \(2\)。若这一层允许，\(j=3\) 也确实允许（第三点与两锚均不可比），在 \(i=0,1\) 就至少得 \(+5\)，而其余及之后无亏。故净零的余词只能是 \(s=\ell=1\) 且两种实际许可锚序都不容 \(j>1\)。

对每条净零余词，固定规则选一枚缺席的 \(A\) 极小点移至第 2 位，得到 \(\ell\ge2\) 的真正组。该极小点在余词中无前驱，且原 D9 中它已经删去三个真正不可比点 \(y,z,z'\)，故它在旧余词位于 \(3,\ldots,7\)，至多五个逆像。每个上述四删余词的真 \(d=0\) 完成数至多 \(2\cdot55\cdot10=1100\)；至少六分之一的余词有正整数净分。因此 \(d=0\) 的原权净分至少 \(1/6600\)，并可与 \(d\ge1\) 相加。从 \(24q-8\ge\mathbf E U-8(1-2p)\ge1/6600\) 得 \(q\ge1/3+1/158400>q_0\)。

**真对照与固定来源。** L1 真模型 \((0,0,2,1,1,1,1,1,15,23,39,199)\) 有 \(265320\) 原词；支付示例 \((0,0,2,1,1,1,1,1,27,63)\) 的三删真余词 \(w_1,w_2,C,w_3,T,w_4,w_5\) 有 \(18\) 词，净偏差 \(B=6\)、命中 \(U=31\)，展示不能丢首共同点后的支付。L14 真均秩校准 \((0,0,3,3,1,1,1,1,79,47,31)\) 有 \(34380\) 词。另一真模型 \((0,0,3,3,1,1,1,1,17,47,143,79)\) 在 \(d=1\) 孤立 \((r,t)=(2,1)\) 的原净价为 \(-1872\)，合计全 \(d=1\) 才为 \(+16992\)；二者都不是全均匀扩张律反例。以上计数已真复核，只作校准。

[作者固定原行](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/certs.jsonl.txt#L1-L15)（blob `5bfa5b7fcad59cbd295950f3f9a9942fad8c81ae\)）的三条完整 \((2,2)\) 原键恰为 L1 \((0,0,2,1)\)、L14 \((0,0,3,3)\)、L15 \((0,0,3,7)\)。它们与此前同族已收的 L2、3、4、5、7、13 无交。**D9 B.6 由 808 至 811/831＝724 纸笔＋87 结构化有限，余 20＝6 个 \((2,2)\)＋14 个 \((3,4)\)**。先前只用 \(\nu(y)\) 的 572 不变。此节不改变 D9 原目录、§13.4 或共享索引；未运行作者旧核验器。

### (37) 三枚前沿均晚于 \(x\)：只排后两个实名的四比较纸笔证明

本节给 (19)、(20) 已覆盖的 45 个 B.6 原键提供同一手算证明。在 (20) 的三枚真前沿都晚于 \(x\) 的条件组内，保留其原价格 \((16,12,8,9)\) 和 \(1/90\) 的余量。**不使用把三个截止全排序的旧候选；只有后两个角色的排序有效。** 不运行作者核验器，不改其它条件组，也不增加 B.6 已覆盖原键的数目。

#### 真原权与可用孔

沿用作者的全偏序均秩编号：\(a,x,y=1,2,3\)，仅 \(a,y\) 为极小元，\(D(x)=\{a\}\)。在真实前沿
\[
 \mathcal F=\min_P\{u:u\parallel y,\ u\notin\{a,x\}\}
\]
中事先固定三枚按均秩编号先后的实名 \(b,c,v\)。其完整前驱分别为 \(\{a\}\) 或 \(\{a,x\}\)，彼此及与 \(y\) 均不可比。记
\[
 p=\Pr(y\prec x),\quad s=\Pr(b\prec y),\quad
 H=\Pr(c\prec b),\quad J=\Pr(v\prec c).
\]
分组时只保留 \(x\prec b,c,v\)，并删 \(y,b,c,v\) 固定完整真实余词。令 \(X\ge2\) 为 \(x\) 在余词中的秩。三枚前沿的恢复孔均从 \(x\) 紧后开始；四枚点的真末孔在这个共同起点下的相对孔数记为 \(Y,B,C,V\)。\(y\) 是极小元，若它的真末孔在 \(x\) 前，则逐词有 \(p=1\)，单是 \(16p\) 已足。否则 \(y\) 还有 \(X\) 枚 \(x\) 前孔，加上 \(Y\) 枚 \(x\) 后孔。删去三枚与 \(y\) 不可比的点后，\(y\) 的绝对末孔至多 7；每枚前沿删去三枚与之不可比的点，留下至多两个真前驱及六枚不可比点，绝对末孔至多 9。无真后继时取词尾孔，同样有此界。因此
\[
 1\le Y\le5,\qquad 1\le B,C,V\le7 .
\]

对一组共同开端的真截止 \(r\) 记
\[
 \mathcal C(r)=\prod_{\ell=1}^{|r|}(r_{(\ell)}+\ell-1).
\]
按截止非降插入时，已有较早截止的每个实名都各增加一个孔；同孔不同实名次序由此保留。把第 \(i,j\) 个截止同截到二者的较小值，所得向量记为 \(r^{ij}\)。在这个共同截面交换二实名，外部只能是短截止点先出。因此第 \(i\) 个点早于第 \(j\) 个点的补全数（下标从 0 开始）为
\[
 A(r;i,j)=
 \begin{cases}\mathcal C(r)-\mathcal C(r^{ij})/2,&r_i\le r_j,\\
 \mathcal C(r^{ij})/2,&r_i>r_j.
 \end{cases}
\]
取 \(t=(B,C,V),u=(Y,B,C,V)\)。原补全总数 \(N\) 和四命中数是
\[
 \begin{gathered}
 P=X\mathcal C(t),\quad N=P+\mathcal C(u),\quad S=A(u;1,0),\\
 H_c=XA(t;1,0)+A(u;2,1),\qquad
 J_c=XA(t;2,1)+A(u;3,2).
 \end{gathered}
\]
令 \(F=16P+12S+8H_c+9J_c-15N\)、\(\varepsilon=1/90\)、\(L=F-\varepsilon N\)、\(G=90L\)。\(L\) 对 \(X\) 的斜率为 \((1-\varepsilon)\mathcal C(t)+8A(t;1,0)+9A(t;2,1)>0\)，只需证 \(X=2\)。这是闭式的整数参数下界，不要求把真实余词物理缩到 \(X=2\)。

#### 只交换 \(c,v\) 的截止角色

若 \(C>V\)，交换 \(c,v\) 在比较公式中所占的两个截止，仍固定 \(y,b\) 的截止和角色。在 \(c,v\) 的孔都不超过短截止的截面内，交换两个实名对各份计数配对，总分不变。其余原补全中 \(v\prec c\) 全成立，交换所得补全中该命中消失，\(9J_c\) 每份减 9，而 \(8H_c\) 每份至多增 8。\(P,S,N\) 完全不变。故新 \(L\) 不大于旧 \(L\)，且只要外截面非空便严格下降。于是只须证 \(C\le V\)，**不能**再排 \(b\) 的截止。以下分 \(B\le C\le V\) 与 \(C\le B,\ C\le V\)，等号边界可同时使用。

#### 第一域 \(B\le C\le V\)

固定 \(Y,B,C\) 后，\(J_c\) 在这一域与 \(V\) 无关，且 \(J_c\ge B(C+1)(C+2)\)。若 \(V\ge Y\)，\(L/(V+3)\) 为常数加正分子除以 \(V+3\)，分子是
\[
 9J_c-(1-\varepsilon)2B(C+1)-8B(B+1)>0 .
\]
若 \(C\le V\le Y\)，\(L/(V+2)\) 的对应分子为
\(9J_c-6B(B+1)(C+2)>0\)。均由 \(B\le C\) 与给定 \(J_c\) 下界直接得到。原 \(L\) 在交界连续、各除数为正，故从右端逐段反推，只需证 \(V=7\)。这一步是排序乘积的单变量恒等式，不把非整数孔当成可用的真实位置。

固定 \(V=7\)。\(B\le Y\le C\) 与 \(C\le Y\le5\) 内，\(L/B\) 关于 \(Y\) 的斜率都形如
\[
 z\left(\tfrac92(z+1)-30-\tfrac19\right)+40(B+1)>0 ,
\]
两段分别取 \(z=C+2,C+1\)。正性由配方（\(40(B+1)\ge80\)）即得。因此只需 \(1\le Y\le\min(B,5)\)。准确展开为
\[
 \begin{aligned}
 L={}&\tfrac{89}5 B(C+1)+72B(B+1)+9B(C+1)(C+2)\\
 &+60(C+2)Y(Y+1)\\
 &+Y(B+1)\left[-\tfrac{1351}9(C+2)+40(B+2)+\tfrac92(C+2)(C+3)\right].
 \end{aligned}
 \tag{37a}
\]
取 \(z=C+2\)。二次式的连续最低点为
\[
 Y_*=\frac{B+1}{120}
  \left(\frac{1351}{9}-\frac92(z+1)-\frac{40(B+2)}z\right)-\frac12 .
\]
在 \(B+2\le z\le9\)，被减去的两项之和为凸函数，最大值在 \(z=9\)（端点之差为 \((7-B)/18\)）。故
\(Y_*\ge (B+1)(866-40B)/1080-1/2\)。
\(1\le B\le6\) 时该下界大于 \(B/2+1/2\)，等价于
\(-40B^2+286B-214>0\)，由凹性和两个端值即得；\(B=7\) 直接有 \(Y_*>7/2\)。
另一方面
\[
 \tfrac92 z+40(B+2)/z\ge 2\sqrt{180(B+2)}\ge (121+17B)/3 .
\]
后一个不等式由平方根的凹性和 \(B=1,7\) 两个端值即得。因此
\(Y_*\le (B+1)(1895-102B)/2160-1/2<B/2+1\)，最后一步化为判别式为负的
\(102B^2-713B+1345>0\)。
按奇偶性，整数极小处必为 \(Y=1+\lfloor B/2\rfloor\)。这是实际整数孔数承担证明的一步，而不是扫 \(Y,C,V\) 或把 (28) 的形式实数反控忽略掉。

以 \(t=C-B\) 代入 (37a)，有 \(G=a_B+b_Bt+c_B\binom t2\)，
\(c_B=90(18B+9Y(B+1))\)。下表是这同一个二次式的七行定式代入。相邻差 \(b_B+c_Bt\) 单调递增，给出整区间 \(0\le t\le7-B\) 的极小处，不逐个检查真实截止组。

| \(B\) | \(Y\) | \(a_B\) | \(b_B\) | \(c_B\) | 最小处 \(t\) | \(\min G\) |
|---:|---:|---:|---:|---:|---:|---:|
|1|1|3684|−3278|3240|2|368|
|2|2|8292|−8196|8100|2|0|
|3|2|8384|−7694|11340|1|690|
|4|3|10890|−7512|18630|1|3378|
|5|3|25740|2970|22680|0|25740|
|6|4|72244|21212|32400|0|72244|
|7|4|145152|不需要|37260|0|145152|

#### 第二域 \(C\le B,\ C\le V\)

仍取 \(X=2\)，令 \(P=2\mathcal C(B,C,V)\)，\(T=\mathcal C(Y,B,C,V)\)。下标 \(B\) 或 \(V\) 表示把该变量截到 \(C\)，不改其它变量。由原截面式，
\[
 H_c=N-(P_B+T_B)/2,\qquad J_c=(P_V+T_V)/2,
 \quad
 L=(9-\varepsilon)P-(7+\varepsilon)T+12S-4(P_B+T_B)+\tfrac92(P_V+T_V).
 \tag{37b}
\]
\(Y\ge B\) 时 \(S=T-\mathcal C(B,B,C,V)/2\)，故 \(L\) 的 \(Y\) 变动部分为
\((5-\varepsilon)T-4T_B+(9/2)T_V\)。在 \(Y\) 两侧由 \(V\) 划开的区间都有 \(0\le T'_B\le T'\) 与 \(T'_V\ge0\)。例如 \(V\le Y\) 时 \(T'=C(\min(B,V)+1)(\max(B,V)+2)\) 而 \(T'_B=C(C+1)(V+2)\)；\(Y\le V\) 时两式分别为 \(C(B+1)(V+3)\) 与 \(C(C+1)(V+3)\)。因此可降到 \(Y\le B\)，此时 \(12S=6U\)，其中 \(U=\mathcal C(Y,Y,C,V)\)。

设 \(\tau=\mathcal C(Y,C,C)\)、\(M=P_V+T_V=2C(C+1)(B+2)+\tau(B+3)\)。对固定 \(Y,C\le B\)，下列是 (37b) 除指定正因子后分数项的分子；剩余部分与 \(V\) 无关。空区间略去。
\[
 \begin{array}{c|c|l}
  V\text{ 的区间}&\text{正因子}&\text{分数项分子}\\ \hline
  C\le V\le Y & V+1 & \tfrac92 M-8C(C+1)-4C(C+1)(Y+3)\\
  \max(C,Y)\le V\le B & V+2 &
  \tfrac92 M-2(9-\varepsilon)C(B+2)+6\mathcal C(Y,C,Y)-4\tau\\
  V\ge B & V+3 & \tfrac92 M-2(9-\varepsilon)C(B+1)+8C(C+1)
 \end{array}
\]
第一行至少为 \(C(C+1)(9B-4Y-2)>0\)。第二、三行中，\((9/2)M\) 的首项 \(9C(C+1)(B+2)\) 已盖过负的 \(C(B+2)\) 或 \(C(B+1)\) 项，且 \((9/2)\tau(B+3)>4\tau\)。原 \(L\) 逐段连续，仍可从 \(V=7\) 反推。

现在 \(V=7\)、\(\max(Y,C)\le B\le7\)，(37b) 关于 \(B\) 仿射，只需两个端。左端若 \(C\ge Y\)，则 \(B=C\)，已由第一域处理。否则 \(B=Y\le5\)，\(L/C\) 关于 \(C\) 仿射，一次系数为
\(-72+(Y+2)(9Y/2-35/2)<0\)，故可推至 \(C=Y=B\)。

右端 \(B=7\)。当 \(C\le Y\) 时，
\[
 \frac{G}{90C}
 =144(9-\varepsilon)-90(Y+1)(7+\varepsilon)
  +60(Y+1)(Y+2)+(C+1)(19+5Y).
\]
取 \(C=1\) 下界即得 \(G\ge C(5400Y^2-39690Y+73926)>0\)，判别式为 \(-21505500\)。当 \(C\ge Y\) 时，
\[
 \frac G{90}=144(9-\varepsilon)C-90(7+\varepsilon)Y(C+1)
     +60Y(Y+1)(C+2)+9C(C+1)+5Y(C+1)(C+2).
\]
\(G\) 关于 \(C\) 的二阶差为 \(1620+900Y>0\)；从 \(C=Y\) 到下一整数的差为
\(6300Y^2-47970Y+118116>0\)，判别式为 \(-675402300\)。由上一支 \(C=Y\) 处严格正，故真正余域亦正。这就补齐了未经全排序的情况，不另用三十一叶划分。

#### 真实验证、旧依赖和源范围

- **撤回全排序的真反控。** 完整零基前驱掩码
  \((0,1,0,1,3,1,3,67,215,479,1023)\)
  给出真宽五、最大不可比度八的偏序。前六点按这里的 \(a,x,y,b,c,v\) 命名；全 \(1089\) 词的前六个秩和为 \((1233,2862,4689,6000,6120,6606)\)，确有原均秩先后。其余五点的秩和为 \((5034,7206,9378,10767,11979)\)，故 \(a,x,y\) 确为全局前三；第一枚外词点的均秩介于 \(y,b\) 之间，(20) 从真实前沿任取三个，不要求 \(b,c,v\) 是全局第 4–6 枚。三枚全晚于 \(x\) 的 \(786\) 词为 \(X=2,(Y,B,C,V)=(3,4,3,5)\)，四项原命中 \((210,240,462,282)\)；全排序换成 \((3,3,4,5)\) 给 \((210,288,324,342)\)，\(G\) **由 60774 升到 61854**。即提前 \(b\) 的截止增加 \(S\)，全排序不能为固定价降价。排序后的角色组也可由掩码 \((0,1,0,3,3,3,3,67,207,479,1023)\) 实现；与分类前 \(B=4,C=3\) 对照的更简链窗为 \((0,1,0,3,3,3,3,67,215,479,1023)\)。两个简单窗口均有 786 词；不要求更换角色后的宿主仍符合原均秩编号。这只是局部降价反控，不是 B.6 或平衡对结论的反例。
- **锐值确由真实插孔取得。** \((0,1,0,3,3,3,3,79,207,479,991,2015)\) 的完整外余词唯一，\(X=2,(Y,B,C,V)=(2,2,4,7)\)，原计数 \((N,P,S,H_c,J_c)=(540,180,180,174,186)\)，所以 \(F=6\)、\(G=0\)。逐点不可比度 \((1,1,6,4,6,9,4,2,2,1,1,1)\)。只验证当前固定价格与真实局部计数的锐性，不声称该模型满足上游逆向概率假设。两行反控及锐例均另以完整真极小元递推复核，不是证明中的搜索步骤。
- **原律和旧分支。** 每组 \(G\ge0\) 后按补全数 \(N\) 回加；至少一枚前沿早于 \(x\) 的分支继续使用 (20) 的既有纸笔证明，前沿至多两枚沿用 (20)（其中两枚全晚调用 (17)-II 的原插位估计）。全局在 \(|\mathcal F|\ge3\) 时得到
  \[
   16p+12s+8H+9J\ge15+\frac1{90},\qquad
   \max(p,s,H,J)\ge\frac{1351}{4050}>q_0=0.333334.
  \]
  45 键没有新增的枚举判号。(19) 原另价 \((53,34,29,33)\) 的旧表可换成上面统一价格；没有声称以新代数证明了旧价格本身。1715 个点与 (28) 的 959 个节点是**同一**孔域的原版及缩版，不是两个可以相加的依赖；在这 45 键上均可不用。七行整数二次式是显式平方/相邻差判定。
- **固定证件。** [作者原行](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/certs.jsonl.txt#L16-L108)，blob `5bfa5b7fcad59cbd295950f3f9a9942fad8c81ae`。(19) 的 19 条是一基 L51–69，完整键 \((2,3,(0,1,0,3,3,3,h))\) 的 \(h\) 顺次为
  \(1,3,4,5,7,11,15,19,23,27,31,35,39,43,47,51,55,59,63\)，三枚指定点都有 \(D=\{a,x\}\)。(20) 另 26 条是一基 L16–18、22–23、26、28、33–34、37–38、42、44–45、48、50、73–74、78、80、82、84、86、101、103、108，完整键按上述固定原行的 \((t,m,D)\) 读取，不把真前沿大小当作截断原行的上界；两组排重无交。证明只针对作者原均秩编号、原律、D9 与 B.6 原入口的相应域。此次只归档数学与来源，正式分级由独立索引流程更新，不涉及原 D9 目录或 §13.4。

### (38) §33 的双回插纸笔替代：十五个后置共同双前驱原键

保留 §33 的全部真入口、固定实名和原价 \(Q\)，在相同 D9 原律及作者真均秩编号下撤去丙组的 142 个位置三元组（所含 597 个前缀末端）与甲组的 1960 个参数记录。乙组已有的七档断点摘要也可由统一配方替代。三组原补全不相交，无须新判号网格或作者核验器。本节仅替换 **已覆盖** 的十五个完整原键的证明依赖。

#### 原接口

真极小元恰为 \(a,b,y\)，真均秩前四实名为 \(a,b,x,y\)，且 \(D(x)=\{a\}\)，第五实名 \(w\) 的完整掩码为 \(1,2,3,5,7\) 之一。固定第六或第七实名 \(u\)，完整 \(D(u)=\{a,b\}\)。若 \(u\) 是第七，则固定实际第六实名 \(v\)；若 \(u\) 是第六，则取任一与之不可比的外点为 \(v\)，无则空。\(e\) 是六点 \(\{a,b,x,y,w,u\}\) 之外实际早于 \(u\) 的点数；空标记的指标都作零。与 §33 相同，
\[
 Q=40[y\prec x]+14[x\prec b]+20[u\prec w]+26[w\prec y]
       +B-37,\qquad B=2e-2[v\prec u]+[v\prec w].
\]
\(u\) 与 \(x,y,w\) 真不可比，因此至多有六枚外部不可比点。删去标记之后，至多五枚可跑到 \(u\) 前的外点，且均晚于 \(u\) 的真均秩编号；\(v\) 也晚于 \(w\) 的编号。因此若作者预定方向的逆序概率均不超过 \(q\)，则 \(\mathbf E B\le11q\)；逐词另有 \(B\ge2(e-1)_+\)。这里只在规定处使用逐词粗界，不把条件概率当成原权均匀律。

沿用 (33.2)–(33.3)。固定删 \(u,y\) 的真实余词，\(R,W\) 是 \(x,w\) 的秩，\(L\) 是 \(a,b\) 实际到齐的秩，\(J\le10\) 是 \(u\) 的最后孔，\(K\le9\) 是 \(y\) 首真后继的位置（无则词尾孔）。删除另一枚与自身不可比的点后，\(y\) 至多还有八枚不可比点且无前驱，\(u\) 至多还有八枚不可比点和两枚前驱，故上述绝对孔界也适用于无后继。先把 \(u\) 恢复在 \(i=L,\ldots,J\)（前有 \(i\) 个留存实名），再恢复 \(y\)。共同恢复数与命中数为
\[
 N_i=K+[i<K],\quad P_i=\min(N_i,R+[i<R]),\quad
 S_i=(N_i-W-[i<W])_+,\quad e_i=i-2-[R\le i]-[W\le i].
\]
乙、丙用下界
\(f_i=40P_i+26S_i+N_i(20[i<W]+14[R<L]+2(e_i-1)_+-37)\)，甲用真实 \(B\)。甲为余词首三枚正是 \(a,b,x\) 的三种真序；乙为首两枚正是 \(a,x\) 且 \(w\prec b\)；其余为丙。见 (33) 原来的全词分组；以下只替原组的正性步骤。

#### 乙组：不保留旧七档判号

固定删 \(w,u,y\) 的余骨架和真孔 \(i\)。\(w\prec b\) 强迫 \(w\) 不等 \(b\)；它只等 \(a\) 或等 \(a,x\)，故 \(w\) 的合法回插秩连续为 \(W=3,\ldots,m\le i-1\)。因为 \(u\) 的真后继也都等 \(b\)，\(w\) 的回插不改 \(L,J\)。\(N_W=N_i\) 随 \(W\) 非增，而 (33.4) 的下界 \(80+26(N_W-W)_+-(23-2(i-5)_+)N_W\) 关于 \(N_W\) 在 \(W\) 左降右升。取最后一个满足 \(N_W\ge W\) 的**回插秩** \(W\) 作共同 \(N\)，无则取 3：之前的 \(N_W\) 向下移，之后的向上移，各项都不增。固定 \(N\) 后这些项随 \(W\) 非增，故前缀和只需在 \(m=3\) 和 \(m=i-1\) 两端下界。

写 \(c=23-2(i-5)_+\)，\(D=m-2\)。若 \(N\le3\)，和至少 \(11D\)；\(N\ge m\) 时和随 \(N\) 增，故只需 \(N=3+u_0\) 且 \(0\le u_0\le D-1\) 的整数。此时下界为
\[
 D(80-3c)-cD u_0+13u_0(u_0+1).
\]
\(m=3\) 的单点界已足；\(m=i-1\) 时 \(i=4,5\) 分别代 \(D=1,2\)，最少 2。\(i\ge6\) 给 \(D=3,\ldots,7\)、\(c=27-2D\)。\(D=3\) 配方余 \(152/52>0\)；\(4\le D\le7\) 时 \(0<cD-13\le19D-13\)，配方余至少
\[
 D(6D-1)-(19D-13)^2/52=(-49D^2+442D-169)/52>0
\]
（凹二次式在 4、7 的分子为 815、524）。乙的分组在同一个 \(i\) 之下，至多 \(7\cdot10=70\) 个真补全。

#### 丙组：以斜率和真实前缀代替 142 个三元组

先保留 §33 的解析缩减。\(K\le R\) 时 \(y\prec x\) 恒真；其余 \(K>R\) 且 \(K\ne W\)。若 \(R\ge3,L>R\)，则 \(i<W\) 逐孔用 \(p_\rho\ge3/10\) 及 \(x\prec b,u\prec w\)。\(i\ge W\) 时用 \(120+(2(i-5)_+-23)N_i+26(N_i-W)_+\)。作为 \(N_i\) 的折线，在 \(W\) 左降右升；依 \(W>K\)、\(W<K,i=W\)、\(W<K,i>W\) 分别取 \(W-1,W+2,W+1\) 得 §33 的三个一元式。其唯一可能零是 \(W=i=9\)，此前还有一枚严格正孔，因为 \(L\ne W\)。其余丙组是 \(R=2,L\ge4,W>L\) 或 \(R\ge4,L<R\)。取
\[
 L'=W-1\ (R=2),\qquad L'=R-1-[W=R-1]\ (R\ge4).
\]
§33 逐孔界已给较早孔正性；\(J<L'\) 或 \(L'\le J<W\) 同样沿用，其中唯一可能亏 \(-10\) 的 \(R=i=4\) 有前导孔的至少 30 分，未借入下文。剩余的同一前缀和为 \(\Phi=\sum_{i=L'}^J f_i\)，\(J\ge\max(L',W)\)。

**\(R=2,W\ge5\)。** 若 \(K<W\)，所有保留孔均有 \(N_i=K\le W-1\)；前导孔不单独移端点，与首晚孔合计后的 \(K\) 斜率为 \(4W-46<0\)，其后每孔亦为负，故取 \(K=W-1\)。若 \(K>W\)，各保留孔对自身 \(N_i\) 的斜率正，可取 \(K=W+1\)：前导与首晚孔 \(N_i=W+2\)，以后 \(N_i=W+1\)。两支自第四晚孔起分别至少
\(2W^2-29W+107\)、\(2W^2-25W+79\)，判别式分别为 \(-15,-7\)，且此后各孔下界不减。前导孔加前 \(m=1,2,3\) 个晚孔的六个真折点和为：

| \(m\) | \(K<W\) | \(K>W\) |
|---:|---|---|
|1|\(4W^2-50W+206\)|\(4W^2-38W+146\)|
|2|\(6W^2-83W+317\)|\(6W^2-67W+221\)|
|3|\(8W^2-114W+426\)|\(8W^2-94W+298\)|

六个判别式均负。没有早晚并孔或 \(K=W\) 的新增真词。

**\(R\ge4,W<R\)。** 晚孔 \(i\ge R\) 下界为 \(40R-26W-110+20(i-5)_+\)：此处 \(N_i>W\)，且 \(2(i-5)_+-11<0\)，故使用的是 \(N_i\le10\)。若 \(W\le R-2\)，孔 \(R-1\) 至少 \(40(R+1)-26W-110\ge38\)，晚孔只有 \(R=4,W=2\) 至多亏 \(2+2\)。若 \(W=R-1\)，孔 \(R-1\) 严格正，孔 \(R-2\) 在 \(R\ge5\) 时至少 \(40(R+1)-170\ge70\)，在 \(R=4\) 时用真 \(N_{R-2}\ge6\) 得至少 150。晚孔负额至多 \(28+28+8=64\)。

**\(R\ge5,W>R\)。** 两孔 \(R-1,R\) 保留真实外点增量，至少给 90、50，其余 \(i<W\) 严格正。若 \(K>W\)，\(W\le8\)，晚孔下界 \(40R-26W-110+20(i-5)\ge-58+20(i-W)\)，负额至多 114。若 \(K<W\)，则晚孔下界
\(200-(47-2W)(W-1)+2(W-1)(i-W)\ge-43+10(i-W)\)，负额至多 115。两支均由上述至少 140 分支付。

**\(R=4,W>4,K<W\)。** \(6\le W\le10\)。从 \(i=3\) 至 \(W-1\) 的总贡献至少
\[
 (W-3)(160-17W)+40+W(W-5)(W-4).
\]
最后一项是 \(i\ge5\) 的真实外点增量。晚孔逐项下界 \(160-(47-2W)(W-1)<0\)，所以至多 \(11-W\) 孔可按此负值放宽。写 \(z=W-8\)，和至少 \(85+13z+21z^2-z^3\ge85+13z+19z^2>0\)，因为 \(|z|\le2\)。

**\(R=4,W>4,K>W\)。** \(5\le W\le8\)。早孔的准确合计为
\[
 P=(W-3)(160-26(W+1))+40+(K+1)\{9(W-3)+(W-5)(W-4)\};
\]
每个晚孔准确为 \(f_i=160-26W+(2i-21)(K+[i<K])\)。\(W=5\) 时至孔 8 非正，孔 9、10 正；\(W=6,7,8\) 时至末孔 10 均非正。对 \(J\) 的最坏前缀末孔 \(M\) 因此分别取 8、10；即使实际 \(J<M\)，把允许前缀假想延长只作下界。因 \(M\ge K-1\)，
\[
 \Phi\ge P+(M-W+1)(160-26W)+K\sum_{i=W}^M(2i-21)
                   +(K-W)(W+K-22).
\]
最后一项**恰为** \(\sum_{i=W}^{K-1}(2i-21)\)，来自真实 \(i<K\) 的额外一孔。令 \(d=K-W-1\)，四行输出为
\[
 \begin{array}{c|c|l}
 W&d&\text{前缀下界}\\\hline
 5&0,\ldots,3&91-23d+d(d-1)\\
 6&0,\ldots,2&42-3d+d(d-1)\\
 7&0,1&3+21d+d(d-1)\\
 8&0&10 .
 \end{array}
\]
均严格正。最紧参数 \((R,W,K,J)=(4,7,8,10)\) 的四早孔为 \(73,33,51,69\)，四晚孔为 \(-85,-62,-46,-30\)，合计 \(226-223=3\)；\(i=7\) 的额外孔恰为 \(-7\)，漏它会错算成 10。丙在每条真实删词上的总恢复至多 \(9\cdot10=90\)。上述真孔估计而非旧表承担证明，142 个三元组及其 597 个 \(J\) 末端的复算只作交叉校准。

#### 甲组：真实晚层和标记的有序计数

同 §33，固定六点外的完整真实词，\(y_0=Y,z=Z,U\) 分别为 \(y,w,u\) 的真外词末孔，范围 \(0\le y_0\le4,\ 0\le z\le7,\ 0\le U\le6\)：三枚的前驱全在六点内，且在六点内已有至少五、二、三条不可比关系。令 \(t,e\) 为 \(w,u\) 前的实际外点数，分别走 \(0,\ldots,z\) 和 \(0,\ldots,U\)。若标记是外词第 \(h\) 枚，
\(B(e,t)=2e-2[1\le h\le e]+[1\le h\le t]\)；
空标记取两指示为零。真实的三条早序、额外早 \(u\) 恢复与同孔两方向必须分别保留。

令 \(m=4+y_0+[t\le y_0]\)，\(n_e=m+[e\le y_0]\)。三条早序共同部分在 \(e\le t\) 的 \(u\prec w\) 方向给
\[
 320+78(n_e-5-t)_++(3B(e,t)-37)n_e,
\]
在 \(e\ge t\) 的 \(w\prec u\) 方向给
\[
 320+78(n_e-4-t)_++(3B(e,t)-97)n_e.
\]
同孔 \(e=t\) 二方向各计一次。另在 \(abx,bax\) 两条早序有 \(u\) 在 \(x\) 前的额外孔，此时 \(e=0\)，两份独立贡献之和为
\[
 2\{160+26(m-4-t)_++(-17+[1\le h\le t])(m+1)\}.
\]
这是 (33.2)、(33.5) 按先插 \(w,u\) 再插 \(y\) 的重排；只有最后这两份可在 \(x\) 前插 \(u\)，没有挪用共同部分。

**先结掉 \(t>y_0\) 或 \(t>U\) 的层。** 总可用
\(B(e,t)\ge2(e-1)_++[0<e\le t]\)。若 \(t>U\) 且 \(t\le y_0\)，共同部分只有 \(u\prec w\)，各方向及附加孔均正：用 \(n=6+y_0\le10\) 和 \(y_0+1-t\ge1\)，分别至少 \(320+78-37n>0\)、\(320+52-34n>0\)。若 \(t>y_0\)，设 \(n=5+y_0\)，附加孔和 \(e=0\) 至少 \(640-71n\ge1\)，且每枚其余早向 \(u\prec w\) 都正。若 \(U<t\)，无晚向、已完；否则保留早向 \(1,\ldots,y_0+1\) 的正项，将可能亏分的晚向放宽到 \(e=y_0+1,\ldots,6\)。晚向的 \(e=y_0+1\) 只有 \(t=y_0+1\) 才真存在，存在时必有上述一单位补偿；不出现时增加一个负或零的下界也安全。全层至少
\[
 \begin{aligned}
 640-71n&+\sum_{e=1}^{y_0+1}\{320+(6(e-1)-34)(n-[e>y_0])\}\\
  &+\sum_{e=y_0+1}^{6}\min\{0,320+(6(e-1)-97+3[e=y_0+1])(n-1)\}.
 \end{aligned}
\]
五个单变量代入 \(y_0=0,\ldots,4\) 依次为 \(349,150,11,16,165>0\)。这些已经付清的层不再作为供体。

**同一剩余前缀的行列补偿。** 现把 \(z\) 缩至原 \(z,y_0,U\) 中的最小值，只合计 \(0\le t\le z\le\min(y_0,U)\)。写 \(n=6+y_0\)、\(n_e=n-[e>y_0]\)。以 \(2(e-1)_+\) 为共同预算，每个 \(j=1,\ldots,z\) 额外付一笔：

- 若 \(h\le j\)（真有标记），取 \(t=j\) 整行的 \([v\prec w]\) 一单位。共同部分有 \(U+2\) 个方向数（同孔 \(e=j\) 是两份），三条早序按 \(n_e\) 恢复，附加部分为两个 \(n\)；合计 \((3U+8)n-3(U-y_0)_+\)。
- 若 \(h>j\) 或无标记，取 \(e=j\) 整列未被扣减的两单位外点预算。共有 \(z+2\) 个方向，\(j\le y_0\) 保证每方向的真实 \(y\) 孔数 \(n\)，再乘三条早序；得 \(6(z+2)n\)。

同类取不同整行或整列。某个原词即使处在行列交点，支付的是 **不同指标**，未扣减外点的两单位不含 \(v\prec w\) 的一单位。故总额外分至少
\[
 D_h\ge z\min\{6(z+2)n,\ (3U+8)n-3(U-y_0)_+\}.
 \tag{38a}
\]

由上述真实三项展开，不含 (38a) 的共同预算分为
\[
 \begin{aligned}
 F(y_0,z,U)=\sum_{t=0}^z\{&
 60+18n-52t+(t+1)(-70-78t+41n)+(U-t+1)(8-78t-19n)\\
 &+3n(U(U-1)+2(t-1)_+)\}
 +(z+1)(U-y_0)_+(22-3(U+y_0)).
 \end{aligned}
 \tag{38b}
\]
末行是 \(e>y_0\) 的恢复各少一孔所得，未被取成常数。\(y_0\) 增一，花括号第 \(t\) 项的确切增量
\(40+30t-22U+3U^2+6(t-1)_+\)；其中 \(40-22U+3U^2\ge0\) 用 \(U\) 的整数性。末行每层的增量至多损失 13（在 \(z\ge1\) 时 \(y_0\ge1\)，未截断段的差为 \(6y_0-19\)）。总增至少 \((z+1)(15z-13)>0\)。两种标记支付分别也随 \(y_0\) 非减，所以统一可取 \(y_0=z\)。

若 \(z=0\)，(38b) 化为
\[
 -2+8U+(6+y_0)(40-22U+3U^2)+(U-y_0)_+(22-3(U+y_0)).
\]
末项等于 \(\sum_{e=y_0+1}^{U}(25-6e)\)（空和为零）；只有 \(e=5,6\) 可能负，各为 \(-5,-11\)。\(U\ge3\) 已严格正，而 \(U=0,1,2\) 直接正。若 \(1\le z\le4\)，以 \(y_0=z\) 代 (38b)，将 (38a) 的两种支撑分别代入，得

| \(z\) | 取 \(v\prec w\) 的一单位 | 取未扣减外点的两单位 |
|---:|---|---|
|1|\(36U^2-308U+711\)|\(36U^2-326U+778\)|
|2|\(63U^2-630U+1628\)|\(63U^2-672U+1872\)|
|3|\(96U^2-1068U+3205\)|\(96U^2-1140U+3772\)|
|4|\(135U^2-1622U+5658\)|\(135U^2-1730U+6730\)|

八式判别式均负、二次系数均正，故取较小支撑仍严格正。这些是同一有序补偿式的二次式，不需 1960 组 \((Y,Z,U,h)\) 的判号。

#### 真负单层、最小规模及结论

L541 的十点真校准为 \((0,0,1,0,7,3,7,31,31,159)\)，取 \(u=6,v=8\)。最大不可比度为七，完整 1758 词的十个秩和是 \(2781,4005,5784,6114,9312,12033,12867,13018,14598,16178\)，严格递增。在甲组固定外词 \(7,8,9,10\) 时 \((Y,Z,U,h)=(1,1,4,2)\)；相邻两层均有 131 词，真原分 \(93,-43\)，合计 50；全原律 1758 词分数和 972。足以反驳逐层的正性，不是对真前缀合计或平衡对的反例。

对“至多三枚外点”的最小性，只需考察 \(1\le t\le\min(y_0,U)\le3\)（\(t=0\) 及已剥离的层均正）。采用粗预算 \(2(e-1)_++[0<e\le t]\)，固定 \(t,U\) 而 \(y_0\ge t\) 的单层下界随 \(y_0\) 增。确切地，增一时附加项增 18，早向每份增至少 41、晚向每份减至多 19；若某一 \(e=y_0+1\) 的 \(n_e\) 另多增一次，至多再减 19，故总增至少 \(18+41(t+1)-19(U-t+1)-19>0\)。所以只验 \(y_0=t\) 的这些显式值：

| \(t\) | \(U\) | 粗预算单层分 |
|---:|---:|---:|
|1|1,2,3|\(251,103,-9\)|
|2|2,3|\(274,77\)|
|3|3|\(307\)|

\(t=3,U=3\) 的准确粗预算为 307，而 131 可作更弱下界。唯一负的**放宽**是 \(t=y_0=1,U=3\)：给定真标记依次 \(h=1,2,3\) 或空，以上两方向和附加公式给 \(62,33,69,105\)，全部正。因此要出现这种真正负的甲组单层，最少四枚外点；这不是关于其他证明分组的最小性断言。十点两层的原计数另以完整极小元递推独立复核。

甲、乙、丙给整数严格正，真实完成数各不超过 \(2160,70,90\)；按实际补全数回加，
\[
 \mathbf E Q\ge1/2160,\qquad
 \mathbf E Q\le111q-37,\qquad q\ge79921/239760>0.333334 .
\]
原价与四条实名逆向全保留；没有把一笔原词支付借给另一组，也不调用 §32 的另一评分。外存点与核心的不可比度条件为 D9，不外推为只限制 \(y\) 的度。

**完整冻结来源。** [作者原 L433–605](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/certs.jsonl.txt#L433-L605)（blob `5bfa5b7fcad59cbd295950f3f9a9942fad8c81ae`）与[同版 scope.py 的 full 分支](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/scope.py#L18-L23)（blob `bc41eba2adff741d55ab5c6a11f60e9197abb6d4`）固定 \((t,m)=(3,4)\) 的完整真均秩前缀。第 6 或 7 掩码为 3 的 27 条，扣真等 \(y\) 的 L542–547、549、552、553、555 及旧 §31/32 的 L537、538，得 §33 的原十五个互不相交键：
**L435、454、471、475、504、508、539、540、541、548、550、551、554、558、577**。原 15 条的前四掩码一律 \(0,0,1,0\)；只有 L475、508、558、577 固定取第七为 \(u\)，其余固定第六（L539 虽两枚皆可，仍固定第六）。证明盖这些键的全部真续接，与 §34、§35 和六点补篇的有限分支无交。归档仅替换原两核及乙端点摘要，不新增覆盖、不修改正式等级、共享索引或 §13.4。

### (39) §34 链前驱的逐骨架消核与真实标记差分

本节只替换 [原 §34 的逐骨架核](https://github.com/YinzhuCheng/one-third-two-thirds/blob/361bb6acc79d6e485e42f791c2fe429d8e9260f1/research/d9/D9_EARLY_PREFIXES_B6_LAST_MINIMUM_INSERTION_2026-12-16.md#L1993-L2112)。真实 D9、原均秩编号、切口和原权不变。第六或第七实名 \(u\) 的完整前驱为 \(\{a,x\}\)；第七入口的真实第六实名 \(v\) 完整等待 \(\{a,b,x\}\)。真均秩前四实名 \(a,b,x,y\) 的完整掩码为 \(0,0,1,0\)，第五实名 \(w\) 的掩码仍取原五型 \(1,2,3,5,7\)。记
\[
 (p,r,c,s)=([y\prec x],[x\prec b],[u\prec w],[w\prec y]),
\]
\(e\) 是原词中早于 \(u\) 的六点 \(a,b,x,y,w,u\) 之外的实名数。两入口保留 (34.1) 的完整原价：
\[
 \begin{aligned}
 Q_6&=3(40p+14r+20c+26s+2e)-112,\\
 Q_7&=3(40p+14r+16c+26s+2(e-[v\prec u])+3[v\prec w]+2[u\prec v])-111 .
 \end{aligned}
\]
比较方向、端点真实释放和原律混合均不变，不重新优化评分或更换比较。

#### 九点同偏序的异号反控

L476 的真实完整掩码
\[
 (0,0,1,0,3,7,5,7,63)
\]
有 \(1138\) 条扩张，逐点不可比度为 \((2,4,3,7,5,4,6,5,2)\)，最大为 **7**。其原绝对秩分子为
\((1730,2620,3660,4864,6394,6934,7520,7760,9728)\)，严格递增。删去六点后的两条真实完整外词为 \(689\) 和 \(869\)，其中 6 为标记 \(v\)。6 与 8 的完整前驱同为掩码 7，二者不可比；9 等 6 而不等 8，两条给定外词均把 6 放在 9 之前。这里是两条**具体外词**均可用，不断言交换 6、8 是整个偏序的自同构。

两外词的三个末孔 \((Y,Z,U)=(2,2,3)\) 相同，标记位置分别为 \(h=1,2\)。在删 \(u,y\) 后首三枚正好是 \(a,b,x\) 的三种真实早序中，记 \(t\) 为 \(w\) 前实际外点数。原整数计数如下，最后一栏为 \(Q_7\) 总分。

| 外词 | \(t\) | 原词数 | \(p,r,c,s\) 命中 | \(v\prec w\) | \(u\prec v\) | \(\sum(e-[v\prec u])\) | 原分 |
|:---:|---:|---:|:---:|---:|---:|---:|---:|
|689|0|125|\(42,47,32,57\)|0|56|66|−147|
|869|0|125|\(42,47,32,57\)|0|80|90|141|
|689|1|125|\(42,47,56,38\)|125|32|66|504|
|869|1|125|\(42,47,56,38\)|0|80|114|−45|
|689|2|125|\(42,47,80,19\)|125|32|90|318|
|869|2|125|\(42,47,80,19\)|125|56|114|606|

两次单层翻号发生在相反方向。三层合计分别为 \(675,702\)，两外词各自把其他真实首序也恢复后为 \((N,Q_7)=(437,957),(437,1176)\)。第三条真实外词 \(698\) 有 \(264\) 词分 \(666\)，故完整偏序的原分为 **2799**。完整真极小元递推作了独立复核；这个反控只否定仅凭三个截止、每层词数及四项基础命中决定单层符号。

上述同偏序反控至少需九点。七点仅有一枚外点，无第二标记位置；八点时要调换两枚真实外点并保持三个截止，另一枚不能等 \(y,w,u\) 中任何一点（\(v\) 自己不等这三枚，若另一枚等待，其中相应截止必变），也不能与 \(v\) 可比。因此 \(u,v\) 均无真后继，且 \(D(u)=\{a,x\}\subsetneq\{a,b,x\}=D(v)\)。把 \(v\prec u\) 的每条词交换为 \(u\prec v\)，得到反向的一部分，成对秩差恰好抵消；合法前缀 \(a,x,u,b,v\) 的反交换却会让 \(v\) 早于 \(b\)，其扩张不在像中。因此 \(u\) 的均秩严格小于 \(v\)，与第七、第六的原编号相反。这一最小性仅针对在同一真实偏序内保持三个截止和原均秩先后、通过移标记而产生单层异号。

#### 逐骨架：折点下界加实际提前孔

沿用 (34.2)–(34.4)。删 \(u,y\) 后固定完整实名余序，\(R,B,W\) 为 \(x,b,w\) 在余序中的秩，\(K\le9\) 是 \(y\) 首真后继的余序秩（无则词尾孔），\(J\le10\) 是 \(u\) 最后的真孔。共同下界从 \(i=R\) 累加至 \(J\)，其中
\[
 \begin{aligned}
 N_i&=K+[i<K],\quad S_i=(N_i-W-[i<W])_+,\quad
 d_i=(i-3-[i\ge W])_+,\\
 G_i&=120R+78S_i+
 N_i\bigl(42[R<B]+54[i<W]+6(d_i-1)_+-111-[d_i=0,\ i\ge W]\bigr).
 \end{aligned}
\]
只取原第一核剩下的 \(R=2,3\)（\(R<B\)）、\(R=5,6\)（\(B<R\)）及
\(R<W\le J\le10,\ R<K\le9,\ K\ne W\)；其他已直接判正的逐骨架分支照旧。尤其 §34 的 \(R=5,W=4,i=5\) 局部临界仍要使用其真实 \(e_5\)（第七入口同时需原 \(T>R\)），不从此处将标记任意提前。真实孔上的 \([i<K]\) 保留在 \(N_i\) 中。

若连续晚孔亏额各不超过 \((A-dj)_+\)，\(j=0,1,\ldots\)，\(d>0\)，其总亏额至多
\[
 \frac{(A+d/2)_+^2}{2d}.
 \tag{39a}
\]
这是由正部函数的凸性，让每个整数点的函数值用其左右各半单位的真实积分平均上界，再把全部区间延至右侧无穷。此处放宽的只是负额；实际用于支付的领先孔仍按原始个数计。

**\(R=2,3\)。** 对 \(i<W\)，有 \(G_i\ge120R-150\)。真领先孔合计至少 \(90(W-2)\) 或 \(210(W-3)\)，当 \(W\ge4\) 后者不低于前者。晚孔的系数乘 \(N_i\) 再加 \(78(N_i-W)_+\) 在折点 \(N_i=W\) 取到下界：系数在折点左边负，右边加 78 后正。因此
\[
 G_i\ge240-70W\quad(i\le4),\qquad
 G_i\ge240-(99-6i)W\quad(i\ge5).
\]
\(W=3\) 全正；\(W=4\) 的总负额至多 \(40+36+12=88\)，有至少 180 实际领先分。\(W\ge5\) 时，由 (39a) 自 \(i=W\) 起，晚孔总负额至多 \((102W-6W^2-240)_+^2/(12W)\)。若正部内大于零，只需
\((17-W-40/W)^2<30(1-2/W)\)；\(W=5\) 时为 \(16<18\)，\(W\ge6\) 时由算术几何平均有 \(0<17-W-40/W\le17-2\sqrt{40}<\sqrt{20}\) 而右边至少 20。故真领先分胜过全部可能亏损。

**\(R=5\)。** \(W=6,\ldots,10\)。领先孔 \(5\le i<W\) 的相关折点为 \(N_i=W+1\)；即使折点大于 \(N_i\) 的实际范围，也可作为下界：
\[
 G_i\ge600+(-51+6(i-5))(W+1).
\]
写 \(m=W-6\)，领先孔合计至少 \(P=(m+1)(243-30m+3m^2)\)。晚孔在 \(N_i\le10\) 的两侧斜率均不为正，代 \(N_i=10\) 得
\(G_i\ge-30-18W+60(i-W)\)。
由 (39a)，真领先分扣全部亏额后至少
\[
 P-(168+18m)^2/120
 =39/5+(813/5)m-(297/10)m^2+3m^3>0 .
\]
\(0\le m\le4\)，一次项已盖过负二次项。最窄的这种放宽发生在 \(W=6\)，领先孔 243，负额至多 \(235.2\)，不必定位旧表中最紧的 \(K,J\)。

**\(R=6\)。** \(i=6<W\) 的首领先孔至少 \(720-45\cdot10=270\)，其余领先孔非负。相同的晚孔上端下界给
\(G_i\ge90-18W+60(i-W)\ge-90+60(i-W)\)；全部负额至多 \(90+30=120\)。

这覆盖原 \(217+141+46+21=425\) 个 \((R,W,K,J)\) 参数位置，取代其多维判号，不是只代替原来的 24 个摘要格。仍须用每一真实余词的至多 90 份合法恢复和原补全数回混；并未改其真实 \(K,J\) 截止或同孔次序。

#### 共同释放的独立结构：位置差分，不是已完成的去核

固定三截止 \(Y,Z,U\)。保持 §34 的第一批：\(A(h)\) 是三种真实早序 \(a,x,b;\ a,b,x;\ b,a,x\) 在所有 \(t\) 层的 \(Q_7\) 合计。记 \(M_e(j),M_t(j)\) 为原组内 \(u,w\) 前各恰有 \(j\) 枚外点的真实计数。若只改变标记位置且相邻两个位置都真实可用，那么
\[
 A(h+1)-A(h)=12M_e(h)-9M_t(h).
 \tag{39b}
\]
因为 \(e=h\) 才会让扣掉的 \([v\prec u]\) 和奖励 \([u\prec v]\) 同时换向，给原价 \(12\)；\(t=h\) 才会失去 \([v\prec w]\) 的原价 \(9\)。同孔两种实名先后各计一次；行列交点用的是不同指标，净变为 \(3\)。九点校准中三个层的 \(M_e(1)=24,48,24\)，只有 \(t=1\) 付 \(9\cdot125\)，所以三层的确切分差为 \(288,-549,288\)，合计 \(27\)。

记 \(n_h=4+Y+[h\le Y]\)、\(\delta_h=[h\le Y]\)。对 \(1\le h\le\min(U,Z)\)，三条共同早序内每方向恢复 \(y\) 的数量为 \(4+Y+[e\le Y]+[t\le Y]\)。固定一列 \(e=h\) 有 \(Z+2\) 方向，固定一行 \(t=h\) 有 \(U+2\) 方向（两个数均含同孔的另一序）；唯一额外提前恢复是 \(a,x,b\) 中 \(u\) 在 \(b\) 前，\(e=0\)，在行计数内给 \(n_h+1\)。故
\[
 \begin{aligned}
 M_e(h)&=3\{(Z+2)n_h+\min(Z,Y)+1+\delta_h\},\\
 M_t(h)&=3\{(U+2)n_h+\min(U,Y)+1+\delta_h\}+n_h+1,\\
 \frac{A(h+1)-A(h)}9&=(4Z-3U+1)n_h+4\min(Z,Y)-3\min(U,Y)+\delta_h .
 \end{aligned}
 \tag{39c}
\]
共同区间中，若 \(4Z+1\ge3U\)，则差分非负；否则严格负。\(Z\ge U\) 时右侧直接非负；\(Z<U\) 时讨论 \(Y\le Z,\ Z<Y<U,\ Y\ge U\)。整数首系数为负时，其余部分不超过 \(Y+1<n_h\)；首系数大于零时其余部分至少 \(4Z-3U+\delta_h\ge0\)；首系数零时有 \(3U=4Z+1\)，后两项在 \(Y\ge U\) 为零，其他两段非负。共同区间之外，\(U<h\le Z\) 只有行损，\(Z<h\le U\) 只有列益，\(h>\max(U,Z)\) 恒定。此为分段方向判据，不能用一个共同区间符号代替别处的真实支付。

仍须排掉 \(h\in\{Y+1,Z+1,U+1\}\)，以及完整外词对标记的其他真限制；形式上的 (39b)–(39c) 可跨不可用步望远镜求和，**不**使中途标记位置变成真实可行。对此取相同三截止、相同真实结构的两端实际计数，不把不存在的中间位置回混。

§34 第三批的单份 \(L(h)\) 是首三实名为 \(a,b\) 与首个实际外字（随后 \(x\)）的特殊恢复，\(e,t\ge1\)，没有 \(u\) 在 \(b\) 前的额外恢复。其存在还需原放行条件（包括 \(Y,U\ge1,h\ne1\)，且首外字满足全部前驱）；不主动添虚假的 \(L\) 词。共同可用范围内，以 \(3L\) 对照 \(A\)，第 \(h\) 列缺额是 \(3(n_h+1)\)（去掉 \(t=0\)），第 \(h\) 行缺额是 \(4(n_h+1)\)（去掉 \(e=0\) 的三份及提前的唯一一份），故
\[
 \Delta_h A=\Delta_h(3L)\quad\text{由}\quad12\cdot3=9\cdot4.
\]
这是两个不同真分组的等差分，不断言 \(A=3L\)，也不允许跨分组重复支付。更一般地，只有在同一行列删减关系下，\(c\) 种早序、\(d\) 份独有提前恢复、列收益 \(\alpha\)、行损 \(\beta\) 的差分差才为 \((c\alpha-(c+d)\beta)(n_h+1)\)。共用差分的条件为 \(c\alpha=(c+d)\beta\)；若提前恢复份数随另一轴变化，不能从这里推统一加权符号。

**精确范围与旧承重。** [固定原键附件](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/certs.jsonl.txt#L433-L605) blob `5bfa5b7fcad59cbd295950f3f9a9942fad8c81ae`：本节沿用 §34 的十三键 **L436、455、472、476、505、509、559、560、567、569、570、573、578**；固定 \(u\) 为第七的仅 L476、509、578。仍保留 §34 第二核的原判据 \(A+2\min(0,E_3)+\min(0,E_2)+3\min(0,L)>0\)、真实早 \(w\) 的 \(E_2,E_3\) 和首外字批次的可用性。**第六入口 280 与第七入口 1260 个共用释放参数仍承重**，每组原补全数至多 3840；继续用原 \(q_0\)、预算与原律合并。位置差分不能替代两个核的非负性；只撤 425 处依赖、不升这十三键、不增原覆盖、不动其他剩余键或正式等级。

### (40) §34 共同释放的仿射分组：两个入口的剩余核一并替代

与 [§39 的逐骨架证明](https://github.com/YinzhuCheng/one-third-two-thirds/blob/9026afad0616a7f962641ae8011aaeb16d0f4b8b/research/d9/D9_EARLY_PREFIXES_B6_LAST_MINIMUM_INSERTION_2026-12-16.md#L2572-L2686) 合用，本节补完原 §34 十三个完整源键的数学证明。只替换原共同释放处的第六入口 280、第七入口 1260 个参数判号；不运行作者核验器，不增加已覆盖原键，不调整正式等级。原条件为实际 D9、作者完整均秩编号及 \(q_0=0.333334\)，原评分 \(Q_6,Q_7\) 见 (34.1) 或 (39)。

#### 入口与第六入口的真实负层

保留 (34.5) 的同一完整外词以及真实六点 \(a,b,x,y,w,u\)。\(Y,Z,U\) 是 \(y,w,u\) 的外词真末孔，初孔为 0，范围分别为 \(0\le Y\le4,\ 0\le Z\le7,\ 0\le U\le6\)。第七入口用真正第六实名 \(v\) 作标记，外词位置 \(h\) 满足 \(1\le h\le7\)、\(h\notin\{Y+1,Z+1,U+1\}\)，并保留外词的其余真合法性；第六入口无标记，记 \(h=0\)。

沿用 §34 的三个互不相交的真实恢复部分：\(A\) 为删 \(u,y\) 后首三点正好 \(a,b,x\) 的三种真序之和；\(E_j\) 为 \(x\) 在第 4 位、\(w\) 在此前第 \(j\) 位的一个实际提前型（\(j=2,3\)）；\(L\) 为首三点中已有首枚外字、\(x\) 在第 4 位、\(w\) 晚于 \(x\) 的单份恢复。需证同一完整外词的
\[
 A+2\min(0,E_3)+\min(0,E_2)+3\min(0,L)>0. \tag{40.1}
\]
\(w\) 等 \(x\) 时不强添任何早 \(w\)；第三批最多三份，在 \(Y=0\) 自身可判正，在 \(U=0\) 或第七入口 \(h=1\) 时不能放行。其余只按实际首外字的真前驱使用这些式子。放宽为三份负部并不产生新原词。

L560 的真实续接 \((0,0,1,0,7,5,7,31,31,159)\) 最大不可比度为 **7**。完整 \(1662\) 词的秩和
\((2559,4116,5118,5757,8733,11700,12117,12266,13770,15274)\)
严格递增；全原分 \(2586\)。真实外词 \(78910\) 有 \((Y,Z,U)=(1,1,4)\)。令 \(t\) 为 \(w\) 前的实际外点数；其原恢复如下，命中按 \(p,r,c,s\) 的原 (34.1) 次序。

| \(t\) | 原词数 | 四比较命中 | \(\sum e\) | \(Q_6\) 原分 |
|---:|---:|:---:|---:|---:|
|0|124|\(50,46,28,44\)|183|254|
|1|124|\(50,46,49,22\)|204|−76|
|真外词合计|248|\(100,92,77,66\)|387|178|
|全偏序|1662|\(750,618,447,396\)|2511|2586|

两层重数相同而异号；不能用各层单独为正替代真实前缀之和。表格用完整原词独立复核，不承担后面的符号证明。第七入口的另一个标记位置反控见 §39。

#### 共同段：按同孔方向和独有提前精确计数

记 \(y_0=Y,\ z=\min(Y,Z,U),\ n=y_0+6,\ V=(U-y_0)_+\)。此处 \(y_0\) 是数值，不是实名 \(y\)。先取共同段 \(0\le t\le z\)；外点在 \(u\) 前的数为 \(e=0,\ldots,U\)。每个 \((e,t)\) 的真实 \(y\) 孔数为 \(n_e=n-[e>y_0]\)。第六入口三早序合计的两向及独有提前项分别为
\[
 \begin{array}{c|l}
 u\prec w\ (e\le t)&-210-234t+(120+18e)n\\
 w\prec u\ (e\ge t)&24-234t+(18e-60)n_e\\
 a,x,b\ \text{一序独有的}\ u\prec b&-150+68n-78t .
 \end{array}
\]
这些式由 (34.2)–(34.5) 得出；\(e=t\) 是同一外孔的**两种序**，两个方向各计一次。第三批三倍恢复 \(3L\) 仅有 \(e,t\ge1\)，无独有提前项；对应方向补 \(480-42n_e\)，由实际 \(x\) 秩及 \(x\prec b\) 的奖励消失给出。改用第七入口的原价时，每个共同方向准确增加
\(3n_e\{7-12[u\prec w]+9[t\ge h]-12[e\ge h]\}\)，独有提前准确增加 \(n(-5+9[t\ge h])\)。这都是两套固定价在**相同真补全**上的差，不重加权、不更换标记。

令 \(A_t\) 为三早序一层，\(B_t\) 为 \(3L_t\)（只用 \(t\ge1\)）。定义
\[
 \begin{aligned}
 C&=V(51-9(U+y_0)),\\
 a&=-336+24U+n(128-51U+9U^2)+C,\\
 d&=198n-780-234U,\\
 c_0&=360+480(U+1)-n(230+42U)+42V.
 \end{aligned}
\]
第六入口的两方向按 \(e\) 求和即得
\[
 A_t=a+dt,\qquad B_t=a+c_0+(d+312)t. \tag{40.2}
\]
\(C\) 是 \(e>y_0\) 少一个真 \(y\) 孔的修正。第七入口设
\[
 H=\min(U,h-1),\quad b=a+(1-15U)n+15V+36\{Hn-(H-y_0)_+\},
 \quad D=162n-780-234U,\quad P=27((U+1)n-V).
\]
由同样求和，
\[
 A_t=b+Dt+P[t\ge h],\qquad
 B_t=b+c_0+20n+(D+312)t+(P-36n)[t\ge h]. \tag{40.3}
\]
最坏合法第三批的共同段下界为
\(\min(S_A,S_A+S_B)\)，其中 \(S_A=\sum_{t=0}^z A_t,\ S_B=\sum_{t=1}^z B_t\)；若没有第三批，只用 \(S_A\)。

真实早 \(w\) 的两项在第七入口取 \(\eta=1\)、第六取 \(\eta=0\)，准确为
\[
 E_j=\sum_{e=0}^U\{480-78j+n_e(-34+6e+\eta(7-12[e\ge h]))\},\quad j=2,3 .
 \tag{40.5}
\]
在第六入口
\(E_3=(U+1)(246+n(3U-34))+V(31-3(U+y_0))\)，
\(E_2=E_3+78(U+1)\)。\(U\ge4\) 时均非负，\(1\le U\le3\) 时 \(E_2\ge0\)，\(U=0\) 时 \(E_2\ge-16,E_3\ge-94\)。第七入口始终 \(E_2\ge0\)；\(h=1\) 时 \(E_3\ge-132\)，且 \(y_0\le2\) 时非负；\(h\ge2\) 时 \(E_3\ge-24\)，且 \(U\ge3\) 时非负。后三界直接由式 (40.5) 的首四项得到：例如 \(h=1,n_e\le10\) 时早 \(E_3\) 项分别至少 \(-24,-84,-24,36\)（若 \(n\le8\)，首三至少 \(30,-18,30\)），\(h\ge2\) 时首四至少 \(-24,36,-24,36\)；以后项非负。\(E_2\) 每项比相应 \(E_3\) 多 78。

#### 第六入口的共同段

先付 \(t=0\) 及两项早 \(w\)。\(U=0\) 时 \(a\ge432\)，负额不超过 \(188+16\)。\(1\le U\le3\)、\(E_3\ge0\) 时 \(C\ge0,\ 128-51U+9U^2\ge56\)，故 \(a\ge24>0\)。若 \(E_3<0\)，直接加 \(a+2E_3\)，其中 \(n\) 的系数 \(60-113U+15U^2<0\)，剩余 \(V\) 修正非负，取 \(n=10\) 得 \(U=1,2,3\) 依次至少 \(292,128,264\)。\(U\ge4\) 时两提前项不亏，\(C\ge-90\)（由整数 \(V\) 上的 \(C\ge V(9V-57)\)），所以 \(a\ge78\)。

若 \(z\ge1\)，第一层 \(A_1+B_1\) 化为
\[
 -1080+60U+n(422-144U+18U^2)+V(144-18(U+y_0)).
\]
末项至少 \(-72\)，\(n\ge7\)，平方项为 \(134+18(U-4)^2\)；配方实数下界 \(26-50/7>0\)。因此斜率非负的前缀用第一层即可。若 \(d<0\)，则 \(U\ge y_0+2\)，故 \(E_3\ge0\)（用 \(n\le U+4\) 代负系数，得 \(3U^2-22U+110>0\)）。若相关前缀增量递减，其和在整数 \(0\le z\le y_0\) 的最小在两端；另一端只须证 \(a+y_0d/2>0\) 和 \(y_0^{-1}\sum_{t=1}^{y_0}B_t>0\)（\(y_0=0\) 已在零层完成）。置 \(k=U-y_0-2\ge0\)，以 \(1,k,\binom k2\) 为基的直接系数如下：

| \(y_0\) | \(a+y_0d/2\) | \(y_0^{-1}\sum B_t\) |
|---:|:---:|:---:|
|1|\((110,-21,108)\)|\((246,90,108)\)|
|2|\((166,0,126)\)|\((228,69,126)\)|
|3|\((372,57,144)\)|\((276,84,144)\)|
|4|\((782,150,162)\)|\((444,135,162)\)|

唯一负一次项在整数 \(k\ge0\) 的最低值为 89。故有、无第三批均覆盖。

#### 第七入口 \(h=1\)

此时 \(y_0,U,Z\ge1\)，第三批不放行。\(S_A=(z+1)b+z(z+1)D/2+zP\)。若 \(D\ge0\)，首个增量 \(D+P>0\)；若 \(D<0\)，关于 \(z\) 凹，且 \(U\ge y_0\)，可放宽为只看 \(z=1,y_0\) 两端。\(z=1\) 时
\[
 S_A=-1452-186U+n(447-105U+18U^2)+2C+3V.
\]
\(y_0\ge1\) 每增一至少增 200：二次系数至少 293，而 \(2C+3V=V(105-18(U+y_0))\) 的相邻差至少 \(-51\)。在 \(y_0=1\) 的基值为 \(108U^2-816U+1590\)，整数最低 \(U=4\) 得 54。\(y_0=1,2\) 不欠早分，\(y_0\ge3\) 时至少多两步余量，足付最大 264 的早分损失。\(z=y_0\) 时，按 \(y_0=1,2,3,4\) 的四式为
\[
 \begin{array}{l}
 108U^2-816U+1590,\quad 189U^2-1638U+3888,\\
 288U^2-2772U+7872,\quad 405U^2-4218U+14082.
 \end{array}
\]
前二无早亏，后二实数最低值分别超过 1200、3099，故仍可支付 264。

#### 第七入口 \(h\ge2\)：真实标记落点的端点界

**\(z=0\)。** 用形式 \(h=2\) 降价，只有 \(S_A=b\)，\(U=0\) 时至少 438。\(U\ge1\) 且 \(y_0=0,1\) 分别给 \(45U^2-306U+618\)、\(54U^2-372U+762\)，实数最低值均超过 90。以后 \(b\) 相邻差至少 \(165-66U+9U^2-39>0\)。可支付最大早亏 48。

**\(z=1\)。** \(h=2\) 是禁位，故 \(h\ge3\)，用形式 \(h=3\) 放宽（共同段无跳跃）。\(y_0=1,\ U\ge2\) 时 \(S_A=108U^2-978U+2310\)、\(S_B=54U^2-378U+972\)，实数最低值分别超过 95、310；\(y_0=U=1\) 分别为 \(1008,432\)。在 \(U\ge2\) 时 \(H=2\)，从 \(y_0=1\) 增到 2，\(-36(H-y_0)_+\) 的正部变化补 36；从 \(y_0\ge2\) 起，\(\Delta(C+15V)\ge-21\)。由此全程 \(\Delta b\ge180-66U+9U^2\)，且
\(\Delta(S_A+S_B)\ge612-240U+27U^2>0\)，\(S_A\) 也增；\(U=1\) 直接由 (40.3) 给正相邻差。早亏 48 仍可支付。

**\(z\ge2\)。** \(h=z+1\) 是禁位。\(2\le h\le z\) 时 \(S_A,S_B\) 各关于 \(h\) 仿射，\(\min(S_A,S_A+S_B)\) 凹，故只需 \(h=2,z\)。若 \(h\ge z+2\)，共同段无跳跃。与形式 \(h=2\) 相比令
\(M=\sum_{j=2}^{\min(z+1,U)}(n-[j>y_0])\)。真实后置的两差至少为
\[
 \Delta_A=36(z+1)M-(z-1)P,\tag{40.10}
\]
\[
 \Delta_B=36zM-(z-1)(P-36n).\tag{40.11}
\]
必须比较 \(\Delta_A\) 与 \(\Delta_A+\Delta_B\)，不能要求每次 \(\Delta_B\ge0\)。若 \(U=z\)，\(M=(z-1)n\)，两差相同且严格正。若 \(U\ge z+1\)，则 \(M=zn-[y_0=z]\)。当 \(z=3,4\)，代 \(U\le6\) 后，\(\Delta_A\) 的 \(n\) 系数分别至少 \(54,153\)，扣除项至多 \(144,180\)；\(\Delta_A+\Delta_B\) 的系数分别至少 \(72,270\)，扣除项至多 \(252,324\)，故均正。当 \(z=2,y_0\ge3\)，\(M=2n\) 得 \(\Delta_A\ge27n,\ \Delta_A+\Delta_B\ge18n\)。当 \(y_0=z=2\)，\(M=15\)，两个差在 \(U=6\) 的最坏下界为 \(216,-36\)；合计 180 正。由此虚拟端点只作代数下界，不造中间合法标记；禁位及真实外词约束始终适用。

在端点 \(h=2,z\) 处可取 \(y_0=z\)。此时 \(\Delta b\ge24,\ \Delta D=162,\ \Delta P\ge27(U+1)\)，且
\(\Delta(c_0+20n)\ge-252-42U\)。故 \(S_A\) 递增，而 \(S_A+S_B\) 的增量至少
\[
 (2z+1)24+162z(z+1)-z(252+42U)
             +(z-h+1)(54(U+1)-36)>0
\]
（\(z=2,3,4,\ U\le6,\ h=2,z\)）。共同段最后的五对同一类二次式为：

| \((z,h)\) | \(S_A\) | \(S_B\) |
|:---:|---|---|
|(2,2)|\(189U^2-1827U+4482\)|\(126U^2-1017U+2394\)|
|(3,2)|\(288U^2-2988U+8844\)|\(216U^2-2052U+5508\)|
|(3,3)|\(288U^2-3204U+9816\)|\(216U^2-2268U+6480\)|
|(4,2)|\(405U^2-4461U+15504\)|\(324U^2-3483U+10638\)|
|(4,4)|\(405U^2-4947U+18348\)|\(324U^2-3969U+13482\)|

配方后首行 \(S_A\) 最低 \(66.75\)，其余 \(S_A>900\)，所有 \(S_B>340\)；可先支付早亏 48。

#### 真晚尾：两个可能欠分的域各自结清

以上只合计 \(t\le z\)，尚须恢复真实 \(z<t\le Z\) 的晚层。下面 \(B_t\) 仍仅对应确实可放行的第三批三倍，不许用不存在的恢复付账。

**\(t>U,\ t\le y_0\)。** 只有 \(u\prec w\)。第六入口严格正；第七入口提前项至少 168、\(e=0\) 至多亏 96，另只有 \(h=1,e=1\) 方向可能亏 6。第三批在 \(h=1\) 本不放行；在已放行的 \(h\ge2\) 分支，其每方向另有 \(480-42n\ge60\) 且不含 \(e=0\)，自身正。

**\(t>y_0,\ U\ge t\)。** 记 \(m=y_0+5,m_e=m-[e>y_0]\)，\(w\prec y\) 命中全无。前方向写 \(P_e=960+\alpha_e m_e\)，后方向写 \(Q_e=960+\beta_e m_e\)，独有提前写 \(X\)。逐方向可下界如下：

| 情形 | \(X\) | \(\alpha_e\) | \(\beta_e\) |
|---|---|---|---|
|第六入口|\(240-10m\)|\(-114+18e\)|\(-294+18e\)|
|第七入口，\(t\ge h\)|\(240-6m\)|\(-102+18e-36[e>0]\)|\(-282+18e\)|
|第七入口，\(t<h\)|\(240-15m\)|\(-129+18e\)|\(-309+18e+36[e=t]\)|

末行的放宽是只保留后方向中 \(e=t\) 的确定性标记补偿，不把禁位当成真位置。随 \(t\) 从 \(y_0+1\) 增大，新增早方向为正，后方向删去一枚可能负项；末行的新首孔亦只会多一份标记补偿。故以早向最小前缀、晚向全部可能负项做下界：
\[
 A_t\ge X+\sum_{e=0}^{y_0+1}P_e+\sum_{e=y_0+1}^{6}\min(0,Q_e), \tag{40.12}
\]
\[
 B_t\ge \sum_{e=1}^{y_0+1}(P_e+480-42m_e)+
             \sum_{e=y_0+1}^{6}\min(0,Q_e+480-42m_e). \tag{40.13}
\]
对应的五个单轴代值 \(y_0=0,\ldots,4\) 如下；未将这些单轴和式冒充另一多维核。

|情形|式 (40.12)|式 (40.13)|
|---|---|---|
|第六入口|\(940,630,362,478,1008\)|\(888,1392,1470,1446,1764\)|
|第七入口 \(t\ge h\)|\(1020,702,282,114,288\)|\(792,1188,1170,954,900\)|
|第七入口 \(t<h\)|\(744,180,-222,-210,216\)|\(828,1242,1098,918,1152\)|

只可能在 \(t=y_0+1<h,\ y_0=2,3\) 亏；下一层前向分别新增至少 \(618,687\)，又移除后向的可能负额，故各只有一层欠分。这里 \(z=y_0\)、\(h\ge z+2\)、\(U\ge z+1\)。\(y_0=3\) 时，共同基面扣早亏后仍有超过 \(900-48\)，可付 210。\(y_0=2,U\le5\) 时，(40.10) 至少另给 405、(40.10)+(40.11) 至少另给 558，可付 222。\(y_0=2,U=6\) 时，\(h=2\) 的基面 \(S_A,S_B=(324,828)\)，再加 \(216,-36\)，无论有无第三批都足额支付 222 和既有早亏。

**\(t>y_0,\ t>U\)。** 只有前方向。第六入口各项正；第七入口 \(t\ge h\) 时，即使用上表粗界，\(X+P_0=1200-108m\ge228\)，仅 \(y_0=4\) 的 \(e=1\) 可能亏至 \(-120\)，由此支付，**不是每项正**。第三批在 \(h=1\) 不放行；若 \(h\ge2\)，\(e=1\) 尚未越过标记，不能扣去这笔 36，故第三批各剩余项足够。第七入口 \(t<h\) 时只有 \(y_0=4\) 可能亏。此时 \(m=9\)，\(X+P_0=-96\)，而后 \(e=1,2,3\) 的前方向增量依次为 \(-39,123,285\)，故 \(U=0,1,2\) 的每层至多亏 135，其他 \(U\) 不亏。只有 \(t=5,6\) 两层可能满足 \(4<t<h\le7\)，总负额不超过 270。这里 \(z=U\)、\(h>U\)，(40.3) 的共同段 \(A_0\) 在 \(U=0,1,2\) 分别为 \(954,768,762\)，其他共同层及第三批非负（该批的 \(e\ge1\) 另加 \(480-42m_e\)）；扣 48 的早亏后仍足以支付 270。

两类欠分支付在真实 \(y_0\) 的不同值发生：第一类只在 \(y_0=2,3\)，第二类只在 \(y_0=4\)。同一外词不重复支取共同基面。其余正层全部可以按真实出现次数回加。

#### 拼接原阈值与完整依赖

共同释放的 (40.1) 现在严格整数正，仍用原组的实际恢复上限
\(3\cdot8\cdot9\cdot10+3\cdot7\cdot10+3\cdot7\cdot7\cdot10=3840\)。与 §39 的逐骨架正性拼接，按真实补全数回加得 \(\mathbf E Q_j\ge1/3840\)。原比较及 D9 外点预算给 \(\mathbf E Q_6\le112(3q_0-1)\)、\(\mathbf E Q_7\le111(3q_0-1)\)；在 \(q_0=.333334\) 下两者严格小于 \(1/3840\)。没有把局部条件概率改成已删偏序的均匀律。

显式一元/二元恒等式、整数端点和真放行分流替换第六 280、第七 1260 参数判号；不再需要这两处多维枚举证明。有独立复核的结构公式仅限此原评分和原真前驱。完整原键依然是 [固定作者 full 源 L433–605](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/certs.jsonl.txt#L433-L605) 中 **L436、455、472、476、505、509、559、560、567、569、570、573、578**，仅 L476、509、578 固定第七 \(u\) 及真实第六 \(v\)。不外推其他 B.6 入口，不计新的原覆盖、D9 目录或 §13.4，正式分级由独立流程处理。

### (41) §35 的六个 \(g=1\) 键：固定 \(u\) 真孔后的双截止纸笔替代

本节替换 [§35 的共同晚域](https://github.com/YinzhuCheng/one-third-two-thirds/blob/aa30793da924b5224a5163bea9642e949a69cbca/research/d9/D9_EARLY_PREFIXES_B6_LAST_MINIMUM_INSERTION_2026-12-16.md#L2114-L2192) 中 \(g=1\) 的两块判号。不删原提前回插、\(K<T\) 等已经解析关闭的真实分组；对于它们，沿用原文的严格 \(49\cdot .334\) 下界。以下只针对作者完整均秩编号、原律、D9 和同一固定评分，证明共同晚域的原权平均至少
\[
 \frac{82}{5}=16.4>49\cdot .334=16.366.
\]
这不是对每个条件方向的逐词比较，也不宣称其他原入口的共同晚域已关闭。

#### 真入口、实名次序和固定孔重数

实际均秩前七枚为 \((a,b,x,y,w,v,u)\)，完整掩码 \((0,0,1,0,W,7,D)\)，\(W\in\{3,5,7\}, D\in\{39,55\}\)；\(v\) 真等 \(a,b,x\)，\(u\) 真等 \(v\)。置 \(e=[w<_P u]\)、\(g=[v<_P u]=1\)，这里是偏序关系。记 \(Z\) 为实际在 \(u\) 前、与 \(y\) 不可比的七点外实名数。继续使用 (35.1)
\[
 s=24[y\prec x]+6[x\prec b]+10[w\prec y]+7[v\prec w]+4[u\prec v]+\tfrac23 Z.
\]
\(g=1\) 时 \([u\prec v]=0\)。原逆向预算不变：至多三个七点外的 \(y\)-不可比点、且均晚于 \(u\) 的原编号，因而 \(\mathbf E Z\le3q_0\)；上游假想反例给 \(\mathbf E s\le49q_0\)，\(q_0=.333334\)。

在余下的共同晚域，删 \(y,w,v,u\) 固定完整真余词。原 \(T\) 为 \(a,b,x\) 最晚秩，\(K\) 为首真 \(y\) 后继的秩（无则虚末孔）。\(3\le T<K\le7\)，\(i,j,\ell\ge T\) 分别为在 \(w,v,u\) 前的余字数，真末孔分别为 \(J,H,L\)，边界仍取 (35.2) 后的
\(J\le9+e,\ H\le10,\ L\le10+e\)。先固定真实合法的 \(\ell\)。必有 \(j\le\ell\)，同孔只允许 \(v\prec u\)。对 \(w\prec u\) 一支，\(w,v\) 的合法孔恰分别为
\[
 T\le i\le\min(J,\ell),\qquad T\le j\le\min(H,\ell).
\]
\(D(w),D(v)\) 的全部所需早实名已到齐，额外的首后继约束由真末孔保留。在 \(w,v\) 同孔时二者不可比，若又与 \(u\) 同孔则 \(u\) 后于两者，但 \(w,v\) 的两个实名序都须计入。同一固定 \(\ell\) 的 \(u\prec w\) 方向仅 \(e=0\) 可能，另计如下。

固定 \((i,j,\ell)\) 和合法三点次序，真实 \(y\) 恢复数为
\(B=K+[i<K]+[j<K]+[\ell<K]\)。
记 \(I=[v\prec w]\)。**仅在 \(w\prec u\) 一支**，\(w\) 在三点中零基位置为 \(I\)，故 \(w\prec y\) 的命中为 \(W_y=(B-1-i-I)_+\)。在 \(u\prec w\) 一支，\(w\) 是第三点，须改用 \(W_y=(B-3-i)_+\)。前两原分之和，\(T=3\) 时对 \(abx,bax,axb\) 的真共同恢复除去三份公重，得 \(P(B)=64+2B\)；\(T>3\) 仍用 §35 的下界 \(P(B)=\min(24T,48+6B)\)。由于 \(Z\ge\min(\ell,K-1)-3\)，在 \(w\prec u\) 中每份共同方向的目标净分下界为
\[
 P(B)+10(B-1-i-I)_+
  +B\{7I+\tfrac23(\min(\ell,K-1)-3)-82/5\}. \tag{41.1}
\]
固定 \(T=3\) 时，恢复分母亦除同一个三，不以某一真实早序代表全部三序。

#### \(w\prec u,\ \ell<K\)：共同早孔

记 \(A=\min(J,\ell)-T+1,\ C=\min(H,\ell)-T+1,\ m=K-T\)，\(r=i-T\)，\(R=\ell-T+1\)。此处 \(A,C\) 仅代表两个真实孔数。\(A,C\le R\le m\)，全部三点在真 \(y\) 截止前，\(B=K+3\)，\(W_y=m+2-r-I\)。实际恢复方向数是 \(AC+\min(A,C)\)。按这个数加权有
\[
 \Pr(v\prec w)\ge (A+1)/(2(R+1)),\qquad \mathbf E r\le (A-1)/2.
\]
若 \(A\le C\)，每个 \(w\) 孔有 \(C+1\) 个方向，\(v\prec w\) 概率准确为 \((A+1)/(2(C+1))\)；若 \(A>C\)，此概率至少一半，前 \(C\) 行比后面各多一个同孔方向，故早行受较大权。这些是对真实恢复方向求和；本段每方向的 \(y\) 恢复数亦相同。

(41.1) 给原分平均至少
\[
 \frac{P(B)+10(m+2)-5(A-1)}B+
 \left(7-\frac{10}{B}\right)\frac{A+1}{2(R+1)}
 +\tfrac23(T+R-4).
\]
其对 \(A\) 的斜率非负，因 \(7B-10-10(R+1)\ge7K+11-10(K-2)>0\)。放宽取 \(A=1\)。基部
\((P(B)+10(m+2))/B+\frac23(T-3)\ge72/5\)：
\(T=3\) 时为 \(12+24/B\ge14.4\)；\(T\ge4\) 时两支分别由 \(10+(14T-10)/B\) 和 \(16+(38-10T)/B+\frac23(T-3)\) 下界，均超过 14.4。其余两项至少
\((39/7)/(R+1)+\frac23(R+1)-\frac43\ge2\sqrt{26/7}-4/3>2\)。
所以这个真实组已经严格越过 \(82/5\)。

#### \(w\prec u,\ \ell\ge K\)：早早、跨折及双晚

保持 \(A,C,m,r\) 的定义。设
\[
 F_j=P(K+j)+\{\tfrac23(K-4)-82/5\}(K+j),\qquad j=0,1,2.
\]
这里 \(j\) 仅数 \(w,v\) 中早于真截止者（不再是 \(v\) 的实际孔号）。若 \(A>C\)，额外各行 \(r\ge C\) 上必 \(v\prec w\)，舍去 \(w\prec y\) 仍因 \(P(B)/B+7+\frac23(K-4)>82/5\) 逐行正：\(T\ge4\) 时 \(P(B)/B\ge96/9\)；\(T=3\) 时用 \(B\le K+2\)，\(64/(K+2)+9+\tfrac23(K-4)\) 在真 \(4\le K\le7\) 下界为 \(163/9\)。余可取 \(A=C\)。同一估计也说明早 \(v\)、晚 \(w\) 的基本贡献 \(F_1+7(K+1)>0\)。

**双早 \(A\le C\le m\)。** 此时 \(B=K+2\)。每个 \(w\) 孔恰有 \(C+1\) 方向，故总净分除 \(A\) 等于
\[
 (C+1)\left(F_2+10\left(m+1-\frac{A-1}{2}\right)\right)
       +\frac{(7K+4)(A+1)}2 .
\]
再除 \(C+1\)，对 \(A\) 的斜率 \(-5+(7K+4)/(2(C+1))\ge0\)（\(C\le K-T,\ T\ge3,\ K\le7\)），用 \(A=1,C=m\) 即得所需
\(F_2+10(m+1)+(7K+4)/(m+1)>0\)。\(T\ge4\) 时 \(F_2\ge-33.6\)，两正项至少 \(2\sqrt{390}>39\)。\(T=3\) 置 \(k=K-4\)，乘 \(30(m+1)\) 后为
\(816+162k+176\binom k2+120\binom k3>0\)。

**跨折 \(A\le m\le C\)。** 记 \(d=C-m\)。每个晚 \(v\) 孔只给 \(w\prec v\) 一序，且少一个 \(y\) 孔。真实净分除 \(A\) 为
\[
 M(A,d)=(m+1)\left(F_2+10\left(m+1-\tfrac{A-1}{2}\right)\right)
       +\tfrac{(7K+4)(A+1)}2+d\left(F_1+10\left(m-\tfrac{A-1}{2}\right)\right).
 \tag{41.5}
\]
真 \(H\le10\) 给 \(C\le11-T\)、\(0\le d\le11-K\)。式 (41.5) 对 \(d\) 仿射，零端已证；在 \(d=11-K\) 对 \(A\) 的斜率 \((7K+4)/2-5(12-T)\le0\)，故取 \(A=m\)。
\(T=3\) 时 \(k=K-4\)，
\(30M=1236-735k+610\binom k2\)，四值为 \(1236,501,376,861\)。
\(T\ge4\) 置 \(k=7-K\)，则
\[
 30F_2=-828+72k+20k^2-180[m=3],\quad
 30F_1=-576+92k+20k^2,\quad
 30F_0=-324+112k+20k^2.
\]
额外 \(-180\) **只**发生于 \(T=4,K=7,m=3\)：这时 \(B=K+2=9\) 的 \(P(B)\) 要用 \(24T\)，而非 \(48+6B\)。末端式为
\[
 30M=(m+1)(417+150m-33k+20k^2-180[m=3])
         +(4+k)(-426+150m+92k+20k^2).
\]
从 \(m=1\) 到 2，两个括号和非负外因子的增量都使式增。从 \(m=2\) 到唯一可能的 \(m=3,k=0\)，第一项由 \(3\cdot717=2151\) 到 \(4\cdot687=2748\)，第二项另增加 600，故实际扣去 180 仍不破单调。取 \(m=1\) 后得
\(30M\ge30+26k+212k^2+20k^3>0\)；放宽最小为 30，非作为必须存在的真宿主。

**双晚 \(m<A\le C\)。** 先保留已付清的 \(r<m\)，再逐行加入 \(r\ge m\)。该行 \(m\) 个早 \(v\) 孔各得 \(F_1+7(K+1)\)，\(d+1\) 个双晚方向各得 \(F_0\)，其中 \(r-m+1\) 个方向另中 \(7K\)（含同孔时 \(v\) 先的那一序）。整行净分准确为
\[
 m(F_1+7(K+1))+(d+1)F_0+7K(r-m+1).
\]
\(F_0\ge0\) 显然正；否则用 \(d=11-K,r=m\)。\(T=3\) 时乘 30 得
\(3186-1700k+820\binom k2\)，四值 \(3186,1486,606,546\)。
\(T\ge4\) 时 \(30(F_1+7(K+1))=1104-118k+20k^2>0\)，再取 \(m=1\)，得
\(30\) 倍净分至少 \(954-92k+232k^2+20k^3>0\)。
各已支付行未再次充当供体。

#### \(D=39\) 的独立 \(u\prec w\) 组

固定真 \(v,u\) 位置；本支 \(v\prec u\prec w\)，同孔只保留该方向。于是 \(I=1\) 但 \(r_w=2\)，\(W_y=(B-3-i)_+\)。\(T\ge4\) 时 \(P(B)/B\ge9.6,\ \frac23Z\ge2/3\)，加固定 7 已足；\(T=3,K\le5\) 时 \(P(B)/B\ge10\)，同样足。若 \(T=3,K=6,i<K\)，则 \(B=9,W_y=6-i\ge1\)，净分至少 \(82+10-9.4\cdot9>0\)；\(i\ge K\) 则 \(B\le8\)，也够。

\(T=3,K=7,i<K\) 时 \(B=10,W_y=7-i\ge1\)，所以净分至少 \(84+10-9.4\cdot10=0\)。若 \(i\ge K\) 则 \(B\le9\)；\(\ell\ge4\) 时真实外点奖励至少 \(2/3\)，加上 \(P(B)/B\ge64/9+2\) 和固定 7，足额。唯一可能欠分的是 \(j=\ell=3\)。此时每枚 \(i\ge7\) 的净分至多亏 \(9.4\cdot9-82=2.6\)。\(e=0\) 的真实 \(J\le9\)，晚孔至多三，故总欠不超过 **7.8**。若晚孔存在，\(i=3\) 是同一真前缀内合法孔，且实际同孔序为 \(v,u,w\)，给 \(84+40-94=30\)。这一份固定相同 \(v,u\) 的真实前导恢复结清所有晚孔，不在 \(w\prec u\) 支或另一 \((j,\ell)\) 再用。

上面两种方向的真实完整分组按原补全数相加，在共同晚域得到 \(\mathbf E s\ge82/5\)。然后用 §35 的原提前和其他纸笔分流的严格 \(>.334\cdot49\) 下界将完整原律接回；与 \(49q_0\) 矛盾。

#### 真校准、边界和原键

**L490 同孔不能拆签。** 真裸头 \((0,0,1,0,3,7,55)\) 的七个绝对秩分子为 \((88,120,192,224,264,296,384)\)，严格递增，最大不可比度 6。删四点的三种真实 \(a,b,x\) 首序给 \(T=3,K=4\)，共同晚域中三枚同孔。两合法序 \(w,v,u\) 与 \(v,w,u\) 各 \(21\) 词，原分分别 \(324,441\)，\(yx,xb,wy,vw\) 命中分别 \((8,7,9,0)\) 与 \((8,7,6,21)\)。第一组 \(324<49q_0\cdot21\)，真合计 42 词、765 分却过 \(49\cdot.334\)。另有 14 词早 \(w\)、272 分，**全原律 56 词、1037 分**。七点是本入口裸头的最小规模；不把一个负方向称成整组反例。

**L586 固定 \(u\) 的边界在 \(g=0\)。** 完整真模型 \((0,0,1,0,7,7,23,8,23,39,119)\)，\(w<_P u,\ v\parallel u\)，最大不可比度 9，真实均秩严格递增（秩分子 \(10560,15840,21120,26400,35244,39996,50688,52800,57222,59598,66132\)）。全 \(6600\) 词的三倍原分为 \(396345\)。固定三早序的同一外尾 \(9,10,11,8\) 得 \(T=3,K=7,J=3,H=4,L=5\)；\(\ell=3,4,5\) 的原词数为 \(120,120,90\)，三倍原分 \(6444,6324,4788\)（减 \(53N\) 后为 \(84,-36,18\)）。\(\ell=4\) 的 \(6324<3\cdot53q_0\cdot120\)，即使三首序合并仍不能逐末孔判正；真合计 330 词、17556 分，没有全律反例。这里 \(v\) 可能在 \(u\) 之后，故固定 \(\ell\) 时不再是本节 \(j\le\ell\) 的双前缀。两真模型均另以完整极小元递推核对，不承担上述证明。

**完整范围。** 作者原 [full 源 L433–605](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/certs.jsonl.txt#L433-L605) 的 blob `5bfa5b7fcad59cbd295950f3f9a9942fad8c81ae`，键仍是 §35 的 \((3,4,(0,0,1,0,W,7,D))\)：

| \(W\) | \(D=39\) | \(D=55\) |
|---:|---:|---:|
|3|L488|L490|
|5|L521|L523|
|7|L588|L590|

这六键的完整续接沿用 §35 上游，只撤共同晚域 \((e,g)=(0,1),(1,1)\) 的 \(1782+1973=3755\) 个参数检查。其他八个 \(g=0\) 原键的原核 \((0,0),(1,0)\) 不受影响；L586 只作边界反控。没有新增原覆盖，不改目录、§13.4、权威索引或正式统计。

### (42) §35 的五个 \(e=1,g=0\) 原键：固定 \(w\) 真孔，再按连续前缀恢复 \(u\)

保持 §35 的原均秩/D9 假设、作者原逆向预算 \(q_0=.333334\)，以及同一原评分
\[
s=24[y\prec x]+6[x\prec b]+10[w\prec y]+7[v\prec w]+4[u\prec v]+\tfrac23 Z ,
\]
其中 \(Z\) 为七点外、与 \(y\) 真不可比且早于 \(u\) 的实际实名数；原逆向总预算 \(53q_0\) 不变。本节只替换 §35 的 \(e=1,g=0\) **共同晚段**（\(w<_P u,\ v\not<_P u\)）的 **1,782** 个截止检查，原总核为 7,871。提前恢复、\(K<T\) 和上游 A.6／原逆向预算一律沿用 [§35](https://github.com/YinzhuCheng/one-third-two-thirds/blob/361bb6acc79d6e485e42f791c2fe429d8e9260f1/research/d9/D9_EARLY_PREFIXES_B6_LAST_MINIMUM_INSERTION_2026-12-16.md#L2114-L2192)，不改原末端门。对 \(D=19\) 的 \(u\) 不等 \(x\)，对 \(D=21\) 的 \(u\) 不等 \(b\)；它们只在这个晚段与 \(D=23\) 共公式，绝不籍此补前驱或截去提前词。独审已核真同孔与下述一元端点。这不是三个 \(e=g=0\) 键的反向证明。

#### 原权、三个连续段与唯一修正

删 \(y,w,v,u\)，固定实际剩余完整词；\(T\) 是 \(a,b,x\) 最晚到齐位置，\(K\) 是留存词首个真实 \(y\) 后继的位置（若无，用虚末，仍按 §35 的真末端预算）。三枚恢复标记皆在 \(T\) 后，且 \(3\le T<K\le7\)。令 \(J,H,L\) 是 \(w,v,u\) 的真末孔，记
\[
m=K-T,\quad(\alpha,\beta,\gamma)=(J-T+1,H-T+1,L-T+1),\quad
\alpha\le\gamma\le11-T,\quad \beta\le10-T .
\]
前三标记的支付以三倍分为单位，保留原 \(B\) 个真实 \(y\) 孔：
\[
P_T(B)=
\begin{cases}192+6B,&T=3,\\ \min(72T,144+18B),&T>3.\end{cases}
\]
\(T=3\) 的合法首序 \(abx,bax,axb\) 必合计，必要时把**分子、计数**同除公因数三。以下目标价 \(\lambda=425/8>3\cdot53\cdot.334\)。所有余量意指三倍原分减 \(\lambda\) 倍原计数。

以 1 为共同晚孔起点，固定 \(w\) 的真孔 \(i\le\alpha\)，则 \(u\) 有连续局部前缀 \(t=1,\ldots,n\)，其中
\[
n=\gamma-i+1,\quad M=12-T-i,\quad n\le M .
\]
第一孔就是同原孔内 \(w\prec u\)，同时须保持 \(v\) 的全部真相对位置。先看 \(i\le m,\ \beta\ge m\)。设 \(p=m+1-i,\ d=\beta-m,\ D_0=10-K,\ M=p+D_0+1,\ A=K+1,\ B_1=K+2,\ C=K+3\)，\(0\le d\le D_0\)。定义
\[
\begin{aligned}
F(z)&=P_T(z)+[2(K-4)-\lambda]z+30(z-A+p),\\
H_0&=(m+1)F(B_1)+i(21B_1-30)+dF(A),\\
R_0&=(m+2)F(C)+i(21C-30)+dF(B_1)+12(C+dB_1),\\
J_0&=2[(m+2)C+dB_1]-12C.
\end{aligned}
\]
固定第 \(t\) 个真实 \(u\) 孔，恢复 \(v,y\) 的原整数余量有以下逐孔下界：
\[
h_t=\begin{cases}
R_0-J_0(p-t),&t\le p,\\
H_0+F(A)+12(p+d-t+1)A,&p<t\le p+d,\\
H_0,&t>p+d .
\end{cases} \tag{42.1}
\]
这里 \(i\) 个 \(v\) 位置在 \(w\) 前、\(p+d\) 个在其后；当 \(u,v\) 同孔两种合法顺序各归一次。第一段每后移一孔，\(Z\) 的下界增加一，同时少一个 \(u\prec v\) 的真位置；第二段 \(u\) 已越过 \(y\) 的截止，只少 \(u\prec v\) 恢复；第三段越过 \(v\) 的截止，余量恒定。尤其 \(i(21z-30)\) 不可只取 \(21z\)：\(v\prec w\) 取得七分比较，同时 \(w\prec y\) 少一真位置。所有量直接用 §35 的 \(B,H_{yx},H_{wy}\) 原恢复式，未对同孔给等权概率。

记
\[
S=p\left(R_0-\tfrac{p-1}{2}J_0\right),\quad Q=S+dH_0+dF(A)+6d(d+1)A,\quad
N_i=Q+(M-p-d)H_0,\quad E=S/p-H_0 .
\]
这里 \(N_i\) **不是词数**，而是把局部前缀放到最大 \(M\) 时的余量下界；可为负。分段等差、凹二次部分和及常尾说明，前缀均值的候选最小处只有 \(h_1,\ S/p,\ Q/(p+d),\ N_i/M\)。比较式是
\[
\begin{aligned}
Q-(p+d)H_0&=pE+d[F(A)+6(d+1)A],\\
G_p:=MS/p-N_i&=(D_0+1)E-d[F(A)+6(d+1)A],\\
G_1:=Mh_1-N_i&=G_p-M(p-1)J_0/2.
\end{aligned}\tag{42.2}
\]
对固定 \(T,m\)，\(E\) 在各 \(p,d\) 方向分别仿射，\(G_p\) 在 \(d\) 凹、在 \(p\) 仿射。可复算端点下界（同一 \(K\) 下取合法 \(T\) 的共同下界）：

| \(K\) | \(E\) 在 \(d=0\) | \(\Delta_d E\) | \(F(A)+12A\) | \(G_p(D_0)\) | \(G_1(D_0)\) 的 \(p\) 端点最低 |
|---:|---:|---:|---:|---:|---:|
|4|22.875|54.875|46.375|1286.625|1286.625|
|5|13.625|61.875|23.25|1101.75|949.75|
|6|12.375|66.875|4.125|818.875|450.875|
|7|19.125|69.875|−11|498|−150|

在 \(d=0\)，按 \(K=4,5,6,7\) 的 \(p\) 端点两式各自共同最低分别是 \(160.125,81.75,61.875,76.5\)。\(J_0\le0\) 时直接取 \(G_p\) 的保证；否则 \(G_1\) 对 \(p\) 凹，且对 \(d\) 凹，在 \(J_0=0\) 的分界又恰等于 \(G_p\)。第一、二式严格正，第三式只需一个修正：\((T,m,i,d)=(3,4,1,3)\) 时 \(G_1=-150\)，排除该唯一角后其相邻端 \((p,d)=(3,3),(4,2)\) 分别**恰**为 \(282,57.5\)，用两个余整数矩形的凹端点比较。于是对每个实际 \(u\) 前缀，
\[
L_i=N_i-150[(T,m,i,d)=(3,4,1,3)],\qquad
\sum_{t=1}^{n}h_t\ge \rho_i L_i,\quad
\rho_i=\frac{\gamma-i+1}{12-T-i}. \tag{42.3}
\]
允许单孔、甚至 \(L_i\) 为负。在**同一个**完整真词及实际 \(\gamma\) 下，\(\rho_i>0\) 且非增，因为 \(11-T\ge\gamma\)。只要 \(L_i\) 的每个真实前缀和严格正，就用离散分部求和得真合计严格正：没有给不同 \(w\) 孔等权，也不跨 \(\gamma\) 借分。

#### 前缀支付、越过 \(y\) 的实孔及短边界

对于 \(i\le m,T=3\)，未扣 150 时，前缀和的系数按 \(1,d,d^2\) 为（从式 (42.1)–(42.2) 求和）：

| \(m\) | 前缀长度 | 常数 | 一次 | 二次 |
|---:|---:|---:|---:|---:|
|1|1|298.875|−37.75|30|
|2|1|200.25|−9|36|
|2|2|510.5|−294.125|72|
|3|1|193.125|63.75|42|
|3|2|421.875|−143.5|84|
|3|3|686.25|−577.75|126|
|4|1|331.5|174.5|48|
|4|2|634.5|83.125|96|
|4|3|909|−232.125|144|
|4|4|1155|−729.25|192|

配方均严格正；\(m=3\) 全前缀的连续下界仍为 \(193199/8064>23\)，\(m=4\) 四行均 \(>150\)，故可扣唯一真实修正。\(T\ge4\) 时每个 \(N_i\) 已严格正，按 \(K=5,6,7\) 分别下界 \(508.5-81.125d+36d^2,\ 368.625-170.25d+42d^2,\ 299.25-215.125d+48d^2\)，仍只用一元配方。

若 \(i>m,\beta\ge i\)，令 \(q=\beta-i+1,\ M=12-T-i,\ D(z)=P_T(z)+[2(K-4)-\lambda]z,\ C(z)=D(z)+21z\)。\(v\) 在 \(w\) 前有 \(i\) 个位置，分出 \(m\) 个在 \(y\) 首后继前；在 \(w\) 后有 \(q\) 个位置。这里 \(w\prec y\) 无中，\(Z\ge K-4\)。用 \(P(n,q)=\sum_{j=1}^{q}\min(n,j)\) 保留所有真实同孔恢复，则除以真实 \(n\) 后的余量至少
\[
(i-m)C(K)+mC(K+1)+D(K)\left(q+\frac{\min(n,q)}n\right)+12K\frac{P(n,q)}n .
\]
\(P(n,q)/n\) 随 \(n\) 不增；\(q\le M\)。故再下界为
\[
B_i(q)=(i-m)C(K)+mC(K+1)+\min(0,D(K))(q+1)+\frac{6Kq(q+1)}M. \tag{42.4}
\]
固定 \(q\) 时，\(i\) 增大使 \(C(K)>0\) 及末项均不减。将首个 \(i=m+1\) 的各二次式配方，只有 \((T,m)=(3,3),(3,4)\) 可欠；再到 \(i=m+2\)，两种最低分别 \(>70,>10\)。所以只需将第一枚过 \(y\) 截止的真实 \(w\) 孔接入前缀，\(q=d\)，以**同一** \(\rho_{m+1}\) 对应 \(M B_{m+1}(d)\) 记账。本段若没有这个实孔，则不借用它。两种合并后的未扣修正二次式为
\[
1205.625-875.5d+162d^2,\qquad 1472-1070.75d+234d^2 .
\]
独审核得连续最低值分别为 \(58979/2592>0,\ 3700583/14976>150\)。这用尽本层唯一跨截点支付，不需要为剩余实际 \(w\) 孔重新分摊。

还须保留两种真短截止，不能插入不存在的 \(v\) 孔：

1. \(i>\beta\)：\(v\prec w\) 恒真。若 \(i\le m\)，以 \(p=m+1-i\)，\(w\prec y\) 至少 \(p\) 个位置、\(Z\ge K-3-p,\ B\le K+3\)，三倍均分至少 \(192/(K+3)+27+30p/(K+3)+2(K-3-p)>425/8\)。若 \(i>m\)，改用 \(B\le K+1\)，下界 \(192/(K+1)+27+2(K-4)>425/8\)。
2. \(\beta<m,\ i\le\beta\)：令 \(q=\beta+1-i<p=m+1-i\)，仍用 \(F,B_1,C\)。\(u\) 的真实三段 \(1\ldots q,\ q+1\ldots p,\ >p\) 分别为差 \(2(\beta-4)C\le0\) 的等差段、递增段、常段。依次用整段均值、首项、常值，下界为
\[
\begin{aligned}
&(\beta+2)[F(C)-2C(m-\beta)]+i(21C-30)+12C+(4-\beta)C(q-1),\\
&(\beta+1)[F(C)-2C(m-\beta-1)]+i(21C-30),\\
&(\beta+1)F(B_1)+i(21B_1-30).
\end{aligned}
\]
各式对 \(i\) 仿射，取 \(i=1,\beta\)；在 \(1\le\beta<m\le4\) 的短真实端点最低分别 \(2.25,2.25,39\)，所以任何保留实前缀均正。

这些是同一真实删后词的互斥恢复，独立验过同孔增量、唯一 150 修正及首过 \(y\) 的比例。共同晚段按原律得到 \(\mathbf E(3s)>425/8\)；提前及 \(K<T\) 保持 §35 的严格旧界，于完整原律按原补全数相加即得 \(\mathbf E s>53\cdot .334>53q_0\)。不再需要针对本支的 1,782 重截止检查，只使用明列的低次恒等式和端点算术。

#### 真校准与源范围

旧 §35 同一最紧安全归一组 \((T,K,J,H,L)=(3,6,5,7,10)\) 有 \(N=1098\)、三倍分 58366，减 \((425/8)N\) 仍余 \(139/4\)。它是旧安全域校准，不把形式参数声称为实际反例。

十五点真模型完整掩码 \((0,0,1,0,7,7,23,31,127,159,383,671,1407,2751,5503)\)，最大不可比度 6，真实秩和 \((15308,22962,30616,35496,48780,63864,71316,74520,93852,95454,109833,116388,125814,137322,141795)\) 严格递增。固定删后实际尾序 \(8,10,12,14,9,11,13,15\)，合并真实三首序 \(abx,bax,axb\)；按 \(u\) 前实际外点数 \(0,1,2,3,4\) 得原计数 \((117,96,96,96,81)\)，三倍原分 \((6759,5580,5400,5220,4284)\)。末孔 \(4284<3\cdot53q_0\cdot81\)，但此同一真尾合计 \(486\) 词、三倍分 \(27243>3\cdot53\cdot.334\cdot486\)。全模型为 \(9861\) 词、三倍原分 \(556254\)；完整极小元计数另复得这些原数。这里有 \(w<_Pu\) 却无 \(v<_P u\)，只反驳逐个 \(u\) 末孔判正，不反驳同一完整原评分。

[作者冻结 full 原行 L433–605](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/certs.jsonl.txt#L433-L605) 的 blob \(\texttt{5bfa5b7fcad59cbd295950f3f9a9942fad8c81ae}\)，完整 \((t,m_{\rm source},D_{\rm full})\) 为 \((3,4,(0,0,1,0,W,7,D))\)。逐条锁定且恰为 §35 中的 \(e=1,g=0\)：

| \(W\) | \(D\) | 作者原一基行 |
|---:|---:|---:|
|3|19|484|
|3|23|485|
|5|21|517|
|5|23|518|
|7|23|586|

本节只替代以上五个**已覆盖**原键的 1,782/7,871 项共同晚段检查，旧通用证明与历史不删。另三个 \(e=g=0\) 原键及其反向恢复不在本节。没有新增原覆盖，不改 D9 原目录、§13.4、索引或正式统计。

### (43) §35 最后三键：独立三点的两个真实有序域，撤共同晚段旧核

[作者冻结 full 原行 L433–605](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/minima/certs.jsonl.txt#L433-L605)，blob \(\texttt{5bfa5b7fcad59cbd295950f3f9a9942fad8c81ae}\)。在 \((t,m_{\rm source})=(3,4)\) 中逐条复核：\((a,b,x,y,w,v,u)=(1,\ldots,7)\) 的完整前驱为 \((0,0,1,0,W,7,7)\)，且 \(W=3,5,7\) 恰对应 L477、L510、L579。这三个已覆盖原键的 \(e=g=0\)，即 \(w,v,u\) 三枚实际不可比；它们不是 §42 的五个 \(e=1,g=0\) 原键。

两半均已独审，替换的是 §35 中这一支的 **2,334/7,871** 个共同晚段参数检查，亦不依赖中间提议的 1,012 个有理极化系数。仍用原 \(q_0=.333334\)、真均秩和 D9 假设、§35.1 的原评分 \(s\) 及 \(53q_0\) 上界。不改提前分组、\(K<T\)、真首序合并、末端门、上游 A.6／逆向预算。以下只处理同一真实删后词的 \(3\le T<K\le7,\ w,v,u\) 均在 \(T\) 后恢复。按**原扩张次序**拆成 \(w\prec u\) 与 \(u\prec w\)，不漏词、不重计。使用 \(\lambda=425/8>3\cdot53\cdot.334\)，余量单位统一为 \(3s-\lambda\)；\(T=3\) 仍按真实 \(abx,bax,axb\) 合计，若约共同重数三，分子和计数同约。

#### 前向 \(w\prec u\)：合法词集确实不变的真收紧

给 \(P\) 补唯一生成边 \(w<_P u\)，取传递闭包为 \(P'\)。因 \(D_P(w)\subseteq\{a,b,x\}=D_P(u)\)，新的真关系只能是 \(w<_{{P'}}u\) 或 \(w<_{{P'}}z\)（\(z\) 为真 \(u\) 后继，且该关系原来未成立）；没有新的 \(y\) 关系。于是 \(P'\) 的扩张恰为 \(P\) 中 \(w\prec u\) 的真实词，\(Z\) 与每个原评分指标逐词不变。\(P'\) 仍 D9，删掉 \(y,w,v,u\) 后的同一真留存词、\(T,K,H,L\) 均未变；\(w\) 的真截止正变为 \(J'=\min(J,L)\)。若无相应后继仍用原虚末，局部坐标即 \(\alpha'=\min(\alpha,\gamma)\)。这是 \(w\prec u\) 组本来就受的右端；同孔只保留合法 \(w,u\) 相对次序。可直接用 §42 的**共同晚段计数引理**，不继承它的五个原键身份，更不假设 \(P'\) 的原均秩编号或原概率预算不变。提前门仍在 \(P\) 用 §35 处理。

真校准：完整掩码 \((0,0,1,0,7,7,7,71,207)\) 收紧为 \((0,0,1,0,7,7,23,87,223)\)。实际 \((T,K,J,H,L)=(3,5,5,5,3)\)，收紧后 \(J'=3\)。固定删后尾 \(8,9\)，合三个原首序，原 \(w\prec u\) 与 \(P'\) 均恰 117 词、三倍分 6534。这只核真词与评分接口，不用它声称均秩次序保持；完整极小元递推两侧独立复得。

#### 反向 \(u\prec w\)：同孔三序、早孔与晚孔的原余量

沿用 §35 的 \(J,H,L\) 真末孔，记 \(m=K-T,\ (\alpha,\beta,\gamma)=(J-T+1,H-T+1,L-T+1)\)，均为真正的局部晚孔，\(1\le\alpha,\beta,\gamma\le10-T\)。固定 \(u\) 孔 \(i\le\min(\alpha,\gamma)\)，晚 \(w\) 的真实长度 \(n=\alpha-i+1\) 含同孔的 \(uw\) 序。三种恢复次序
\[
vuw,\quad uvw,\quad uwv
\]
的根部比较三倍分依次为 \(21,33,12\)，中间一类同时命中。\(B\) 为真实 \(y\) 恢复数，前三倍支付仍用 §35、§42 的 \(P_T(B)\ge192+6B\)（此域 \(4\le B\le10\)）。所有下面的拆分是同一原评分的余量，不改变任一词的真正权重。

**已越过 \(y\)，\(i>m\)。** 这里 \(w\prec y\) 无命中，\(Z\ge K-4\)。设
\[
D(z)=192+[6+2(K-4)+12-\lambda]z,\quad C(z)=D(z)+9z,\quad
P(r,s)=\sum_{j=1}^{s}\min(r,j).
\]
若 \(\beta<i\)，只有前置 \(v\)，\(C(K),C(K+1)>0\)。否则 \(q=\beta-i+1\le10-K\)，\(v\) 的 \(i\) 个前置真实孔中恰 \(m\) 个在 \(y\) 截止前，随后 \(q\) 孔与 \(w\) 共首孔。余量除以 \(n\) 至少为
\[
mC(K+1)+(i-m)C(K)+D(K)\left(q+\frac{\min(n,q)}{n}\right)
+21K\frac{P(q,n)}n .
\]
其中 \(P(q,n)\ge n\)，故代入 \(K=4,5,6,7\) 的统一下界依次为 \(232.875,223.625,222.375,181.625\)（用 \(C(K+1)+C(K)+(11-K)\min(0,D(K))+21K\)）。

**尚未越过 \(y\)，\(i\le m\)。** 令 \(p=m+1-i,\ h=10-K\)，则 \(1\le p\le K-3,\ n\le p+h,\ i\le K-2-p\)。这里 \(Z\ge K-p-3\)。另设
\[
A=K+1,\quad B_1=K+2,\quad C_1=K+3,\qquad
D_1(z)=192+(2K-2p-41.125)z .
\]
\(D_1\) 已含 \(u\prec v\) 十二分；前置 \(v\) 改为 \(v\prec w\) 二十一分，故加 \(9z\)。写 \(X=D_1(A),Y_0=D_1(B_1),Z_0=D_1(C_1)\)，与原不可比点计数 \(Z\) 区分。令
\[
R_n=Z_0+30p-15(n-1),\qquad r=R_p+9C_1.
\]
在 \(n\le p\) 的早 \(w\) 前缀，每份前置 \(v\) 的均分至少 \(r\)；仿射端点 \(p=1,K-3\) 对四个 \(K\) 给 \(39.125,28,16.875,5.75>0\)。

若 \(\beta\ge i\)，令 \(q=\beta-i+1,\ s_0=\min(p,q),\ r_0=\min(n,s_0)\)。保留**一份**前置 \(v\) 及所有后置 \(v\)，在 \(n\le p\) 的余量除以 \(n\) 至少
\[
\begin{aligned}
f(n,q)={}&(s_0+1)R_n+9C_1
+\frac{r_0R_{r_0}+30P(n,s_0)+21C_1P(s_0,n)}{n}\\
&+(q-s_0)(R_n+Y_0-Z_0).
\end{aligned} \tag{43.4}
\]
\(r_0R_{r_0}\) 是 \(v,w\) 同原孔的另一个真实次序；两个 \(P\) 项各记 \(w\prec v\) 的新增 \(w\prec y\) 位置与 \(u\prec v\prec w\) 的双命中额外二十一分，并非同一位置的重复支付。保留最后一行后 \(q>p\) 的晚 \(v\) 恢复也齐全。

- \(n\le q\le p\) 时，式 (43.4) 化为 \((q+2)R_n+9C_1+30q-15(n-1)+10.5C_1(n+1)\)，对 \(n\) 仿射。\(q\le n\le p\) 时，\(nf(n,q)\) 化为 \((q+1)nR_n+9C_1n+qR_q+15q(q+1)+10.5C_1q(2n-q+1)\)，对 \(q\) 凹。沿边 \(f(1,q),nf(n,1),f(n,n)\) 分别仿射、凹、凹，故只须四角。四角 \((1,1),(p,1),(1,p),(p,p)\) 的值分别为 \(3R_1+30+30C_1,\ 2r+12C_1+(R_1+30)/p,\ (p+2)r+15(p+2)(p-1)+30p+(12-9p)C_1,\ (p+2)r+(p+1)(15+1.5C_1)\)，均严格正（第三式 \(p\ge2\) 用 \(C_1\le10\)）。
- \(q\ge p\) 时对 \(q\) 仿射，新增端点 \(q=p+h\)；此时对 \(n\) 的斜率 \(-15(p+3+h)+10.5C_1\le0\)，只取 \(n=p\)。所得 \((p+2+h)r+(p+1)(15+1.5C_1)+h(41.125-2K+2p-9C_1)\) 对 \(p\) 凹或只有一个实际端点，四个 \(K\) 最低依次 \(235.875,91.625,17.625,1.875>0\)。

在 \(\beta\ge i\) 时再增加 \(n>p\) 的晚 \(w\) 孔。置 \(Y_-=Y_0+9B_1,\ Y_+=Y_0+21B_1\)。若 \(q\le p\)，新增分 \(iY_-+qY_+\) 正，因为 \(Y_+\ge64.875,\ i\min(0,Y_-)\ge-50.25\)。若 \(q>p\)，最多 \(h+1\) 个晚 \(v\) 恢复可欠（含与新增 \(w\) 的真实同孔另序），其中至少一份晚 \(v\) 允许 \(v\prec w\)，所以新增分有下界
\[
iY_-+pY_++(h+1)\min(0,X)+21A . \tag{43.5}
\]
以 \(i\le K-2-p\) 下估前两项为 \(\min\{pY_+,(K-2)Y_-+12pB_1\}\)，此较小值对 \(p\) 凹；整个下界仍凹。四个 \(K\) 的端点下界恰 \(212.25,192.625,97.625,28.375>0\)。所以有后置 \(v\) 真实恢复的每个 \(u\) 孔均独立正。

#### 唯一亏孔只支付一次

若 \(\beta<i\le m\)，\(v\) 必在 \(u\) 前，固定每一枚允许的前置 \(v\) 位置给相同下界。\(n\le p\) 时 \(n(R_n+9C_1)>0\)；否则有
\[
p r+(n-p)Y_-,\qquad n-p=\alpha-m\le h,\quad p\le K-4.
\]
\(K=5,p=1\) 时 \(Y_->0\)；\(K=6\) 唯一负值 \(Y_-=-1\) 在 \(p=2\)，其 \(pr=39.75\) 足付。\(K=7,p=1,2,3\) 的 \((Y_-,pr)\) 为 \((10.875,20.75),(-7.125,31.5),(-25.125,32.25)\)。唯一可能亏时 \(p=3,\alpha-m\ge2\)，即 \(T=3,m=4,i=2,\beta=1\)。此处仅一前置 \(v\) 恢复，真实负余量在 \(\alpha=6,7\) 分别 \(-18,-43.125\)。

同一真实删后词如有 \(u\) 第二孔，必有第一孔。第一孔 \(p=4,q=1\)，其头四个 \(w\) 孔按 (43.4) 有 \(4f(4,1)=516.75\)，晚 \(w\) 孔已各自非负。故前一真孔只给这一后一真孔一次支付，最少仍余 \(473.625\)；没有向别的删后词、前向组或归一化概率借分。每个实际非空 \(u\) 前缀均严格正。

十点真校准 \((0,0,1,0,7,7,7,23,55,159)\) 完整原律为 1326 词、三倍原分 73992，实际均秩严格递增（秩和 \(1984,2976,3968,6156,6804,8037,9525,9558,11610,12312\)）。在同一删后外段 \(8,9,10\) 合并三首序，固定删 \(y\) 后的 \(v,u,w,8,9,10\)、\(u,w,v,8,9,10\)、\(u,w,8,v,9,10\)、\(u,v,w,8,9,10\) 四组各 27 词；三倍原分 \(1575,1422,1422,1899\)，所以乘八的整数余量 \(1125,-99,-99,3717\)，合 \(4644\)。各表行及两个真模型均另以原理想计数复得，负行只否证逐实名次序判正，不否证共同晚段。原安全盒 \(T=3,K=7,J=6,H=9,L=3\) 的反向校准为 \(348\) 词、三倍分 \(18636\)、乘八余 \(1188\)，只作接口校验，不声称物理最小。

由两个已签有序域覆盖全共同晚段，且保留原提前、末端门及上游证明，§35 最后三键不再依赖它们的 2,334 项旧检查；§41、§42 与本节恰覆盖 §35 原共同晚段各支的 \(3755+1782+2334=7871\) 个检查的替代范围。固定短算术仍可手工复核；无新增原键，无目录、§13.4 或正式等级／统计改动。
