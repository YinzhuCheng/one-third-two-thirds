# 13. 带标记的理想路径代数、菱形旋度与固定比较

2026-12-25。真实偏序、组合几何与概率比较的接口。以下一般恒等式独立于宽度和不可比度；普通 Hibi 关系与已知 incidence algebra 并不因此被宣称为新代数。真正保留的是实际标记生成元与真实局部菱形的价格。

## I1. 真实标记路径代数

P 为有限偏序，J(P) 为实际下理想格。每条从 ∅ 到 P 的饱和路径逐个加名，等价于一条真实线扩张。固定任意反对称实矩阵 F_{xy}=-F_{yx}，令原命名比较价格 A_F(L)=∑_{i<j} F_{x_i,x_j}。定义 F(A,B)=∑_{x∈A,y∈B}F_{xy}。

对 I⊆J 的形式矩阵单位 E_{I,J}，定义
E_{I,J}⋆E_{J,K}=exp(θ F(J\I,K\J)) E_{I,K}，
不匹配下标时乘积为0。关联律来自三块之间的全部横向对在任意括号顺序均被计一次。令 T 是所有真实覆盖单位之和；T^{⋆|P|} 的 E_{∅,P} 系数恰为
Z_P(θ;F)=∑_{L}exp(θA_F(L))。
因此 Z_P(0)=e(P)，∂θ log Z_P(0)=E A_F；高阶导数是实际累积量。形式多变量标记可替代指数。

任意固定秩 k，前缀下理想唯一，故真实精确卷积
Z_P(θ;F)=∑_{I∈J(P), |I|=k} exp(θ F(I,P\I)) Z_{P[I]}(θ;F) Z_{P[P\I]}(θ;F)。
这是带标记的理想秩多项式接口，并非把原概率改成对理想均匀抽样。

**规范变换。** g(I,J)=exp(θ F(I,J\I))，扭曲因子=g(I,J)g(J,K)/g(I,K)。因此 E_{I,J}↦g(I,J)E_{I,J}^{ordinary} 给普通 incidence algebra 的同构。没有宣称新环不同构于旧环；比较信息在带标记覆盖生成元，而非抽象环的同构类型。普通 Hibi 关系 X_I X_J=X_{I∩J} X_{I∪J} 保留真实菱形结构，但本身不区分插入顺序。

## I2. 固定比较价格的局部—全局充要条件

给定理想覆盖 I→I+x 的任意实际边价 c(I,x)，沿饱和路径积分。若实际不可比 x,y 均可在 I 后添加，定义菱形旋度
κ_c(I;x,y)=c(I,x)+c(I+x,y)−c(I,y)−c(I+y,x)。

固定比较价格的边价 c_F(I,x)=∑_{z∈I}F_{zx}，其旋度恰为2F_xy，与周围下理想无关。

定理：存在反对称 F 和下理想势函数 φ，使 c(I,x)=c_F(I,x)+φ(I+x)−φ(I)，**当且仅当**所有实际菱形的 κ 只依赖实际不可比名 x,y，而不依赖其所在 I。

必要性由势差相消。充分性：给每个不可比对取 F_xy=κ(x,y)/2，其他对取0；每个实际不可比对至少有一个共同可用下理想（其严格下集并集）。残余 c−c_F 的菱形旋度为0。在任何实际下理想 J 内，两条真实线扩张可由相邻不可比名交换互达：把目标首名向前移动，再在后缀归纳。于是残余积分从 ∅ 至 J 与路径无关，定义为 φ(J)，立即得到每条覆盖边的势差。

因此决定某种加性状态路径能否化成同一全局固定比较价格，不需检验所有全路径——只需判断真实局部菱形旋度对同一实名对是否保持不变。可比对从来不交换，确定性费用可并入端点势。对完整反对称矩阵的梯度成分 F_xy=d_y−d_x，
A_F(L)=∑_{k=1}^n (2k−n−1)d_{x_k}，
即真实秩统计量。离散 Hodge 的势差在这里正好对应秩的线性价格，循环成分留下顺序敏感标记。

## I3. 近似判定：局部旋度振幅控制实际路径误差

对实际不可比 xy 的 κ 在所有共同可用 I 上取 min a_xy、max b_xy。令 F_xy=(a_xy+b_xy)/4，ε_xy=(b_xy−a_xy)/2，对偶方向按反对称定义。残余边价在每个真实 xy 菱形上的旋度绝对值≤ε_xy。

任意真实线扩张 L,L′，记 D(L,L′) 为其顺序不同的实际不可比名对。通过逐个移动目标首名的真实合法相邻交换，每个 D 中的对恰交换一次，不交换其他对。因此残余路径价格 R 满足
|R(L)−R(L′)|≤∑_{xy∈D(L,L′)} ε_xy。

若 Δ_ε 为实际线扩张图的加权 Kendall 直径（≤∑_{xy incomparable}ε_xy），取 c0 为残余路径价格极值的中点，则
|C(L)−A_F(L)−c0|≤Δ_ε/2，
任何实际线扩张分布的期望也有同一误差界。旋度振幅为0时恢复 I2。逐对取中心只保证局部最坏旋度最小，不断言实际全局路径误差已最优。这个定理可用于量化一个额外依赖路径状态的分数距离原固定比较分数有多远；要排除反例仍需定量控制真实 ε 和直径，且只有真实固定的比较方向可用于全局强反设。


## I4. Gibbs 比较律的锐相邻块 Hessian 界

为每个实际不可比对 e 固定方向，记真实线扩张符号 σ_e=±1，定义 π_η(L)=exp(η·σ)/Z(η)。于是 ∇log Z=E_η σ，Hess log Z=Cov_η σ。对任一固定系数方向 G，

Var_η(G·σ)≥(1/2)∑_e G_e² Pr_η(e 实际相邻) sech²η_e。

证明：将真实位置分成(1,2),(3,4),…，固定每块的实际无序成员与单点。跨块原比较全部固定，每个不可比双名块的两种内部顺序均真实合法，独立内部 Gibbs 符号方差为 sech²η_e。条件方差及全方差得到该匹配的下界。再取错位匹配(2,3),(4,5),…；平均后所有真实相邻位置恰一次。1/2 普适锐：三实际反链在 η=0 的三环方向上，分数为±1，方差1，而三对各相邻概率2/3，等号。

每一实际不可比对都能在某真实扩张中相邻（先扩它们实际严格下集的并，再连续加入两名），且相邻交换只变此坐标。因此任意有限 η 的 Hessian 在不可比坐标中正定，真实比较多面体 K=conv{σ(L)} 满维。任一内部均值 m，凸函数 log Z−η·m 由 m 的内球半径给出 coercivity，唯一最小点满足均值方程；反向有限 η 的正权混合必在内部。由 Hessian 正定均值—价格映射光滑可逆。相对熵恒等式给同均值的唯一最大熵分布 π_η。边界目标则不保证有限 η。若 ||η||_1≤R，相对均匀律的真实密度比≥e^(−2R)，故 Hessian≥(e^(−2R)sech²R/2) diag(Pr_0(e adjacent))。这为真实比较判定空间给固定的局部曲率度量。

## I5. 真相邻块收缩：度不增及精确标记分区比

将实际不可比 x,y 合并为 b，对旧比较取传递闭包得到 Q：若产生新环，提升一条经 b 的简单环会在旧 P 中给 x,y 比较或旧环，矛盾。Q 的每条真实线扩张恰对应 P 中 x,y 相邻的两条顺序；两种内部翻转均真实合法。b 不可比的旧名必须同时与 x,y 不可比，旧名间比较只可能增加，所以 Δ(Q)≤Δ(P)，w(Q)≤w(P)。标记矩阵投影 F'_{b,z}=F_{x,z}+F_{y,z}，其余旧项保持。所有横向原比较价格被同一投影精确记录，因此
Pr_F(xy adjacent)=2 cosh(F_xy) Z_Q(F')/Z_P(F)。
特别均匀概率为2e(Q)/e(P)。由 I4 得曲率下界的 e 对角项 sech(F_e) Z_{P/e}(F')/Z_P(F)，实际在更小且度不增的偏序上表示。

多对真实同时可相邻块可逐一收缩，再按实际横向原权加总；若实际固定了位置，商空间仍须保留对应条件，不得换成无条件商律。对于原真实扩张的任意不交分区（每个块条件在内部翻转下不变），原同一固定 F 的分数期望为各真实商条件下投影价的原质量加权和。投影的 ℓ¹ 费用不超过原费用减去被收缩的内部费用，反向横边还可能抵消。因此若同一原强方向 F 的总正费用 W，而每个真纤维商分数上界 B_γ 满足 ∑ p_γ B_γ≤W/3，原强反设即矛盾。单独一个商偏序的平衡对只提供真相邻事件条件结论，不能替代其余真实质量；若相邻事件本身质量≥2/3，则原 x,y 由条件对称直接平衡。这里的实际收缩量可成为与 Γ 余窗机制互补的结构变量。


## I6. 反链真实相邻收缩：分数掩码、容量与环损失

在真实反链 A（n≥2）上取固定原反对称价 F。对每个无序对 e 令 E_e 为完整真实扩张中相邻事件、p_e=Pr(E_e)。给非负 λ_e，定义 m(L)=∑λ_e 1_{E_e}。m≤1 对每条原扩张成立，**当且仅当** A 上以 λ 为边权的 Hamiltonian 路径最大权≤1。必要性：联合 A 各真实严格下集是与 A 不交的理想，先扩此前缀，随后 A 可任意顺序连续出现。充分性：同一实际扩张中所有 A 相邻边只是若干不交路径，可用非负边连成 Hamiltonian 路径。

相邻事件可重叠，正确的同权正测度分解为
E A_F=∑_e λ_e p_e E_{P/e} A_{F^e}+E[(1−m)A_F]。
均匀真实相邻事件中的内部翻转均值0，真商度非增。残余是非负**质量**，不假设有符号分数正。若有原投影分数界 B_e 及同一残余条件界 B_0，则总上界为相应原权混合。

取统一 λ=1/(n−1)，每个真实扩张中 A 的连续段数为 k(L)，故总相邻收缩质量 p=(n−E k)/(n−1)。实际余度 r=Δ−(n−1)。第一与最后出现的真实反链名之间，任何真实外名必须与至少一个端点不可比，否则构成两端原比较。所以这些外部分隔最多2r，k−1≤2r，且
p≥max(0,1−2r/(n−1))。
D9 n=9 时至少3/4，n=8 时至少3/7，n=10 时为1。它是原固定比较总票的一项真实资源；还需要商票和残余的有效数学上界。

若 F 是原固定顺序 a_i→a_{i+1} 的正边权 w_i 路径，总费用 W。当收缩真对 e={a_i,a_j}，i<j，原邻居 j=i+1 的内部比较均值0，损失至少 w_i；非邻居的原路径段成为真商有向环，包括长度2相反边，任一序至少逆一边，故损失至少 2min_{i≤s<j}w_s。记这两种下界为 L_e；原票≤W−∑ λ_ep_eL_e。若实际损失≥2W/3 即排除原所有强方向。一般还须将真实商结构守卫与剩余 Gamma/共同窗费用结合，不能因收缩较小就自行挑选其平衡对。


## I7. 真实反链连续段的正卷积与阶乘收缩多项式

设 A 为真实 n 名反链。每条原扩张 L 的最大连续 A 段给 A 的真实集合划分 Π(L)。对任意 Π，将每块 B 收缩成一个真实商名（同时收缩仍无环，商 A_Π 仍为反链；新块真正不可比外名必须与 B 全部实际成员不可比，故外余度 r 不增）。记 e_sep(Q,C) 为真商扩张中 C 内无相邻对的扩张数。于是

e(P)=∑_{Π} (∏_{B∈Π}|B|!) e_sep(P/Π,A_Π)。

这是原实际最大段的**不交正分解**：真商必须保留相邻分隔守卫，每块内部含 |B|! 个真实同权排列。固定原比较 F 时投影到 F^Π，各块内部原比较均值0，从而整原分数为上述实际原质量乘真分隔商分数再归一。由 I6 的真实段数量界，只有 |Π|≤2r+1 的项可能非零。特别 D9 宽9 的最大反链收缩到的真实分隔商反链至多3名，宽8至多5名；不是任意非分隔商。

令 j(L)=n−|Π(L)| 为实际相邻 A 边数，R(t)=∑_L t^{j(L)}。展开每个真实相邻事件的因子 [1+(t−1)1_E]，选中的真实相邻边组成不交路径。对每个连通块 B，真实内部 undirected path 及其两个方向合计恰 |B|!（单名为1），商扩张任意。于是精确阶乘恒等式

R(t)=∑_{Π}(t−1)^{n−|Π|}(∏_{B∈Π}|B|!) e(P/Π)。

t=0 得真实分隔扩张数的容斥，t=1 的导数得真实相邻计数的阶乘矩。它包含交替符号，不能把每项当独立正质量；原分数平均用前面的正分解。

在固定 Gibbs 价 F 下同一公式成立，只需以块 B 内真实自由有序标记配分 Z_B^{free}(F|_B) 替代 |B|!，并以 Z_{P/Π}(F^Π) 替代 e(P/Π)。internal pair score 和实际横向投影严格可分。故阶乘并不是人为归一，而是原真实路径内部的排列数；这为标记理想卷积与跨宽度真实分隔归约提供了共同接口。


## 13.8 真实区间交图的标记 cycle-index（1729）

固定实际反链 \(S\)（大小 \(m\)）和一个真实外词，插入窗口 \(A_i\) 为 \(N\) 个原子槽上的区间。实际槽长服从 Dirichlet\((1^N)\)；数学推广为正参数 \(\alpha_g\)，总量 \(A=\sum_g\alpha_g\)。记非空标签集 \(B\) 的交窗权 \(w(B)=\sum_{g\in\cap_{i\in B}A_i}\alpha_g\)，\((x)_n\) 为上升阶乘。真实外词权：

\[
(A)_m Z=C(S)=\sum_{\pi\in\mathfrak S(S)}\prod_{B\text{ 为一循环}}w(B)
=\sum_{\mathcal B\text{ 为集合分划}}\prod_{B\in\mathcal B} (|B|-1)!w(B).
\]

证明：展开每个真实窗的槽选择。每槽取 \(n_g\) 个反链标签，Dirichlet 矩因子为 \((\alpha_g)_{n_g}\)。用 \((x)_n=\sum_{\pi\in S_n}x^{\#\mathrm{cycles}(\pi)}\)（加新标签或单成环，或插入原来的 \(n\) 个位置），再交换求和：各循环独立选一个交窗槽，允许不同循环选同槽。实际 \(\alpha_g=1\) 时 \(n_g!\) 恰为槽内合法标签次序数，故 \(C(S)\) 是真实恢复计数，归一为 \((N)_m\)。一般 \(\alpha\) 是数学推广，不自动表示原偏序概率。固定锚 \(i\) 得无负号递归 \(C(\varnothing)=1,\ C(S)=\sum_{B\ni i}(|B|-1)!w(B)C(S\setminus B)\)。

真实区间的极端左右端点由至多两窗实现，故 \(w(B)=\min_{i,j\in B}w(\{i,j\})\)（含对角）。整个正计数由带对角的两两交窗权矩阵决定；不相交分量间循环权为0。若同零模式正权比落在 \([1/r,r]\)，则总词权比在 \([r^{-m},r^m]\)；若对角不变，指数改善为 \(\lfloor m/2\rfloor\)。

固定真实比较 \((i,j)\)，定义有向交窗权
\[
H(B,D)=\sum_{x\in\cap_{b\in B}A_b}\sum_{y\in\cap_{d\in D}A_d}\alpha_x\alpha_y\operatorname{sgn}(y-x).
\]
同循环的两标签选同槽，中心化比较贡献0；异循环则以 \(H(B_i,B_j)\) 替换其两个正权，其他循环照旧：
\[
M_{ij}={\sum_{\pi:B_i\ne B_j}H(B_i,B_j)\prod_{C\ne B_i,B_j}w(C)\over C(S)}.
\]
若两个循环恰选同槽，\(H\) 中符号为0，实际槽内平分次序。等价算法先按上述正权抽分划，各块独立按其交窗权选槽。全原律仍按 \(C(S)\) 加权平均真实外词，同一个固定比较不得随词改选。

两窗时分母是 \(|A_i||A_j|+|A_i\cap A_j|\)。嵌套内核 \(k\)、外左右尾 \(p,r\)，有 \(M=(r-p)/(k+p+r+1)\)；交错窗同参数的有向值为 \(1-k(k+1)/(k(k+p+r+1)+pr)\)，相离恰为 \(\pm1\)，与真实槽数基准一致。正矩阵加端点序仍不足以恢复方向量（嵌套时左右尾可以不同），充分数据是正矩阵加每重叠分量生成树上的有符号中心位移以及分量间顺序。树位移恢复所有中心（平移无关）、对角恢复长度，于是所有交窗与有向权均确定；交错边位移绝对值由长度半和减交长给定，嵌套边需真实数值。一般 \(\alpha\) 用累计质量坐标。若外词反向配对保持正交矩阵且固定有向值反号，才得相消；正矩阵本身不保证有向值反号。

**适用边界：**这是实际窗口恢复及固定比较的精确代数编码，不是单独的平衡不等式，更不自动代表任意图或任意偏序概率；没有主张新 Hibi 环，也没有增加任何 D9 结构覆盖计数。


### 真实 gap 支持平方零代数，局部 cluster 误差与连续区间压缩（1729 续）

在前节真实窗定义下，令实际槽支持 \(I_g=\{i:g\in A_i\}\)，普通形式幂级数 \(F_g=(1-\sum_{i\in I_g}z_i)^{-\alpha_g}\)，\(F=\prod_g F_g\)。则 \(C(S)=[z_S]F\)（每个实际标签指数恰1）。同槽指定不同标签时二项式系数恰给 \((\alpha_g)_{n_g}\)。在平方零交换代数 \(z_i^2=0\) 内对数展开，\(\log F=\sum_{\varnothing\ne B\subseteq S}(|B|-1)!w(B)z_B\)，指数即正循环分划多项式；此为初等形式代数，不声称新 Hibi 环。

固定比较的有向分子必须在**普通**幂级数上先做 Euler 标记 \(D_i=z_i\partial_{z_i}\)，再取平方自由系数（不在平方零商上微分）。令 \(P_i(g)=D_iF_g/F_g=\alpha_g z_i\mathbf1_{i\in I_g}/(1-\sum_{t\in I_g}z_t)\)，则
\[
N_{ij}=[z_S]F\sum_{x<y}[P_i(x)P_j(y)-P_j(x)P_i(y)],\quad M_{ij}=N_{ij}/C(S).
\]
实际标签各取一次，导数没有虚增计数；同槽中心化贡献0。无序支持行乘积决定正权，但有序反对称标记保留真实槽顺序。实际 \(\alpha_g=1\) 是偏序恢复律；一般 α 仍只为数学推广。

**正互斥块配分。**记 \(l_i=w(\{i\})>0\)，非平凡块活动 \(a_B=(|B|-1)!w(B)/\prod_{i\in B}l_i\)，则 \(Z_p=C(S)/\prod_i l_i=\sum_{\text{不交非平凡块集}}\prod a_B\)，单点自动补齐。块出现概率 \(a_B Z_p(S\setminus B)/Z_p(S)\le a_B\)，因为原配分含上式小系统所有配置（其余单点）。\(1\le Z_p\le e^{\sum a_B}\)。固定两标记若同时单点，其有向比较恰为几何 \(H(A_i,A_j)/(l_i l_j)\)，故实际误差≤\(2\min(1,\sum_{B\cap\{i,j\}\ne\varnothing,|B|\ge2}a_B)\)。设真实邻居 Γ(i)，\(q_i=\sum_{j\in\Gamma(i)}1/l_j<1\)，则
\[
\sum_{B\ni i,|B|\ge2}a_B\le\frac{\sum_{j\in\Gamma(i)}w_{ij}/(l_i l_j)}{1-q_i}.
\]
证明：块含 i 与 k 邻居，\(w(B)\le\sum_{j\in B\setminus i}w_{ij}/k\)，剩 h=k−1 个邻居的 \(h!e_h\le q_i^h\)；按邻居 j 分解并求几何级数。q_i≥1 则用原有限正活动和而非发散式。此为真实局部相互作用的定量界，不把任意统计模型代入原律。

**精确连续 run 压缩。**连续、支持集完全相同的实际槽可聚合参数 α，普通因式自然合并；有向 Euler 标记同 run 内行楔积零，对外贡献 α 线性，所以 C 和全部固定 N 均保持。非连续等支持行仅正 C 可合并，有向 N 未必保持。固定同一 α 加权支持行多重集，交换相邻槽 X,Y 不改 C，固定 i,j 的 N 仅 X,Y 项变号。令 \(\epsilon_X=(\mathbf1_{i\in I_X},\mathbf1_{j\in I_X})\)，\(w_{XY}=[z_S]F\alpha_X\alpha_Y z_i z_j/[(1-\sum_{t\in I_X}z_t)(1-\sum_{t\in I_Y}z_t)]\ge0\)，则
\[
M(X,Y)-M(Y,X)=2w_{XY}\det(\epsilon_X,\epsilon_Y)/C.
\]
非中性行按10→11→01排序每异类行列式+1，反序最小，00 对该固定方向中性；泡排序得到固定支持多重集下严格意义的数学重排极端。任意重排不能视为原偏序真实可行词，仅可作松弛，或经过真实外词变换另证。

### 真实外词反演与共同块律的精确奇消去（1729 续）

对同一原固定 i,j，真实外词反演 τ 及其他标记的可逆匹配（固定 i,j）保持正交窗零模式，各正交权相对比在[1/r,r]，固定匹配标签集 T⊇{i,j} 的每个真实窗口均精确反射。实际 (外词,分划) 联合律权 \(\prod_B(|B|-1)!w(B)\)，故共同归一后的匹配状态权比≤\(\Lambda=r^m\)（对角不变可降到 \(r^{\lfloor m/2\rfloor}\)）。好事件两标记所在块都包含于 T，匹配下不变且条件有向值精确反号（同块0）。若 \(p,p'\) 为匹配权，则 \(|p-p'|\le\varepsilon(p+p')\)，\(\varepsilon=(\Lambda-1)/(\Lambda+1)\)。因此好事件有向和绝对值≤\(\varepsilon P_{good}\)，坏事件≤\(P_{bad}\)，得
\[
\boxed{|M_{global}|\le\varepsilon+(1-\varepsilon)P_{bad}.}
\]
完全匹配时即真实坏质量；无平衡要求右端>1/3。坏事件必有某标记块含未匹配邻居 t，真实活动界 \(\sum_{B\supset\{i,t\}}a_B\le [w_{it}/(l_i l_t)]/(1-q_i)^2\)（q_i<1），因剩余 h 个邻居 \((h+1)!e_h\le(h+1)q_i^h\)。合计两固定标记的未匹配邻居，截1后按真实外词边缘权平均；q_i≥1 回到原正有限和，无未匹配邻居则坏质量0。活动计算只是对真联合律的上界，不自称全部平衡对定理，亦无原覆盖计数。


### 真上下支持类型、实际二元 shuffle 的加权支配（1749）

固定真实反链 S。任一外部名只能为 lower（非空真实 S 前驱支持集）、upper（非空真实 S 后继支持集）或 neutral（与 S 全不可比），否则会比较两个 S 名。实际 lower 之间若先后可比，前者支持集含后者；upper 对偶。upper<lower、neutral<lower、upper<neutral 都因真实传递不可能，lower/upper 支持相交必 lower<upper。推动 lower 提早或 upper 推后越过不同类的相邻名时，真正不可比保证交换合法；中间真实支持行只增不减，真实窗在同一物理槽坐标扩张。因此实际恢复 Z 非减，共同交窗槽数也非减。

固定 lower、upper、neutral 各自的实际内部词及 neutral 在完整外词的全部物理位置。余位置为 L/U 二元 shuffle，按 lower-prefix 个数形成有限分配格（min/max 合法）。压缩非中性位置里的 U,L 上升交换，实际完整词为 \(U N^* L\to L N^* U\)；先左移 L 再右移 U，均为实际合法类型促进交换，neutral位置复原。故合法二元词集合向上封闭。在松弛格给非法词权0、合法词权原 Z，权非负递增。均匀二元格 FKG 给递增 f 的真实条件平均≥松弛均匀平均：\(E(wf)\ge Ew Ef\)。这绝不是原外词均匀化，更不称全部三类 shuffle 自身为分配格。

对固定原两窗/固定子集，d为固定 lower 词中其实际所有前驱最后秩（无为0），u为 upper 词中其实际所有后继首秩（无为 n_U+1），n=n_L+n_U。压缩交窗槽数为 \((U_u-L_d)_+\)，递增；真实 neutral 复制相同支持行使实际交窗槽数 k 至少该值。松弛均匀次序统计 \(E L_d=d(n+1)/(n_L+1),E U_u=u(n+1)/(n_U+1)\)，Jensen 得
\[
E_{true}[k\mid\text{固定类内词及neutral位置}]\ge(n+1)[u/(n_U+1)-d/(n_L+1)]_+.
\]
更精确令第p个压缩前缀的真实槽复制数 ℓ_p≥1（neutral冻结，Σℓ=N真总槽），共核资格恰 lower-prefix计数h≥max(d,p−u+1)。uniform 超几何给
\[
E_{true}k\ge\sum_{p=0}^n\ell_p\sum_{h\ge\max(d,p-u+1)}\frac{\binom{n_L}h\binom{n_U}{p-h}}{\binom np}.
\]
只取合法指标；共同核非空事件亦递增。两类均空时全窗半平衡。应用前文固定比较的真实交叠比 t=k/(k+q+g) 可用分母统一上界 N+m−2 下界 E t≥E k/(N+m−2)（或真度预算改良）；**不可**声称比 t 自身单调，促进某 lower 可能只增并窗不增交窗。真实各条件层须按原真实恢复权平均或采用统一下界。此为真实支持图估算，不自动闭合原结构，无新计数。

## 嵌套真实前驱理想：逆序恢复积与相邻真比较

实际 R 有 n 名，真实固定 LE π，共坐标区间 [0,T]。恢复互不比 x_j（j=1…k），实际前驱 $I_1\subseteq\cdots\subseteq I_k$ 为 R 的下理想，所有真上界共同 T，无额外未计约束。设 $r_j$ 为 $I_j$ 最后秩（空0），$d_j=n+1-r_j,d_0=n+1$。真 nested tail lengths $L_j=T-Z_{r_j}$ 的 ratios $B_j=L_j/L_{j-1}$ 独立基础 Beta$(d_j,d_{j-1}-d_j)$，ties=1。真实恢复量 $\prod L_j=T^k\prod B_j^{k-j+1}$，于是
$$V_\pi(T)=\frac{T^{n+k}}{n!}\prod_{j=1}^k\frac{(d_j)_{k-j+1}}{(d_{j-1})_{k-j+1}}=\frac{T^{n+k}}{(n+k)!}\prod_{j=1}^k(n+k+1-r_j-j).$$
第二式也是直接真逆序恢复：从 j=k 降至1，更严理想已恢复的点全在 $I_j$ 后，每次真实 legal gaps 恰 $n+k+1-r_j-j$，与具体位置无关，完整 LE 唯一可恢复。故阶乘消去非经验。偏置后的真实独立 ratios 形状 $d_j+k-j+1,d_{j-1}-d_j$，相邻固定 wider mark x_i 与 narrower x_(i+1) 的条件平均斜差恰 $(r_{i+1}-r_i)/(n+1-r_i+k-i)$（同上端的条件差 $1-L_{i+1}/L_i$）。若每真 π 满足 $3(r_{i+1}-r_i)\le n+1-r_i+k-i$，同对全局平衡；相邻实际秩即充分。外词按真实 V_π 加权，不按均匀 π，额外外层权需要另守卫。不根据词重选 pair，不改原等级。

## 真 labelled ideal-path 的非交换 Gamma 算子、固定票与可证明的交换债

实际恢复 R 的 N 个实名，固定真 exterior physical gaps，删零 gap/零体积图。基 $e_I$ 按真实 ideal lattice J(R)。对每实际 slot i 真 raise $A_i e_I=\sum_{x\in Min(R\setminus I),L_x\le i\le U_x}e_{I\cup\{x\}}$；$A_i^{N+1}=0$。实际体积恰
$$Z(G)=\langle e_R,e^{G_mA_m}\cdots e^{G_1A_1}e_\emptyset\rangle.$$
实际同槽 n 次 raise 恰 n 名真实合法 local word，体积 $G_i^n/n!$。真实 independent Gamma shapes α_i ⇒期待 transfer $(I-A_i)^{-\alpha_i}:=\sum_{n=0}^N(\alpha_i)_nA_i^n/n!$；独立取期望保留 ordered product。真 Dirichlet 总 T 固定时物理体积期望比 raw 乘 $T^N/(\sum\alpha_i)_N$；真实 T/外词权仍保留。理想层 projection 若实际 induced F_i⊆I⊆P_i 只删不能完成的路径，可以插；交换时不能随意插。

真实固定 weighted S票 J=Σw_xy S_xy，两端都是真恢复名。加入 b 时 $c(I,b)=\sum_{y=b}w_{xy}(1_{x\in I}-2\cdot1_{x\notin I})$，每指定边在其第二**命名**端点 y 加入时记录一次（不随谁先出现当场改方向）。定义 dual number ε²=0，raise weight $1+\epsilon c(I,b)$。ordered product 的零幂恰Z，ε coefficient 恰真实全 word price ×volume；Gamma 同样变换。这是精确固定票配对，需比较 exterior label 时另加真实 boundary event，不从 ordinary Hibi 交换关系推内序。真正原 signed ratio 必以同一个原 Z 除并原外词加权，代数本身不证符号。

设实际 allowed support E,F 两 slot raises $A_E,A_F$ 且无 distinct x∈E,y∈F 使 y<x。legal reverse y then x 的两名必真不比，交换 inject 到 forward x then y，故 $A_F A_E\ge A_E A_F$ entrywise。非负矩阵相邻交换推广 powers、正 exp/Gamma series。若 E/F 全交叉真不比，则 whole blocks swap bijective，Z相等；固定 score 的 aligned weights w_xy−w_yx≥0 时每 cross 比较翻价 $3(w_xy-w_yx)$，故 ε 系数非减；乘真实外围 transfer 保持（零幂差0）。若只有 no-inverse guard，新增路径的 price≥−2W ($W=\sum w$)，真实 extra volume $\Delta Z=Z_f-Z_r\ge0$，$J_f\ge J_r-2W\Delta Z$，即 augmented J+2W Z monotone；归一差≥$-(2W+J_r/Z_r)\Delta Z/Z_f$。不能从 Z 大直接称原分数大。比较两真实 cap scenarios 必实际合法，且真实中间 projection/外部事件保留注入。

连续同 support 无 active boundary event 时同 A(ε)，$e^{G_2A}e^{G_1A}=e^{(G_1+G_2)A}$，Gamma powers 同理相加 α；N名各 interval support 只进/出一次，最多2N+1个 consecutive same support blocks（不是计算复杂度承诺，理想态仍指数）。正整数 α 真聚合 elementary slots，$(\alpha)_n/n!=\binom{\alpha+n-1}{n}$ 为固定实名局部词分成 α 个连续可空子词的真实 weak-composition 数，非整数只是解析 extension；实际外部比较 boundary 不能随意 merge。

在上述真实相邻 cross-incomparable block 情形，固定 pair x∈E\F,y∈F\E 的唯一票，交换只在 x实际 E槽、y实际 F槽事件翻向，$J_f-J_r=3Z_{event}$（用 normalized 2p−1单位为2）；同真Z，无换外权。标记单 raise 可从有限 Duhamel 导数 $\partial_\delta e^{u(A+\delta B_x)}|_0=\int_0^u e^{(u-t)A}B_xe^{tA}dt$ 取 exact event。若 x 与自己 slot 其它 allowed names真全不比，则 $B_x^2=0$且与 rest commute，简单线性 u factor（y同理），unit Gamma +1 shape 与 prefactor α_Eα_F；缺此 guard 用 Duhamel 而不伪造 uv。所有真外事件/投影 compatibility仍需核。

更保守实际 event lower：固定 x,y 互不比且与剩余真实 R0 全 cross-incomparable，R0可内部任意序，目标窗长 L_x,L_y 为独立 uniform given exterior。实际 exclusive adjacent gaps e,f，事件 x在e,y在f 的真体积 $G_eG_fV_0$，原概率 $E[V_0G_eG_f]/E[V_0 L_xL_y]$；R0 正真实 token mixture 后每实际 subset J 强制 shift ℓ_J（所有支持都在J）、可选 upper u_J（支持交J），base shape A_J。独立 e,f 的真矩下界，与 overlap covariance 精确首二矩给
$$P_{orig}(event)\ge\frac{(\alpha_e+\ell_e)(\alpha_f+\ell_f)}{(A_{I_x}+u_{I_x})(A_{I_y}+u_{I_y})+A_{I_x\cap I_y}+u_{I_x\cap I_y}}.$$
同 V0 权，正分母，same homogeneous normalization。若另经签真实相邻 block swap 守卫，则同真Z 的 unit S donor gain≥3倍此界；不能凭此交换非法 slots 或忘却实际与 R0 比较。此为结构代数编码及充分 capacity，不自动完成原符号证明。无等级。


## True adjacent boundary support swap: seam debt paid by a fixed rank pair

Finite poset P, actual subset M=A ⊔ B ⊔ {x,y}, where A,B nonempty and sizes a,b. All labels in M have identical strict exterior predecessors and identical strict exterior successors (so conditional on all exterior coordinates they share one common lower and upper interval); there are no other exterior constraints on members of M. This is a genuine module guard, not an induced-poset replacement without proof. The actual internal relations have x<B, A<y, x∥A, y∥B, x∥y, and arbitrary internal posets A,B. Between A and B, any actual strict relation is forward A→B, never B→A. The conclusions use the original uniform extension law: condition exterior order-polytope coordinates, rescale common interval to [0,1], and every internal extension has identical simplex volume. Thus the conditional internal law is uniform on M in each true exterior chart; original chart weights do not change any conclusion.

### Exact labelled two-boundary transfer

Delete x,y temporarily. For each actual extension ω of A∪B retaining every actual cross edge, let i be its initial A-run length and j its final B-run length. x may be inserted in i+1 slots before the first B; y in j+1 slots after the last A. They cannot coincide unless ω is all A then all B, in which case there is exactly one common seam slot. Hence there are (i+1)(j+1) labelled restorations with x<y, and precisely one additional restoration y<x if ω=A^a B^b. Put H_ω=(i+1)(j+1)+ε_ω, with ε_ω=1 in the seam case, 0 otherwise. Every extension of M occurs exactly once; these are actual discrete slots, adjacent-label support paths, no weighting by a uniformly chosen ω after restoration. True total Z=Σ_ω H_ω.

For an actual u∈A with rank r in the A restriction of ω, the number x<u is exactly min(r,i+1)(j+1). If u occurs before first B then x must choose one of the r slots strictly before u; if after, every x-slot succeeds. The reverse seam path never succeeds. Likewise for v∈B with reverse rank t in the B restriction, # v<y = min(t,j+1)(i+1). Therefore these exact counts imply per-ω probability lower bounds
P_ω(x<u)≥r/(a+1+1/(b+1)), P_ω(v<y)≥t/(b+1+1/(a+1)).
Indeed outside the seam, min(r,i+1)/(i+1)≥r/(a+1); at the seam equality in stated bound. These lower bounds retain the true H_ω-weighted mixture. When a target chain A is genuine, rank r is fixed and the comparison bound does not depend on a chart-specific name.

### Degree-free crossing theorem

If A is a true chain u_1<...<u_a and a≥b, some actual fixed pair x,u_r is balanced. Dually, if B is a chain and b≥a, some v,y is balanced. No assumption that the opposing module is a chain, no width or degree bound, and cross edges A→B may be arbitrary.

Proof: fix any actual internal B extension, retaining the true conditional weights. Extensions are exactly shuffles of the two sequences (u_1,...,u_a,y) and (x,B_word), accepted only if the actual A→B edges hold. Uniform unrestricted shuffle lattice uses componentwise positions of the first sequence, ordered so moving A-sequence earlier is increasing. Coordinatewise min and max preserve strictly increasing integer position lists, thus a finite distributive lattice with uniform log-supermodular measure. Actual cross inequalities u<v are increasing in this order: moving A earlier moves B later, preserving every such relation. Their intersection is one increasing event of positive probability. The event u_1<x is also increasing. FKG yields P(x<u_1 | accepted,B_word)≤P_free(x<u_1)=(b+1)/(a+b+2)≤1/2, since unrestricted first letter comes from the second sequence with probability proportional to length. No conditioning on an atypical B order is discarded; the same bound holds for every actual B restriction and hence the true full mixture.

Set f_r=P(x<u_r). For each exact ω the denominator H_ω and factor j+1 are common, while min(r+1,i+1)≤(r+1)/r·min(r,i+1) for r≥1. Thus f_{r+1}≤2 f_r under the true mixture, with f_r nondecreasing. Also f_a≥a/(a+1+1/(b+1))≥2/5>1/3. If f_1≥1/3 already balanced; otherwise let r be first actual fixed rank with f_r≥1/3. Then f_r≤2 f_{r−1}<2/3 and the actual pair x,u_r is balanced. The dual reverses the whole poset. This is a nonenumerative transfer of the seam support debt to a fixed named chain comparison.

### All-cross structural rank specialization

If every A label is actually below every B label, ω always consists of an A extension then a B extension, so i=a,j=b. The exact x,y probability is (a+1)(b+1)/[(a+1)(b+1)+1], >2/3 for a,b≥1. Crucially every A/B restriction has identical number H of restorations; their internal laws are their actual uniform extension laws. Thus
P(x<u)=E_A rank(u)/T_A, T_A=a+1+1/(b+1);
P(v<y)=E_B reverse-rank(v)/T_B, T_B=b+1+1/(a+1).
This supplies an actual countercontrol to a blanket pair claim by monotone volume commutator: with a=b=1, the genuine four-element poset a<b, x<b, a<y has P(x<y)=4/5, but P(a<x)=3/5 balanced. It is NOT a counterexample to the balanced-pairs conjecture.

If 1≤a≤3 then some fixed u has E_A rank in [T_A/3,2T_A/3], without enumerating A shapes. If none, partition into p early and q late ranks. For any p actual elements the sum of ranks in each extension is at least p(p+1)/2, so (p+1)/2<T_A/3 when p>0. For q late use reverse ranks, (q+1)/2<a+1−2T_A/3 when q>0. With b≥1, a+1<T_A≤a+1.5. For a=1 no early/late possible; for a=2 p≤1,q=0, for a=3 p≤1,q≤1; contradiction p+q=a. The dual b≤3 works too.

An additional cross-degree sufficient condition: if the maximum actual internal incomparability degree in A is δ, and a≥6δ+2, some fixed u has rank in [T_A/3,2T_A/3] in EVERY A extension. Put d(u)=|D_A(u)|. Along any actual maximal saturated chain from an A minimum to maximum, d+1 starts at1 and ends at least a−δ, and a cover increment is at most δ+1: every other predecessor of next not already predecessor of previous is incomparable to previous. Set L=T_A/3. If d+1 already ≥L at chain start, use it (then L≤1 and rank bound needs separate δ=0 case, handled below); otherwise use first crossing, which exists because a−δ≥L. Its d+1<L+δ+1, and its rank in any actual extension is between d+1 and d+1+δ. Since L≥2δ+1 when a≥6δ+2, the upper rank is ≤2L. For this numerical guard a≥2 gives L>1, so start exception never arises; δ=0,a=1 handled prior small-size lemma. This proves the fixed comparison balanced. More precise guard is simply existence of an actual u with L≤d(u)+1 and d(u)+1+inc_A(u)≤2L; it may be checked structurally without enumeration.

All assumptions on actual relations, true common exterior support, and fixed endpoints are essential. If the common exterior block fails, internal word weights need not be uniform and the shuffle FKG proof with arbitrary extra weights does not apply. The exact slot path counting remains true for the isolated module only. This theorem is not a general D9 or W5 proof; it supplies a complementary true parameter guard for a specific support geometry.



## Global true minimal-element slot rank crossing with bounded active upper support

### Setup and exact original probabilities

Let P be a finite poset, x an actual minimal element, L={u:u∥x} actual incomparable set, B=U_P(x) actual strict successors. Let ℓ=|L| and b=|B|. These partition P\{x}; no strict relation B→L is possible, since x<B<L would contradict x∥L. All actual cross constraints are L→B. The theorem therefore applies directly to the original P, without finding an exterior module or assuming common upper/lower caps. More generally the same proof works in an actual module having common strict exterior lower and upper sets, because conditioning exterior coordinates leaves the same uniform internal LE law; arbitrary other outside caps do not qualify.

Delete x temporarily and let ω range over actual LEs of P\{x}; retain all actual cross constraints. If i(ω) is its initial consecutive L run (i=ℓ if B empty), x can be restored in exactly i+1 genuine slots before the first B, or all slots if B empty. Each original extension occurs once. For actual u∈L let k_u(ω) be its rank in the L restriction (1 through ℓ). The number of x restorations with x<u is min(k_u,i+1); if u is later than initial L run every x-slot works, otherwise precisely the slots before u. Consequently, with Z=Σ_ω(i+1),
f(u)=P_P(x<u)=Σ_ω min(k_u(ω),i+1)/Z.
In particular f(u)≥(min true rank of u)/(ℓ+1), because min(k,i+1)/(i+1)≥k/(ℓ+1) for every ω. This is the true weighted mixture, never average uniformly after deletion. If fixed comparable u<v have k_v≤2k_u in every actual L word, then min(k_v,i+1)≤2 min(k_u,i+1), thus f(v)≤2f(u). Monotonicity f(u)≤f(v) also actual. More generally any constant ratio bound transfers exactly.

### Upper envelope from true shuffle order and active support

Fix the actual L and B restrictions of a full extension (any pair with positive completion count). The conditional law is uniform over legal shuffles of these two lists, the second list preceded by x. The poset has all L→B cross constraints, no B→L. In the unrestricted shuffle lattice use the strictly increasing vector of positions of the L list, ordered so moving L earlier is increasing. Coordinatewise minima/maxima remain legitimate position lists, thus this finite distributive lattice has uniform log-supermodular measure. Each true extra L→B inequality is increasing. For actual u of fixed L rank k, event u<x is increasing (equivalently first right-list letter occurs after kth left). FKG positive association with the intersection of all true cross inequalities proves
P(x<u | true L,B words)≤1−(ℓ)^{fall}_k/(ℓ+b+1)^{fall}_k.
This counts unrestricted prefix containing k left letters before the first right letter. Both word restrictions and actual cross constraints are retained in the original averaging.

We can improve b to genuine active support. Let B_common={v∈B: u<v for every u∈L} and b_act=|B\B_common|. In the fixed actual B word, let j be first rank of a B_common label (j=b+1 sentinel if absent). Then j≤b_act+1. When j≤b, the true requirement all L before B_j is equivalent to last L before right-list label B_j. This cuts the unrestricted shuffle lattice by an upper bound on the last L position; it is a distributive sublattice, with all other true L→B events still increasing. Moreover it is exactly uniform shuffles of the ℓ left names and right prefix x,B_1,...,B_{j−1} (j names), followed by the fixed right suffix B_j,...,B_b. No full original weight has been dropped: use the conditional uniform distribution on that sublattice, then impose all remaining true cross inequalities by FKG again. In the sentinel case this is simply original unrestricted lattice. Thus
P(x<u | true L,B words) ≤ 1−(ℓ)fall_k/(ℓ+j)fall_k ≤ 1−(ℓ)fall_k/(ℓ+b_act+1)fall_k.
Integer falling factorial means product ℓ(ℓ−1)...(ℓ−k+1). This is monotone increasing in k and b_act. It is legitimate even with arbitrary actual ordering of active and common B labels: j may vary, but its uniform upper bound is an actual support count.

B empty: i=ℓ every ω and f(u)=E_L rank(u)/(ℓ+1); b_act=0, prefix envelope still valid (exact unconstrained conditional). L empty: no candidate comparison for x and no balance conclusion; require ℓ≥1 below. No assumption that L/B words are independent and uniform after conditioning the full poset.

### Abstract fixed-chain criterion

Assume L contains an actual chain u_s<...<u_t (names fixed, not chosen per extension). Suppose:
- max rank in all true L extensions of u_s is at most K, and (ℓ)fall_K/(ℓ+b_act+1)fall_K ≥1/3;
- min rank of u_t is at least (ℓ+1)/3;
- each adjacent chain pair satisfies actual rank-doubling k_{u_{r+1}}≤2 k_{u_r} in every true L restriction.
Then some original actual pair x,u_r is balanced. Indeed f(u_s)≤2/3 under the upper envelope; f(u_t)≥1/3 under the exact slot lower; monotonicity and rank doubling prevent a first crossing of 1/3 from jumping strictly above 2/3. Every endpoint is original and fixed. This is a sufficient structural criterion, not a blanket theorem that all P satisfy it.

### Controlled spectator guard

If L contains an actual chain u_1<...<u_a and c remaining actual labels, so ℓ=a+c, then in every true L word j≤k_{u_j}≤j+c. No comparability restriction on c spectators inside L; they need not be a chain. For j≥c+1, k_{u_{j+1}}≤j+1+c≤2j≤2k_{u_j}. Therefore if a≥c+1 and
(ℓ)fall_{2c+1}/(ℓ+b_act+1)fall_{2c+1}≥1/3,
choose start u_{c+1} whose rank≤2c+1 and end u_a with minimum rank≥a≥(ℓ+1)/3. The fixed-chain theorem yields balance. One may use the simpler conservative sufficient ratio [(ℓ−2c)/(ℓ+b_act+1−2c)]^{2c+1}≥1/3. This explicitly requires an actual chain of length a in the true incomparable set; it cannot be inferred merely from small width without proving such a chain exists. The c bound is actual leftover-label count, not missing support incidences.

An actual graph-derived refinement: for u<v in L, let d=|D_L(u)|+1 and I(u),I(v) denote their true incomparable sets. In any L word, every label strictly between u and v is incomparable to one of them or actually strictly between in the poset. Thus if u<v is a true cover in L, k_v−k_u≤1+|I(u)∪I(v)|. The rank doubling holds on that cover if 1+|I(u)∪I(v)|≤d. This is an independent support-to-rank guard; use any actual chain whose start/end ranks satisfy the theorem. It is not necessary to enumerate words.

### Chain and incomparability degree consequence

If L itself is a true chain (c=0), start at its first name, K=1. The guard reduces exactly to b_act≤2ℓ−1. Let t be actual greatest member of L. A B successor is above all L iff above t; by transitivity none is below t. Thus b_act counts precisely the B labels incomparable to t, and x is also incomparable to t. If maximum incomparability degree is Δ, b_act≤Δ−1. Consequently for every actual minimal x with incomparable set a chain of length ℓ≥ceil(Δ/2), ℓ≥1, balance follows (Δ−1≤2ℓ−1). In D9 this covers ℓ≥5. This removes arbitrary numbers of common successors from the relevant bound without deleting their genuine extension weights.

Boundary example: disjoint singleton x-rooted chain of length b+1 and an L singleton (ℓ=1), b≥2; b_act=b and P(x<u)= (b+1)/(b+2)>2/3 for b≥2. Thus the sufficient chain guard b_act≤1 is sharp for target pair at ℓ=1, and failure means only that x-vs-L is not proved balanced (in this example other actual pairs are balanced, e.g. u compared to a middle chain member). It is not a balanced-pairs conjecture counterexample.

This extends the genuine seam/adjacent support rank proof to a global minimal-element entrance without a separate common exterior module. All count inequalities arise from true slot restoration, with positive association only under the exact legal shuffle poset. No finite profile enumeration or fixed path choice depending on chart.



## Two-cut actual support-profile refinement

The previous upper can be sharpened for the fixed actual chosen start u∈L. In each fixed actual L/B word let k=rank_L(u), J be the prefix length j from the first B label above ALL L (sentinel J=b+1), and let j1 be the rank of the first B label actually above u (sentinel b+1 if none). Necessarily j1≤J. When j1≤b, the true extra cross constraint u<B_j1 means the number r of right-prefix labels before kth left is ≤j1 (the right label B_j1 is number j1+1). If j1=J at genuine common boundary, or sentinel, this imposes automatically r≤J. Hence the reference prefix shuffle lattice with position constraint p_k≤k+min(j1,J) is a distributive sublattice; the prior common-tail position bound remains in force. All other true cross inequalities are increasing, and u<x is increasing. FKG now compares to this doubly constrained uniform reference (not to the original unrestricted words with weights forgotten).

For a fixed r, the exact number of reference shuffles is
N_r=binom(k+r−1,r) binom(ℓ−k+J−r,J−r), 0≤r≤min(j1,J).
The kth left appears after precisely k−1 earlier left and r earlier right; choose their prefix interleaving then arbitrary suffix. In reference, x<u iff r≥1. Divide by N_0>0 to obtain
f(u | true L,B words) ≤ 1−1/(1+H),
H = Σ_{r=1}^{min(j1,J)} binom(k+r−1,r) (J)fall_r/(ℓ−k+J)fall_r.
All denominators positive for r≤J because ℓ≥k. For each term, ratio as function J is nondecreasing: product over h=0..r−1 of (J−h)/(ℓ−k+J−h), each nondecreasing for J≥r. It is also nondecreasing in k because binomial increases and denominator decreases. Additional valid r terms nonnegative. For any actual u of max rank≤K, put h(u)=|B\U(u)|, which counts exactly B labels incomparable to u (none below u). Then j1≤h(u)+1, J≤b_act+1. The uniform upper formula with k=K, J=b_act+1, truncation min(h(u)+1,J) bounds f(u) under true exterior/word weight. If that sum H≤2, it supplies the abstract chain-crossing start upper f(u)≤2/3. This improves the former common-tail product with an additional genuine individual upper-support cut and no new finite profile.

Simple D9 complement: L itself is a chain and ℓ=4, u_1 actual smallest L name (hence actual other minimum of P), u_4 actual top. Then b_act≤8, so J≤9, k=1. If h(u_1)≤3, H≤9/12+72/132+504/1320+3024/11880=85/44<2. Thus the previously marginal ℓ=4 and b_act=8 closes if the other actual minimum u_1 has no more than three incomparable B labels. If no balanced pair, it must instead have h(u_1)≥4; its total actual incomparable set consists exactly of x and those h(u_1) labels (since L is a chain), hence size≥5. If that true incomparable set is itself a chain, the already proved D9 ℓ≥5 criterion at u_1 closes. This is an honest complementary structural OR; the nonchain residual is not claimed solved.

For k=1,h(u)≤1 the sum is at most two, regardless ℓ,J. This recovers the near-twin upper via the actual two-cut rank mechanism, even when b_act grows. No claim about the other side of balance without the separately proved chain propagation or direct probability lower.

## D9 strict root-degree escalation and exact k=1 binomial identity

For k=1 write q=min(h(u)+1,J). In the two-cut envelope,
1+H = Σ_{r=0}^q (J)fall_r/(ℓ+J−1)fall_r
= [binom(J+ℓ,ℓ)−binom(J+ℓ−q−1,ℓ)]/binom(J+ℓ−1,ℓ−1).
This is the ordinary hockey-stick identity after writing each ratio as binom(J+ℓ−1−r,ℓ−1)/binom(J+ℓ−1,ℓ−1). Equivalent expression (J+ℓ)/ℓ [1−(J)fall_{q+1}/(J+ℓ)fall_{q+1}], with numerator zero if q=J. This gives a closed integer support threshold rather than any finite profile table.

In D9 suppose an actual minimal x has L nonempty and a chain of length ℓ. There are exactly two actual minima, namely x and u_1=min L, since every B is above x and every other L above u_1. If no balanced pair then ℓ≤4 by prior theorem. We show h(u_1)≥ℓ. If ℓ≤2 and h≤ℓ−1, the two-cut sum has at most ℓ≤2 terms each ≤1. If ℓ=3 and h≤2, use J≤9 to get H≤9/11+72/110+504/990=109/55<2. If ℓ=4 and h≤3, previous H≤85/44<2 applies. Thus in every nonbalanced residual h≥ℓ, so deg_P(u_1)=1+h>ℓ=deg_P(x). The other minimum's incomparable set cannot itself be a chain: apply the identical proven D9 implication to u_1 to force deg(x)>deg(u_1), contradiction. Hence every D9 poset with two actual minima whose respective actual incomparable sets are both chains has balance, independent of total size. More generally a single such chain-incomparable minimum forces a strictly larger-degree, nonchain-incomparable opposite minimum in any hypothetical D9 counterexample. This is a structural complementary route, not a proof for the other nonchain residual.



## Global minimal rank propagation: all-degree two-minimum closure, genuine spectator boundary and exact escalation function

Companion to signed global minimal mechanism. In any finite poset P and actual minimal x, its incomparable set L and strict successor set B partition P\{x}; no B→L. Delete x. For every genuine extension ω of P\{x}, i initial L-run gives i+1 x restorations and #x<u=min(k_u,i+1) with k_u actual L-restriction rank. Average these counts using the SAME true denominator Σ(i+1). Thus f(u)=P(x<u)≥minrank_L(u)/(ℓ+1), and true rank-doubling k_v≤2k_u for comparable fixed u<v implies f(v)≤2f(u). This does not need any FKG or upper-support argument when the initial orientation is already ≤2/3.

### Degree-free two actual minima theorem

If exactly two actual minima x,y, then L_x has y as its unique minimum, and L_y has x as unique minimum. Indeed any member of L_x descends from some full minimum, not x since ∥x, hence descends from y. In particular these opposite minima have rank1 in their actual respective L restrictions.

Suppose for EACH minimum x the actual L_x has a fixed chain u_1=y<...<u_t with terminal minrank≥(ℓ+1)/3 and true adjacent rank-doubling in every actual L_x word. Then P has a balanced pair. Choose the original orientation x,y with f(y)=P(x<y)≤1/2; no chart-dependent selection. Exact lower at u_t and propagation ensure a fixed actual comparison reaches [1/3,2/3] without jumping across it. This proves all Δ, not just D9. In particular if both actual incomparable sets are true chains, the hypotheses hold: ranks are their exact positions and terminal rank ℓ. The earlier D9 degree escalation remains useful for the one-chain case, where opposite incomparable set may be nonchain. The all-Δ theorem is stronger for both-chain.




Simple actual structural sufficient variant with BOTH L internally nonchains allowed: each L has a true chain u_1,...,u_a and c other genuine labels, a≥c+1, the first c+1 chain labels form a common initial trunk (every other L label is above u_{c+1}). Then ranks of first c+1 exactly their positions; for j≥c+1 any true word has k_{u_{j+1}}≤j+1+c≤2j≤2k_{u_j}. Terminal rank≥a≥(a+c+1)/3, so the theorem applies. More directly if each L has an actual common initial chain trunk of length at least ceil((ℓ+1)/3), its fixed ranks alone suffice and subsequent width/fork shape arbitrary. For a general actual chain, a graph sufficient propagation bound at u<v is maxrank(v)≤2 minrank(u), e.g. d_L(v)+1+inc_L(v)≤2(d_L(u)+1); for a true cover use 1+|I_L(u)∪I_L(v)|≤d_L(u)+1 (see original source). These are actual supports, not bare approximate ranks.

## Concrete true one-spectator failure boundary

The rank-doubling guard cannot be removed just because L differs from a chain by one label. Take actual P on six labels x,y,u,z,b1,b2 with relations generated by y<u<b1, y<z<b2, x<b1,b2. Exactly two minima x,y; maximum incomparability degree 3. L_x={y,u,z}, a fork (chain y<u plus one spectator z); L_y={x}. Delete x: y first, then arbitrary shuffle of the two chains u<b1 and z<b2, exactly six true words. Two have initial L-run i=2, four i=3, true Z=2*3+4*4=22. Exact restoration counts give f(y)=6/22=3/11<1/3, f(u)=f(z)=15/22>2/3 (the actual L ranks of u,z each 2 or3 equally; i+1≥3 always). Thus all THREE fixed x-vs-L comparisons are unbalanced despite favorable start and one spectator. The actual automorphism exchanging u↔z and b1↔b2 yields P(u<z)=1/2, so this is not a counterexample to the conjecture. It is a genuine obstruction to replacing the actual rank propagation by a bare near-chain assumption.

## Exact general degree-escalation envelope

Take a minimal x with actual L a chain of length ℓ≥1, opposite actual minimum y=u_1, b_act true number of B successors not above all L, J=b_act+1, and h the #B incomparable to y, so deg_P(y)=h+1. Suppose h≤ℓ−1 (opposite degree ≤degree of x). The signed two-cut support envelope gives f(y)≤1−1/(1+H), with
H≤ H_ℓ(J) = Σ_{r=1}^{min(ℓ,J)} (J)fall_r/(J+ℓ−1)fall_r,
because k=1 and the first actual B successor of y has rank ≤h+1≤ℓ. Any actual J bound can be used; J≤Δ from the true top of L incomparability budget. The original true word averaging is retained. H_ℓ increases in J termwise. The exact hockey-stick identity of original source yields
H_ℓ(J)=J/ℓ−(J/ℓ) ∏_{r=1}^{ℓ}(J−r)/(J+ℓ−r),
where the product is set to zero for J≤ℓ (it includes a zero and corresponds to saturation of the sum). If H_ℓ(J)≤2, then f(y)≤2/3; full chain rank propagation proves balance.

The precise integer threshold for this particular conservative escalation envelope is:
- ℓ=1,2: all J (at most two terms each ≤1).
- ℓ=3,4: J≤9. By monotonicity it suffices to calculate four ordinary endpoints from displayed formula: H_3(9)=109/55<2, H_3(10)=68/33>2; H_4(9)=85/44<2, H_4(10)=589/286>2.
- ℓ≥5: exactly J≤2ℓ. For these, H_ℓ(J)≤J/ℓ≤2. To see J=2ℓ+1 already fails envelope, apply log-concavity in r to log[(J−r)/(J+ℓ−r)], whose second derivative is negative. Jensen gives product ≤[(3ℓ+1)/(5ℓ+1)]^ℓ at J=2ℓ+1. Therefore tail numerator J times product ≤(2ℓ+1)(8/13)^ℓ≤11(8/13)^5=360448/371293<1. The last bound decreases for ℓ≥5 since consecutive ratio is at most (13/11)(8/13)=8/11. Thus H_ℓ(2ℓ+1)>2, and monotonicity handles larger J. This is exact threshold of the derived upper envelope only, not proof of a realizable worst-case poset beyond it.

Consequently for any actual minimal x with incomparable set a chain, if actual active upper support J is within the threshold above and no balance, the opposite actual minimum y must have strictly greater true degree. This is a cross-Δ sufficient condition depending on actual active support and not total P size; can use Δ in place of J when convenient. The D9 previously signed escalation is a direct corollary for all ℓ (for ℓ≥5 prior stronger J≤2ℓ direct start bound holds without assumption on opposite degree). If both true incomparable sets chains, the independent all-degree orientation argument above closes even when this envelope exceeds2.

No assertion that all finite posets have such a chain or trunk. No width case table, no finite input sign scan, and no other exterior assumptions needed when looking at entire P.



## 1205gb — common true interval intersection, fixed-path Hodge residuals, mixed tail cancellation
Width/degree-independent extension of all-antichain original-law mechanisms 1205fx/fy/ga and common-floor stick paths 1205fc–fn. No new coverage claim.

### I. Actual fixed comparisons and exact pointwise decomposition
Fix an antichain A of t≥2 actual names. Remove all A, keep the actual exterior poset E with its true relations. In a genuine exterior word and at fixed exterior coordinates, selected roots have independent uniform coordinates on actual true intervals I_i=[L_i,U_i], using last actual predecessor and first actual successor (sentinels allowed). The original P exterior law is true base Gamma gaps weighted by ∏|I_i|. Nothing is replaced by reference windows.

Assume in every genuine exterior word considered the full common intersection [L,U]=[max_i L_i,min_i U_i] has positive rank (hence positive length except null boundaries). A sufficient true structural guard is that actual union of all lower supports is strictly below actual union of all upper supports in the exterior, with empty sides vacuous; then last lower precedes first upper in every word. Another sufficient guard: one actual selected root's omitted set equals ∩_i M_i, i.e. its supports contain both respective unions and its real window is exactly the full core. These are sufficient, not necessary. If disjoint-common-core words are allowed, the theorem below cannot silently discard them; one must separately bound them and retain their true weights.

Let W=U−L, and for each root actual left/right protrusion lengths A_i=L−L_i≥0,B_i=U_i−U≥0. Total actual length V_i=W+A_i+B_i. Write l_i=A_i/V_i, r_i=B_i/V_i, q_i=W/V_i, δ_i=l_i+r_i, g_i=l_i−r_i. These depend on actual exterior coordinates. For any fixed oriented pair i→j let m_ij=2P(i before j|actual ext coordinates)−1.

Split each independently sampled actual root coordinate into three categories left of common core, inside core, right of core. Conditional same-category core comparison has mean0. Distinct-category comparisons are deterministically ordered; their net skew is
(l_i−r_i)q_j−(l_j−r_j)q_i+l_i r_j−r_i l_j = g_i−g_j+r_i l_j−l_i r_j.
Within same left and right tails let their conditional uniform comparison skews be m^-_{ij},m^+_{ij}; zero-length tails give zero contribution. Therefore exact original comparison decomposition
m_ij = g_i−g_j + R_ij,
R_ij= r_i l_j−l_i r_j+l_i l_j m^-_{ij}+r_i r_j m^+_{ij}.
In particular |R_ij|≤δ_iδ_j, since each same-tail skew has absolute value≤1 and cross determinant is bounded by sum of its two product magnitudes.

Consequently for an arbitrary fixed directed nonnegative weighted comparison path/graph with coefficients w_ij,
Σ w_ij m_ij = Σ_i (outweight_i−inweight_i)g_i + Σ w_ij R_ij.
This is an exact gradient plus second-order residual identity at actual exterior coordinates, simultaneously for every fixed graph. A closed weighted flow cancels its gradient. An unweighted Hamilton path Q on the t labels has expected conditional score
H_Q≤g_start−g_end+Σ_{e in Q} δ_tailδ_head≤δ_start+δ_end+Σ_{e in Q} δ_tailδ_head.
No local cap order or pair determines Q; any original fixed direction path is uniformly bounded. These linear inequalities may then be averaged under the same actual true exterior measure. In a no-balanced poset the strict global strong directions on A form a transitive tournament (a directed triangle with every probability>2/3 impossible since at most two of its edges can occur in each extension). Thus a fixed original global Hamilton path with full score>(t−1)/3 exists and is contradicted by any true uniform upper≤(t−1)/3.

### II. Original all-root Gamma common-core moment bound
Fix a true exterior word with positive full core. The union span is [min_i L_i,max_i U_i], containing every true root interval. Let u≥1 be the elementary-gap rank of its common core and s≥0 total rank of union-span portions to its left/right. Define T=W/(union span length). If s=0 all windows coincide, true skew0 for every pair. Otherwise under base Gamma gaps T~Beta(u,s), independent of union total S, normalized gaps in core and tail union separately, and all exterior gaps outside union. Condition on those independent base variables. Each actual root interval covers all W and lies in the union, so its volume factor is S[T+c_i(1−T)] with c_i∈[0,1] fraction of union tail length included in that window. Thus it is nonnegative and nondecreasing in T. Each actual root whose original interval is exactly the common core in this true exterior word has c_i=0 and contributes a forced T factor. Let p be any lower bound on their number in the true word (or exact count; a word-dependent count is valid for uniform numeric bounds). The remaining all-root volume factors are nondecreasing, so after factoring T^p, the true conditional T stochastically dominates Beta(u+p,s) by monotone likelihood ratio/positive Chebyshev. This is the actual full ∏V_i tilt, not merely pair-only factors and not a virtual common-floor law. All p factors are counted once.

Since δ_i=1−W/V_i≤1−T for every i, the same true word law yields
E δ_i ≤ μ:=s/(u+p+s),
E δ_iδ_j ≤ τ²:=s(s+1)/[(u+p+s)(u+p+s+1)].
Therefore every original fixed Hamilton path has true word score upper
B(u,s,p;t)=2μ+(t−1)τ².
If the true exterior-word weighted average of this upper is ≤(t−1)/3, a balanced actual pair exists as in I. In particular a uniform word cap on B suffices. Parameters can change by word but always numerically evaluate the same original path uniformly; never select pair/path after sorting. This is a joint path criterion: it need not require every original edge to satisfy a standalone small-loss bound.

Concrete actual non-twin parameter instance: take E a chain of 31 labels with rank sentinels 0 and32. Six actual mutually incomparable roots have predecessor/successor caps [0,26],[6,32],[1,27],[5,31],[2,28],[4,30], each lower support the true prefix up to lower cap and upper support true suffix from upper cap (sentinels empty). The common intersection [6,26] ensures no exterior path can force two roots comparable. All six profiles are distinct. u=20,s=12,p=0 in the sole actual exterior word (chain), every root window length rank26. The path upper is 2·12/32+5·12·13/(32·33)=131/88<5/3; it applies to every fixed path on all six names. The extreme pair [0,26],[6,32] has actual E-only raw loss rank ratios 6/26+6/26=6/13>1/3, so the simple direct pair criterion need not certify each edge; even the 1205fy crude crossing sufficient inequality fails for that extreme pair (i0=20,s=12 gives 420<558). This example illustrates scope of the joint bound, not a claim that no other fixed pair can be certified more directly. Degree exactly30 (each root has 25 omitted chain labels + five other roots, every exterior degree≤6), width7 (the six roots plus a common-core chain label, exterior itself chain). Scale all cap indices by any integer n≥1 to get E chain of length32n−1, width7, degree26n+4 unbounded; same common-core cap ratios and the second moment bound only improves. This is a real Δ≫width family, with no equal chosen-root profiles.

### III. Sharper residual when true left/right tails compensate
The common-tail skews are exact because left tails share upper endpoint and right tails share lower endpoint:
m^-_{ij}=(A_i−A_j)/max(A_i,A_j),
m^+_{ij}=(B_j−B_i)/max(B_i,B_j),
with products zero when one relevant tail is absent. Thus the exact residual numerator after multiplication by V_iV_j is
B_i A_j−A_i B_j + min(A_i,A_j)(A_i−A_j)−min(B_i,B_j)(B_i−B_j).
The cross determinant in normalized terms is (δ_i g_j−g_iδ_j)/2, bounded in absolute value by half of δ_i|g_j|+δ_j|g_i|.

For F(a,b)=min(a,b)(a−b) on nonnegative arguments, F is continuous, piecewise polynomial and differentiable almost everywhere. On a≤b, ∂_a F=2a−b (absolute≤b), ∂_b F=−a; on a≥b, ∂_a F=b, ∂_b F=a−2b (absolute≤a). Along the line segment from (A_i,A_j) to (B_i,B_j), the function is absolutely continuous (piecewise polynomial, crossing the diagonal at most once, with the diagonal case immediate). Integrating the derivative bounds gives
|F(A_i,A_j)−F(B_i,B_j)|≤(1/2)[(A_j+B_j)|A_i−B_i|+(A_i+B_i)|A_j−B_j|].
Divide by V_iV_j and combine with cross determinant. Hence the refined simultaneous residual bound is
|R_ij|≤min(δ_iδ_j, δ_i|g_j|+δ_j|g_i|).
This is a genuine tail-balance complement: even if total protrusion volumes large, nearly canceling actual left-right asymmetries reduce the higher-order path error. Fixed directed weighted comparisons still telescope the same signed g potential; do not replace each edge by a favored orientation. If all actual exterior ranks possess a reflection pairing within each word that reverses left/right tail positions for every selected root, with actual base Gamma shapes and full ∏V_i invariant, then each actual fixed comparison is reversed by the coordinate reflection while preserving the law, giving global skew0. This exact symmetry is an additional actual guard, not implied by equal individual tail rank counts in unrelated windows.

### IV. True Gamma near-symmetry second moments (no independence assumption between ratios)
In a fixed true word, let j_i,k_i be elementary ranks of root i's left/right protrusions, n_i=j_i+k_i. If n_i=0 then g_i=0. If one side zero and other nonzero, use |g_i|=δ_i. Otherwise base Gamma tail split P_i=A_i/(A_i+B_i)~Beta(j_i,k_i), independent of tail total, normalized gaps separately in the two tail portions, and all gaps outside those two portions (including common core). Condition on these variables. Own actual window length V_i is constant; each of the other t−1 actual root volume factors is a nonnegative linear combination of 1,P_i,1−P_i because its intersection with the two fixed normalized tail pieces contributes respective nonnegative coefficients and all remaining lengths are constant. Thus the actual full tail split law conditionally is a positive mixture Beta(j_i+a,k_i+b), a+b≤t−1. No assumption that different roots' tail splits are independent after true volume weighting.

For any component with j_i,k_i>0, the mean of 2P_i−1 has magnitude at most (|j_i−k_i|+a+b)/(n_i+a+b)≤(|j_i−k_i|+t−1)/(n_i+t−1). Its variance ≤1/(n_i+a+b+1)≤1/(n_i+1). Since |g_i|≤|2P_i−1|, true conditional mixture and then actual averaging yield
E g_i²≤min(1,[(|j_i−k_i|+t−1)/(n_i+t−1)]² +1/(n_i+1)).
Combine with II's E g_i²≤E δ_i²≤τ² to define a per-word γ_i² bound (take zero n_i→0 exact, one side zero→τ²; otherwise min of τ² and displayed bound). Cauchy-Schwarz under the true same word law and III then give
|E R_ij| ≤ min(τ², τ(γ_i+γ_j)),    |E g_i|≤γ_i.
For any fixed Hamilton path its actual word score is bounded by
γ_start+γ_end+Σ_edges min(τ²,τ(γ_i+γ_j)),
or the more precise signed expected endpoint potential if available. Weighted fixed graphs use their actual incidence coefficients. The true whole exterior weighted average gives a joint criterion without multiplying marginal probabilities from different words. This rigorously combines common-core concentration and left/right tail rank balance; each mechanism can compensate the other, and there is no claim of automatic global large-Δ coverage.



## 1205gc/gd — actual fixed strong-direction flow, graph coloring, root-specific Gamma moment pricing
General mechanism after 1205gb, the preceding actual common-intersection Hodge residual section. No D9 count and no conditional choice of original comparisons.

### I. Exact graph-path certificate under a common true averaged potential and residual bounds (1205gc)
Fix an actual antichain and one true full law from the poset. For each named pair let m_ij=2P(i<j)−1, and suppose the actual Hodge decomposition gives m_ij=G_i−G_j+Rbar_ij, where G_i is the true full expectation of its named coordinate potential and |Rbar_ij|≤b_ij (b symmetric nonnegative). These are estimates under one and the same full original law, not differing chart measures. Let true potential interval bounds ℓ_i≤G_i≤u_i be available.

If no balanced pair, global strong directions i→j mean actual m_ij>1/3; on a genuine antichain they form a transitive tournament (no strong 3-cycle). Any chosen subset of the true strong directions is a fixed DAG D. For each edge define c_ij=1/3−b_ij (allowed negative). Then
G_i−G_j>c_ij.
For any nonempty directed path P from s to t, telescoping yields Σ_{e∈P}c_e<u_s−ℓ_t. Thus violation on any one fixed original direction path is a certificate. There is a useful exact limitation: given only the independent edge constants c and the potential box, existence of abstract potentials satisfying all strict edge differences is equivalent to these strict nonempty-path inequalities plus the individual boxes being nonempty. For weak inequalities, construct H_i=max over all directed paths starting at i (including length zero) of [ℓ_endpoint + sum c]; path inequalities give H_i≤u_i and edge extension gives H_i≥c_ij+H_j. For strict inequalities, there are finitely many nonempty DAG paths; if each inequality has strict slack choose ε>0 less than the minimum slack divided by path length and use c+ε in the weak construction. Length-zero paths only require ℓ_i≤u_i. This is an exact algebraic feasibility statement for the abstract bounds, not a sufficient realization theorem for probabilities or a poset.

For any nonzero nonnegative weight vector w on fixed D edges, let div_i=outweight_i−inweight_i. True strong inequalities imply
Σ_e w_e c_e < Σ_i div_i G_i ≤ Σ_{div_i>0} div_i u_i + Σ_{div_i<0} div_i ℓ_i.
If a proposed weight vector violates this, a path certificate already exists. Indeed add a super-source edge to each positive-divergence vertex of that amount and a super-sink edge from each negative-divergence vertex of opposite value. The augmented w is a conserved source-sink flow at original vertices; the DAG is acyclic, so it decomposes into nonempty directed source-to-sink paths, whose original edges form nonempty fixed paths from positive div to negative div. Endpoint charges in their weighted sum are exactly the right-hand side. If every path had strict inequality its sum would also be strict, contradiction. Conversely a single path is a weight vector. Thus optimizing arbitrary nonnegative fixed edge weights under only this interval-potential/edge-majorant information reduces exactly to a longest directed path adjusted for actual endpoint budgets. No need to rerun generic LP, and no statement about stronger joint residual inequalities beyond these independent caps.

These graph facts themselves are classical difference-constraint/flow facts. New contribution is their application to true named comparison potentials and actual shared window-derived residual estimates, keeping the original whole-law directions fixed.

### II. Direction-independent coloring screen on the actual window residual graph
For any chosen fixed subset B of actual incomparable names and β<1/3, form an undirected graph G_β on B with edge ij iff the globally valid symmetric b_ij≤β. This graph is computed from one original full-law bound, not local exterior conditions or actual majority directions per word. If no balanced pair, orient edges by the fixed true global strong order. On every G_β arc c_ij≥1/3−β>0. A DAG with longest directed path L edges is properly vertex-colored by the length of the longest incoming path ending at each vertex, using 0..L, since a directed edge increases this rank strictly. Therefore L≥χ(G_β)−1 (the DAG case of the known Gallai–Hasse–Roy–Vitaver path/color phenomenon; not a claimed new graph theorem).
Consequently a sufficient actual balance criterion is
(χ(G_β)−1)(1/3−β) ≥ max_{i∈B}u_i−min_{i∈B}ℓ_i.
It can be applied on any fixed actual induced subset B and/or any connected component, retaining the original full law and true edge bounds. The criterion requires χ(G_β)≥2 (a nonempty directed path); χ=1 does not by this inequality alone imply a balanced pair. Equality suffices against strict strong inequalities along a nonempty path. With symmetric potential bounds |G_i|≤γ_i, the right side ≤2max_B γ_i. A known lower bound on χ (e.g. clique size) suffices; no exact coloring computation required. Optimize β over globally valid thresholds, not separately by word. This gives a family of actual graph functions, complementary to the fixed-path optimization when the strong orientation itself is unknown.

### III. 1205gd — actual per-root Gamma loss moments, rather than worst union tail span
Use 1205gb's common real intersection core of positive rank in every considered original word, with actual full all-A volume tilt ∏|I_i|. In each true word let u≥1 be the common-core gap rank, k_i≥0 the actual left+right protrusion rank of root i, and p the number (or valid lower bound) of original actual windows exactly equal to the common core in this word. For k_i=0, true δ_i=0. For k_i>0, split the true root interval into common core and its own (possibly disconnected) protrusion union. With base Gamma, loss ratio T_i~Beta(k_i,u), independent of root total length Y, normalized gaps in its loss/core portions separately, and all gaps outside its interval. Condition on these base variables. Every actual root window contains all the common core; its length as a function of T_i is C+Y[aT_i+(1−T_i)] with a∈[0,1], hence nonincreasing (own factor Y constant). Each p actual core-equal root (not root i, since k_i>0) contributes a pure positive multiple of (1−T_i), so after factoring all p, the remaining actual volume factors nonincreasing push the true conditional loss distribution stochastically below Beta(k_i,u+p). This is the original full A law, not a smaller selected-subset law. Zero-shape cases use exact endpoints.

Consequently in the true word law
E δ_i≤k_i/(u+k_i+p),
E δ_i²≤τ_i²:=k_i(k_i+1)/[(u+k_i+p)(u+k_i+p+1)].
The p factors are counted once, and actual word-dependent rank parameters are kept under their genuine W averaging. This improves gb's global union tail rank s for roots with individually shorter protrusions.

Use gb IV's true left/right imbalance second moment bound (or any stronger true bound) and combine with τ_i² to obtain actual word bounds γ_i(word)²≥E[g_i²|word], with γ_i(word)²≤τ_i² available by taking their minimum. Define global constants
α_i²=E_true exterior word τ_i²,
γ_i²=E_true exterior word γ_i(word)².
These are upper bounds for actual E δ_i² and E g_i² under one full original measure. They may be majorized uniformly if the word law is not evaluated, provided the same valid bounds are used on every original word. Then by gb's exact residual and Cauchy-Schwarz,
|G_i|≤γ_i,
|Rbar_ij|≤b_ij:=min(α_iα_j, α_iγ_j+γ_iα_j).
This is a true globally defined residual graph; no independence of per-root ratios is claimed. It supplies the edge weights and potential box in I–II.

A structural vertex-pricing bound for any fixed subset B of k≥2 actual roots (still evaluated in the full original A law and core; do not integrate a new B-only model). For any fixed Hamilton path on B,
Σ_{edges}α_iα_j≤(1/2)Σ_{edges}(α_i²+α_j²)=Σ_{i∈B}α_i²−(α_start²+α_end²)/2.
The actual potential term is G_start−G_end≤γ_start+γ_end. Thus all fixed original paths on this subset have score at most
Σ_{i∈B}α_i² + max_{s≠t∈B}[(γ_s−α_s²/2)+(γ_t−α_t²/2)].
If ≤(k−1)/3, some actual pair balances. This can absorb a few large-tail roots by many small-tail roots instead of charging the worst tail on all edges. It does not require knowing the global strong order: if no balance, its restriction to B is a fixed Hamilton strong path and violates this uniform bound. Subset selection can be based on the global actual graph parameters, never on a word-local orientation.

A second analogous pricing from the mixed tail bound: for any fixed λ>0 set P_i=λα_i²+γ_i²/λ. Since α_iγ_j+γ_iα_j≤(P_i+P_j)/2 by weighted AM-GM, use the preceding bound with P in place of α² but γ unchanged. Choose λ only from the global true data (one value for the proof), not wordwise. More generally any nonnegative vertex prices P_i satisfying b_ij≤(P_i+P_j)/2 on all actual pairs in B give this bound; with asymmetric actual potential ranges replace the endpoint term by max_{s≠t}(u_s−ℓ_t−(P_s+P_t)/2). This is an order-uniform sufficient relaxation, not claimed the exact optimal path score. If the true strong path is known, section I's actual edge/path bounds are sharper.

### IV. Concrete actual graph/vertex-pricing example with two large-tail roots
Take E a chain of 79 names with rank sentinels −30 and50 (80 gaps). Select ten actual pairwise incomparable roots. Eight smaller-tail roots have true windows [−k,20], k=1,...,8; the two large-tail roots have [−30,20] and [0,50]. Each root's actual lower support is chain prefix up to its lower cap and upper support chain suffix from its upper cap; sentinels mean empty support on that side. Thus all have common true core [0,20], union [−30,50], and distinct support sets; none is a repeated-profile twin. No root-root comparison can be forced through exterior labels because all windows overlap positively. Width exactly11: the ten roots plus one common-core internal chain name form an antichain, while exterior itself chain. Max incomparability degree exactly58: a large-tail root has 49 exterior omitted names plus the other nine roots, other roots fewer, each exterior name incomparable with at most ten roots.

There is a unique actual exterior word, u=20,p=0, k_i=1,...,8,30,30. Our root-specific moment bounds are α_k²=k(k+1)/[(20+k)(21+k)], and all tails one-sided so use γ_k=α_k. For the eight small tails α_i²≤18/203<9/100, for the two large tails α²=31/85<37/100, every γ_i<61/100. Hence the residual upper-bound graph G_{β} at β=9/100 contains the small-tail 8-clique. It is not complete as a graph of the chosen upper bounds (large-large b=31/85>β). χ≥8, so section II threshold gives (χ−1)(1/3−9/100)≥511/300>122/100≥global potential range. Thus any original fixed strong order is contradicted. This uses the one full ten-root actual law.

Also section III's whole-ten vertex pricing gives Σα_i²<8·9/100+2·37/100=146/100, endpoint term≤122/100, total <268/100<3=(10−1)/3. Both mechanisms absorb the two large tails. The uniform maximum-root square bound, by contrast, already has nine edge charges 9·31/85>3 before endpoints, and the older full-union s=60 bound is also worse. This is a concrete true graph/heterogeneous moment example, not an assertion that no more elementary individual pair argument might also work on this poset. Scaling rank lengths increases Δ while width fixed; no new D9 coverage count.



## Common interval residual: exact near-mirror, near-equal-width formula and true all-root Gamma second-order rank estimates
This strengthens 1205gb III–IV under genuine pair rank-width conditions; not a D9 net claim. Original selected t roots an actual antichain, real exterior word and actual common interval [L,U] of positive rank u≥3 (can be full common intersection or any actually shared inner interval with endpoints fixed by the word; no local pair choice of core). Conditional true root coordinates independent uniforms on actual intervals, original exterior Gamma law weighted by full ∏V_i, as 1205gb. Write W=U−L, left/right protrusion raw lengths A_i,B_i≥0, raw total tail T_i=A_i+B_i, signed imbalance D_i=A_i−B_i, window length V_i=W+T_i; normalized g_i=D_i/V_i. Let ΔT=T_i−T_j, ΔD=D_i−D_j, and h(x)=x|x|. For fixed pair i→j, actual comparison skew m=g_i−g_j+R_ij.

### Exact formula
From gb,
V_iV_j R_ij=B_i A_j−A_i B_j+F(A_i,A_j)−F(B_i,B_j), F(a,b)=min(a,b)(a−b).
Identity F(a,b)=(a²−b²−h(a−b))/2. Also B_iA_j−A_iB_j=(T_iD_j−D_iT_j)/2. Substitute and collect:
V_i V_j R_ij=(ΔT)(D_i+D_j)/2−[h((ΔT+ΔD)/2)−h((ΔT−ΔD)/2)]/2.
The bracket Ψ has exact two branches:
- |ΔT|≥|ΔD|: Ψ=|ΔT| ΔD (both h arguments have same sign).
- |ΔT|≤|ΔD|: Ψ=sgn(ΔD)(ΔT²+ΔD²)/2 (opposite signs; equality agrees).
Hence |Ψ|≤max(|ΔT|,|ΔD|)|ΔD|≤|ΔT||ΔD|+(ΔD)². In particular
2V_iV_j |R_ij|≤|ΔT|(|D_i|+|D_j|+|ΔD|)+(ΔD)².           (1)
If actual raw widths equal T_i=T_j (a pointwise identity, not inferred from equal ranks), V same and exact R_ij=−ΔD|ΔD|/(4V²)=−(g_i−g_j)|g_i−g_j|/4. This is truly quadratic in near-mirror endpoint skew difference. More generally if actual widths differ little and individual mirror imbalances little, (1) is quadratic in those parameters. Ordinary equal rank cap lengths do NOT guarantee equal actual raw Gamma widths; the following true estimates address that distinction.

### Entire true all-root tilt as finite positive shape mixture
Fix genuine exterior word. Its raw elementary gaps G_h independent Gamma with unit shapes (or grouped known positive integer shapes); each V_l=Σ_{h in actual long interval l} G_h. The full actual restoration factor ∏_{l=1}^t V_l is a polynomial with nonnegative coefficients, homogeneous degree t. Expand as sum of monomials ∏ G_h^{ν_h}, |ν|=t. Conditional density therefore exactly a positive mixture of independent Gamma vectors with shapes original+ν_h, same unit scale. This uses all selected labels simultaneously and no independence after mixing. Zero shape degenerate gaps can be removed. In each independent component, sums on disjoint actual gap sets are independent, in particular W independent of all tails. Its shape≥u, so E W^{-2}≤1/((u−1)(u−2)).

For given pair, let n_i/n_j be total elementary tail ranks, a_i/a_j the signed left-minus-right tail rank differences. Each D_i is signed ±1 sum of actual tail gaps. ΔT and ΔD are signed sums with coefficients in {−1,0,1}: because both windows use same common inner interval, any overlapping tail gap has the same left/right sign, so no coefficient ±2. Therefore in any mixture component, means/variances satisfy
E D_i² ≤ M_i=(|a_i|+t)²+n_i+t,
E D_j² ≤ M_j=(|a_j|+t)²+n_j+t,
E (ΔT)² ≤ M_T=(|n_i−n_j|+t)²+n_i+n_j+t,
E (ΔD)² ≤ M_D=(|a_i−a_j|+t)²+n_i+n_j+t.
The original means are those rank sums; total shape shift t changes a signed mean by at most t, and total variance (sum squared coefficients times new shapes) increases by at most t. These bounds are uniform over mixture components. By (1), V_iV_j≥W², independence of W and tails componentwise, then Cauchy-Schwarz componentwise and averaging the true positive mixture:
E_true |R_ij| ≤ [sqrt(M_T)(sqrt(M_i)+sqrt(M_j)+sqrt(M_D))+M_D]/[2(u−1)(u−2)].
This holds for each fixed pair uniformly, not an adaptive pair selection. For the potential, total V_i is sum of independent Gamma core+tails in each component; expectation of each tail fraction equals its shape fraction, hence
|E_true g_i| ≤ (|a_i|+t)/(u+n_i).
The product tilt need not preserve exact mirror zero, but this controls signed mean more tightly than sqrt(second moment). Original fixed weighted graph sums telescope g with true incidence coefficients as in gb; use these bounds per actual word and same true word weights.

### Asymptotic significance and actual scope
If t fixed and u,n_i,n_j are of order N (common core rank at least cN, total tails at most C N), while rank differences |n_i−n_j|, |a_i|,|a_j| remain bounded, the fixed pair residual E|R_ij|=O(N^{-1}) and |E g_i|=O(N^{-1}). This gives genuinely second-order expected near-mirror/near-equal-width cancellation under actual Gamma fluctuations (each normalized raw fluctuation of order N^{-1/2}); it is stronger than blindly applying E|g|=O(N^{-1/2}) in gb for that pair. The full common intersection necessarily has at least one root with zero left protrusion and one with zero right protrusion, so one must not assert all roots have balanced large protrusions relative to the FULL intersection. Choose any genuinely shared inner interval if seeking this bound for all, or apply only to fixed pairs satisfying the stated ranks. Equal raw lengths across distinct windows are generally not guaranteed by equal ranks. No universal large-Δ or new D9 count claim; this is a precise cross-parameter moment/geometry identity.
Concrete shared INNER-core family (nonidentical profiles): take E a true chain of 6N−1 labels (sentinels0,6N), fix inner interval ranks [2N,4N]. For t fixed roots and distinct bounded integers s_i, assign actual caps [N−s_i,5N−s_i] (N>max|s_i|). Every interval contains inner core rank2N, has equal total tail rank2N and signed imbalance2s_i, all actual profiles distinct and mutually incomparable; selected misses 4N−1 actual chain labels plus t−1 roots, max degree4N+t−2, width t+1. Thus this true family has O(N^-1) expected residual and signed potential bounds on every fixed pair, without claiming equal raw widths. This explicit family is a demonstration of the near-mirror second-order scale, not a claim no simpler support-overlap theorem applies.



## Actual fork rank failure and complementary arm/neutral prefix theorems

Companion to global minimal x slot rank mechanism. Assume actual subset M consists of x,y,u,z and B, with true L_x={y,u,z}, y<u,z, u∥z, x below every B, y below every B, x∥y,u,z, no B→L (automatic). If whole P, x,y actual minima. More generally M may be an actual module with identical exterior predecessor/successor sets for every M name: conditional common interval yields uniform internal law and all conclusions transfer; arbitrary outside deadlines do not qualify.

### Exact true fork prefix law (general B)

Fix each actual internal extension σ of B, retaining all true support and internal constraints. Let a(σ) be number of initial B names before first actual successor of z (sentinel |B| if none) and b(σ) similarly before first successor of u. Since y below all M except x, after deleting x it is first. Restore u,z:
- Both initial before B (i=3 in original L-run including y): exactly one u<z and one z<u, each gives 4 x-slots.
- u initially, z later (i=2): a positive slots for z; reverse has b positive slots. Each gives 3 x-slots.
- Both later (i=1): u in positive slots s=1..b, z in 1..a. Each common slot admits two internal orders. Exact C=ab+min(a,b), each placement gives 2 x-slots. No i=0 under y<B.

All formulas use true original total per σ H=8+3(a+b)+2C. Uniform average over σ is legitimate ONLY for unnormalized counts; each probability is ratio of averages. Let A=E a, B'=E b (B' is scalar, not label set), C'=E C. Define t=min(a,b), D=Σ_{s=1}^b (a−s+1)_+, and T=E[t(a−b)]. D counts true u<z paths when both in positive slots (one of two same-slot orders); 2D−C=t(a−b). Then exact Z=8+3(A+B')+2C' after dividing common #σ, and numerators:
x<y: 2+A+B'+C'
x<u: 5+2A+3B'+2C'
x<z: 5+3A+2B'+2C'
u<z: 4+3A+2 E D.
All formula counts are original full x-restorations, not conditional unweighted comparison. In particular P(x<y)≤1/2, and the absence of balance there forces C'<2; each x<u,x<z≥1/2 by true L-rank≥2. Their upper-threshold prices 3num−2Z respectively −1+3B'+2C' and −1+3A+2C'. For u<z price is −4+3A−6B'+3T−C'; also 2num−Z=3(A−B')+2T. These are exact candidate criteria for arbitrary true B; not yet a full arbitrary-support theorem. The crucial C'<2 is an actual neutral-prefix budget.

### Pure independent arm theorem, sharp selected-pair Δ14

Let B=U⊔V, sizes m,n≥0. u below all U and incomparable all V; z below all V and incomparable all U. No cross U/V; their internal posets arbitrary. Thus in B word the two actual arms independently shuffle given their internal extensions, and a=initial U-run,b=initial V-run, one zero so C'=T=0. Fixed true arm extensions all have same shuffle counts; multiply by e(U)e(V), preserving exact original law. E a=m/(n+1), E b=n/(m+1) by standard weak compositions or symmetric gaps (the n+1 gaps between V names receive total m U's, each has same average under free shuffle). Thus x<y<1/3, x<u>2/3 iff 3n/(m+1)>1, x<z>2/3 iff 3m/(n+1)>1. If m≥n, P(u<z)≥1/2; to exceed2/3 requires
D(m,n)=3m/(n+1)−6n/(m+1)>4.
If n=0, x<u≤2/3 and ≥1/2, done. Otherwise selected-pair failure implies m≤3n−2. D increasing m, decreasing n. At max m=3n−2:
D≤7−15/(n+1)−2/(3n−1), ≤4 for n≤4 (strict). Thus failure requires n≥5. For m≤12, D≤D(12,5)=6−30/13<4. Hence if maximum actual incomparability degree Δ≤14, some actual x/u, x/z, u/z is balanced: z incomparable to x,u and all U implies m≤Δ−2, dual n≤Δ−2. No finite shape enumeration. This holds arbitrary actual arm internal posets. More generally m,n≤12 directly suffice.

Sharp selected-pair boundary at Δ15: m=13,n=5, both arms actual chains. Then m=3n−2, D=13/2−15/7>4; x<y<1/3, both x<u,x<z>2/3 and u<z>2/3. Actual Δ=15 (z has 15 incomparables, all others no larger). These four candidates are unbalanced; NOT a conjecture counterexample. It demonstrates sharpness of this fixed candidate family, not full balanced pair impossibility.

The earlier Δ3 six-name fork countercontrol m=n=1 gives P(x<y)=3/11, P(x<u)=P(x<z)=15/22, and u,z balanced by exact symmetry. Thus the pure arm transfer also explains why generic one-spectator rank propagation fails but another actual pair can rescue.

### One actual neutral gateway: all-degree complementary theorem

Now let B=U⊔V⊔{w}, m=|U|, n=|V|, both nonempty; same actual internal arm guards as above. The neutral w is incomparable to u,z and every U, is actually above x,y and strictly below every V. No other cross relations. Hence actual B word is free shuffle of an arbitrary true U internal word and the word w followed by true V internal word. All counts depend only m,n and original internal weights cancel.

Set p=(n+1)/(m+n+1), M=m/(n+2). In B word, a=number before first V = 1 plus #U before the second right name (w first in that right sequence), so A=1+2M by uniform weak gaps. b=initial (w,V)-run before first U, B'=(n+1)/(m+1) by same count. C positive exactly when w is first in B, probability p. Then t=1 and a=1+I,b=1+J, where I,J are initial U and V runs after w, one zero. Thus C=2+I+J, t(a−b)=I−J. Taking uniform remaining free shuffle gives
C'=p[2+m/(n+1)+n/(m+1)]=1+B',
T=p[m/(n+1)−n/(m+1)].
These follow by direct algebra and true prefix laws; in particular C'>1 and |T|≤C'.

If x,y balanced, done. Else P(x<y)≤1/2 implies C'<2, hence B'<1 or m>n. Consequently A>B', T>0, so P(u<z)>1/2 by exact fork formula. If u,z balanced, done. Else u<z strong and
−4+3A−6B'+3T−C' = −1+6M−6B'+3T−C' >0.

Then the fixed actual neutral comparison w<z is balanced. To count its numerator: let r=#U before w in σ; w is B slot position r+1, and a≥r+1 since w before all V. When u initially and z positive, z after w iff its slot is at least r+1; this gives a−r choices (each 3 x-slots). When z initially no success. When both positive, C placements only if w first, so every z positive position is after w (each 2 x-slots). Thus exact numerator N_wz=3E(a−r)+2C'=3(1+M)+2C', since E r=M. Lower threshold:
3N_wz−Z=−2+3M−3B'+4C'
> (3/2)(3C'−T−1)>0, by the strong u<z price, |T|≤C', C'>1.
Upper threshold:
3N_wz−2Z=−13−3M−6B'+2C'<0 since C'<2.
Therefore some actual pair x,y, u,z, or w,z is balanced, with NO DEGREE BOUND and arbitrary real internal arms. This is a complete complementary theorem for a single genuine neutral gateway below the entire V arm, no other cross constraints. It is not a theorem for arbitrary neutral support in B.

Concrete D9 obstruction to naively extending pure-arm selected pairs: m=6,n=1, take chains. Actual Δ=9 (z incomparable to x,u,w,U1..U6). A=5,B'=2/7,C'=9/7,T=5/7, exact Z=185/7. Hence P(x<y)=60/185<1/3, P(x<u)=129/185>2/3, P(x<z)=162/185>2/3, P(u<z)=147/185>2/3. Yet P(w<z)=81/185 balanced. This demonstrates why the pure-arm support guard is indispensable and the neutral comparison pays the true deficit. No conjecture counterexample.

All these results preserve genuine original labels, true B words and full x restoration denominators. No isolated chart decides which fixed comparison is chosen; final selection uses the original full probabilities and universal inequalities. No wider-class claim.



## 1205ge — signed comparison-path Hodge residual under true shifted supports and Gamma mark budget
General mechanism from gb, distinct from pointwise equal-real-window-width special identity. No D9 count.

### True guards and exact signed residual
Fix actual antichain A of t≥2 names, exterior E=P\A, common positive real window intersection in every true exterior word considered, and use full original volume tilt ∏ V_r as in the preceding common-intersection Hodge section. Suppose two fixed actual roots i,j have
D_i⊆D_j, U_i⊇U_j
(real opposite support inclusion, no adaptive pair). Then their actual lower caps satisfy L_i≤L_j and upper caps U_i*≤U_j* in every genuine word. At fixed exterior coordinates their uniform intervals are stochastically ordered, i's coordinate stochastically earlier than j's (same uniform quantile comparison). With independent actual marks, P(i before j|coords)≥1/2. Averaging original true law, if no balanced pair their actual strong direction must be i→j; equality itself is balanced.

With common core W and true left/right protrusion lengths A_r,B_r, V_r=W+A_r+B_r, this pair has A_i=A_j+a, B_j=B_i+b for a,b≥0. From gb's exact original Hodge residual m_ij−(g_i−g_j), where m=2P−1 and g_r=(A_r−B_r)/V_r, substitute the mins of same-tail kernels. The exact residual numerator is
V_i V_j R_ij = B_i A_j−A_i B_j + A_j(A_i−A_j)+B_i(B_j−B_i)
= (a−b)(A_j−B_i)−ab.
This is a signed identity at actual coordinates; no equal-real-width condition. A bound on its true expectation is not automatically of one sign, so retain the real law.

### Exact true Gamma cancellation and mark budget
In a fixed actual exterior word, the nonnegative lengths a,b,A_j,B_i are sums of four disjoint actual elementary-gap segments; common core and all other gaps are separate. Write their actual ranks as d_L,d_R,r_L,r_R. For simplicity the sufficient rank inequalities below use d_L,d_R>0; rank-zero segments are deterministic zero and may be omitted, never treated as an invalid Gamma shape0 density. r_L or r_R may be zero exactly. The base independent unit Gamma gap representation gives independent positive-shape Gamma segment sums after conditioning on normalized gaps *within each actual segment* (independent of its total), and on all gaps outside these segments when desired. Other root interval endpoints may cut through segments, but their actual window lengths are then nonnegative linear combinations of segment sums and outside constants, with fixed conditional coefficients equal to actual covered fractions. This is simply the true interval length decomposition, not an artificial shape relaxation.

True full exterior tilt is ∏_{r∈A}V_r. When integrating the fixed edge residual numerator, its V_iV_j denominator cancels those two actual volume factors *exactly*. The remaining t−2 actual interval factors form a positive ordinary polynomial in the independent segment sums, degree≤h:=t−2 (constants allowed). Each nonzero monomial gives a positive independent Gamma moment normalizer and shifted actual shapes
d_L+x, d_R+y, r_L+z, r_R+w, with nonnegative integer increments x+y+z+w≤h
(other segments may consume remaining marks). No monomial uses a deterministic zero segment with positive exponent and nonzero weight. The true original unnormalized residual integral in this word is the sum of these monomial integrals, each with a positive scale. The homogeneous degree of residual numerator times remaining factors is t, the same as ∏ V_r, so replacing the ordered simplex gaps by independent Gamma gaps preserves their ratio by a common positive total-scale moment. The normalizer is the actual positive full window-volume integral. No per-word change of edge direction or probability law.

By independent Gamma first moments, the expected signed numerator under each such monomial tilt is precisely
P=(d_L−d_R+x−y)(r_L−r_R+z−w)−(d_L+x)(d_R+y).
Hence a sufficient rank criterion ensuring the whole actual word residual ≤0 is
d_L d_R ≥ max_{0≤q≤h} [(|d_L−d_R|+q)(|r_L−r_R|+h−q)].
Proof: put q=x+y, z+w≤h−q. Bound the product in absolute value by displayed product, and subtract ≥d_Ld_R. It is a single ordinary concave quadratic maximum on a closed real interval. This rank condition is allowed to depend on the true word only as a valid numerical sign bound for the same originally fixed pair; it never selects a pair.

Sharper scalar upper: set D0=d_L−d_R, E0=r_L−r_R. For fixed q=x+y and v=z−w, put t0=x−y. Then x=(q+t0)/2,y=(q−t0)/2, and P as function of t0 is convex quadratic (coefficient +1/4). Thus upper max occurs at t0=±q. For either sign, the remaining v can be chosen in [−(h−q),h−q] to maximize the product. This proves the safe exact continuous-relaxation bound
P≤ max_{0≤q≤h} max{
 (D0+q)E0+|D0+q|(h−q)−(d_L+q)d_R,
 (D0−q)E0+|D0−q|(h−q)−d_L(d_R+q)
}.
Each is ordinary piecewise quadratic, sign split only at q=|D0| if within range. Noninteger q enlarges the actual finite mark allocations and is only an upper bound, no claim that every maximizing increment is physically attainable. Allowing fictitious increments to a zero segment in this abstract upper only enlarges it; actual zero segments have no such monomials. If this scalar max≤0 then original true word residual≤0.

In the balanced-shift-rank special case d_L=d_R=m>0 (no equality of realized continuous lengths), the scalar simplifies to
P≤−m²+q(|E0|+h−m)−q², 0≤q≤h.
For h=0 this is always negative. For h>0 the whole relaxed upper is nonpositive provided
|E0|≤3m−h if 0<m≤h,
|E0|≤m+m²/h if m≥h.
Indeed for q>0 requiring P≤0 is equivalent |E0|≤m−h+q+m²/q, whose minimum on (0,h] occurs q=min(m,h). At q=0 score is −m². In particular large actual shift ranks tolerate quadratic growth of the older-tail rank imbalance without needing equal raw widths or equal support sides. This is a strict structural Gamma complement to symmetric-window mechanisms.

### Fixed true path consequence
Suppose selected A admits an actual support chain i_1,...,i_t with D_{i_r}⊆D_{i_{r+1}}, U_{i_r}⊇U_{i_{r+1}} and the common positive core guard. If for every actual exterior word each original consecutive edge satisfies one of the above signed rank criteria, then after the true full word weighting Rbar_{i_r,i_{r+1}}≤0. The original actual strong direction would be i_r→i_{r+1} in a no-balanced poset, by the pointwise uniform stochastic ordering. The original fixed path therefore has true score
Σ_{r<t}m_{i_r,i_{r+1}}≤G_{i_1}−G_{i_t}≤2,
or any sharper actual endpoint potential gap. If t≥7, its no-balance required score >(t−1)/3≥2 contradicts the bound. For smaller t use the actual endpoint range or combine with the fixed-path criteria 1205gc. Do not infer existence of positive common core from the support chain alone; the actual common intersection must be verified. No new coverage count.

Concrete non-twin parameter example: E a chain, t=7 selected actual roots with successive lower cap ranks 0,m,2m,...,6m and successive upper ranks 6m+2,7m+2,...,12m+2 (sentinels at 0 and12m+2). Each actual D/U is its corresponding chain prefix/suffix, roots are mutually incomparable because their true full common intersection has rank2. Support chain is genuine. All window lengths have equal *rank* 6m+2, but actual continuous Gamma widths are not all equal. For adjacent edge r→r+1, true shift rank d_L=d_R=m, and |r_L−r_R|≤5m. Here h=5, so if m≥20, m+m²/h≥5m and every consecutive signed residual is nonpositive by the exact scalar criterion. The fixed strong-path contradiction applies. Actual width exactly8 (selected roots and an interior common-core exterior chain name), max incomparability degree (6m+2−1)+6=6m+7, unbounded; all selected profiles distinct. A real signed-path illustration, not a claim that no other elementary individual pair proof works on this example.


## Multiple genuine neutral prefixes and partial-gateway exact original tilt

Continuation of true fork prefix law. All labels actual. x,y minima of full P or actual common exterior module; L_x={y,u,z}, y<u,z and y<B, x<B, u∥z. B=U⊔V⊔W, u below all U and incomparable V,W; z below all V and incomparable U,W. U has no cross with V∪W. Internal U,V,W arbitrary. Exact fork law notation: a=initial B names before first z-successor (first V), b=initial before first u-successor (first U), C=ab+min(a,b), t=min(a,b), T=E[t(a−b)], A=E a, R'=E b, C'=E C. Full Z=8+3(A+R')+2C'. P(x<y)=(2+A+R'+C')/Z≤1/2; its lower threshold is C'≥2. See prior signed general fork source for exact slot restoration. This note does not claim arbitrary neutral cross relations.

### Arbitrary genuine neutral prefix W below all V

Assume every W label actually below every V, and all W incomparable u,z,U. This is a true ordinal prefix in right component W⊕V, not necessarily W a chain; fix its real internal word and V word. Let sizes m=|U|, n=|V|, c=|W|≥1, R=n+c, N=m+R. Uniform B words are free shuffles of true fixed U sequence and right sequence with first c W then n V. Internal actual word choices all carry same number of shuffles and counts depend only sizes. For m,n positive, use gaps g_0,...,g_R consisting of U names before first right name, between, after last. They range uniformly over weak compositions of m (for fixed true internal sequence). Then a=c+G with G=Σ_{j=0}^c g_j, b first gap index having g_b>0, and t=min(c,b). In fact when b≤c then a≥c≥b; when b>c all first c+1 gaps zero, a=c. If m=0 use b=R sentinel; a=c, and these formulas still hold with G=0.

Let P_r=P(b≥r)=(R)fall_r/(N)fall_r, P_0=1, 1≤r≤R. Indeed first r gaps empty; uniform remaining gaps. E b=R/(m+1) by uniform gaps dual (also true if m=0). E[bG]=Σ_{r=1}^R E[G 1_{b≥r}]; for r≤c conditional remaining R−r+1 gaps have mean m/(R−r+1), and conditional G mean m(c−r+1)/(R−r+1); for r>c, G=0. E t=Σ_{r=1}^c P_r. Therefore
C'=E[ab+t]= cR/(m+1)+Σ_{r=1}^c P_r[1+m(c−r+1)/(R−r+1)].
Now mP_r/(R−r+1)=P_{r−1}−P_r, including m=0. Each bracket summand becomes (c−r+1)P_{r−1}−(c−r)P_r. Genuine telescoping leaves c. Hence EXACT
C'=c(1+R/(m+1))=c(1+R').
If c≥2 then C'≥2, so x,y themselves balanced in original P, ALL Δ and arbitrary true U,V,W internal shapes. For c=1 recovers earlier signed C'=1+R' and fixed gateway donor theorem. This is a complementary true prefix mechanism: large actual neutral prefix forces direct head balance rather than arm transfer.

V empty n=0: a=|B|=m+c sentinel, formula c+G=c+m holds since c=R all gaps. b same, t=b≤c. Then C'=(m+c+1)E b=(m+c+1)c/(m+1)=c(1+c/(m+1)), identical. U empty m=0: b=R,a=c,t=c, gives C'=c(R+1), same. Thus direct c≥2 conclusion includes either empty arm. (For c=1 one can use direct head threshold when C'≥2; otherwise prior one-gateway donor theorem assumed both arms nonempty and is not silently extended.) No genuine cross from neutral W to U or from V back to W allowed.

### Partial one-name gateway and true two-state tilt

Now W={w}, but allow any actual relations w→V (some or none), no V→w; all other above support unchanged. m,n≥1 for main statement. Right component Q=V⊔{w} arbitrary actual internal law; set q=P_Q(w first). Deleting w leaves actual V word. Restore w in slots before first actual successor, or all if none; exactly one slot is first. Thus q=1/E_{uniform actual Vword}(#legal w slots). This is a genuine volume ratio within Q, not a guessed uniform probability of its minima. If d=#actual V labels incomparable w, legal slot count≤d+1, hence q≥1/(d+1).

Conditional on any actual Q and U words, B is unrestricted true shuffle with common count, so Q marginal in B is its uniform actual LE law. If w first Q, earlier one-gateway prefix counts apply; if not first, first right name belongs V, a=initial U-run, b=initial Q-run, min(a,b)=0, C=T=0. Write M=m/(n+2), R'=(n+1)/(m+1), p=(n+1)/(m+n+1). Exact
A=M+q(1+M), E b=R',
C'=q(1+R'), T=q p[m/(n+1)−n/(m+1)].
The w-before-z event possible only when w first Q, since otherwise an actual V name occurs before w and z must precede it. For w-first, fixed numerator as prior theorem. Hence
H0=8+3(M+R'), K=5+3M+2R', Z=H0+qK,
δ=P_P(w<z)=qK/Z.
Its upper threshold always strict: 3qK−2Z=qK−2H0<0. Lower iff 3qK≥Z, equivalently q≥H0/(2K)=(8+3M+3R')/(10+6M+4R'). In particular q≥4/5 is universally sufficient because multiplying by 5 gives positive slack in M,R'. This is an explicit true partial support criterion.

The ORIGINAL FULL P restriction on Q is now a two-state tilt: every actual Q word with w first gets same restoration factor H1=H0+K, every other word H0. This follows from fixed U word shuffle counts above and arbitrary internal V/U words retained. Thus for any fixed v∈V, w-first ⇒w<v, and
P_P(w<v)=[H0 P_Q(w<v)+qK]/Z = δ+(1−δ)P_Q(w<v).
This exact affine tilt extends to any event certain when w first. It does NOT treat Q as a uniformly induced subposet of P.

If δ≥1/3, fixed w,z balanced, done. If δ<1/3 and the actual incomparable set C_w within Q is a nonempty true chain, its first actual name v0 is the only other Q minimum (w actual minimal, any other V outside C_w above w). Thus P_Q(w<v0)=q, since the two genuine minima are w,v0. If q≤1/2, then tilted initial value δ+(1−δ)q<2/3; more precisely require just δ+(1−δ)q≤2/3. Apply signed true global minimal slot lower to w in actual Q: terminal chain comparison ≥1/2, and intermediate rank comparisons satisfy f_next≤2f_prev. Under affine tilt g_next=δ+(1−δ)f_next≤2g_prev−δ≤2g_prev; g_terminal≥1/2. Thus original full P has SOME fixed actual w,v_j balanced. The entire propagation uses the original tilt, never assumes the induced restriction uniform. Same argument extends to any genuine fixed rank-doubling path in C_w with start tilted upper and terminal tilted lower. No universal assertion for partial w with other support or q in remaining gap.

If q=1 this is exactly full gateway; q≥4/5 direct comparison already covers it. If n=0 then w is sole right name and z has no V successors, but original fork context still valid; explicit formulas with q=1 and M=m/2 may be used, direct w,z upper/lower criterion holds. If m=0,n≥1 formulas still hold with M=0 and R'=n+1 because U empty and b sentinel; selected x,y or w,z may be checked directly, but the scoped main partial theorem above only asserts nonempty U,V. No arbitrary new edge allowed.



## 1205gf/gg/gh — actual shift-height obstruction, Hamming orientation bridge, and mixed signed-path/potential closure
Width/degree-independent structural bridge from 1205ai sharp rotation, 1205ge signed shifted-window edges, and 1205gc/gd/gb actual Hodge path bounds. No new D9 scope count.

### I. 1205gf — true support shift height and near-neighbor orientation graph
Sharp actual rotation 1205ai (the true marked-C rotation theorem): for any actual incomparable c,d in any finite poset, let a=|D(c)\D(d)|, b=|U(d)\U(c)| using complete true strict predecessor/successor sets. The actual whole-law comparison satisfies
P(d<c)≤1−1/binom(a+b+2,a+1).
No common core, window, conditional chart, or prior majority hypothesis is needed. In particular a+b≤1 implies P(d<c)≤2/3. If no balanced pair, any actual strong direction P(d<c)>2/3 therefore requires a+b≥2. We use only this signed necessary difference condition below, not a claim about Hodge residual sign.

Fix actual antichain A of t≥2 and exterior E=P\A. A true exterior label cannot be below one selected root and above another selected root. Thus partition actual exterior into lower-polarity support columns E^− (below some roots), upper-polarity columns E^+ (above some roots), and neutral columns E^0 (incomparable all). For i in A let L_i⊆E^− and U_i⊆E^+ be its actual omitted lower/upper names. Then its actual strict predecessor set is D(i)=E^−\L_i, actual successor set S(i)=E^+\U_i. Neutral omissions belong to every full missing row M_i and cancel in differences. Let d_i=|U_i|−|L_i|. If max incomparability degree≤Δ, actual polar omission total |L_i|+|U_i|≤r=Δ−t+1 (can sharpen r by subtracting actual neutral count), since t−1 actual antichain peers already consume degree. Thus d_i∈[−r,r].

Define actual shift order i≤_s j iff L_i⊇L_j and U_i⊆U_j, equivalently actual lower supports D(i)⊆D(j), upper supports S(i)⊇S(j). Equal profiles give true twins: transposition of those two names preserves all relations, hence balanced pair immediately. With distinct profiles this is a partial order. For shift-comparable i< _s j, condition on the genuine exterior after deleting only i,j. Actual lower caps of i are no later than j's, and actual upper caps of i no later than j's, by these support inclusions; their independent actual uniform coordinates admit monotone common-quantile coupling. Hence actual conditional and whole-law P(i<j)≥1/2, regardless of whether windows overlap. Thus in a no-balanced poset its fixed original strong direction must be i→j. Rotation above then requires
d_j−d_i = |L_i\L_j|+|U_j\U_i|≥2.
Every strict shift chain in a hypothetical no-balanced poset has at most 1+floor((max d−min d)/2)≤r+1 vertices. In particular if an actual support shift chain is longer, rotation alone proves existence of a balanced pair, before ge. For D9 with t≥6, r≤4, no hypothetical no-balance shift chain has ≥7 vertices; the signed long-chain criterion ge by itself cannot be a general D9 coverage bridge. Even a chain of mixed shifts (both support directions change at every step) consumes at least two polar omission changes per edge and has length at most r+1 structurally. This is an exact limitation, not a negative counterexample to balanced pairs.

For any unordered actual pair define directed differences
A_ij=|L_i\L_j|+|U_j\U_i|, A_ji=|L_j\L_i|+|U_i\U_j|.
Their sum H_ij is the full actual missing-row Hamming distance (neutral columns cancel), and difference A_ij−A_ji=d_j−d_i. For original actual strong i→j, rotation requires A_ij≥2. Therefore:
- H=0: actual twins, balanced.
- H=1: both possible directed differences ≤1, so both whole-law orientations ≤2/3, balanced.
- H=2 and roots not shift-comparable: both A_ij,A_ji positive, necessarily 1,1, balanced.
- H=2 shift-comparable: no-balance would force the direction of d increase by exactly2.
- H=3: if no balance, the direction of d increase is forced: the larger of A_ij,A_ji is either 2 or3, the smaller ≤1, and the smaller-difference direction is globally excluded by rotation. This applies even for shift-incomparable roots (then A values 2,1). More generally whenever one directed difference≤1 and the reverse≥2, the latter direction is forced under no balance, even outside H≤3. All such forced arcs increase d strictly, so acyclic, and are genuine fixed full-probability directions under the no-balance assumption. They may be added to a global comparison constraint graph with whatever separate actual residual bound has been proved; rotation's inequality is not itself a negative Hodge residual bound.

In particular the actual graph on A with edges of Hamming exactly2 must, if no balanced pair, have every edge between d-values differing by exactly2. Coloring vertices by floor(d_i/2) mod2 is therefore a proper bipartition. An odd cycle in this real Hamming2 support graph gives a balanced pair somewhere. This uses actual missing-row incidence with true polarity, not a native certificate graph.

Also, if no balance, the shift poset's longest incoming-chain rank gives a partition into ≤r+1 shift-antichain levels. Within a level, distinct profiles are shift-incomparable; both directed differences≥1, and one original strong direction requires ≥2, so H≥3. Thus |M_i∩M_j|=(|M_i|+|M_j|−H)/2≤r−2 on each such level (D9 residual r3→≤1, r4→≤2). This is a genuine structural bridge to 1205fu/fv actual omission graph reservoir/packing tests; it is not an automatic proof that every such code level is balanced or that all residual r3/r4 cases close. Short shift chains and near-neighbor forced arcs are useful in the next mixed graph mechanism.

### II. 1205gg — fixed signed edges propagate actual Hodge potential boxes; mixed graph/path closure
Use the true original full-law Hodge potentials G_i and residual caps b_ij from gb/gc/gd/etc, under their real common-core or other stated guards. If no balanced pair, original strict strong tournament directions are fixed globally before exterior words. From I (rotation forced direction) or actual shift stochastic order or other genuine original all-law reasons, suppose a subset H of these directed edges is known under the no-balance assumption. For each such edge e=i→j supply a *separately proved* actual upper bound on its true signed residual, giving G_i−G_j>c_e, c_e=1/3−upperResidual_e. In particular ge's proved nonpositive signed residual gives c_e≥1/3. If only a general absolute edge bound b_e is available, use c_e=1/3−b_e; do not silently use rotation as c=1/3. No local majority inference. If these forced edges already form a directed cycle, the original transitive strong order is impossible and a balanced pair exists.

Otherwise H is a DAG. Begin with genuine global potential intervals ℓ_i≤G_i≤u_i. Propagate through fixed H paths:
L_i*=max_{P:i→...→j in H} [ℓ_j+Σ_{e∈P}c_e],
U_i*=min_{P:j→...→i in H} [u_j−Σ_{e∈P}c_e].
Include length-zero path at i, with its weak bound. Actual G_i must lie in this tightened interval; an extremizer that uses a nonempty path makes its corresponding inequality strict, since all original strong edge inequalities are strict. Attained maxima/minima exist by finiteness. Thus L_i*>U_i* gives contradiction; equality with either attained strict side also gives contradiction. This is ordinary actual difference-constraint propagation, not a new graph theory theorem or finite native-profile sign table.

For any fixed chosen subset B of actual roots, use the globally valid symmetric residual graph G_β on B (edge ij if b_ij≤β<1/3) as in gc. Every true strong orientation of its edges has potential drop >1/3−β. The longest incoming-path rank gives proper coloring, hence a directed path with at least χ(G_β)−1 edges. If
(χ(G_β)−1)(1/3−β) ≥ max_{i∈B}U_i*−min_{i∈B}L_i*,
the original no-balance strong order is impossible. This mixes signed true support-path information (which tightens boxes) with other ordinary residual-capped edges (which need not be negative). Select B and β from global true graph bounds, not by exterior word. Equality suffices for a nonempty directed path; if χ=1 the zero-length case does not by itself yield a strict edge contradiction.

Further fixed-direction propagation: if U_j*−L_i*≤1/3−b_ij, true strong j→i is impossible. In no balance i→j must therefore be the actual fixed direction, so one may add this arc with its separately valid true residual bound and recompute. If both directions excluded, balanced pair; any directed cycle contradicts all original strong transitivity immediately. This process is finite (finitely many actual arcs), no new conditional orientation chosen. It is a sufficient inference network, not claimed complete for arbitrary posets. Stronger actual potential/edge estimates can be inserted at any step.

### III. 1205gh — pair-close residual refinement and concrete short signed edges + positive graph budget
A pair-specific residual bound under common true core: at fixed actual exterior coords let f(x)=+1 left of core, −1 right of core, 0 inside. For independent uniform marks define K'(x,y)=sgn(y−x)−f(x)+f(y), with value set to zero if both marks inside core. The core-core omitted sign expectation is zero because the conditional core marks are identical independent uniforms. Thus the exact Hodge residual of gb is E K'(X_i,X_j). The kernel is antisymmetric, bounded in absolute value by one, and zero unless both marks are in their respective tails outside core. Indeed opposite tails give ±1 after subtracting the two category scores, same tails give ordinary sign, mixed core-tail zero. Compare j's actual mark to an independent copy of i's actual mark; antisymmetry makes E K'(X_i,X_i')=0. For each fixed x outside core, the y kernel has range within [−1,1]; for x inside core it is zero. Hence
|R_ij(coords)|≤2δ_i TV(Unif I_i,Unif I_j),
and symmetrically δ_j. For positively overlapping intervals TV exactly max of their two pair-loss fractions (intersection density integrated gives overlap/max length). Thus under the one true original full A law,
|Rbar_ij|≤2√[E δ_i² · (E pairloss_i²+E pairloss_j²)]
(and use the smaller applicable side bound). This is a true pair-close residual estimate even if total core protrusions are large. No independence of the ratios, only Cauchy-Schwarz.

The 1205fx/ga actual all-A loss mixture also bounds second moments: with real pair overlap, k_i lost rank, g_i total rank, p actual core-contained roots and h incomparable-common-omission bad roots as in ga, the loss under true conditional law is stochastically at most Beta(k_i+h,g_i−k_i+p). Proof: core-contained factors give forced (1−loss)^p; bad positive-Bernstein mixture shifts by a,b with a+b≤h, each component likelihood-ratio dominated by Beta(k_i+h,g_i−k_i+p) (ratio monotone); remaining actual cover factors nonincreasing preserve the upper stochastic bound. Zero loss exact if k_i=0; positive overlap required. Consequently E pairloss_i²≤(k_i+h)(k_i+h+1)/[(g_i+h+p)(g_i+h+p+1)]. Increasing k,h and decreasing g,p enlarge this safe upper (for h monotonic fix k≤g; loss bound Beta shape monotonic). All ranks, actual volume factors and chosen pair fixed; averaged under original all-A word law.

Concrete real example where short ge edges and positive residual graph cooperate: E is a chain with rank sentinels −20,40 (59 exterior names), t=6 actual incomparable roots sharing common core rank interval [0,20]. Root S has actual tail ranks (A,B)=(20,0), T=(0,20); four middle roots have tail ranks (9,11),(10,10),(11,9),(10,11). Each actual window is [−A,20+B] on the exterior chain, lower support its true chain prefix and upper support its true suffix. All six actual profiles distinct; common core prevents any exterior path comparing roots. Width exactly7 (six roots plus interior core chain label), degree max45 (middle 41-gap window has 40 omitted exterior labels plus five roots). Sole true exterior word; all root volume factors remain in the actual law.

All four S→middle→T two-step paths have genuine opposite support inclusion. For any of these eight actual directed edges, ge has d_L,d_R∈[9,11], D=|d_L−d_R|≤2, E=|r_L−r_R|∈[9,11], h=t−2=4. The ge coarse maximization (D+q)(E+4−q) is increasing for q∈[0,4] since derivative E+4−D−2q≥3. Thus ≤(D+4)E≤66, whereas d_L d_R≥81. Each of these eight fixed edges has true nonpositive Hodge residual. If no balance, their actual directions are fixed strong, giving two potential drops >1/3 through each middle root.

Root-specific true core loss second moments from gd give for S,T Eδ²≤20·21/(40·41)=21/82, so |G_S|,|G_T|≤√(21/82)<51/100. Every middle potential under no balance is strictly between −51/100+1/3 and 51/100−1/3, a band of width 53/150. This is actual shared potential information from the short signed paths, not a local score correction.

For any two of the four middle roots, actual pair-lost elementary ranks each≤2 (check the displayed real endpoints), each full interval rank≥40. They overlap; in the true all-A law h≤t−2=4, p≥0. Therefore E pairloss²≤6·7/(44·45)=7/330. All middle root own total tail ranks≤21, common core rank20, so gd gives Eδ²≤21·22/(41·42)=11/41. The pair-close residual bound above yields
|Rbar_ij|²≤4·(11/41)·(14/330)=308/6765 < (107/500)².
Thus the four middle names form a complete actual residual-bound graph at β=107/500=.214. In their restricted original strong order a fixed three-edge Hamilton path would consume strictly more than 3(1/3−107/500)=179/500, which exceeds their tightened band 53/150 by 7/1500. Contradiction. This combines only two-edge signed chains with a different mixed positive-residual graph under one actual full probability law. The short signed paths alone require drop>2/3, smaller than the original broad endpoint range; the coloring threshold alone on the original broader middle boxes need not close. This example illustrates the particular propagated mixed budget, not a claim that no other direct balanced-pair proof can apply to it. No scope count.


### Independent verification of the support-height and mixed graph proof
#### I. Full original sharp rotation and genuine support orientation
1205ai selects in any original actual word d<c its endpoints and the intermediate true c-predecessors and d-successors. They are disjoint (overlap forces d<c actually), no successor of d can precede a predecessor of c in poset. Refill selected slots as predecessors,c,d,successors preserving respective orders. Moving earlier crosses only actual predecessors within the selected interval, hence selected c-predecessors; moving later crosses only selected d-successors. Required crossed relations preserved. Given output and counts i,j, selected T/S are exactly last i actual c-predecessors before c and first j actual d-successors after d, since all such labels outside interval unchanged; at most binom(i+j,i) inverses by interleaving. This verifies ai on complete original P law, not a conditional chart. For d=i,c=j with strong i→j, its directional count |D(j)\D(i)|+|S(i)\S(j)| must be≥2. In genuine antichain exterior, fixed lower/upper polarity unique; true lower omitted L_i, upper omitted U_i, neutral in all missing rows. Directional count equals A_ij=|L_i\L_j|+|U_j\U_i|, reverse A_ji; difference d_j−d_i (d_i=|U_i|−|L_i|), sum actual Hamming H. This is a necessary direction constraint, NOT a signed negative residual theorem.

For shift i≤_s j, actual D(i)⊆D(j), S(i)⊇S(j). Delete only i,j from original P, retaining every other actual label, conditional on genuine exterior coordinates their independent uniform intervals have ordered lower and upper endpoints. Common-quantile monotone coupling gives first-order stochastic order of the marginals, hence for independent actual i,j samples P(i<j|coords)≥1/2 (integrate ordered CDF against j's actual law). Full original weighting preserves it; no-balanced would force original i→j. Shift-comparable reverse A=0, so d difference≥2. Equal profiles true twins and balanced. Range d within [−r,r] due genuine polar omission total≤r=Δ−t+1, giving strict shift chain height≤r+1 under no balance. This remains valid neutral omissions subtracted if desired.

Hamming logic exact: H0 twins; H1 both directed differences≤1; H2 shift-incomparable gives A both1; H2 shift-comparable gives d difference2 strong in increasing d; H3 larger A≥2, smaller≤1 thus only increasing d can be strong. General one direction A≤1 forces reverse under no balance. These forced directions global, never derived from local word orientation. H2 edges in hypothetical no balance connect d-values differing exactly2, hence floor(d/2) mod2 proper bipartition (valid for negative integers as well), odd actual H2 cycle contradiction. Longest incoming shift-chain rank ≤r+1 levels, each shift antichain; a distinct incomparable pair has both A≥1, strong direction at least2, hence H≥3. Full actual missing rows each size≤r (neutral included), so intersection≤floor((2r−3)/2)=r−2. This is a conditional structural limitation and graph bridge, not whole residual coverage.

#### II. True signed residual must be separately bounded
Write original mbar_ij=G_i−G_j+Rbar_ij on actual full original law. Strong i→j means mbar>1/3; if separate genuine upperResidual_e≥Rbar proved, then actual potential difference>1/3−upperResidual_e. Holds even when that scalar negative; don't infer negative residual from ai direction exclusion. Any forced-edge cycle contradicts transitive strict strong order regardless edge scalar signs.
For true forced DAG and actual original boxes ℓ_i≤G_i≤u_i, outgoing path gives strict G_i>ℓ_j+Σc for nonempty, incoming path gives strict G_i<u_j−Σc for nonempty. Max/min across all finite paths including length zero give exact weak propagated bounds, strict when attaining path nonempty. Opposite box crossing or equality with at least one strict attainment impossible. All original global arcs fixed prior to any exterior word.
On actual chosen subset B the residual graph with absolute bound≤β<1/3, orient by hypothesized full strong order. Every edge gives actual potential drop>1/3−β. Longest incoming DAG path ranks proper-color the undirected graph (every arc raises rank), hence path of at least χ−1 edges exists. If (χ−1)(1/3−β)≥max U*−min L*, contradiction whenever χ≥2 (nonempty strict path). For propagation U_j*−L_i*≤1/3−b_ij forbids strong j→i via its genuine residual upper b_ij, so reverse is original forced direction under no balance. Finite iteration valid and not a completeness claim.

#### III. Pair-close residual uses same actual all-A law
Fixed true common core coordinates, f(x)=+1 left,−1 right,0 core. K'(x,y)=sgn(y−x)−f(x)+f(y), set core-core0. Original m=E sgn(y−x), E f(x)=g_i, etc; discarded core-core expectation exactly0 conditional on both in shared core (two independent identical uniforms). Thus R_ij=E K' exactly. K' antisymmetric, |K'|≤1 (opposite tails cross skew becomes ±1 after subtracting potentials, same tails sign±1), and mixed/core categories zero. For independent i-copy X_i', E K'(X_i,X_i')=0 by antisymmetry. Conditional on actual x from i, replacing y's uniform law j by i changes kernel expectation by at most2 TV, and zero if x inside core. Hence |R_ij(coords)|≤2δ_i TV, also with δ_j by symmetry. For positive overlap TV exactly1−overlap/max(V_i,V_j)=max(pairloss_i,pairloss_j). Apply Cauchy in SAME original full ∏V_A law, giving |Rbar|≤2 sqrt[E δ_i²(E pairloss_i²+E pairloss_j²)], no ratio independence assumption.

Check FX/GA pairloss second moments in all-A law: condition on actual i interval total, normalized internal loss and overlap gaps and all outside, independent of base loss T~Beta(k,g−k). p actual core-contained roots have exact factor proportional to overlap, forcing (1−T)^p; own i constant, j and remaining cover factors nonincreasing (no duplicate root counted). Only h actual incomparable-profile factors each nonnegative affine combination of 1,T,1−T, so expand into positive mixture Beta(k+a,g−k+p+b), a+b≤h. Comparator Beta(k+h,g−k+p) density ratio to component ∝T^(h−a)(1−T)^(−b), nondecreasing, gives true component stochastic upper; nonincreasing other actual cover factors can only decrease increasing moment T² by negative covariance, then original conditioning average. Thus E loss²≤(k+h)(k+h+1)/[(g+h+p)(g+h+p+1)] for positive loss/overlap; k0 loss exact0. Bound monotone up in k,h (h each numerator/denominator factor increases since k≤g+p), down in g,p. This is genuinely all-A, not pair-only deletion. Own protrusion second-moment bound from gd likewise: under i interval total and internal normalized common core/tail split, every other actual selected window covers common core, so full tilt apart from constant own factor is nonincreasing in i's loss, giving Beta(n_i,u) second moment upper.

#### IV. Actual six-window mixed-path example
Exterior chain ranks −20..40 sentinels,59 actual names. S=[−20,20], T=[0,40], middle actual tails (9,11),(10,10),(11,9),(10,11) relative core[0,20]. All six actual profiles distinct, comparable-to-chain supports true prefixes/suffixes, common positive core prevents cross-root comparabilities. Width7 (six roots + one actual core chain label; ≤one exterior chain label), max degree45 (41-rank window has 40 omitted chain labels +five peers). Sole exterior word, true full volume factors retained. Eight actual fixed S→middle→T edges by true shift inclusion. ge signed formula V_iV_j R=(a−b)(A_j−B_i)−ab, cancel pair-specific two factors in original full tilt, positive polynomial remaining degree≤4. The coarse rank sufficient inequality d_Ld_R≥max_q (D+q)(E+4−q), D=|d_L−d_R|≤2,E=|r_L−r_R|∈[9,11], both d≥9. Derivative E+4−D−2q≥3 on [0,4], bound≤66<81. Thus signed residual nonpositive on all eight true fixed edges (not from ai).
S,T own loss second moment≤20·21/(40·41)=21/82, so absolute potentials<51/100. Strong signed edges force each middle potential strictly within (−51/100+1/3,51/100−1/3), width53/150. For each actual pair of mid windows, each lost rank≤2 (extreme shifted profiles differ2/2; (10,11) contains or crosses with at most2), g≥40,h≤4,p≥0. FX/GA upper loss²≤42/1980=7/330. Middle own total tail rank≤21, common core20 gives δ²≤21·22/(41·42)=11/41. Actual all-law pair-close residual square≤4(11/41)(14/330)=308/6765<(107/500)^2. Four middle labels form complete actual residual graph at β=.214. Any original strong Hamilton path on these fixed labels requires strict drop>3(1/3−107/500)=179/500>53/150 by 7/1500. Contradiction. Proof illustrates genuine mixed signed upper residual and ordinary positive graph residual budget, not a claim no other theorem closes example. Numeric rank values independently checked by exact arithmetic.

Conclusion: all three gf/gg/gh mechanisms and concrete example pass; fixed directions from ai not confused with negative residual, same true full law and no local pair choice. No net D9 grade claim.


## 1205gi/gj — actual Hamming spectrum and conditional D9 two-center short-signed-edge bridge
General structural amendments after 1205gf/gg. No new D9 source count; not a full r3/r4 closure. Uses the true sharp rotation 1205ai and actual support/path residual theorems 1205gf, ge, gb, gc and gd developed above.

### I. 1205gi — exact actual all-pair Hamming spectrum from global rotation
Fix an actual antichain A of t≥2 roots. Exterior polarity partition and genuine polar missing sets L_i,U_i as in 1205gf; each actual exterior name can be lower support for some roots, or upper support for some roots, but not both. Neutral names miss all selected roots; they contribute zero Hamming differences. Let n0=#neutral names, actual polar row bound |L_i|+|U_i|≤r0=Δ−t+1−n0 if degree bound Δ available (integer nonnegative), or use any true uniform polar row bound r0. For each exterior name z let o_z number of selected roots that omit it; varying polar columns have 1≤o_z≤t−1. All quantities actual, not conditional cap choices.

Let d_i=|U_i|−|L_i| be the integer polar omission imbalance (NOT the real-valued Hodge expectation potential G_i). For pair i,j define A_ij=|L_i\L_j|+|U_j\U_i|, and reversed A_ji. Then H_ij=|M_i△M_j|=A_ij+A_ji and A_ij−A_ji=d_j−d_i, so A_ij=(H_ij+d_j−d_i)/2.

The global sharp rotation theorem says for any actual incomparable pair i,j that the fixed strong i→j direction requires A_ij≥2 (true whole probability >2/3). Thus in a hypothetical no-balanced poset, one of A_ij,A_ji is ≥2 for every actual pair. This gives the necessary condition
H_ij+|d_j−d_i|≥4.
Also H_ij≥|d_j−d_i| because A_ij,A_ji≥0. Combining yields the stronger exact per-pair code screen
H_ij ≥ f(|d_j−d_i|), f(v)=max(v,4−v)=2+|v−2|.
No reference to interval/core geometry or Hodge estimates is needed. In particular equal d profiles require Hamming ≥4, |d difference|1 requires ≥3, difference2 requires ≥2, difference≥3 requires at least that difference. This strengthens the shift-antichain level code bounds of gf. Parity is automatically respected by the true A sums.

The exact all-pair Hamming sum is Σ_{i<j}H_ij = Σ_{z∈E} o_z(t−o_z) by counting each actual differing column once. Hence two whole-poset necessary spectral conditions for no balance:
Σ_z o_z(t−o_z) ≥ Σ_{i<j} f(|d_j−d_i|),
and the weaker
Σ_z o_z(t−o_z) + Σ_{i<j}|d_j−d_i| ≥ 4 binom(t,2)=2t(t−1).
Strict violation of either proves existence of a balanced pair. The second can be derived directly by summing H+|d diff|≥4; or first fix actual global strong order, sum A≥2, then majorize its ordered d differences by absolute values. No C-word conditional majority or local orientation selection.

Exact integer distribution formula: for n_v=#roots with d=v, all actual pair gaps and the required code lower bound are
Σ_{i<j}|d_j−d_i| = Σ_{v<w} n_v n_w(w−v),
Σ_{i<j} f(|d_j−d_i|) = 4Σ_v binom(n_v,2)+Σ_{v<w} n_v n_w f(w−v).
Equivalently, if distinct attained levels v1<...<vs and cumulative counts C_j=Σ_{a≤j}n_{v_a}, then absolute-d sum = Σ_{j<s}(v_{j+1}−v_j) C_j(t−C_j). This equals the integral of pair counts crossing an integer cut. The amplitude bound ≤floor(t²/4)·(max d−min d) is only a simple coarsening; use the exact distribution when available.

Since Σ_z o_z(t−o_z)=tΣ_z o_z−Σ_z o_z², high omission concentrations reduce possible total Hamming separation. If all genuinely varying polar columns have omission frequency o_z≥m (positive integer m), then Σ_z o_z(t−o_z)≤(t−m)Σ_{varying z} o_z≤(t−m)t r0. Columns entirely supported/omitted produce zero Hamming; neutral rows already subtracted in r0 when known. Consequently if actual d amplitude≤D and
t r0(t−m)+floor(t²/4)D < 2t(t−1),
there must be a balanced pair. Purely structural high-concentration regime opposed to low-omission-column common-core mechanisms; no claim about intermediate columns automatically.

D9 illustrations: for t6,r0≤4, all genuinely varying polar frequencies≥4 and d amplitude≤1 give 48+9=57<60. For t7,r0≤3, same m≥4 and d amplitude≤1 give63+12=75<84. Thus these true conditional graph subfamilies close without a local CAP table; no claim that every D9 antichain meets them. Exact f-distribution condition is stronger: if d values occupy at most two adjacent levels, minimum required H sum for t6 is 4 binom(6,2)−floor(6²/4)=60−9=51>48; for t7 gives84−12=72>63. (The latter lower bounds follow because f(0)=4,f(1)=3 and at most floor(t²/4) interlevel pairs.) This formula retains whole actual count distribution and can combine with gf near-neighbor forced direction graphs and fu closed-omission reservoirs on other parameter regimes.

### II. 1205gj — exact conditional D9 W6 two-center → short signed-edge compensation
This is a fixed-path numerical bridge, not an unconditional W6 theorem. Fix an actual antichain A of six names in hypothetical no-balanced D9, so each root has at most r=4 genuine external incomparable labels. Delete all six names, retain actual exterior word and original full volume tilt ∏V_i. Suppose true full common intersection of all six windows has positive rank u≥1 in every actual exterior word under consideration. Assume at least two actual windows in each word exactly equal this intersection (centers). These names may depend on the exterior word as actual geometrical centers; they are not locally selected comparison targets. Let p be their number in that word, q=6−p noncenters. Every root's total protrusion rank k_i≤4: all gap positions in its interval outside common core correspond to distinct actual omitted exterior names (left protrusion counts from later common lower endpoint back through the interval; right protrusion counts up to actual common upper endpoint, both shared endpoints real omitted when nonzero; sentinels do not add false omitted names). For noncenters, each center's true volume is the common core W and forces one Gamma core factor. Actual root-specific loss beta bound 1205gd therefore gives
μ_i=E_true δ_i ≤4/(u+p+4), τ_i²=E_true δ_i²≤20/[(u+p+4)(u+p+5)].
Center δ_i=g_i=0 exactly. By gb, for the *one fixed original strong Hamilton path Q* (actual whole-law no balance), its word conditional expected score is ≤ endpoint potentials plus true residuals; each noncenter end cost ≤μ_i, each edge joining two noncenters ≤√(τ_i²τ_j²), and every center-incident residual is zero. This bound is uniform in the actual fixed Q; exterior-word parameters may vary, but comparisons never change by word.

If p≥3, q≤3, the uniform cap is enough: μ≤1/2, τ²≤5/18, and when both endpoints noncenter at most q−2≤1 noncenter adjacency (because centers appear somewhere internally), giving H≤1+5/18=23/18<5/3. If only one noncenter endpoint, at most q−1≤2 adjacency, H≤1/2+10/18<5/3; zero endpoints lower. q=0,1 handled exactly with zero residual and at most one endpoint. This is the known center mechanism, not a new count.

Critical p=2, q=4: μ≤4/7, τ²≤5/14. If at most one endpoint of the original Q is noncenter, there are at most q−1=3 noncenter adjacencies; H≤4/7+3·5/14=23/14<5/3. If both endpoints noncenter, the presence of centers forces at least two noncenter runs, hence at most q−2=2 noncenter adjacency edges. If at most one such edge can carry a positive upper residual, H≤8/7+5/14=3/2<5/3. Only the case of two noncenter endpoints and two unconstrained-positive noncenter adjacency edges has the coarse bound 8/7+10/14=13/7>5/3. A single actual signed nonpositive residual among those two fixes that case.

### III. Effective true Gamma mark budget for the short signed edge
Consider one fixed original Q edge i→j in a true word with p centers. Suppose its real intervals are shifted in the original direction: left-tail lengths A_i=A_j+a, right-tail lengths B_j=B_i+b, a,b>0. This can be ensured in all words by true opposite support inclusion, but for the following uniform estimate it is enough to check the geometric sign condition on the already fixed Q edge in this actual word. Do not use this local geometry to choose i→j; Q was fixed globally. Its exact Hodge residual numerator after multiplying actual V_iV_j is (a−b)(A_j−B_i)−ab (ge). In the true full volume integral these pair factors cancel, leaving t−2 other true volume factors. The p exact core roots (neither i nor j since positive shifts) each have volume W, so none can increment the four disjoint tail-segment Gamma shapes a,b,A_j,B_i. After fixing normalized internal gap fractions and integrating true base lengths, the positive polynomial expansion for other actual volume factors therefore has total mark increment into these four relevant segments ≤h_eff=t−2−p (possibly smaller if more other windows avoid them). Marks on core or other segments do not consume this relevant budget; all such factors remain present as nonnegative conditional coefficients/normalizers. This is the same actual pair-residual cancellation and homogeneous true Gamma law as ge, with improved degree bound on relevant segment exponents. Zero old-tail ranks treated deterministic zero as before.

For p=2,t=6, h_eff≤2. If true actual shift ranks d_L=d_R=1 and old-tail rank imbalance |r_L−r_R|≤1, the ge balanced-shift exact scalar proof gives worst numerator
−1+q(|r_L−r_R|+h_eff−1)−q²≤0 for q∈[0,h_eff].
For h_eff=2 this follows from |E0|+h_eff≤3; h_eff=1 same; h_eff=0 residual strictly negative. Thus this short original edge has true conditional residual ≤0 after full actual Gamma integration. Not a per-coordinate sign claim; uses the actual whole-word integral with all original volume factors. No native finite kernel.

Consequently the following exact original-fixed-Q coverage guard closes the critical p2 case: in every true word with exactly two centers and with both endpoints of the original Q noncenter and two noncenter adjacency edges, at least one of these two edges in that word is certified nonpositive by the above actual mixed shift rank condition or any other valid signed residual theorem. This is an OR of numeric uniform bounds on the same original fixed path, not a selection of different favorable comparison paths. It lets us use the previous H≤3/2 bound; all other words already H<5/3. A simpler stronger structural sufficient guard is that among the four actual noncenters in such a word all but at most one unordered pair have their known original strong direction genuinely signed-nonpositive (then any two adjacency edges include one known). True opposite support/Hamming forced directions from gf may help verify this, but their rotation signs alone do not supply a negative residual.

Averaging all word estimates with actual full ∏V_i weights contradicts original no-balance fixed path score>5/3. This is a conditional D9 W6 bridge from two-center volume concentration to short actual signed shift compensation; p≥3 already the elementary center regime. It does not assert all two-center or no-center W6 profiles satisfy the new guard, or independently retire any native shape. The exact shift-chain obstruction gf explains why short rather than ≥7-edge negative chains are the relevant combination at D9.



## 2026-12-25 — Fixed-path Gamma certificates for complementary actual six-root center regions

### 1205gm/gn — all true common-core W6 words with at least two centers: direct endpoint-tail residual closure
General common-core Hodge mechanism specialized to max incomparability degree≤9 and six selected actual incomparable names. Builds on general_rotation_hamming_spectrum_and_center_signed_bridge_1205gi.md (gj) and true window/Hodge sources 1205gb,gd,ge. this replaces the extra signed-edge guard of gj by an automatic endpoint structural bound. No new D9 source count, no claim about true words with fewer centers.

## I. Actual fixed-path law, center budget and critical case
Fix an actual six-label antichain A in finite P of max incomparability degree≤9. Every root has at most four actual exterior incomparable labels. Work in one genuine exterior word after deleting all six; the true original law integrates all six actual mutually incomparable uniform windows, with full weight ∏V_i. Assume their true common intersection has positive rank u≥1 and at least two true windows exactly equal the intersection (centers) in every considered word. Centers may vary by actual word as genuine geometry, not as selected comparison pairs.

Let p=#centers, q=6−p. For each root, true left and right protrusion lengths A_i,B_i, common core W, total V_i=W+A_i+B_i, g_i=(A_i−B_i)/V_i, δ_i=(A_i+B_i)/V_i. True total protrusion rank k_i≤4: each gap in its left/right protrusions counts a distinct actual exterior incomparable name inside its real window, with common lower/upper real endpoints counted on the respective protrusion when nonzero. Actual lower/upper sentinels add no extra missed name. This is the same real rank argument as 1205gj.

The exact true skew decomposition for each fixed edge i→j is m_ij=2P(i<j|ext coords)−1=g_i−g_j+R_ij, |R_ij|≤δ_iδ_j, with zero residual if either root center. Under the true word Gamma law, gd gives Eδ_i≤μ=4/(u+p+4), Eδ_i²≤τ²=20/[(u+p+4)(u+p+5)] for all noncenters (centers exactly zero). Since p actual center volume factors W give p common-core shape units and all other actual window factors nonincreasing in each root loss ratio when conditioned as gd, these are true same-law bounds; no independent pair posterior assumption.

Fix the original global strong Hamilton path Q on A (if no balanced pair, actual strong tournament is transitive, so such a fixed order exists with full score>5/3). Telescoping gives true conditional word score≤G_start−G_end+sum of actual noncenter-edge residuals, with G_i=E_word g_i. Endpoints center have zero potential. If p≥3, q≤3, coarse bound <5/3 by previous gj. If p=2 and u≥2, μ≤1/2, τ²≤5/18; with two noncenter ends at most two noncenter adjacency edges, giving H≤1+10/18=14/9<5/3; with at most one noncenter end at most three such edges, also below. Thus only p=2,u=1 needs special attention.
There μ=4/7,τ²=5/14. If at most one endpoint noncenter, at most three noncenter adjacencies, H≤4/7+15/14=23/14<5/3. If both noncenter ends and at most one noncenter adjacency, H≤8/7+5/14=3/2. The sole coarse unresolved combination is both noncenter ends and exactly two noncenter adjacency edges (four noncenters in two runs separated by center labels), giving 13/7. We improve it below for the same Q.

## II. 1205gm — actual wrong-side endpoint rank forces potential discount
In a true word of the unresolved p2,u1 case, if the original start has positive genuine right-tail rank b≥1, its g=δ−2B/V. The base split B/V has Beta(b,g_rank−b), where g_rank=u+k≤5. Condition on this actual window total length, its two normalized segment proportions separately, and all exterior gaps outside it; base split independent. Its own volume factor is constant, each other actual root volume is a nonnegative linear combination of split, complement and constant, from actual proportions of overlap with the two segments. Thus the true conditional density is a positive Bernstein mixture Beta(b+a,g_rank−b+c), a+c≤5 (all five other actual root volume factors, including the centers). Its mean is at least b/(g_rank+5)≥1/10. Integrate actual conditional law to obtain E_word B/V≥1/10. No assumption of independent true ratios. The zero-rank side is handled exactly as zero. Dually if the original end has positive left-tail rank then E_word A/V≥1/10.

Either situation discounts the corresponding signed endpoint potential by at least 2/10 versus μ, and true word score ≤13/7−1/5=58/35<5/3. Hence unresolved may assume the actual start is pure left-tail (A>0,B=0) and actual end pure right-tail (A=0,B>0), not just globally earlier/later. This uses numerical evaluation of the same original Q endpoints in a true word, not local selection of comparisons.

Optional rank squeezes also independently valid: if either noncenter endpoint has k=1, its μ≤1/4, giving H≤1/4+4/7+10/14=43/28<5/3. If one endpoint has k=2 and an adjacent noncenter vertex (at least one of the two positive-edge budgets touches it), then μ_2≤2/5, τ_2²≤1/5, that edge by actual same-law Cauchy ≤sqrt((1/5)(5/14))=1/√14. Thus H≤2/5+4/7+5/14+1/√14<5/3. At k=2 without a noncenter adjacency no unjustified discount of an unrelated residual edge. The main proof below covers all pure-endpoint ranks (including these).

## III. 1205gn — one pure left start directed edge (or dual pure right end) has automatic true signed residual ≤1/6
In a p=2,q=4,u≥1 true word, let fixed edge i→j have i a noncenter pure left-tail root (A_i>0,B_i=0) and j any noncenter. This is an actual geometrical word condition on an already fixed original edge, not a local majority claim. We prove E_word R_ij≤1/6. Dually any edge into a pure right-tail root satisfies this by reflecting all left/right coordinates and reversing edge; no original-law reflection symmetry is assumed or needed, as the algebra itself is dual with the same rank/tilt proof.

The exact gb residual numerator after multiplication by V_iV_j is
B_i A_j−A_i B_j+min(A_i,A_j)(A_i−A_j)−min(B_i,B_j)(B_i−B_j).
For i pure left this simplifies to −A_i B_j+min(A_i,A_j)(A_i−A_j). The comparison of A_i and A_j is determined by their actual left endpoints within the true word (both left tails end at same core floor), so fixed ordering of their rank endpoints; equal gives zero difference. If A_i≤A_j, numerator nonpositive. If j pure right (A_j=0), numerator nonpositive. Otherwise A_i>A_j>0. Denote B=A_j the common left-tail part, D=A_i−A_j the extra left protrusion, C=B_j the right protrusion of j (zero if j pure left). These are actual disjoint Gamma gap segments, also disjoint from W. Then residual numerator exactly
B D−(B+D)C,
and V_i=W+B+D, V_j=W+B+C.
True ranks b,d≥1 with b+d=k_i≤4; c≥0, b+c=k_j≤4. In mixed case c≥1; zero-rank C=0 is deterministic, not Gamma shape0 density.

In the original full true exterior word integral the factors V_i,V_j cancel the pair residual denominator exactly. The p=2 actual center factors give W²; the remaining q−2=2 actual noncenter volumes are nonnegative linear combinations of disjoint segment totals after conditioning on normalized gap proportions inside each relevant segment and on other gap coordinates/segment proportions. Thus a positive monomial expansion of the remaining two volumes shifts nonnegative integer shape units among W,B,D,C or other actual segments, total ≤2. All normalizers are positive for nonzero terms; zero-length segments omitted. After factoring W^p, its shifted shape w'≥u+p≥3. Write b',d',c' actual shifted means (independent Gamma segment sums for each monomial) so
b'+d'≤6, b',d'≥1, c'≥1 if C mixed, c'=0 if pure. The condition on normalized proportions is independent of segment totals in the base Gamma law. Residual weighted numerator and full actual normalizer both homogeneous of degree six in original gaps, so the common positive total-gap scaling factor cancels between simplex and independent Gamma representation. We will prove each positive monomial's numerator≤(1/6) times its corresponding actual pair-volume normalization in the same tilt. Summing/integrating positive coefficients gives the true bound with all original weights retained.

Let G=w'+b'≥3+b'. In a monomial tilt, W+B is Gamma shape G, independent of D,C. If j also pure left (C=0), expected numerator is b'd', actual denominator E[(W+B+D)(W+B)]=G(G+d'+1). Therefore
residual ratio ≤ b'd'/[(3+b')(4+b'+d')] ≤ b'(6−b')/[10(3+b')] <1/6.
The second inequality uses monotonic increase in d' at fixed b' and d'≤6−b'; last is equivalent to 6x²−26x+30>0, true for all real x by negative discriminant and positive leading coefficient. Thus no reliance on a finite small-rank table.

If j mixed (C>0), expected numerator = b'd'−(b'+d')c'≤b'd'. Actual denominator E[(W+B+D)(W+B+C)] = (G+d')(G+c')+G ≥(3+b'+d')(4+b'). Therefore ratio
≤ b'd'/[(3+b'+d')(4+b')] ≤ b'(6−b')/[9(4+b')] <1/6,
using same monotonicity in d' and 6x²−27x+36>0 by exact negative discriminant. This covers all true relative tail orders, C zero/mixed separately and pure right trivial. Positive monomial mixture yields true original word expected signed residual ≤1/6 for the fixed edge, with no same-sign majority inference. The dual statement for edge entering a pure right endpoint follows by the same formula interchanging A,B and i,j (equivalently reverse order algebra of the actual word and all actual volumes).

## IV. Full two-center conditional W6 closure without extra signed-edge graph hypothesis
In the critical true word case both original Q ends are noncenter and there are exactly two noncenter adjacency edges. By II we may assume the start pure left and end pure right. The four noncenters occur in exactly two nonempty consecutive runs in the original Q (four vertices minus two adjacency edges = two runs), one at each endpoint, separated by center names. At least one run contains ≥2 noncenter vertices; hence one of the original noncenter adjacency edges either leaves the pure left start or enters the pure right end. By III its true signed residual is ≤1/6; the other edge ≤5/14 by original same-law loss second moments. Thus
H_Q(word)≤8/7+1/6+5/14=5/3.
The inequality is uniform for the original fixed Q even though which numerical case occurs and which endpoint edge provides the bound may depend on the actual exterior word. No edge is omitted or comparison direction changed: all original edge scores are bounded in the same word, and original true weights retained. All other cases of §I/II strictly smaller. Averaging actual full original word law gives full score≤5/3, contradicting original all-five strong edges each >1/3.

Therefore every actual W6 antichain reduction with max incomparability degree≤9 and true positive common intersection containing at least two exact center windows in *every genuine exterior word* admits a balanced pair. This directly subsumes 1205gj's additional mixed shift-edge guard and provides a simpler root-specific paper mechanism for the established ≥2-center region. It does not assert that arbitrary W6 antichains have two centers, does not discard true words without the guard, and does not claim a new native source count. For an original source whose whole true exterior OR forces ≥2 centers, this alternative mechanism is available. A separate true fixed-path compensation would be needed if some words violate the center guard.


### 1205go — true separated pure wings with at least one center: fixed side-path Gamma closure in D9 W6
Application of actual common-floor/upper-floor Gamma sticks and Bernoulli path bounds from general_laminar_common_floor_Gamma_stick_path_cycle_1205fc.md, plus actual full root-window law of gb/gn. no new D9 count.

## I. Actual structural guard, not a cap-word selection
Fix a genuine maximum antichain A of six names in a finite poset of max incomparability degree≤9. All exterior E=P\A compare to some A by maximality and have consistent lower or upper polarity (cannot be both). Assume actual all-lower exterior < all-upper exterior. Empty sides allowed with sentinel conventions. Each actual exterior word is then the concatenation of any true lower-wing linear extension and any true upper-wing extension; the choices are combinatorially independent (their eventual weights need not be independent). Every true word's full common intersection of the six root windows is the one positive gap W between last lower and first upper (or sentinel): the last lower supports at least one root, so it is indeed maximal lower cap; similarly first upper gives minimal upper cap. More general positive core rank u≥1 is harmless for formulas.

For a root, its left protrusion can be positive in some true lower word iff it omits some actual maximal element of the lower wing: every last lower is maximal, and any maximal lower can be last in some true extension. Its upper protrusion analogue uses actual minimal upper labels. If every genuine exterior word has no truly mixed window (each root has at least one protrusion zero in every word), then for each fixed root at least one of its sides must be identically zero across all true words: otherwise choose a lower word making its left tail nonzero and an upper word making its right tail nonzero, and concatenate by the real ordinal guard, contradiction. Thus there is a fixed global partition of actual roots into pure-left-only and pure-right-only types, with permanent-center roots (both sides identically zero) assigned arbitrarily to one group once, not per word. Each group uses its entire selected set, not a smaller resampled pair law.

A directly checkable sufficient real graph guard for this pure condition is: every actual root supports all genuine maximal lower elements OR all genuine minimal upper elements. Empty side vacuous. Also in each actual word at least one root has exactly common-core window iff the chosen pair (actual last lower, first upper) has a common supported root. Thus global ≥1-center guard follows if every pair of maximal lower and minimal upper labels has missing-union size≤5; if one side empty use sentinel with empty missing set. This is an actual full exterior OR guard. It does not require one particular center present in every word, and it does not say all D9 W6 antichains satisfy it.

Assume henceforth these pure and ≥1-center conditions hold. A maximum degree≤9 gives at most r=4 actual exterior incomparable names per selected root. Hence its sole protrusion rank ≤4 (actual omitted names inside its real window, as gn). The true exterior law after all six are integrated is the full ∏V_r volume tilt; roots in both groups retained. For each group, define its original fixed strong Hamilton subpath if no balanced pair; it follows the global transitive strong order restricted to that fixed group, irrespective of actual cap sorting. A group of size l≥2 has full score>(l−1)/3 under no balance, using m=2P−1.

## II. True one-side Gamma stick mixture with opposite-side weights retained
Fix one actual exterior word and either fixed group of l roots. All its pure windows share a common endpoint (common upper for left group; common lower for right group). Sort their actual lengths into Y1≤...≤Y_l according to this word's cap ranks g_i, u≤g_i≤u+4, with u the common-core gap rank. Equal caps tie via deterministic ordering. W is common core length; each selected group V_i=Y_i=W+its sole tail length. Reverse the base gap order for the left group to regard these as nested prefix sums. Base disjoint Γ gaps yield independent stick ratios W/Y1 and Y_i/Y_{i+1} and terminal total (degenerate W=Y1 etc by exact equality), with standard Gamma neutrality.

Condition on actual opposite-wing tail lengths and on any exterior gaps outside this side span, excluding W from those fixed totals. Every other-group root's actual volume is W+nonnegative constant (its opposite protrusion), including actual centers whose constant is zero. These true volume factors expand as a polynomial with nonnegative coefficients in W; the true within-group factors are ∏_{i=1}^l Y_i. Each nonzero monomial W^m gives a separate positive true scale component, with m at least the number of actual opposite-group centers in this word, because each such window contributes W exactly. Under this monomial and actual group volume tilt, neutrality gives independent ratios
Y_i/Y_{i+1}~Beta(g_i+i+m,g_{i+1}−g_i)
for each i<l. Indeed W^m=(W/Y1)^m·Y_l^m·∏_{i<l}(Y_i/Y_{i+1})^m, and ∏ Y_j adds exponent i to the i-th stick. Thus conditional true ratios have means r_i=(g_i+i+m)/(g_{i+1}+i+m). Base totals/proportions used in this factorization are independent; all conditional components are averaged with the actual positive volume weights afterwards, including opposite group. Neither opposite widths nor core factors are dropped. If m grows, every adjacent deficit d_i=1−r_i decreases. Sorted cap order in each word is only a numerical representation of the SAME fixed group path.

For the right group, true monomial-conditional skew of ascending lengths i<j is 1−∏_{a=i}^{j−1}r_a (uniform coordinates same lower endpoint). Left group reverses sign/ordered labels (same upper endpoint). Independence under that monomial, not after arbitrary word mixture, justifies the product. Thus use auxiliary independent Bernoulli cuts at adjacent sorted positions with probabilities d_i. A cut partitions the sorted group names into ordered contiguous blocks, and each oriented edge's skew is exactly expectation of sign(block(j)−block(i)) (reversed order for common upper); an edge's probability of crossing at least one cut is 1−product r. This is the simultaneous true comparison representation, not an assertion about joint actual coordinate indicator law.

## III. Fixed path bound for l≤6 (from 1205fe/fg, rederived)
Condition on a realized auxiliary partition into K ordered blocks. The fixed original Hamilton path visits every group label exactly once, but in an arbitrary (not cap-sorted) sequence. Let A_up,D_down be numbers of strict ascents/descents of its block labels; ties zero. For l≤5, if K=1 score0, if K=2 the score telescopes to endpoint difference≤1. If K≥3 and no descent, score≤K−1; if at least one descent, A_up−D_down≤l−1−2≤2≤K−1. Thus for l=2,3,4,5 its expected score≤E(K−1)=Σd_i, regardless of fixed path order.
For l=6, the same works except K=3 where score may be3>K−1=2. That requires four ascents, one descent, no ties, each ascending run length2, forcing block word 1,2,3,1,2,3. Accordingly blocks all size2 and cuts exactly at positions2,4. Thus extra score≤indicator of this event, whose expected value≤min(d2,d4)≤(Σd_i)/2. Hence any fixed six-name group path score≤(3/2)Σd_i. This bound holds also reversed block order. It uses only genuine cut expectations in a monomial true word law, not choosing a path after caps.

Uniform harmonic rank bound: positive increments g_{i+1}−g_i are integers, with total≤4 and g1≥u≥1. For each elementary new rank unit r=1,...,g_l−g1, its contribution to d_i=(g_{i+1}−g_i)/(g_{i+1}+i+m) is at most 1/(r+2), since final cap rank≥g1+r, i≥1,m≥0. Thus
Σd_i≤1/3+1/4+1/5+1/6=19/20.
For a fixed group of size4 or5, upper 19/20 <(l−1)/3; size6 upper(3/2)(19/20)=57/40<5/3. These are uniform over true words/opposite volume polynomial components, and averaging preserves strict contradiction to its original fixed strong subpath. No outside group is omitted from the true law.

If there is at least one permanent-center root, assign all such roots once to the larger of the two other pure-side groups. The enlarged group has at least4 of the six roots (or all six), so previous argument closes. If no permanent center but one fixed pure-side group has≥4, same. The only remaining partition size is 3+3.

## IV. Two fixed 3-name side paths — center-dependent exact stick maxima, with true weights
Fix both original 3-name subgroup Hamilton paths. Under no balance their full combined score >4/3 (four fixed strong edges). In every genuine word at least one actual center, belonging to either fixed group; no wordwise regrouping. For each group its path score≤d1+d2 by III. Any group whose first sorted window is a center has g1=u; otherwise g1≥u+1. Write g_i=u+a_i, 0≤a1≤a2≤a3≤4. The true monomial expression is
d1+d2=(a2−a1)/(u+a2+1+m)+(a3−a2)/(u+a3+2+m).
It is maximized by using a3=4 and the smallest permitted a1 (second fraction increases in a3; first decreases in a1). Smaller u,m≥0 make denominators smaller, so u=1 and the minimal forced opposite-center exponent m suffice. These monotone inequalities hold for actual Γ ratios even if equality caps occur; replacing integer a2 by a continuous a∈[0,4] for an upper is harmless.

If exactly one group has at least one actual center in this word, and other none:
- Center-side: use a1=0,u=1,m≥0. Then bound a/(a+2)+(4−a)/7=13/7−[2/(a+2)+(a+2)/7] ≤(13−2√14)/7<4/5 by AM-GM (2√14>37/5).
- No-center-side: a1≥1,u≥1 and opposite-group has at least one actual center, hence m≥1. Upper (a−1)/(a+3)+(4−a)/8=15/8−[4/(a+3)+(a+3)/8]≤15/8−√2<1/2 (√2>11/8).
Their combined true word upper <13/10<4/3.

If both groups have at least one actual center in this word, each sees opposite center so m≥1. Use a1=0,u=1:
a/(a+3)+(4−a)/8=15/8−[3/(a+3)+(a+3)/8]≤15/8−√(3/2)<2/3 (√(3/2)>29/24).
Sum <4/3. These conditions also cover multiple actual centers, without needing their positions fixed. For each group the opposite polynomial mixture produces m at least the correct word-specific center count, and all bounds above apply to its genuine actual conditional measure. The sum of the two group conditional scores in a fixed original exterior word is additive even if different conditioning was useful to estimate them: both integrate to expectations of the same actual full law ∏V_i. No product of independent posterior laws. Every real word on the full original OR obeys the combined bound, regardless of which group has a center in that word. Averaging with the one true whole exterior law contradicts the four original fixed strong edges.

Therefore D9 W6 with actual separated lower/upper exterior, every selected root supporting all lower maxima or all upper minima, and every true extreme pair having a common supported root, admits a balanced pair. More generally same conclusion under the actual all-word pure/≥1-center guard plus ordinal-separated wings. This supplies the p=1 pure-wing complement to gn's ≥2-center theorem; if some true word has mixed windows or no center, this theorem alone does not apply. No source retirement or complete W6 claim.



## Genuine W6 pure-wing extensions: no-center and fixed pure subgroups under all mixed weights

## V. 1205gp — remove the center-existence guard for fully pure separated W6
The fixed pure-side partition in I follows only from actual ordinal-separated lower/upper wings and all-word absence of mixed windows (equivalently the actual maximum-lower/minimum-upper support sufficient guard; no use of center existence). Parts II–III and the l≥4 argument likewise do not rely on ≥1 center. If there is a permanent center, assign it once as before; if none and the fixed groups are 3+3, all prior center-containing word cases in IV remain valid. In the additional true word case that neither group has a center (p_word=0), both groups have a1≥1 and may use opposite core exponent m≥0. For either group, u≥1 gives
d1+d2≤(a−1)/(a+2)+(4−a)/7
=13/7−[3/(a+2)+(a+2)/7]≤(13−2√21)/7<2/3
by AM-GM (2√21>25/3). Thus both fixed group paths together have score <4/3 in these no-center words too. The actual full original word mixture of p0/p1/p≥2 cases is covered without discarding any word or changing groups. Hence the definitive pure-wing theorem is: actual maximum antichain A of six at Δ≤9, actual all-lower<all-upper, and every selected root supporting all actual lower maxima or all actual upper minima (so no mixed true windows) forces a balanced pair. No assumption of center existence remains. This is still conditional on full pure-wing/ordinal geometry, not all p1 or p0 cases.

## VI. 1205gq — mixed roots allowed outside a fixed pure-side subgroup
The stick-independent derivation is not needed for the upper path scalar. Let actual A of six roots have a positive full common intersection core in every true exterior word. A fixed subset B of l≥2 actual roots has one common true endpoint and no opposite tail (e.g. all its roots have their actual U_i equal to the union of all U's, hence common upper cap and pure left; dual common lower pure right). Other selected roots may have genuinely mixed windows. All actual A volume factors are retained. For an actual maximum antichain with true ordinal-separated exterior, pure subgroup membership can be certified by supporting all actual upper minima (pure-left), or all actual lower maxima (pure-right), as before. More generally equality of actual support union on one side suffices, and theorem below needs only the true positive common core and fixed one-side subgroup in all words.

In a fixed true word sort the subgroup B length ranks g_1≤...≤g_l of its pure windows, say along a reverse left-prefix coordinate if pure left. Their lengths Y_a are actual prefix sums from the common endpoint. Other actual windows cover the full core; their portion on this side of the common endpoint is also a prefix, plus possible opposite tail outside the endpoint. For adjacent distinct ranks g_a<g_{a+1}, base split R=Y_a/Y_{a+1}~Beta(g_a,g_{a+1}−g_a), independent of Y_{a+1}, normalized early/late internal gap proportions separately, and all gaps outside this prefix. Condition on these variables. Every other actual root window length is nonnegative affine nondecreasing in R: if its side prefix is within Y_a it contributes cY_{a+1}R; if in the late segment before Y_{a+1} it contributes Y_{a+1}[R+c(1−R)] with 0≤c≤1; if beyond Y_{a+1} it is constant. In all cases its possible opposite tail is an additional constant under this conditioning. The first a fixed pure subgroup windows are entirely within Y_a and have no opposite tails, hence contribute a forced R^a factor. Every actual center outside the subgroup contributes another forced R factor, since its length is W≤Y_a. Let p_out count these centers. No double counting of centers within the first a subgroup factors. After factoring all a+p_out units, every remaining actual volume factor is nondecreasing in R, so the original true conditional R stochastically dominates Beta(g_a+a+p_out,g_{a+1}−g_a). Equal ranks ratio one exactly. The resulting deficit mean bound is
E_true(1−R|word) ≤ (g_{a+1}−g_a)/(g_{a+1}+a+p_out).
Crucially this uses *all actual A windows*, including mixed roots, and asserts no independence of different posterior ratios.

For fixed exterior coordinates the subgroup's common-endpoint comparison kernel still has exact multiplicative length ratios. Introduce auxiliary independent cuts at those deterministic coordinate ratios (not their averaged true means). The quotient-block path theorem III holds pointwise for any fixed subgroup Hamilton path. For l≤5 score≤sum deterministic deficits; l6 ≤3/2 times that sum. Then integrate under the full original true law and use only the just-proved individual adjacent deficit mean bounds. No joint independence required after tilt. Thus l≥4 permanent same-side pure roots suffice irrespective of mixed windows elsewhere or centers. The harmonic rank bound 19/20 is unchanged since each subgroup tail rank≤4 from actual D9 degree.

For l=3, use a fixed original strong subgroup path and the same two-edge bound in each word. If the subgroup has no actual center in the word, g1≥u+1 and use p_out≥0: upper B0=(13−2√21)/7<2/3 as V. If it has a center and at least one actual center outside the subgroup, g1=u and p_out≥1, yielding G=15/8−√(3/2)<2/3. If it has an actual center but none outside, g1=u and p_out=0, yielding B=(13−2√14)/7<4/5 as IV. Therefore sufficient graph guard for this l3 subgroup to close is that every true exterior word with any center in B has a center outside B as well (no conditions on words with no center). In the actual separated maximum-antichain setup, this follows by checking every pair of true maximal-lower/minimal-upper extreme labels: if at least one B root supports both, at least one root outside B supports both. Empty side sentinel supported by all. This checks actual extreme-support incidence, not native chart sign tables.

More generally let λ be the actual full exterior-law mass of bad words (center in B but none outside B); the other words have uniform upper ≤G (B0<G, exact numerical inequality). If λ≤(2/3−G)/(B−G) then same true weighted bound (1−λ)G+λB≤2/3 closes the fixed subgroup path. The constants give a threshold approximately 0.119; use the exact expression. This is a genuine quantitative mixture condition, not a claim that the bad-word mass is always small. No per-word selection of subgroup or edges, and no mixed/root volume factors discarded.

Consequently D9 W6 with positive true common core and four permanently pure same-side roots closes even if the other two roots are mixed. Three such roots close under the actual extreme-pair center-distribution guard or the stated true mass inequality. These are conditional extensions of go/gp, not all W6 mixed or nonseparated residuals; no new source count.



### Independent derivation: fixed original path under full mixed posterior
Sources  and  Conditional mechanisms only; no source counts or W6/W5 blanket claim. PASS all sections below.
## gm/gn — two centers, one true signed endpoint residual pays
Original six-name strong Hamilton path fixed before exterior words. Every root external incomparable budget≤4 gives its actual total protrusion rank≤4. Actual p-center W^p true volume tilt gives loss mean≤4/(u+p+4), second≤20/[(u+p+4)(u+p+5)] (same true-law comparison gd). Telescoping exact g_i−g_j across all five original edges; with p≥3 only ≤3 noncenters, two noncenter endpoints permit at most one residual adjacency, one endpoint at most two, all coarse strictly <5/3. For p2,u≥2 similarly endpoint bound1 plus at most two 5/18 residuals. For p2,u1 only both ends noncenter and exactly two residual edges survives: 13/7.
If a wrong-side positive-rank tail occurs at either endpoint, condition on actual window total, proportions within wrong tail/complement, and outside gaps. Each other root volume is nonnegative linear combination of split, complement and constant (actual overlap lengths). After full positive Bernstein expansion at most5 added shape units, so E wrong-tail/V≥1/(5+5)=1/10. Thus subtract at least1/5 in the original potential difference, 13/7−1/5<5/3. This is true same-root weight not independent posterior. Remaining start pure left, end pure right.
Fixed pure left root i→j has residual numerator −A_i B_j+min(A_i,A_j)(A_i−A_j). If A_i≤A_j or A_j=0, nonpositive. Else true disjoint segments B=A_j,D=A_i−A_j,C=B_j, plus W. Numerator BD−(B+D)C. Actual pair factors V_iV_j cancel in original weighted numerator; p=2 center W² and remaining two actual root volumes linear in segment totals after conditioning on normalized proportions. Positive expansion adds ≤2 nonnegative integer shape units; w'≥3, b'+d'≤6, b',d'≥1; c'=0 exactly if pure, else≥1. With G=w'+b', true pair denominator in same component is G(G+d'+1) if C=0, or (G+d')(G+c')+G if mixed. Independent Γ segment second moment yields these EXACT terms, not product of unconditioned marginals.
Thus pure residual ≤b'(6−b')/[10(3+b')]<1/6 (6x²−26x+30 positive), mixed ≤b'(6−b')/[9(4+b')]<1/6 (6x²−27x+36 positive), via monotone d' bound and discard negative numerator. True other factors all retained and averaged over positive coefficients, so signed residual bound valid. Dual right endpoint is direct variable exchange, not global symmetry. In critical case 4 noncenters in exactly two end runs, at least one of two noncenter edges leaves pure left or enters pure right. Same original Q score≤8/7+1/6+5/14=5/3. All words satisfying true ≥2-center common-core guard close.
## go/gp — actual separated pure groups, positive full volume stick mixture
Actual maximal antichain exterior has true unique polarity (otherwise transitivity or antichain maximality contradiction). When all-lower<all-upper, exterior words are actual concatenations of true wing words. Last lower is maximal and supports some A; first upper minimal supports some A, so common core exactly their adjacent gap (or sentinel). Left tail nonzero some word iff root omits a true maximal lower, right mirror. If both possible for one root, independent combinatorial wing concatenation creates real mixed window; thus all-word pure guard implies fixed pure-side root partition by true support all maxima/minima. Permanent centers can be assigned once to larger group. No wordwise pair/group selection.
For fixed side group sorted by actual cap lengths Y1≤...≤Y_l, gamma neutrality yields independent base adjacent sticks and W/Y1, terminal total. True opposite-wing factors W+constant (condition only opposite tails, not W); expanding all with positive coefficients gives monomial W^m, forced m≥number actual opposite centers. Within group ∏Y adds exponent a to ratio Y_a/Y_{a+1}; W^m adds m. Therefore monomial-conditional adjacent stick Beta(g_a+a+m,g_{a+1}−g_a), exact independence only in that monomial conditional law. Same actual root coordinates independent uniform windows given gaps, pair skew for same floor equals 1−Y_i/Y_j (reverse for same upper). Product ratios averaged within monomial equals product of means, giving exact auxiliary cut representation of the simultaneous comparison expectations.
For any fixed path through l ordered-block labels, score in realized cut partition with K blocks is ≤K−1 for l≤5: K2 telescopes endpoints, K≥3 no descent ≤K−1, ≥1 descent score≤l−3≤2. For l6 only exceptional K3 can exceed by1, forcing exactly four ascents/one descent/no ties, word 123123 and block sizes2,2,2, cuts at sorted positions2,4. Probability ≤min(d2,d4)≤Σd/2. Thus path mean ≤Σd for l≤5, ≤3Σd/2 for l6. Same statement holds reversed blocks. This is auxiliary Bernoulli construction for kernels, NOT joint original comparison distribution. Total actual rank increments≤4, each rank unit r contributes≤1/(r+2), so Σd≤19/20. Any fixed side group l≥4 closes (l6 57/40<5/3). Actual opposite factors not discarded.
For fixed 3+3 paths, true center in group ⇒a1=0, no center⇒a1≥1; opposite center forces exponent m≥1. Monotone upper D(a)=(a−a1)/(u+a+1+m)+(4−a)/(u+6+m), using u≥1, max last tail4. AM-GM gives exact constants:
 B=(13−2√14)/7<4/5 for own center/no forced opposite;
 G=15/8−√(3/2)<2/3 for both own & opposite center;
 N=15/8−√2<1/2 for no own/yes opposite;
 B0=(13−2√21)/7<2/3 for no center/no opposite.
 If one group has center B+N<13/10<4/3, both 2G<4/3, neither 2B0<4/3. Original full sum of two FIXED subgroup paths uses same exterior-law averaging; each may be bounded via different conditionings but final linear sum is under one full ∏V law. Hence go and gp valid, including gp removal of center existence, under actual full pure-separated guard.
## gq — full mixed posterior, individual adjacent loss bound and pointwise path
For a fixed pure subgroup with common endpoint equal full core endpoint, every other actual A window has its side portion a prefix from that endpoint (because it contains whole common core); its opposite extension is outside this side's prefix and separately fixed. For distinct ranks g_a<g_{a+1}, base split R=Y_a/Y_{a+1} independent of total Y_{a+1}, proportions in each of early/late segments, outside gaps. Condition precisely these. If another root's prefix ends in early segment, its side length cY_{a+1}R; if late Y_{a+1}[R+c(1−R)], c∈[0,1]; if beyond then constant. Additional opposite tail fixed nonnegative constant. All true volume factors therefore affine nondecreasing in R under this conditioning, even mixed. First a pure subgroup factors are pure scalings R (no opposite tail), each actual outside center another R, distinct labels. Factoring those units, all remaining factors nondecreasing ⇒ true conditional MLR above Beta(g_a+a+p_out,g_{a+1}−g_a), loss E_true(1−R)≤(g_{a+1}−g_a)/(g_{a+1}+a+p_out) after full true averaging. Equal ranks ratio exactly1. This proof does NOT assert independent posterior sticks.
At fixed actual gap coordinates, apply auxiliary independent cuts at deterministic actual ratio deficits. Pair common-endpoint skew equals 1−product of actual ratios, so block path theorem applies POINTWISE to each fixed original subgroup path, regardless posterior coupling. Integrate linear bound ≤Σ mean loss (or 3/2 for l6), using preceding individual true bounds. No product of averaged deficits with dependence. All six A mixed/full weights retained. Thus l≥4 permanent same-side pure roots close without purity outside, conditional on true positive common core all words.
For l3 if no actual center inside subgroup, B0; if both inside/outside centers, G; if inside but none outside, B. The first bound satisfies B0<G (e.g. B0<4/7<5/8<G), other exact G<2/3<B. Actual outside-center guard ensures bad words absent; general actual full-law bad-word mass λ gives score≤(1−λ)G+λB. This closes iff sufficient λ≤(2/3−G)/(B−G)=0.119059847… . It is **not** established merely from incidence degrees or number of bad exterior words; they require true ∏V weighting. It is not conditional local pair selection and no two subgroup laws multiplied. Distinct actual subgroup roots remain fixed. 
All four mechanisms pure math PASS. Scope: gn all words ≥2 real centers; go/gp actual separated pure-wing all-word condition; gq l≥4 same-side pure subgroup even mixed outside, or l3 with exact actual center-distribution guard / mass bound. No new native count and no universal W6 claim.


## VII. 1205gr — 3-root pure subgroup: only the last-left/first-right sole-center position is genuinely bad
Keep gq's full original true law, t=6, fixed subgroup of three permanent same-side pure roots, positive full common intersection. Under no balance its whole-law strong order fixes a Hamilton path v1→v2→v3. For clarity pure-left means all three actual windows share true common upper endpoint, hence comparison direction is longer length earlier. The pure-right case is its algebraic reverse.

gq already bounds subgroup words with no center by B0=(13−2√21)/7, and with center outside subgroup by G=15/8−√(3/2). Both <2/3. We now cover words with center(s) solely inside subgroup except one exact dangerous position.

If at least two of its three actual roots are centers in a word, those centers have exactly same actual interval. If only two, the remaining root has one pure left tail, actual rank≤4. Depending its position in the fixed path, either the path score is negative, exactly zero (two comparisons with identical center law cancel), or just the single positive comparison to a center. For that positive side score, subgroup sorted ranks have first two equal core, so gq adjacent true ratio estimate (a=2 and p_out≥0) gives E(1−W/Y_noncore)≤4/(u+2+4)≤4/7. If all three centers, score0. Thus words with ≥2 group centers are good without requiring an outside center.

Now assume the full A has exactly one actual center in this word and it is in the three-name group. If it is v1 (first in original pure-left path), let other's actual lengths be Y2,Y3≥W. If Y2≥Y3, fixed word coordinate path score is (−1+W/Y2)+(1−Y3/Y2)=(W−Y3)/Y2≤0. If Y2≤Y3, both fixed comparison skews are nonpositive. Thus actual true integration gives score≤0.

If it is v2, actual coordinate score is W/Y3−W/Y1. If Y1≤Y3, nonpositive. Otherwise write Y3=W+B, Y1=W+B+D where B>0 is the shorter root's pure left tail and D>0 its extra left protrusion (both disjoint from core). Actual ranks b≥1,d≥1,b+d≤4 because each noncenter's exterior omission degree≤4. Then subgroup path score numerator after multiplying actual V_{v1}V_{v3} is exactly W D. In the full original A volume integral these two actual pair window factors cancel; v2's actual center factor contributes W, and the remaining three actual root volume factors have nonnegative polynomial expansion in the independent Gamma segment sums after conditioning normalized internal gap proportions and outside segments, degree≤3, as true ge/gn cancellation proof. Thus in each positive monomial component, shifted core shape w'≥u+1≥2, common-tail shape b'≥1, outer extra tail shape d'≤(4−1)+3=6. Zero gaps deterministic, real component scale positive, both numerator and normalization same overall homogeneous degree six. The ratio bound in that component is
w'd'/[(w'+b')(w'+b'+d'+1)] ≤ d'/(w'+b'+d'+1) ≤ 6/(2+1+6+1)=3/5.
Here denominator is the actual E[(W+B)(W+B+D)] under the same cofactor, not a different window/reference law. Positive mixtures and full true word averaging retain ≤3/5<2/3. Thus center-in-middle word also good. For pure-right the identical algebra with reversed path order shows sole center last or middle good; the hazardous position is first.

Consequently the only bad words for this fixed three-root pure-left path are those in which v3 is the sole actual center of the whole A (for pure right, v1). All other words have uniform bound ≤G=15/8−√(3/2)≈.6503: B0<G, multiple group centers ≤4/7<G, center first/middle bounds0 or3/5<G, and centers outside covered in gq. The bad word bound remains B=(13−2√14)/7≈.788. Thus the same exact weighted threshold λ≤(2/3−G)/(B−G) (~.119) now only concerns this one globally fixed hazardous root; λ is its true original full-law sole-center mass, not a cap-count fraction, and needs independent control.

In particular if the fixed hazardous root cannot be sole center in any true word, subgroup path closes without mass calculation. A sufficient actual support guard: some other selected actual root r has M_r⊆M_hazard. Then its actual window is contained in the hazardous root's in every word; whenever latter is full common intersection, r also is a center (because every actual root covers that intersection). In true ordinal-separated maximum-A setup one can instead check all actual extreme pairs: whenever the hazardous root supports last lower and first upper, another actual root supports both. The hazardous name is determined by original strong global subgroup order, and 1205gf's true Hamming≤3 forced-direction graph may identify it without chart orientation. If this order is not uniquely determined, sufficient to check all actual feasible terminal (left) or initial (right) names under true direction constraints. No claim the support condition always holds in mixed p1 domain. No new count.



### Further fixed-endpoint rank refinement and two-level original mass budget

Same actual W6 gq three-root permanently pure-side subgroup B, entire true four/mixed outside posterior retained. Fix original Hamilton subpath of these three distinct labels before all exterior words. Given an actual exterior word, sort true lengths Y1≤Y2≤Y3, and set adjacent deterministic stick ratios r1=Y1/Y2,r2=Y2/Y3. For common LOWER endpoint (pure right), skew of shorter→longer =1−product; common UPPER (pure left) reverse orientation. Let p be the first original fixed subgroup label for pure right or last for pure left, called favorable endpoint. Original directions never changed.
If actual center occupies middle of fixed path, it is shortest. In common-lower orientation the two-edge sum is W/Y_prev−W/Y_next (sign reverse for common upper); absolute ≤r1(1−r2)≤1−r2 (choose ordering of the other actual lengths, ties valid). If center occupies wrong endpoint (last common lower, first common upper), score≤0 pointwise: for common lower, path other1→other2→center, when other1 shorter than other2 sum=(1−r2)−(1−r1r2)=−r2(1−r1)≤0; if order opposite both terms nonpositive. Ties harmless. Consequently if any actual center occurs in a non-favorable fixed position, the full subgroup path has true expected score≤E(1−r2)≤4/7, by gq same actual posterior bound for a=2, u≥1 and total protrusion ranks≤4. This is a strict improvement over G=15/8−√(3/2)≈0.650 (4/7<G since G>5/8).
Therefore if every actual true exterior word satisfies either (i) no center in B, or (ii) at least one center outside B, or (iii) some center in B not at p, then fixed path mean ≤G<2/3. The sole remaining adverse word class consists EXACTLY of words where p alone is the actual center of all six roots. No other center in B and no outside center. This is strictly narrower than gq's earlier bad class (any center in B with none outside); no extra independent posterior required. 
Let λ_p be actual FULL exterior-weight mass of true words with p the unique center. Retain gq B_upper=(13−2√14)/7 for that class. Then true score≤(1−λ_p)G+λ_p B_upper, so λ_p≤(2/3−G)/(B_upper−G)=0.119059847… suffices. In actual separated exterior case, this bad-word absence guard is checkable by true extreme support incidence: for every actual maximal lower/minimal upper pair (sentinels allowed), their common support is not the singleton {p}. This is a condition on a single fixed original favorable endpoint, not a newly chosen root or local pair. It can be much weaker than requiring every inside-center word have an outside center. If multiple p's are possible across hypothesized strong orders, proof applies to any originally fixed strong path satisfying guard, not arbitrary post-exterior choice. 
Proof relies only on exact coordinate pair kernel and true gq individual adjacent ratio bound; all actual six root factors retained, no posterior stick independence or mass estimate from raw word count. No global W6 count asserted.
## Further exact rank guard (not the same mass threshold)
For remaining p-sole-center words one can refine the possible >2/3 cases without any probability estimate. Orient the fixed path so favorable endpoint p first/common lower (common upper dual). If the two subsequent true lengths appear in descending order, their exact coordinate score is r2(1−r1)≤1−r1, whose true expected value≤4/6=2/3 by gq. If they tie, the same holds. If increasing order, score d1+d2; with u≥2 it is ≤G by the same a/(a+3)+(4−a)/8 bound. If u=1 and maximal actual tail rank a3≤3, bound by a/(a+2)+(3−a)/6≤2/3 for integer a=a2∈[0,3]: equivalent (a−1)(a−2)≥0, true for every integer. If a3=4 and a2=4, tie as above; in the p-sole-center class a2 cannot be0. Hence only possible true words with score upper >2/3 have p sole center, u=1, original path other two in strictly increasing true lengths, a2∈{1,2,3}, a3=4 (common upper reversed). If this true rank pattern never occurs, fixed path closes; this is an exact structural guard. Alternatively use two separate bad budgets: good words from prior guard mass 1−λ_p with score≤G, p-sole-center fully aligned rank exception mass η≤λ_p score≤B_upper, all other p-sole words score≤2/3. Then sufficient (B_upper−2/3)η≤(2/3−G)(1−λ_p). It would be incorrect to simply apply old λ threshold to η alone because neutral p-sole words now have bound 2/3, not G. All masses remain actual full posterior.


## Actual partial-neutral middle-q support layer and complementary fixed-path mass example

### Partial neutral gateway middle-q: actual support-layer tilt, golden-ratio sufficient scalar boundary, and rank continuation

Companion to signed general_true_multiple_neutral_prefix_telescoping_partial_gateway_rank_tilt.md. All true partial single-neutral fork assumptions remain: x,y,u,z fixed, U arbitrary arm of size m≥1, V arbitrary arm of size n≥1 with z below every V; w neutral to u,z,U, x,y<w, w may precede subset of V, no V→w, no U/W/V cross except own arms and w→V. Whole P or genuine common exterior module only. Q=V∪{w}, actual w minimal therein, C_w=V\U_Q(w) actual incomparable set, S=U_Q(w). No S→C_w by transitivity.

Notation M=m/(n+2), R=(n+1)/(m+1), H0=8+3(M+R), K=5+3M+2R, κ=K/H0. Then 5/8≤κ<1, since 8K−5H0=9M+R≥0 and H0−K=3+R>0. Exact full Q-word weights H1=H0+K if w first, H0 otherwise. Let q=P_Q(w first). True complete P probabilities δ=P_P(w<z)=qK/(H0+qK) and P_P(w<v)=δ+(1−δ)P_Q(w<v) for v∈V. This is genuine original restriction tilt, never assume uniform induced Q. Prior signed donor handles δ≥1/3 (upper δ<2/3 always). Low-q rank path handles q≤1/2 if true C_w nonempty chain (or more generally initial tilted comparison≤2/3).

## Exact true V-layer weight

Delete w from Q. In each actual uniform V word let i=initial C_w run before its first S label (sentinel all if S empty). Exactly i+1 true w placements, one first with H1 and i later with H0. Therefore q=1/(1+e), e=E_V i. Full original P restriction to V is weighted by H0(i+1)+K, i.e. 1+κ+i after a common factor. This holds even if i distribution depends arbitrarily on actual V internal constraints. In particular δ=κ/(1+κ+e).

If C_w is a true nonempty chain, v0=min C_w is actual other minimum of Q; P_Q(w<v0)=q. Thus original P(w<v0)=(1+κ)/(1+κ+e). In residual where δ<1/3 and this initial tilted rank comparison is already >2/3, we have exact quantitative constraints e>2κ−1 and e<(1+κ)/2. If g_start≤2/3, prior rank-doubling path closes, so this is the only chain-start residual.

## All-degree singleton incomparable with unique actual successor-min

Assume C_w={v0}, S nonempty and has unique actual minimum s. Then if v0<s, all S above v0, i=1 in every true V word, e=1,q=1/2, prior low-q chain tilt closes. Else v0∥s (S→v0 impossible), v0 true minimal V. In V restore v0 into any fixed true S word: s first, v0 incomparable s, so both before and immediately after s legal (no v0 predecessor and no successor among first s). Thus each S word at least2 legal slots, precisely one yielding v0 first. Hence e=P_V(v0 first)=P_V(v0<s)≤1/2. Since i is indicator v0 first, full true P weighted layer comparison
P_P(v0<s)=e(2+κ)/(1+κ+e).
If δ≥1/3, w,z already balanced. Else e>2κ−1. Lower threshold for v0<s is e≥(1+κ)/(5+3κ). It follows because
(2κ−1)(5+3κ)−(1+κ)=6(κ²+κ−1)≥0
whenever κ≥(sqrt(5)−1)/2; and actual κ≥5/8 exceeds that number (indeed (5/8)^2+5/8−1=1/64>0). This is the golden ratio reciprocal as the explicit scalar sufficient boundary, not a claim the sharp actual poset constant is golden. Upper threshold e≤2(1+κ)/(4+3κ) holds since e≤1/2 and κ≥0. Hence actual fixed v0,s balanced in original P. This proves complete partial neutral class C_w singleton and S unique actual minimum, ALL incomparability degrees, regardless middle q.

If S has several actual minima, same argument offers a precise sufficient guard: if some fixed actual S minimum s incomparable v0 has P_V(v0<s)≤1/2 (true uniform V law, not full P), use exact affine V indicator tilt
P_P(v0<s)=[(1+κ)P_V(v0<s)+e]/(1+κ+e).
Lower bound P_V(v0<s)≥e gives same golden inequality. In residual g_start>2/3 we have e<(1+κ)/2, giving upper ≤2/3 for this s. The existence of such s is NOT automatic from multiple minima; separate actual same-predecessor or rank support guard needed. In the common actual module their strict predecessor sets coincide {x,y,z,w} plus common exterior lower, if they are incomparable v0, so previously signed D9 repeated predecessor criterion applies if at least four such actual minima. No blanket multiple-min closure.

## Actual middle-q D8 boundary to the earlier selected candidates

Take V={v0,v1} antichain, w<v1, U true chain length5, all other fork partial-neutral relations as above. Q words w v1 v0, w v0 v1, v0 w v1 give q=2/3. M=5/4,R=1/2,H0=53/4,K=39/4,Z=79/4. δ=26/79<1/3, original P(w<v0)=184/237>2/3. C'=1<2 and A=11/4, B'=1/2; both x/u and x/z prices positive; u/z price S=5/4>0. Therefore all prior four fork candidates and w-z and w-v0 unbalanced, despite C_w singleton. Actual Δ=8 (z incomparable x,u,w,U5; w incomparable u,z,U5,v0; v0 incomparable u,w,U5,v1). Yet original Q words have restoration weights proportional92,92,53, and P(v0<v1)=145/237 balanced. This is exactly the singleton support layer donor above. Not a counterexample to the conjecture.

## Conditional larger-chain support layer and true weighted propagation appendix

Suppose C_w true chain length d≥1 and S has unique actual minimum s. If v0<s then i≥1 always (all S above v0), q≤1/2 prior chain tilt. Else s∥v0, event v0<s iff i≥1, with p=P_V(i≥1) between e/d and min(e,1) from 0≤i≤d. Exact original
g=P_P(v0<s)=[e+(1+κ)p]/(1+κ+e).
For e<1 (middle q), sufficient fixed pair lower and upper are
e≥(1+κ)/(2+3(1+κ)/d),
e≤2(1+κ)/(4+3κ).
These follow by substituting p≥e/d and p≤e respectively, and are actual support parameters, not claimed automatic.

Further if S itself is an actual chain s1=s<...<s_n, then v0 has a true incomparable initial prefix s1..s_p (no S→C and any actual successor in S forces suffix above). p≥1 when s∥v0. Under actual V weight 1+κ+i, delete v0. In each true remaining word:
- If first C_rest, v0 must insert first (true chain v0<C_rest), all comparisons v0<s_j succeed for j≤p.
- If first s1, v0 legal slots form an actual initial prefix k before first successor (C_rest or first S successor). Its first slot before s1 gives i=1, weight2+κ. All other slots leave i=0, weight1+κ. Since actual prefix length p, k≤p+1. For target s_j, number weighted successful slots is (1+κ)min(j,k)+1 (first heavier), total (1+κ)k+1. Thus adjacent comparison weighted numerators increase by no more than factor2; terminal fraction ≥[(1+κ)p+1]/[(1+κ)(p+1)+1]≥1/2. Original removed word weights are actual denominators, so averaging preserves these inequalities. If initial g=P_P(v0<s)≤2/3, fixed rank crossing yields some actual v0,s_j balanced in FULL P. This drops separate lower e guard in true S-chain case; upper e≤2(1+κ)/(4+3κ) remains one sufficient start bound. If initial g>2/3 or S arbitrary without sufficient specific comparison, residual not claimed solved.

No blanket all-partial-neutral theorem. Each conclusion retains true support and original full extension weights; all scalar manipulations analytic and no profile enumeration.


### 1205gs — actual D9 W6 sole-center mass countercontrol and narrower rank compensation
Concrete exact arithmetic illustration of 1205gr (pure three-root sole-center mass guard) and 1755's further narrowed rank mass guard, not a global proof by finite tables. Sources general_W6_separated_pure_wings_one_center_stick_paths_1205go.md §VII, general_W6_three_pure_side_fixed_endpoint_sole_center_mass_1755.md. All weights here are actual original full exterior weights. No source grade count.

## 1. Genuine poset; exact width and degree
Exterior E is ordinal sum of two antichains L={z,c,a,b,d,e} and U={u,v,a1,a2,b1,b2}, every L below every U. Six selected roots have actual omission rows
A1={z,c,a,b}, A2={z,c,d,e}, A3={a,b,d,e} (permanent pure-left; support all U),
B1={u,v,a1,a2}, B2={u,v,b1,b2} (permanent pure-right; support all L),
M={z,c,u,v} (actual mixed-capable root).
All exterior names not omitted by a root are comparable according to their true layer polarity (L below root, U above root). These D/U sets are actual exterior ideals/filters; every lower support below every upper support; no exterior name lies above one selected root and below another. Thus six roots are an actual antichain with exactly those omission rows and all true exterior relations as stated; no additional forced cross relations.

Each root has incomparable degree 5+4=9. Every exterior L label has five incomparable same-layer peers and at most three omitted roots (z,c omitted by A1,A2,M; others by two A roots). Every U label has five same-layer peers and at most three omitted roots (u,v by B1,B2,M; others by one B root). So maximum degree exactly9. Width exactly6: roots form antichain size6. Exterior labels of an antichain belong to one layer only. In either layer, a set of ≥3 exterior labels is jointly omitted by at most one root (distinct size4 rows on that layer intersect in size2; M misses only2 there); if set size4, total≤5; size3 total≤4; size5 or6 no roots can join. A set of size2 has at most three jointly omitting roots, total≤5; singleton at most3, total≤4. Thus no antichain larger than6. All selected rows distinct, no twins, all pair Hamming distances≥4 (same-side pairs intersection2, row size4; L/R disjoint; M intersections at most2). This is not a counterexample to balanced pairs.

A1,A2,A3 form a fixed pure-left triple, regardless of true word. If the first upper is u or v, all B1,B2,M miss it; all A roots support it. If last lower is z or c, exactly A3 supports that lower among A roots, hence A3 unique center. If last lower is d or e, A1 unique center; if a or b, A2 unique center. All these are true legal exterior permutations, as ordinal layers independent. Thus every potential fixed hazard terminal of the pure-left triple can be sole actual center, and no other selected row is subset of its row (all distinct size4). The earlier gr structural absence condition is genuinely not automatic, even in true D9 W6. We now calculate whether the simple bad mass inequality is automatic; it also is not.

## 2. Exact original six-root full weight, positive Gamma cumulant formula
Exterior words are exactly the 6! lower permutations concatenated with 6! upper permutations. In each actual word, for each root i let l_i be number of trailing lower names omitted by that root, r_i number of leading upper names omitted by it. Its actual window length V_i consists of the common core gap (rank1) plus left/right prefixes of lengths l_i,r_i. Under base independent unit Gamma gaps all V_i are real overlapping sums; true exterior weight proportional to E[∏_{i=1}^6 V_i] (common positive scale cancels across all words by homogeneity degree6). For a subset B of roots the shared actual gap count is exactly c(B)=1+min_{i∈B}l_i+min_{i∈B}r_i.

For completeness, from independence of unit Gamma gaps,
E exp(Σ_i t_i V_i)=∏_{gap g} (1−Σ_{i:g∈I_i}t_i)^{-1}.
In its logarithm, coefficient of squarefree monomial ∏_{i∈B}t_i is (|B|−1)!·c(B): expand −log(1−x)=Σ x^k/k and count permutations of distinct indices. Exponentiating the log, coefficient of t1…t6 is therefore
Z(l,r)=Σ_{set partitions π of {1,…,6}} ∏_{B∈π} (|B|−1)!·c(B).
Squarefree terms of total degree six only; factor from exp cancels the order of the blocks. This is a positive exact joint moment formula, not multiplying separately averaged window lengths. It sums precisely all selected root volume factors under one original Gamma law.

## 3. Compact reproducible exact aggregation
All arithmetic integers. A direct small recurrence (standard Python pseudocode, no external packages) below reproduces masses. The lower and upper permutation rank vectors separately have 30 and18 distinct vectors, with multiplicities. This is finite arithmetic **only for a concrete countercontrol example**, not a sign-table proof of any family.

from itertools import permutations
from collections import Counter
from math import factorial
L = ('z','c','a','b','d','e')
U = ('u','v','a1','a2','b1','b2')
M = list(map(set,[
 ('z','c','a','b'), ('z','c','d','e'), ('a','b','d','e'),
 ('u','v','a1','a2'), ('u','v','b1','b2'), ('z','c','u','v')]))
def prefix(p,S):
    k=0
    for z in p:
        if z not in S: break
        k+=1
    return k
lc=Counter(tuple(prefix(reversed(p),S) for S in M) for p in permutations(L))
rc=Counter(tuple(prefix(p,S) for S in M) for p in permutations(U))
def moment(l,r):
    kappa=[0]*64
    for B in range(1,64):
        v=[i for i in range(6) if B>>i&1]
        kappa[B]=factorial(len(v)-1)*(1+min(l[i] for i in v)+min(r[i] for i in v))
    F=[0]*64
    F[0]=1
    for S in range(1,64):
        head=S&(-S)
        rest=S^head
        T=rest
        while True:
            B=T|head
            F[S]+=kappa[B]*F[S^B]
            if T==0: break
            T=(T-1)&rest
    return F[63]
total=0; sole=[0]*6; eta=Counter(); center_count=Counter()
for l,nl in lc.items():
  for r,nr in rc.items():
    Z=nl*nr*moment(l,r)
    total+=Z
    C=[i for i in range(6) if l[i]+r[i]==0]
    center_count[len(C)]+=Z
    if len(C)==1:
        p=C[0]; sole[p]+=Z
        if p<3:
            for a in range(3):
                if a!=p:
                    b=3-p-a
                    if l[a]==4 and 1<=l[b]<=3:
                        eta[(a,b,p)]+=Z

Recurrence takes unique partition block containing lowest selected index head, so every set partition counted once. Output:
total 1359575040.
sole masses A1,A2,A3 = 203632640,203632640,260065280; others zero.
center_count={1:667330560,2:277524480,3:414720000}; these sum to total.
eta[(a,b,p)] (index0,1,2 for A1,A2,A3), where p sole center, a,b other roots in original pure-left path order and a has true tail rank4, b rank1..3, the 1755 narrow exception:
p=0 or1, either order of other two:24090624.
p=2, either order:31417344.
The common core rank is1 in every actual word. All quantities exact counts of actual Gamma moment weight, not fractions of raw words.

## 4. What these exact numbers prove (and what they do not)
For every possible original terminal hazardous root p in the fixed pure-left triple, its actual sole-center mass λ_p≥203632640/1359575040>2/15 (cross multiply), and ≤260065280/1359575040<1/5. The old gr single bad-mass sufficient threshold (2/3−G)/(B−G)≈0.11906 is strictly smaller than 2/15: G=15/8−√(3/2), B=(13−2√14)/7; 2/3−G<1/60 since √(3/2)<49/40, and B−G>1/8 since B>11/14,G<21/32. Thus simple sole-center mass sufficiency fails for every possible hazard choice in this actual graph, not merely its absence guard. This is a countercontrol to any claim those sufficient mass conditions follow automatically from D9, not a claim of a genuinely unbalanced pair.

But 1755's narrower rank exception succeeds. For every possible original strong order of the pure-left triple, let η be fully aligned rank-exception mass as computed above. η≤31417344/1359575040<1/40. The two-tier bound (B−2/3)η≤(2/3−G)(1−λ_p) is satisfied: B−2/3<1/8 (equivalently √14>179/48); 2/3−G>1/64 (√(3/2)>235/192); 1−λ_p>4/5. Hence lhs<1/320 while rhs>1/80. This rigorously closes the original fixed three-root strong path for any of its possible six orders using this actual example's exact full-law computation. The example therefore illustrates complementary mechanisms: the structural no-bad guard and the coarser .119 sole-center threshold fail, but actual rank refinement plus neutral middle mass pays. No broad D9 coverage or grade count inferred. If only seeking an example countercontrol, Section1 and sole masses already suffice; this additional computation identifies precisely which stronger mechanism can handle it.



## 1205gt/gu — ordinal W6, >=5 permanent pure roots: exact sole-center exception payment
Sources general_W6_separated_pure_wings_one_center_stick_paths_1205go.md (gp/gq/gr), general_W6_three_pure_side_fixed_endpoint_sole_center_mass_1755.md (rank exception), sharp rotation1205ai. No source count.

## 1. Actual support guard and gt rank narrowing
Take actual maximum antichain A of six in P of max incomparability degree<=9; exterior all lower<all upper (actual ordinal; no neutral by maximality). Every true exterior word concatenates any genuine lower and upper LE. Common core W is one positive gap between actual last lower and first upper, sentinel if empty. Root actual external omission count<=4. A permanent pure-left root supports **all actual upper exterior names** (support of all true upper minima suffices by transitivity), permanent pure-right supports all lower. True mixed-capable root is neither, so has at least one actual omitted name on each side. No word-local side classification.

Fix three permanent pure-left roots, original whole-law strict strong order i→j→p under no balance. Actual strict upper sets identical, so sharp rotation1205ai requires |L_i\L_j|>=2 (L=actual omitted lower set). Since |L_i|<=4, common omitted lower intersection<=2. Previous gq/gr and 1755 rank refinement cover all true exterior words except possible sole actual center p, favorable pure-left strict length order Y_i>Y_j>Y_p=W, i tail rank4, j tail rank a in {1,2,3}. Briefly: no center/other center positions paid by their true fixed-path estimates; if i,j reverse/tie, path score<=single loss ratio<=4/6=2/3; if i tail<=3, favorable score bound a/(a+2)+(3-a)/6<=2/3 for integer a (equivalent (a-1)(a-2)>=0). In rank4 bad event all four omitted lower names of i are the actual final four lower positions, j's suffix lies inside them, hence a<=|L_i∩L_j|<=2 by true strong edge rotation. Actual last lower must be in L_i∩L_j\L_p (<=2 names). If |L_i|<=3 or L_i∩L_j⊆L_p no bad rank event. This is gt, true same-upper guard; not general geometrical pure without support equality.

## 2. gu actual 3+2+1 support and exact signed integrand
Assume two other roots R1,R2 are permanent pure-right and one M genuinely mixed-capable. In a remaining true bad word from §1, let b in {1,2} be j left tail rank, d=4-b. Let W,B,D be disjoint base independent unit-Gamma gap sums: common core rank1, j pure-left tail rank b, further i protrusion rank d; thus Y_p=W,Y_j=W+B,Y_i=W+B+D. Sole actual center p implies both R1,R2 noncenter with positive right tail ranks r1,r2 in [1,4]. M left/right tail ranks ℓ,r satisfy ℓ<=3 and ℓ+r<=4 because M has at least one true opposite upper omission even if its right tail in this word zero. Its actual left prefix L is contained in B+D (i tail fills the entire four-rank left span available to any root) and right prefix length is R. Let actual right lengths R_1,R_2 for pure-right roots. These three right prefixes share endpoint W and involve gaps disjoint from W,B,D.

At actual coordinates fixed group path H=(1-Y_j/Y_i)+(1-W/Y_j)=B/(W+B)+D/(W+B+D). Multiply 3H-2 by actual full volume W(W+B)(W+B+D)(W+R_1)(W+R_2)(W+L+R). Group denominators cancel, giving exactly
W P (W+R_1)(W+R_2)(W+L+R), P=-2W²-WB+WD+B²+4BD.
All other actual factors retained. The original score-weighted numerator and normalization homogeneous degree six, so common Gamma/simplex total-scale factor cancels. Absorb W (unit core shape becomes2) and use base independent segments with this shape shift. Suffices E[P (W+R_1)(W+R_2)(W+L+R)]<=0, since true actual denominator positive; no different posterior weighted means.

## 3. Right-tail exact moments and left marked moments
Let S=r1+r2, Q12=E[R1 R2], Q1M=E[R1 R], Q2M likewise, Q12M=E[R1 R2 R]. True nested right Gamma prefixes give
Q12=r1 r2+min(r1,r2);
Q1M=r1 r+min(r1,r), Q2M=r2 r+min(r2,r);
Q12M=r Q12+r1 min(r2,r)+r2 min(r1,r)+2 min(r1,r2,r).
From independent shared-gap Gamma cumulants (joint kth cumulant (k-1)! times common rank), or direct expansion. Zero r deterministic0. Hence Q12<=S(S+2)/4, Q1M+Q2M>=rS, Q12M<=(r+2)Q12 (extra terms <=2 r1r2+2 min(r1,r2)). If r<=min(r1,r2), exact Q1M+Q2M=r(S+2), Q12M=r(Q12+S+2).

Define F_k=E[P W^k], k=0..3, G_k=E[P W^k L], k=0..2 over W(shape2),B(shape b),D(shape d). Exact right integration then
Pstar=F3+(S+r)F2+(Q12+Q1M+Q2M)F1+Q12M F0+G2+S G1+Q12 G0.
For general W shape w, E P=-2w(w+1)+(d-b)w+b(b+1)+4bd. F_k=(2)_k times at w=2+k. Put ℓ_B=min(ℓ,b), ℓ_D=ℓ-ℓ_B. Base Gamma internal segment proportions neutral, E[L|B,D]=(ℓ_B/b)B+(ℓ_D/d)D; multiplying B or D marks +1 shape. B increment changes P mean by -w+2(b+1)+4d; D increment +w+4b. Thus exact values:
b1,d3: F=(6,-8,-108,-864); G0=20ℓ_B+12ℓ_D<=20ℓ; G1=18ℓ_B+6ℓ_D<=18ℓ; G2=-36ℓ_B-60ℓ_D<=-36ℓ.
b2,d2: F=(10,-4,-108,-912); G0=22ℓ_B+20ℓ_D<=22ℓ; G1=18ℓ; G2=-48ℓ_B-36ℓ_D<=-36ℓ. At ℓ3, exact G=(64,54,-132).
All integrations are expansions of original actual volume factors on same true gaps. Positive normalization retained.

## 4. Analytic complete bad-word bound
S=r1+r2∈[2,8] because both pure-right roots noncenter. ℓ<=3, r<=4-ℓ.
b1: signs and moment bounds give
Pstar<=-864-108r-36ℓ + S(18ℓ-108-8r) + [S(S+2)/4](20ℓ+6r+4).
Convex in S, endpoints 2 and8 suffice. S2: -1072-112r+40ℓ<=-952. S8: -1648-52r+508ℓ<=-124.
b2, ℓ<=2:
Pstar<=-912-108r-36ℓ+S(18ℓ-108-4r)+[S(S+2)/4](22ℓ+10r+16).
S2: -1096-96r+44ℓ<=-1008. S8: -1456+60r+548ℓ<=-1216+488ℓ<=-240.
b2, ℓ=3: r<=1<=min(r1,r2), use exact stronger right identities and exact G=(64,54,-132):
Pstar=-1044-96r+S(-54+6r)+Q12(60+10r)
<=-1044-96r+S(-54+6r)+[S(S+2)/4](60+10r).
Convex endpoint S2: -1032-64r<0. S8:-276+152r<=-124.
Thus all true rank possibilities in §1 paid strictly; no integer profile sign table, only three actual rank classes with ordinary convex endpoint algebra.

## 5. Whole actual OR and coverage bridge
All other true words for fixed i→j→p already H<=2/3 by gq/gr/1755. Every remaining bad word under actual 3 permanent pure-left + 2 permanent pure-right + 1 genuinely mixed guard has true H<2/3 by §§2-4. Same fixed original path across all exterior words; actual full positive volume weights preserve H<=2/3, contradicting two true globally strong comparisons. Pure-right triple is order-dual.

Hence in actual ordinal-separated D9 W6, at least five permanently pure roots force a balanced pair: if all six pure gp; if a fixed same-side group >=4 gq; otherwise exactly 3+2+1 after assigning permanent centers once, this gu. No center-existence assumption; bad words of all kinds retained. Not all p1-mixed or all W6. In particular does not automatically handle 3+1+2 mixed (would have two mixed factors in signed polynomial) or 2+2+2. ℓ4,r0 is excluded for M by its genuine opposite omission; if it is in fact permanent pure-left, four-root subgroup gq applies instead. No old grade/count change by this note.



## Partial neutral gateway, ≥2 genuine support minima: cross-degree complement through Δ13

Companion to signed golden support-layer note and exact partial neutral tilt. Actual partial fork module with unique neutral w, U size m≥1, V size n≥1, x,y,u,z as before; C_w=V\U_Q(w) is actual singleton {v0}; S=U_Q(w)=V\{v0}. r≥2 actual S minima incomparable to v0. All names actual and full exterior module common if not whole poset. This result is conditional on that real support geometry, not a general D13 claim. r=1 with additional S minima above v0 remains open except previously signed guards.

## True same-predecessor large parameter and small opposite support

Any of the r designated S minima s has exact strict lower set inside module {x,y,z,w}; no U cross and v0 incomparable. They have the same genuine exterior lower set. Their known incomparable names include u, all U (m), v0, and the other r−1 such minima, for total m+r+1. Thus each has at most Δ−m−r−1 remaining incomparable names. For any two, their exclusive upper successor sets are incomparable to the other, so sizes each ≤Δ−m−r−1. If m+r≥Δ−2 then each exclusive upper set ≤1 and signed general full-poset rotation same-predecessor lemma 1205ai (apply both directions) gives a fixed balanced pair. No extra upper support guard required. Independently all actual exclusive upper successors of these minima are among remaining S\{the r names}, at most n−1−r (all other module comparabilities fixed; exterior identical). Thus n≤r+2 also implies balanced pair by same signed lemma, regardless Δ. This includes n≤4 automatically when r≥2. r counts actual S minima incomparable v0 only; S minima above v0 are not bundled into equal-lower group.

## Continuous small-m/large-n complement, no Δ premise

Suppose instead n≥5 and m≤8. The exact signed partial formulas:
M=m/(n+2), R=(n+1)/(m+1), H0=8+3(M+R), K=5+3M+2R, κ=K/H0≥5/8.
q=P_Q(w first), e=(1−q)/q, A=M+q(1+M), C'=q(1+R), T=q(1−R).
Last simplification T=q(1−R) follows p[m/(n+1)−n/(m+1)]=(m(m+1)−n(n+1))/((m+1)(m+n+1))=(m−n)/(m+1)=1−R. Original P denominator Z=8+3(A+R)+2C'=H0+qK.
P(x<y)≤1/2 and absence of balance implies C'<2, hence R<1+2e. Original δ=P(w<z)=qK/Z<2/3 universally; absent balance forces δ<1/3 ⇒ q< H0/(2K), e>2κ−1. Current actual C_w singleton, prior affine w-v0 path: if initial P(w<v0)≤2/3 then fixed rank path already closes; so residual requires (1+κ)/(1+κ+e)>2/3 ⇒ e<(1+κ)/2<1. No assumption that induced V law uniform in original P; every formula from same true original fork/partial tilt.

Define strong-threshold prices S+=3 numerator(u<z)−2Z and S_-=3 numerator(z<u)−2Z. From signed genuine fork formula with D=E number u-before-z positive-slot placements, 2D−C'=T,
S+=−4+3A−6R+3T−C'=−4+3M−6R+q(5+3M−4R).
S_-=−4−6A+3R−3T−C'=−4−6M+3R−q(10+6M−2R).
When both ≤0, actual u,z balanced.

For n≥5,m≤8, M≤8/7,R≥2/3. If bracket 5+3M−4R≤0 then S+≤−4+3M−6R<0 directly. Otherwise use q<H0/(2K). Since H0=K+3+R and bracket K−6R, obtain
S+ < (9/2)M−(15/2)R−3R(3+R)/K.
This bound increases in M (linear increases and negative quotient magnitude decreases); decreases in R (linear decreases and R(3+R)/(5+3M+2R) increases, positive derivative numerator 3(5+3M)+2(5+3M)R+2R²). At M=8/7,R=2/3, K=205/21 and upper =1/7−154/205<0. Thus u<z not strong.

For reverse, multiply by 1+e>0 to get exactly
(1+e) S_-=−14−12M−4e−6Me+(5+3e)R
<−9+9e+6e²−6M(2+e)
using true R<1+2e. Need control e. κ increases M (derivative numerator3(H0−K)>0). At M=8/7, κ decreases R (derivative sign1−3M<0), so actual κ≤κ(8/7,2/3)=205/282. Thus e<487/564. If m=1,n≥5 then R=(n+1)/2≥3 contradicts R<1+2e<3. Otherwise m≥2, R<3⇒n+2<3m+4, so M>m/(3m+4)≥1/5. Replace M by1/5; polynomial in e increasing for e≥0, so
(1+e) S_- < −9+9·487/564+6(487/564)²−(6/5)(2+487/564)
= −304350/1590480 <0.
Hence z<u not strong either. Both actual thresholds satisfied and u,z balanced. This is a continuous parameter inequality, no finite shape scan.

Combining: for Δ≤13 and r≥2, if m+r≥Δ−2 use same predecessor pair; otherwise integer m+r≤Δ−3≤10 ⇒ m≤8. If n≤r+2 use small opposite support near-twin; else n≥r+3≥5, use continuous proof. All actual partial-neutral singleton incomparable with r≥2 are therefore closed for Δ≤13. This subsumes D9–11. If r=1 and S unique actual minimum, previous signed golden support layer all-Δ theorem closes; r=1 with other S minima above v0 is not handled here. Non-singleton C_w and larger Δ residuals also separate.

An earlier narrower small-m calculation (M≤4/5,R≥4/5 ⇒ κ≤45/64,e<109/128) yields reverse bound −33330/81920<0 at M=1/5, confirming D9 alternate proof. The stronger n≥5 version above is the preferred unified analytic condition; no isolated small integer profile checking.



## Actual ordinal W6 pure/mixed support subguards and forced omission graph

No source count; not the entire 3+1+2 region. Prerequisites: the fixed pure-side path 1205gq/gr and its actual bad-rank refinement above; gt/gu analytic three-outside-factor signed polynomial above; actual rotation ai with identical opposite-side supports.

## I. 1205gv — actual last lower supports at least one mixed root, transfers the one-mixed true word proof
Assume A actual maximum antichain of six, Δ(P)≤9, actual all-lower < all-upper exterior (no neutral). Three fixed permanent pure-left roots (all true upper supports), one permanent pure-right root, two genuinely mixed-capable roots (both actual lower/upper omission nonempty). Dual exchange sides. Under hypothetical no balance, fix actual global order i→j→p of pure-left triple. Prior true gq/gr/1755/gt reduce any word with possible fixed path score>2/3 to sole actual center p, u=1, favorable lengths i-left tail rank4, j-left tail b=1 or2 (true same-upper and sharp actual rotation |L_i\L_j|≥2, actual i omissions≤4). The final actual lower-wing name z is in L_i∩L_j\L_p and is an actual lower-wing maximal element; both earlier roots miss it, p supports it. The pure-right root is not a center in this sole-p word, hence has positive actual right tail.

Suppose for every such candidate z at least one of the two genuinely mixed roots actually supports z. Then in this true exterior word that mixed root has left cap exactly the common lower cap (z is last lower) and hence its left tail is zero. It is not a center (sole p), so its right tail is positive. In the *actual volume factors of this one word* it is exactly a pure-right length W+R_2 (although not necessarily permanently pure-right in the actual support graph). The other genuine mixed root has left tail ℓ≤3, because its actual upper omission count≥1 and total actual omissions≤4. Its right tail r has ℓ+r≤4. Thus on this same original fixed pure-left path and true full volume law, every remaining bad word has precisely the three other true factors to which gu's analytic signed polynomial applies: two pure-right windows W+R_1,W+R_2 of positive tails 1..4 and one possibly mixed W+L+R, left ℓ≤3. All gu inequalities apply, yielding H_word≤2/3. All other words paid as before, so the original fixed global strong path is contradicted.

This is a genuine support graph sufficient guard for 3+1+2. Simpler stronger sufficient version: every actual lower maximal name z is omitted by at most three of the six roots (or only require this for the actual candidate z∈L_i∩L_j\L_p). Since i,j already omit z, at least one mixed supports it; p and the permanent pure-right support it. No need to adapt original chosen roots/path by word, only numerical evaluation of the three other actual volume factors. If the original global pure-left order is not known structurally, sufficient to check all its possible actual fixed strong orders. This does not close words where both mixed omit the last lower, nor the 2+2+2 case.

## II. 1205gw — if both mixed have small intersection with first pure root's actual omissions
Alternative sufficient guard in same actual 3+1+2 setup: each mixed root M_a has |L_i∩L_{M_a}|≤1, where i is the fixed first root in original strong pure-left path. At any remaining bad word, i tail4 fills exactly its actual omitted set L_i (true degree allows no further misses; all final four lower names are precisely L_i). Every mixed left tail lies among these last four (all root tail rank≤4); hence each actual mixed left tail rank ℓ_a≤1. If one is zero, §I transfers gu's word proof regardless of graph frequency. Otherwise both have rank1 and actual left tail length is the SAME one shared elementary Gamma gap L adjacent to W. Their right ranks r1,r2≤3 (actual total misses≤4), may be zero exact. Permanent pure-right root has right rank r0∈[1,4] in sole p center word. The path i,j,p and b=1 or2,d=4−b are exactly the previous true bad-rank setup.

As in gu let W unit core, B= j pure-left tail length (rank b), D= i extra left tail (rank d), Y_p=W,Y_j=W+B,Y_i=W+B+D. Fixed actual favorable path H=B/(W+B)+D/(W+B+D). Multiplying 3H−2 by the actual full volume product cancels the two denominators to give W P times the three actual remaining volumes, P=−2W²−WB+WD+B²+4BD. Absorb center factor W so W shape2 in base independent Gamma moment. The other factors now exactly
(W+R0)(W+L+R1)(W+L+R2).
The common actual left one-gap L is within B because b≥1. All actual right prefixes R0,R1,R2 are independent of W,B,D base gaps; the two mixed are allowed genuinely different right lengths. No true posterior factorization assumed; we expand the actual positive volume product.

Write S=r0+r1+r2, Q_ab=E R_a R_b, Q012=E R0 R1 R2 (base right Gamma actual prefixes). Exact expansion after integrating right variables:
Pstar=F3+S F2+(Q01+Q02+Q12)F1+Q012 F0
       +2G2+(2r0+r1+r2)G1+(Q01+Q02)G0 + H1+r0 H0,
where F_k=E[P W^k], G_k=E[P W^k L], H_k=E[P W^k L²] throughout the same W(shape2),B(shape b),D(shape d) base law. This follows by expanding extra L terms as L[(W+R0)(W+R1)+(W+R0)(W+R2)]+L²(W+R0), plus base three right factors. Same full actual Gamma/simplex homogeneous normalization degree6; no pair-cofactor weight omitted.

F and G at ℓ=1 already in gu:
b1: F=(6,−8,−108,−864), G=(20,18,−36).
b2: F=(10,−4,−108,−912), G=(22,18,−48).
For H_k, L is actual unit gap inside B. Gamma neutrality E[L²|B]=2 B²/[b(b+1)], so multiplying by L² marks B up twice with prefactor2. Thus H_k=2(2)_k times P mean at Bshape b+2 and Wshape2+k. Using gu's E P=−2w(w+1)+(d−b)w+b(b+1)+4bd yields b1: H0=72,H1=96; b2: H0=72,H1=88. All exact.

Substitute:
b=1:
Pstar=−840−90(r1+r2)+12(Q01+Q02)−8Q12+6Q012.
b=2:
Pstar=−920−90(r1+r2)+18(Q01+Q02)−4Q12+10Q012.
These exact formulas are nondecreasing in r0 (only positive Q0j,Q012 terms vary), since true nested prefix moments monotone in each rank. Set r0=4 as safe upper; r1,r2≤3≤r0, so Q01=5r1,Q02=5r2 and Q012=6Q12 by exact prefix Gamma moment formula (largest prefix rank4). Q12=r1 r2+min(r1,r2)≤12. Thus
b1: Pstar≤−840−30(r1+r2)+28Q12<0;
b2: Pstar≤−920+56Q12≤−248<0.
This proves true fixed subgroup score≤2/3 in these remaining bad words via ordinary algebra, no finite shape verification. Other words already paid by gq/gr/gt. Hence balanced pair in this actual support subdomain. Conditions of §I and §II may be OR-combined per bad word for the same fixed path (e.g. true cap rank of mixeds either one zero or both≤1); the actual graph sufficient test in §II is the intersection budget with original first pure-left root, not a claim that each mixed total left omission≤1. No complete 3+1+2 claim.

## III. Concrete true per-word limitation to any automatic 3+2+1 extension
Actual E consists of lower antichain {a,b,l1,l2,l3,l4} then upper antichain {u1,u2,u3,u4}, all lower<all upper. Six incomparable roots' actual missing rows:
i={l1,l2,l3,l4} (pure-left);
j={a,b,l3,l4} (pure-left);
p=empty (pure-left/right permanent center, assign to pure-left triple);
R={u1,u2,u3,u4} (pure-right);
M1={l3,l4,u1,u2}, M2={l2,l3,l4,u1} (genuine mixed).
All other actual external support relations follow layer polarity; no exterior path forces root comparability. Actual degrees: roots except p have degree9; p degree5. Lower labels have five same-layer incomparables plus at most four roots (l3,l4 attain4), degree≤9; upper three same-layer plus at most3 roots. Width exactly6: lower subset size2 jointly omitted by at most4 roots (l3,l4), size3 at most2, size4 at most1, size1 at most4, size5/6 none; upper layer smaller yields antichains≤6; layers cannot mix. All roots distinct rows. Hamming2 pairs (i,M2 and M2,M1) true shift-comparable; no Hamming<=1 or Hamming2 nonshift immediate contradiction. This is not a no-balanced example, and original fixed global strong order i→j→p is not asserted actually realized; we test a specific fixed comparison path word bound.

Choose genuine exterior word a,b,l1,l2,l3,l4; u1,u2,u3,u4. Then actual window rank tails (left,right) in order (i,j,p,R,M1,M2) are (4,0),(2,0),(0,0),(0,4),(2,2),(3,1), common core rank1. p sole center, correct hazard favorable cap order, actual last lower l4 omitted by i,j,M1,M2 (four roots, so gv frequency guard fails); actual first i missing intersection with mixed are2,3 (gw fails). Fixed path i→j→p true *word conditional* score is
H=2−E[Y_j² W V_R V_M1 V_M2]/Z−E[Y_i W² V_R V_M1 V_M2]/Z,
Z=E[Y_i Y_j W V_R V_M1 V_M2].
For any list of six windows with given tail ranks (L_h,R_h), their actual Gamma product moment is Σ_{partitions π}∏_{B∈π}(|B|−1)![1+min_{h∈B} L_h+min_{h∈B}R_h], proven by squarefree cumulants in 1205gs. Use the actual above rank list for Z; replace first pair (i,j) by (j,j) to get first subtracted numerator; replace second by core to get other. This exact moment calculation gives
Z=15104, first numerator=11540, second=8236,
H=(2·15104−11540−8236)/15104=10432/15104>2/3 (3·10432=31296 >30208=2·15104).
Thus gu's per-word pure-subgroup upper genuinely fails for this two-mixed actual geometry, even though the true support rows respect the low-Hamming/shift necessary filters noted. This shows need for additional support guards, a mixed-pair comparison, or true full-word compensation. It is not a counterexample to balanced pairs, nor a claim that the original fixed i→j→p whole-law score exceeds threshold. No D9 coverage deduction from this isolated word beyond identifying valid nonapplicability.

## IV. 1205gx/gy — common-tail forced-omission graph complement for any same-side pure pair
This applies to a fixed pair i,j of permanent pure-left roots in the actual A of six (or dual pure-right), true positive common core every considered exterior word, max degree≤9. All other roots may be mixed. Actual lower-polarity exterior set E^- has real D_i,D_j support subsets, omitted L_i,L_j. Every z∈L_i∩L_j comparable to every member of D_i∪D_j must lie strictly above all of them: if z<d where d is an actual predecessor of either root, then z would precede that root, impossible for its omission. Thus such z is forced strictly after both actual lower caps in every true exterior word. Since z is actual lower-polarity (below some selected root), it lies at or before the common-core lower cap. Both i,j omit it, so it contributes one real common left-tail gap-rank unit in both windows (endpoint at common-core floor counts the tail's last gap, not the core as an omission). The set of these forced common omitted names is exactly {z∈L_i∩L_j : I_{E^-}(z)⊆L_i∩L_j}, since D_i∪D_j=E^-\(L_i∩L_j). This tail reservoir is separate from the core reservoir of fu. For pure-right use actual upper supports/omissions and dual order.

If there are at least two such true names, both selected pure-root windows have left-tail rank≥2 in every actual word. They have total tail ranks≤4 because actual incomparability degree budget. Their same-upper endpoint lengths sorted Y1≤Y2 have true g1≥u+2, g2≤u+4. Apply gq's true full all-A monotone Gamma ratio for a fixed same-side subgroup of size2: E(Y1/Y2|word)≥(g1+1)/(g2+1) (extra actual centers outside only improve). Conditional actual skew absolute for these two original fixed labels after true averaging is 1−E ratio (cap order fixed within word, equal cap zero). Hence ≤(g2−g1)/(g2+1)≤2/(u+5)≤1/3. Average all true words, this actual fixed pair balanced even if cap orientation varies. This is an explicit graph criterion useful in 2+2+2 as well, independent of any group≥3; all original mixed root volume factors retained via gq. No need actual separated order beyond the stated positive full core and true permanently pure pair; in the ordinal W6 case these guards are easy to identify.

Global graph necessary budget (gy): for a fixed group B of actual permanently pure roots on one side, let o_z=#B roots omitting the same-side exterior name z and o_zw=#B roots jointly omitting same-side z,w. In hypothetical no balance, the preceding criterion implies each actual unordered pair i,j in B has at most one forced common omitted name, i.e. among its shared omissions all but possibly one have a genuine same-side exterior incomparable neighbor w outside L_i∩L_j (supported by at least one of the pair). For each such pair and required z choose any actual witness edge z∥w. Summing and bounding by all possible witnesses gives
Σ_{i<j in B} (|L_i∩L_j|−1)_+
≤ Σ_{ordered true exterior same-side edges z∥w} [binom(o_z,2)−binom(o_zw,2)].
The count on the right is exact #pairs both omitting z but not both omitting w; ordered edge sum intentionally counts distinct z costs. Thus strict violation proves a balanced pair. This is a structural omission-intersection/witness resource complement to the earlier Hamming spectra, not a global automatic inequality from r=4 alone. In particular if the actual same-side exterior is a chain, the right side zero implies every pair of permanent same-side pure roots in no balance has omission intersection≤1. Combined with ai same-opposite-support directed difference≥2 and actual omission budget, this may further constrain real mixed residuals. No new D9 count.

## V. 1205gz — true no-center in all words: actual extreme-support obstruction for pure pairs
In the actual ordinal-separated maximum-antichain setup, at least one center occurs in some genuine exterior word for a given root precisely when it supports some true lower maximum and some true upper minimum; these can be realized simultaneously because lower/upper LE orders concatenate independently. Empty side uses its always-supported sentinel. Hence a root is never a center iff it omits every actual lower maximum or every actual upper minimum. The hypothesis here is **no center in any true exterior word**, not that some particular word has p=0.

A permanently pure-left root supports every upper exterior label. Thus under all-word no-center it must omit every lower maximum (nonempty if such a root exists). A permanently pure-right root dually omits all upper minima. If a same-side group contains two permanent pure roots and its affected wing has at least three actual extreme labels (lower maxima for pure-left, upper minima for pure-right), both omission sets share those ≥3 labels. Each root has at most4 actual exterior misses by D9 degree, so either directed set difference has size≤1. Since their other-side supports agree exactly, sharp whole-law rotation1205ai bounds either comparison probability≤2/3; this fixed pair is balanced. Thus no-balance plus all-word no-center and ≥2 pure-left,≥2 pure-right implies both extreme-layer sizes at most2.

If a wing has exactly two such extremes, both pure roots already share those two omissions. The actual fixed strong direction in that pair requires directed difference size≥2 by ai. For pure-left earlier root, or dual pure-right later root, its omission row must therefore have exactly4 elements, with the two common extremes and two further omissions not shared with its comparison partner; their full omission intersection is exactly those two extremes. This is an actual row-budget saturation, not a statement that their terminal cap ranks automatically equal2. If additionally both extreme labels are forced common-tail names (each comparable to every support label of both roots on that wing), gx already closes that pair. Otherwise actual incomparable witness relations are necessary and can be charged by gy's graph resource.

This is a purely structural support/degree obstruction for the all-word no-center problem, conditional on at least two permanent pure roots per side. It is not applicable merely because a given exterior word has no center, and does not claim that all remaining saturated profiles balance. No count.



### Independent full-law derivation and guard verification
Independent audit of the five conditional statements above. Scope conditional actual W6, Δ≤9; no width5 or source count. All five pieces PASS under their stated structural guards; explicit countercontrol correctly limits the claim.
## gv/gw actual fixed path and support
Original fixed pure-left triple i→j→p has identical true upper supports (whole upper side). ai directed rotation implies true |L_i\L_j|≥2 under original strong i→j. Therefore if i has tail rank4, since its actual omitted lower set has size≤4, the true last four lower names are exactly its omissions. The j tail is a suffix of this same actual lower run, and its rank b≤|L_i∩L_j|≤2. Prior gq/gr/1755/gt exclude every other true word except p sole center, favorable order and u=1, i tail4, b=1,2. Actual last lower z is a true maximal lower label in L_i∩L_j\L_p. Pure-right supports z. If either mixed root supports z, its true lower cap equals common floor, left tail0; since p sole center its right tail positive. Thus its true volume on this word is W+R2 exactly, even if actual root mixed-capable elsewhere. Remaining mixed root left rank≤3 because actual at least one upper omission and total≤4. Identical original comparison and actual all-six product as gu, so word bound transfers. The sufficient frequency condition “at most three omissions” works because i,j already omit z, p and pure-right support; both mixed omitting would give4. No local chosen pair.
For gw, |L_i∩L_M|≤1 makes each mixed actual left rank≤1 (its tail lies in final four actual L_i names). Zero side uses gv/gu; both one means same true elementary gap L because both intervals contain W and their left prefixes each rank1. Their right ranks≤3. Since b≥1, L is part of B (j's actual pure-left tail). The original fixed path score H=B/(W+B)+D/(W+B+D), with i-tail B+D. Multiply 3H−2 by true original W(W+B)(W+B+D) yields W P exactly, P=−2W²−WB+WD+B²+4BD. Shift W to shape2 (actual center factor). Remaining three actual volume factors exactly (W+R0)(W+L+R1)(W+L+R2), independent base right increments from actual left/core only; no assertion posterior independence.
Expanding gives Pstar=F3+S F2+(Q01+Q02+Q12)F1+Q012 F0+2G2+(2r0+r1+r2)G1+(Q01+Q02)G0+H1+r0 H0. Verified every F/G coefficient from E P=−2w(w+1)+(d−b)w+b(b+1)+4bd and Gamma marks. H_k exact because E[L²|B]=2 B²/[b(b+1)], so shift b by2 and factor2; H0=72 both b, H1=96 for b1,88 for b2. The resulting expressions exactly b1 −840−90(r1+r2)+12(Q01+Q02)−8Q12+6Q012, b2 −920−90(r1+r2)+18(Q01+Q02)−4Q12+10Q012. r0 coefficient cancels; positive Q0j,Q012 terms permit increasing r0 to4. Since r1,r2≤3, nested-prefix moment identity gives Q0j=5r_j, Q012=6Q12, Q12≤12. Thus b1 ≤−840−30(r1+r2)+28Q12<0; b2 ≤−920+56Q12≤−248. Actual zero right ranks deterministic and same formulas. This verifies all true weights/signs and strict local bound; other actual words already close via source.
## Countercontrol exact real poset
Source III's actual lower antichain6 and upper antichain4, ordinal outside, six root omission rows give true Δ≤9 (root p degree5; other roots9; lower labels at most4 omitted roots plus5 same wing; upper≤3 roots plus3 same wing). Width6 verified: lower joint omissions of 2/3/4 labels at most4/2/1 roots, singleton≤4; any lower subset5+ has no jointly omitted roots. Upper side similarly smaller; lower/upper cannot mix. No external creates root comparability. The two Hamming2 pairs differ by a lower/upper exchange, no Hamming≤1. Real word a,b,l1,l2,l3,l4;u1,u2,u3,u4 has actual rank tails (4,0),(2,0),(0,0),(0,4),(2,2),(3,1), sole center. Independently rebuilt common-core Gamma joint moment via full set-partition cumulant formula, obtained actual Z=15104, subtracted comparison numerators=11540,8236. Thus H=10432/15104>2/3. This is a valid true word obstruction to naive extension of gu per-word bound, NOT a global no-balanced poset or evidence original strong path actually realized.
## gx forced common tail and gy witness resource
For true pure-left fixed pair i,j, support sets D_i,D_j on real lower side, omission L_i,L_j. Any z∈L_i∩L_j comparable to every member D_i∪D_j must strictly follow all such support names: if z<d with d actual predecessor of either root, transitivity would make z supported, contradiction. In true exterior word z after both lower caps and at or before full actual common lower cap (because lower-polarity z precedes at least one A root). Its real tail unit is uniquely counted even if z is common floor (last gap immediately preceding it); no dummy overlap/core gap double count. The set equals z∈intersection with every actual same-wing incomparable neighbor also in intersection. Upper dual exact. Two such names force both true pure pair tails rank≥2 in every word. True full all-A ratio bound gq with a=1 gives E(Y1/Y2)≥(g1+1)/(g2+1), hence absolute pair skew≤(g2−g1)/(g2+1)≤2/(u+5)≤1/3. Cap order may vary by word, but absolute bound on same fixed pair permits global averaging. Valid even without ordinal if actual positive full core and permanent pure pair established.
For gy, each fixed pair in original no-balance group must have at most one forced common omission. Thus among r shared omissions each except at most one needs actual witness z∥w on same wing with w not jointly omitted. Sum over true ordered witness edges; #pairs both omit z but not both w is exactly binom(o_z,2)−binom(o_zw,2), never negative. One pair-z may have multiple witnesses, so summing gives correct upper capacity, not false injectivity. This proves source inequality. In chain wing no witnesses, intersection≤1. This is genuinely conditional resource obstruction, not consequence of Δ alone.
## gz all-word no center
True root center possible in some exterior word iff supports some lower maximum and upper minimum simultaneously (real independently concatenated wing LEs under actual ordinal). Permanent pure-left supports every upper label, hence never center iff misses every true lower maximum; dual pure-right. If ≥3 extreme labels, any two such roots' omissions share ≥3 of their at most4 actual misses; both directed differences≤1. With actual equal other-side supports ai excludes each strong direction, hence fixed pair balanced. Thus in all-word no-center no-balance model with ≥2 pure roots per side both wing extreme counts≤2. If exactly2, any fixed strong same-side pair requires directed difference≥2; earlier pure-left/later pure-right actual omission row saturates four names, exact intersection two extremes. Real forced-tail criterion gx closes when both extremes forced, otherwise gy necessary witnesses. No inference from a single p0 word, and no unproved full family claim.
All proofs retain original fixed comparisons and full actual weights. Strict mathematical conditional PASS for gv/gw/gx/gy/gz, with source III useful negative scope retained.


## Arbitrary pure-side subgroups: genuine posterior, Hamilton excursion, rank-record, inclusion and closed-star capacity

These complementary arrows retain the original selected subgroup, fixed path, every exterior word and all actual A-volume factors. Independent elementary Bernoulli cuts and independent shifted-stick components are auxiliary comparison mechanisms, not an unconditional independent posterior. The closed-star incidence condition creates a guaranteed common tail rank reservoir, not a new full-core gap. The actual support-set packing obstruction requires identical genuine opposite-side supports. The countercontrol only rejects an automatic capacity-to-reservoir implication.

### gq extension: full mixed-root posterior is positive mixture of independent shifted sticks
Same actual antichain A and fixed permanently pure-side subgroup B with positive full common core every true word, arbitrary size l≥2. All true six/more A windows including mixed external roots retained. This strengthens individual gq loss control to coordinatewise joint stochastic domination, WITHOUT asserting unconditional posterior independence.
Fix one genuine exterior word, order true subgroup lengths Y1≤...≤Y_l; combine equal ranks (the corresponding stick R_i=1 deterministic, retaining labels and multiplicities). Distinct-rank adjacent base ratios R_i=Y_i/Y_{i+1} independent Beta(g_i,g_{i+1}−g_i) by Gamma neutrality, jointly independent of terminal Y_l and normalized proportions within all disjoint physical increments [common endpoint,Y1], [Y_i,Y_{i+1}], and outside gaps. Equal-rank deterministic factors harmless. Condition on terminal Y_l, all these normalized proportions, all raw exterior gaps outside the side span including opposite tails. 
For ANY true A root, its side portion is a prefix from the common endpoint, since all roots contain the actual core. If it ends within Y1, its side length is cY1=cY_l∏_{i=1}^{l−1}R_i, where c≥0 fixed by proportions. If it ends in increment between Y_j and Y_{j+1}, its side length is Y_j+c(Y_{j+1}−Y_j)=Y_l[∏_{i=j+1}^{l−1}R_i]·[c+(1−c)R_j], c∈[0,1]. If it extends beyond Y_l, side length Y_l+outside constant. Add possible opposite tail, a fixed nonnegative constant. Hence EVERY actual root volume is polynomial in all stick variables with nonnegative coefficients; this holds for genuine mixed roots, not only opposite pure roots. 
Within subgroup ∏Y_i contributes exactly ∏ R_i^i up to terminal power. Each actual center outside subgroup (count p_out) contributes W=c0Y1, hence another ∏ R_i (c0>0). Distinct labels, no double count. Therefore full conditional density, after factoring these compulsory exponents, is independent product baseline 
 R_i~Beta(g_i+i+p_out,g_{i+1}−g_i)
 times a polynomial with nonnegative coefficients in all R_i. Expand remaining true factors by monomials, each with nonnegative integer exponent vector (all labels genuine). Since base beta measures factor, normalizing gives a POSITIVE MIXTURE of independent Beta products with additional nonnegative first-shape shifts c_i. Coefficients/normalizers may encode genuine dependency, so arbitrary true posterior sticks need not independent. But each product component stochastically dominates the same baseline coordinatewise (monotone likelihood ratio per factor, quantile coupling independent coordinates). Thus every bounded coordinatewise decreasing test F(R_1,…,R_{l−1}) has true conditional expectation ≤ its independent baseline expectation; averaging actual full outer conditions sustains bound. Here baseline parameters depend only actual word ranks and p_out, not conditional other variables.
## True auxiliary cut count and path bound
At any actual gap coordinates, independently sample auxiliary cuts at each sorted adjacent position with probability 1−R_i, as in gq; this represents all actual same-endpoint pair skew EXPECTATIONS. Under true posterior mixture, cuts need not jointly independent. However in each independent shifted Beta component, averaging this conditional cut construction yields independent Bernoulli cuts with means d_i'≤d_i=(g_{i+1}−g_i)/(g_{i+1}+i+p_out). Thus true distribution of auxiliary cut mask is stochastically dominated by independent Bernoulli mask of these d_i under coordinatewise partial order; couple each component to same baseline. 
In particular any nondecreasing function of K=1+#cuts is bounded by the baseline Poisson-binomial expectation. Use deterministic fixed Hamilton path cap T(l,K) proved below, which is nondecreasing in K: it is precisely abstract maximum score among arbitrary paths through l labels partitioned into K nonempty ordered blocks; refining a repeated block into two by the actual occurrence order splits its vertex occurrences at one threshold, creates only nonnegative new ascents between consecutive former ties, and never changes comparisons against other blocks. Thus max can only increase. Alternatively use its monotone continuous relaxation f(K)=l(K−2)/K+1 for K≥2, f(1)=0.
Consequently original fixed subgroup path expected true score ≤ E_independent T(l,1+Σ Bernoulli(d_i)), with d_i determined solely by true rank geometry, retaining all mixed-root weights. This is a structural analytic comparison function, not a sign certificate or local selected pair. Sum over true exterior weights (or use uniform bound over structural ranks) for global fixed-path contradiction. It generalizes go's exact independent stick mixture to mixed roots outside the pure subgroup: the comparison remains one-sided and positive-polynomial, not posterior independence. It can sharpen prior linear harmonic criterion by exploiting rarity of multiple cuts.
Boundary and monotonicity refinement: K=1 score0; l2 uses direct K2 cap1, no l≥3 coefficient. The exact abstract upper T(l,K), for K≥2 and K≤l, can be read directly as max over integers D≥0 of min(l−1−2D,(K−2)D+K−1); each term is nondecreasing in K, so T is nondecreasing without needing any specific block sizes to attain this abstract cap. For rank-refined N possibly above l−1, use nondecreasing continuous upper 1+l(K−2)/K for K≥2 and 0 at K1, as in companion record process proof.

### Arbitrary-size pure-side fixed Hamilton path: block excursion bound and harmonic criterion
Extends gq pointwise Bernoulli path argument beyond l≤6, preserving the actual full posterior even for mixed roots outside. Fix actual antichain A (arbitrary size/degree) with a positive full common intersection in every true exterior word. A fixed subgroup B of l≥2 actual roots all has pure same-side windows sharing the corresponding common endpoint, every word. Fix original Hamilton path on B before exterior variation. Let actual tail ranks in subgroup lie between 0 and k (true maximum tail rank bound, independent of total degree if otherwise proved), common core rank u≥1; p_out actual centers outside B. At fixed true coordinates, sort subgroup lengths Y_1≤…≤Y_l; deterministic adjacent ratio cuts with probabilities d_i=1−Y_i/Y_{i+1} reproduce the actual pair skew kernel as expectation of relative block sign (reverse for common upper). This is auxiliary cuts at the coordinates, not independent posterior assumptions. True gq individual adjacent loss comparison remains valid for any l and all A volume factors: E d_i≤(g_{i+1}−g_i)/(g_{i+1}+i+p_out). Consequently E Σd_i≤H(u+p_out+1,k):=Σ_{r=1}^k 1/(u+p_out+1+r), one term per actual new rank unit.
## Deterministic path score with K ordered blocks
For any realization of cuts with K nonempty blocks, write U,D numbers of strict ascents and descents of the block labels along fixed l-name Hamilton path. Ties contribute zero. K1 score0. K≥2: U+D≤l−1 and U≤(D+1)(K−1) because between strict descents a weakly increasing block run has at most K−1 strict ascents. Thus S=U−D≤min(l−1−2D,(K−1)+(K−2)D).
For K2 gives S≤1. For K≥3 (indeed also K2), the upper envelope optimized over integer D≥0 is obtained at floor/ceil of (l−K)/K (two affine bounds cross there). If l=qK+r, 0≤r<K, exact resulting universal integer cap
 T(l,K)=q(K−2)+max(1,r−1).
For r=0 crossing integer q−1; expression q(K−2)+1. For r>0 compare D=q−1 and D=q. This cap is realizable among abstract block paths for suitable block sizes (repeat ascending full runs, either insert r ties or append one ascending partial run); no claim actual root geometry realizes it. In particular continuous relaxation yields S≤l(K−2)/K+1. For K≥3, (K−2)/(K(K−1))≤1/6 (equality K3,4), and 1/(K−1)≤1/2. Hence S≤[(l+3)/6](K−1), also true K2 for l≥3. The orientation-reversed case follows by reversing block labels, leaving original path unchanged.
## Global true same-law sufficient criterion
Apply deterministic bound at fixed actual coordinates, average auxiliary cuts (E(K−1)=Σd_i), then average true full exterior-gap law. No posterior independence anywhere needed. If l≥3 and every genuine word satisfies
 H(u+p_out+1,k) ≤ 2(l−1)/(l+3),
then original fixed subgroup path score≤(l+3)/6 * H ≤(l−1)/3. Under no balanced pair every original strong path edge has score>1/3, contradiction. This is a true width/Δ-independent structural sufficient theorem quantified by actual subgroup size, real core rank, outside center count and tail rank. For l≤5 previous sharper path cap1 times Σd available; l6 recovers 3/2 exactly here. l2 direct pair bound uses cap1. 
Since H(a,k) decreases in a, uniform fixed lower a and k suffice; if H<2 then any l≥(3H+2)/(2−H) closes (ceil and l≥3). For example k=4,a=2 gives H=19/20, all l≥5 by this coarse formula; sharper gq handles l4 too. Larger k can still be paid by larger actual common core or outside center units, because H(a,k)≤log(1+k/a) by integral comparison. Thus k/a<e²−1 ensures H<2, and sufficiently large pure subgroup closes independently of width/degree. All words must meet the original pure-side/core support conditions; no claim every poset does. The mechanism is a direct combinatorial path excursion constraint plus true Gamma rank budget, no per-shape sign controls.
Explicit boundary: K=1 score0, K=2 score≤1. The convenient coefficient (l+3)/6 is used ONLY for l≥3, since l2,K2 gives 5/6 incorrectly. For l=2 use direct path cap1·Σd and sufficient H≤1/3, not 2(l−1)/(l+3). T(l,K) is an abstract universal upper over possible block sizes/paths; each fixed actual block size and original fixed path need not attain it, and no choice is made on the actual posterior.

### Pure-side fixed path comparison via a genuine rank-record process and rising factorial
Extends the preceding positive shifted-stick mixture and arbitrary-size fixed Hamilton cap. Same actual all-word pure-side subgroup, positive common core, full true mixed-root posterior. For one true word let k upper bound actual total tail rank increments; a=u+p_out+1≥2 integer (actual common core gap rank plus outside centers plus1). True auxiliary cut mask is dominated by independent Bernoulli means d_i=(g_{i+1}−g_i)/(g_{i+1}+i+p_out).
## Rank refinement: elementary cuts = independent record indicators
If one actual adjacency increments rank by Δ at cumulative previous increment s, then g_{i+1}+i+p_out≥a+s+Δ because g1≥u,i≥1. Therefore d_i≤Δ/(a+s+Δ). On independent elementary Bernoulli variables C_j of probabilities 1/(a+j), 1≤j≤k, the OR over the disjoint block j=s+1,…,s+Δ has probability exactly
 1−∏_{j=s+1}^{s+Δ}(1−1/(a+j))=1−(a+s)/(a+s+Δ)=Δ/(a+s+Δ).
Thus couple the independent actual-adjacency baseline cuts to these disjoint elementary ORs (e.g. conditional thinning of true OR indicator), yielding baseline count ≤N=Σ_{j=1}^k C_j pointwise. Extra unused rank units only increase N. Original true posterior count dominated by baseline and hence by N. This involves independent auxiliaries, not original comparison indicator events. For integer a the C_j are also precisely the independent record indicators in a uniform permutation of a+k observed after its first a entries: the insertion rank at each prefix time i is independently uniform on 1..i (bijection of insertion-rank sequences with permutations), record iff rank=i. Thus actual fixed-path auxiliary cut count is dominated by a genuine simple record process, parameterized by real core and tail ranks.
The exact probability generating polynomial of N is
 P(z)=E z^N=∏_{j=1}^k (a+j−1+z)/(a+j)=(a+z)_k/(a+1)_k.
The numerator is a shifted rising factorial (unsigned Stirling number polynomial of the first kind). In particular p0=P(0)=a/(a+k), and E[1/(N+1)]=∫_0^1P(z)dz. This is a universal combinatorial-algebraic structural comparator, not a native profile verdict. 
## Explicit harmonic/logarithmic improvement for long fixed subgroups
For subgroup size l, deterministic abstract block-path score T(l,K)≤ 1+l(K−2)/K for K≥2, while K1 score0. This continuous cap as function K is nondecreasing (and l2 separately direct pair cap). After actual posterior count domination, use K=1+N:
 E original fixed path score ≤ (1−p0)+l[1+p0−2 E(1/(N+1))].
Proof: n=0 contributes0, n≥1 cap 1+l(n−1)/(n+1). Note N may exceed actual l−1 because k can be larger, but continuous cap is increasing so this remains a valid upper. No T(l,K) defined beyond K=l is needed.
Put h=log(1+k/a)=−log p0, k=0 means all cuts zero and score0. Since log P(z) is concave for z∈[0,1] (sum logs positive affine), log P(z)≥(1−z)log p0, so P(z)≥exp(−h(1−z)). Hence E reciprocal≥(1−e^{−h})/h, giving
 E score ≤1−e^{−h}+l F(h), F(h)=1+e^{−h}−2(1−e^{−h})/h.
For h>0, F is increasing: derivative −e^{−h}+2∫_0^1 (1−z)e^{−h(1−z)} dz≥0 by e^{−h(1−z)}≥e^{−h}. Continuous F(0)=0. Therefore if real structural h≤h0 with F(h0)<1/3, any sufficiently large l (explicit l≥(4/3)/(1/3−F(h0))) has score≤(l−1)/3. 
Concrete completely elementary guard: h0=7/3, e^{7/3}>51/5 by Taylor terms through degree6, so F(7/3)=1/7+(13/7)e^{−7/3}<116/357, gap from1/3=1/119. Thus l≥159 suffices for h≤7/3. In particular k≤9a gives h≤log10<7/3 (same exponential lower bound). This permits true tail/core ratio up to9, beyond prior coarse h<2 guarantee. This is only one simple explicit sufficient regime; exact P integral or cut-count distribution gives sharper small-l or exact rank bounds. All actual exterior words must meet the same fixed subgroup and genuine support guard, and actual true weights are retained. No assertion arbitrary A meets this structural regime.
Exact arithmetic certificate for the single scalar boundary: Σ_{j=0}^6 (7/3)^j/j! = 1071641/104976 > 51/5 since 5·1071641−51·104976=4429>0. Therefore e^(−7/3)<5/51 strictly. F at 7/3 <1/7+65/357=116/357, and 159·(1/3−116/357)=159/119>4/3. Every actual word uses its own true a,k, or a uniform rank-core lower/upper guard; no choice of a different fixed subgroup or direction is allowed after seeing word geometry.

### Pure-side support-inclusion chain: stronger harmonic criterion through a structural width
Companion to true gq mixed posterior and path cap. Let A actual antichain in finite poset with positive common core every genuine exterior word; fixed B a subgroup permanently pure same-side, sharing the corresponding full-core endpoint in every true word. All actual A volumes (including mixed roots) retained. Define each root's changing-side actual support set: U_i of its strict successors in E=P\A for pure right/common lower, D_i of its strict predecessors in E for pure left/common upper (all names genuine). Fixed support sets independent of exterior word. 
For pure right, if U_j⊇U_i then first actual successor of j no later than i in every real exterior word (empty sentinel included). Thus Y_j≤Y_i in every true coordinates; same-floor skew j→i≥0 pointwise. Under hypothetical no balanced pair, that fixed comparison must be globally >1/3 (cannot be opposite strong direction). For pure left, if D_j⊇D_i then last actual predecessor of j no earlier than i, so Y_j≤Y_i but same-upper skew i→j≥0; original strong order must orient smaller D first. Equal changing-side support sets give identical actual windows in every word and an immediate pair at probability1/2 (other endpoint common by hypothesis), regardless of possible distinct actual opposite-side sets inducing that common cap. Thus under no balance all changing-side support sets distinct.
Choose any fixed chain of these true support sets by inclusion, length l≥2, orient it by the forced global strong direction above (descending U for common lower, ascending D for common upper). This fixed chain path is actual cap-sorted in every true word (length increasing or decreasing as appropriate). Every edge's exact conditional skew is single adjacent length deficit in the chain's own sorted list (ties zero); unlike arbitrary path, its pointwise score is exactly Σd_i, no multi-cut excursion. True gq adjacent posterior loss inequality applies to this chain as chosen pure subgroup, retaining all actual A factors including any other B roots; outside centers relative to the chain may give additional shape units. Thus with uniform actual tail rank≤k and common core/outside-center lower a=u+p_out+1, expected fixed chain score ≤H(a,k)=Σ_{j=1}^k1/(a+j). If l≥3H(a,k)+1 (integer ceiling), this contradicts every original strong chain edge >1/3. This holds arbitrary k, only logarithmic chain length if a fixed since H≤log(1+k/a). 
Equivalently consider auxiliary poset of the DISTINCT changing-side support sets by inclusion, with width ω (not width of P). If B has L roots, Dilworth guarantees a chain of length≥ceil(L/ω); whenever ceil(L/ω)≥max(2,ceil(3H+1)), original balanced pair follows under same true guard. This is a complementary structural parameter: even if total degree/true tail budget k grows too much for arbitrary pure-side excursion bound, a thin inclusion poset yields long cap-sorted fixed paths and can close. Neither ω nor k inferred from ordinary width/Δ alone; actual support property must be proved. 
No comparison selected after exterior, no actual linear extension mass discarded; no assertion global full conjecture or new D9 count. Standard inclusion and Dilworth combined with true Gamma posterior mechanism.

### True antichain capacity + closed-star tail reservoir + record/inclusion fixed path
Conditional complementary structural arrow, arbitrary width/degree. Combines gx/gy forced actual omissions, gq full-weight pure-side ratio, record-process comparison and support-inclusion chain. No new width count.
## 1. Actual graph and a forced common tail reservoir
Fix actual MAXIMUM antichain A of width w, with positive full common intersection in every real exterior word (uniform core rank lower u0≥1). Let B⊆A be a fixed subgroup of L permanently pure same-side roots, e.g. pure-left sharing full-core upper endpoint. Let E^- actual lower-polarity wing; for i∈B, L_i⊆E^- omitted names and D_i=E^-\L_i actual supports. Assume |L_i|≤k uniformly (k can be proved from degree budget or independent support geometry). All A root factors, including outside mixed, retained.
For actual z∈E^-, define the closed incomparable star N[z]={z}∪{v∈E^-:v∥z}. Put C_z={i∈B:N[z]⊆L_i}, determined by true incidence graph, not word geometry. If i∈C_z, z compares to every actual supported predecessor of i; it must be strictly above each (otherwise transitivity forces z supported). Hence in every true exterior word z appears after i's last lower cap and at/before full common lower floor (z lower polarity means supported by at least one A). It contributes one actual tail gap rank in i's window; distinct z contribute distinct genuine units, including last floor preceding gap if z at floor. No dummy/core gap double count.
For any fixed t-set Z of actual side names, C(Z)=∩_{z∈Z} C_z is a fixed actual pure subgroup and every root therein has at least t true tail ranks in EVERY word. Within any subgroup of C(Z), sorted actual lengths g_j satisfy g_1≥u0+t and g_l−g_1≤k−t, since all roots' actual tail ranks≤|L_i|≤k. Thus the common reservoir raises baseline rank without claiming that the full common core W itself grew. gq/joint stick formulas apply unchanged: all other actual A windows contain full W and their same-side portions remain real prefixes, so full true mixed posterior remains a positive mixture. Use p_out≥0 conservatively; define
 a_t=u0+t+1, K_t=k−t, H_t=Σ_{j=1}^{K_t}1/(a_t+j), h_t=log(1+K_t/a_t).
Upper-side dual uses actual successor caps and reverse order, same formulas.
## 2. Two complementary fixed-path exits
Record exit: if subgroup |C(Z)|≥R_t, where R_t is any valid integer threshold, then balance. For example R_t=2 when H_t≤1/3 (single fixed same-side pair sufficient). Otherwise if H_t<2, R_t=max(3,ceil((3H_t+2)/(2−H_t))) from arbitrary-size fixed Hamilton path and harmonic bound. Also when F(h_t)<1/3, F(h)=1+e^(−h)−2(1−e^(−h))/h, h0 continuous, one may take R'_t=max(3,ceil((4/3)/(1/3−F(h_t)))) from true rank-record process. Choose whichever proven threshold smaller, or ∞ if neither applies. No direction or subgroup picked after exterior; C(Z) is actual graph-defined.
Inclusion-chain exit: let auxiliary support inclusion poset on changing-side actual support sets (or reverse omission sets) of B have width ω. If duplicate sets occur, actual same-endpoint windows identical every word, directly balanced; so under no balance supports distinct. For fixed C(Z), Dilworth gives chain length≥ceil(|C(Z)|/ω). Along true inclusion chain, cap order fixed across all real words, original strong direction is forced (pure-left increasing D support, pure-right decreasing U support). Thus fixed path score exactly sum of adjacent deficits, ≤H_t with full actual A factors. Let J_t=max(2,ceil(3H_t+1)); any such chain length≥J_t closes. Hence also record-independent threshold |C(Z)|≥ω(J_t−1)+1. This remains useful for arbitrarily large K_t when R_t infinite: J_t logarithmic in tail/core ratio.
Combine both exits by M_t=min(R_t−1,ω(J_t−1)), with ∞ understood. In hypothetical no balance all actual t-set common closed-star subgroups satisfy |C(Z)|≤M_t. Independently true MAXIMUM antichain capacity gives |C(Z)|+width(P[Z])≤w: C(Z) incomparable to every z∈Z, choose any maximal antichain inside actual Z, unite with these distinct A roots. Consequently
 |C(Z)| ≤ min(M_t, w−width(P[Z])).
This is a capacity/structure conditional arrow, not mere numerical analogy: actual closed-star incidence forces true common tail reservoir, which improves exact original rank path sufficient bounds; if those don't close, ordinary width capacity still constrains the same fixed subgroup. 
## 3. Double-counted necessary incidence resource and witness alternative
Let s_i=|{z∈E^-:i∈C_z}| = count of own omitted names whose entire true closed incomparable star also omitted. For any 1≤t≤k,
 Σ_{i∈B} binom(s_i,t)=Σ_{Z⊆E^-, |Z|=t}|C(Z)|
 ≤ Σ_{|Z|=t} min(M_t,w−width(P[Z]))
under no balance. Equality is exact double counting of actual root/t-set pairs before inequality. Any strict violation forces original balanced pair via one of record/chain exits. For t=1 RHS at most |E^-| min(M_1,w−1), or restrict to actual nonempty C_z names. For general t capacity width(Z) can sharpen graphwise; no claim it is automatically large. 
Moreover every omitted but non-forced z for i must have actual same-wing incomparable witness y∉L_i. Count each such root-z at least once by ordered genuine witness edges z∥y. Write o_z=#B omitting z and o_zy=#B jointly omitting z,y. Then
 S:=Σ_i s_i ≥ Σ_z o_z − Σ_{ordered z∥y}(o_z−o_zy).
This is an upper witness charge (possible repeats conservative). The right side might be negative; use max(0,·). Since discrete binom(s,t) convex in integer s≥0 (successive differences binom(s,t−1) nondecreasing), if lower bound S0≥0 holds then left≥L binom(floor(S0/L),t), or use exact floor/ceil interpolation. Thus a purely actual incidence/capacity sufficient condition is 
 L binom(floor(S0/L),t) > Σ_{|Z|=t} min(M_t,w−width(P[Z])).
Interpretation: if many omissions are not paid by actual witness capacity, enough closed-star tail reservoir concentrates on a fixed subgroup, and then either record path or long inclusion chain must close. Conversely no-balance forces a witness/incidence budget; if support width ω grows so chain exit weakens, record exit independent of ω can still handle a large shared forced reservoir. Parameters are complementary, not ordinary Δ alone.
## 4. True limitation/countercontrol (not a no-balanced poset)
Take A={a1,…,a6} incomparable, lower wing E^-={z1,…,z6} an antichain, upper wing empty. Put z_j<a_i exactly for j≠i, no further relations. Actual width6: if a lower-only subset has ≥2 names, no root is incomparable to all; singleton can combine with only corresponding omitted root; roots or lower layer each size6. Incomparability degree6 for every name. All six roots pure-left with common upper sentinel; actual full common core positive every true word because last lower supports five roots. Each omission row L_i={z_i}. But N[z_j] is all six lower labels, so C_z empty, every s_i=0 and auxiliary inclusion width6. Thus ordinary degree/width positivity does NOT by itself imply any nontrivial forced reservoir or long inclusion chain. This example has balanced pairs (indeed symmetry and gt/gp); it only demonstrates no unjustified universal capacity-to-reservoir inference. General arrow explicitly requires incidence/resource inequality or enough actual closed-star concentration.
No old-key/native counting, no local comparison selection, no claim of full conjecture. Original fixed graph subsets and true exterior weights are maintained throughout.
## 5. Additional private-omission packing exit when true opposite supports agree
Under the stronger actual guard that all roots in B have identical true opposite-side support sets (e.g. ordinal permanently pure-left all actual uppers supported, dual pure-right all lowers), sharp actual rotation ai applies to every fixed pair: if both directed changing-side omission differences have size≤1, pair is balanced. Thus under no balance, for any fixed C(Z), private rows P_i=L_i\Z of size≤s=k−t cannot have both directed differences≤1. This remains true because removing shared actual Z preserves differences exactly. Equal rows impossible. 
Let n=|∪_{i∈C(Z)}P_i|, a true private universe parameter. For each size r≥1, any two distinct private rows of size r have intersection≤r−2 (else both differences≤1). Hence every (r−1)-subset of the n-universe belongs to at most one size-r row, by this fixed pair obstruction. Each row contributes r such subsets, so number at that rank ≤floor(binom(n,r−1)/r). At r=0 at most one. Consequently |C(Z)|≤1+Σ_{r=1}^{min(s,n)}floor(binom(n,r−1)/r) in no balance; if actual rank occupancy known, use each sharper per-rank bound. Also any inclusion chain of private rows must increase cardinality by at least2 per step (difference≤1 would force balance), hence height≤floor(s/2)+1. Dilworth gives additional |C(Z)|≤ω(floor(s/2)+1). These can further replace M_t by the minimum for each real Z, including t=0 with C(∅)=B. They are genuine support-set packing conditions independent of actual word weights; proof uses accepted original-law rotation not native score signs.
This gives a useful complement to the countercontrol in §4: it has no closed-star reservoir and large auxiliary width, but all six same-size singleton rows (r=1) violate the packing bound n_1≤1. Thus the capacity→reservoir arrow is not universal, yet true opposite-support packing can catch exactly that failure pattern. No such packing inferred merely from cap geometry unless actual identical opposite support established.


## True partial-neutral singleton r=1: full-lower extra-predecessor identity and saturated nested-upper staircase

The following exact conditional affine donors extend the actual partial-neutral singleton support-layer theorem. The degree saturation m+h=Δ−2 gives the h≥2 near-twin exit or h=1 finite strict-lower-set ladder. All conditional volumes refer to the original full law and actual strict exterior supports. This closes the stated saturated branch, not the general unsaturated r=1 or all D13.

### Partial neutral singleton r=1 extra support-minimum: conditional affine upper-cap donors and degree pressure

Companion to the earlier golden support-layer and D13 multi-S-min results. Actual partial gateway fork geometry unchanged. C_w={v0} singleton. Exactly one actual S-minimum s incomparable v0 (r=1). Other actual S minima t are above v0, h their number; if h=0 previous unique S-min theorem all-Δ closes. For h≥1 the following are additional conditional branches, not a complete r1 proof. All actual strict lower/upper sets include common exterior if module not whole P.

Under true full V-word weights H0(i+1)+K with i indicator v0 first and e=E i, V has exactly two actual minima v0,s (all other S minima above v0). Hence in original P,
P(v0<s)=e(2+κ)/(1+κ+e).
If this is balanced, done. In middle-q residual δ=w<z<1/3, e>2κ−1, golden scalar bound ensures this v0<s>1/3, so absence of balance forces P(v0<s)>2/3. Use this fixed strong comparison below.

## Actual equal-upper extra-predecessor identity

General lemma, degree-free: actual incomparable p,q share strict upper sets, D(q)=D(p)∪E where E has unique actual maximal member v (every other E below v), and v∥p. Condition all other order-polytope coordinates. Common floor ℓ from D(p), common cap U from actual upper set. On positive-volume true charts, p uniform [ℓ,U], q independent uniform [max(ℓ,v),U]. If v≤ℓ, P(v<p)=1 and P(p<q)=1/2. Otherwise v<U, T=(v−ℓ)/(U−ℓ), P(v<p)=1−T and P(p<q)=(1+T)/2. In both cases exact conditional identity P(p<q)=1−P(v<p)/2. Averaging true original conditional weights preserves identity. Thus if actual P(v<p)>2/3, pair p,q balanced: [1/2,2/3). If equal upper replaced by U_Q(q)⊇U_Q(p), then q cap≤p cap in every positive chart. Same conditional calculation yields only upper inequality P(p<q)≤1−P(v<p)/2 (not equality), sufficient to exclude p→q strong. Conversely if q's extra predecessor dominates and its cap≥p's then P(p<q)≥1/2 by monotone uniform intervals. These statements require actual shared lower except extra predecessors and true inclusion/equality of strict upper, not bare cap rank comparisons.

Apply p=s,q=t,v=v0: strict lower D(t)=D(s)∪{v0} exactly (both S minima, t above v0, common actual module lower {x,y,z,w}), s∥t, v0∥s. If U(t)=U(s), original v0<s strong implies s,t balanced.

Further terminal donor A: if U(t)⊇U(s), the inequality forbids s<t strong. If no balance, t<s strong. If there exists actual t-exclusive successor q with q∥s, D(q)=D(s)∪{v0,t} (or more generally D(q)\D(s) has unique maximal t and contains t, while D(s)⊆D(q)), and U(q)=U(s), apply lemma p=s,q=q,v=t. Then s,q balanced. This requires actual q's other lower supports already in D(s) or below t; not automatic with unrelated additional q predecessors.

Terminal donor B: if U(s)⊇U(t), then s cap≤t and t has higher floor, so P(s<t)≥1/2; absence balance gives s<t strong. If actual s-exclusive successor q has q∥t, D(q)=D(t)∪{s} (or all extra preds dominated by s), U(q)=U(t), apply lemma p=t,q=q,v=s. Then t,q balanced. In particular if there is exactly one nonminimal S name q, s<q not t, and v0<q, other actual S-min predecessors must be absent or dominated as specified; if only s,t S minima, the lower set is exact and all top upper sets common, so donor applies. If v0∥q or additional unsupported predecessors or upper caps differ, not automatic. The dual t<q case requires its actual lower set dominated as specified.

## Genuine saturated degree pressure in r1

Let h≥2 actual S minima t above v0. They share exact strict lower common+v0; known incomparable names each u, U (m), s, other h−1 t minima, total m+h+1. If m+h≥Δ−2, actual exclusive upper differences≤1 each, signed same-predecessor 1205ai rotation balances any two. This does not apply if h=1. s known incomparable u,U,v0,all h t minima, total m+h+2, hence m+h≤Δ−2 always; large parameter is exact saturation.

If h=1 and m=Δ−3, then s degree saturated, t remaining incomparability capacity≤1. Thus U(t)⊆U(s) and |U(s)\U(t)|≤1. If no exclusive q, equal-upper donor closes. If such q exists, v0 known incomparable w,u,U,s total m+3=Δ, so v0 cannot be incomparable q, and by minimality v0<q. q has no intermediate S element strictly between s and q, because any such element must be above s and not above t (otherwise t<q), nor below t (t true S-minimum), thus would be second exclusive s successor. Every S label descends s or t; since t∥q, every S predecessor of q descends s, hence only s. Consequently D(q)=D(t)∪{s} exactly. Also U(q)⊆U(t) because every q successor is s successor and q the sole s-exclusive name. However equality U(q)=U(t) is not forced: q may miss actual t successors; at most one such missing label is allowed by its degree (the known incomparable labels u, all m names of U, and t already total m+2). The direct terminal donor requires equality; the following finite staircase resolves this residual.

All formulas use original full conditional weights, no induced V-uniform replacement. No blanket r1 or D13 claim.


### True saturated r1 partial-neutral branch: nested-upper affine staircase

Companion to the preceding exact affine upper-cap donor. This closes the previously open saturated h=1 case by iterating the exact affine donor under real internal degree capacity. No finite shape/profile scan.

## Actual guard and capacity

Original partial single-neutral fork geometry: x,y minima, L_x={y,u,z}, y<u,z, x∥y,u,z, all B above x,y, B=U⊔V⊔{w}; u<U, z<V; U has no cross with V∪{w} and u incomparable to V,w; w neutral to u,z,U, may be below subset V but no V→w. If working within actual module, every name has identical strict exterior lower and upper sets; otherwise whole P. True C_w=V\U_{V∪{w}}(w)={v0}, S=U_Q(w)=V\{v0}. Exactly one actual S-min s incomparable v0 (r=1), exactly one other actual S-min t above v0 (h=1). Thus S has precisely two genuine minima, s,t incomparable. Strict lower sets D(t)=D(s)∪{v0} in FULL P, with D(s)={x,y,z,w} plus common exterior lower. Assume Δ maximum actual incomparability degree, m=|U|=Δ−3 (saturated m+h=Δ−2 boundary). Signed partial q/affine layer analysis: if no balanced pair in this true scope then actual fixed v0→s strong, P_P(v0<s)>2/3. We use only that original probability, never a condition on an isolated exterior word.

Capacity consequences:
- s known incomparable u, all m U names, v0,t, total m+3=Δ. No other incomparable possible. Since s,t incomparable, any actual t successor not above s would be incomparable s (if below s then t<s, impossible), hence U(t)⊆U(s) as FULL strict upper sets.
- v0 known incomparable w,u, all m U names, s, total m+3=Δ. Every S label other than s is therefore comparable v0. None can be below v0 since then w<v0 contrary actual C_w. Thus v0 precedes EVERY S\{s}.
- Every actual S name incomparable to u and all m U labels (actual opposite arm), so each S name has at most Δ−(m+1)=2 incomparable labels within S. This is a genuine induced S degree bound, not a claim total degree≤2. Other external incomparables can only reduce remaining allowance.
- For every S name other than s, all strict lower names outside S are exactly {x,y,z,w,v0} plus common genuine exterior lower; u,U incomparable, external module comparisons same. Strict upper names outside S common to all module names (none of x,y,z,w,v0,u,U can be above an S name, and exterior identical).

## Actual monotone-floor/ceiling and affine donor

For any actual incomparable a,b with D(b)=D(a)∪{v} (full strict lower sets, v∥a), U(b)⊆U(a) (full strict upper sets), condition all other coordinates of true order polytope. Positive-volume chart gives independent uniforms a∈[ℓ_a,U_a], b∈[ℓ_b,U_b], ℓ_b=max(ℓ_a,t_v), U_b≥U_a. Using common quantile parameter, b interval law stochastically dominates a since both endpoints no earlier; compared with independent copy of a this gives P(a<b | exterior)≥1/2, hence original P(a<b)≥1/2 after true weights, without any independence of exterior. If absence balance, a→b actually strong. If U(b)=U(a), prior signed affine exact identity applies:
P(a<b)=1−P(v<a)/2.
Indeed condition as above, if v≤ℓ_a, both same lower and identity 1/2=1−1/2; otherwise actual t_v<U_a and E_b gives 1/2+ (t_v−ℓ_a)/(2(U_a−ℓ_a)), while P(v<a)=1−(t_v−ℓ_a)/(U_a−ℓ_a). Common original outer averaging. Thus a fixed previous v→a strong implies equal-upper case balanced, contradiction.

## Finite staircase induction with full lower/upper sets

Start a=s,b=t,v=v0. Have full lower increment D(b)=D(a)∪{v}, nested full upper U(b)⊆U(a), and fixed v→a strong. If equal upper done. Otherwise any q∈U(a)\U(b) is incomparable b: b<q would give membership, q<b would give a<b. Also q actual S (all exterior upper common, and no other module names are successors of S). Since b already incomparable a and has at most2 S incomparables, there is exactly ONE such q. For base, v0<q because q∈S\{s}; this used actual saturated v0 degree above. For later iterations v<q will follow from nesting of previous pair, as below.

Claim D(q)=D(b)∪{a} and U(q)⊆U(b), as FULL original sets. First a<q and v<q, so D(b)=D(a)∪{v} lies below q. Conversely let p<q but not below b. p cannot equal b nor above b, since then b<q. Thus p∥b. If p outside S, actual predecessors outside S of q and b identical (both not s, both above v0), so impossible. Within S, b has at most2 actual incomparables, already a,q; p<q excludes p=q, so p=a. This proves equality of actual lower sets. If h>q then h>a; but the sole actual U(a) name missing from U(b) is q, and h≠q, so h>b, giving full U(q)⊆U(b).

By monotone interval lemma current a→b strong unless balanced. Replace pair (a,b) by (b,q), previous v_new=a. Then D(q)=D(b)∪{a}, U(q)⊆U(b), a∥b, and fixed a→b strong. Moreover previous upper nesting U(b)⊆U(a) ensures for next missing successor q_new∈U(b)\U(q) that a<q_new. This is the needed v<q at every subsequent step. The two-set induction is exact and all comparisons are actual original, not chosen per chart.

No old-label collision: at each replacement |D(q)|=|D(b)|+1 since a∥b. Thus second-element lower-set size increases strictly; initial first s has one fewer predecessor than t, all earlier S ladder labels have smaller lower-set sizes. New q is strict successor of a in S, cannot equal initial v0 outside S, and cannot leave S (upper exterior common). Every later b,q is outside s and hence shares the actual outside-S predecessor list used above. Internal b degree≤2 holds for every S name, not just initial minima, by m common opposite-arm incomparables. Therefore induction cannot cycle or exhaust capacity inconsistently.

Since P finite the process cannot keep producing a new label with strictly increasing |D|. At some current pair U(b)=U(a) must occur (or balance already found), because otherwise the unique-missing successor construction is always legal under proven guards. Then previous v→a strong and exact affine identity force a,b balanced. Contradiction no-balance. This closes saturated h=1 all Δ in the stated partial neutral singleton-r1 geometry. h≥2 saturated case already signed via same-predecessor upper differences≤1 among t minima. No claim non-saturated general r1 or full D13.

## General abstract use

The same finite ladder proof needs no specific fork geometry if an actual subset S satisfies the genuine conditions used at each step: actual internal degree≤2, any exclusive upper difference of current S pair belongs to S, outside-S predecessors of all later ladder labels belong to one common actual set, and initial pair has full lower increment, full upper nesting, actual v→a strong and v below any missing upper successor. In later steps previous upper nesting supplies last condition. This is a sufficient true-support staircase mechanism, not a statement about arbitrary approximate support graphs. All full-poset comparisons use actual conditional volume and fixed named endpoints.



## No-center ordinal W6: forced mixed directions, genuine cap jumps and fixed two-edge payment

## VI. 1205ha — true ordinal no-center extremal blocks force fixed mixed directions
Retain the all-word no-center, actual ordinal W6 D9 setup of V. If there are exactly two true lower maxima, and a genuinely mixed root M omits both of them, then M has at most one additional lower omission: its total budget is four and it has at least one upper omission by genuine mixedness. For each permanent pure-left root L, both true lower maxima are in its omission row too, and it has no upper omissions. The sharp original full-law rotation 1205ai applied to the direction M before L uses actual discrepancy |L_M \\ L_L| on the lower side and |U_L \\ U_M| on the upper side, whose total is at most one. Thus P(M<L)≤2/3. In hypothetical no balance the original strong comparison must be L→M, simultaneously for every actual permanent pure-left L. Dually if exactly two true upper minima and a genuinely mixed M omits both, every such M must precede every permanent pure-right R in the actual fixed strong direction. These are global support-set implications; no selection by exterior word.

In particular if there are two true extrema on each side and some mixed root M blocks both sides, its omission row consists exactly of the four extrema, and it lies between all pure-left and all pure-right roots in every hypothetical strong-order orientation. There can be at most one such M in no balance, since two such rows are actual twins and have exact probability 1/2. Every genuine mixed name must block one of the two extreme layers under all-word no-center (V). In the 2+2+2 residual these statements force concrete global comparison edges, which may be used for subsequent true joint compensation, but do not yet imply that all such posets balance. The exact-two-extrema condition is essential to the at-most-one directed discrepancy; no claim for a single extremum.

## VII. 1205hb — both-blocked and second mixed root: forced shift neighbor
Under VI, suppose there are exactly two true lower maxima and two true upper minima, with exactly two permanent pure roots on each side and two genuinely mixed roots. Denote the extreme sets by E_L,E_U (both size two). Assume M0 blocks both sides, so its true omission row is E_L∪E_U. Assume the other mixed M1 blocks E_L (dual case follows by reversal). It has at most one further lower omission and at most two upper omissions. The real upper omission set is a nonempty down-ideal in the upper exterior, so contains at least one true upper minimum. Therefore |U_M1 \\ E_U|≤1, and M0 has no lower miss outside L_M1. Rotation1205ai bounds P(M0<M1)≤2/3. In no balance the fixed original strong direction must be M1→M0. The rotation budget for that direction is |L_M1 \\ E_L|+|E_U \\ U_M1|≥2. Both terms are at most one. Hence both equal one; the total degree budget4 forces the precise row
M1=E_L∪{l}∪{u}, with l a specific true nonmaximal lower label and u a specific upper minimum. M0 and M1 are genuine opposite-support shift neighbors. By VI all pure-left roots precede M1, and M0 precedes all pure-right roots. Each pure-left L has at least one omission outside E_L∪{l}, since L→M1 rotation requires |L_L \\ L_M1|+1≥2. The two pure-left extra omission sets are disjoint by V. Thus the one extra l of M1 can be omitted by at most one pure-left root. The exact global order is L1→L2→M1→M0→R1→R2 (indices denote original strong order on each actual pure pair, not cap rank). The dual statement follows if M1 blocks E_U; M1 cannot block both (twins).

### Actual cap-shift correction and upper-extrema donor used below

Keep VII's actual graph guard and names. Fix a true exterior word. W is the unit common-core gap, X the left tail of the both-blocked root M0 (rank ℓ=1 or 2), Y the right tail of M1 (rank y=0 or 1). M1 has left tail X+a, M0 has right tail Y+b; a and b are the actual exclusive extension gap sums with ranks x,z, possibly zero. Put C=W+X+Y, A=W+X, B0=W+Y. These are genuine disjoint Gamma increments; actual pure roots use the same endpoint prefixes. The conditional M1→M0 skew numerator is C(a+b)+ab, with actual pair-volume denominator (C+a)(C+b). The two pure-left excess omission sets beyond the true lower maxima are disjoint, so at least one actual left tail equals X; likewise at least one pure-right tail equals Y+b. Integrate only the independent actual longer excess gaps with their true means p,q when the proof permits it; the complete four remaining pure-window product becomes F=A(A+p)(B0+b)(B0+q+b). In particular a true extra lower name l supported by both pure-left roots forces p=0 when x>0.

One distinguishing omission does **not** imply x≤1 or z≤1: a cap can jump two physical gaps when an already shared extreme is immediately beyond the distinguishing name. Both true ranks can reach 2. Hence no graph-only closure can be inferred from the restricted rank-one calculation. The following fixed two-edge proof treats true x,z≤2; it uses an actual upper-extrema donor, described here.

When the first two upper labels are the other minimum v≠u followed by u, M1 right tail rank0 and M0 rank2 (y=0,z=2). Swap these two true minima to the word beginning u,v; then M1 rank1, M0 rank2 (y=1,z=1). Both words are legal, inverse unique; all other actual window factors and lower-gap data unchanged because M0 and the two pure-right roots miss both minima, both pure-left support them. With b1,b2 independent unit gaps, S=b1+b2 has Gamma(2) law and b1/S is uniform; B=W+S, longer right extension beyond S has the same actual independent mean q. Preserve and sum the two original raw weighted deficits over these disjoint two-word orbits. Do not average normalized conditional skews. This is the upper-extreme donor used in the stronger proof below, not a blanket graph-only rank-one claim.


## IX. 1205he — two fixed edges close the entire l-supported graph guard without lower-cap restriction
Retain VII and assume only that the one true extra lower omission l of M1 is supported by both permanent pure-left roots. Remove the earlier restricted rank-one argument's assumption that l lies below both maxima. The following whole-law joint score proves this guard impossible in no balance. The chosen two comparisons are the fixed original strong pure-left order L1→L2 and fixed original M1→M0. Both must have skew >1/3 under hypothetical no balance; hence their sum >2/3. We prove the opposite. Upper-root dual follows by reversal.

Fix an actual exterior word. Use W,X,Y,a,b,C,A,B0 and shapes as defined above, except x,z∈{0,1,2}. Why x≤2: adding only l can extend the terminal omitted suffix through l and at most one additional shared maximum, since X already includes the actual last maximum. Likewise z≤2 and y+z≤2. If x>0, the next real lower name just beyond X is l, supported by both pure-left roots; thus both left pure windows equal A and their skew is exactly0, no matter which is the original strong direction. F=A²(B0+b)(B0+q+b) after integrating the independent longer right extension. The signed joint threshold for mixed skew ≤2/3 is E[F(2C²−C(a+b)−ab)]. Expand F into homogeneous W,X,Y marks degree d≥2 and b^f, 0≤f≤2. Normalized by each real positive mark moment, its signed factor evaluates to
2n(n+1)−n(s+t)−st,
n=1+ℓ+y+d≥4, s=x≤2, t=z+f≤4. This is at least 2n(n+1)−6n−8≥8, since n≥4. Thus every such actual word is paid, even simultaneous genuine x=z=2. No lower donor is needed.

If x=0, longer pure-left tail is X+P, P an independent Gamma sum disjoint from all other marked gaps; actual mean p∈[0,4−ℓ]. The two pure-left windows are A and A+P; the absolute skew in that pair at fixed gaps is P/(A+P), an upper bound on its fixed original signed direction (if the longer tail belongs to the opposite original endpoint it is negative, which only improves). The mixed skew is b/(C+b), C=A+Y. Full volume Z=E[A(A+P)B(B+Q) C(C+b)], and integrating P,Q linearly preserves all numerator products after each pair denominator cancels; their actual means p,q are nonnegative. The raw joint deficit 2Z−3(Npure+Nmix) is exactly
E[A C ((2A−p)C−(A+4p)b) B(B+q)], B=B0+b.
All subsequent bounds keep this same numerator and full original weight. The raw integrand is strictly decreasing in p, so it suffices to use p=4−ℓ. This substitution is purely a signed upper bound on the fixed joint score, not an artificial model.

If upper singleton z=0 (necessarily y=1), the signed expression is E[A C² (2A−p) B0(B0+q)]. The A-mark tilts A~Gamma(1+ℓ) to shape2+ℓ; at fixed W/A and Y, the remaining factor C²B0(B0+q) is nondecreasing in A, so its extra tilt increases the mean. Mixture over those actual variables preserves E_tilt A≥ℓ+2≥3. Thus signed expression positive as p≤3.

If upper singleton z=1,y=0, then C=A and B0=W. Expand B(B+q)=W²+2Wb+b²+q(W+b). Under the base A² mark, a further W^r b^f mark gives n=ℓ+3+r, t=1+f. Gamma normalized signed bracket is
n(2n+2−t−p)−4pt.
For ℓ=2,p≤2, n≥5,t≤3, this is ≥n(2n−3)−24>0. For ℓ=1 set p=3; under A² tilt E_*W=2, E_*W²=20/3, independent b shape1. In the q-free group b² (r0,f2) contributes −20·2=−40, while 2Wb contributes 11·(2·2)=44, and W² contributes strictly positively (bracket48). In the q group b contributes −4, and W contributes 28·2=56. Thus positive. These are the five genuine homogeneous terms from one product, not a finite native-profile sign table.

If the first two upper real labels are both extrema, pair the actual two words by swapping them by the actual upper-extrema donor just described. The x=0 condition and actual lower tail and p unchanged across this swap; so is the longer right extension mean q. Put S=b1+b2~Gamma(2), B=W+S, with b1/S uniform. Across source y0,z2 and donor y1,z1, the sum of raw pair volumes conditional on A,S,b1 after removing the common pure product is (A+S)(2A+b1). The sum of raw mixed skew numerators is A S+(A+b1)b2, whose conditional split mean is 3AS/2+S²/6. The pure-pair skew upper numerator after cancellation is p A B(B+q)(A+S)(2A+b1); here the pure pair comparison is still the same fixed original one. Hence after true common split integral the summed joint deficit is exactly
E[A B(B+q) (4A³+A²S/2+AS²/2−2pA²−7pAS−pS²)].
Expand B(B+q)=W²+2WS+S²+q(W+S). With base A mark and further W^r S^f mark, n=ℓ+2+r,m=2+f, and the exact normalized last signed polynomial is
n(n+1)(4n+8−2p)+nm((n+1)/2−7p)+m(m+1)(n/2−p).
For ℓ=2,p≤2, n≥4,m≤4, this is at least n[(n+1)(4n+4)−56]>0 (last term nonnegative). For ℓ=1 set p=3. Under A mark E_*W=3/2, E_*W²=4; S independent Gamma2 with E S=2, E S²=6. The q-free three genuine terms S²,2WS,W² have respective normalized brackets −90,126,477, so weighted contributions −540,756,1908 pay strictly. The q terms S and W have brackets −21,206, respectively giving −42,+309. All from one explicit scalar formula, preserving the true full original two-word volume weights. Every z2 word belongs uniquely to such an orbit, and every y1,z1 word is its unique partner; no donor reused.

Thus all actual words with x>0 are individually strictly paid; all x=0 words are either individually paid or paid by a true disjoint upper-extreme orbit. Averaging recovers the same two fixed original comparisons' total skew ≤2/3. This contradicts both being originally strong. In VII, therefore, hypothetical no balance forces the extra l to be omitted by exactly one permanent pure-left root, irrespective of whether l lies below one or both maxima. This supplies the stronger result as a closure of the full l-supported graph guard, but not the remaining l-omitted-by-one guard. No coverage count.

## X. 1205hf — if l omitted by one pure-left root, only the EARLIER original root is a possible obstruction
Retain VII and fixed original pure-left order L1→L2, mixed order M1→M0. Suppose l is omitted by L2, the later original pure-left root. By disjoint extras L1 supports l. We prove the same fixed two-edge score ≤2/3, contradicting both strong. Thus together with he, in no balance l must be omitted by L1 (the earlier original pure-left root). This is an intrinsic fixed-direction restriction, not cap-order selection.

In any exterior word with x=0, the he x0 proof applies without change: even if one pure-left tail extends beyond X, P is genuinely disjoint from the absent exclusive a, and the same fixed L1→L2 skew is bounded above by its absolute conditional value. The upper-extreme donor swaps only actual upper minima, so preserves x=0 and the actual lower P. Therefore all x0 words are paid by the identical he singleton and donor proofs.

In any word with x>0, L1 necessarily stops at X because l is the very next actual lower label beyond X and L1 supports it. L2 omits all of E_L∪{l}, so its actual lower tail includes the entire X+a (even if x=2 from a shared max); it can extend farther by a disjoint left Gamma sum, whose actual mean p≥0 is independent of the common, exclusive and right gaps. Then L2 is longer than L1, meaning the fixed earlier→later pure-left direction has nonpositive skew pointwise. It is safe to drop that negative credit for an upper bound. After integrating true independent excess gaps, the actual mixed signed threshold for skew≤2/3 is E[F(2C²−C(a+b)−ab)],
F=A(A+a+p)(B0+b)(B0+q+b).
Here all shapes satisfy he, with x>0,y+z≥1,x,z≤2. Expand A(A+a+p) into A², A a, and p A. Each term has A-degree dA=1 or2; a mark exponent e∈{0,1}; after normalization a's mean s=x+e≤3. Expand the right product into B0²+2B0 b+b²+q(B0+b). Under a further B0^r b^f mark, n=n0+r where n0=1+ℓ+y+dA, t=z+f≤4; the normalized signed factor is
T2(n,s,t)=2n(n+1)−n(s+t)−st.
If n0≥4 then all terms nonnegative by T2≥2n(n+1)−7n−12≥0. The B0² term is strictly positive. If n0=3, necessarily ℓ=1,y=0,dA=1, so B0=W, z∈{1,2}. Under the fixed A mark E_*W=3/2 and E_*W²=4; a's normalized shape s≤3 independent; b remains independent Gamma shape z. For q terms b has T2≥−3 at n3,t≤3, its moment is z≤2, loss≤6; W has T2≥14 at n4,t≤2, gives≥21. For q-free terms b² has T2≥−9 at n3,t≤4, moment z(z+1)≤6, loss≤54; middle 2Wb has nonnegative T2≥7 at n4,t≤3; W² has T2≥29 at n5,t≤2, gives≥116. Thus each left-mark summand is strictly paid in true joint weight. This holds for simultaneous x=z=2 as well, because actual included a treated as entire sum without splitting or artificial extension.

Combining x>0 words and x0 words gives same full original two-edge joint total skew≤2/3, contradiction. The dual upper-side argument reverses the original strong order: if the second mixed root blocks the upper extrema, its extra true upper omission must be omitted by the later original pure-right root in hypothetical no balance. This narrows VII to a concrete aligned supports/strong-direction obstruction but does not claim closure when l omitted by L1, or when no mixed root blocks both sides. No count.

## XI. 1205hg — even the aligned earlier omission closes when l is below both true maxima
Retain VII and suppose, as forced by he/hf in hypothetical no balance, the original earlier pure-left root L1 omits l, while L2 supports l. Add the genuine relation l<both elements of E_L. We prove the same fixed two-edge total skew ≤2/3. In any word with x=0, use exactly the he x0 proof, including true upper-extreme donor. If x>0, then l is the very next name beyond the actual M0 left suffix X. Since both lower maxima must occur after l, necessarily X consists of both maxima and ℓ=2, and x=1. The earlier L1 omits E_L∪{l}, so its true tail is X+a+P, where P is disjoint independent excess length of rank≤1 by its four-omission budget. L2 stops at X. Integrate actual P,Q as means p∈[0,1],q≥0, preserving signed numerators and full original weight. The fixed pure-direction skew is (a+p)/(A+a+p), with the longer earlier interval; mixed skew has the same C,a,b as before. This expression using p is understood following true raw numerator and denominator integration, not as a claim about conditioning with deterministic length P.

After canceling the two original pair denominators, the raw joint deficit is exactly
E[A B(B+q){(2A−a−p) C²−(A+4a+4p)(C(a+b)+ab)}].
This follows from Z=A(A+a+p)B(B+q)(C+a)(C+b), mixed numerator A(A+a+p)B(B+q)[C(a+b)+ab], pure numerator A(a+p)B(B+q)(C+a)(C+b); the signed expression is 2Z−3Npure−3Nmix. Its integrand is nonincreasing in p, so use the actual bound p≤1 and substitute 1 only in the numerical lower estimate. Now a is independent Gamma(1) with E a=1,E a²=2. Its integration gives the conservative true signed lower expression
E[A B(B+q){(2A−2) C²−C(A+12)−b[C(A+8)+A+12]}].
Here A=W+X has shape3; W/A~Beta(1,2).

For upper singleton z=0 (y=1), C=A+Y and b=0. The last bracket expands as
(2A³−3A²−12A)+(4A²−5A−12)Y+(2A−2)Y².
Expand B(B+q)=(W+Y)²+q(W+Y) into nonnegative ordinary homogeneous terms W^r Y^f. Under the initial A mark and any such W^r mark, A has shape n=4+r≥4; independent Y has true positive shape after its mark. The three A-polynomials have expected values respectively at least 132,48,6 using E A^j=(n)_j, by elementary positive factorizations or monotonicity in n≥4. Thus strict.

For upper singleton z=1,y=0, C=A,B0=W, and last bracket becomes
2A³−3A²−12A−b(A²+9A+12).
Expand B(B+q)=W²+2Wb+b²+q(W+b). Under A mark followed by W^r b^f, n=4+r,t=1+f. The exact normalized bracket is
2n(n+1)(n+2)−(3+t)n(n+1)−(12+9t)n−12t.
The base A-mark W mean is 4/3. In q-free terms b² gives bracket −72 weighted by E b²=2, loss−144. Middle 2Wb gives bracket96 weighted by 2·4/3·1, gain256. W² gives strictly positive bracket366. In q terms b gives bracket−4; W gives bracket183 weighted by 4/3, gain244. Thus strict with the same actual marks, only one explicit polynomial.

For the two-word upper-extreme orbit (v,u)↔(u,v), use the identical actual common W,X,a,p,q and S=b1+b2~Gamma2, B=W+S. The sum of pair product factors conditional on b1 split is (A+S)(2A+2a+b1). The mixed skew numerator (without common pure product) summed over the two words has split mean 2Aa+3AS/2+2aS+S²/6. The pure skew numerator uses the same sum of pair factors times A(a+p)B(B+q), as its sign and pair fixed. Thus with p=1 the true orbit lower deficit after split is
E[A B(B+q){(2A−a−1)(A+S)(2A+2a+S/2)−3(A+a+1)(2Aa+3AS/2+2aS+S²/6)}].
Integrate a Gamma1 using its first two moments to get the exact bracket
4A³+A²S/2+AS²/2−6A²−16AS−2S²−24A−24S.
Expand B(B+q)=W²+2WS+S²+q(W+S). Under A mark and W^r S^f, n=4+r,m=2+f. Its normalized signed value is
4n(n+1)(n+2)−6n(n+1)−24n+n(n+1)m/2+nm(m+1)/2−16nm−2m(m+1)−24m.
For q-free S² (n4,m4) value−48 weighted by E S²=6, giving−288. Middle 2WS (n5,m3) value279 weighted by 2·(4/3)·2=16/3, giving1488. W² (n6,m2) value756 positive. For q terms S (n4,m3) value30 and W (n5,m2) value365 both positive. Thus the true donor orbit is strictly paid; its actual original weights are preserved and each paired exterior word used once. No lower orbit or conditional strong direction assumed.

All actual x>0 and x=0 branches now paid by the same two original edges. Hence no balance in VII forces simultaneously (a) l is omitted by the original earlier pure-left L1, and (b) l lies below exactly one true lower maximum. The latter is exact since l is a nonmaximal actual lower name and every such name lies below at least one actual lower maximum. The mirror statement holds with upper direction reversed. This is a strict structural complement; remaining aligned one-max branch not claimed. No count.



## Actual frontier omissions, degree-three stop, and quota/packing complement to pure-side record paths

The first extension is conditional on genuine frontier and penultimate upper support; degree three alone does not force that condition. The following quota and high-column packing theorems use actual side-omission columns and maximum-antichain capacity, with genuine identical opposite supports for the packing exit. The record bound and packing bound are independent sufficient thresholds on the same fixed real closed-star subgroup; neither is automatically valid from ordinary width/degree alone. Examples certify real nonempty domains and their limitations, not new native source counts.

### True frontier affine block staircase: chain omissions and degree-three antichain stop

Generalization of signed saturated r1 nested-upper affine staircase. All sets here are actual full strict predecessor/successor sets, not induced proxies. Work in an actual region S with identical strict exterior comparabilities except explicitly tracked initial lower marker v; in the partial-neutral module, later S names all share exterior lower {x,y,z,w,v0} (plus common exterior lower), so the condition holds once v0 below all names after initial s. Assume throughout that each actual upper successor of an S name which is missing from another S upper set belongs to S (true common exterior upper supports). All comparisons from actual original P.

## Affine inequality and exact terminal

If actual a,b incomparable with D(a)⊆D(b), D(b)\D(a) nonempty with unique maximal v∥a, and U(b)⊆U(a), conditioning other coordinates makes b's insertion interval have both endpoints no earlier than a, so P(a<b)≥1/2 under true full mixture. No-balanced forces fixed a→b strong. If U(a)=U(b) then exact affine P(a<b)=1−P(v<a)/2, since b's floor is max of a's floor and actual v. Thus previous fixed v→a strong forces balance. If instead U(b)⊇U(a), same calculation gives P(a<b)≤1−P(v<a)/2 because b's upper cap no later than a. This direction is inequality, not equality; if previous v→a strong and absence balance, forces b→a. Both inequalities need actual unique maximal of the lower difference; all coordinates conditioned then true full volume averaged.

## Degree-free single/chain-omission frontier recurrence

Let current actual two frontier minima a,b of unvisited S (deleted/visited true labels retained in poset, not erased from law). Assume:
1. Full D(b)=D(a)∪E with E having unique maximal v∥a, prior fixed v→a strong.
2. Full U(b)⊆U(a).
3. v below every actual upper omission X=U(a)\U(b). (At base verify from real structure, e.g. v0 saturation.)
4. Every unvisited S name other than a,b is above a or b (automatic two actual minima). Every visited S label is below b, and all outside-S predecessors of omission names already belong to D(b)∪{a} (common lower or dominated guard).
5. If X nonempty, it is an actual chain q1<...<qk. For k≥2 require FULL U(b)⊆U(q_{k−1}), equivalently all earlier q_j for j<k contain every actual b successor. For k=1 no penultimate extra guard.

If X empty, initial affine terminal already gives balance. Otherwise every q_j incomparable b, since a<q_j and q_j not >b implies q_j cannot <b. By true frontier and chain omission:
D(q_j)=D(b)∪{a,q1,...,q_{j−1}},
U(q_k)⊆U(b).
Proof lower inclusion: D(b)=D(a)∪E and v<q_j, every E below v; a<q_j and earlier q's actual chain. Conversely any predecessor p not in proposed, if outside S contradicts specified exterior lower guard; if visited already below b; if unvisited then above a or b unless a,b themselves. Cannot be above b (b∥q_j); if above a not b, belongs exactly X and must be earlier q. No extra label. For terminal upper inclusion any successor of q_k is successor of a, cannot be remaining omission since q_k last, hence above b. All statements full strict sets.

Under no-balance monotone interval gives a→b strong. For j<k, D(q_j)\D(b) has unique maximal predecessor a (j1) or q_{j−1}, actual incomparable b. U(q_j)⊇U(b) by guard. Induct:
P(b<q_j)≤1−P(prev<b)/2<2/3, hence absence balance means q_j→b strong.
For terminal q_k, prior prev→b strong, lower difference max prev, upper U(q_k)⊆U(b). If equal upper affine balances; else monotone gives b→q_k strong. Remove (only from frontier bookkeeping) a,q1,...,q_{k−1}; new frontier b,q_k. Every other unvisited old a successor not above b was in X, now only q_k, and all other unvisited above b; hence exact new frontier. Deleted labels all below q_k (new second). New lower difference chain has maximal prev (a if k1, q_{k−1} otherwise). Need prev below all next missing U(b)\U(q_k): for k≥2 this is precisely previous penultimate guard U(b)⊆U(q_{k−1}), and k1 follows old U(b)⊆U(a). Thus next step retains condition3. Actual exterior lower guard persists in genuine shared-support region (must be checked at base and for later labels; in signed saturated partial-neutral S all later labels have exact common outside lower).

At every successful step the new second label has strictly greater |D| (increases k), so no old-label cycle, finite termination. If every encountered true X is such a chain with penultimate support, contradiction to no-balanced. In particular UNIQUE omission each step needs no degree bound or separate internal-capacity proof once this true frontier/exterior property holds; degree≤2 is sufficient to force unique omission, but not necessary. This is a conditional actual support graph staircase, not claim arbitrary chain omissions satisfy the penultimate coverage.

## Degree-three two-missing antichain stop

If all S internal incomparability degrees ≤3, current nested pair a,b and exactly two actual missing upper names q1,q2 form an antichain, then immediate balance. b already incomparable a,q1,q2; no other S predecessor of either q not below b (also follows frontier). Prior v<both, hence FULL D(q_j)=D(b)∪{a}, identical actual strict lowers. U(q_j)⊆U(b) because no other omission above q_j. Each q_j incomparable b and the other q, leaving at most one further S incomparable. Actual exclusive successor difference of q1,q2 lies S (common exterior upper), so each side has ≤1. Apply signed 1205ai both-direction same predecessor rotation to get balanced q1,q2. This is a genuine capacity complement to block recurrence, not a blanket theorem for degree3. Two missing names forming chain without required penultimate upper inclusion, or non-frontier arbitrary shapes, remain separate.

## Failure boundary of automatic penultimate coverage (structural only)

Actual five-label pattern v,a,b,q1,q2 with a∥b, D(b)=D(a)∪{v} and a,q1,q2 chain, v<b and v<q1, q1<q2, but U(b) may contain an additional actual common successor r of a,b incomparable q1,q2. Then X={q1,q2} a chain, but r∉U(q1) so penultimate upper inclusion fails. This can occur even with true S internal degree≤3: S={a,b,q1,q2,r}, relations a<q1<q2,a<r,b<r, v above neither a but below b,q1,r; S internal degree b=3 (a,q1,q2), q1/q2 incomparable b,r, r incomparable q1,q2. Thus degree3 alone cannot establish block guard. No claim this poset lacks balance; it is only a concrete genuine support obstruction to the proof arrow.

No global Δ completeness claim. All comparisons fixed original labels, no chart-wise selection, no finite certificate scan.


### Direct actual degree-quota star concentration and a no-twins W6 positive example
Follow-up to the closed-star reservoir, record, and inclusion-chain theorem above. All same structural guards: actual maximum antichain A (width w), fixed pure-side B of L roots, positive true common core all words, actual tail/omission budget k, full original mixed posterior. No D9 count.
## 1. Direct degree-based sufficient condition (not abstract witness RHS)
For a real side name z define o_z=#B omitting it, b_z=#ALL A roots incomparable to z, c_z=#real opposite-wing exterior names incomparable to z, d_z=#real same-wing exterior incomparable neighbors. Actual degree satisfies b_z+c_z+d_z≤Δ (equality when no additional neutral exterior, as for maximum antichain). Thus d_z≤Δ−b_z−c_z. A root is excluded from closed-star support C_z iff it actually supports at least one member of N[z]. For actual fixed t-set Z, union bound gives
 |C(Z)|≥ L−Σ_{v∈N[Z]}(L−o_v),  N[Z]=∪_{z∈Z}N[z].
This is actual incidence, no posterior. If every v∈N[Z] has support deficit L−o_v≤ε (integer ε≥0), then
 |C(Z)|≥ L−ε |N[Z]| ≥ L−ε Σ_{z∈Z}(1+Δ−b_z−c_z).
If Δ≤w−1+k and o_z≥L−ε for z∈Z, then b_z≥o_z and a uniform simpler bound is
 |C(Z)|≥ L−ε t(w−L+k+ε),
with actual opposite-wing incomparables c_z only improving it. This gives a directly checkable support-degree sufficient criterion: if this lower bound reaches either record threshold R_t or fixed inclusion-chain threshold ω(J_t−1)+1 from the companion proof, original balanced pair follows. If it exceeds w−width(P[Z]) then input graph is impossible already by true maximum antichain capacity. No assertion that high column occupancy occurs automatically.
A second degree-only upper on the earlier witness budget: let actual o_zy=#B jointly omitting z,y. Then 0≤o_z−o_zy≤min(o_z,L−o_y). Summing over ordered real same-wing edges gives W_wit≤min(Σ_z d_z o_z, Σ_z d_z(L−o_z)). By actual degree, further ≤min(Σ_z(Δ−b_z−c_z)o_z, Σ_z(Δ−b_z−c_z)(L−o_z)). Hence Σ_i s_i≥Σ_z o_z minus this minimum. Inserting into discrete convex double-count bound of companion yields a sufficient condition depending only on true column counts and actual cross-wing degree allocations (d_z can be kept for sharper). If many columns have few supported B roots, the second expression can be much smaller than first; if no such pattern it may be vacuous, so no universal claim. All these sums can restrict to actual side vertices incident to an omitted vertex, handling always-supported distant labels exactly; degree upper remains safe.
## 2. Concrete no-twins actual W6 example beyond single-pair gx
Construct actual A={B1,B2,B3,R1,R2,R3}, six incomparable roots. Lower exterior consists of three disjoint 3-element chains C1,C2,C3, two further names s<t, and common lower-wing maximum z (all previous lower labels <z). Add s,t below all C1 names; s below all C2 names while t incomparable C2; both s,t incomparable C3. There are no cross-chain relations otherwise. Upper exterior three-element antichain {u1,u2,u3}. All lower exterior < all upper exterior. Actual support rows:
- B_i omits exactly C_i∪{z}, supports all other lower names and all upper names (pure-left).
- R_j supports all lower names, omits precisely u_j, supports other upper names (pure-right).
Transitivity retains exactly these omissions: every B_i omitted Ci and z form an up-set of lower wing (Ci chain and common max z); s,t are supported and can precede omitted names freely. Upper omission singleton valid in upper antichain. No exterior relation forces A-root comparability.
Actual width6. Lower wing antichains use at most one per Ci, or t with C2,C3, or s with C3. A lower antichain containing z only z; it can combine with 3 B roots giving4. Other lower singleton in Ci omitted solely by B_i, and s,t unsupported by none; lower sets with >1 incomparable names have no common omitted root (except within same chain impossible). Thus any antichain using lower wing has size≤4. Upper antichain ≤3; singleton omitted only by one R, larger subsets no common omitted root, so ≤3. Lower and upper cannot mix. A itself size6. Actual Δ≤9: B_i root misses 5+4=9, R_j 5+1=6; Ci each misses six names in other private chains, one root B_i, plus 0,1,2 of s,t for C1,C2,C3 respectively, giving 7,8,9. s,t miss at most six lower labels and all A support; z misses3 B roots only; u_j misses two upper labels and one R root. No incomparable twins: all A support rows distinct; incomparable chain labels have differing A supports, s,t comparable; upper labels distinct R omissions; cross-layer pairs not twin, and incomparable lower/root pairs have different actual lower or upper sets (e.g. lower label below all upper and lower top z unless z itself; B_i root incomparable z; when lower label z, its strict lower set includes all chain/s/t labels while B_i omits Ci). C_i distinguished by actual relations with s,t, so no symmetry among B_i via lower wing interchange. The example need not exclude all other balancing mechanisms; demonstrates fixed B subgroup closure not supplied by single-pair gx.
Real full common core always gap from last lower z to first upper label. For B={B1,B2,B3}, k=4,u0=1, z has NO same-wing incomparable neighbors, so C_z=B, one genuine forced common tail rank t=1. Any two B roots' actual omissions intersect precisely {z}; no pair has two forced common omitted names. Any two R roots' omission intersection empty; gx single-pair 2-forced criterion does not apply to any same-side pair. General pair loss bound using t=1,k=4 only gives (4−1)/(1+4+1)=1/2>1/3, so no closure by that single reservoir pair bound.
BUT whole fixed B triple gets a_t=3,K_t=3, H_t=1/4+1/5+1/6=37/60<2/3, and record/harmonic group threshold R_t=ceil((3H_t+2)/(2−H_t))=ceil(231/83)=3. Thus under hypothetical all three pair comparisons unbalanced, their fixed global strong path (transitive by probability triangle) contradicts true full-weight path bound. Therefore there is a balanced pair within B specifically. This is a genuine actual no-twins positive case where group common-tail accumulation closes though no same-side single-pair gx criterion applies. It is not asserted novel beyond all possible existing balance mechanisms; the point is strictly larger scope than isolated pair gx.
## 3. Selecting high-occupancy stars directly from two-sided residual degree budgets
Fix ε, define H={z on actual chosen wing:o_z≥L−ε}, Low=wing\H. Every high z with no actual incomparable Low neighbor has whole closed star high. Number of high vertices lost to Low neighbors is at most the number of real same-wing H–Low edges, hence at most
 D_crosscut=min(Σ_{z∈H}(Δ−b_z−c_z), Σ_{z∈Low}(Δ−b_z−c_z), floor((Σ_{z in wing}(Δ−b_z)−E_cross)/2)),
where E_cross is the actual count of incomparable pairs between lower and upper wings, each crossing pair charges one unit c_z to this wing. The last term bounds all same-wing edges by residual total degree/2. All are integer upper bounds, can retain actual d_z or restrict vertices incident to cut. Thus if |H|−D_crosscut≥t, choose a fixed t-set Z of high vertices with no Low witness (existence by counting, selection made on actual graph before any exterior). Every N[Z] entirely H, and Section1 gives |C(Z)|≥L−εt(w−L+k+ε), or sharper actual sum. If this crosses record/chain threshold, balanced pair follows. This condition directly combines both-wing actual incomparability expenditure E_cross with pure-group missing occupancy, rather than abstract witness sum; a crowded opposite-side crossing graph can reduce same-side witness capacity. If graph is ordinal E_cross=0, still valid using same-wing capacities. For two pure groups on opposite wings evaluate their actual H/Low/residual budgets separately; either closed subgroup suffices, no per-word choice. No assertion degree alone forces enough H, and capacity |C(Z)|≤w−width(Z) remains additional necessary guard.

### Unified high-column private packing / record threshold on a real closed-star subgroup
Conditional true same-side mechanism, arbitrary width/degree. Combines actual maximum antichain and degree-quota concentration, positive full-weight record path, and ai original-law directed-difference obstruction. Genuine all-word pure subgroup, positive true full core lower u0≥1, k true omission budget. For packing require actual identical opposite-side support sets within B (e.g. ordinal permanent pure-left/right), not just cap resemblance.
## 1. Column occupancy bound after factoring true common omissions
Fix before exterior any actual set Z of t side names and C(Z) of roots omitting every actual closed star around Z, as prior theorem. Every member has t forced real tail-rank units. For any fixed r, let B_r={i∈B:|L_i|=t+r}, C_r=C(Z)∩B_r, N=|C_r|. All private rows P_i=L_i\Z have precisely r names. Let Q be any set of q distinct actual side columns outside Z. For v∈Q put ε_v=#B_r roots supporting v (actual column deficit), and c_v=#C_r roots omitting v. Then c_v≥(N−ε_v)_+.
Under no balance, ai implies any two equal-rank private rows have intersection≤r−2 (else both actual directed omission differences≤1, since removed Z was common). For r=0,1 this already forces N≤1. For r≥2, exact pair incidence count gives
 Σ_{v∈Q} binom(c_v,2) ≤ Σ_{v∉Z} binom(c_v,2) = Σ_{i<j in C_r}|P_i∩P_j| ≤ (r−2)binom(N,2).
Thus no-balance necessary inequality
 Σ_{v∈Q} binom((N−ε_v)_+,2) ≤ (r−2)binom(N,2).
Unlike private-universe packing, this needs only chosen high column occupancies, without bounding the number of low private columns.
## 2. Explicit threshold P(r,q,ε)
Assume each ε_v≤ε and an actual lower bound N≥n0≥max(2,ε+2); n0 from closed-star union bound or quota theorem restricted to fixed rank B_r. For N≥ε+2, ratio binom(N−ε,2)/binom(N,2)=(1−ε/N)(1−ε/(N−1)) increases with N. Therefore pair packing already closes when
 q (1−ε/n0)(1−ε/(n0−1)) > r−2.
If q>r−2, simple explicit sufficient integer threshold is
 P(r,q,ε)=max(2, ε+2, floor( ε/[1−sqrt((r−2)/q)] )+2).
Indeed n0−1> ε/[1−sqrt((r−2)/q)] and the product lower bounded by (1−ε/(n0−1))², strictly > (r−2)/q (ε=0 gives immediate q>r−2). When r≤1 set P=2 irrespective q. When r≥2 and q≤r−2, set P=∞ for this coarse threshold; exact nonuniform deficits may still be checked by the necessary inequality. This is a numerical occupancy threshold from true directed-difference budget, no per-shape certificates. For r=2 one additional sufficiently high column yields P=ε+2.
## 3. Combine with true-rank record and mixed-level inclusion exits
For fixed level C_r, true min tail rank≥t, max≤t+r ⇒ baseline a=u0+t+1, extra rank increments≤r. Let H=Σ_{j=1}^r1/(a+j), h=log(1+r/a). Let R be any prior proven true fixed Hamilton path threshold: R=2 if H≤1/3; else max(3,ceil((3H+2)/(2−H))) if H<2; also record bound max(3,ceil((4/3)/(1/3−F(h)))) if F(h)<1/3, F from prior record polynomial. Take the smaller valid threshold, else ∞. All outside roots retain actual volume factors; fixed C_r subgroup chosen by actual row size/closed stars before words. 
Let n0=|B_r|−Σ_{v∈N[Z]} ε_v^(star) (clamp to zero, actual support deficits computed in B_r). This is a true lower bound on |C_r|; can replace star sum by preceding degree quota upper. If n0≥min(R,P), balanced pair follows. This simple minimum is the desired structural function combining occupancy and actual rank-core resources: if core/chain rank budget is poor, many highly omitted private columns force pair intersection; if high private occupancy is sparse, a large actual forced subgroup can still close by true record path. For mixed rank C(Z) also retain auxiliary inclusion width exit ceil(|C|/ω)≥J_t=min-chain threshold; pure equal-rank rows have no long inclusion chains unless equal (already balance). Independent maximum-antichain capacity |C_r|≤w−width(P[Z]) remains true. No assumption every P has a parameter configuration satisfying these exits.
## 4. Nonempty small genuine parameter example; packing branch improves record alone
Actual W6,Δ≤9: A={B1,B2,R1,R2,R3,R4}. Lower wing antichain {u,v,l1,l2} with common top z, and additional actual s<u (hence s<z) incomparable with v,l1,l2. All lower < all upper. Upper wing antichain {q1,q2,q3,q4}. Actual pure-left B1 omits {z,u,v,l1}, B2 omits {z,u,v,l2}, supports all other lower and all upper; each pure-right R_j supports all lower and omits only q_j. Given actual supports are consistent down/up ideals, no root comparisons introduced. 
Actual width6: lower wing width≤4 (s replaces u); any lower antichain at most4, and any subset jointly omitted by B1/B2 either common {u,v} (size≤2)+2 roots or by one B row (size≤3)+one root; z singleton+2. Upper width4; subsets≥2 jointly omit no R root, singleton+one. Lower/upper cannot mix; A itself six. Degree B1/B2=9,R_j=6; u,v same-wing incomparable≤4 plus2 roots, l_j≤4+1, s≤3, z misses2 roots, q_j misses3 other uppers+one R. All≤9. Incomparable twins absent: root support rows distinct; u,v separated by actual predecessor s; l1,l2 differ actual support; s supported by all and below u, z comparable entire lower; q_j differ R support; cross-root incomparable names have differing actual strict sets. 
Choose B={B1,B2}, Z={z}, t=1,r=3. z true max and no same-wing incomparable neighbors; C_r=B,n0=2. u,v each have ε=0, Q={u,v}, q=2>r−2=1. Hence P=2, private packing forces actual B1,B2 balanced (indeed their directed actual differences one each), while R from H=37/60 is3, so record alone for this two-root subgroup is insufficient. Single-pair gx forced-common criterion also fails: only z forced (u,v have l1/l2 incomparable neighbors outside actual shared omissions), not two. This explicitly exhibits a nonempty small actual parameter branch where the unified minimum uses packing instead of record. No claim the poset is otherwise hard or free of alternate balancing mechanisms.


## Complete conditional singleton partial-neutral fork geometry through degree 13

This combines genuine small-support rank counts (|S|≤4, all Δ), actual saturation donors, equal-lower rotations, and continuous complementary bounds. The whole scope is the original singleton-C_w partial-neutral fork module, not an unrestricted D13 theorem. The exact full V marginal weights are retained.


Companion to signed partial-neutral exact full V tilt, D13 multi-minimum and saturated staircase notes. Original true partial gateway geometry unchanged, C_w={v0} singleton, S=U_Q(w)=V\{v0}. S actual unique designated minimum s incomparable v0 (r=1), h other actual S minima above v0. S internal shape arbitrary. This note closes the SMALL actual support layer |S|≤4 independently of Δ, then combines with signed analytic parameter bounds. No general D13 conjecture claim; only the original true singleton partial-neutral fork family.

## Exact true V-word weights and known residual

In actual V words i=initial C_w run is 1 if v0 first, else0. Original full V restriction weights proportional h1=2+κ if v0 first, h0=1+κ otherwise, κ=K/H0, 5/8≤κ<1. Thus 3/2<h1/h0<2. (Write ρ=h1/h0.) This is the exact original full P law for all V comparisons, not induced uniform. All local V rank counts below include these weights. Common actual exterior if module version already accounted. In no-balance residual, prior signed layer proof gives v0→s strong, P_P(v0<s)>2/3; δ≥1/3 or lower comparison balanced already closes. If h=0, signed unique S-min theorem closes (all Δ). If h≥2 and |S|≤4, any two h minima above v0 share exact full lower sets {x,y,z,w,v0} plus external common. Actual exclusive upper supports among other nonminimal S names count≤|S|−h−1≤1. Signed rotation both ways gives balance. Thus only h=1 needed: exactly two actual S minima s,t, v0<t, v0∥s, s∥t.

## |S|=2 or3

Size2: s,t both maximal in S, full strict upper sets common, affine identity P(s<t)=1−P(v0<s)/2 balances.

Size3: one actual nonminimum q, supported by one or both S minima (no other possible S predecessor). If common support s,t, their full uppers equal and affine closes. If t-only, V consists of chain v0<t<q and isolated s. Exact true s insertion in four slots gives one h0 first, three h1; P(s<t)=(h0+h1)/(h0+3h1) in [1/3,2/3]. If s-only, V two chains v0<t and s<q, optional actual extra relation v0<q (v0 cannot be above q). Free shuffles: first v0 has3 words, t<q in2; first s has3 words, t<q in1. Optional cross removes exactly s,q,v0,t (one failure, h0). Thus P(t<q)=(2h1+h0)/(3h1+kh0), k=2 or3, in [1/3,2/3]. These counts are actual local word identities, not finite poset profile enumeration.

## |S|=4: exactly two actual nonminimal names q,r

They are either a comparable pair (rename q<r), or antichain. Every minimal-in-remaining q is above s or t or both. v0 may preced it or be incomparable, but never above (v0 actual minimal V); any t successor automatically above v0. All other V strict relations are exactly what stated support implies, since only five true names v0,s,t,q,r. This is exhaustive actual support diagram classification.

### Comparable q<r
If q supported by both, all S successors of s,t common ⇒ equal-upper affine. Otherwise:

1. q s-only, r not above t. V is two true chains v0<t and s<q<r, with optional extra v0<r or v0<q (latter implies former); no other cross. Free shuffle counts: first v0, four words (t inserted among left length3), t<q in two; first s, six words (remaining chains length2 and2), t<q in one (v0,t,q,r in remainder). Extra v0 relations only remove failures of t<q: before-r restriction removes one, before-q restriction removes three s-first words. Thus
P(t<q)=(2h1+h0)/(4h1+k h0), 3≤k≤6.
Lower ≥1/3 iff 2h1≥(k−3)h0, uniformly since k≤6 and ρ>3/2. Upper <1/2 since k≥3. Balanced.

2. q s-only, r above t as well. r is actual common terminal above q,t, hence last V. Before r two chains v0<t and s<q, optional v0<q. Exactly the |S|3 s-only count just given, P(t<q)=(2h1+h0)/(3h1+k h0), k2 or3. Balanced.

3. q t-only, r not above s. V chain v0<t<q<r plus isolated s. s insertion five slots, first h0, four later h1. P(s<t)=(h0+h1)/(h0+4h1), ≥1/3 since h1≤2h0, upper<1/2. If r above s, r last and s can insert in four preceding slots, ratio (h0+h1)/(h0+3h1) balanced. No other cross because q t-only and all t descendants above v0.

### Incomparable q,r (both actual S-maxima; full strict upper sets identical)
Each is supported by {s}, {t}, or {s,t}.

1. Same support for both. If their v0 relation also same, full D sets identical, U identical: true swap symmetry gives 1/2. If one above v0 and other incomparable, support must be s-only (t would force v0 below both). The one incomparable v0 is above s, so P(v0<that name)≥P(v0<s)>2/3; the other has only extra predecessor v0, identical upper. Exact affine donor gives balance.

2. Separate supports q s-only, r t-only. V two chains s<q and v0<t<r, optional v0<q. Free shuffles first v0 six, q<r in three (last from the right chain); first s four, q<r in three. Optional v0<q excludes precisely s,q before v0 word (success q<r), leaving three s-first with two successes. Thus P(q<r)=(3h1+k h0)/(6h1+(k+1)h0), k2 or3; always balanced (≥1/2, ≤2/3 since h0≤h1).

3. q s-only,r both. V v0<t<r, s<q,r, optional v0<q. First v0, remaining s,t independent until q/r: if s first, 3 shuffles of q,t,r with t<r, t<q in2; if t first, s then q/r two orders, all t<q. Thus 5 words, 4 successes t<q. First s, q inserted into remaining chain v0<t<r, 4 words, 2 successes; optional v0<q removes one failure before v0. Hence P(t<q)=(4h1+2h0)/(5h1+k h0), k3 or4, ≥1/2. If ≤2/3 balanced; otherwise t→q strong. q,r share full strict upper; D(r)\D(q) has unique maximal t (possible extra v0 below t), D(q)⊆D(r), t∥q. Exact affine P(q<r)=1−P(t<q)/2 balances.

4. q t-only,r both. V v0<t<q,r and s<r. First v0: if t next, 3 words interleaving q and s<r, s<q in2; if s next, t then q/r two orders, all s<q. Thus 5 words,4 successes s<q. First s, v0,t then q/r,2 words all success. Hence P(s<q)=(4h1+2h0)/(5h1+2h0)≥1/2. If not balanced then s→q strong. D(r)=D(q)∪{s}, common upper, s∥q; affine yields balanced q,r.

All cases genuine short word algebra, no finite cap or unlabeled shape sign table. None assumes extra arbitrary exterior support beyond actual module. The above proves |S|≤4 all Δ.

## Combination with analytic large support: entire singleton partial-neutral fork family Δ≤13

r=0: every actual S minimum above v0, hence v0 below all S, i=1 always, q=1/2; signed low-q tilted rank closes (if S empty, i=1 sentinel since V={v0}, same q).
r≥2: the signed multiple support minima theorem above closes for Δ≤13.
r=1,h=0: signed golden unique-S-min all-degree donor.
r=1,h≥1 saturated m+h=Δ−2: signed affine staircase h1 or same-pred t minima h≥2. True s degree gives m+h≤Δ−2 always. Otherwise m+h≤Δ−3≤10 ⇒ m≤9. If n≤5 then |S|≤4 just proved. Else n≥6; exact continuous bound from signed D13 analytic proof applies with improved parameters:
M=m/(n+2)≤9/8, R=(n+1)/(m+1)≥7/10. In no-balance residual C'=q(1+R)<2, e=(1−q)/q<1 and R<1+2e<3. m=1 impossible (R≥7/2), m≥2 gives M>m/(3m+4)≥1/5. κ≤κ(9/8,7/10)=391/539<205/282 (same monotonicity argument). Hence e<(1+κ)/2<487/564. For u/z price S+ if coefficient of q negative drop and get <0; otherwise q<H0/(2K) as signed proof gives
S+<9M/2−15R/2−3R(3+R)/K,
increasing M decreasing R, upper at M9/8,R7/10 is already −3/16 minus positive term. Reverse price same signed bound
(1+e) S_-<−9+9e+6e²−6M(2+e)<−304350/1590480.
Thus actual u,z balanced. No finite small-m scan. This completes the stated actual SINGLETON-C_w partial neutral fork geometry under Δ≤13, for every r/h. Still no assertion for non-singleton C_w or arbitrary non-module exterior, nor a full D13 conjecture proof.



## XII. 1205hh — full aligned branch via fixed three-edge path and unweighted homogeneous payment (no donor orbit)
Retain the actual VII guard. We now close the final aligned case in which original earlier pure-left root L1 omits l and later L2 supports l, with no condition on which maxima lie above l. Together with the already signed he/hf this closes all VII, i.e. genuinely mixed M0 blocks both true extreme layers, two true extrema each side, all-word no-center, 2+2+2 ordinal W6 D9. The new score uses three fixed original comparisons
J=m(L1,L2)+m(L2,M1)+2m(M1,M0).
Each original strong direction has skew>1/3 in hypothetical no balance, hence J>4/3. We prove J≤4/3 in every true exterior word using its full original volume weight, including simultaneous x=z=2. No upper or lower donor swap is needed.

The geometry and true variables W,X,Y,a,b,A,C,B0,B,p,q are as VIII–XI with actual x,z≤2, ℓ∈{1,2}, y∈{0,1}, y+z∈{1,2}. For x>0, the true L1 window has length H=A+a+P since L1 omits E_L∪{l} and may have excess beyond that suffix. L2 supports l and stops at X, so its window length is A. The two mixed lengths are U=C+a and V=C+b. The original signed first pure skew is (a+P)/H. The actual L2 window is contained in M1, so their fixed signed skew is (Y−a)/U. This **negative a credit** is the essential new compensation. The fixed mixed signed skew is K/(UV), K=C(a+b)+ab, UV=C²+K. The remaining two pure-right length factors are B and B+Q, B=B0+b with B0=W+Y. The longer L1 excess P and longer pure-right excess Q lie in disjoint real gaps from all shared and exclusive tails; integrate the actual independent sums linearly as means p,q after each relevant denominator has canceled, preserving the original weighted sum. Put H=A+a+p in these integrated expressions. Note 0≤p≤4−ℓ−x by actual left length rank, so k=x+p≤4−ℓ≤3.

For x=0, at least one of L1,L2 lengths equals A by their actual disjoint extra omissions, and the other is A+P, with p≤4−ℓ. If L1 is longer, the same above formulas apply with a=0. If L2 is longer, actual path sum for the first two fixed comparisons is
−P/(A+P)+[A(P+Y)+PY]/[(A+P)(A+Y)] = AY/[(A+P)(A+Y)],
which is at most P/(A+P)+Y/(A+Y), precisely the formula used if L1 were longer. Since their actual common volume product is A(A+P) regardless of orientation, this is a pointwise upper bound on the same fixed original signed path, not changing directions or claiming alternative actual comparisons. Thus one common raw upper formula works in all x=0 cases too, before true independent excess integration.

The full raw weight is Z=E[A H B(B+q)UV]. The upper formula for 4Z−3NJ (NJ is unnormalized weighted skew of J) is a LOWER signed expression, namely
E[A B(B+q){H(4C²−2K−3(Y−a)V)−3(a+p)UV}].
To see equality in aligned x>0, start with 4Z−6Nmix−3Npure−3N21; Nmix uses K, Npure has factor (a+p)UV, and N21 has H(Y−a)V. Their common factor A B(B+q) is retained. For x0 L2-longer, true signed deficit is at least this expression by the preceding pointwise bound.

Expand H=A+a+p and use UV=C²+K. The inner signed bracket is
A[4C²+(a−2b−3Y)C+(a−3Y)b]+(a+p)[C²−(2a+5b+3Y)C−(2a+3Y)b].
Since a is independent true Gamma(x), E a=x and E[a(a+p)]=x(k+1), including x=0 constant-zero convention. Integrating it gives, on expanding C=A+Y, exactly
F0(A,b)+Y G0(A,b)+Y²(A−2k),
F0(A,b)=4A³+(k+x−2b)A²+[b(x−5k)−2x(k+1)]A−2x(k+1)b,
G0(A,b)=5A²+(x−k−5b)A−8kb−2x(k+1).
Thus the common real signed lower expression after a and p integration is E[A (W+Y+b)(W+Y+b+q)(F0+YG0+Y²(A−2k))]. The dependence on A,W,Y,b is genuine; no normalized word probabilities were equated.

Expand the one remaining product into (W+Y+b)²+q(W+Y+b), nonnegative monomials W^h Y^j b^f, h+j+f=2 for q-free terms and =1 for q terms. Under the initial A mark, then monomial marks, A is Gamma(n), Y is Gamma(m), b is Gamma(t) with independent shapes
n=ℓ+2+h≥3, m=y+j, t=z+f.
Indeed W is an angular part of A=W+X, independent of A's scale; a W^h mark changes that scale by h. Y,b are independent of A and each other. Zero shape with a positive exponent vanishes; shape0 itself is constant0. The signed bracket normalized by its actual positive mark moment is
T(n,m,t)=F(n,t)+mG(n,t)+m(m+1)(n−2k),
F(n,t)=4n(n+1)(n+2)+(k+x−2t)n(n+1)+[t(x−5k)−2x(k+1)]n−2x(k+1)t,
G(n,t)=5n(n+1)+(x−k−5t)n−8kt−2x(k+1).
Here 0≤x≤2,0≤k≤3, 0≤m≤3,0≤t≤4; the real degree relation h+j+f≤2 will force the sharper paired constraints below. No finite native profile sign table enters.

For fixed actual m,t,k,x, increasing n by one increases F by at least
12(n+1)(n+2)−16(n+1)−76≥100 (n≥3),
and increases G by at least 10(n+1)−3−20≥17. These follow from t≤4,k≤3,x≤2 in the displayed polynomials. The remaining term m(m+1)(n−2k) is nondecreasing too. Thus T(n,m,t)≥T(3,m,t)+100(n−3).
At t=0 use F(3,0)≥192, G(3,0)≥35, and 3−2k≥−3, giving strictly positive T since m≤3. At t≥1, T(3,m,t) decreases in k on [0,3]: F's derivative is 12−15t−2x(3+t)<0, G's derivative is −3−8t−2x<0, and the last term also decreases. Set k=3 as a conservative bound. Then T decreases in x on [0,2], because F derivative is −12−5t, G derivative −5, and last term independent. Set x=2. The resulting simple lower bound is
T(3,m,t)≥252−79t+m(41−39t)−3m(m+1).
All these bounds are pointwise numerical relaxation of the signed scalar, not altering any original weight.

If y=0, only j=0 real marks survive and m=0. For t≤3 the bound is ≥15. The only potentially negative monomial is b² with z=2,f=2,t=4 and h=0, and its bracket≥−64. It has true weight E b²=6 relative to the initial A mark, so loss≤384. In the same q-free product, middle term 2Wb then has n≥4,t=3,m=0, bracket≥15+100=115, and actual weight 2 E_*W E b. Under the initial A mark E_*W=(ℓ+2)/(ℓ+1)≥4/3 (since ℓ≤2), and E b=2. Thus middle payment≥115·16/3>384. All other terms including q group nonnegative, strict in real fibers. No donor from a different word is used.

If y=1, then z≤1. For t≥1 and f=0, t=1,m≤3, the lower bracket is 173+2m−3m(m+1)≥143. For f=1, t≤2,m≤2, the bound at t=2 is 94−37m−3m(m+1)≥2. For f=2, h=j=0 and m=1, the only possible negative case has z=1,t=3; bracket≥−67, actual b² weight2 gives loss≤134. Its same q-free product middle term 2Wb has n≥4,t=2,m=1, bracket≥(94−37−6)+100=151, and actual weight at least 2·4/3·1=8/3. This pays strictly. All q terms have f≤1, already positive. This covers all actual marks, with no reuse: there is only one potentially negative b² term in each of the disjoint y cases, paid against its own middle 2Wb.

Hence every true exterior word has the common signed lower expression positive. Original unnormalized full product volume is positive; integrate/average recovering J≤4/3 for the SAME original named three comparisons. This contradicts hypothetical no balance. With he (l supported by both) and hf (l omitted by later L2), all legitimate placements of l in VII's genuine omission rows are exhausted, and duality handles other mixed root blocking the upper layer. Therefore the entire **both-blocked M0, exactly-two-extrema each side, all-word-no-center ordinal 2+2+2 W6 D9 guard** is closed. It does not cover the residual without a both-blocked mixed root, any words with centers, or variants with one actual extremum per side. No D9 count.



## True two-extra-floor comparison and dual terminal chain for partial-neutral actual omission chains


Companion to signed true partial-neutral fork tilt. Main theorem below holds ALL incomparability degrees for particular real chain/terminal-upper support geometry; no general D13 claim. All comparisons fixed original full P; actual common module exterior required if region is not P.

## General two-extra-floor donor, including one-sided interval inclusion

Let p,q be actual incomparable elements. Let D0=D(p)∩D(q) actual common strict lower set. Suppose D(p)\D0 has unique actual maximal w (so every other extra pred≤w, and w∥q: w not predecessor q, q<w<p would contradict p∥q). For the lower inequality below no condition on shape of D(q)\D0; it may be empty or arbitrary. Condition on all coordinates except p,q in the actual order polytope. Because p,q incomparable, their remaining intervals independent uniforms. Common floor ℓ=max coordinates in D0 or sentinel0. Floor p is max(ℓ,T_w); floor q is max(ℓ, all its extra predecessors), call L_q. Strict upper caps from actual successor sets, sentinel1 if empty; if U(p)⊇U(q), cap p≤cap q. On positive original volume charts enlarge p cap to q cap (only reference inequality, p becomes stochastically later, so P(p<q) can only decrease; q law unchanged). In equal-cap reference U, if floor p≤L_q then comparison ≥1/2≥P(w<q)/2. If floor p>L_q, actual w coordinate equals floor p (w>ℓ), and probability of p<q is (U−T_w)/(2(U−L_q))=P(w<q)/2. (Both enlarged p and q share cap U, q earlier floor.) Thus actual conditional lower
P(p<q | exterior)≥ P(w<q | exterior)/2.
Original true outer weighting preserves this exact inequality. No averaging under enlarged reference law. If D(p)⊆D(q) instead, floor p≤floor q and cap p≤cap q give ordinary stochastic dominance P(p<q)≥1/2 directly.

Dually suppose D(q)\D0 unique actual maximal a∥p, and U(q)⊇U(p). Now enlarge q cap to p cap (comparison can only increase, p actual unchanged). In equal-cap reference if floor q≥floor p then P(p<q)=1−P(a<p)/2 (if a coordinate≤common lower or floor p gives appropriate endpoint); if floor q<floor p, comparison≤1/2 and a<p automatically true. Hence actual conditional upper
P(p<q | exterior)≤1−P(a<p | exterior)/2.
No shape restriction on D(p)\D0 for this upper. More explicitly when floor q≥floor p, floor q is max(ℓ,a), and if a below common floor both equal (or equality boundary), identity holds; when a above floor p, P(a<p)=(U−T_a)/(U−floor p). Average original full weights.

When actual U(p)=U(q), and both respective extra lower sets have unique maxima w and a, the simultaneous sandwich is
P(w<q)/2 ≤ P(p<q) ≤ 1−P(a<p)/2.
Thus if original actual w→q and a→p are both strong (>2/3), pair p,q balanced, no assumed relation between w,a. This generalizes earlier extra-one affine identity (if one extra set empty, one side equality possible). If both floor sets are nonempty but no unique actual maximum, do not replace by guessed label; only conditional max-coordinate statement then and event may not represent fixed pair.

## Exact original V tilt for arbitrary C_w size

Partial neutral fork geometry as signed prior notes: actual x,y minima, y<u,z, x∥y,u,z, all B above x,y, B=U⊔V⊔{w}; u below all U, z below all V; w neutral to u,z,U, w may precede subset V, no V→w, no U vs V/w cross. U,V nonempty actual internal posets, all common module exterior if not whole P. Q=V∪{w}; C=V\U_Q(w) actual incomparable set of w, S=U_Q(w). There is NO S→C by transitivity. Define d=|C|≥1, n=|V|,m=|U|, M=m/(n+2),R=(n+1)/(m+1), H0=8+3(M+R), K=5+3M+2R, κ=K/H0≥5/8 and <1. For each true Q word, original full P restoration weight H0+K if w first, otherwise H0 (signed partial-gateway fork count unchanged for arbitrary C, only presence of first w matters). Delete w; in each actual V word let i=initial C run before first S (sentinel d if S empty). Exactly i+1 legal w slots, one first. Therefore ORIGINAL P restriction to V weighted by H0(i+1)+K, or h(i)=1+κ+i after common positive factor. No assumption that V remains uniformly distributed in full P. Also q=P_Q(w first)=1/(1+E_V i), and δ=P_P(w<z)=qK/(H0+qK). Signed prior affine Q comparison w<v tilt and rank-doubling low-q theorem already proved: if true C nonempty chain and q≤1/2, balance follows (if δ≥1/3 direct; else chain start ≤2/3 and terminal≥1/2 in original tilt).

## Main dual terminal theorem: actual C chain, actual incomparable S ideal chain and common upper tail

Assume C is an actual chain a_1<...<a_d. Let I=S\U_P(a_d) (real S names not strict successors of a_d; all incomparable a_d because S→C impossible). Suppose either I empty, or I is an actual nonempty chain s_1<...<s_p and EVERY name in S\I actually above s_p. This is a real chain prefix ideal with shared terminal upper tail, not a numerical width assumption. It includes S itself a chain (any d), and arbitrary internal poset on S\I. Then original P has a balanced pair, with no degree bound.

If S empty or I empty, all S above all C (or none); i=d in every actual V word, q=1/(d+1)≤1/2, signed low-q tilt closes. Else I is a true ideal in S: if t<s_j with t∈S and a_d<t then a_d<s_j contradiction. Since all remaining S above s_p, s_1 is unique actual S minimum and below all other S. If a_1<s_1, every S above a_1 so i≥1 in every actual V word, q≤1/2 closes. Otherwise a_1∥s_1, and s_1 incomparable all C (if a_j<s_1 would imply a_1<s_1; no S→C). Then s_1 actual minimal in V, its only constraints within V are before all other S, and incomparable whole C.

Delete s_1 from actual V. Fix any genuine remaining word (retaining all actual C→S constraints), let I0 be its initial consecutive C run before first remaining S (sentinel d if none). Exactly I0+1 s_1 insertion slots before first remaining S, or all if none: it is minimal, precedes every remaining S, incomparable C, so every slot valid and no other restriction. Inserting s_1 after i of those C names gives actual original V word with initial C run i and weight h(i)=1+κ+i, 0≤i≤I0. Every original V word obtained once with proper weight.
If I0<d, every such s_1 insertion before a_d, since a_d occurs after first remaining S. If I0=d, all slots except last (i=d) give s_1<a_d, weighted fraction
F_d = d(2(1+κ)+d−1)/[(d+1)(2(1+κ)+d)].
For d≥2, 2 numerator−denominator=(d−2)(d+1)+2κ(d−1)≥0, so fraction≥1/2. For d=1, F_1=(1+κ)/(3+2κ)>1/3 since κ>0. Thus true full comparison P(s_1<a_d)>1/3 (≥1/2 if d≥2), after restored-word denominator weighting. No-balanced implies fixed s_1→a_d strong.

For each subsequent s_j in actual ideal I chain (j≥2), D(s_j)\D(a_d) has unique maximal s_{j−1}: actual S predecessors precisely earlier ideal-chain names, w below all S, common D0={x,y,z} plus external lower, actual C predecessors of s_j among a_1..a_{d−1} all in D(a_d). Thus every noncommon lower predecessor dominated by s_{j−1}, which is incomparable a_d. Actual U(s_j)⊇U(a_d): every S successor of a_d lies outside I, hence above s_p≥s_j; no C or w or opposite arm name is a successor of a_d, and exterior upper common. One-sided lower lemma p=s_j,q=a_d yields
P(s_j<a_d)≥P(s_{j−1}<a_d)/2>1/3.
Induct under no-balance to original fixed s_p→a_d strong.

Now exact U(s_p)=U(a_d): any S successor of s_p cannot be in I (s_p true maximal there), so above a_d by definition of I; reverse inclusion already proved. No actual C successor of s_p (S→C forbidden), w predecessor all S, U opposite arm incomparable, x/y/z predecessors, exterior upper identical. In particular for every a_i, U(a_i)⊇U(a_d)=U(s_p) by chain order.

Consider true C names incomparable s_p. They form nonempty suffix of C (contains a_d). Earlier C prefix if any below s_p actual. First incomparable a_i has FULL D(a_i)⊆D(s_p) because all earlier C predecessors below s_p and common external/x/y/z lower included; w not in D(a_i). Together with U(a_i)⊇U(s_p), stochastic interval dominance yields P(a_i<s_p)≥1/2 in original law, hence strong no-balance. For subsequent incomparable a_j, D(a_j)\D(s_p) unique max a_{j−1} (previous incomparable C, earlier C below it; shared actual lower otherwise). Same upper containment. One-sided lower gives
P(a_j<s_p)≥P(a_{j−1}<s_p)/2>1/3.
Hence no-balanced forces a_d→s_p strong, contradicting s_p→a_d strong. This proves the theorem with fixed actual comparisons; chosen crossing is by original probabilities, never per-chart. It handles all d≥1 and arbitrary Δ whenever stated actual chain/terminal-support guards hold.

## Additional chain2 structural complement (S need not chain)

If C={a<b}, S unique actual min s, residual q>1/2 implies s incomparable a,b (a<s would make i≥1 all V). Full D(s)=D0+{w}, D(b)=D0+{a}, D(a)=D0 with D0 common x,y,z/exterior. U(b)⊆U(s) automatically: every b successor lies S and is above its min s. If prior tilted w vs C path not balanced, w→a strong gives w→b strong. Two-floor lower forces P(s<b)>1/3, so no-balance s→b strong. If also a→s strong and U(b)=U(s), equal-upper two-floor donor balances s,b. Actual b known incomparable w,u, all m U names, s (m+3), so Δ=m+3 forces equal upper; but a→s direction still necessary absent main terminal theorem, do not claim this handles all unique S-min saturation.

For m=Δ−4 there is at most one actual s successor q incomparable b. If a<q, after deleting a in frontier bookkeeping, current s,b true frontier; unique omission and shared actual outside lower give D(q)=D(b)∪{w,s} with max s, and U(q)⊆U(b). Previous s→b strong enters signed affine/block staircase if later true support guards continue. If a∥q, or subsequent omission chain lacks required terminal/penultimate support, not automatic. This is a separate conditional complement, not a claimed complete non-chain S theorem.

The new two-floor lemma applies more generally than this fork. All inequalities are derived in true conditioned coordinates and averaged with original weights; no approximate equal-cap substitution or arbitrary cap chart decision.



## True ordinal W6 without a both-blocked mixed root: same-side blocking pair complete conditional OR

Continuation of actual ordinal W6 D9 all-word no-center 2+2+2 with exactly two true extrema on each side. Earlier VII and XII above close any both-blocked mixed root. Thus in hypothetical no balance neither genuine mixed root blocks both sides. Each must block at least one side by V. For lower-blocked mixed root, actual lower omission set contains E_L and actual upper omission set is a nonempty down-ideal not containing both minima. It has exactly one actual upper minimum u, and row-budget4 gives precisely three support shapes:
A=(E_L,{u}); B=(E_L∪{l},{u}); C=(E_L,{u,r}),
where l is a true nonmaximal lower label and r a true nonminimal upper label. In type C, r is above u and cannot be above the other upper minimum (otherwise both minima omitted by ideal closure). Dual shapes classify upper-blocked roots. True support OR, not charts.

Two lower-blocked roots M,M' with same u: each upper directional difference ≤1 and each lower directional difference ≤1. Rotation1205ai requires sum≥2 in the original strong direction. Thus only possible nonbalanced orientation B→C, with actual single lower extra on first endpoint and upper extra on second endpoint. All other combinations force balance, including equal rows. This is a real shift pair. For different u, upper omission sets disjoint: common upper name would force common omitted actual minimum below it. Directional budget M→M' is |L_M \\ L_M'|+|U_M'|. Hence A/A impossible, B→A not reverse, A→C not reverse, B→C not reverse. B/B needs distinct lower extra labels (otherwise both budgets1); C/C not settled by necessary screen. All simultaneous true original directions, not choices by word. Same-side upper-blocked is dual.

One lower-blocked M_L and one upper-blocked M_R: reverse M_R→M_L uses actual |L_M_R \\ L_M_L|+|U_M_L \\ U_M_R|. Both at most one since opposite-blocked rows each include respective full extrema set and each mixed has at most two omitted labels on nonblocked side. If reverse strong, both equal one. Thus M_R has exactly two lower omissions (one extremum and one nonmaximal extra), M_L exactly two upper omissions (one extremum and one nonminimal extra); respective blocked side omissions exactly E_U,E_L by total row budget4. Both are C-type cross mirrors. Apart from this actual support shape, strong order necessarily M_L→M_R. Exceptional C/C cross mirror forward AND reverse rotation budgets two, so rotation alone does not fix orientation. No probability closure claimed here. No D9 count.

## 1205hj — same blocked side, neither mixed root has additional blocked-side miss
In hi, suppose both actual mixed roots block the lower extrema and are type A or C (their entire lower omission set equals E_L). By hi if they omit the same upper minimum then an actual balanced pair is already forced by global rotation. Assume distinct omitted upper minima. Their upper omission sets are disjoint; in every actual upper word at most one of their right tails can have positive rank, since any positive tail requires omission of the very first upper label (an upper minimum). Fix original named order of those mixed roots M1→M2, and original pure-left L1→L2. By ha each L precedes both mixed roots in hypothetical no balance, so the three original comparisons L1→L2→M1→M2 all have skew >1/3. We bound their fixed path sum by1.

Fix any actual exterior word. W is one common unit gap, X the lower suffix omitted by E_L of length rank ℓ∈{1,2}; A=W+X. The two pure-left windows have lengths A and A+P where P is excess of rank≤4−ℓ≤3, since their extra actual omission sets disjoint by V (at most one extends beyond X). The two mixed windows have the same actual lower bound, lengths A+Y1,A+Y2, with actual right tail ranks≤2 and Y1 Y2=0 pointwise. Their common upper/lower windows described here are true actual intervals. Remaining actual pure-right volumes are arbitrary B1,B2, each a positive sum of right real gaps plus W; no forced alignment with mixed upper tail needed.

If Y1>0,Y2=0, and L2 length A, signed path sum equals P/(A+P)+Y1/(A+Y1)−Y1/(A+Y1)=P/(A+P)<1. If L2 length A+P, the first two fixed path skews sum to AY1/[(A+P)(A+Y1)] as in XII x0, and the last skew is −Y1/(A+Y1), so their total is nonpositive. If both Y1,Y2=0 the same reasoning gives upper P/(A+P). If Y2>0,Y1=0, then the fixed path is at most P/(A+P)+Y2/(A+Y2): if L1 longer this holds with equality and if L2 longer the first two skews cancel exactly. These are pointwise upper bounds on the same original named path, not local choices of directions or normalization.

In the sole last case that may exceed1 at fixed gaps, put Y=Y2. The full actual weight is A²(A+P)(A+Y) B1 B2. The raw deficit of the indicated path upper function relative to1 is exactly
E[A² B1 B2 (A²−P Y)].
The actual extra lower-gap sum P is independent of A,Y,B1,B2, so integrate its true mean p≤3. Expand the full real positive product B1 B2 into degree2 monomials of independently grouped actual gap coordinates. Each monomial consists of h_A marks inside A (only W can be marked there), h_Y marks inside actual Y, other marks elsewhere, h_A+h_Y≤2. For marks on several constituents within A or Y, the normalized angular proportions are independent of the Gamma scale, so the A² tilt gives true A shape 1+ℓ+2+h_A≥4 and Y shape rank(Y)+h_Y≤4, independently. Thus its normalized signed expectation is at least 4·5−3·4=8>0. If an absent-gap term is zero it contributes nothing. All full original volume factors are retained in the exact positive mark combination, and no artificial common-right-factor comparison is assumed.

Averaging all actual words yields fixed J≤1 for the three named original edges, contradiction. This closes hi's same-lower-blocked pair when both mixed are A/C, irrespective of their actual original mixed order. Mirror handles both upper-blocked with their dual A/C types. This does not treat either mixed type B or different-blocked-side mixed pairs. No count.

## 1205hk — all same-side blocked roots with distinct omitted opposite extrema
This strengthens hj to arbitrary actual A/B/C types with both mixed roots lower-blocked and different omitted upper minima. Fix the same original path L1→L2→M1→M2 as hj. By hi any possibly unbalanced B/B with distinct upper minima must also have distinct lower extra omission labels: if equal, each directional rotation budget is only one. Thus among the two mixed roots at most one has positive actual left extension beyond X in any true word, because extension beyond X requires omission of the very next real lower name, and their extra omission sets are disjoint (singletons or empty). Call its length a≥0. At most one has positive upper tail because the true upper omission sets are disjoint, as in hj. Both statements are actual pointwise geometry, not forced cap order of original labels.

Keep A=W+X, pure windows A and A+P. On fixed-gap uniforms the first two original signed path skews satisfy
m(L1,L2)+m(L2,M1)≤P/(A+P)+m(A,M1),
where m(A,M1) denotes comparison of the auxiliary uniform variable on the actual common A interval to the actual M1 uniform; this auxiliary uniform is used only to estimate the fixed original path. If L2 is the shorter A window this is equality. If L2 is the longer A+P window, first skew is −P/(A+P). The total variation distance of the nested uniform laws A and A+P is P/(A+P); integrating their bounded ±1 skew kernel against the same independent M1 variable changes its expectation by at most twice that. Thus −P/(A+P)+m(L2,M1)≤P/(A+P)+m(A,M1). This bound holds at every exact gap realization and leaves all original six-window volume weights unchanged.

If M2 upper tail Y2=0, then m(A,M1)+m(M1,M2)≤0. If M1 has the only positive left extension, M2 is exactly A and the two comparisons cancel. If M2 has the only positive left extension a, M1's possible upper extension is Y1≥0, and the sum is exactly −Aa/[(A+Y1)(A+a)]≤0 by the two shifted-interval formula. Includes no-extension case. Therefore fixed path is bounded by P/(A+P)<1 there.

If M2 upper tail Y2=Y>0, M1 upper tail zero. If the sole possible positive mixed-left extension a belongs to M1, its length A+a and M2 length A+Y, so
m(A,M1)+m(M1,M2)=−a/(A+a)+[A(a+Y)+aY]/[(A+a)(A+Y)]=AY/[(A+a)(A+Y)].
The full actual four lower-root weight is A(A+P)(A+a)(A+Y), times both actual pure-right lengths B1 B2. Multiplying 1−P/(A+P)−AY/[(A+a)(A+Y)] by this full weight gives exactly
A² B1 B2 [A²+A a+aY−P Y].
If a belongs to M2, its length A+a+Y and M1 length A; the auxiliary two-edge sum is (Y−a)/(A+a+Y)≤Y/(A+a+Y). Full weight A²(A+P)(A+a+Y) B1B2 times 1−P/(A+P)−Y/(A+a+Y) gives
A² B1 B2 [A²+A a−P Y].
These formulas also cover absent a by setting it to zero. In both cases drop the explicit nonnegative a terms. Even if a overlaps the pure excess P, the remaining lower bound no longer depends on a, so one may integrate P independently of A,Y and true right-wing lengths B1,B2 (disjoint actual lower-excess gaps). This gives true p≤3. Expand the two genuine right-volume factors into their nonnegative degree2 Gamma gap marks, exactly as hj. Under A² tilt A shape≥4, Y shape≤4, independently after their constituent markers; signed normalized lower bound ≥20−3·4=8>0. No changing law or dropping denominator product.

Therefore fixed original three-edge path sum ≤1 in the common full law, contradiction, for **all** same-lower-blocked mixed roots with distinct omitted upper minima. The dual same-upper-blocked case is identical. Remaining same-side branch in hi is same omitted opposite extremum and actual type B→C (only nontrivial orientation permitted by rotation), where both upper tails can be positive and cancellation must be refined. Different-blocked-side pairs are also not addressed. No count.

## 1205hl — same-side blocked and same actual opposite extremum, exceptional B→C also closes
Retain hi same lower-blocked roots sharing omitted upper minimum u. Only possible original strong direction by rotation is M1 of type B→M2 of type C. Denote genuine common lower window A=W+X as above (ℓ∈{1,2}), mixed M1 left extension a≥0, M2 no left extension. Their actual upper tails have lengths Y,Y+b, nested because M1 right omission {u} and M2 right omission {u,r}. Here Y rank0/1, b rank0/1. Indeed r is a true nonminimal upper name above u; when b is positive the actual right prefix begins u then r, forcing both ranks exactly1. Thus no fictitious rank jump. Choose the same fixed original three-edge path L1→L2→M1→M2, all strong under hypothetical no balance by ha/hi. First two skews bounded by P/(A+P)+m(A,M1) with exact same-volume TV argument hk. Put C=A+Y. The next auxiliary and actual comparison sum is
m(A,M1)+m(M1,M2)=(Y−a)/(C+a)+[C(a+b)+ab]/[(C+a)(C+b)] = [Y(C+b)+C b]/[(C+a)(C+b)].

The actual full four-root weight is A(A+P)(C+a)(C+b), times both genuine pure-right volume factors B1 B2. Multiply 1 minus the preceding path upper function by this weight to get precisely
A B1 B2 { C(A²−P Y)−b(AY+P(A+2Y))+Aa(C+b) }.
This follows by collecting A(C+a)(C+b)−(A+P)[Y(C+b)+C b] inside the common A B1 B2 factor. Drop last nonnegative term, eliminating a. The remaining actual P is independent of A,Y,b,B1,B2 even if originally overlapping a, so integrate its actual mean p≤4−ℓ≤3. The exact lower signed bound is
E[A B1 B2 { C(A²−pY)−b(AY+p(A+2Y)) }].

If b=0, split C=A+Y. A²B1B2 mark yields A shape≥4,Y shape≤3 since base rank at most1 and two actual right factors; normalized A²−pY expectation ≥20−9>0. AYB1B2 mark yields A shape≥3,Y shape≤4, expectation ≥12−12=0; absent Y eliminates that term. Use true disjoint Gamma groups and angular mark independence as in hj. Thus strict.

If b>0, Y,b are independent Gamma(1) real gap groups. Expand B1B2 into homogeneous nonnegative monomials of actual constituent gaps. Each of the actual right windows includes W, and may contain Y and b as literal unit gaps or other independent upper gaps; every such mark has nonnegative coefficient. Under A mark and those two additional marks, A shape n=ℓ+2+h_A≥3, Y shape m=1+h_Y, b shape t=1+h_b, m,t≥1 and m+t≤4. The raw last bracket is A³+A²Y−pAY−pY²−bAY−pbA−2pbY. Its exact expectation under normalized marks becomes
n(n+1)(n+2)+nm(n+1−p−t)−p[m(m+1)+tn+2tm].
It decreases in p, so lower bound with actual p≤3 by p=3. For n≥4, use m≤3,t≤3, m+t≤4, so m(m+1)≤12,2tm≤8 and n+1−3−t≥−1. The scalar is then at least n(n+1)(n+2)−12n−60>0. If n=3, true ℓ=1 and no W mark; m+t≤3 yields positive scalar (respectively 39 for m=t=1 and 21 for m,t=2,1 or 1,2). With m+t=4, the only negative terms are Y² (m3,t1, scalar−3) and Yb (m2,t2, scalar−6); b² (m1,t3) scalar3 positive. Since each of B1,B2 contains each unit gap at most once, coefficient Y²≤1, Yb≤2. Relative to the initial A mark the independent Y,b unit Gamma moments give total possible negative cost ≤3·2+6·2·1=18. The genuine W² term is always present once because both right windows contain W; it has n=5,m=t=1 in the only problematic ℓ1 case, scalar≥90 by the above n≥4 inequality. Its actual base A-mark moment E_*W²≥2 gives payment≥180. This pays the two actual negative terms jointly with no reuse; all other marks nonnegative. No dependence on any artificial right prefix shape or equalized volume.

Hence this same fixed three-edge path ≤1 in every genuine word and in the full original law, contradicting all original strong edges. Together with hk and rotation hi, all **same-side blocking pairs with no both-blocked mixed root** are closed under the exact-two-extrema each side, all-word-no-center ordinal 2+2+2 D9 guard (mirror upper). This is conditional and not a resolution of different-blocked-side pairs, or of one-extremum or positive-center residuals. No count.


 
## Unequal potential bins: genuine fixed-pair interval conflict and finite-chain realization

### A general interval-conflict consequence of the existing common-core identity

Use the original law and root-specific bounds of the preceding gb/gc/gd mechanisms. Each genuine named incomparable pair has signed bias m_ij=G_i−G_j+R_ij, with G_i its full-law potential, |R_ij|≤b_ij, and a certified interval I_i containing the actual G_i. An unbalanced pair has |m_ij|>1/3, and hence |G_i−G_j|>1/3−b_ij. Consequently, if the potential axis is partitioned into fixed intervals, an actual choice of bins J,K cannot simultaneously contain G_i,G_j in a no-balance poset when both intersections I_i∩J and I_j∩K are nonempty and

 sup{|x−y| : x∈I_i∩J, y∈I_j∩K}+b_ij≤1/3.

If every bin assignment allowed by the certified individual intervals violates at least one such named pair condition, the original law has a balanced pair. This is a direct necessary constraint from the genuine full-law inequality, not a new assumption of independent potential values or a new uniform-poset realizability theorem. In particular, for three fixed names R,L,A, if R is forced into one bin, A into another, and L can lie only in those two bins, it suffices that the respective bin widths plus b_RL and b_LA are at most 1/3. At least one of the two original named pairs is balanced. Both choices refer to full averaged potentials, never to a realized local gap word. This disjunction allows different widths and distinct residual caps; equality is allowed because imbalance requires a strict inequality.

### Genuine finite integer-chain realization and same-input comparison

This is a verified example for the fixed original common-core law, using no D9 assumption.
### Finite actual chain and integer ranks
N=545300 divisible by 41,19,70,100 (quotients 13300,28700,7790,5453). Use integer boundary ranks from minimum floor −93N/70=−724470 to maximum ceiling N+37N/70+N/100=838983, those two boundaries sentinels, with one exterior chain element at every intermediate integer boundary. Thus every elementary gap corresponds to unit Dirichlet shape exactly; zero labels at sentinels, total gap count 1563453. Four roots R,L,A,B have actual predecessor prefix through respective lower endpoint and actual successor suffix from upper endpoint (omit sentinel if applicable). Left/right protrusion rank pairs explicitly:
R=(0,119700), L=(172200,0), A=(724470,288230), B=(719017,293683), all in actual integer gaps, plus common rank N. Actual intersection floor0 by R, ceiling N by L. Every root window contains the whole positive common interval, so no exterior chain path can force a root-root relation; all four roots mutually incomparable. Distinct supports. Exterior chain exactly one true word. Actual order-polytope conditional root coordinates independently uniform inside their true respective windows, full exterior tilt product of four actual lengths. This is actual finite poset construction; its large incomparable degrees are not D9.
### True full volume tilt and rational boxes
Each base elementary gap Dirichlet shape1. The full product of four actual root lengths expands into nonnegative degree4 monomials, positive normalization -> mixture of Dirichlet laws with nonnegative total four added shape units (globally), not independent posterior claims. For a given root let S0≥N actual base window shape, T0 actual base combined tail shape, n0=left−right. Each mixture component denominator S'=S0+s with 0≤s≤4 and numerator n'=n0+d, |d|≤4; then |n'/S'−n0/S0|≤|d|/S'+|n0|s/(S0 S')≤8/N because |n0|≤S0. All component means bounded, so actual full potential G=E g bounded. One-sided root sign exact. Base ratios R −9/(41+9)=−.18, L 6/(19+6)=.24, A signed (93−37)/(70+93+37)=.28, B signed .273 (difference decreases .02 relative to total20/7), tail ratios R .18,L .24,A/B .65. Since 8/N<.001, certified R∈[−.182,0], L∈[0,.242], A/B∈[.272,.282] under same actual complete law. For δ tail ratio, exact component Eδ²=T'(T'+1)/(S'(S'+1))≤(T0+4)(T0+5)/S0²≤[(T0+5)/S0]²; mixture preserves bound, so sqrt≤T0/S0+5/N. Thus α=.182,.242,.652,.652 valid simultaneously (5/N<.002). No deterministic rank substitution for original probability.
By exact common-core Hodge potential identity gb, true pair skew m_ij=G_i−G_j+E R_ij, and |E R_ij|≤sqrt(Eδ_i² Eδ_j²)≤α_iα_j. Under hypothetical unbalanced pair |m_ij|>1/3, necessarily |G_i−G_j|>1/3−α_iα_j (strict).
### Unequal bins and named pair conclusion
Use J0=[−.182,.107), width .289; J1=[.107,.2825), width .1755, covering all four certified boxes. R forced J0; A,B forced J1. If L belongs J0 then |G_L−G_R|≤.289 < 1/3−.044044 (cross-check .289+.044044=.333044<1/3), contradiction to RL unbalanced. If L belongs J1 then |G_L−G_A|≤.1755<1/3−.157784 (sum .333284<1/3), contradiction to LA unbalanced. Thus at least one of the TWO NAMED actual pairs RL or LA balanced. No root selected based on local coordinate law; G_i are already full means. B only helps uniform-screen comparison, not logically necessary for two-bin contradiction. 
### Same-input uniform χ screen exhaustively by structural thresholds
Using displayed α products: b_RL=.044044, b_RA=b_RB=.118664, b_LA=b_LB=.157784, b_AB=.425104>1/3. For any valid threshold β<1/3, graph edges enter in precisely those levels (whether endpoint inclusion strict or weak does not affect following strict bounds). Uniform χ screen (with χ≥2 guard) requires subset box span at most (χ−1)(1/3−β) to contradict coloring; every edge-containing subset here fails that inequality:
- β<.044044: no edges χ≥2 impossible.
- .044044≤β<.157784: all present edges incident to R (first RL, then RA/RB); χ2. Any edge subset span max upper−min lower at least RL .242−(−.182)=.424 (RA/B .464), >1/3−.044044<.29. Bound strict even if threshold just at next endpoint.
- .157784≤β<1/3: graph K4 minus AB. χ3 subset must contain R,L and at least one A/B, so span≥.424 (actually .464), >2(1/3−.157784)<.352. χ2 edge subset has span≥.282 (LA/LB), >1/3−.157784<.176. No χ4 since AB not present. For edgeless subsets χ1 screen excluded. β≥1/3 not a positive allowance and cannot yield this test's useful constraint.
Thus genuinely all threshold/subset cases fail with THESE SAME certified boxes and caps. Does not assert all old mechanisms fail or sharper Gamma boxes/caps would still fail. Example correctly demonstrates unequal-bin test as structurally distinct on actual full-law inputs.


## Genuine common-neutral clipped private successor wings: exact mixing factor and asymmetric Beta envelope

Degree-free pair-comparison theorem, applicable to nonnested C_w antichain partial-neutral support when stated actual wing guards hold. Independent of earlier fork prefix calculations. No general D13 assertion.

## True support decomposition and conditional law

Let a,b be actual incomparable elements of a finite poset with identical FULL strict lower sets D. Let C=U(a)∩U(b) common strict upper set, E_a=U(a)\U(b), E_b=U(b)\U(a) actual exclusive upper sets, sizes m,n. Elements in E_a∪E_b actual successors of their own head, and E_a/E_b cross-incomparable: either cross relation would imply other-head precedence by transitivity. No common upper C can precede an exclusive label. Every actual successor of an exclusive element outside its own wing is in C (any successor still belongs own head's upper set, if not exclusive then common). Let w be an actual neutral name, incomparable a,b, strictly below every exclusive wing label in both wings (vacuous for empty wing). This holds for antichain C_w arms in partial neutral fork since all exclusive head successors lie S=U(w). The theorem itself need not have fork geometry.

Condition all actual coordinates outside a,b,E_a,E_b, including w, every common predecessor D and common successor C, and all other exterior names. Common lower ℓ=max coordinates of D or0; common upper U=min coordinates of C or1. Each positive-volume true chart has ℓ<U. Heads in [ℓ,U]. Their two exclusive wings have no cross inequalities, and after conditioning all other coordinates their volume factors multiply, so normalized conditional a,b laws independent with densities proportional F_a(t),F_b(t) on [ℓ,U]. F_a(t) is volume of actual E_a order polytope with all E_a coordinates above t and all other true exterior constraints fixed; analogously b. No arbitrary exterior weight equalization; original conditioned exterior law already carries product volume. All conditional inequalities averaged under SAME original law.

For every exclusive wing, all actual external upper caps ≥U because exterior successors belong C. Neutral floor w is common. Extra exterior lower floors on wing members may exceed ℓ or w; retain them. Let W effective normalized neutral coordinate W=max(0,(T_w−ℓ)/(U−ℓ)), if T_w<U. If T_w≥U and some exact wing of positive size below U is present, chart has zero true volume, discard. If both wings empty, heads conditionally independent uniform [ℓ,U], pair exactly balanced regardless w. If a wing is merely arbitrary and T_w≥U, its density is constant throughout head interval (all wing coords above w), so both arbitrary wings with actual w≥U also yield uniform heads when chart feasible. Thus formula with W∈[0,1) used only on legitimate positive charts, W≤0 clipped to zero. Values on null boundary do not affect original probabilities.

## Exact pure clipped wing guard

For an exact wing E_a, assume every member's actual exterior predecessors other than a are in D, w, or actual dominated by w or a/D (so effective lower bound max(t,T_w,ℓ)); and every actual common upper C is above every E_a member (external upper cap exactly U for all; if C empty no external upper, sentinel1). No further actual exterior inequalities. Then its true internal order polytope volume
F_a(t)=e(E_a)/m! · (U−max(t,T_w,ℓ))^m.
Indeed each actual internal LE has exactly ordinary ordered simplex volume common length^m/m!. Empty wing m=0 has volume1. Arbitrary internal poset E_a allowed; same for b. Equivalent actual coordinate guard is exact same per-member effective floor and cap in every positive true exterior chart; actual graph assumptions above sufficient.

Rescale heads to [0,1]. For m,n exact wings, conditional head densities proportional (1−max(t,W))^m and ^n. Put A=m+1,B=n+1,s=W/(1−W). Each is two-part mixture:
- lower uniform [0,W], probability p_m=A s/(1+A s);
- upper scaled Beta(1,A) on [W,1], probability q_m=1/(1+A s).
This follows by integrating flat density W(1−W)^m and upper tail (1−W)^{m+1}/(m+1), and same for n. If W=0 only upper component, valid by continuity. If m=0 this mixture is simply uniform, still valid. Upper Beta comparison P(Beta(1,A)<Beta(1,B))=A/(A+B), elementary integrate survival powers.

Both lower draws compare 1/2; lower vs upper certain. Thus signed conditional margin exactly
M_W=2P(a<b|exterior)−1
=p_m−p_n+q_m q_n(A−B)/(A+B)
=(A−B)/(A+B) · [1+(A+B)s]/[1+(A+B)s+ABs²].
The multiplicative factor in (0,1] decreases common clipped bias; original chart mixture retains same sign and absolute bound |A−B|/(A+B)=|m−n|/(m+n+2). Therefore balanced whenever max(m,n)≤2min(m,n)+1. This is actual nonnested-wing parameter theorem, no degree constraint. Includes empty wing: if m=0 and n≤1 criterion; equal empty wings trivial. For W≥U both zero already handled, any positive-size exact wing chart infeasible. No claim all shared-neutral support structures are exact wings.

## Arbitrary other wing: true scaling envelope with extra outside lower floors

Let E_a arbitrary actual internal poset size m, with all above a,w, all actual outside upper caps≥U (as guaranteed by exclusive decomposition), arbitrary actual fixed exterior lower floors. Its density factor F(t) nonincreasing in t, and constant for t≤max(T_w,ℓ) because all E_a above w. Normalize common ℓ,U to [0,1]. For W≤t1<t2<1, set λ=(1−t2)/(1−t1)∈(0,1). Apply to every E_a coordinate x the same increasing piecewise map:
x↦1+λ(x−1) if x≤1; x↦x if x≥1.
It is continuous, strictly increasing, preserves all true internal inequalities. Below1, x increases but stays≤1, respecting all true lower floors (whether floor higher than1 is impossible for such a coordinate) and all caps≥1. Above1, unchanged, preserves every true floor/cap, including extra floors above shared head cap. Head lower t1 maps to t2, so all image coords ≥t2. Injective map sends earlier true wing region into later. On each actual piece with k coords≤1, Jacobian λ^k≥λ^m. Piece boundaries measure zero; hence true F(t2)≥λ^m F(t1). Thus F(t)/(1−t)^m nondecreasing on [W,1), and F(t)/(1−max(t,W))^m nondecreasing across entire [0,1) by constancy below W. This proves by one-dimensional monotone likelihood ratio that a's conditional law is stochastically LATER than its own exact clipped-power m law. Also F nonincreasing ⇒ a stoch EARLIER than uniform. Neither result removes any actual external constraints. In empty wing F constant and sandwich equality.

Suppose E_b one actual exclusive e, exact guard: actual effective external lower outside e is max(b,w,ℓ), upper cap U, e.g. D(e)=D(b)∪{b,w}, U(e)=C. Then b exact clipped-power1. Using independent conditional head laws, lower P(a<b)≥P(Uniform<b)≥1/3 because b stoch later than ordinary Beta(1,2). Upper P(a<b)≤P(clipped-power m < clipped-power1)≤(m+1)/(m+3) for m≥1 by shared clipping factor (m=0 gives≤1/2). Therefore **m≤3 suffices balanced**, all degrees, even arbitrary extra lower/upper cap constraints on a wing. No need w→b strong. This is genuine asymmetric wing theorem and strictly improves a looser m≤2 argument below.

More generally if b exact exponent n, same comparison gives upper≤(m+1)/(m+n+2) for m≥n (or≤1/2 for m<n); lower via Uniform gives 1/(n+2), which is insufficient for n≥2 without additional true a-side control. If both exact then above symmetric parameter theorem handles all n.

For reference original weaker neutral-dose bound using un-clipped earliest Beta(1,m+1) for a: b's clipped law has r=P(b<w | exterior)=2W/(1+W); explicit integral
E_b[(1−b)^{m+1}] = 2/[(m+2)(1+W)] · [1−(1−W)^{m+2}/(m+3)] ≥ (2−r)/(m+3).
Thus P(a<b)≤1−(2−P(b<w))/(m+3) after true averaging. If w→b strong (e.g. actual earlier floor/cap in antichain partial neutral), m≤2 balances. This remains correct but the common actual clipping envelope proves m≤3 without that extra strong condition.

These are genuine private-wing support mechanisms. They do not assert arbitrary exclusive wing upper/lower supports satisfy exact power densities, and arbitrary external lower floors on both wings may defeat exact symmetric bound (only separate stochastic sandwiches available).

## Genuine ordinal-prefix lower exponent (arbitrary descendant caps)

The scaling envelope can be complemented on BOTH wings by an actual initial block. Let T⊆E_a be nonempty of size k, with every T label strictly below every E_a\T label (actual ordinal prefix, T internal arbitrary). Require exact effective external floor L=max(t,T_w,ℓ) and cap U for every T label, i.e. all its true external lower supports beyond head/neutral/common are dominated by these floor names, and all actual common upper C above T (external upper exactly U). No assumption on exterior lower/upper caps of descendants E_a\T beyond original arbitrary-wing guards. All original head and wing comparisons retained.

Given t, let G(v) be actual descendant-region volume when max T coordinate is v. Every descendant above every T, so its only constraint from T is lower ≥v. Thus G is nonincreasing in v. Conditional integral over actual T order polytope:
F_a(t) = [e(T)/k!](U−L)^k E[G(L+(U−L)M_k)],
where M_k=max of k IID uniform [0,1]. Indeed T's allowable internal LE simplices all have same volume and maximum distribution (unlabelled stats of k independent uniforms). Additional descendant constraints depend only max, so this averaging exact; no separate T-word weighting omitted. For L increasing, each L+(U−L)M_k increases, so expectation nonincreases. Therefore ratio F_a(t)/(U−L)^k nonincreasing, including neutral plateau t≤w. By monotone likelihood ratio head a stoch EARLIER than clipped power k. The previous arbitrary-wing scaling proves it stoch LATER than clipped power m=|E_a|. This gives genuine effective exponent sandwich k..m. Empty initial block k=0 simply earlier-than-uniform prior bound; formula with G and max not used for k0.

If real E_a,E_b sizes m,n have exact ordinal prefixes k_a,k_b respectively, true conditional independence gives
P(clipped k_a < clipped n) ≤ P(a<b | true exterior) ≤ P(clipped m < clipped k_b).
By exact common clipping margin shrink, both bounds inside [1/3,2/3] whenever
m≤2k_b+1 AND n≤2k_a+1.
For lower compare k_a vs n: if n≥k_a lower baseline (k_a+1)/(k_a+n+2)≥1/3 by second inequality, otherwise ≥1/2; upper analogous. Average actual original conditioned weights. This is degree-free complementary size-vs-actual-prefix theorem, not inferred from merely a long chain somewhere in wing or equal head caps without genuine prefix floors. In particular if both wing sizes≤3 and each nonempty wing has actual unique least successor sharing exact external head/w floor and U cap, k_a=k_b=1, then balance regardless descendant caps/floors or internal shapes. If a wing empty, use k=0 and stated inequalities (other size≤1 etc). At W≥U a nonempty exact prefix chart infeasible, or all arbitrary with no prefix uniform as earlier.

This gives stronger generality than the fully exact clipped powers: only a genuine exact initial block required, remaining wing arbitrary, and larger actual wing size must be compensated by a longer genuine initial block on opposite wing. No artificial coefficient equalization.



## Opposite-blocked mixed roots: complete actual exact-two-extrema no-center ordinal W6 condition

This concludes the exact stated 2+2+2 conditional branch, using the original fixed five-edge path and true full product law. Previous both-blocked and same-side cases remain prerequisites. It does not assert all ordinal W6 or general one-extremum, positive-center, or nonordinal geometries are closed.

## 1205hm — cross-blocked roots: fixed order completion and exact central two-edge identity
Retain hi opposite-blocked mixed M_L and M_R. Each upper-blocked M_R has lower omission set containing exactly one actual lower maximum and at most one other label. Each permanent pure-left root omits both lower maxima and no upper names. Thus reverse comparison M_R before any L has true rotation budget |L_M_R \\ L_L|+|U_L \\ U_M_R|≤1, impossible in hypothetical no balance. Dually no permanent pure-right R can strongly precede the lower-blocked M_L. Combining with ha, every permanent pure-left root precedes BOTH mixed roots and BOTH mixed roots precede every permanent pure-right root under original global strong order, irrespective of the C/C cross-mirror exception. Thus fixed order L1→L2→(M1,M2 actual strong order)→R1→R2. Any original four-edge path through either one mixed root (skipping the other) and every five-edge path following actual order is available. No local majority inference.

Fix any actual exterior word. Let W common unit gap, X lower suffix omitted by both lower extrema, Y upper prefix omitted by both upper extrema (ℓ,r∈{1,2} actual ranks). Define A=W+X, B=W+Y. Actual pure pairs have window lengths A,A+P and B,B+Q because each side's genuine extra miss sets are disjoint by V. Actual M_L has length H_L=A+a+c, where a real extra lower extension (rank≤2), c actual upper tail (rank≤2); actual M_R has length H_R=B+b+d, b extra upper extension, d actual lower tail. All actual variables refer to genuine nested tails in one word; their correlations preserved. The true full weight is A(A+P)B(B+Q)H_LH_R. Put m(A,M) etc for auxiliary fixed-gap uniforms on the actual A/B windows; these are used only to bound original fixed path sums.

The exact central auxiliary two-edge signed sum through M_L has the surprisingly simple identity
m(A,M_L)+m(M_L,B) = [X+Y−(Y−c)_+²/B]/H_L.
Proof: first skew is (c−a)/H_L since A is genuinely contained in M_L. If c≤Y, actual M_L→B shifted right has common length W+c and skew 1−(W+c)²/(H_L B). Their sum is [A+2c−(W+c)²/B]/H_L. Completing square gives A+2c−(W+c)²/B=X+Y−(Y−c)²/B. If c≥Y, B is contained in M_L, so M_L→B skew=(X+a−c+Y)/H_L; summing yields (X+Y)/H_L as claimed. No sign selection by word, only an exact signed formula. Mirror gives m(A,M_R)+m(M_R,B)=[X+Y−(X−d)_+²/A]/H_R. In both formulas own blocked-side shift a or b disappears completely from numerator.

By the true same-law nested-uniform TV argument hk on either pure pair, any fixed four-edge path L1→L2→M→R1→R2 is bounded pointwise by P/(A+P)+Q/(B+Q)+m(A,M)+m(M,B). Thus these explicit identities give same-law raw joint upper scores for either named mixed root or a fixed weighted mixture of the two paths. The square terms are crucial; dropping both can exceed the four-edge threshold4/3 under genuine-rank arithmetic, so no closure claimed from the identity alone. The identity by itself is not the complete fixed score proof; the following residual bound supplies that step. No count.

## 1205hn — exceptional cross C/C mirror has no reverse strong direction
In hi's possible reverse orientation M_R→M_L, both actual mixed roots must be cross C-type, so no extra blocked-side shifts a=b=0. Write their true windows as H_L=W+X+c, H_R=W+d+Y in hm notation. Here c is prefix of rank≤2 formed by one upper minimum plus its single nonminimal extra; d is dual suffix. Both share actual core W. The common extrema tails X,Y have ranks1/2. We prove the fixed original reverse skew m(M_R,M_L)≤1/3 under the genuine full law, so in hypothetical no balance M_L→M_R necessarily, even in the exceptional mirror. No selection by exterior word.

If c≤Y and d≤X, M_L is shifted earlier (left tail at least as long, right at most as long) and reverse skew is nonpositive pointwise. If c>Y and d≤X (other case dual), put e=c−Y. Because c≤rank2 and Y≥rank1, and both are nested actual upper prefix sums, e must be exactly one unit gap and Y exactly one unit gap. Set C0=W+X+Y, shape at least3. M_R genuinely contained in M_L, hence its reverse skew is [e−(X−d)]/(C0+e)≤e/(C0+e). Cancel selected pair volume as usual; true signed 1/3 threshold lower numerator becomes E[(C0−2e)H_R A(A+P)B(B+Q)] with true H_R=W+d+Y; all A,B,H_R linear factors consist wholly of disjoint constituent gaps inside C0. Expand these and the two longer pure volume factors in actual nonnegative Gamma monomials. At least three markers are in C0, so normalized C0 shape≥6. The only remaining factor which can mark e is the longer pure-right window B+Q (pure-left excess on other side, and H_R stops at Y). Thus e shape≤2, and each normalized signed expectation ≥6−2·2>0. This is an actual common full weight argument, independent of pure pair orientations.

If c>Y,d>X simultaneously, both X,Y have rank1, and exclusive e=c−Y, f=d−X have rank1. C0=W+X+Y has shape3; M_L=C0+e and M_R=C0+f are genuine shifted pair, and reverse skew exactly [C0(e+f)+ef]/[(C0+e)(C0+f)]. Actual pure-pair factor product after independent excess integrations is
A(A+κ f+p) B(B+λ e+q),
κ,λ∈{0,1}. Because f and e are the next real gaps beyond X,Y, respectively, if the longer same-side pure tail fails to include the relevant exclusive gap it stops at X/Y, so corresponding p/q is zero. If included, the independent further excess has actual rank≤2 and mean p/q≤2. The two pure pairs do have one exact shorter A/B by V disjoint extras. The signed 1/3 raw threshold is E[(C0²−2C0(e+f)−2ef) A(A+κ f+p)B(B+λ e+q)]. Under A B mark, C0 scale shape5 with independent angular proportions; e,f independent unit Gammas. Expand the two remaining positive factors as A/κf/p and B/λe/q. For each mark product the normalized signed scalar is T(n,s,t)=n(n+1)−2n(s+t)−2st, using shape n for C0 and s,t for e,f. Extra A·B marks yield n7,s=t1 giving26, and actual E_*AB≥E[AB]=5 by Cauchy under AB mark (A,B sums of three unit gaps sharing W). Thus this genuine positive term pays at least130. The only negative-mark terms are κ f·λ e (n5,s=t2, value−18, weight≤1), κ f·q (n5,one exclusive shape2,other1, value−4, weighted loss≤8), and p·λ e similarly loss≤8. Other terms nonnegative: an A/B marker with one exclusive mark gives n6,s+t3,st2, value2; A/B with scalar higher; p q gives n5,s=t1, value8. Total loss≤34, paid strictly by the one true AB term. No donor or finite profile signs.

Thus all genuine words bound reverse fixed skew ≤1/3; true weighted averaging does too. In hypothetical no balance original orientation must be the opposite. Combining hi rotation with hn, EVERY cross-blocked pair of genuine mixed roots in the exact-two-extrema, all-word-no-center, ordinal 2+2+2 D9 guard has forced original strong direction M_L→M_R. This is a directional simplification, not alone proof of balance; the five-edge and four-edge path scores remain to be paid. No count.

## 1205ho — exact central three-edge skew identity for all actual cross-blocked cap orders
Retain hm, hn (the latter fixes original M_L→M_R in hypothetical no balance). Thus original five-edge path L1→L2→M_L→M_R→R1→R2 is available. By the same nested uniform TV argument as hk on both pure pairs, its pointwise signed path sum is at most P/(A+P)+Q/(B+Q)+H_mid with actual auxiliary central sum H_mid=m(A,M_L)+m(M_L,M_R)+m(M_R,B).

Let T=W+c+d. For any two original mixed real intervals of lengths H_L=W+X+a+c and H_R=W+d+Y+b, their skew M_L→M_R is
1−T²/(H_LH_R)+[(d−X−a)_+²+(c−Y−b)_+²]/(H_LH_R).
Indeed the reversed-order rectangle area is half the initially uncut triangle of side T, minus the two excess triangles of sides (T−H_L)_+ and (T−H_R)_+; no corner correction because T−H_L−H_R=−(W+X+a+Y+b)<0. Equivalently integrate the clipped positive-part interval CDF twice. This formula includes all crossed/nested/reversed actual cap orders, without choosing a favorable direction. The first nested auxiliary skew is (c−a)/H_L, the last (d−b)/H_R. Combining and expanding gives EXACTLY H_mid=1+R/(H_LH_R), with
R=−W(W+c+d)+c(Y−c)+d(X−d)−aB−bA−2ab+(d−X−a)_+²+(c−Y−b)_+².
If c>Y then its own negative contribution c(Y−c) plus (c−Y−b)_+²≤−Y(c−Y)≤0. Dually d>X gives ≤−X(d−X). Thus
R≤−W(W+c+d)+c(Y−c)_++d(X−d)_+−aB−bA−2ab.
Every positive term in this upper R is a genuine partial opposite tail: c>0,c<Y implies Y rank2 and c rank1 (the actual first of the two omitted upper extrema); similarly d. If c=Y or c=0 its positive term vanishes. This is an exact structural cancellation: favorable extra blocked-side shifts a,b enter with *negative* sign in the original center path because their first/last nested comparisons compensate; the only potentially positive residual is actual interior partial rank. No assumption of equal widths, abstract cap choice, or swapping original direction. It supplies a concrete algebraic joint-score target under the true full volume product; a uniform 5/3 bound follows in the next section. No count.

## 1205hp/hq — rank-complementary central reserve and pure pair budget close all actual cross-blocked roots
Retain the exact hm–ho geometry and original M_L→M_R forced by hi/hn. This proof strengthens hp (central auxiliary three-edge signed mean≤1) to a real rank-dependent reserve paying both pure pairs. The fixed original five-edge path L1→L2→M_L→M_R→R1→R2 must have total skew>5/3 in hypothetical no balance. As ho, pointwise pure TV bounds give actual path sum ≤P/(A+P)+Q/(B+Q)+H_mid, where H_mid=1+R/(H_LH_R) with exact signed R from ho. All bounds retain the same genuine original six-root full product A(A+P) B(B+Q) H_L H_R. In every genuine exterior word define δ=(4−ℓ−r)/6≥0, where ranks ℓ,r∈{1,2} are actual common lower/upper extreme suffixes, not globally chosen ranks. We prove H_mid's full-weight conditional mean ≤1−δ and the two pure ratio means total ≤(8−ℓ−r)/6. Their sum is ≤5/3. The individual word rank parameters only estimate the SAME original fixed score.

### Pure-pair actual ratio bound
For the lower pair, if P has rank p0>0, condition on total A+P, on internal normalized gap proportions within A and P, and on all other gap coordinates. Initially A/(A+P) has independent Beta(1+ℓ,p0) law (actual disjoint unit Gamma groups), with angular proportions independent. The original factor A(A+P) contributes one exact marker A and so tilts the ratio to Beta(2+ℓ,p0). Every other actual window factor is nondecreasing as this ratio grows, at the fixed conditioned values: each window contains W; if it touches any P (lower gaps beyond X), it necessarily includes all of A, so its coefficient of the A part is1 and the P coefficient at most1; if it touches no P, its P coefficient0 and A coefficient≥0. Thus the actual remaining product tilt is nondecreasing. Monotone covariance under this SAME ratio law gives conditional mean of A/(A+P) at least (2+ℓ)/(2+ℓ+p0). Mixing the true conditional weights preserves the bound. Therefore mean pure P/(A+P)≤p0/(2+ℓ+p0)≤(4−ℓ)/6 by actual tail budget p0≤4−ℓ. If p0=0 ratio is constant0. Right dual gives (4−r)/6. This is the gq genuine Gamma stick bound restated locally; no tilted factors from different laws are multiplied.

### Central reserve reduction, including actual shared exclusive markers
Use c0=min(c,Y), d0=min(d,X), e=(c−Y)_+, f=(d−X)_+, h=a+e, k=b+f. These are genuine sums of adjacent disjoint or shared exterior gaps, because the tails are nested on each actual side. e and f each have rank≤1; a and b rank≤2. Moreover a and e cannot both be nonzero, since M_L actual B type (extra lower omission) has at most one upper omission, hence c≤Y, whereas positive e requires C type; dual b and f cannot both. Thus h,k each a genuine gap sum outside the common W,X,Y groups, actual rank≤2. They may overlap each other (e.g. a and f on lower side, or e and b on upper side); independence between h and k is NOT asserted. H_L=A+c0+h, H_R=B+d0+k. By ho clipping inequality c(Y−c)+(c−Y−b)_+²≤−Ye when e>0, otherwise c0(Y−c0); dual d. Hence
−R ≥ W(W+c0+d0)−c0(Y−c0)−d0(X−d0)+hB+kA+2ab.
Consequently
−R−δ H_LH_R ≥ S0+h[B−δ(B+d0)]+k[A−δ(A+c0)]−δ h k+2ab,
S0=W(W+c0+d0)−c0(Y−c0)−d0(X−d0)−δ(A+c0)(B+d0).
To pay the central signed reserve under the full true volume it suffices to prove expectation of this lower expression times actual pure factor A(A+P)B(B+Q) nonnegative. Indeed H_mid−(1−δ) has numerator R+δ H_LH_R under that very factor, after mixed denominator cancellation.

Expand A(A+P)=A²+AP and B(B+Q)=B²+BQ. Each term is A^s B^t (s,t∈{1,2}) times one actual outside mark product P^ε Q^η with ε,η∈{0,1}. Expand these latter factors into actual unit gap markers of total degree≤2 outside W,X,Y. Normalize each resulting genuine positive mark law separately; common W and individual X/Y constituent gaps retain independent unit Gamma base, tilted by A^sB^t, while outside gaps remain independent unit Gamma after their chosen genuine shape shifts. Thus h,k are independent of common variables under each such term, but may be correlated with each other through genuine common constituent gaps. Their means u,v≤4, since each rank≤2 plus at most two actual marks. For these shared Gamma sums exactly E(hk)=uv+sum of the shifted shapes of their common gap constituents ≤uv+min(u,v)≤(5/2)(u+v), because u,v≤4 imply uv/(u+v)≤2 and min/(u+v)≤1/2 (zero cases trivial). This is a true common-mark covariance identity, not multiplying independent posterior estimates.

Under the common A^sB^t tilt, W dominates every individual constituent x_i of X and y_j of Y in first/second moments. Indeed swapping W↔x_i leaves A invariant, and B increases in the variable occupying W; pair the two realizations under symmetric iid Gamma base. For an increasing scalar function φ, E(φ(W)−φ(x_i))≥0 by this swap with positive weight. Same for y_j with B invariant and A favoring W. The argument remains valid with an extra factor invariant on the exchanged coordinates, or with another positive power of A/B. Every constituent's mean is at least1 also by expansion into nonnegative Gamma monomials. If δ=1/3 (ℓ=r=1), E d0≤E W, so E[B−δ(B+d0)]≥(E W+2E Y)/3≥1; dual. If δ=1/6 (ℓ+r=3), E d0≤2E W and coefficient≥E W/2+5E Y/6≥1, dual. If δ=0 coefficient itself≥1. Therefore under each actual mark, expected linear h,k costs pay δ E hk since δ≤1/3 and (5/2)δ≤5/6<1. Drop nonnegative 2ab safely. Only E S0 under common A^sB^t tilt remains.

### Exact common-core S0 payment (no native profile table)
All following expectations use one and the same A^sB^t tilted common unit-Gamma law, s,t∈{1,2}. X/Y consist of ℓ/r actual iid unit constituents. Their internal proportions remain uniform Dirichlet conditional on each sum; the tilt depends only on W,X,Y, never on constituent proportions. The only partial c0 (strictly between 0 and Y) is one of two unit gaps when r=2; similarly d0 for ℓ=2. Full or zero cases reflect actual prefix ranks, not assumed ordering.

**ℓ=r=2, δ=0:** Each partial positive term pays by actual W swap: if c0 is one of two Y constituents y1 and Y−c0=y2, then E(W y1)≥E(y2 y1) by exchanging W↔y2 with y1 fixed (B invariant,A favors W). Similarly E(W d0)≥E[d0(X−d0)]. For a full/zero prefix the corresponding product is zero. Therefore E S0≥E W²>0. This also proves hp's central ≤1 formula directly with a sharper actual swap argument, instead of using separate moment tables. For completeness the equivalent angular-moment check: a Y^j mark gives E y1 y2=(2+j)(3+j)/6 and E y1=(2+j)/2, from uniform split independent of Gamma(2+j); under a monomial W^s X^i Y^j the only problematic both-partial s0,i=j2 yields loss2/3 weighted by E X²Y²=36, paid by mandatory W⁴ term. The swap proof avoids even this small expansion.

**ℓ=r=1, δ=1/3:** Write X=x,Y=y (single unit gaps), T=W+x+y. No partial cases. If c0=Y,d0=0 then S0=B(W−T/3); weighting by extra B, W dominates x,y by the same exchange argument, so E B(W−T/3)≥0. If c0=0,d0=X dual A factor. If both full, S0=T(W−T/3), same result with symmetric total T. If both zero, 3S0=3W²−AB=2W²−Wx−Wy−xy. Here need stronger than just W second-moment dominance. Given A=W+x and y, W/A is initially uniform(0,1) before B^t tilt; A^s fixed, B^t=(W+y)^t nondecreasing in W. The polynomial W²−2Wx=3W²−2AW has zero initial uniform mean and a single sign crossing (negative then positive), so monotone tilt makes its true expectation nonnegative. Hence E W²≥2E Wx, and dually E W²≥2E Wy. Also E xy≤E Wy by W↔x swap with y held fixed. Thus E(3S0)≥(1/2)E W²>0. This is a real conditional simplex argument, not a false inference from Cauchy alone.

**ℓ+r=3, δ=1/6:** By symmetry let ℓ=1,r=2, X=x, Y=y1+y2. Put T=W+X+Y (sum of four iid unit constituents). If no partial c0 (so c0=0 orY; d0=0 orX always), there are four possibilities. Both zero: (A B) has six unit-product terms, each expectation≤E W² by Cauchy and W second-moment dominance, so S0=W²−AB/6 has nonnegative expectation. If c0=Y,d0=0 then S0=B(W−T/6); W dominance with extra B implies E BW≥E BT/4, greater than E BT/6. Dual if c0=0,d0=X. Both full S0=T(W−T/6), with symmetric T mark, similarly strict.
If c0 is partial, let it be y1 with other unit y2. If d0=0, direct expansion and y1/y2 exchange symmetry give
6 E S0=5E W²−E Wx+3E Wy1−2E xy1−9E y1 y2.
Indeed before collecting, y1² contributes −E y1²=−2E y1y2 (uniform internal split), and symmetry equates the y1/y2 linear moments. Now E W²≥E Wx by Cauchy and second-moment dominance; E W²≥E y1²=2E y1y2; E Wy1≥E xy1 by W↔x with y1 fixed; E Wy1≥E y1y2 by W↔y2 with y1 fixed. Hence 5E W²−E Wx≥8E y1y2 and 3E Wy1−2E xy1≥E y1y2; total≥0. If d0=X, direct expansion gives
6 E S0=5E W²−E x²−E y1²+4E Wx+3E Wy1−3E xy1−7E y1y2.
Dominance gives first terms ≥4E W²−9E y1y2 after collecting −E y1²; since E W²≥2E y1y2, possible loss at most E y1y2. The remaining 3E Wy1−3E xy1≥0, and 4E Wx≥4 by positive expansion. Under A^sB^t tilt, Y scale has a nonnegative mixture of Gamma(2+j) j≤t≤2 (condition W and expand B^t); angular uniform split independent implies E y1y2≤(4·5)/6=10/3<4. Thus strict. The mirror ℓ2,r1 follows by interchange. This exhausts the actual partial prefix ranks under their original common law.

All common S0 terms paid and every exterior/outside marker paid by the true h,k covariance bound. This proves central H_mid mean≤1−δ in each actual word. Together with the actual same-word pure ratio upper bounds, the fixed original five-edge sum has mean≤(8−ℓ−r)/6+1−(4−ℓ−r)/6=5/3. Averaging the true word masses preserves this uniform bound; no original path selection or artificially equalized mass. Therefore all five original strict directions cannot coexist. Combined with hm/hn this closes the entire opposite-blocked mixed branch, including the C/C mirror exception's globally forced forward direction. With earlier XII of gv–hh and hk/hl here, this closes the full exact-two-extrema each side, all-word-no-center, ordinal actual W6 D9 2+2+2 guard. It does NOT close one-extremum variants, words with centers, nonordinal exterior, or arbitrary width6. No additional coverage count.




## Actual degree-saturation bridge to clipped private ordinal prefixes

Companion to the common-neutral clipped wing theorem above. Supplies true graph guard forcing exact common clipped floor/cap, with explicit asymmetric finite examples. No assertion all nonnested C2 support geometries satisfy it.

## Actual partition and capacity

Let a,b actual incomparable heads with identical FULL strict lower set D. Partition remaining names into D, C=U(a)∩U(b), E_a=U(a)\U(b), E_b=U(b)\U(a), and N (all residual names). This is disjoint and exhaustive: any other name comparable below one head belongs D and hence below both; any above at least one belongs common or exclusive; residual N incomparable both. E_a/E_b cross-incomparable by transitivity. Split actual N=N0⊔N1 where every N0 name actually incomparable to EVERY exclusive wing name (e.g. opposite pure arm in a true neutral fork). No relation assumed among N1; their real coordinates will be conditioned, not represented by invented label.

For e∈E_a, any p∈N1 cannot be above e (a<e<p would a<p contrary N), so either p<e or p∥e. Any c∈C cannot be below e (b<c<e would b<e), so either e<c or e∥c. All D below head and hence below e. Known actual incomparable names of e are b, all E_b, all N0, and its actual internal incomparable set in E_a, disjoint. Thus under max true degree Δ,
1+|E_b|+|N0|+inc_{E_a}(e) ≤ Δ.
If equality then e has no additional actual incomparable names, forcing EVERY N1 member below e and EVERY C member above e. Symmetric equality for f∈E_b:
1+|E_a|+|N0|+inc_{E_b}(f)=Δ
forces identical N1/C relations. These are actual pointwise degree statements, not cap incidence proxy.

Suppose E_a,E_b nonempty each has an actual ordinal initial block T_a,T_b (all its members below all residual same-wing labels) with k_a,k_b≥1, and EVERY member satisfies its respective saturation equality. Condition original order-polytope coordinates outside heads/wings. Common head floor ℓ=max of true D or0, U=min coordinates of actual C or1; define L=max(ℓ, coordinates of all actual N1 names). This L is only a conditioned real number, not an added poset name. All saturated actual prefix members have exact external effective floor max(head,L), cap U: D below heads, all N1 below them, all C above them, opposite head/wing/N0 incomparable, own later wing names cannot be predecessors. Both wing residuals above their prefix blocks thus also above all N1; all external caps≥U (only C may be actual external upper), and arbitrary remaining internal constraints permitted. If L≥U, positive prefix volume impossible, so original true chart has zero weight. Otherwise normalized max-neutral floor W=(L−ℓ)/(U−ℓ) is valid common clipping parameter. This is exactly signed common-neutral theorem with fixed conditioned max over several real neutral coordinates; no requirement of a single neutral name.

By actual prefix exponent k vs full size scaling, conditional head a law between clipped powers m=|E_a| (earlier) and k_a (later), b between n and k_b. Thus true original a,b balanced whenever
m≤2k_b+1, n≤2k_a+1.
All actual outer weights retained. If only one prefix saturates, no automatic common N1 floor for other wing; separate proof required. If equality fails on some prefix member, that member may have extra actual incomparable N1/C, no automatic exact cap/floor. This is sufficient structural bridge, not claimed sharp.

## Explicit asymmetric nonempty family across degree/width

For integer k≥2, take actual names a,b,w, two wings E_a,E_b, and N0 a chain length t=k+3. Common bottom d0 and top c0 added (optional, harmless). Interior constraints:
- a,b,w pairwise incomparable, all N0 names incomparable to these and both wings;
- E_a has actual initial antichain T_a size k+1, every member below a true chain tail of length k. E_b has initial antichain T_b size k, every member below another chain tail length k.
- a below all E_a, b below all E_b, w below both wings. No cross between wings. d0 below all, c0 above all; no other comparisons beyond transitive closure.
Then D={d0}, C={c0}, N1={w}. Actual wing sizes m=2k+1,n=2k, prefix sizes k_a=k+1,k_b=k, t=k+3. For e∈T_a, degree =1+n+t+k (other T_a members)=4k+4. For f∈T_b, degree=1+m+t+(k−1)=4k+4. Thus both prefixes genuinely saturated at Δ=4k+4. Each N0 label incomparable to a,b,w and all m+n wing labels =>2+1+4k+1=4k+4. Head degrees: a=1+n+t+1=3k+5≤4k+4; b=1+m+t+1=3k+6≤4k+4 for k≥2. w degree2+t=k+5≤4k+4. Tail E_a labels degree1+n+t=3k+4, tail E_b degree1+m+t=3k+5. Bottom/top degree0. Thus actual Δ exactly4k+4, no hidden larger count.

Width exactly2k+2: union prefix antichains (k+1)+k and one N0 name gives that size; any antichain within wings has at most k+1 on a-side and k on b-side, and adding a or b excludes its own wing; w excludes both wings, so at most a,b,w plus one N0 (4); bottom/top isolated in antichain. k≥2 yields maximum2k+2≥6.

m=2k+1=2k_b+1 meets first sufficient ratio exactly, n=2k≤2k_a+1. Hence fixed a,b balanced by degree-derived prefix bridge, with genuinely nonnested U(a),U(b) and asymmetric sizes. Example k=2: m5,n4,k_a3,k_b2,t5 gives Δ12,width6. Infinite family varies degree and width. Other balanced pairs exist (e.g. symmetric internal prefix names); this is only a concrete nonempty realization of the structural theorem, not an optimality example or claim exclusive mechanism.

No arbitrary width/Δ proof. Degree saturation is actual support criterion giving exact clipped exponent prefix guard.




## Hodge/Gamma interval mechanisms without enumeration: forbidden-cover propagation and interval-list capacity
General actual full-law potential boxes I_i=[l_i,u_i], certified residual bounds b_ij≥|E R_ij| for fixed original pairs (e.g. actual Gamma α_iα_j). Thus under no balance, |G_i−G_j|>a_ij:=1/3−b_ij whenever a_ij>0. All quantities are actual GLOBAL means, not gap-coordinate values or local selected comparisons. This note gives two sufficient combinatorial tests, no new D9 count.
## 1. One-root forced-isolation by ordered forbidden interval cover
Fix original root i. If actual potential of j lies in [l_j,u_j], then every x∈F_ij=[u_j−a_ij,l_j+a_ij] (nonempty iff u_j−l_j≤2a_ij) satisfies |x−G_j|≤a_ij for ALL possible G_j in its box. Consequently no balance forbids G_i from the CLOSED interval F_ij. Thus if
 I_i ⊆ ∪_{j:a_ij>0} F_ij,
some named incident pair i,j balanced. Genuine proof: actual G_i in I_i belongs to one F, then |m_ij|≤|G_i−G_j|+b_ij≤1/3. This uses original full means and residuals only. It is much simpler than enumerating assignments of bins or roots.
An explicit ordered interval cover test: sort nonempty F by lower endpoint; starting from l_i, absorb intervals with lower endpoint≤current reached endpoint, extending reach by max upper. If reach≥u_i, coverage proved. For a particular chain of intervals, enough first lower≤l_i, last upper≥u_i and consecutive cumulative overlap; endpoints inclusive because no-balance is strict. This is O(degree sort), no subset enumeration. Equivalently pairwise comparable positions of forbidden centers mid(I_j) and radii a_ij−width(I_j)/2 can be bounded analytically to force contiguous cover.
The preceding genuine four-root chain example: use i=L, G_L∈[0,.242], j=R box[-.182,0], a_LR=1/3−.044044=.289289333…, so F_LR=[−.2892893…,.1072893…]. For j=A box[.272,.282], a_LA=1/3−.157784=.175549333…, F_LA=[.106450666…,.447549333…]. These overlap because .106450666<.107289333 and cover [0,.242]. Same original named RL or LA balanced, with the exact certified full-weight data from independent finite realization. This reproduces unequal-bin conclusion without choosing bins at all; comparison to old uniform χ remains identical inputs.
## 2. Sound iterative propagation of interval lists
Start each feasible set S_i=I_i. Under hypothetical no balance, replace
 S_i ← S_i \ ∪_{j} [sup S_j−a_ij, inf S_j+a_ij]
for nonempty forbidden intervals and a_ij>0. For any actual possible G_j∈S_j, every x in removed interval still within a_ij of it. Thus by induction actual G_i must remain in every S_i at every iteration; any empty set contradicts no balance. S_i finite union of intervals after each finite pass, can use inf/sup even if endpoints open (closed forbidden safe as distance≤a). Shrinking S_j holes without shrinking hull may not improve i, but shrinking extrema enlarges forbidden interval. No assertion completeness or finite convergence; every finite successful empty-list deduction is rigorous and interval operations explicit. Can also stop and apply the next capacity test to remaining lists. For any pair of candidate bins, if maximum absolute separation of their actual intersection pieces is ≤a_ij, those two assignments conflict; optional propagation removes a candidate piece when every possible piece for another fixed vertex conflicts, not when merely one does. No local comparison path.
## 3. Ordered interval-list capacity (general unequal bins)
Take a finite ordered cover/partition by actual potential-axis intervals J_1,…,J_s, each width w_k, covering all certified boxes. Assign each actual G_i its unique bin (half-open with last endpoint convention). Initial list L_i={k:I_i∩J_k nonempty}, consecutive ordered positions for convex boxes (propagated sets may leave nonconsecutive lists). In bin k put actual conflict edge ij if a_ij≥w_k; stronger safe edge if sup |x−y| over x∈I_i∩J_k,y∈I_j∩J_k ≤a_ij. Every actual in-bin root set must be independent in this graph under no balance.
For any consecutive index block [p,q] let V_pq={i:L_i⊆[p,q]}, true forced occupants. For each bin k∈[p,q], take any certified integer upper c_k on size of independent subset of candidate roots in bin (or restricted to V_pq for stronger test). A clique cover of its candidate conflict graph by c_k cliques is a simple sufficient certificate: each independent subset at most one per clique; overlapping cover allowed, no omitted vertex. Then no balance necessarily |V_pq|≤Σ_{k=p}^q c_k. Strict violation yields an actual balanced pair. Checking all consecutive blocks O(s²) and actual root interval endpoints, no exponential root assignment enumeration. For actual convex boxes and fixed scalar bin capacities, these consecutive Hall inequalities are ALSO sufficient for the relaxed assignment problem ignoring extra pair conflicts: general Hall condition for capacitated bipartite matching, any root subset's union of consecutive lists decomposes into disjoint maximal consecutive blocks, each root's whole list lies in one block; if a Hall violation some block violates the displayed inequality. Sufficiency is only for relaxed capacity assignment, not no-balance feasibility. For nonconsecutive propagated lists, the inequalities remain sufficient contradiction tests but no longer guaranteed complete relaxed Hall.
Weighted version: choose fixed nonnegative root weights λ_i. If for bin k candidate conflict graph there is a family of real cliques Q with nonnegative coefficients c_Q such that Σ_{Q∋i} c_Q≥λ_i for every candidate i, then any independent subset has λ mass≤Σ_Q c_Q. Thus any consecutive forced block with Σ_{i∈V_pq}λ_i>Σ_{k=p}^q Σ_Q c_{k,Q} gives contradiction. This is a fractional clique-cover capacity certificate (fixed graph inequalities, not actual probability mixing). Unit λ and clique partition special case. No need compute maximum independent set exactly.
Earlier two-bin example also has elementary capacity certificate on roots {R,L,A}: bin0 candidates R,L form clique (a_RL>.289), bin1 L,A form clique (a_LA>.1755), total capacity2<3 forced roots; B unnecessary. Unlike uniform χ, each bin uses its own actual width and conflict graph. 
These are distinct complement mechanisms: one-root forbidden-cover exploits actual neighbor boxes, interval-list capacity exploits many forced occupants and bin-specific conflicts. If neither passes, not evidence of no balance; add sharper real residual/potential bounds or other mechanisms.
## 4. Abstract two-round strict propagation example, not a real poset claim
Use four abstract potential boxes A={0}, B=[0,.20], C=[.10,.30], D={.30}. Only chain pairs AB,BC,CD have positive separation allowance a=.11; all other pairs take a=0 (equivalently b≥1/3, ignored). These are abstract box/edge constraints, NOT claimed as certified Hodge/Gamma data from an actual poset. Apply synchronous passes of forbidden-interval update §2.
Pass1: B excludes [-.11,.11] from A and [.19,.21] from C, so B=(.11,.19). C excludes [.09,.11] from B and [.19,.41] from D, so C=(.11,.19). A unchanged (B forbids [.09,.11]); D unchanged (C forbids [.19,.21]). Every list remains nonempty, and no initial single-root cover contradiction occurs. Pass2: the updated B,C hull extrema .11,.19 give mutual forbidden interval [.19−.11,.11+.11]=[.08,.22], covering both remaining lists. Thus empty B/C and contradiction only after genuine first shrink. No manually chosen bins. All intervals exact terminating decimals and closed removal justified by strict no-balance constraint. One can use open list endpoints without any unsafe endpoint claim.

## 5. Exact scope of contiguous Hall equivalence
For the relaxed assignment of roots to bins with fixed scalar nonnegative INTEGER capacities c_k (ignoring all further conflicts once capacities imposed), each convex initial list is a nonempty consecutive set of bin indices. Necessity of |V_pq|≤Σ_{k=p}^q c_k for every interval [p,q] obvious: those roots have no available slots outside. Sufficiency by ordinary capacitated Hall (replace bin k by c_k distinguishable slots). For any root subset R, its union of allowable indices decomposes into disjoint maximal contiguous blocks. Since each individual root list is consecutive, each root of R belongs wholly to one component. If |R| exceeds total slot capacity in this union, pigeonhole gives a component whose corresponding R roots exceed its capacity, and those roots all lie in V_pq, violating a contiguous test. If no such violations, every Hall subset inequality holds and a relaxed matching exists. This argument does NOT provide an assignment that avoids actual pair conflicts within/across bins: clique cover capacities only bound possible occupancy, and other incompatibilities can remain. After propagation splits lists into nonconsecutive sets, interval-block Hall remains necessary for any actual matching and useful for contradiction, but sufficiency proof no longer holds. Fractional clique-cover weighted certificates are sufficient contradiction tests only, not this exact integer matching equivalence.



## Continuous heterogeneous potential packing and forced original-order paths
Companion to the preceding forbidden-cover and interval-list capacity theorem. Actual full-law potential boxes I_i=[l_i,u_i], actual signed skew m_ij=G_i−G_j+E R_ij, true certified |E R_ij|≤b_ij. Under no balanced pair, |m_ij|>1/3 and thus |G_i−G_j|>a_ij:=1/3−b_ij for positive a. No local comparison choices or new D9 count.
## 1. Continuous heterogeneous radii capacity (no bins)
Fix any actual subset F of roots, |F|≥2, and nonnegative radii ρ_i satisfying ρ_i+ρ_j≤a_ij for every distinct i,j∈F. No balance implies |G_i−G_j|>ρ_i+ρ_j, so the closed segments [G_i−ρ_i,G_i+ρ_i] are pairwise disjoint with strictly positive gaps in their actual sorted order, even if some radii zero. They lie within their own inflated certified boxes [l_i−ρ_i,u_i+ρ_i]. Thus necessarily
 2 Σ_{i∈F}ρ_i < max_{i∈F}(u_i+ρ_i) − min_{i∈F}(l_i−ρ_i).
Violation including equality forces an original balanced pair among F; strictness from at least two distinct intervals and strict inter-segment gap. More generally for any real interval [L,U] containing the inflated boxes of candidate roots, sum lengths of all those segments <U−L for ≥2 roots. Checking all distinct pairs of inflated box endpoints suffices for this containment-based capacity test (choose all contained roots, lengths nonnegative; tightening to their hull only strengthens). No enumeration of root subsets/linear orders or explicit bin partition. This is continuous interval-list capacity; not asserted complete for nonpreemptive interval placement.
An elementary structural choice from actual Hodge α_i bounds: b_ij≤α_iα_j. For any subset with α_i≤1/√3, choose ρ_i=1/6−α_i²/2≥0. Then ρ_i+ρ_j=1/3−(α_i²+α_j²)/2≤1/3−α_iα_j≤1/3−b_ij. Hence sufficient
 Σ_{i∈F}(1/3−α_i²) ≥ max_i[u_i+(1/6−α_i²/2)]−min_i[l_i−(1/6−α_i²/2)].
Each actual root contributes its OWN residual radius, rather than charging all by largest α. If only symmetric box |G_i|≤M known, coarser sufficient Σ_i(1/3−α_i²)≥2M+1/3; one may take M=max α_i when |g|≤δ and α_i≥sqrt Eδ². Pair-specific certified caps b_ij can permit larger radii via explicit nonnegative feasible choices, no optimization needed; if desired linear inequalities ρ_i+ρ_j≤a_ij define convex feasibility. Do not apply this radius construction to roots with α>1/√3 by truncating negative radii (that can violate pair inequalities); instead use eligible subset or directly certified feasible radii.
Uniform special case all ρ constant recovers ordinary packing of separated potential points; heterogeneous geometry uses each root's own residual radius. Section 3 gives a genuine positive same-input example.
## 2. Original strong-order directed difference constraints
If no balanced pair, the signs of actual original comparisons form a transitive tournament: an oriented 3-cycle would have three probabilities>2/3 with sum>2, but each actual linear extension realizes at most two cycle edges. Hence global original strong order fixed, not per-word.
For actual strong direction i→j, m_ij>1/3 implies G_i−G_j>a_ij=1/3−b_ij (even if a_ij≤0). If u_i−l_j≤a_ij, that direction impossible, so reverse j→i forced under no balance. If both directions impossible, direct pair balanced. This supplies forced orientations solely from true global boxes and certified residuals, or from any independently proved original strong-direction restriction. Each forced directed edge i→j carries weight a_ij. Any forced directed path gives G_start−G_end>sum of edge weights, so if max possible u_start−l_end≤sum, contradiction. A forced orientation cycle also impossible by transitivity (even if edge weight sum negative). Longest-path bounds on the forced DAG compute these contradictions without enumerating total orders. Add every forced transitive chord i→k and its own certified a_ik (not merely sum path). 
One may tighten I_i by G_i>G_j+a_ij ⇒ l_i≥ l_j+a_ij and u_j≤u_i−a_ij (use conservative weak intervals if desired), then repeat force-orientation and forbidden interval cover as sound propagation. A cycle, empty interval, or exact longest-path violation is sufficient. No assertion this fully decides global unbalanced feasibility; orientations inferred only when one direction ruled out by rigorous box/structure bounds, not picked after actual exterior geometry.
This is complementary to unordered Hall and forbidden-cover tests, especially if actual structural order restrictions independently force edges whose residual allowances vary. All constraints operate on same original full means.
## 3. Actual finite-chain example where heterogeneous radii beat uniform χ with same boxes/caps
Use four actual incomparable roots R,L,A,B and exterior chain, true common core rank N=494100 (81 and 61 divide N). In normalized gap-rank units core [0,1], protrusion left/right pairs R=(0,19/81), L=(19/81,0), A=(19/61,20/61), B=(20/61,19/61). All endpoints integer after scaling by N, exterior chain every interior integer boundary between outer sentinels. Real predecessor prefixes/successor suffixes give true windows; all intersect common core, distinct actual roots incomparable, single true exterior word. Base tail ratios R/L=.19,A/B=.39; base signed g values −.19,+.19,−.01,+.01. Full all-four volume tilt positive degree4 monomial Dirichlet mixture, exactly as audited Earlier example, so sqrt Eδ² ≤ base+5/N, signed mean error≤8/N. Choose intentionally coarse but genuine full-law inputs α_R=α_L=.2, α_A=α_B=.4, symmetric boxes I_R=I_L=[−.2,.2], I_A=I_B=[−.3,.3] (all valid; no need stronger one-sided sign or narrow A/B boxes).
Uniform χ with same caps b_ij=α_iα_j: first edge RL at β=.04 ⇒ any χ2 edge subset span≥.4>1/3−.04. At β=.08 cross edges enter K4 minus AB ⇒ χ3 subsets include two small roots and one large, span .6>2(1/3−.08); χ2 edge subsets span≥.4>1/3−.08. At β=.16 complete K4 ⇒ χ4 full span .6>3(1/3−.16), χ3 triples span .6>2(1/3−.16), χ2 edge subsets span≥.4>1/3−.16. Empty graph guard before .04. Thus every valid uniform threshold/subset fails with these exact input boxes.
But heterogeneous radii ρ_R=ρ_L=1/6−.04/2=11/75, ρ_A=ρ_B=1/6−.16/2=13/150. Total segment length 4(11/75+13/150)=14/15. Inflated box hull determined by A/B: ±(3/10+13/150)=±29/75, span58/75. Since 14/15=70/75>58/75, continuous actual radius capacity contradicts no balance on the four ORIGINAL roots. This is a genuine full-law example, not synthetic parameter data and not D9. Tighter alternative boxes/residuals might permit an old test; comparison only with these same certified coarse inputs.
## 4. Continuous capacity as a fractional edge-cover dual (optional structural function)
Fix an actual root subset F, |F|≥2, and containing interval [L,U] for their original potential boxes. Let c_i=min(l_i−L,U−u_i)≥0 be available inflation before leaving interval. Require a_ij≥0 on all selected pairs (otherwise this radius method cannot apply to that pair without sharper bounds). Maximize total feasible radii:
 R(F;L,U)=max Σ_i ρ_i, subject 0≤ρ_i≤c_i, ρ_i+ρ_j≤a_ij for every selected pair.
Any explicit feasible radii with 2Σρ_i≥U−L certify balanced pair. The primal is a finite-dimensional linear **optimization description**, not a score enumeration; no optimization needed for explicit radii. Under no balance compact feasible set has maximizing radii, and actual packed intervals are strictly separated, hence 2R<U−L. By ordinary LP duality, equivalently the same true residual graph must admit fractional cover variables x_i≥0,y_ij≥0 with x_i+Σ_{j≠i} y_ij≥1 and cost Σ_i c_i x_i+Σ_{i<j}a_ij y_ij <(U−L)/2. Here boundary x_i covers a single root, edge y_ij covers both endpoints. This is a **necessary weighted graph cover budget** in no balance, complementary to the support-column minimum cut flow. If a direct graph bound proves every such cover costs at least half span, contradiction. All coefficients are real full-law box and residual estimates. Restricting to root subsets/interval choices is fixed numerical verification, no selected local exterior comparison. A simpler feasible construction ρ_i=min(c_i, (1/2)min_{j≠i}a_ij) works whenever all allowances nonnegative; the earlier α_i quadratic radii can be clipped by c_i similarly.


## Pair-specific shared-tail and exclusive-tail Hodge residuals

General actual antichain full-volume conditional gap law with positive common core of selected roots (may be chosen S inside A). Fixed original pair i,j, fixed genuine exterior word. This is a refinement of the common-window fixed-path residual numerator, using true pair-specific overlap rather than total tails relative to global core. 
### 1. Exact pointwise algebra
Let W common core length, A_i,B_i actual left/right protrusion lengths. Set L=min(A_i,A_j),R=min(B_i,B_j), H=W+L+R actual PAIR common intersection. Write a_i=A_i−L,b_i=B_i−R and same for j; t_i=a_i+b_i,t_j=a_j+b_j. The exclusive regions are actual disjoint gap segments. At most one of a_i,a_j and at most one of b_i,b_j nonzero. V_i=H+t_i,V_j=H+t_j. The common-window fixed-path identity gives residual numerator
 B_i A_j−A_i B_j+L(A_i−A_j)−R(B_i−B_j)
 =(L−R)(t_i−t_j)+b_i a_j−a_i b_j.
If one window nested in the other, one t=0 and exclusive cross term0. If crossed, each has opposite exclusive side and cross term η t_i t_j, η∈{−1,+1} fixed by true orientation of their cap endpoints in this word. Define γ=(L−R)/H and ε_i=t_i/V_i,ε_j=t_j/V_j. Since H(t_i−t_j)/(V_iV_j)=ε_i−ε_j, exact signed formula
 R_ij = γ(ε_i−ε_j)+η ε_i ε_j
(with η0 for nested or equal). Thus shared signed tail asymmetry and EXCLUSIVE relative sizes determine residual, not total δ_iδ_j. This is algebra of actual lengths, not replacing original global Hodge potentials or choosing comparisons after word.
For crossed pair whose i window extends left and j right, direct true skew m_ij=1−H²/(V_iV_j), always nonnegative; reverse orientation negative. For nested i outer, j inner, m_ij=(a_i−b_i)/V_i, since conditional on i inside H both uniforms on H, while outside left/right contributes ±1. These formulas give further direct pair exits; residual formula useful along fixed global Hodge paths where G terms telescope across many pairs.
### 2. Exact same original full Gamma monomial components
Cancel V_iV_j in original full ∏_{a∈A}V_a weighted residual numerator, and expand all OTHER actual root volume factors (positive coefficients, real supported elementary gaps). Group actual disjoint common H, its signed subsegments L,R, and exclusive segments t_i,t_j. Base independent Γ sums (or same true Dirichlet homogeneous degree cancellation); condition on normalized proportions inside relevant segments if needed. Each positive monomial component adds nonnegative integer marks in actual supports. Let shapes h',k_i',k_j', l',r'; shared signed shape s'=l'−r'. Because common and exclusive segments independent in this component, exact expected residual numerator is
 s'(k_i'−k_j')+η k_i' k_j'.
Exact same-component denominator E[V_iV_j]=(h'+k_i')(h'+k_j')+h' (actual shared covariance). Thus the original full conditional signed E R_ij is denominator-weighted positive mixture of these rational numbers; no ratio of unrelated means or posterior independence assumption. Equal/empty exclusive segments shape0 deterministic. 
For crossed pair direct signed skew magnitude in same mixture is
 [h'(k_i'+k_j')+k_i'k_j']/[(h'+k_i')(h'+k_j')+h'];
for nested i outer, j inner, if signed exclusive shape s_ex'=left extra−right extra, exact same component direct skew=s_ex'/(h'+k_i'+1). These follow by original V_iV_j cancellation: crossed numerator H(t_i+t_j)+t_it_j; nested H(a_i−b_i).
A convenient conservative residual bound from actual support geometry: if h'≥H0, |s'|≤S0, |k_i'−k_j'|≤D0, k_i'≤K_i,k_j'≤K_j, and base exclusive ranks k_i,k_j (lower), then each rational |residual|≤[S0 D0+K_i K_j]/[(H0+k_i)(H0+k_j)+H0]. Bounds on additional shapes can count actual other windows touching each relevant segment; marks total at most |A|−2 and no unsupported shape increment. Shared-core big, near-equal exclusive ranks or symmetric shared tails can all improve this over δ_iδ_j. For nested one exclusive0 exact residual ratio= (s'/h')·k_i'/(h'+k_i'+1), no area term. These are sufficient structural bounds, not simultaneous optimization claim. For global pair residual/potential bound, take uniform or true weighted average over all actual words with same fixed pair. 
### 3. Real mixed-window example with huge shared tails and tiny residual
Actual exterior chain integer boundaries from −(N+1) to N+2 (outer sentinels), core [0,1] one actual gap. Three incomparable roots A={p,q,c}: c window [0,1], p window [−(N+1),N+1], q window [−N,N+2], N≥1 integer. Every root true predecessor prefix/successor suffix. All windows overlap core and no exterior path forces root comparison. Every exterior chain label comparable to c (at/below0 or at/above1), so width exactly3 (any antichain using chain has at most two roots), true root support sets all distinct. Actual p,q have large shared left/right protrusions N each relative to global core and one extra left/right respectively; their pair intersection rank h=2N+1, exclusive ranks1 each, shared signed lower−upper tails0. True full original weight V_p V_q W (c factor). After cancellation, only c's W mark in actual pair core, h'=2N+2, k_p'=k_q'=1, s'=0. Thus exact full residual R_pq=−1/[(h'+1)^2+h'] and direct skew 
 m_pq=(2h'+1)/[(h'+1)^2+h'].
 For N≥1 h'≥4, inequality m≤1/3 iff h'^2−3h'−2≥0, true at4 and increasing. Hence fixed original p,q balanced, even as global-tail ratios δ_p,δ_q tend1 and generic δ_pδ_q cap becomes vacuous. This is a true mixed-window pair (both protrusions positive), no pure same-side assumption. Other equalities or methods might also solve example; demonstrates pair-common residual geometry, not exclusive novelty. Actual Δ grows with N and this is not D9. No source count.

## From private omissions to genuine Hodge tail ranks: support-boundary witnesses

Direct bridge between support-column/private-budget mechanisms and original-law Hodge/Gamma. Conditional theorem for arbitrary width and degree; not a blanket degree theorem. 
Fix actual antichain A (maximum if invoking degree budgets), fixed subgroup S⊆A, and actual exterior E=P\A. Let C⊆E be a real common omitted set for S (every member incomparable with all C), and each i∈S has at most d_i actual missed exterior names in E\C. Other A\S would be common omitted if deleting only S, but here keep full A as independent-window integration, so no added gap rank. Assume in EVERY genuine exterior word of E, the selected S windows have positive common core W_S (not necessarily full A core), with rank u≥u0≥1. Actual full original law always weighted by ∏ of all A windows, including mixed/outside S.
### 1. Boundary witness lemma: common omitted labels enter protrusion only through genuine exterior incomparability
In a true exterior word, let f be the latest actual lower cap among S (left endpoint of S-core), g earliest actual upper cap (right endpoint); each genuine cap is an actual support label of some selected root, or boundary sentinel. For i∈S, every actual left protrusion gap unit counts an exterior name strictly after i's own lower cap through f inclusive; every right unit counts an exterior name from g inclusive to strictly before i's own upper cap. These are real interior labels of i's window, hence incomparable with i. Sentinels create no omitted label. The two sets disjoint. Units corresponding to actual names outside C total≤d_i. 
If a common-omitted z∈C appears in left protrusion, it is strictly before f (f supports some j∈S so not in C). If z<f in P, then z<j by actual f<j, contradiction to common omission; if f<z then cannot occur before f in real exterior order. Hence z∥f. Right dual: common z in right protrusion strictly after actual g>j, and comparability with g would either force j<z or contradict word. Thus total actual tail rank
 k_i(word) ≤ d_i + |C∩I_E(f)| + |C∩I_E(g)|,
using zero term for sentinel. This is a true graph witness budget, not pretending common missed names cannot be interleaved. Define ν^- = max_{actual lower support v of some S}|C∩I_E(v)|, ν^+ dual actual upper supporters, max0 for empty sets. Uniform κ_i=d_i+ν^-+ν^+ bounds tail rank across EVERY true word. If C has no actual incomparability edges to S's support union, κ_i=d_i even if |C| enormous, because common omitted names cannot protrude beyond selected common core. They may enlarge its true rank or be elsewhere; no automatic core enlargement claimed. 
This bridges private support and Hodge: low private width alone doesn't control protrusion if shared missing labels interleave, but any such effect demands actual exterior witness edges at the two support caps. Actual external degree quotas can further bound ν; source structure must prove them.
### 2. Original full Gamma bound even when outside A roots do not contain S-core
Fix one genuine exterior word and root i in S. Actual base common-core gap shape u and combined tail shape k_i≤κ_i. Let p be count of actual A windows wholly contained in W_S (including any S centers; count each actual label once), and q_i count of actual A windows whose support contains any elementary gap in i's protrusion (including i if nonzero), disjoint from those p. Full original ∏ V_j positive monomial expansion over actual unit Dirichlet gaps, every actual window factor chooses exactly one true supported gap, so in any positive mixture component core shape U'≥u+p, tail T'≤k_i+q_i. Others may add to core or outside, never reduce. This remains valid if outside roots' windows do not contain S-core; no monotone-tilt hypothesis required. Thus exact true component moments δ_i=Ttail/V_i satisfy Eδ_i=T'/(U'+T'), Eδ_i²=T'(T'+1)/[(U'+T')(U'+T'+1)]. Both increasing in tail, decreasing in core, giving uniform full-law bounds
 μ_i=(κ_i+q_i)/(u+p+κ_i+q_i),
 α_i²=(κ_i+q_i)(κ_i+q_i+1)/[(u+p+κ_i+q_i)(u+p+κ_i+q_i+1)]
(or α_i=0 if actual no tail). For uniform across words use proven q_i upper Q_i and u+p lower U0 (safe Q_i≤|A|), same monotonic. Mixture normalization positive, so actual means/moments bounded. Actual g_i signed mean |E g_i|≤μ_i. Pair residual identity for a shared true core on selected common window gives |E R_ij|≤α_iα_j after averaging all actual words, even if core S differs from other roots' windows. 
Hence the true column/private budget and actual boundary witness graph can feed directly into Hodge interval/radii/forbidden-cover functions. E.g. for fixed pair, crude |m_ij|≤μ_i+μ_j+α_iα_j≤1/3 sufficient; for larger fixed S use actual potential boxes/radii. If private theorem T(d) too large for |S|, true small ν and large core can still force balance; conversely if witness interleaving large or core tiny, private T theorem independent of these geometric penalties. No local pair selection or original law reduction.
### 3. Concrete true pair where large shared omissions harmless, private threshold alone insufficient
Actual A={p,q,r}, exterior one chain l1<l2<C_1<…<C_M<u1<u2 with M≥14. Root p no exterior predecessors, true successors u1,u2; q predecessors l1,l2, no exterior successors; r predecessors l1,l2 and every C, successors u1,u2. A roots distinct and mutually incomparable because all windows overlap real gap after C_M before u1. Width exactly3: any exterior antichain≤1 since chain; each exterior label incomparable to at most2 A roots, and A has3. Actual degrees p,q=M+4, r2, exterior ≤2 misses, so Δ=M+4 arbitrary. S={p,q}, actual common omissions C_1..C_M, private misses d_p=d_q=2 (p l1,l2, q u1,u2); private-omission threshold T(2)=11 not met by subgroup size2. Opposite supports differ, not same-side rotation guard. Exterior chain has ν^-=ν^+=0. S-core from actual l2 to u1 rank M+1; p left tail rank2, q right tail rank2. Full actual r window entirely contained in S-core, q_i=1 for each tail (only respective p or q factor touches it). Hence true Eδ_p,Eδ_q≤3/(M+5) by u=M+1,p(center-contained count)=1,κ+q=3. For opposite pure tails actual m_pq=δ_p+δ_q−δ_pδ_q≥0 coordinatewise, full expectation≤6/(M+5)≤1/3 for M≥13 (given M≥14). Thus original FIXED pair p,q balanced, with true full A weight and arbitrarily large degree. This example illustrates geometry exit when small private spectral threshold not automatically triggered by subgroup size; not claim other methods fail. All roots have distinct support sets, no twins among roots. No extrapolation to all posets.


## Partial-neutral fork: dominant upper support and rooted terminal paths

Companion to previous two-extra-floor / dual terminal note. Use the actual partial-neutral fork module introduced above x,y,u,z,U,V,w; Q=V∪{w}, C=V\U_Q(w), S=U_Q(w). All original fixed probabilities, and common actual exterior if not whole P. No arbitrary upper-support comparison or induced law replacement.

### Antichain omission theorem (all Δ)

Assume C is a nonempty actual antichain, and there exists an actual a∈C with FULL strict successor inclusion U(c)⊆U(a) for EVERY c∈C. This is a genuine support dominator, not simply largest cardinality. It is automatic if S a true chain, since all C successor sets are tails of S, plus identical exterior upper. Let I=S\U(a). Assume I empty or a true chain s1<...<sp with every S\I actually above sp. This permits arbitrary internal upper tail S\I. Then the original P has a balanced pair, no degree bound.

Full D(w)={x,y}+common exterior lower; D(a)={x,y,z}+common exterior lower, since C antichain, no S→C and no opposite arm predecessor. Full U(a)⊆U(w) because C antichain and all genuine a successors inside module lie in S. Thus conditional w floor≤a floor and w cap≤a cap; monotone uniform intervals give P(w<a)≥1/2 in original full mixture. (w∥a actual.) No-balanced forces w→a strong.

If I empty, actual U(a)=U(w) (all S), D(a)=D(w)∪{z}, z∥w. Prior exact partial tilt δ=P(w<z) always <2/3, so absence balance means δ<1/3, z→w strong. Exact affine identity P(w<a)=1−P(z<w)/2 gives balance. This uses the correct original δ, not a V/Q local comparison.

Else I nonempty. It is actual ideal within S (predecessor of an a-nonsuccessor cannot be a-successor). No C name is predecessor of any I name: if c<s_j then s_j∈U(c)⊆U(a), contradiction. Hence for s1, FULL D(s1)\D(a) has unique maximal w (other S predecessors none, common x,y,z, exterior); for s_j,j≥2 the extra lower unique max s_{j−1} (w below all S, earlier I chain, no C support). Every s_j has FULL U(s_j)⊇U(a), since every actual S successor of a above sp≥s_j, and exterior upper common. By previous one-sided lower floor lemma, P(s1<a)≥P(w<a)/2>1/3, then P(s_j<a)≥P(s_{j−1}<a)/2>1/3. No-balanced forces original fixed s_j→a strong all the way.

At terminal U(sp)=U(a) actual: if an S label above sp not above a, it belongs I and contradicts top sp; reverse inclusion by guard. No C successor of S, other module names not successors, exterior upper common. FULL D(sp)=D(a)∪E where unique maximal E is prev=s_{p−1} (or w if p1). That prev→a strong already. Thus exact same-upper affine identity P(a<sp)=1−P(prev<a)/2 balances. This gives C antichain and S chain all degrees, including two actual incomparable omissions. If C supports not nested and no actual dominator, do not apply this theorem.

### Rooted path relaxation of I-chain guards

Both antichain theorem above and previous C-chain dual-terminal theorem work if I is not chain but contains an actual fixed chain s1<...<sp with:
- s1 actual minimal in I.
- each later s_j has unique actual maximal strict predecessor inside I equal s_{j−1} (so every other I predecessor below it; this is a no-merge path).
- sp actual maximal in I; EVERY S\I actual above sp.
- appropriate original first comparison as below.
Then all S predecessors of each path label lie I (ideal), so the exact unique-extra-floor condition remains. U(path label)⊇U(a*) and U(sp)=U(a*) exactly as before: no I name above maximal sp, upper tail common. Other I branches need not lie on path. For antichain C, a*=dominant a and no C predecessors in I, so any such s1 starts with w-extra-floor donor; no unique S minimum required. All forward propagation and terminal affine unchanged.

For C-chain, a*=a_d terminal actual C, and extra C predecessors of path names (if any) all belong D(a_d) by chain and I inc. If s1 unique actual S minimum, previous weighted deletion-start proof applies (when a1<s1 low-q tilt closes; otherwise s1∥all C as prior). More generally need actual P(s1<a_d)≥1/3; if not already balanced, this gives strong start. Forward lower propagation along path then sp→a_d strong. Reverse along true C chain unchanged: actual U(sp)=U(a_d); first C name incomparable sp has D subset and earlier/equal cap, then subsequent unique-extra predecessor lower bound gives all C inc names→sp, contradiction terminal. No assumption that every nonchain I contains such path.

### Optional true prefix moment to start one of two paths

For C-chain case, suppose S has exactly two actual minima, BOTH in I and each supporting some fixed actual rooted path as above to its own maximal terminal with required common upper tail. Let e=E_V i, i genuine initial C run, d=|C|. Full original V-word weight h(i)=1+κ+i as signed. The probability all C before first S is (1+κ+d)P_V(i=d)/(1+κ+e) ≤(1+κ+d)e/[d(1+κ+e)] by nonnegative i moment. If
e≤d(1+κ)/(3(1+κ)+2d),
this is≤1/3. Therefore probability at least one S minimum before a_d at least2/3 (first S letter always actual minimum), so sum of the two fixed comparison probabilities ≥2/3. One actual min s1 has P(s1<a_d)≥1/3; either balanced or strong, use its corresponding fixed actual path. Selection is from original whole probabilities, not chart order. If min path starts fail, no automatic theorem. For ≥3 minima this particular union bound does not guarantee fixed start; separate support mechanism needed.

All proof steps genuine conditional actual-coordinate inequalities, no hidden cap equality or uniform induced order assumption. No full Δ or width claim beyond stated guards.



## Fixed four-root path: true common-tail rank guards

### Actual interval and posterior hypotheses
Let an actual antichain of a finite poset contain four fixed named incomparable roots L1,L2,M1,M2 and m further named antichain members. Delete the entire actual antichain and condition on any genuine exterior word. The original order-polytope representation gives independent uniform coordinates for all deleted roots within their actual intervals, conditional on exterior gap coordinates. The unnormalized true exterior gap law is the independent Gamma-gap law weighted by the full product of all those interval lengths. Use actual nonnegative linear sums of unit gaps, or their disjoint aggregated Gamma shapes, not fictitious local windows. The three named comparisons of interest are fixed globally L1→L2→M1→M2; if in hypothetical absence of balance these three original directions are all strong, their total skew strictly exceeds1. We prove a complementary sufficient true-window condition forcing sum≤1. No choice of direction by exterior word.

Assume within each considered genuine word the two actual pure-like L windows are a common interval of length A and its same-upper-endpoint extension to the left by a true length P≥0, in either order relative to the fixed names. Let actual g=shape(A)>0, p0=shape(P)≥0. The original full volume uses A(A+P). A zero extension is constant0, not Gamma shape0. The two M intervals contain the common A interval, and may extend on left or right by actual adjacent gap sums. For the following theorems, at most one of the two actual M intervals has a positive left extension a (and the other has zero). The m further actual interval-length factors V_j are nonnegative sums of genuine gaps, none including ANY constituent gap of P. They may involve part of A or right extensions; may also involve left extensions disjoint from P. Crucially P is independent of their gap constituents and of A and each relevant right tail. P can overlap a: only after the signed lower bound eliminates a do we use independence of P. This common-full-law guard is automatic for additional permanently pure-right windows in the ordinal setup, but is not a generic independence assertion for arbitrary additional roots.

### I. At most one positive right extension
Assume also that at most one of M1,M2 has positive right extension; denote the right extension of M2 by Y2. All actual local choices below are algebraic estimates of one fixed path, not selection of comparisons. Suppose the actual rank of Y2 is at most y (real integer bound). If
p0(y+m) ≤ (g+2)(g+3)
in every genuine exterior word, then the original fixed three-edge skew sum has mean≤1, and these three original strict directions cannot all hold. The parameters may vary wordwise under this same inequality.

Proof. On actual fixed gap lengths the first two fixed skews satisfy
m(L1,L2)+m(L2,M1)≤ P/(A+P)+m(A,M1),
where A in the auxiliary comparison means an independent uniform on the actual common interval. If L2 is shorter this is equality; if longer, the first skew is −P/(A+P), and TV distance of the two nested uniform laws A,A+P is P/(A+P), so bounded ±1 skew expectation changes by at most twice that. Thus the inequality preserves true full volume and original path.
If Y2=0, then m(A,M1)+m(M1,M2)≤0: if M1 has the sole positive left extension, M2=A and exact cancellation holds; if M2 has the sole left extension a and M1 right tail Y1, the two signed skews sum exactly −Aa/[(A+Y1)(A+a)]≤0 by actual shifted-window formula. Includes absent extensions. Hence path≤P/(A+P)<1.
If Y2=Y>0 then Y1=0. If left extension a belongs to M1, actual mixed lengths A+a,A+Y and exact central sum m(A,M1)+m(M1,M2)=AY/[(A+a)(A+Y)]. If a belongs to M2, actual mixed lengths A,A+a+Y and sum=(Y−a)/(A+a+Y)≤Y/(A+a+Y). The exact full focal volume products in these two cases are respectively A(A+P)(A+a)(A+Y) and A²(A+P)(A+a+Y). Multiply one minus the indicated path upper bound by this volume and all actual remaining V_j factors. The true raw signed lower numerators are
A²(∏V_j)(A²+A a+aY−P Y),
A²(∏V_j)(A²+A a−P Y),
respectively. Drop nonnegative a terms. Only now is P absent from all other factors (even if P overlapped a originally); integrate its genuine mean p0, independent from A,Y,V_j. Expand ∏V_j as nonnegative monomials of degree m in actual constituent gaps. Under A² tilt and any such monomial, independent Gamma group A has shape≥g+2, Y shape≤y+m; actual marker constituents within A or Y affect angular proportions independently of the Gamma scale. Thus normalized signed expectation of A²−p0 Y is at least (g+2)(g+3)−p0(y+m)≥0. Terms involving absent gaps vanish. This is the exact true full law, not a comparison of moments under different posteriors. Therefore same fixed path sum≤1 in every actual word and on original true averaging, as asserted.

### II. Nested opposite extensions (same-side exception generalization)
Retain initial guard, and suppose M1=A+a+Y, M2=A+Y+b as actual intervals, where M1 has sole left extension a and M2 has right extension b beyond the common right tail Y (possibly zero). All these actual right sums are disjoint from P; Y,b disjoint from each other. Let their true rank bounds y,z; can vary per word. Then the first path bound as above and exact central signed sum
m(A,M1)+m(M1,M2)=[Y(C+b)+C b]/[(C+a)(C+b)], C=A+Y.
The raw signed threshold of one for the fixed path, after multiplying actual focal volume A(A+P)(C+a)(C+b) and all V_j, is at least
A(∏V_j){C(A²−P Y)−b(AY+P(A+2Y))+Aa(C+b)}.
Drop last nonnegative term and integrate true P mean p0 as before. Under A mark and any degree-m monomial from genuine remaining volume factors, let n,u,v be actual normalized shapes of A,Y,b, respectively. They satisfy n≥g+1, u≤y+m, v≤z+m. Exact normalized remaining signed scalar is
n(n+1)(n+2)+nu(n+1−p0−v)−p0[u(u+1)+vn+2uv].
This identity alone can be reused for sharper true structural rank guards (as in the preceding single-unit-tail proof). A simple conservative width-free sufficient surface follows by writing N=g+1, U=y+m,V=z+m and dropping the nonnegative nu(n+1) term. If
(N+1)(N+2) ≥ U(p0+V)+p0 V + p0 U(U+1+2V)/N,
then for each true mark the signed scalar is nonnegative: the divided lower bound at n≥N is (n+1)(n+2)−[U(p0+V)+p0V]−p0U(U+1+2V)/n, increasing in n. This algebraic surface suffices for the same fixed three-edge skew exclusion. It is intentionally not claimed sharp, and not required in the preceding single-unit-tail regime where actual common upper rank1 and actual extension rank1 allowed the much sharper true joint W² payment. In particular failure of this surface is not a counterexample to balance. Both statements are dimension/degree independent under actual full-product and fixed comparison guards.



## exact geometric transfer of the preceding theorem's path theorem beyond the two-extrema classification (conditional)
The preceding exact five-path algebra is not specific to exact extreme-set types A/B/C. In any genuine ordinal separated exterior with six actual incomparable roots, two permanently pure-left L1,L2 and two permanently pure-right R1,R2 and two genuinely mixed M_L,M_R, assume each root has at most four actual exterior omissions, and that the fixed original strong path L1→L2→M_L→M_R→R1→R2 is present. Let F_L be actual intersection of lower omissions of L1,L2, F_R upper omissions of R1,R2. Suppose |F_L|,|F_R|≤2 and each contains all actual lower maxima, respectively upper minima (hence every actual word its pure-pair common tail rank ℓ,r lies in {1,2}). Suppose M_L omits all of F_L on the lower side, M_R all of F_R on upper side. Then in every genuine exterior word M_L contains the common pure-left window A, M_R the common pure-right B, so the same actual cap representation and exact signed identities the exact clipping identity apply. Pure pairs need not have exactly two true extremum omissions: by nested tails, the shorter tail exactly matches the true tail omitted by intersection F_L/F_R, at least1 and at most2. P/Q excess beyond common has rank≤4−ℓ/4−r. The true full product and actual independent gap groups are unchanged.

For hq extras h=a+(c−Y)_+, rank≤2 still holds without A/B/C exclusivity. If c≤Y then h=a has rank≤3−ℓ≤2 since M_L is genuinely mixed and has at least one actual upper omission, hence at most3 lower omissions. If c>Y, actual mixed lower+upper cap ranks ℓ+a+r+e≤4 by total exterior omission budget, so a+e≤4−ℓ−r≤2. The two pieces a,e are on distinct genuine sides; their joint positive rank is this sum. Dual k same. Allowed overlap h/k remains exactly the shared-Gamma argument in hq. All preceding common-mark proofs and pure Beta estimates are therefore identical, with no dependence on exact support type beyond these true geometric guards. This proves the same fixed five-edge threshold≤5/3 under the stated actual all-word hypotheses . It is a reusable conditional branch for one-extremum or other ordinal shapes. It does not assert the fixed strong order is automatically forced by these hypotheses, or that mixed common-omission inclusion holds in every remaining real shape. 

## rank0 extension of abstract hq five-path theorem (actual center words allowed)
This strengthens the positive common-rank result. Retain the actual six-root ordinal geometry, four genuine permanent pure roots in two groups of two, two genuinely mixed roots, each actual exterior omission budget≤4, and ONE fixed original strong order L1→L2→M_L→M_R→R1→R2. The common pure-pair omission intersections F_L,F_R have size≤2, and M_L lower omissions contain F_L, M_R upper omissions contain F_R. In contrast to hr, do NOT require these intersections to contain all actual extrema. Thus actual common pure tail ranks ℓ,r may be zero, one, or two in any true exterior word; actual center windows may occur. The mixed labels need not be classified as A/B/C and the fixed order is a stated actual guard, not inferred by this theorem.

Because all actual intervals share the ordinal common gap W, the true shorter pure-pair windows A=W+X,B=W+Y have real ranks ℓ,r as above; M_L window contains A and M_R contains B by the actual omission-set inclusions. All the exact the exact central skew identity, TV pure-path bound, preceding pure-ratio upper proof hold for ℓ,r=0 as well (A or B can equal W, positive unit Gamma, a zero tail is constant0). Pure pair means ≤(4−ℓ)/6 and (4−r)/6. We prove central H_mid mean≤1−δ with δ=(4−ℓ−r)/6, extending the preceding theorem's wordwise bound to ranks0. If both ranks positive, the positive common-rank argument already applies. Work below with ℓ=0, r∈{0,1,2}; dual covers r0,ℓ>0. No original path switching among words.

Use c0=min(c,Y),d0=min(d,X)=0, e=(c−Y)_+,f=(d−X)_+=d since X=0. h=a+e,k=b+f as before. The exact clipping terms of ho give a sharper lower reserve than needed at positive ranks:
−R−δ H_LH_R ≥ S0+h[B−δ(B+d0)]+k[A−δ(A+c0)]−δhk+2ab+G(e,b)+G(f,a),
G(z,w)=z²−(z−w)_+²≥0,
S0=W(W+c0+d0)−c0(Y−c0)−d0(X−d0)−δ(A+c0)(B+d0).
Indeed for c>Y the exact c(Y−c)+(c−Y−b)_+²=−Ye−G(e,b); for c≤Y e=0 gives same formula for excess zero. Mirror d term. Include W(e+f), combine with own negative aB,bA exactly as before. Thus the two clipping reserves are true signed terms, not invented losses. Here H_L=A+c0+h,H_R=B+d0+k as actual lengths, so expanding δ product proves the displayed expression.

Expand the actual pure factor A(A+P)B(B+Q) as A^sB^t (s,t∈{1,2}) times actual outside marks from P^ε Q^η, ε,η∈{0,1}. Under each such normalized real mark, common W,Y variables independent of all true outside lower/upper extras; actual outer unit gap groups have shape shifted by at most one mark **on each side**, since P lower, Q upper. The extras a,f are nested real lower extensions beyond X=0, and e,b nested real upper extensions beyond Y. Consequently their differences, when one includes the other, are genuine disjoint Gamma sums independent of the smaller. Any individual such extension has actual rank≤3 by genuine mixedness (at least one true exterior omission on the other side), hence after the sole possible mark on its side its shape≤4. More precise b bound at r=1 (b original rank≤2, shifted shape≤3) and rank h/k bounds used below follow from total real omission budget. If extras on same side overlap, retain shared constituents; opposite lower and upper are independent under these actual mark laws. Write α=E[B−δ(B+d0)], β=E[A−δ(A+c0)] under the one common A^sB^t tilt; the h,k coefficients factor from outside variables because actual gaps disjoint common and extras. All expectations here are normalized moments under each real mark, not combined different tilted laws.

### ℓ=0,r=2 (δ=1/3)
A=W, B=W+Y with Y real rank2. Conditional on B, W/B has true Beta(s+1,2) after W^s B^t tilt, independent of B's total scale. Thus E Y≤E W; also E W²=(s+1)(s+2)E[y1y2]≥6E[y1y2], where y1,y2 are its actual unit constituents (Dirichlet(s+1,1,1) proportions). For S0: if c0=0, S0=W(2W−Y)/3, positive in expectation. If c0=Y, S0=B(2W−Y)/3, same angular bound with extra total B. If partial c0=y1 (rank1), expand 3S0=2W²+Wy1−Wy2−y1²−4y1y2; symmetry and E y1²=2E y1y2 give 3E S0=2E W²−6E y1y2≥0. No separate law.
For extras, h actual rank≤3 (if e>0 then total rank bounds h≤2), k actual rank≤2 by r=2 and genuine mixedness, whether d positive or not. Under degree≤2 outside marks their means u,v≤5,4 respectively. α=(2/3)E B≥2 (B base Gamma shape3, true mark degree s+t≥2); β=(2E W−E c0)/3≥0 since EY≤EW. Because h,k share at most actual constituent gaps, E hk=uv+common shifted shape≤uv+min(u,v)≤u(v+1)≤5u. Hence δ E hk≤5u/3≤α u. Drop nonnegative clipping/ab reserves. Common signed reserve paid.

### ℓ=0,r=1 (δ=1/2)
Y a true unit gap, c0=0 or Y, d0=0. A=W, B=W+Y. Under common W^s B^t tilt angular W/B true Beta(s+1,1); B total shape2+s+t≥4, W angular dominates Y. Then S0= W(W−Y)/2 if c0=0, or B(W−Y)/2 if c0=Y, nonnegative mean by the swap (or angular ratio), even with extra W/B factor (W favors W). α=E B/2≥2, β=(E W−E c0)/2≥0.
Expand hk=ab+af+eb+ef. Nonnegative 2ab reserve pays δ ab pointwise. For same-side nested a,f, if a≤f then G(f,a)=2af−a²≥af, paying δ af. If a>f write a=f+z with genuine disjoint extra z; if f=0 no cost, else their postmark positive shapes F,Z are integers and F+Z=shape(a)≤4 (only one lower marker may affect either). Then
δ E af−E G(f,a)=F(Z−F−1)/2≤1/2,
using E[f²]=F(F+1) and independent actual z, and F+Z≤4. A positive cost requires a>0 with E a≥1; paid by α E a≥2 without using the α E e portion. Dual right term eb: if b≤e, G(e,b)≥eb; if b>e, write b=e+z, shape(b)≤3 because actual right extent b beyond Y rank1 and genuine mixed true opposite omission implies b original rank≤2, plus at most one upper mark. Thus the same residual formula with F+Z≤3 is ≤0, and G(e,b) alone pays δ eb. Remaining ef uses independent opposite genuine side gap sums, E ef=E e E f; E f≤4 (d rank≤3 plus one lower marker), hence δ E ef≤2 E e paid by unused α E e. No double use of α a versus α e. β term nonnegative. Thus central reserve paid even when a/f or e/b overlap.

### ℓ=r=0 (δ=2/3)
A=B=W, c0=d0=0, S0=W²/3. Under common W^{s+t} tilt W shape n=1+s+t≥3; E S0=n(n+1)/3≥4, α=β=E W/3=n/3≥1. Again 2ab pays δ ab. Nested lower a,f and nested upper b,e each shifted full length shape≤4 (actual genuine mixed per-side rank≤3 plus at most one marker on that side). If a≤f, G(f,a)≥af; otherwise write a=f+z independent real difference gap sums, F+Z≤4. Potential signed residual is
δ E af−E G(f,a)=F(2Z−F−1)/3≤4/3,
for actual positive integer F,Z with F+Z≤4; if f=0 cost0, and if residual positive E a=F+Z≥2. Thus α E a≥2 pays. The same argument pays δ eb from G(e,b) and β E b when needed. Remaining opposite ef has independent side sums with shifted means u=E e,v=E f≤4 each. Its deficit after the unused α E e+β E f is at most (2/3)uv−u−v≤8/3 (bilinear expression max over [0,4]^2 attained at a corner). The genuine common S0 payment ≥4 covers it strictly. Every reserve used once; no assumption of independence on nested same-side extensions. This exhausts the actual center-rank zero cases.

Hence central H_mid mean≤1−δ and the pure pair mean sum≤(8−ℓ−r)/6 hold in each real exterior word including centers. The fixed actual five-edge path mean≤5/3 by adding, averaging the original full positive product weights. Thus absence of balance contradicted under initial true geometric + fixed order guard. In particular this is a conditional transfer to ordinal posets with some center words, provided pure-pair common omission sets of size≤2 and the appropriate mixed rows contain them; no automatic fixed-order claim for arbitrary center structures. It also permits the true real ranks of both pure common tails to vary arbitrarily across {0,1,2} from word to word. 

## actual support-set sufficient guard for using center-tolerant ht without assuming named order in advance
Using the center-tolerant five-path theorem, the fixed original path hypothesis can in part be certified by true support rows: in hypothetical no balance, suppose for each genuinely mixed M and each permanently pure-left L the true lower directed difference |L_M \\ L_L|≤1, and for each permanent pure-right R the true upper directed difference |U_M \\ U_R|≤1. Since pure-left upper omissions empty, sharp original rotation bounds reverse M→L≤2/3; dually reverse R→M≤2/3. Hence in actual global strong order both pure-left roots precede both mixed, both mixed precede both pure-right roots. The order within the pure pairs and between mixed is the fixed globally strong one. By same-side true rotation and row budget4, each pure omission intersection F_L,F_R has size≤2 automatically (otherwise each directed difference≤1). Thus if the earlier actual mixed root contains F_L in its lower omissions and the later actual mixed root contains F_R in upper omissions, ht applies. A direction-free sufficient graph test is both mixed roots containing the respective F_L and F_R, though a weaker test can use their true fixed strong order. This uses genuine full support sets only, may hold for any actual mixture of center/no-center words, and is not inferred from one exterior word. It does not claim that these support-difference and containment guards follow from D9 alone.


## Large actual common cores and exact center-tilted shape: degree-independent six-root path transfer

Let a genuine actual antichain contain six fixed named roots L1,L2,M_L,M_R,R1,R2, plus any number m of other actual antichain roots. Condition on each actual exterior word after deleting the entire antichain. Its original weighted law is the product of all actual independent uniform interval lengths against genuine homogeneous Gamma gap law. Require a common actual unit gap W contained in every actual deleted-root interval (e.g. genuine ordinal-separated exterior). For six focal roots require actual left/right geometry:
- common shorter pure-left window A=W+X, with other pure-left window A+P extending only left; common shorter pure-right B=W+Y with other pure-right B+Q extending only right. Either real pure cap order possible relative to fixed names. X,Y,P,Q are genuine contiguous disjoint gap sums on their respective sides, rank0 allowed except W positive.
- actual mixed roots have windows H_L=A+a+c, H_R=B+b+d. a extends A on left, c extends its right endpoint; b extends B on right, d extends its left endpoint. Left/right actual gap sums nested on each side; a,b,c,d may overlap as true intervals dictate. All positive parts and comparisons are of these actual nested lengths, not fictitious cap choices.
- The fixed original path L1→L2→M_L→M_R→R1→R2 is the same globally, never selected by exterior word. The theorem says these five directions cannot all be originally strong when below inequalities hold in every actual word.

## Pure-side ratios
Let g_A,g_B be actual Gamma shapes of A,B and p,q actual ranks of P,Q. For nested uniform pure-left pair, pure score absolute value =P/(A+P). Condition on total A+P and both internal normalized proportions, and on all actual exterior gap coordinates outside it. Initially A/(A+P) Beta(g_A,p). Pair volume A(A+P) adds one true A marker. Every other actual interval contains W and is a contiguous interval: if it touches any constituent of P beyond A on left, its intersection with A is all of A, otherwise P coefficient zero. Thus other volume factors are nondecreasing in A fraction; its mean under full original product tilt is at least (g_A+1)/(g_A+p+1). Therefore pure ratio mean ≤ p/(g_A+p+1) (zero if absent P). Dual right mean ≤q/(g_B+q+1). No restriction on m, and no independent treatment of different true laws. Suppose their sum ≤2/3 in every actual exterior word.

## Central three-edge signed reserve by actual unit-gap swap
Use the same legitimate nested-uniform TV estimate  on each pure pair. Thus actual original path score pointwise ≤ P/(A+P)+Q/(B+Q)+H_mid, where H_mid=m(A,M_L)+m(M_L,M_R)+m(M_R,B) is auxiliary middle estimate with actual fixed-gap uniform distributions on A,B. This does not replace original comparisons or volume factors. Put c0=min(c,Y), d0=min(d,X) (actual nested overlap prefix/suffix). The exact rectangle-clipping identity, valid in every cap order, gives
H_mid=1+R/(H_L H_R),
R=−W(W+c+d)+c(Y−c)+d(X−d)−aB−bA−2ab+(d−X−a)_+²+(c−Y−b)_+².
Here if c>Y then c(Y−c)+(c−Y−b)_+²≤−Y(c−Y)≤0, with dual d. Drop these nonpositive excess terms and other negative a,b terms, also retain only common W and c0,d0 from W(c+d). Thus
R≤−W²−W c0−W d0+c0(Y−c0)+d0(X−d0).
Assume each positive proper partial tail c0<Y (c0>0) misses at most one actual unit gap of Y; dual for d0<X. Zero/full cases give product zero and require no extra condition. If partial c0 and Y−c0=z one genuine unit gap, exchange this actual iid Gamma unit with the true common W unit in raw law, holding all c0 constituent gaps fixed. After cancelling the two actual mixed denominator factors H_L,H_R, the remaining genuine product of all interval lengths still consists of intervals containing W. Under swap W↔z, any factor either contains both (invariant), or contains W only (nondecreasing with the variable at W). There is no factor containing z but missing W by actual common-core hypothesis. Pairing the two raw symmetric realizations therefore gives E[(W−z)c0 * remaining full positive product]≥0. This is an actual same-law covariance by gap transposition. Similarly W d0 pays d0(X−d0). They are distinct signed reserves; if both partial, each inequality uses its own corresponding Wc0 and Wd0 term, no duplicate use. If common core were a sum of several unit gaps included in every interval, one could select any constituent for these swaps and use whole W≥that unit, with other constituents fixed. Thus under original full weighted law, H_mid mean≤1 from exact raw cancellation, strictly if W has positive gap and remaining true weight positive. No shape-rank cutoff or native finite sign table.

Combining the actual pure ratio parameter inequality ≤2/3 with central bound≤1 proves original fixed five-edge path mean≤5/3, contradicting five originally strong comparisons. This is a degree/width-independent sufficient mechanism; fixed comparison path still must be certified on genuine original support sets, not chosen by exterior word.

## Parameter example
Suppose actual exterior omission budget is R≥4 for each root of the focal antichain (e.g. R=Δ−(w−1) for actual maximum antichain width w). If both actual pure common tails have ranks at least R−2 in every exterior word, then each p,q≤2 by true omission budget, while g_A≥1+R−2=R−1, g_B≥R−1. Therefore p/(g_A+p+1)+q/(g_B+q+1)≤4/(R+2)≤2/3. Under above actual near-full/zero opposite partial rank guard, the fixed path closes even as Δ grows. This gives a complementary parameter surface: larger real common tails permit larger absolute degree, rather than an unqualified Δ bound. It is not automatic that every wide degree-large poset has these real support intersections, fixed path, or partial-rank geometry.

## quadratic actual partial-rank budget using core/missing exchanges and true Dirichlet moment
Strengthen hv from common unit gap to genuine contiguous common core W comprising u≥1 actual independent unit gap constituents, all contained in EVERY actual interval of the deleted antichain. More generally only every factor remaining after mixed denominator cancellation needs include entire core, but the full pure-ratio geometry already assumed shared core. Other true intervals may include any outside gap as well; no independence from tail products asserted. All moments below use the SAME remaining positive full product after H_L,H_R cancellation, times the original independent actual Gamma gap law, normalized once if desired. Thus unit core constituent proportions are still uniform Dirichlet conditional on their total W: every remaining volume includes the entire W and depends on its sum, never individual core constituents.

First, for any partial opposite tail C=c0 of rank q with missing part Z=Y−c0 of rank k, both actual disjoint sums outside W, the swap argument hv applies between ANY one real unit core constituent w_i and any one actual missing-unit z_j, with C held fixed. Every remaining interval factor either includes both swapped units or includes w_i only, so paired symmetry of the original iid unit base gives E[C w_i]≥E[C z_j] under the exact same product tilt. Summing all u·k pairs yields
u E[C Z]≤k E[C W].
Thus if k≤u, core payment covers this partial residual entirely. If no positive partial, corresponding residual zero and need no condition.

Second, for ANY actual unit tail constituent z outside core, condition on w_i+z and all other gap coordinates. Before remaining product tilt, w_i/(w_i+z) is uniform(0,1). The true positive product is nondecreasing in w_i under this split (every factor contains w_i, optionally also z). The polynomial w_i²−2w_i z has zero uniform mean and a single crossing from negative to positive (write w_i²−2w_i(T−w_i)=3w_i²−2T w_i). Thus under this exact true conditional tilt its mean is nonnegative, and true mixing preserves E w_i²≥2E w_i z. Sum over core constituents; their true shared Dirichlet angular law gives Σ_i E w_i²=2E W²/(u+1). Consequently for every actual unit z outside core,
E[W z]≤E W²/(u+1).
Summing over q actual constituents of C yields E W C≤q E W²/(u+1), with no assertion of independence of these sums under the remaining full law.

Combining these two real inequalities gives
E[C Z]−E[W C] ≤ q (k−u)_+ E W²/[u(u+1)].
The mirror lower partial D=d0 of rank q′, missed part X−d0 of rank k′ has the identical bound; if no positive partial set its rank-cost contribution to zero. By the preceding exact central R signed lower bound after denominator cancellation, the only potentially positive terms beyond individual partial W-payment are these two. Its genuine common W² negative reserve pays both simultaneously whenever
q (k−u)_+ + q′ (k′−u)_+ ≤ u(u+1).
Thus E R≤0 and central middle mean≤1 under this explicit structural rank-budget inequality. This generalizes the original one-unit partial deficit rule, and permits some missing complement ranks larger than the actual shared core. No separate posterior moments or artificial equalized gaps: both swap and angular computations hold under precisely the same remaining product. With genuine pure ratio sum p/(g_A+p+1)+q_pure/(g_B+q_pure+1)≤2/3 (q_pure denotes actual pure-right extra rank to avoid conflict with partial q), the original fixed five-edge path mean≤5/3. Parameters all actual geometry; they may vary by exterior word under uniform inequalities, with no local choice of original directions. Degree/width independent. 

## Explicit complementary rank surface and true between-word reserve
Let actual exterior omission budget for each focal root be R (any positive integer compatible with the geometry). In each actual word let ℓ,r be real common pure left/right tail ranks, and u≥1 rank of the actual shared core W. Their actual extra pure ranks p≤R−ℓ and q_pure≤R−r. The pure ratio upper is therefore
p/(u+ℓ+p+1)+q_pure/(u+r+q_pure+1)≤(2R−ℓ−r)/(u+R+1).
It is at most2/3 exactly when the linear sufficient condition 3(ℓ+r)+2u+2≥4R holds. For the opposite partial rank contributions in hy, the nonnegative integer ranks q,k sum to r if c0 is a partial upper tail, else cost0; thus q(k−u)_+≤(r−u)_+²/4 by completing the square on the continuous relaxation. Mirror lower contribution ≤(ℓ−u)_+²/4. Hence a simple rank-only sufficient surface is the conjunction
3(ℓ+r)+2u+2 ≥4R,
(ℓ−u)_+²+(r−u)_+² ≤4u(u+1).
This is genuinely degree/width-independent under the original fixed six-name path and actual geometry. Actual partial ranks may satisfy the exact sharper hy cost even if this conservative ellipse fails. A large core u or large common pure tail ranks can pay an increased R; failure of either sufficient bound is not a poset imbalance counterexample.

There is also an exact between-word weighted reserve, not a requirement that each word pass the pointwise surface. For each genuine exterior word ω, let F_ω be the actual remaining product after deleting just the two mixed volume factors H_L,H_R, let M_ω=E[W²F_ω] against the actual raw Gamma law, and Z_ω=E[F_ω H_LH_R] the full original word volume in the same law. Let C_ω=q(k−u)_++q′(k′−u)_+ be exact partial cost from the multi-unit bound (zero when no positive partial), and B_ω the valid same-word pure ratio sum upper. Hy gives true unnormalized center residual ≤M_ω[C_ω−u(u+1)]/[u(u+1)]. Thus a sufficient condition without pointwise surface is
Σ_ω [Z_ω (1+B_ω−5/3) + M_ω(C_ω−u(u+1))/(u(u+1))]≤0.
All summands evaluate the SAME original named path, with actual full-volume word weights (M_ω/Z_ω is genuine W²/(H_LH_R) posterior moment), so negative good-word reserve can compensate a bad word. This is not yet a bound on that sum for arbitrary support graphs; it states the exact available common-weight inequality for future structural donor or rank-spectrum arguments.

Scope caution: a true maximum antichain with ordinal-separated exterior has a single common gap (u=1), because any intervening actual exterior label incomparable to every selected root would enlarge the antichain. The multi-unit shared core parameter u applies to genuine focal/nonmaximum antichains or other real common-window/module geometries satisfying the stated full-product guard; do not infer that u grows automatically from Δ in the maximum-antichain reduction. All u=1 transfers remain valid there.

## effective core shape from actual additional center roots (maximum-antichain compatible)
The true maximum-antichain caution u=1 does not prevent the same quantitative mechanism when there are genuine additional center roots. Suppose among the actual deleted antichain **outside the six focal path labels** there are p_center actual roots whose windows equal exactly the common core W in a given genuine exterior word. Their actual volume factors multiply to W^{p_center}. Starting from real W~Gamma(u), absorb this exact homogeneous factor into Gamma(U), U=u+p_center: the unnormalized Gamma integral gains its original positive constant (u)_{p_center}, which must be retained in each word's original mass. This is an identity of measures, not deleting a real root from its contribution. Remaining actual interval factors depend on W's total length and all contain it as before. Since U integer, express this true Gamma(U) as the sum of U independent unit Gamma auxiliary constituents. These are not fictitious exterior labels or extra windows; they are an exact integral representation of the homogeneous center-weighted measure. Every remaining interval includes the entire sum, so unit-core transposition with a real missing tail gap and the true conditional angular Dirichlet moment used in hy apply verbatim to these independent unit variables. No original-volume factor is reused: only actual *additional* center roots outside the six focal labels are absorbed here, and removed from the remaining product precisely once. The focal pure-pair factors and both focal mixed factors remain exactly as in the preceding large-core. In particular the original full weighted path and pure ratio proof now use real effective shapes g_A=U+ℓ,g_B=U+r. If p_center differs among genuine words, the constants and actual full word weights are retained, and the same original fixed comparison path is estimated wordwise.

Thus all the preceding large-core surfaces hold with U as this exact center-tilted core shape, including
3(ℓ+r)+2U+2 ≥4R,
(ℓ−U)_+²+(r−U)_+²≤4U(U+1),
or the sharper actual partial-rank inequality. This gives a concrete transfer to wider true maximum antichains with actual extra common center windows even though their physical core gap count u=1: additional genuine center factors increase shared Gamma shape, not actual gap count or exterior omission count. The distinction is essential. No claim that enough centers are forced in arbitrary posets; this is the effective-core complementary parameter guard under the same actual fixed path.



## Actual support-only core surface, terminal-ideal mass and between-word fixed-path donor

### exact additional center count and support-only sufficient surface
In the genuine ordinal-separated exterior with an actual focal six-root fixed path as in the fixed six-path theorem, let G be the group of further deleted antichain roots, size m. For actual lower maximal label z, upper minimal label u, define omission frequencies o_z,o_u and joint omission o_zu within G. In any exterior word ending its lower side at z and beginning its upper side at u, a root of G has actual window exactly the common gap iff it supports both z and u. Thus exact additional center count is p(z,u)=m−o_z−o_u+o_zu, and effective core shape U=1+p(z,u) (actual center factors absorbed exactly by exact center absorption). Every genuine pair of true lower maxima/upper minima can be realized independently because exterior is ordinal-separated. Empty side uses always-supported sentinel with zero omission frequency. This is an actual graph formula, not a native-word count.

For genuine pure pair lower omission intersection F_L, upper F_R (as appropriate to hv's chosen focal geometry), true common tail ranks have upper bounds |F_L|,|F_R|. A lower forced-tail set is
C(F)={f∈F: f exceeds every real lower label outside F}.
Since F is actual lower omission upper-ideal, this is precisely the set with no actual incomparable neighbor in the support complement; comparability to all outside forces it above all. Every such f lies in the terminal omitted suffix in every actual word. In word whose last lower max is z the tail rank is at least |C(F_L)|+1_{z∈F_L\C(F_L)} (the extra last omitted label, if not already counted). If z outside F, C(F) necessarily empty because z is maximal. Mirror lower bound for first upper min and F_R. Denote these true bounds ℓ_min(z),r_min(u).

Thus one sufficient support-only numerical test for each actual extreme pair z,u is
3(ℓ_min+r_min)+2U+2≥4R,
(|F_L|−U)_+²+(|F_R|−U)_+²≤4U(U+1),
using actual exterior omission cap R and effective U from p(z,u). Because pure linear bound weakens at smaller actual ranks, ellipse cost increases at larger ranks, these imply the fixed-path core surface on every actual word with this extreme pair. Fixed original path/actual mixed containment guards still necessary; this is only the structural parameter evaluation. May use a uniform smaller U and lower rank bounds; no need to inspect all exterior words. Degree can bound individual frequencies directly: o_z^all≤Δ−d_E(z), since actual exterior incomparables plus omitted antichain roots count exactly actual incomparable names in ordinal exterior. Subtract actual focal omission counts to bound o_z within G; similarly u. High exterior incomparable degree forces more available eligible centers, whereas low witness degree motivates donor bridge below. Not an assertion that either extreme automatically covers all posets.

### true extreme-anchor posterior lower mass by legal rotation
In genuine ordinal exterior after deleting any actual antichain of t roots, take a true lower maximal label z. Let d_z be its actual lower-exterior incomparable degree, s_z its number of supporting antichain roots, o_z=t−s_z. Use a shared physical core W of rank u≥1 unchanged across lower/upper side rotations; if there are additional PERMANENT actual center roots across all these words, absorb their exact W factors to a common effective Gamma shape U≥u by exact center absorption. No use of word-dependent center counts in the rotation-ratio proof. Every old, new, or mixed algebraic replacement interval factor contains the same W gap sum (the ordinal lower/upper boundary position unchanged).

Move z to the last lower slot in any genuine exterior word, preserving order of all other labels. Every crossed actual lower label is incomparable to maximal z (cannot be above z, and if below would not originally be after), so legal; number crossed≤d_z. Upper word unchanged. For any root omitting z, its last supported lower name either stays or shifts earlier by one, so target interval length ≥source length. For any supporting z, target last lower support is z at last; the length may lose a contiguous sum J of at most d_z actual unit gaps. All affected windows retain W. For any such single factor replacement old=target+J, hold all other positive interval factors in a product F (some old, some already target). Every factor includes W. The exact unit-core swap gives E[J F]≤(rank(J)/U) E[W F]≤(d_z/U) E[target·F] under the independent actual Gamma law after permanent W markers absorbed. Here swap W constituent(s) with each lost-gap constituent: factors containing both invariant, others favor W; sum the inequalities. Thus replacing target factor by old enlarges unnormalized integral by at most 1+d_z/U. Roots whose lengths gain moving z last require no ratio penalty. This uses mixed positive replacement products only to compare two actual original masses, not declaring them poset laws or changing a fixed comparison. Hence for every source word its full volume mass≤(1+d_z/U)^{s_z} times target word mass.

Each target has at most d_z+1 preimages, by inserting z back into one legal position among its crossed incomparable suffix (all other order fixed). Summing all actual source words mapped to a target, then summing targets, proves genuine full posterior probability
Pr(z last)≥1/[(d_z+1)(1+d_z/U)^{s_z}].
Dual gives first upper minimum. The degree identity d_z+o_z≤Δ (ordinal exterior) and s_z=t−o_z exhibit the structural tradeoff: many omitted roots and small witness neighborhood permit better true mass transport. Sequential independent lower and upper stable moves preserve the opposite word and common W, so probability of the specified actual extremal pair≥product of the two bounds (via joint map and preimage product, not assuming posterior independence). This is a genuine mass lower control, not an exact distribution.

### true common omission ideal terminal-event mass
More generally let F be an actual upper ideal in the lower exterior, e.g. intersection of lower omissions of a pure pair. Let D_F be number of outside lower labels incomparable to at least one f∈F, and d*=max_{f∈F}|I_E(f)\F|. Let s_F count actual deleted roots supporting at least one f∈F. Stable partition any real lower word into outside-F then F, preserving both subsequence orders. Legal: every actual crossed f∈F and x∉F originally after f is incomparable, since f<x would force x∈F (upper ideal) and x<f contradicts original word. Every f moves right by at most d* places, crossed outside names move left. Thus a root omitting all F cannot lose length (its supported names all move left/stay); any other root's new last support moves later from old maximum by at most d* (each moved supported f displacement≤d*, supported outside moves left), so interval loss rank≤d*. Hold true core unchanged and use the extreme-anchor proof's actual replacement inequality once per supporting root, giving source mass≤(1+d*/U)^{s_F} target mass.

For a fixed target partitioned word, source interleavings preserve both subsequences. Any outside label comparable to every f∈F must precede all F by upper-ideal property; thus only the D_F actual outside witness names can interleave with F. Their possible interleavings, ignoring further true constraints for an upper bound, number at most binom(|F|+D_F,|F|). All other outside labels have fixed places before any F, in outside subsequence order. Therefore
Pr(all F terminal)≥1/K_F,
K_F=binom(|F|+D_F,|F|)(1+d*/U)^{s_F}.
Empty F event automatic. Upper initial-ideal analog by reversal. For true common omission intersections F_L,F_R of focal pure pairs, the corresponding terminal/initial event forces actual pure common tail ranks exactly |F_L|,|F_R| (no outside-F label can belong to their common omission suffix). Sequential lower/upper moves preserve opposite event; actual full joint probability π_good≥1/(K_F_L K_F_R), not assuming posterior independence. If D_F=0 then deterministic forced-tail event; small actual witness neighborhoods yield quantitative interpolation. All factors, shapes, and support counts real; U only physical + permanent center factors shared across all compared words.

### explicit weighted donor complement to pointwise pure/core rank surface
Keep the fixed-path core fixed original six-root path throughout, with actual mixed own-window containment and original comparison direction guard. Actual exterior omission cap R on focal and all relevant roots. Use physical/permanent effective U common across words, as ib/ic, or a uniform lower bound for conditional score estimates if more true centers are present (no use of variable U in word ratio). Suppose event all F_L terminal and F_R initial gives pure tail ranks fL=|F_L|, fR=|F_R| and hyper-surface favorable. Let Cmax be a valid uniform upper bound on the multi-unit core theorem's exact partial-rank cost on this event, e.g. ((fL−U)_+²+(fR−U)_+²)/4; suppose M=U(U+1)−Cmax≥0. Hy gives signed raw center numerator ≤−M/(U(U+1)) times true remaining-product moment W².

Quantitative reserve in full law: let T=W+union of the two mixed outside tails, actual disjoint union rank at most U+2R. Mixed volumes H_L,H_R≤T. Under full genuine volume product, E[W²/(H_LH_R)]≥E[(W/T)²]. Initially W/T is true Beta(U,rank(T−W)); conditional on T and normalized internal proportions and all other gaps, each actual interval factor includes entire W and some subset of T−W, so nondecreasing in W fraction. True positive product tilt therefore increases mean of the squared ratio. Hence
E[W²/(H_LH_R)]≥U(U+1)/[(U+2R)(U+2R+1)].
This is exactly same full weight as the center path deficit, with no second law. It also follows directly if T−W empty (ratio1). Thus on good event path mean≤5/3−ε where
ε=2/3−(2R−fL−fR)/(U+R+1)+M/[(U+2R)(U+2R+1)].
Require ε>0 for useful reserve. Even if linear rank surface just equality, strict ellipse margin contributes genuine credit. On any other actual word universal middle H_mid≤2 pointwise follows from the exact clipping identity R≤cY+dX≤H_LH_R (positive product includes those terms; all other signed contributions dropped). Pure ratios total ≤2R/(U+R+1) in the actual full law. Hence path mean≤B_bad=2+2R/(U+R+1) on all other words.

Combine original full probabilities with π_good lower bound from the terminal-ideal proof. A sufficient actual graph/donor criterion, allowing failed pointwise rank surface outside favorable terminal blocks, is
1/(K_F_L K_F_R) ≥ (B_bad−5/3)/(B_bad−5/3+ε).
Then overall fixed original path mean≤5/3, contradicting strict original directions. No changing the path by word, no artificial equal weights; the rotation ratio and favorable-event score are derived from their respective exact full genuine measures. This does not say the π threshold is automatically met; it exposes a complementary support/witness-neighborhood parameter that can pay bad rank words. 




## Sharper row-specific private omission transport cost
Retain the preceding actual stable partition of an actual lower omitted upset F and the exact real unit-core preceding replacement inequality. The loss displacement for a supporting root i can be substantially smaller than d* from external witness degrees. Let f* be its last supported label inside F; this is the same f* in source and target because F subsequence preserved. In source let position of f* be j. Let k=#outside labels after it, all truly incomparable to f* (otherwise crossed label order illegal or F upset violated). Target position of f* is j+k, and it is necessarily the target last support since all F now terminal. Old last supported position is max(j,l) where l last supported outside position (or absent). If there are s actual supported outside labels after j, then max(j,l)−j≥s. Thus target cap−old cap ≤k−s, precisely the number of OMITTED outside labels after f*. If cap instead moves earlier there is no loss. Therefore actual lost gap rank is at most the structural row number
D_i(F)=max_{f∈F∩D_i} |I_{E^-}(f)∩(M_i\F)|,
where D_i actual lower support set, M_i true exterior omission set (lower intersection understood). Define zero if F∩D_i empty; such root has no loss anyway. This charges only private omitted witnesses, not all outside incomparable names. In particular D_i(F)≤actual root exterior omission budget−|M_i∩F|, even if external witness degree d* is large. For each supporting root, use the exact ib replacement inequality factor 1+D_i(F)/U under intermediate true positive products containing the common core. Thus improve the terminal-event bound to
K_F = binom(|F|+D_F,|F|) ∏_{i supports some F}(1+D_i(F)/U),
Pr(F terminal)≥1/K_F.
No changed preimage count; same stable partition map. Dual upper ideal. This sharpened K can be substituted directly into the preceding true mass/score condition with same fixed comparison path.

A purely graph-frequency complement: for each f∈F its actual antichain column omission count o_f and internal-F incomparability degree d_F(f) consume its full degree budget, so actual outside witness union size
D_F≤Σ_{f∈F}(Δ−o_f−d_F(f)).
The right terms are genuine nonnegative upper bounds on each external witness degree, possibly overcounting union. Each row D_i(F)≤|I_witness(F)∩M_i| where I_witness(F)=union of outside true incomparable witnesses. Summing gives Σ_i D_i(F)≤Σ_{x∈I_witness(F)}o_x, hence the replacement product ≤exp((Σ witness o_x)/U) if a coarser aggregate convenient (exact row product usually stronger). This identifies a complementary support mechanism: high common omission frequencies constrain witness-neighborhood size, while low witness-label omission frequencies constrain the actual volume cost of moving those labels. It does not assert either is automatically small in every geometry. All degrees and columns include the actual chosen entire antichain, not just focal roots if additional roots present. 



## A true width-six, degree-ten example of cross-word payment

### Literal true poset
Take six incomparable roots L_a,L_b,M_L,M_R,R_c,R_d. Lower exterior has names a1,a2,b1,b2,x,f1,f2,f3. Let a1,a2 be incomparable, b1<b2, no other a/b cross comparisons. All four a/b labels below f1<f2<f3. Let x incomparable with all a/b labels and with f1, but x<f2 (hence f3). No other lower relations beyond closure. (One may alternatively take both a/b pairs as two chains; choosing different real shapes removes their simple interchange symmetry.) Upper exterior has g1<g2<g3 below all c1,c2,d1,d2, with c1<c2 and d1,d2 incomparable, other c/d cross relations absent. All lower exterior labels below all upper exterior labels (ordinal separation). Let F={f1,f2,f3}, G={g1,g2,g3}. Define actual root supports by the following omission rows, where an omitted lower/upper label is incomparable to the root, any other lower label is its predecessor, any other upper label its successor:
L_a: lower F∪{a1,a2}, upper ∅;
L_b: lower F∪{b1,b2}, upper ∅;
M_L: lower F, upper {g1};
M_R: lower {f3}, upper G;
R_c: lower ∅, upper G∪{c1,c2};
R_d: lower ∅, upper G∪{d1,d2}.
Each real lower omission is an upper ideal of actual lower exterior, each upper omission a down-ideal of upper exterior. Thus the support relations are transitively valid. Any lower→root→upper path already lies in actual lower<upper separation; no spurious root-root relation. In particular x supports ALL six roots.

The pure roots have actual incomparability degree 5 (other roots)+5 (exterior omissions)=10, mixed roots degree9. Lower exterior labels a1/a2 have at most four actual same-side incomparable neighbors (other a, two b, x) plus one omitted root (L_a), degree≤5. b labels have at most three actual outside incomparable neighbors (two a,x) plus L_b, ≤4. x degree5 (a1,a2,b1,b2,f1), no omitted root. f1 has x plus L_a,L_b,M_L, degree4; f2 comparable to all lower, three omitted roots; f3 four omitted roots. Upper extras similarly degree≤4, and G chain nodes at most four omitted roots, no additional upper incomparable neighbor. Thus maximum degree exactly10. Width exactly6: six roots are antichain. Any other antichain uses exterior of only one polarity. If it contains x, it contains no root and lower width≤4. Without x, lower antichain either uses only a/b extras (width≤3; any common incomparable root belongs to L_a alone or L_b alone, not both), or one f_i comparable with all extras, then at most four incomparable roots and one f. Upper similarly G chain label plus at most four roots, or extras width≤3 and at most one common omitted root. All sizes≤6. Thus six roots are a true maximum antichain, actual exterior omission budget R=Δ−(w−1)=5, physical common core W one unit gap.

### Fixed original path guard in hypothetical no balance
The mixed roots' lower/upper supports are opposite inclusions (M_L has fewer lower supports and more upper supports than M_R); thus its actual interval stochastically earlier in every exterior word, forcing M_L→M_R under hypothetical no balance. Likewise each pure L row omits a superset of the lower omissions of M_L and fewer upper omissions, so pure L→M_L, and M_R→each pure R by mirror real support inclusion. Within the two pure pairs take their globally original strict order under no balance (not choose by exterior word). Hence a single fixed original five-edge path L1→L2→M_L→M_R→R1→R2 is available. Common pure omission intersections are exactly F and G; respective mixed rows contain them. Actual windows have the genuine common-tail six-root geometry.

### Genuine two word regimes and mass payment
Upper common tail G rank exactly3 in every actual upper word, since all upper extras above G. Lower common F tail has rank3 exactly on event x before f1 (all a/b extras precede f1, f2 and f3 always terminal after x). Otherwise actual lower suffix F rank2 because exterior ending f1,x,f2,f3; there are genuine words of this type, all with positive true full volume. Effective core U=1 (six focal only). With R5, good common rank sum6 gives linear surface 3·6+2+2=22≥20, bad rank sum5 gives 19<20: pointwise sufficient pure sum bound fails on genuine bad words. Both regimes satisfy central ellipse: (ℓ−1)^2+(r−1)^2≤8; equality good 3/3, value5 bad2/3. Thus same true H_mid mean≤1 in BOTH regimes using the common-core quadratic reserve, no local path change. The pure ratio sums ≤(10−ℓ−r)/7, so good fixed total path upper 1+4/7 and bad ≤1+5/7. The latter exceeds5/3, hence these pointwise surface estimates alone cannot close every word.

Apply true stable terminal partition of F: only possible witnessed crossing is moving x before f1 in the bad word, preserving all other labels; f2,f3 comparable x, all extras below all F. Each target has at most two preimages: itself and, only if x immediately before f1, the swapped f1,x word. Direct exact private omission transport: x supported by ALL six roots, so none loses a genuine gap in this swap. Indeed a root supporting f1 also supports x (source cap at/after x, target f1 occupies x's old position), and a root omitting f1 retains x support but x moves earlier; other cap positions unchanged. Thus target full actual interval-wise volume ≥source pointwise in the same rank-coordinate gaps, W fixed. The direct argument proves zero replacement cost for this actual swap; it does not require a general row-specific transport theorem. no unrelated factors or volume averaging. Consequently true probability of good event ≥1/2, with original unnormalized full volume weights. Sum same global fixed path means:
J≤ (1+5/7)−Pr(good)/7 ≤ 1+5/7−1/14 =23/14 <5/3.
This contradicts five original strict directions; balanced pair follows. Thus actual terminal-donor mass compensates a regime where this pointwise rank surface fails. The example is genuinely asymmetric in the two lower pure omission shapes (a pair antichain vs b chain) and upper pure omission shapes (c chain vs d antichain), so the simple within-pair interchange automorphism is absent. We do NOT claim that no other balanced-pair mechanism handles this poset, or that the pointwise bound itself is tight. It verifies a real use of the same-law donor reserve, not a new degree-wide coverage theorem or counterexample.

**Permanent-center caveat.** In a true ordinal-separated exterior of a maximum antichain, a root whose window is exactly the common physical gap in every true word supports every actual lower maximum and every actual upper minimum. By transitivity it supports all actual exterior names. Two such permanent exact-center roots have the same full predecessors and successors and are incomparable; their swap is a true poset automorphism, giving a balanced pair. Thus under absence of balance at most one such permanent exact center can be used. Word-dependent exact-center counts remain valid for the individual word's effective Gamma shape and its original mass; they cannot be substituted as if a shared fixed core shape in a cross-word volume-ratio bound.


## exact Ferrers preimage encoding and weighted row-path partition function
Retain the preceding actual lower upset F stable partition and same true common-core ratio. Fix one actual target word after stable partition, with outsider subsequence x1,…,xn and F subsequence f1,…,fk. For each f_j define s_j as the LENGTH of the terminal consecutive suffix of the outsider subsequence all genuinely incomparable to f_j (possibly zero). This is sharper than total outside witness count. Every preimage word preserving both subsequences corresponds uniquely to q_j=#outside labels after f_j. Because f_j order fixed, q1≥q2≥…≥qk≥0, and necessarily q_j≤s_j; any outsider after f_j must be truly incomparable since F is an upper ideal and actual LE. Conversely these conditions suffice: place f_j immediately after the first n−q_j outsiders, preserving F order when tied. Every crossing f_j before an outsider is allowed by actual incomparability; outsider before f_j cannot violate a reverse true relation since F upper ideal. Intra-F and intra-outsider order already true. Thus EXACT source preimages indexed by weakly decreasing row lengths q_j with caps s_j, not merely binomial(D_F+k,k). Equivalently the cap vector can be replaced by weakly decreasing min-prefix caps s′_j=min_{h≤j}s_h; these are the order ideals (row diagrams) of the finite Ferrers shape with row lengths s′_j. This is a genuine actual inversion-path object; no new comparison signs chosen.

For each root i supporting some F, let j_i be index of its last actual supported f in target F subsequence, hence same f in any preimage. The sharper row-specific cap loss is at most D_i(q_j_i)=#its truly omitted outsiders among the last q_j_i outside labels. All such labels incomparable to f_j_i by feasibility. Unlike common bound D_i(F), this uses the actual inverse interleaving. The exact same positive-volume replacement inequality gives this source's original mass ≤target mass ·∏_{i supports F}(1+D_i(q_j_i)/U), with uniform physical/permanent-center U as before. This is a true upper, not necessarily equality of masses. Therefore define the target's weighted inversion preimage upper
K(τ)=Σ_{q weakly decreasing,0≤q_j≤s_j} ∏_{i supports F}(1+D_i(q_j_i)/U).
Group factors by last-support row j into w_j(q)=∏_{i:j_i=j}(1+D_i(q)/U). Then exact combinatorial evaluation of K is the one-dimensional weighted path recurrence
Z_1(q)=w_1(q) for allowed q; Z_j(q)=w_j(q) Σ_{h≥q, h allowed at j−1} Z_{j−1}(h); K=Σ_q Z_k(q),
with empty F convention K=1. This is a weighted true order-ideal/path partition function from support data of the actual target, not a table of signed native chart verdicts. A looser product upper is ∏_j Σ_{q=0}^{s_j} w_j(q); replacing D_i(q) by D_i(F) and exact preimage count by the preceding binomial bound recovers the preceding row-specific bound.

An optional sharper exact cap loss in each preimage can be computed without any approximation: let l_i be index of the last supported outsider (zero if none); its source position is l_i+# {j:q_j≥n−l_i+1} for l_i>0, else zero. Source position of f_j_i is n+j_i−q_j_i, and target last support n+j_i. Thus lost rank is the positive part of target index minus maximum of these two source supported positions. It is ≤D_i(q_j_i) by the preceding row-specific loss proof, and using it in replacement product can further improve K, although grouping by single row may then be lost. Roots supporting no F lose nothing.

Sum original source volumes by their unique stable target; Z_total≤Σ_{τ good}K(τ)Z_τ. Thus π_good≥1/sup K(τ), or more precisely π_good≥1/E_good[K] under the actual genuine good-target full-volume probability law. (No false E[1/K] bound.) This sharpens the actual mass coefficient usable in the preceding good/bad score criterion and similar fixed-score donor mixtures. In the explicit asymmetric degree-ten family, s=(1,0,0) for F chain and last-outsider witness x where movable, so exact preimages≤2 vs generic binomial4; D_i(q)=0 because x supports all roots, recovering good mass≥1/2. No claim of automatic mass sufficient in every profile, no additional source count.




## multiplicatively weighted actual inversion ideal polynomial and one-witness exact cost profile
In the preceding exact Ferrers-preimage encoding, for each root i, actual row loss upper D_i(q_j) is the number of privately omitted units among the inverted outsider suffix at its last-supported F row j. Since 1+D/U≤(1+1/U)^D for nonnegative integer D, each preimage replacement product is bounded by a product over its actual inversion cells. Let n_{j,x}=#actual roots whose last supported F-label is f_j and which omit the actual outside witness x. Assign each eligible cell (j,x) multiplicative weight (1+1/U)^{n_{j,x}}. Then K(τ) is at most the ordinary weighted order-ideal sum over the genuine Ferrers inversion diagram, product of these cell weights for each legal ideal. This is an elementary actual marked ideal polynomial, not an asserted new Hibi algebra or an equality for original volumes. Each root contributes to one last-support row only, so Σ_j n_{j,x}≤o_x for an actual witness column; the volume exponent is tied to private omissions, not number of native charts. If all eligible cell weights equal q, one recovers the usual ideal-size generating polynomial of the Ferrers shape (Gaussian binomial for a full rectangle), but in general labels/weights retained.

A useful exact specialization of the preceding weighted-row upper coefficient (before any multiplicative relaxation): suppose only one terminal outsider x can interleave with F (or effective eligible suffix ranks s′_j≤1), and let d be the number of initial F rows for which s′_j=1. Actual inverse paths choose a prefix of j inverted rows, j=0,…,d. Each D_i is then 0 or1, so the preceding weighted-row upper coefficient is exactly
K(τ)=Σ_{j=0}^d(1+1/U)^{C_j}, C_j=Σ_{h≤j} n_{h,x}, C_0=0.
This can be substantially smaller than (d+1)(1+1/U)^{C_d}: if all private omitted-row costs occur at final eligible f_d, it is only d+(1+1/U)^{C_d}. This is concentration along the actual stable-partition path, not a probabilistic independence assumption. If movable suffix absent (x not terminal) then d=0, K=1. The preceding degree-ten example has d≤1 and all n=0, recovering K≤2. Exact preimage volume may be still smaller than this K because cap displacement can be less than its private omitted count or swap comparison non-tight. 

## disjoint terminal-ideal sum gives mean rank, replacing one good-event threshold
Let F_L be the actual lower omission intersection of a genuine pure-left pair, thus an upper ideal in actual lower exterior; F_R dual upper down-ideal. Let ℓ,r be the true actual common tail ranks of these pure pairs in the real exterior word (length of longest terminal/initial suffix contained in respective F). For each k≥1, the event ℓ≥k is exactly the disjoint union over all genuine upper ideals S⊆F_L of cardinality k of events 'last k actual lower labels are exactly S'. Proof: last k of any actual LE form an upper ideal; converse event implies suffix lies in F_L. Distinct size-k sets cannot both be the last k names. The preceding stable terminal rotation bounds with S in place of F therefore yields
Pr(ℓ≥k) ≥ Σ_{S actual lower upset ⊆F_L, |S|=k} 1/K(S),
where each K(S) is any valid actual uniform source-to-target mass coefficient (including row-private and weighted Ferrers improvements), using one common physical/permanent effective U. Each lower bound is on its actual genuine event; summation is legitimate disjointness, not assuming different event independence. By finite tail-sum identity,
E ℓ ≥ L_mean := Σ_{k=1}^{|F_L|} Σ_{S upset ⊆F_L,|S|=k}1/K(S).
Dual E r≥R_mean. For true upper-ideal forced-tail subsets with zero witnesses K=1 and disjointness ensures no overcount (at most one such terminal set of a given size). Even if full F terminal event has small lower mass, many smaller actual eligible ideals may contribute substantial rank expectation. One may sum only an easy subset of actual ideals, e.g. all selected subsets of true lower maxima contained in F (every such subset is an upper ideal). No native profile signs required. Joint tail events for distinct size-k and size-j lower/upper terminal sets are disjoint over each actual pair; sequential true rotations give corresponding summed product lower bound if desired, without posterior independence claim.

Suppose the fixed original six-root path and actual mixed containment geometry hold, with R actual exterior omission cap and permanent/common effective core shape U. Assume the central auxiliary H_mid mean≤1 in EVERY actual exterior word, e.g. the conservative ellipse (|F_L|−U)_+²+(|F_R|−U)_+²≤4U(U+1), or sharper true partial guard. Word-varying additional centers are allowed and only improve shape: use permanent U lower bound for conservative pure score/ellipse and for rotation mass. The two pure ratio bounds in each actual word give total ≤(2R−ℓ−r)/(U+R+1), a linear function of true ranks. Full original averaging therefore gives
fixed path mean ≤ 1+(2R−E ℓ−E r)/(U+R+1)
≤1+(2R−L_mean−R_mean)/(U+R+1).
Consequently sufficient support-only AVERAGE linear surface is
3(L_mean+R_mean)+2U+2≥4R.
This is a genuine same-law structural complement to pointwise linear failure, stronger in some cases than demanding entire favorable-event mass exceed the earlier single good-event threshold. In the concrete degree-ten example, f2,f3 actual forced terminal gives ℓ≥2 always, full F event mass≥1/2 by the x/f1 swap, so L_mean≥2.5; upper G always initial gives R_mean=3. Thus 3·5.5+4=20.5≥20, recovering score 23/14 even though actual bad words violate pointwise linear19<20. If central reserve varies in sign across words, retain earlier full weighted inequality instead; this theorem only uses a valid uniform central bound. 




## true adjacent exterior port matching pays actual lost volumes with gained volumes
Retain ordinal exterior and common true unit/effective physical-permanent core U of the preceding rotation theorem; all actual old/new interval factors contain the same core gap(s). Take a legal adjacent lower exterior swap of genuinely incomparable labels f,x, source order f,x and target x,f. Let J be the genuine unit gap between these ranks, outside W. Candidate losing roots i support f and omit x; candidate gaining roots j support x and omit f. Actual root cap changes iff it supports exactly one swapped label AND has no later supported lower label after the adjacent pair. If inactive, no change. If active losing, old interval length is V_i+J, new V_i; if active gaining, old V_j, new V_j+J. Their smaller interval lower endpoint is the same actual later rank coordinate (old x, new f). Upper endpoint unchanged by lower swap. Thus all actual gained/lost factors at this step refer to the SAME genuine unit gap J, not independent copies.

Form a fixed bipartite graph for these actual exterior labels and true support sets. Edge from candidate loser i to candidate gainer j if both conditions hold:
(1) D_j\{x}⊆D_i\{f}, where D are actual lower support sets;
(2) U_i⊇U_j, where U are actual upper omission sets (equivalently i upper support subset of j).
Condition (1) ensures whenever i active in ANY exterior word carrying that adjacent swap, j also active: any later supported label of j would be a later support of i by containment. Condition (2) ensures smaller volume V_i≥V_j pointwise at common smaller lower cap, since i's actual upper support cap cannot begin earlier than j's. Then same-gap product cancellation is exact pointwise:
(V_i+J)V_j ≤ V_i(V_j+J).
Thus this true matched gained volume pays the real lost volume, with both original factors present. No changing original comparison path or inferring local majority. A fixed matching chosen from this ACTUAL support graph prior to seeing gap coordinates or exterior word covers all active matched losses simultaneously; matched active gains distinct. A matched loser inactive causes no loss; if its gainer happens active, extra gain only improves. All unmatched active gains likewise help. Let δ(f,x)=#candidate losers−maximum matching size (ordinary nonnegative Hall deficiency). At most this many actual active losses remain unmatched in every adjacent swap word. After pointwise matched product inequalities, pay each remaining actual lost factor of one J by the preceding same-core swap estimate E J F≤(1/U)E W F≤(1/U)E V_i F under the actual intermediate positive product containing W. Hence source full volume mass ≤(1+1/U)^{δ(f,x)} times target mass. In particular complete actual matching gives no volume penalty, regardless of many private omissions. This is a fixed true support graph condition, not matching inferred from a favorable word; it is sufficient and may underestimate possible actual cap-specific matching. Dual statement for adjacent upper swap by poset reversal (use upper support containment and lower omission inclusion accordingly).

In stable partition of actual lower upset F, bubble each true inversion (f∈F, outside x after it in source) exactly once. All crossings are true incomparable by upper-ideal property. Multiply the actual adjacent word mass inequalities along that path. If inversion set I is encoded by the preceding exact target Ferrers diagram, source/target mass ratio ≤∏_{(f,x)∈I}(1+1/U)^{δ(f,x)}. Thus another legitimate target preimage coefficient upper is the weighted order-ideal sum with these purely actual matching-deficiency cell weights. May use the smaller of this and the preceding private-row bounds, each separately valid for the same actual source/target pair. Small Hall deficiency is a new structural alternative to small private witnessed omission count or small external witness neighborhood; none automatic in D9. Example of exact payment: roots i,j differing on lower f,x only and identical upper supports satisfy both graph containments, and when active their intervals merely exchange lengths, so the corresponding product invariant. Such symmetry is only illustration, not claim other balance mechanisms fail. 

## whole-displacement matching: combine true gain compensation with private multi-gap replacement
For any specific genuine source word and its stable terminal target, all actual old/new lower cap endpoints are indexed on the same rank-gap coordinates; the upper exterior word unchanged. Consider actual losing roots i with target lower cap later than source; let J_i be the actual contiguous lost segment of gap coordinates between those caps (rank d_i>0). Write old length V_i+J_i, target V_i. Consider actual gaining roots j with target lower cap earlier than source; let K_j be actual contiguous gained segment between those two caps (positive rank); old length T_j, target T_j+K_j. Other roots unchanged. All include true common W; lengths here are actual gap sums.

Define an eligible matching edge (i,j) if the actual rank segment J_i is contained in K_j and true upper endpoint of i is at least as late as j. The latter follows from actual upper omission inclusion U_i⊇U_j, or may simply be verified from their actual cap ranks in the common fixed upper word. Then K_j≥J_i pointwise, and V_i≥T_j pointwise: containment of loss in gain implies target i lower cap ≤source j lower cap (the respective smaller-interval start coordinates); upper end i no earlier, so V_i's interval contains T_j. Consequently
(V_i+J_i) T_j ≤ V_i(T_j+K_j)
pointwise in the SAME actual gap variables, paying the entire actual lost segment by a real gained segment. Any one-to-one matching of these genuine losses/gains gives simultaneous product cancellation. A gaining root is not reused. For unmatched lost roots use the preceding exact core-swap replacement on the entire J_i sum once, giving factor 1+d_i/U; unmatched gains only improve. Thus source volume≤target volume times ∏_{i unmatched}(1+d_i/U). The maximum-weight eligible matching maximizing ∑ matched_i log(1+d_i/U) gives the best upper of this form. This is a standard finite graph optimization on actual rank data, independent of width/degree; not an assertion about original comparison signs.

For each genuine inverse interleaving q in the exact inverse-interleaving diagram, one may use this whole-displacement matching coefficient, or the adjacent-swap cell product, or the private-row multi-gap product, whichever is smaller. Each is independently a valid bound on exactly the same original source/target word mass. Summing these minima over actual inverse ideal paths yields another valid K(τ) upper for π≥1/E_good K. Unlike multiplying per-gap factors, this pays each unmatched multi-gap rank loss with its one true additive factor 1+d_i/U, and real gain compensation may remove it entirely. The matching may vary with actual source/target geometry because it estimates positive mass transport only; the original fixed named comparison path is never selected or changed by that geometry. No claim all rank segments match or any arbitrary global surface closes. 

## exact word-mass equality from local support-pattern balance (not global automorphism)
Specialize the preceding actual adjacent lower swap f,x. Classify candidate losing/gaining roots by the same true lower support set with f,x removed and the same true upper omission set. (Other exterior cap data, if present in a more general interval geometry, must also agree.) In genuine ordinal exterior these two actual sets suffice. Within each such class every candidate is active simultaneously or inactive simultaneously: later lower supports are identical. When active, all smaller intervals have exactly same actual lower cap and upper cap, hence same volume V. If class has l losing and g gaining roots, its source/target factor products are (V+J)^l V^g and V^l (V+J)^g respectively, all other factors unchanged. Thus if l≤g in every class, the target product pointwise ≥source. If l=g in every class, products exactly equal for that legal adjacent swap, not merely bounded. This is a true support-multiset symmetry on the deleted antichain, and does not require exterior f,x to have globally identical poset incidence (they may have asymmetric relations elsewhere, as long as this adjacent swap is actual legal). No generic equalization assumption.

If every actual eligible inversion pair f∈F,x outside F satisfies this classwise equality, every stable partition crossing preserves exact full volume. Hence each actual preimage Ferrers orbit of a fixed terminal target consists of genuine words with the same full mass as that target. In this special graph class, Z_total=Σ_good (#actual legal inverse ideals)·Z_target and π_good=1/E_good[#actual legal inverse ideals] exactly. The broader Hall deficiency matching only supplied upper coefficients; this exact equality requires the real class-balance condition above. It is an elementary marked ideal-fiber volume symmetry, not a new Hibi algebra or a claim of global poset automorphism. Actual fixed path comparisons remain separate.




## One additional actual support port: a width-seven, degree-eleven example

### Literal true poset
Use identical actual ordinal lower and upper exterior from the preceding degree-ten example: lower a1,a2 incomparable, b1<b2, both groups below f1<f2<f3; x incomparable all a/b and f1, but x<f2. Upper g1<g2<g3 below c1<c2 and incomparable d1,d2; all lower below all upper. F={f1,f2,f3}, G={g1,g2,g3}. Keep six actual focal incomparable roots with literal lower/upper omission rows:
L_a: F+{a1,a2},∅; L_b:F+{b1,b2},∅;
M_L:F,{g1}; M_R:{f3},G;
R_c:∅,G+{c1,c2}; R_d:∅,G+{d1,d2}.
Add a seventh actual incomparable root T with lower omissions {x,f2,f3}, upper omissions {g1}. Actual lower omitted set is a true upset because x<f2<f3, upper {g1} is down-ideal; T supports f1 and all a/b. These are true root support relations, transitively consistent with all lower<upper. No additional root relations.

Maximum degree exactly11: each focal pure root has six incomparable other roots and five exterior omissions (11); each focal mixed and T has six other roots plus four omissions (10). Exterior x originally had five same-side incomparable labels and now T omitted ⇒6. f1 has one same-side incomparable x and three omitted roots, T supports it; f2/f3 add T omission, f3 at most five omitted roots, comparable all lower. g1 adds T omission, at most five, comparable all upper. Remaining labels as in that example, degree≤5. Width exactly7: entire seven roots antichain. Any other antichain uses only one exterior polarity since ordinal separation. Lower antichain with x can contain a/b or f1 but T (sole root omitting x) supports all those, so does not increase beyond lower exterior max width4; x alone plus T size2. Lower f_i without x single exterior label comparable all a/b, at most five incomparable roots plus it ≤6. Antichain of lower a/b extras width≤3, roots common omission at most one (T supports all extras), ≤4. Upper G chain singleton plus at most five omitted roots ≤6; upper extras similar. Thus no exterior-containing antichain exceeds seven.

### Fixed path and true rank surface
Under hypothetical no balance, true support-shift dominance gives same focal order as in that example: both pure-L before M_L, M_L before M_R, M_R before both pure-R; within pure pairs take their actual globally strong order. Adding T contributes true volume factor but does not change these pointwise shifted-support order signs. Original fixed named six-root five-edge path preserved; T is an actual additional deleted-antichain root whose interval contains W as all others. It is not exact center since last lower f3 is always omitted by T. Physical/effective core U=1 (no additional center marks needed).
Pure common lower F ranks ℓ=3 if x before f1, ℓ=2 if bad actual suffix f1,x,f2,f3; upper common G always initial rank r=3. Both regimes satisfy actual central shared-core ellipse ≤8 with U1; good pure ratio sum ≤4/7, bad ≤5/7 with true exterior budget R5. So pointwise linear guard fails actual bad words (19<20), good holds; same full-weight path estimates 1+4/7 good,1+5/7 bad, as in that example. Need true good mass≥1/3 to pay.

### Actual port match improves donor
Stable F terminal map only swaps adjacent f1,x in bad words, target x before f1; each target has at most two actual preimages. All pure/focal roots except T support x, and target their volumes nondecrease as in that example. T omits x and supports f1: source lower cap f1 and target f1 one rank later, so T genuinely loses one actual gap J. M_L supports x and omits f1: source lower cap x and target x one rank earlier, genuinely gains the SAME J. Both have identical actual lower supports outside swapped labels (all a/b, neither f2 nor f3) and identical actual upper omission {g1}. Thus their smaller interval factor is identical V; their two actual factors exchange from (V+J),V to V,(V+J), exact product equality. Every other factor nondecreases under same raw rank gap coordinates. This is the preceding actual classwise matched port and cancels the sole genuine loss even with additional actual root factor included. Target full word mass≥source. Hence true good event probability≥1/2 and fixed six-root path mean≤1+5/7−1/14=23/14<5/3.

By contrast sharpened private-row displacement estimate without matching has real D_T(F)=1 (f1's true omitted outside witness x), all other loss rows zero. Even with exact inverse count≤2 this bound gives source ratio≤2 and K≤4, hence only π_good≥1/4, not enough for necessary 1/3 under these particular good/bad upper estimates. Matching removes genuine positive private cost; this is a concrete complementary example demonstrating why true gained-volume matching improves this mass/score argument. It is not a lower bound on actual path score, not an assertion that no other simpler method finds a balanced pair, and not a D11-wide theorem. 


## Two successive actual witness ports: a width-eight, degree-twelve example

Replace the single lower witness x by two actual incomparable witnesses x1,x2, each incomparable with f1 and all a/b extras, each below f2<f3. All lower a/b relations, upper G/c/d and ordinal separation unchanged. All six focal root omission rows as in the original degree-ten example omit neither witness, hence support both. Add two actual antichain roots T1,T2 with lower omissions {x_i,f2,f3} respectively, upper omissions {g1}. These true omission sets are actual up/down ideals; T_i supports f1 and the OTHER witness. Focal root pure omission size5, mixed4, T_i4; there are eight incomparable roots, thus pure degree12, mixed and T_i11. Each witness incomparable four a/b extras, f1, other witness and its one omitted root T_i ⇒degree7. f1 two exterior incomparable witnesses and three omitted roots, degree5. f2/f3 comparable all lower and omitted by at most six roots (f3 L_a,L_b,M_L,M_R,T1,T2), degree≤6. a/b extras at most five outside incomparables plus one omitted root, ≤6. Upper labels omitted by ≤6 roots and exterior degrees same as the original degree-ten example. So max Δ=12. Width exactly8: entire eight roots antichain. Lower antichain containing witnesses and extras has at most five lower labels (a1,a2,one b,x1,x2), and any root omitting witness x_i is only T_i, which supports every other witness/extra/f1; hence adding a root cannot give many more. Lower f2/f3 singleton plus at most six incomparable roots≤7; f1 with any witness allows no common omitted root. Lower extras only at most3 plus a common pure root at most1. Upper G singleton plus at most six omitted roots≤7, upper extras analogous. No antichain >8. Thus true exterior budget R=Δ−(8−1)=5 again.

Same fixed focal path direction under hypothetical no balance as in the preceding examples: actual shifted support gives both L roots→M_L→M_R→both R roots; select globally original strong order within pure pairs, not wordwise. Extra T factors retained. They are never center windows because actual terminal lower f3 omitted, so effective U1. Good common F tail rank3 iff BOTH witnesses before f1; otherwise bad ℓ2, since all witnesses before f2 and extras below f1. Upper G always initial rank3. Same true common-core central ellipse passes both, pure bound4/7 good,5/7 bad. Good score≤1+4/7, bad≤1+5/7 with pointwise linear failure on actual bad word (19<20). Need π_good≥1/3 under these estimates.

Stable F-terminal partition moves f1 right across any witnesses after it, at most two actual adjacent swaps. At a swap f1,x_i→x_i,f1, T_i supports f1 and omits x_i while M_L omits f1 and supports x_i; true lower supports outside these two labels identical (a/b and other witness) and identical upper omission {g1}. Thus actual candidates active simultaneously and their smaller cap intervals identical. If active, product of their real volume factors exactly exchanges (V+J)V↔V(V+J) for the true gap J; if inactive unchanged. The other T_j supports both swapped labels and unchanged; focal pure L roots omit f1/support x_i so can only gain; all other focal roots support both and unchanged. Hence every such genuine adjacent word swap nondecreasing full original volume by the preceding support-port matching/equality theorem, even though M_L is reused across DIFFERENT successive swaps (each intermediate full word exact, not simultaneous double payment). Consequently source mass≤stable good target for each actual source, preserving the physical W rank gap unchanged.

Target inverse preimages are determined by insertion of f1 into actual terminal suffix of outsider witnesses (all a/b must precede f1, f2/f3 both above all witnesses). Number≤3, all actual support/cap legal. There exist genuine positive-mass good targets with both witnesses before the a/b labels, so their terminal witness suffix empty and unique preimage. Thus summing genuine masses by target gives total Z<3 Z_good (strict because some positive target has fewer than three preimages), hence π_good>1/3. Original fixed path mean≤1+5/7−π_good/7<5/3. The actual two successive matched ports thus compensate despite two private omitted witnesses and some true bad rank words. This is a concrete conditional-argument transfer across width/degree, not a D12-wide theorem or failure of other mechanisms. 



## A true degree-ten example where the actual-rank pure ratio bound fails

### True poset
Six roots L_a,L_b,M_L,M_R,R_c,R_d pairwise incomparable. Lower exterior two chains a1<a2, b1<b2; impose b2<f1<f2<f3 and a2<f2, with a1/a2 incomparable to f1 and to the b-chain. No other lower relations beyond closure. Upper exterior g1<g2<g3 below c1<c2 and incomparable d1,d2, no cross c/d relations. All lower exterior below upper exterior. Put F={f1,f2,f3}, G={g1,g2,g3}. Actual omission rows lower/upper:
L_a:F+{a1,a2},∅; L_b:F+{b1,b2},∅; M_L:F,{g1}; M_R:{f3},G; R_c:∅,G+{c1,c2}; R_d:∅,G+{d1,d2}.
These are genuine up/down ideals; a omissions force f2,f3 but need not force f1 (also explicitly omitted), b omissions force all F. The actual transitive support poset valid. Pure roots degree10, mixed9. Each a label incomparable to two b and f1 plus one omitted root, degree4; b incomparable to two a plus one omitted root, degree3; f1 incomparable two a plus three omitted roots, degree5; f2/f3 at most four omitted roots and comparable all lower. Upper as in the preceding asymmetric degree-ten example. Thus exact Δ10. Width exactly6: lower antichain at most two exterior labels (one a and one b/f1 unless singleton f2/f3); common omitted roots at most small (a and b no common, a and f1 only L_a), a singleton F member at most four omitted roots plus it≤5. Upper G singleton≤5 including roots, upper extras at most3 plus at most one common pure omitted root (same as in the preceding asymmetric degree-ten example). No cross lower/upper exterior antichain. Thus width6 max antichain, exterior cap R=5. No simple within-pure swap of lower a/b support shapes (a incomparable f1, b below it), although other proofs may apply.

Genuine shifted-support inclusion ensures each L precedes M_L, then M_L precedes M_R, then M_R precedes both R in hypothetical no balance; use true global strong order within each pure pair. Fixed five-edge original path guard as before. Mixed rows contain respective common pure omission intersections F,G. Physical shared core W unit U1.

### Actual failing word and true terminal-donor payment
G upper always initial (rank r=3). Lower F terminal iff both actual a labels before f1; then ℓ=3. Otherwise f2,f3 terminal and some a after f1, ℓ=2. In particular actual lower word b1,b2,f1,a1,a2,f2,f3 has L_a suffix all F+a (rank5), L_b suffix f2,f3 (rank2), so true pure lower excess p=3 (not just cap bound). Actual upper word g1,g2,g3,c1,c2,d1,d2 gives R_c right prefix rank5, R_d3, true pure-right excess rank2. In this genuine word the actual pure ratio sufficient bound p/(U+ℓ+p+1)+q/(U+r+q+1)=3/7+2/7=5/7>2/3 fails, not merely a worst omission-cap relaxation. Both rank regimes satisfy common-core central ellipse (bad5≤8,good8≤8). Thus true conditional upper bounds same as in the preceding asymmetric degree-ten example: path≤1+5/7 bad, ≤1+4/7 good by global fixed path and full weight.

Stable terminal partition F moves f1 past any remaining a labels (≤2), preserving all other relative orders; f2/f3 already after all. Every such real adjacent f1/a swap has NO losing root: L_a omits both; L_b and M_L omit f1 and support a (possible gains); M_R and both R support both. Hence actual full volume pointwise nondecrease, same physical W fixed. For each target good word preimages≤3 (f1 inserted among any terminal outsider a suffix, all b before f1 required). There are genuine good target words with b-chain ending outsider subsequence (both a labels before b1,b2); then f1 can have no outsider after it before f2/f3, so unique preimage. This target has positive original volume. Summing genuine word masses gives Z_total<3 Z_good, hence true πgood>1/3. Therefore same fixed five-edge path expectation≤1+5/7−πgood/7<5/3, contradiction to five originally strong comparisons.

This provides actual compensation across genuine failing/pass rank cells without claiming the sufficient bound is optimal or other arguments cannot prove balance. 


## Selective score-defect inverse coefficients and an actual arbitrary-size matched-witness family

### Score-deficit restricted actual inverse-path coefficient (general theorem)
For a fixed original named comparison score J with threshold T, let true exterior words have original unnormalized positive masses Z_σ. Suppose a deterministic legal stable donor map sends each source σ to one good target τ, leaves true good words fixed, preserves actual original comparison score definition and full root interval factors. Suppose signed score upper for good target is T−γ_τ with γ≥0; for each nongood source upper is T+β_σ with β an actual valid same-word upper offset (may be negative). Let κ(σ,τ) be any independently valid actual mass comparison bound Z_σ≤κ Z_τ, e.g. exact row-private bound, genuine inverse-path private cap rank bound, adjacent matching cell bound, whole-segment matching bound, or their minimum on the SAME word pair. Then sufficient is the per-target inequality
Σ_{σ≠τ: map σ=τ} (β_σ)_+ κ(σ,τ) ≤ γ_τ.
Indeed true source positive score excess ≤(β)_+ κ Z_τ, total paid by same target's γ Z_τ. Nonpositive source cells require no donor and are not reused. Summing actual disjoint inverse orbits yields full original weighted J≤T. This generalization may be much stronger than an overall good-event probability, because the number of nongood preimages can be huge yet few are actual positive-score-defect words. Each positive-part β is a signed bound for the SAME fixed true global comparison score, not another chosen path or conditional majority. The preceding exact inverse ideals may be filtered directly by actual cap rank/score-defect guards; only this restricted weighted path coefficient needs payment. No requirement κ sharp, no artificial uniform word masses.

### Genuine family with arbitrarily many matched witness ports, but at most two high-rank private debt preimages per target
Choose integer d≥0. Actual lower exterior names a1<a2, b1<b2, f1<f2<f3 and d incomparable witnesses x_1,…,x_d. Impose b2<f1, a2<f2; a-chain incomparable to f1 and b-chain. Every witness x_i incomparable to all a/b labels, f1 and every other witness, but x_i<f2 (hence f3). No other lower relations beyond closure. Thus f2,f3 necessarily terminal, and f1 requires b-chain before it but may interleave with a-chain/witnesses. Upper exterior g1<g2<g3 below c1<c2 and incomparable d1,d2; other c/d cross comparisons absent. All actual lower exterior below all upper exterior. F={f1,f2,f3}, G={g1,g2,g3}.

Six focal mutually incomparable roots as in the preceding degree-ten actual-rank example:
L_a omissions lower F+{a1,a2}, upper∅;
L_b lower F+{b1,b2}, upper∅;
M_L lower F, upper{g1}; M_R lower{f3}, upper G;
R_c lower∅, upper G+{c1,c2}; R_d lower∅, upper G+{d1,d2}.
All six support ALL witnesses x_i. Add d actual incomparable roots T_i, with lower omissions {x_i,f2,f3}, upper omissions {g1}. Then T_i supports f1, all a/b and all other witnesses. All literal omission rows are actual up-ideals on lower and down-ideals on upper: a omitted forces a2,f2,f3 if relevant; b forces F; witness x_i forces f2/f3. Declare genuine root comparability below/above to exactly remaining lower/upper labels. Ordinal exterior and ideal closure ensure transitivity; no path induces root-root comparability.

Actual width w=6+d exactly. Whole selected roots an actual antichain. Any antichain using exterior lies within one exterior polarity. Lower antichain containing any witness has size at most d+2 (all d witnesses plus one a, one b/f1). The only root omitting a given x_i is T_i, and it supports all other witnesses and a/b/f1, so adding a root cannot cause large antichain. f2/f3 singleton comparable with all other lower labels, with at most d+4 omitted roots, total≤d+5<w. Without witnesses and f2/f3, exterior antichain at most two labels (one a and one b/f1), common omitted roots at most L_a in f1+a case or fewer, size≤3. Upper G singleton plus at most d+4 omitted roots gives≤d+5; c/d extras as in the preceding degree-ten actual-rank example at most3 plus at most one common omitted pure root. All cross lower/upper exterior comparable. Thus max width w. Actual focal pure degrees=(w−1)+5=d+10; mixed and T_i=(w−1)+4=d+9. Witness actual external incomparable neighbors 4 a/b+f1+(d−1) other witnesses=d+4, plus T_i gives d+5; f1 has d witnesses+two a incomparable and three omitted roots=d+5; f2/f3 comparable all lower, at most d+4 omitted roots. a/b extras external degree≤d+3, plus at most one omitted root≤d+4; upper g1 omitted by at most d+4 roots, others lower; upper exterior degrees constant small. Hence exact Δ=d+10, exterior budget R=5 across arbitrary width/degree.

Fixed original six-focal path in no balance: genuine shifted-support inclusion orders both pure L→M_L→M_R→both pure R independent of exterior word; within pure groups their actual globally strong order fixed. All additional T_i interval factors retained; none is an extra center because f3 always terminal lower and omitted by T_i. Physical/effective core U=1, G actual pure common upper tail always r=3, F lower common tail ℓ=3 when all a/witnesses before f1 (good terminal event), otherwise ℓ=2 because f2/f3 final. Both ranks satisfy central shared-core ellipse≤8. Thus original true center middle score mean≤1 in every actual exterior word, regardless number d of extra factors sharing W. Pure ratio exact rank estimate ≤p/(1+ℓ+p+1)+q/(1+3+q+1), where q≤2 actual upper pure excess. Good words ℓ3,p≤2 give fixed original path ≤1+4/7=33/21, reserve 2/21 to threshold 5/3=35/21. Bad words ℓ2 split by ACTUAL lower pure excess p:
- If p≤2, pure ratio sum≤2/6+2/7=13/21, total path≤34/21, already below threshold; these are not debt words even if pointwise cap-relaxed surface fails.
- Only actual p=3 can need debt: total ≤1+3/7+2/7=36/21, excess≤1/21. Such actual high-rank words exist, e.g. all witnesses and b-chain before f1 then a1,a2,f2,f3, with upper G then one full pure-private c-chain first (q2). The numerical sufficient bound fails there; not asserted actual score exceeds threshold.

Stable terminal partition F moves f1 right past any a/witness labels after it, preserving both subsequences. Every f1/a crossing has no losing root (L_a omits both, L_b/M_L omit f1 but support a, T_i/M_R/R support both). Every f1/x_i adjacent crossing exactly matches T_i losing with M_L gaining: actual lower supports except swapped pair identical (all a/b and other witnesses), identical upper omission {g1}, so their two actual smaller intervals equal, simultaneous activity and exact product exchange. Other T_j support both f1 and x_i, unchanged; pure L can only gain; M_R/R support both. Thus every successive genuine full-word volume nondecreasing along stable target path (no simultaneous reuse; possible repeated M_L compensation occurs in DIFFERENT actual transitions). Every source mass ≤its particular final good target mass. Core physical gap index constant.

Key private defect count: in a bad word there is at least one outsider after f1; all such names are a labels and/or witnesses, ALL supported by L_b. Thus last such outsider is L_b last support, common pure tail exactly f2,f3. L_a omits F+a but supports every witness and both b. Therefore lower excess rank p=3 iff L_a full suffix rank5, consisting exactly of f1,a1,a2,f2,f3 as terminal five labels, with no support witness/b interspersed. In the stable good target's outsider subsequence, a1,a2 must then be the final two outsiders; the only high-debt preimages insert f1 BEFORE a1 or BETWEEN a1,a2. There are at most TWO high-debt words mapping to each good target, regardless of d or many ordinary inverse Ferrers paths. If a1,a2 not the final outsider pair, no p3 preimage. This is a true rank/omission characterization, not selected favorable paths. All bad inverse words involving a later supported witness have lower p≤2 and already paid.

Apply the selective-defect theorem with good credit γ=2/21, each high-debt β≤1/21 and κ≤1 because source actual volume≤target. At most2 such high-debt inverse paths per target, so their total ≤2/21 exactly paid. Every other inverse source contributes nonpositive excess and needs no donor. Thus fixed original five-edge score≤5/3 in full original law for EVERY integer d≥0, contradicting hypothetical original strict path. No need for full terminal-event probability≥1/3, which may fail with many witnesses; no arbitrary local ordering of comparisons. The actual private rank-defect preimage count, rather than total witness/interleaving count, is the structural parameter that survives arbitrary width/degree here. The family is illustrative, not a theorem for all ordinal shapes or for all degree d+10 posets. 


### Actual three-block spectator ideal pairing and factorial cancellation
The actual ordinal spectator geometry permits an exact order-ideal factorization preserving all true side constraints and markers.

## Actual three-block spectator volume
K fixed actual antichain, S genuine set incomparable to all K with arbitrary internal poset, E′ retained exterior with each label comparable to some K and all actual lower<all actual upper. Fix one true retained word and its actual elementary gaps. Last lower coordinate l, first upper u, core W=u−l (sentinels allowed). Every S external constraint is lower<s or s<upper, so each S allowed interval spans W. Let L actual left-eligible S labels (true lower floor before l), R actual right-eligible labels (true upper cap after u); L is true ideal, R upset in induced S. (If an exterior side empty, corresponding eligibility empty.)

For any feasible S coordinates away from null tie boundaries, its left-of-core labels form an actual S ideal I, its left-or-core labels form actual ideal J⊇I. Necessarily I⊆L and S\J⊆R. Conversely for every nested pair of actual ideals I⊆J with these conditions, true feasible coordinates in the three blocks independently combine: all internal cross-block relations must point forward by ideal properties, and actual external constraints on each block are exactly its own feasible retained-gap caps/floors. Middle labels J\I placed in W satisfy every actual external bound. Thus EXACT joint volume is
W_S = Σ_{I⊆J∈J(S), I⊆L, S\J⊆R} V_left(I) · [e(J\I)/|J\I|!] W^{|J\I|} · V_right(S\J).
Here V_left(I) is the actual order-polytope volume of named labels I restricted left of l and respecting their real induced order and true retained lower predecessor floors; retained upper caps then automatically respected. V_right(S\J) dual actual side volume with real upper successor caps, measured in upper gap coordinates. e(.) number of actual induced internal linear extensions; empty factors1. Each factor uses its OWN actual support data, not just rank or unlabeled ideal type. This is Fubini over disjoint genuine slot blocks, not enumeration of native shape verdicts.

## Exact minimal core coefficient as ideal pairing of both-eligible block
Partition S into L0=L\R (left-only), R0=R\L (right-only), M=L∩R (both eligible), Q=S\(L∪R) (genuinely forced W). Actual M incomparable with Q: q∈Q has true z<q<u, so m<q would force m<u (contradict right eligibility) and q<m force z<m (contradict left eligibility). Also M cannot precede L0 (R upset) and R0 cannot precede M (L ideal). Hence at minimum middle size |Q|, the actual legal allocations of M to left/right are precisely ideals H of induced M: I=L0∪H, J=I∪Q, right=R0∪(M\H). Each such assignment valid by actual ideal/upset relations. Thus exact coefficient of W^{|Q|} is
[e(Q)/|Q|!] Σ_{H∈J(M)} V_left(L0∪H) V_right(R0∪(M\H)).
This refines jq (minimal exponent p=|Q| exactly, no hidden compulsory W). Top exponent |S| has coefficient e(S)/|S|!. The intermediate powers correspond to the genuine nested-ideal allocations above, not assigning both-side marks independently.

## Actual Gamma bilinear pairing and factorial cancellation
Under homogeneous raw representation the retained elementary lower, core W, and upper gap blocks are independent unit Gamma groups BEFORE true volume weighting. Side functions V_left(I), V_right(S\J) depend only on their own genuine gap blocks: ordinate origin of upper block can be shifted to u (translation leaves side volume unchanged). Their dependence on actual side floors/caps and internal order remains inside these functions. Each remaining true K-window factor is W+A_i+B_i. Expand the product into genuine assignments of each factor to one core/left/right length (nonnegative), keeping actual names and their real tail sums A_i,B_i. For a particular nested allocation (I,J) and marker assignment, let r=|J\I|, k=#core markers, ℒ/R marker name sets on left/right. The raw independent Gamma expectation factors exactly as
E_left[V_left(I)∏_{i∈ℒ} A_i] · e(J\I) (r+k)!/r! · E_right[V_right(S\J)∏_{i∈R} B_i],
using E W^{r+k}=(r+k)! for physical unit core. Thus common volume's actual r! denominator cancels the same factorial part of the Gamma core moment, leaving e(middle)(r+1)_k. This is the genuine factorial-pairing identity for this actual spectator split. Each left/right expectation is a named, support-sensitive marked moment, not merely a Hilbert series of unlabeled ideals. With genuine effective W~Gamma(U) after optional actual center factors (original constant retained), replace (r+k)! by (U)_{r+k}, yielding e(middle)(U)_r(U+r)_k/r!; no fake extra gaps.

A fixed signed path/edge raw polynomial numerator after canceling actual pair denominators can likewise be expanded term by term into signed core/left/right marker products with the same nested-ideal volume sum, giving the corresponding exact bilinear Gamma pairing. Linear side separation is done before the true weights are normalized; final ratio preserves all actual retained word masses. Thus this is a concrete route from actual ideal-lattice sums to true marked path polynomial integrals, compatible with earlier factorial-transform intuition. It does NOT assert an unmarked Hibi ring encodes insertion order, a general novel algebra, uniform sign of the paired polynomial, or a proof without further structural estimates. All actual labels, cuts, comparisons and multiplicities remain essential. No source grade is changed.


### Actual forced-core component transition and ideal-prefix mass
The following true donor coefficient requires the stated source/target support and cap guard.

## Actual two-word geometry and other factors
Retain nq genuine ordinal K,S,E′ setting; fixed original K comparisons unchanged. Compare two genuine retained exterior words σ,τ via lower rearrangement only, preserving ordinal common split rank gap W and true upper word. The simplest case is legal adjacent swap of the final two actual lower labels f,x→x,f, with genuine gap J between them. More generally J can be a real contiguous block of r≥1 unit gaps immediately outside W. Let Q be one actual internal comparability component of S, or any union of components (no true internal relations to S\Q); size n. Suppose in source σ every Q label has its actual feasible interval either J∪W or W exactly: it is constrained by first upper actual cap (all upper forced), and its true lower floor is either beginning of J or beginning of W. In target τ every Q label forced into actual W. In adjacent f,x case a sufficient true support guard: all Q labels follow f and precede first upper, with some also following x; source f penultimate,x last, target f last. The source J-eligible subset D is exactly labels not following x, a true ideal in Q (predecessor of eligible also eligible by transitivity). In general D from actual source floor before J vs W, similarly ideal. No claim if source floors have intermediate ranks inside J unless using conservative relaxation below.

All other ACTUAL source factors must be bounded pointwise by target counterparts BEFORE using the Gamma ratio: e.g. exact real K port matching plus no unmatched losses, and genuine no-floor-rise for other S components. Their joint resulting target factor F contains the true shared W in each K interval and genuine W_S of remaining components. It is nondecreasing under transfer of length J→core W at fixed W+J and normalized constituent proportions, by actual nq/jh monotone spectator/interval geometry. This F is the same actual target factor in both numerator upper and denominator, not treating new core-source law as target. If other changes cause unresolved mass losses, account separately (see optional extension) or theorem does not apply directly. Use true physical/permanent effective core shape U (additional absorbed actual center factors common to this comparison; keep constants once) and J rank r. Source/target share same rank-coordinate Gamma base.

## Exact component polynomial from true LE prefix
Source legal Q assignment into two blocks J then W: the subset I assigned wholly into earlier J must be a genuine ideal of Q contained in D (all its labels actually J-eligible); remaining Q labels fit W. Conversely every such ideal split legal because cross internal order all forward and external bounds exactly these two intervals. Thus true joint volume
V_Q^σ=Σ_{I∈J(Q), I⊆D} e(I)e(Q\I) J^{|I|}W^{n−|I|}/[|I|!(n−|I|)!].
Target V_Q^τ=e(Q)W^n/n! since all forced core. For each k, define
α_k=Σ_{I∈J(Q),I⊆D,|I|=k} e(I)e(Q\I)/e(Q).
This is EXACTLY probability first k labels of a uniform actual internal linear extension of Q all lie in D: first-set I necessarily ideal; e(I)e(Q\I) concatenate count. Thus α0=1, nonincreasing α_k, zero k>|D|. Equivalently Σ_{k≥1}α_k is mean initial D-prefix length (stopping at first non-D). This normalized internal Q law is a combinatorial coefficient identity, not replacing the original exterior weighted law. Grouping gives
V_Q^σ=[e(Q)/n!] Σ_{k=0}^n binom(n,k)α_k J^k W^{n−k}.

## True Gamma mass comparison and n! cancellation
Condition on total T=W+J, normalized constituent proportions of W/J and all other gaps. Base W/T~Beta(U,r). For each source monomial J^k W^{n−k}, normalized ratio law becomes Beta(U+n−k,r+k), stochastically no larger than target W^n law Beta(U+n,r), with same total exponent n. F at fixed angular data is nondecreasing W/T, so conditional expectation of THAT SAME F under source normalized monomial no larger than under target normalized monomial. Restore exact base Beta normalization ratio:
E[J^k W^{n−k} F] / E[W^n F] ≤ (r)_k (U)_{n−k}/(U)_n,
valid after actual angular/outside averaging because T^n common and ratio constant. Thus actual source word mass / target word mass ≤
K_Q = Σ_{k=0}^n α_k binom(n,k) (r)_k (U)_{n−k}/(U)_n.
All other source factors first bounded by true target F pointwise, so no different law shortcut. True independent raw Gamma assumption only before full weights; monotone comparison conditional angles preserves actual correlations in final measures.

For actual adjacent unit gap r=1 and physical core U=1, binomial coefficient cancels exactly against independent Gamma factorials k!(n−k)!/n!: coefficient1. Thus K_Q=Σ α_k=1+mean initial-D prefix length. If actual Q antichain, |D|=q,n−q already forced labels, uniform permutation initial successes mean q/(n−q+1), so K_Q=(n+1)/(n−q+1), versus crude n+1 for entire affected block. If Q chain and D its initial q, K_Q=q+1. This is actual ideal-prefix structural mass, not a generic spectator count. For U>1,r=1 coefficient=(n)_fall,k/(U+n−k)_k≤1, stronger. For D=Q worst α_k=1, Vandermonde gives Σ binom(n,k)(r)_k(U)_{n−k}/(U)_n=(U+r)_n/(U)_n, recovering jj's rising factorial bound. Thus this exact ideal-prefix refinement is compatible with earlier compression and exposes another actual parameter complement: many already-forced W labels reduce expected newly forced prefix in spectator block, and target then has genuine increased core shape. It does not automatically guarantee score reserve enough.

## Multiple actual components and nested lost blocks
If several mutually incomparable affected spectator components all have the SAME J,W source/target guard, take their UNION as Q. Its actual linear extension law is the true shuffle of internal component words, and D aggregate ideal; the same exact α_k formula applies with total n, without multiplying independent Beta ratios that share core J/W. Other components may be included in F only after genuine no-loss pointwise replacement. If source components have different nested allowed lower suffix blocks J_h preceding common W, each actual source floor within its own block as above, all target forced core, use J*=union (largest genuine contiguous suffix) and relax each source J_h to J* pointwise: weakens source external floors, increases true component volume, all target unchanged. This gives valid common-coefficient upper with total n, aggregate D, rank r*=rankJ*, preserving same original target F. More precise conditional expansion: source product terms choose k_h left labels in each component, total K=Σk_h; condition on (normalized constituent proportions in J*) and T=W+J*. For actual θ_h=J_h/J*, term is ∏θ_h^{k_h} times J*^K W^{n−K} with true component prefix coefficients. Beta comparison gives normalization ratio (r*)_K(U)_{n−K}/(U)_n but θ factors remain actual angle-dependent and must be retained with target conditional F weights; cannot integrate them independently of F. Dropping θ≤1 recovers union upper, or actual uniform bounds sharpen. Do not multiply per-component source/target ratios because shared W and nested J correlated.

Optional additional unresolved K losses or external changes may be handled by a separately proved pointwise source-outside-Q≤λ^{−c}F with λ=W/(W+J), c≥0 (e.g. jj actual compression). Then source monomial weight multiplies λ^{−c}; if U+n−k−c>0 for all active k, conditional Beta source(U+n−k−c,r+k) still dominated by target Beta(U+n,r). Total T^n common. The true normalized-ratio upper replaces factorial factor by B(U+n−k−c,r+k)/B(U+n,r), where B is beta function. If integrability absent, do not use this bound. No such penalty assumed in principal exact prefix result.

This is a genuine ideal-prefix + Gamma mass mechanism for newly forced core components. In donor score proof, target’s increased forced core shape may improve same-law scalar score guard, and this paired ratio bounds the actual extra bad source volume rather than guessing from spectator count. Actual fixed comparison path, positive true donor weights and exact target reserve still required. No source grade is changed.




### Exact fixed balanced pair from true spectator prefix spectrum and opposite-chain exterior orbits
Application of the exact actual ideal/Gamma pairing above. This is a fully actual special-poset family, not an arbitrary residual-two n=2 theorem or D9 source count.

#### jt literal two-label lower exterior, arbitrary internal spectator Q
Actual poset has incomparable K={i,j}; retained exterior exactly two real incomparable lower labels f,x and one real upper u, with f<u,x<u. True i supports f but is incomparable to x; j supports x but incomparable to f; both i<u,j<u. Other labels form arbitrary internal spectator poset Q (size n), all actual incomparable to i,j, and every q∈Q satisfies f<q<u; any subset also satisfies x<q, respecting actual transitivity. No other retained exterior names or external constraints. Thus D={q∈Q:x not<q} is actual ideal. The remaining true retained word is either f,x,u (source) or x,f,u (target); both actual positive feasible (all Q can lie inside shared gap W). These support relations are consistent: lower labels below upper, Q internal arbitrary, no path between i and j or Q because all K and Q independent except actual retained bounds. Physical shared gap W is last lower→u; actual unit J is between f,x; exterior gaps before first lower/after upper irrelevant and integrate out. Source i window W+J, j W, target swap them. Fixed named pair i→j source signed skew J/(W+J), target negative of same. Actual Q source left-gap eligible D (floor f); non-D core forced by x. Target all Q forced W (f last). Source Q exact ideal polynomial from js:
V_Q^σ=(e(Q)/n!) Σ_{k=0}^n binom(n,k) α_k J^k W^{n−k}, target V_Q^τ=e(Q)W^n/n!,
α_k=Pr(first k labels of UNIFORM actual internal LE(Q) all in D). α0=1, α nonincreasing, zero k>|D|. This coefficient identity does not replace original full law. Pair full weight W(W+J) same both words. Physical J,W independent unit Gammas before original weights; use homogeneous raw gap normalization common across both words.

Integrate term exactly: source monomial k full mass e(Q) α_k (n−k+1)(n+3), because multiplying W(W+J) and using factorial moments gives (n−k+1)[(n−k+2)+(k+1)]. Original signed numerator for pair after cancel W+J is WJ, giving e(Q) α_k(n−k+1)(k+1). Target mass e(Q)(n+1)(n+3), signed numerator −e(Q)(n+1). Thus exact global skew
G=[Σ_{k=0}^n α_k(n−k+1)(k+1)−(n+1)] / [(n+3)(Σ α_k(n−k+1)+(n+1))].
Numerator k0 cancels target, so G≥0. Write α as positive mixture of step prefix spectra α_k=1_{k≤h} (weights α_h−α_{h+1}, α_{n+1}=0). Numerator and denominator linear, so ratio weighted average of prefix ratios with true denominator weights. For each prefix, increasing h adds a positive mass term with skew (h+1)/(n+3), greater than all previous source terms and target negative −1/(n+3). Thus prefix ratios nondecreasing, maximum all α=1 (D=Q allowed). Using exact elementary sums Σ(n−k+1)=(n+1)(n+2)/2 and Σ(n−k+1)(k+1)=(n+1)(n+2)(n+3)/6 gives
0≤G≤ n(n+5)/[3(n+3)(n+4)]<1/3.
Thus the SAME named actual pair i,j balanced for arbitrary Q size/internal order, with no spectator-degree cap. Strict inequality even n=0. This exact formula is stronger quantitative specificity than generic same-side Beta ratio (which also certifies this special unit-gap pair, so no claim other proof fails). It exhibits genuine factorial cancellation and true internal LE prefix spectrum. No source grade changes.

#### ju actual equal-chain generalization with arbitrary residual rank
Replace retained f,x by two disjoint actual lower chains F:f1<…<f_r and X:x1<…<x_r (r≥1), incomparable across chains, all lower labels before actual single upper u. No other retained exterior names. i has EXACT actual lower support all F, none X; j all X, none F; both u successor. Arbitrary spectator Q as before all actual f_r<s<u, and each s either follows x_r (thus ALL X) or is incomparable to EVERY X label. The no-partial-X-support guard is essential: otherwise source lower floor might be an intermediate x chain label and the single lost-block formula would be invalid. True D⊆Q labels having no X predecessor is ideal. All Q∥K. Additional optional independent spectator components may be truly forced into W in BOTH exterior orders for EVERY shuffle: all their minimal labels follow both f_r,x_r, all maximal before u, no Q cross comparabilities. These exact component factors contribute W^p with constant e/size!; absorb into true U=1+p. No other changing external factors included in this exact formula. Thus physical core remains one actual gap, optional genuine permanent component factors increase true shape. No hidden transitive relation between F and X: all Q above their specified lower supports and below u, never a successor in lower chains. So retained exterior word is exactly any legal shuffle of these two chains, then u.

The true retained chain-label exchange f_a↔x_a defines an involution of retained words. Every orbit has two distinct words, source with f_r before x_r, target opposite. Although Q support asymmetry means full masses need not equal, both words actual legal and their true weights retained. Let d be the real number of X labels after f_r in source, 1≤d≤r; actual gap union J between f_r and x_r has rank d. Source i length W+J, j W; target swapped at same rank coords. Other prior lower gaps irrelevant (no i,j,Q component floor there). Source Q floor exactly f_r for D and x_r for others, so same actual two-block prefix polynomial in J,W with α_k above. Target Q all W. Optional independent core components exact W powers common to both words. Pair full volume W(W+J) and signed ±WJ. Base independent raw W~Gamma(U), J~Gamma(d), other gaps factor out. Let Dtot=U+d+n+1 and
w_k(d)=binom(n,k)(d)_k(U+1)_{n−k}/(U+1)_n.
Under source monomial k, multiplying pair product W(W+J) adds one W marker and one total marker. In conditional split R=J/(W+J), true normalized Beta(d+k,U+n−k+1), mean (d+k)/Dtot. Source full mass relative to target full mass is α_k w_k(d): exact Gamma moment ratio; common total factor Dtot and e(Q)/n! cancel, along with shared actual normalization. Target signed skew mean −d/Dtot. Source k0 and target signed numerators therefore cancel exactly (w0=α0=1). Whole actual two-word orbit skew is
G_d = [Σ_{k≥1} α_k w_k(d)(d+k)] / [Dtot(2+Σ_{k≥1} α_k w_k(d))] ≥0.
No independent posterior between words; these are the exact original paired masses.

G_d nondecreasing in d: for d2>d1, ratio w_k(d2)/w_k(d1)=(d2)_k/(d1)_k increases k, and the combined zero state (weight2) has ratio1. Thus the normalized distribution on k with zero state weight2 and positive states α_k w_k shifts stochastically toward larger k by this monotone likelihood ratio. Score values 0 at zero state and (d+k)/Dtot at k≥1 increase with k and with d (derivative (U+n+1−k)/Dtot²>0). Hence G_d increases. Similarly U growth decreases G_d: w_k(U)=binom(n,k)(d)_k/(U+n−k+1)_k, ratio for larger U vs smaller decreases in k (additional positive factor <1 each next k), zero state unchanged, and values decrease in U. In both arguments normalized weighted averages under listed actual orbit weights are compared by monotone correlation, not pretending equal word masses.

Therefore it suffices for the fixed actual pair to pass the worst true d=r:
Σ_{k≥1} α_k w_k(r)[3(r+k)−(U+r+n+1)] ≤ 2(U+r+n+1).
This yields G≤1/3 in every actual two-word orbit, and global original weighted average≤1/3. Simple sufficient actual support count: if q=|D|, p=n−q, then α_k=0 k>q. If 2(r+q)≤U+p+1, all positive orbit component scores (r+k)/Dtot≤1/3, so automatic. This is a genuine tradeoff arbitrary residual chain rank r versus already forced spectator core count p and source eligible count q. The preceding exact prefix-spectrum inequality may be strictly stronger. For all α varying with upper support ideal but fixed n,q, maximal skew is achieved by truncated step spectrum α_k=1 for k≤q: mixture of actual prefix-step spectra with support≤q, adding later larger score always increases ratio. A chain Q with D exactly its initial q realizes this spectrum (not necessarily worst over other geometric parameters). If Q antichain, α_k binom(n,k)=binom(q,k), and w_kα simplifies to binom(q,k)(d)_k(U+p+1)_{q−k}/(U+p+1)_q, exactly recovers independent forced core factor p. For r=1,U=1,n arbitrary, jt bound above gives full arbitrary-Q theorem; increasing U only improves. For r>1 no arbitrary q guarantee (e.g. α all ones and many Q yields limiting d/(U+d+1), which may exceed1/3), so retain exact criterion. No claim whole K2 residual family, width-wide coverage, or count.

#### 1205jv — sharp universal fixed-pair core/chain threshold in this genuine family
For all actual prefix spectra α of Q, the mixture-of-steps argument above shows G_d maximized by α_k≡1 (realized by D=Q: no actual x_r predecessor for any Q label). Put R_d=Σ_{k=0}^n w_k(d)=(U+d+1)_n/(U+1)_n by Vandermonde. The normalized k distribution under these weights is the exact Beta-binomial expansion with mean n d/(U+d+1) (derivable by marking one term in the binomial sum). Therefore
G_d^max = d [ R_d/(U+d+1) − 1/(U+d+n+1) ] /(R_d+1) < d/(U+d+1).
Indeed Σ w_k(d)(d+k)=dR_d (U+d+n+1)/(U+d+1), and subtract source k0 d corresponding to target cancellation. Thus if U+1≥2r, every orbit d≤r gives strict G_d<1/3 for arbitrary n and arbitrary actual internal Q, and same fixed pair i,j balanced in full original weighted law. This is independent of q or α details. Effective U can be made arbitrarily large by actual independent additional spectator components genuinely constrained inside the common W in EVERY exterior word as above; no physical-core maxA inflation.

Sharpness for this FIXED pair over the whole actual family, not conjecture: take α≡1 by choosing actual Q with every label above f_r and below u but no X predecessor (arbitrary internal chain or antichain, etc.), and let n grow. For each d, R_d=(U+n+1)_d/(U+1)_d ~ n^d/(U+1)_d (integer d). Hence G_d^max→d/(U+d+1). Moreover true GLOBAL orbit average also tends r/(U+r+1), not merely worst orbit. There are finitely many genuine chain-shuffle orbits with d∈1,…,r, independent of n, with at least one d=r orbit (F chain all before X, and its mirror). Their true target raw mass is common factor e(Q)(U)_{n+1}/n! times (U+d+n+1) (times any fixed independent-core constant), and full orbit mass multiplies that by 1+R_d. Unused exterior unit gaps integrate1 and common homogeneous normalizer identical for every retained word. Thus all d<r total orbit masses are negligible relative to d=r as n→∞, by the displayed polynomial growth. Weighted global fixed pair skew tends the d=r limit. If U+1<2r then r/(U+r+1)>1/3, so for sufficiently large actual Q the particular i,j pair in this genuine family is NOT balanced (original P(i<j)>2/3). Hence U+1≥2r is a sharp threshold guaranteeing this fixed pair balanced for ALL actual Q in this family. It is NOT a counterexample to existence of some balanced pair in these posets, and makes no claim that other mechanisms fail. It demonstrates actual limiting boundary of the fixed comparison parameter, not just failure of a sufficient inequality. For r1,U1 the limit is1/3 from below as in jt.

#### 1205jw — exact finite global prefix maximum, monotonic size threshold, and sharp approach rate
In ju, the actual number of two-word exterior chain-swap orbits with last-endpoint separation d is
N_d=binom(2r−d−1,r−1), d=1,…,r.
Indeed source lower prefix ends with f_r at position2r−d, previous positions contain r−1 F labels and r−d X labels in their chain orders; last d X labels forced. One source per involution orbit, no word selection. Let D_d=U+d+n+1, w_k(d) as ju. Common target mass factor e(Q)(U)_{n+1}/n! (and optional exact independent core constants) cancels globally. Exact global fixed-pair skew is
G_global(α)= [Σ_d N_d Σ_{k≥1} α_k w_k(d)(d+k)]/[Σ_d N_d D_d(2+Σ_{k≥1} α_k w_k(d))].
The global maximum over actual Q prefix spectra with size n is α≡1 (realized as all Q above f_r and none above X), not just an upper on each orbit. To prove, regard k=0 as one zero-score state combining source/target k0; for k≥1 its aggregate score is average of (d+k)/D_d under weights N_d D_d w_k(d) over d. The ratio w_{k+1}(d)/w_k(d)=(n−k)(d+k)/[(k+1)(U+n−k)] increases with d. Thus as k grows these normalized d weights shift stochastically higher; the scalar (d+k)/D_d increases in both d and k. Hence aggregate k-state scores increase k, and prefix spectra give increasing ratios as later k are appended. Every actual α nonincreasing is positive mixture of prefix spectra with same true denominator-weighted averaging, so full α≡1 maximizes. With bound |D_actual|≤q, same reasoning gives exact worst prefix α=1_{k≤q} (realizable by Q chain and D initial q). This is a real global spectrum statement, not treating orbits equally.

For α≡1, let R_d=(U+n+1)_d/(U+1)_d. Vandermonde and jv mean give simplified exact finite global maximum
Gmax_global(n)= [Σ_{d=1}^r N_d d(R_{d+1}−1)] / [Σ_{d=1}^r N_d (U+d+n+1)(1+R_d)].
Indeed D_d R_d/(U+d+1)=R_{d+1}. This is an explicit r-term polynomial ratio (integer U fixed), not a sign table on native supports. It gives exact finite-n worst-case fixed-pair threshold among all actual internal Q of this family. Fixed U,r positive integers, this global maximum is strictly increasing n. Each orbit max G_d(n)=d/(U+d+1)·R_d/(R_d+1)−d/[D_d(R_d+1)] increases n, and ju shows increases d. Actual orbit masses are proportional to M_d(n)=D_d(1+R_d); as n increases by1 their relative ratios
M_d(n+1)/M_d(n)=(1+1/(A+d))(1+s_d d/A), A=U+n+1, s_d=R_d/(1+R_d)≥1/2.
Here s_d nondecreasing d (true R ratio). At fixed s≥1/2 the derivative with respect to d of this expression has sign s[(A+d)^2+A]−A>0 for A≥2,d≥1. Thus normalized orbit mass distribution shifts stochastically toward larger d as n grows. Combining with same-orbit increase proves strict global increase. Consequently when U+1<2r there is a unique finite transition range in n (possibly equality at one integer) after which the maximizing actual fixed pair is unbalanced; for U+1≥2r always strictly below1/3 at finite n as jv.

For fixed integers U,r, exact sharp limit approach is
r/(U+r+1)−Gmax_global(n)= r(U+1)/[(U+r+1)n]+O(n^−2).
For r≥2, largest orbit d=r has single-orbit deficit O(n^−r) by jv; d=r−1 count N_{r−1}=r, and relative R ratio R_{r−1}/R_r=(U+r)/(U+n+r)∼(U+r)/n, with D ratios tending1. Difference of limiting scores L_r−L_{r−1}=(U+1)/[(U+r)(U+r+1)], giving the displayed leading term from actual orbit mass of d=r−1; smaller d contribute O(n^−2). If r=1 there is only that orbit, and own deficit L_1/(R_1+1)+1/[D_1(R_1+1)] has same displayed leading coefficient. This is fixed-parameter asymptotic, not a uniform joint-limit estimate in r,U. The threshold and limit are sharp for THIS fixed pair in the actual family, not a poset-wide imbalance or failure of the balanced-pair conjecture. No source grade changes.



### 1205jx — unequal genuine stem lengths and sharp two-sided parameter surface

Retain exactly ju's actual structural model, except the independent lower chains F and X have lengths a,b≥1, not necessarily equal. Each precedes u. The fixed incomparable singleton i is above all F, below u, and incomparable with all X; j is above all X, below u, and incomparable with all F. Every actual Q label is above all F and below u, and either above all X or incomparable with all X. Q is incomparable with i,j. Q has arbitrary internal partial order consistent with these relations, and n=|Q| can vary freely. The optional independent components confined to the interval after both real chain endpoints and before u are incomparable with i,j,Q and give the common core shape U=1+p as in ju. No other retained labels or constraints are present. In this actual family the fixed pair i,j is balanced for every Q of arbitrary n if and only if both inequalities hold:
  U+1 ≥ 2b,
  2a/(b+1) − 4b/(a+1) ≤ U+1.
This is a directional surface because Q favors F. It is a sharp universal threshold for the PARTICULAR fixed pair within the stated family, not a statement about the existence of some balanced pair.

Proof. Let signed skew denote 2Pr(i<j)−1. A genuine exterior shuffle in which the F endpoint occurs first has separation d∈{1,…,b}; its count is S_d=binom(a+b−d−1,a−1). Its real union of gaps between the endpoints has Gamma shape d, and the common core has shape U. A shuffle in which the X endpoint occurs first has separation e∈{1,…,a}; its count T_e=binom(a+b−e−1,b−1). The same Q prefix expansion as ju applies in the first class, where α_k is the probability a uniform internal Q word's first k labels are all in the actual ideal incomparable with X. In the second class Q is entirely in the core, since every Q label follows the F endpoint. There is no assumed chain-exchange symmetry between the two classes.

Set D_d=U+d+n+1 and w_k(d)=binom(n,k)(d)_k(U+1)_{n−k}/(U+1)_n. After cancellation of the same positive homogeneous raw moment factor as ju (including e(Q), actual common-core component volume constants, and the common Dirichlet normalizer), the source word mass is D_d Σ_{k=0}^n α_k w_k(d), signed mass Σ_{k=0}^n α_k w_k(d)(d+k). The latter score is positive in every component. The target word mass is D_e and signed mass −e. Thus this is the true unpaired sum over both actual exterior classes.

For each d, normalized source component scores (d+k)/D_d increase k; α_k is nonincreasing, so by opposite monotone covariance its source word skew is at most the full α≡1 score. The exact Vandermonde/Beta-binomial computation in jv gives that source score d/(U+d+1), with no orbit denominator subtraction. Hence all source words have skew≤b/(U+b+1), and all target skews are negative. If U+1≥2b the full skew is strictly below 1/3 (positive target mass even at equality). Conversely, α≡1 is realized by actual Q with no X support. For n→∞ fixed a,b,U, its source word mass is D_d R_d with R_d=(U+n+1)_d/(U+1)_d. The actual source d=b class exists and dominates all smaller source d and all target classes. Therefore full skew tends b/(U+b+1); if U+1<2b an actual sufficiently large Q family violates the upper 1/3 fixed-pair bound.

For the lower bound, set S=Σ d S_d and T=Σ e T_e, N=ΣS_d+ΣT_e=binom(a+b,a). Keeping only k=0 in each source yields baseline skew
  G0(n)=(S−T)/[(U+n+1)N+S+T].
Each restored k≥1 has positive signed mass and positive total mass. If G0(n)≤0 restoration can only increase skew, since the resulting skew is a denominator-weighted mixture of G0(n) and positive scores. If G0(n)>0 restoration preserves positivity. Hence all actual Q have skew≥min(0,G0(0)): when S<T, G0(n) increases with n, and otherwise all are nonnegative. The baseline at n=0 is a genuine actual poset with Q empty, so the universal lower condition is sharp whenever it is relevant.

Hockey-stick sums give S=binom(a+b,a+1) and T=binom(a+b,b+1). For instance S=Σ_{h≥1}Σ_{d≥h}S_d=Σ_{h=1}^b binom(a+b−h,a)=binom(a+b,a+1). Thus S/N=b/(a+1), T/N=a/(b+1). The condition G0(0)≥−1/3 is exactly 2T−4S≤(U+1)N, yielding the second displayed inequality. Equality gives an actual balanced endpoint. This proves the claimed iff surface without any width/degree assumption or native sign table. If a=b=r, the second condition is automatic, recovering jv. If a≤b the second condition is automatic too; if a>b, the longer F stem can generate an independent opposite-direction imbalance already at Q empty, which is why the second structural parameter is necessary.

The common-core labels are actual independent components forced wholly inside W, as in ju. Adding artificial unconstrained volume factors or spectators with partial X support would invalidate this exact formula. Neither sharpness direction claims there is no other balanced pair. No source grade changes.


#### Exact finite-size extension of jx

For fixed a,b,U,n the true minimum of global skew over actual Q is G0(n) (all Q follow X, so α_k=0 for k≥1), and the true maximum is attained at α≡1 (no Q follows X). Indeed for k≥0 the aggregate source score is the mean of (d+k)/D_d with weights S_d D_d w_k(d). The likelihood ratio w_{k+1}/w_k increases d, so successive aggregate source scores increase. Combining the k=0 source with all targets gives precisely G0(n), which is less than the source k=0 mean (target scores negative). Thus k≥1 component scores all exceed G0(n), proving the minimum, and the monotone prefix-mixture proof of jw gives the maximum. If the actual Q ideal avoiding X has |D|≤q, the maximum instead is precisely the truncated prefix α_k=1_{k≤q} (realized by an actual Q chain with initial q avoiding X); this keeps true word weights.

With R_d as jv, the exact full maximum is
 Gmax(a,b,U;n) = [Σ_{d=1}^b S_d d R_{d+1} − T] / [Σ_{d=1}^b S_d D_d R_d + Σ_{e=1}^a T_e D_e].
This is a rational expression involving at most a+b terms after Vandermonde, not a finite native shape sign check. For every fixed a,b,U it increases strictly with n. Write A=U+n+1. In the source group each individual d-score equals d/(U+d+1) independent of n and increasing d. Its genuine mass ratio from n to n+1 is
 [(A+d+1)/(A+d)]·[(A+d)/A]=(A+d+1)/A,
which increases with d; hence the source conditional average is nondecreasing. In the target group the score −e/(A+e) increases strictly with n and decreases with e. Its mass ratio 1+1/(A+e) decreases with e, so the target conditional average also increases strictly. Further every source mass ratio is ≥1+2/A, and every target ratio ≤1+1/(A+1), making the source fraction increase strictly. Since every source score positive and every target score negative, global maximum increases strictly. The exact finite-size universal fixed-pair condition is G0(n)≥−1/3 and Gmax(a,b,U;n)≤1/3, with both extrema attained by actual Q as specified. This is stronger than the infinite-size surface when the source spectator count is small. Zero spectators and zero eligible Q are genuine, not formal limiting components. No source grade changes.


### 1205jy — two real independent opposite spectator components, exact complementary core gain

Extend the genuine unequal-stem model jx by replacing Q with two mutually incomparable induced subposets Q_F,Q_X of sizes n,m. Every Q_F label is above all F and below u and either above all X or incomparable with all X; every Q_X label is above all X and below u and either above all F or incomparable with all F. Each is incomparable with i,j and with the independent permanent core components defining U. Within each spectator subposet the actual partial order is arbitrary, respecting the stated support ideal, and there are no other actual constraints or labels. The independence of the two components is essential to this exact statement. Let α,β be their respective eligible-prefix spectra as before.

For a source exterior shuffle F endpoint first, Q_X is entirely forced into the common core W, contributing exact factor e(Q_X)W^m/m!. Consequently the Q_F prefix expansion uses true augmented Gamma core U+m. For a target shuffle X endpoint first, Q_F is wholly forced into W, and the opposite expansion uses U+n and β. Both types share exactly the common normalization factor e(Q_F)e(Q_X)(U)_{n+m+1}/(n!m!), besides the fixed permanent-core constant and homogeneous Dirichlet normalizer. Write D_d=U+n+m+d+1,
 w^F_k(d)=binom(n,k)(d)_k(U+m+1)_{n−k}/(U+m+1)_n,
 w^X_l(e)=binom(m,l)(e)_l(U+n+1)_{m−l}/(U+n+1)_m.
Then the true global signed numerator is
 Σ_d S_d Σ_k α_k w^F_k(d)(d+k) − Σ_e T_e Σ_l β_l w^X_l(e)(e+l),
and its true denominator is
 Σ_d S_d D_d Σ_k α_k w^F_k(d) + Σ_e T_e D_e Σ_l β_l w^X_l(e).
Thus, for all actual spectator supports and internal shapes with these sizes, a sufficient simple condition is
 U+m+1≥2b and U+n+1≥2a.
Indeed each source word positive skew is bounded by d/(U+m+d+1), and each target word negative skew has magnitude at most e/(U+n+e+1), using the same monotone prefix/Beta-binomial proof. Both signs have positive actual mass, hence strict global balance at equality. This exhibits an exact complementary mechanism: the opposing spectator count m improves the effective core against the X-stem separation b in the positive direction, while n improves the opposing direction against stem a. These are not assumed fixed extra markers on the advancing side; they are actually forced core only in the corresponding exterior class.

For finite n,m, the sharp exact extrema over all such actual supports are attained as follows: maximum skew at α≡1, β_l=0 for l≥1; minimum at α_k=0 for k≥1, β≡1. To prove, hold β fixed and aggregate source states over d. Their scores increase k by the same likelihood-ratio argument in jx. The combined k=0 plus target baseline is less than the source k=0 average because all target scores negative. Every later k increases the prefix ratio; nonincreasing α is a convex mixture of such steps, with their true denominators as weights. Thus α full maximizes, α truncated at zero minimizes, independently of β. The mirror statement holds for −G with β varying and α fixed, proving the joint extrema. The extremizing support patterns are actual: the full expansion component has no opposite stem predecessor, the zero-prefix component follows both stems. This does not require choosing a sign after seeing an exterior word.

Explicitly let R^F_d=(U+m+n+1)_d/(U+m+1)_d and R^X_e=(U+n+m+1)_e/(U+n+1)_e (with the shifted index d+1 or e+1 for the same expression). Then exact maximum and minimum are
 Gmax = [Σ S_d d R^F_{d+1} − T] / [Σ S_d D_d R^F_d + Σ T_e D_e],
 Gmin = [S − Σ T_e e R^X_{e+1}] / [Σ S_d D_d + Σ T_e D_e R^X_e].
Universal fixed-size balance holds exactly iff these extrema lie between −1/3 and 1/3. If n and m may vary arbitrarily, the sharp uniform necessary and sufficient criterion is U+1≥2 max(a,b): sufficiency is the simple complementary condition; necessity by taking one component empty and letting the other (no opposite stem support) grow, as jx and its mirror force actual limiting skew b/(U+b+1) or −a/(U+a+1). These are sharp fixed-pair boundaries within an actual independent two-spectator model, not full-poset conjecture counterexamples. No source grade changes.


### 1205jz — arbitrary partial cross-stem supports: all sharp finite extrema persist

In jy, remove the restriction that each Q_F label either follows all X or is incomparable with all X. Instead each may have an arbitrary actual initial prefix of X as predecessors (possibly empty/full). Similarly Q_X labels may have arbitrary initial F prefixes. They still follow all their own stems, precede u, are mutually incomparable across the two groups, and are incomparable with i,j and the permanent independent core components. Their internal partial orders are arbitrary consistent with the support data. No other labels/relations. This removes the one-cut support restriction while preserving the actual independent decomposition. The exact prefix polynomial generally no longer applies. Nevertheless ALL jy finite-size sharp extrema, its simple sufficient parameter inequalities, and its sharp uniform threshold remain valid for this enlarged genuine family. The same actual full/zero cross-support models attain the extrema.

Proof for the positive source class F endpoint first. The remaining X suffix has d names, all consecutive in the true retained lower word. Its J region (from the F endpoint to the X endpoint) is a sum of d independent unit Gamma gaps in raw coordinates; the core W ends at u and has shape U before the partner/spectator weighting. Q_X is wholly after the X endpoint, because it follows all X; its possible partial F supports are already satisfied because F is completed. Thus its actual volume is exactly e(Q_X)W^m/m!. In particular all Q_X actual constraints and true weight are accounted for. Root intervals i,j have lengths J+W,W; conditional skew is exactly R=J/(J+W) regardless of the spectator positions.

Let P0=J+W, and V_d be the actual feasible volume of Q_F, including its full internal order and all actual cross-support floors. Its full-extension reference is e(Q_F)P0^n/n!, corresponding to no cross X support; its core-only reference is e(Q_F)W^n/n!, corresponding to all X support. These are actual posets in the family, not virtual unweighted comparators. Pointwise the actual volume is between the two: each feasible point lies after the F endpoint and before u, and every internally legal assignment wholly after the X endpoint is feasible.

For the full-extension reference law, after integrating both fixed roots and both spectator volumes, the J and W factor is W P0^{n+1} times W^m times the permanent-core factor. Thus normalized gap proportions have their exact Gamma angular law: J consists of d unit gaps, W has effective shape U+m+1. The extra P0^{n+1} tilt affects only the total and not these ratios. In particular R~Beta(d,U+m+1) independent of the J internal proportions. The actual source law relative to this reference has likelihood factor
 h_d=V_d/(e(Q_F)P0^n/n!),   0<h_d≤1.
Because the ratio is scale invariant, h_d depends only on normalized gap proportions. At fixed internal J proportions, normalize the F endpoint to 0 and u to 1. Every actual Q_F lower floor is either 0 (all its actual X predecessors occur before or at the F endpoint) or R times a fixed cumulative J proportion (last actual supported X prefix endpoint). As R increases, all floors are nondecreasing. The true Q_F feasible domain in these normalized coordinates shrinks by inclusion; no change to its internal order, all its upper bounds remain 1. Hence h_d is nonincreasing in R. Conditional opposite covariance therefore gives E_ref[R h_d]≤E_ref[R] E_ref[h_d], first at fixed J proportions, then averaged (E_ref[R] is independent of those proportions). Actual per-source-word skew is at most d/(U+m+d+1).

Across d, couple reference normalized proportions by using the same independent Gamma W and the last d unit J gaps, then append one independent unit gap at the LEFT when passing to d+1. This describes exactly the true gamma angular marginal for each d; their total scale tilts need not coincide and are irrelevant to these scale-invariant functions. The fixed X prefix labels corresponding to the last d positions are unchanged. A normalized floor previously positive has old cumulative distance x from the F endpoint, total P0≥x; adding new left gap z replaces x/P0 by (x+z)/(P0+z)≥x/P0. A floor previously zero either stays zero or becomes nonnegative if the corresponding fixed X label newly becomes part of the suffix. So every actual Q_F floor is nondecreasing under this coupling, h_{d+1}≤h_d pointwise, and its reference expectation is nonincreasing d. The actual source d-word aggregate mass relative to the full-extension source reference mass is precisely E_ref h_d (all S_d words of the same d have the same feasible normalized floors, since earlier X supports are already satisfied). Thus the true d distribution is tilted away from large d relative to the full source reference. Its own source skew is at most the full-reference mean of the increasing score d/(U+m+d+1), by monotone covariance on the finite d line. Its total source mass is also at most the full-reference mass.

For the core-only reference law, both groups' spectator volumes are W powers. The J,W root volume factor gives angular J shape d, W effective shape U+m+n+1, with total P0 extra tilt only. The actual likelihood factor relative to this reference is
 g_d=V_d/(e(Q_F)W^n/n!)≥1.
Normalize instead the X endpoint to 0 and u to 1 (divide by W). All Q_F lower floors are nonpositive. A floor is either −J/W, for a support already satisfied at the F endpoint, or minus the distance from a remaining supported X label to the X endpoint divided by W. At fixed J internal proportions these floors are nonincreasing in J/W, equivalently in R. Thus the actual normalized feasible region expands by inclusion, g_d nondecreasing in R. Internal constraints and the fixed common upper bound remain unchanged. Same conditional covariance gives actual per-word skew≥d/(U+m+n+d+1). These likelihood factors are integrable under their true reference law because the actual Q_F volume is at most the full reference volume, itself finite after gamma integration. Ratios on null endpoint configurations are interpreted by continuity or ignored.

Under the same left-append coupling, now with W of core-only shape, every normalized floor is nonincreasing: it is exactly minus the sum of the last min(d,b−s) J gaps divided by W for cross-support prefix length s∈{0,…,b} (s=0 corresponds to the F endpoint, and the same expression holds whenever all supported X precede or equal F). Appending a left gap leaves this sum unchanged or increases it. Hence g_{d+1}≥g_d pointwise, and the true d weights relative to the core-only reference tilt toward large d. The source conditional skew is therefore ≥ the core-only source average of the increasing score d/(U+m+n+d+1); total actual source mass ≥ core-only source mass.

The negative target class is exactly the reflected argument for Q_X, with absolute skew and own lengths e. For every actual support data, its total mass and mean absolute skew lie between the corresponding core-only and full-extension target references in the same directions. The overall skew is (M_+ s_+ − M_- s_-)/(M_++M_-), with all masses positive and s_+,s_->0. This expression increases separately in M_+,s_+ and decreases separately in M_-,s_-. Thus its global maximum is bounded by taking the FULL positive source reference and the CORE-ONLY negative target reference; both choices are simultaneously realized by the genuine global support data that Q_F has no X predecessors and Q_X follows all F. Global minimum is the reverse. These are exactly the two sharp formulas in jy, including the factors D and R and actual shuffle counts. In particular the simple sufficient conditions U+m+1≥2b, U+n+1≥2a and the uniform sharp threshold U+1≥2max(a,b) survive. This proof uses actual order-polytope monotonicity and true Gamma angular coupling, not a coefficient assumption for the partially supported spectator or a selection of comparison by word. The one-spectator theorem jx likewise extends by setting m=0, including its exact unequal two-sided universal surface. All boundary sharpness examples remain actual. No source grade changes.


### 1205ka — arbitrary internal comparisons between the two spectator classes, new exact prefix-extremal criterion

Further broaden jz: retain its actual two stems, fixed pair, common upper u, and independent true permanent-core components defining U. The spectator union Q is now an arbitrary actual induced poset of N=n+m labels, partitioned into n labels Q_F that follow all F, and m labels Q_X that follow all X. Labels in either class may also follow an arbitrary initial prefix (possibly all) of the other stem. Actual comparisons BETWEEN Q_F and Q_X are now unrestricted, provided the stated poset exists; transitive support requirements are understood as actual, not merely generating edges. The entire Q is incomparable with i,j and independent of the permanent core components; all Q precedes u. A label following both stems may be assigned either class in this fixed partition. No other labels or constraints. The partition is fixed globally before any retained word.

For these parameters, define D_d=U+N+d+1 and
 w_k(d)=binom(N,k)(d)_k(U+1)_{N−k}/(U+1)_N.
With actual S_d,T_e as jx, the new exact upper extremum is
 Gmax = [Σ_{d=1}^b S_d Σ_{k=0}^n w_k(d)(d+k) − T] / [Σ_{d=1}^b S_d D_d Σ_{k=0}^n w_k(d) + Σ_{e=1}^a T_e D_e],
and exact lower extremum is
 Gmin = [S − Σ_{e=1}^a T_e Σ_{l=0}^m w_l(e)(e+l)] / [Σ_{d=1}^b S_d D_d + Σ_{e=1}^a T_e D_e Σ_{l=0}^m w_l(e)].
Unlike jy these truncated prefix sums generally do not simplify to the independent component Vandermonde ratios. Their extrema are over arbitrary actual internal Q orders and partial cross supports of these classes, and both extrema have actual realizations. There is no dependence on the actual width of Q and no native shape sign table.

Proof. In a positive source chart F endpoint first, only Q_F labels can enter J before the X endpoint; Q_X all follow X. Write an actual uniform internal Q linear-extension word, and choose k of its successive positions to lie in J, with the other labels in W (necessarily its first k in J). Given k, the early coordinates are sorted k independent uniforms in J and the remaining coordinates sorted N−k independent uniforms in W. Internal order of the entire Q word is valid and all suffix floors are already satisfied. The early order is feasible exactly when its first k labels belong to Q_F and each early coordinate satisfies its actual last supported X prefix floor, or the F endpoint when that floor is earlier. Conditional on J internal angular coordinates this defines a probability h_{d,k}. Hence the true Q volume is the exact sum
 e(Q)/N! · Σ_{k=0}^n binom(N,k) J^k W^{N−k} h_{d,k}.
This valid expression restores real labels, comparabilities, and order-statistics; it does not assume component independence. Its constant factor e(Q)/N! depends on the actual Q, but is common to all original exterior words and cancels globally after integration.

For fixed internal J angles, h_{d,k} is nonincreasing k: use the same internal Q word and couple sorted uniforms for k and k+1 by adding one independent uniform coordinate; each of the first k order statistics can only decrease and the new event requires one further actual label and floor. For fixed k, use the left-append unit Gamma coupling from jz, now normalizing by J (not by J+W). Every fixed actual X-prefix floor measured in [0,1] relative to J is nondecreasing d: if positive, x/J changes to (x+z)/(J+z)≥x/J, and a previously zero floor remains zero or increases. Thus h_{d+1,k}≤h_{d,k} under this coupling. Let α_{d,k} be the expectation of h_{d,k} under the ordinary Dirichlet unit proportions of the d J gaps. Because total J powers are independent of these proportions, the SAME angular averaging is correct for every marked Gamma term k; W factors do not change it either. Consequently the true nonnegative α_{d,k} are nonincreasing separately in both d and k, α_{d,0}=1, and zero for k>n.

After restoring original fixed-root volume W(W+J), the actual source mass and signed numerator are respectively
 Σ_{d=1}^b S_d D_d Σ_{k=0}^n α_{d,k} w_k(d),
 Σ_{d=1}^b S_d Σ_{k=0}^n α_{d,k} w_k(d)(d+k).
The canceled positive common factor includes e(Q)(U)_{N+1}/N!, optional fixed-core constants, and the common homogeneous Dirichlet normalizer. The reference source with α_{d,k}=1 for k≤n is a genuine poset in the family (choose all Q_F below all Q_X and all Q_F with no opposite X support, then Q_X automatically follows both stems, with arbitrary internal orders of the separate groups). Its actual true source mass is an upper bound on the actual source mass.

For conditional source skew, hold k fixed and use the reference d weights S_d D_d w_k(d). Actual weights have additional nonincreasing d factor α_{d,k}. Since the reference component score (d+k)/D_d increases d, the conditional actual k-state score is at most the reference k-state score (if the actual state has positive mass). Furthermore reference d weights shift stochastically upward as k increases because w_{k+1}(d)/w_k(d) is increasing d, and reference k-state scores increase k. The mass of an actual k-state relative to its reference k-state is E_{ref,k} α_{d,k}, which is nonincreasing k: first use α_{d,k+1}≤α_{d,k}, then the higher d distribution against the decreasing function α_{d,k}. Thus the actual k distribution tilts toward smaller k, and the actual conditional source mean is bounded by the entire reference conditional source mean. This comparison of true two-dimensional weights, first d then k, is necessary: mere upper bounds on individual coefficients would not suffice to control a signed average.

The lower comparison for the same source class uses the true core-only reference for all Q, volume e(Q)W^N/N!. The normalized volume ratio g_d=V_d/(e(Q)W^N/N!) is nondecreasing in J/W and under d left-append as in jz. The argument works for any Q internal comparisons: every Q floor in coordinates from the X endpoint scaled by W is nonpositive, depends monotonically on the actual support cutoff (Q_X floor zero, due own X support), and the entire normalized true Q feasible region expands by inclusion, preserving all internal relations. The reference Gamma angular W shape is U+N+1; true covariance gives per-d source skew≥d/(U+N+d+1), and d marginal tilts toward larger d, giving true source mean≥core-only reference source mean, as well as source mass≥core-only mass.

Apply the reflected statements to negative target group (absolute skew, replace n by m and d by e). The signed full average increases with positive class mass and mean, decreases with negative class mass and mean. Hence maximum bounded by the truncated source reference and core-only target reference, realized SIMULTANEOUSLY by the actual ordinal Q_F<Q_X model described above (target all Q follows the F endpoint: Q_F directly, Q_X by transitivity). Minimum realized by the opposite ordinal Q_X<Q_F model, with no F support on Q_X. This proves the two exact formulas. For fixed sizes the interval condition Gmin≥−1/3 and Gmax≤1/3 is necessary and sufficient for uniform balance of this fixed pair throughout the actual model. It may be weaker than jy's complementary independent-component sizes theorem: the imposed comparabilities can encourage a larger early fraction. No claim the independent-core gain U+m or U+n survives arbitrary inter-component relations.

If both n,m are arbitrary, the same sharp uniform threshold U+1≥2max(a,b) still holds: compare each truncated source Gamma spectrum against its full prefix k≤N, whose individual d score is d/(U+d+1); target mirrored. Necessity follows from an empty opposite group and arbitrarily large advancing group, as before. The entire mechanism remains a theorem for the fixed actual pair in a specified real support family, not a solution of the conjecture or any new D9 coverage count.

Edge case clarification for ka extremizers: in the maximum model explicitly impose that every Q_X label follows all F as well as all X. This is automatic by transitivity if n>0 and Q_F<Q_X, but must be imposed directly if n=0. In the minimum model explicitly impose that every Q_F follows all X as well as all F, including m=0. Neither extra requirement changes the desired advancing source/target spectrum; both are permitted actual support choices. Thus the claimed simultaneous extrema hold also for empty classes.


### 1205kd — identify a common-core fixed-pair theorem directly from actual support sets

Let P be any finite poset and i,j two fixed incomparable labels with identical actual strict upper sets U(i)=U(j)=U (the entire transitive upper sets, not just covers). Put E=D(i)∪D(j), where D denotes the actual strict lower set. All other labels S=P\(E∪U∪{i,j}) are incomparable with both i,j. From the real support graph E<U (every E label below every U label, through i or j); no S label can precede an E label (it would then precede i or j), and no S label can follow a U label (it would then follow both i,j). These conclusions use transitivity, and E, U or S may be empty.

Define F0={s∈S: every label of E is below s and every label of U is above s}. Let K be any true order ideal of the induced poset S contained in F0. Equivalently the largest such K consists of those s∈F0 all of whose actual S predecessors are also in F0. This is a directly recognizable actual support-graph guard. Let k=|K| and b=max(|D(i)\D(j)|,|D(j)\D(i)|). Then the following degree- and width-independent sufficient condition guarantees a balanced pair:
  k+2 ≥ 2b.
In fact the absolute skew of this specific pair, |2Pr(i<j)−1|, is at most b/(b+k+2). For nontrivial differing lower sets equality in this last upper is allowed; no claim of a strict universal bound. If lower sets equal, same-upper true twins give exact probability 1/2. The reflected theorem applies to identical lower sets and differing upper sets.

Proof. Remove i,j,S and condition on any genuine linear-extension word of the retained E∪U. It is a lower E word followed by an upper U word, thanks to E<U. In the order-polytope realization, conditional fixed retained word has ordinary ordered-uniform spacings, i.e. Dirichlet unit gaps (before restoring removed labels). Their actual posterior weight is the full volume of the removed label domain, not assumed uniform across words. The fixed pair actual lower endpoints are max coordinate of D(i), max coordinate of D(j) (sentinel 0 if empty); their common upper endpoint u is min coordinate of U (sentinel 1 if empty). If the lower endpoints agree, the twin-window conditional skew is zero; i,j incomparable with S, hence their true coordinates are independent uniform on those identical windows given the retained coordinates and any S configuration.

Otherwise call earlier lower endpoint l0 and later l1. Let J=l1−l0, W=u−l1, P0=J+W=u−l0 and R=J/P0. Since l1 is the last actual E coordinate, W is one real gap, possibly an end gap to sentinel. Every retained name in (l0,l1] is in the exclusive lower set of the late-root label, because all predecessors of the early-root label are at or before l0; conversely the number d of such names equals the number of real unit gap constituents in J. Thus d≤b, even when the actual exclusive lower sets are highly nonchains or the common lower set interleaves with them. Conditional on P0, all exterior gap coordinates, and J's internal normalized proportions, R has raw distribution Beta(d,1) and is independent of these conditioned angles by ordinary Dirichlet neutrality. (For empty early lower set use l0=0; no change.)

The two root windows have lengths P0,W and are independent conditional retained coordinates, since the fixed pair incomparable each other and with all S. Their actual volume factor is P0 W. Their signed skew, with sign according to which fixed root has earlier lower endpoint, is R; this is the elementary two same-upper uniform interval formula. We never choose a comparison after seeing the exterior word: either sign is bounded in absolute value for the same fixed pair.

Restore the ENTIRE actual spectator poset S as follows. Every K label is forced between l1 and u by its true full support, and its coordinate can be written l1+W z_s, z_s∈[0,1]. Keep actual coordinates of S\K in their original absolute [0,1] interval, including those that may occur before l0 or after u. All internally legal inequalities are imposed. The change of variables for K contributes Jacobian W^k. When R increases with P0 and the specified exterior/angle parameters held fixed, l1=l0+R P0 moves right, W shrinks, and every retained E coordinate in (l0,l1] moves weakly right linearly; retained E coordinates earlier than l0 and all U coordinates remain unchanged. Each K coordinate l1+W z_s also moves weakly right for every fixed z_s. K's internal order stays unchanged in z coordinates; its entire E/U support is already satisfied. All actual S\K lower constraints from E become tighter or unchanged, and actual upper constraints from U stay fixed. No reversed constraints from S to E, or U to S, exist by the genuine support observations above. Every cross relation between K and S\K goes only from K to S\K because K is an actual order ideal of S; these constraints tighten as K coordinates move right. All other constraints wholly within S\K are unchanged. Therefore the normalized feasible domain in the joint variables z_K and coordinates of S\K shrinks by inclusion. In particular V_S/W^k is a nonnegative nonincreasing function of R under the stated true conditioning. No independence of K from S\K or of arbitrary spectator subsets is assumed; all actual internal S comparabilities and outside supports are retained.

The original posterior law for R conditional those exterior variables is its raw Beta(d,1) tilted by P0 W V_S. Factor W^k from V_S as proved. Since P0 fixed, this is Beta(d,k+2) tilted by the nonincreasing function V_S/W^k. Opposite covariance (or monotone likelihood ratio) bounds its actual E[R]≤d/(d+k+2). This applies under every positive-volume conditioning; all null endpoint configurations may be omitted, and integrating with the true original posterior exterior weights preserves the same bound by b/(b+k+2). The fixed pair is balanced whenever this is ≤1/3, equivalent to k+2≥2b. This is a true pair-support and spectator-ideal theorem, not a double-chain or common-support cube assumption. The use of the full actual equal upper sets is essential to the proof; upper support differences are not treated here.

#### Actual nonchain example with coupled forced core

Take incomparable lower labels f1,f2,x1,x2 (four-label antichain), fixed roots i above f1,f2, j above x1,x2 only, and common top u. Add k1<k2, each above all four lowers, below u, incomparable i,j. Add v above f1 only and below u, incomparable i,j,k1,k2. Add w above both k2 and v, below u, incomparable i,j; all relations by transitive closure, no others. Then S={k1,k2,v,w}; F0={k1,k2,w}, and its largest S order ideal K={k1,k2}, because w has actual predecessor v outside F0. K is linked by actual comparisons to S\K (k2<w); it is not an independent permanent-core component. v has only partial own-side support, and both exclusive lower sets are two-element antichains, not chains. U(i)=U(j)={u}, b=2,k=2, so the theorem guarantees the fixed i,j balanced. This example has maximum antichain size4: lower four attain it; another antichain {i,j,k1,v} attains4; any antichain with a k label excludes all lowers and other k labels, and can contain at most i,j,v (or w not both k), while without k,w, replacing f1 by v only retains one label in that slot and adding i or j excludes its two respective lower labels. No claim other mechanisms fail. The example exhibits graph-identifiable applicability beyond the earlier actual independent two-chain models.

#### Why the actual order-ideal guard cannot be replaced by mere forced-core label count

A real local obstruction: with retained stems ending f then x, shared upper u, let one spectator v after f only, another t after f,x, both before u, and v<t. Then actual forced-core set {t} is NOT an S ideal. The true joint volume is J W+W²/2. Dividing by W gives J+W/2=P0(1+R)/2, increasing rather than decreasing in R. Under true pair weight P0 W and d=1, using t as fictitious core mark would predict mean at most1/4, but actual Beta(1,3) tilt by (1+R) gives (1/4+1/10)/(1+1/4)=7/25>1/4. This only disproves the false per-word inequality, not pair balance.

Stronger genuine global countercontrol: use actual equal lower chains F,X of lengths 2, top u, roots i,j as above, and spectator Q_F of size n following F only (no X support) with every Q_F label below both Q_X labels, Q_X of size2 following BOTH F,X. Q_F and Q_X may each be an antichain internally. All spectators incomparable i,j, all below u. Then exactly two spectator labels are forced wholly in the common core, but neither lies in a forced-core S ideal because both have all Q_F predecessors. Naively counting them would give b=2,k=2, false balance for the fixed pair. The actual ordinal relation is precisely 1205ka's positive extremizer, N=n+2, U=1, prefix cutoff k≤n. For d=1,2 its exact w_k(d) are (N−k+1)/(N+1) and (k+1)(N−k+1)/(N+1), respectively. The actual two source/target shuffle counts are N_1=2,N_2=1. At n=6,N=8, summing only k=0,…,6 (true Q_F prefix) gives after multiplying common masses by9: source d1 signed140, mass462; source d2 signed756,mass1680. Target d1 signed−9,mass99; target d2 signed−18,mass108. Thus the exact full fixed-pair skew is
 [2(140−9)+756−18]/[2(462+99)+1680+108] =100/291 >1/3.
This is a genuine finite fixed-pair imbalance, not a conjecture counterexample. As n→∞ the omitted k=N−1,N terms have bounded weight, while the true d2 total source weight grows like N²/6 and d1 like N/2; the fixed skew tends1/2. Hence the actual ideal condition, or another valid retained weight mechanism, cannot be dropped just because there are many forced core descendants. No source grade changes.



### Global true private-predecessor module monotonicity, with no width or degree bound

Let P be any finite poset, c a fixed actual element, x∥c. Form P_d by adjoining an arbitrary d-name internal poset A (d≥0, empty allowed), with every A name below c and hence below every strict successor U_P(c), and no other cross relations to P. In particular there is no actual original predecessor of A and every original name outside {c}∪U_P(c) is incomparable to every A. These are exact full supports. We compare only different internal A modules under this same attachment.

**Theorem.** The actual uniform-linear-extension probability P_d(c<x) is nonincreasing in d, regardless of A's internal order. Thus any fixed upper comparison bound P_{d0}(c<x)≤q persists for all d≥d0. No claim of two-sided balance persistence.

Proof: use uniform Lebesgue measure on the order polytope of an actual poset, which gives uniform extension order because every linear-extension simplex has equal volume. Given all original coordinates with c coordinate t, A coordinates range exactly over t times the internal A order polytope, because all other external upper constraints follow from A<c and no lower/cross constraints exist. Hence its volume is e(A)t^d/d!; integrating A gives the original P order-polytope law tilted by t^d, with the constant cancelling. The marginal t at d≥d0 is therefore the true d0 marginal reweighted by t^{d−d0}, increasing in t.

It remains to prove that f(t)=P_original(c<x | c coordinate=t) is nonincreasing for 0<t<1. Condition c=t and translate every other coordinate by −t. The resulting domain is the ordinary order-polytope inequalities among P\{c}, with coordinate boxes:
strict predecessors of c: [−t,0];
strict successors of c: [0,1−t];
incomparable to c: [−t,1−t].
These are precisely the true constraints; the translation has determinant1. If t2>t1, each lower and upper endpoint weakly decreases. Uniform measures on these two domains are stochastically ordered downward: take the broad intermediate domain with lower endpoints from t2 and upper endpoints from t1. It is an order-constraint region intersected with a box, closed under componentwise min/max; the constant density is log-supermodular, so ordinary continuous FKG applies. The t2 law is this broad law conditioned on the decreasing event that every coordinate is within its smaller upper bound; the t1 law is the broad law conditioned on the increasing event that every coordinate exceeds its larger lower bound. Both events have positive volume for interior t (choose predecessor coordinates strictly below0, successor coordinates strictly above0, and compatible order elsewhere). For any increasing bounded test function, FKG puts its t2 expectation at most that under the broad law, and the latter at most its t1 expectation. In particular the increasing indicator of the translated x coordinate being positive has nonincreasing expectation. That indicator is exactly c<x. This gives f(t) monotone without assuming independent original x or exterior coordinates.

Finally the expectation of a decreasing f under the increasing t^{d−d0} tilt cannot increase (one-dimensional covariance). This proves the theorem on the *full original law* of each actual P_d, not just a fixed exterior fiber. It subsumes the H=1/c-before-all-exterior case of 1849 even when x has variable true rank in B. If added A has an extra external upper support not in {c}∪U(c), its volume instead depends on a minimum of several coordinates, so this theorem does not apply; nor does it allow arbitrary external lower bounds on A.

The 1848 countercontrol B={x}, b<x,b<c, x∥c with A privately below c gives P_d(x<c)=(d+2)/(d+4), so a pair initially balanced can later lose balance in the increasing orientation. This is not a counterexample to the finite-poset balanced-pair conjecture.

#### Quantitative actual rank consequence under a true upper-support guard

Assume additionally x<y for every y∈U_P(c) (vacuous if c maximal), and let N=|P\({c}∪U_P(c))|. Then
P_d(c<x)≤N/(d+N+1).
Indeed freeze any actual LE of P\{c}. Let g=#original names before the insertion c. Its legal integer range is [l,u], where l=rank last strict predecessor (0 sentinel), u=rank first strict successor−1 (end sentinel). x has rank r≤u by the support guard. Each true g insertion carries weight e(A) binom(d+g,d), the exact A interleaving into the g earlier original names. Then c<x iff g<r. The largest such weighted probability for fixed u occurs at l=0 and r=u, yielding
Σ_{g=0}^{u−1}binom(d+g,d)/Σ_{g=0}^u binom(d+g,d)=u/(d+u+1)≤N/(d+N+1).
The bound holds on every actual outside word regardless of its true weight; averaging gives full law. It is sharp with P\{c} a chain of N names, x its top, and c isolated (then A<c is the only added cross relation). This guard does not follow merely from x∥c.

#### Unconditional decay in d (optional)

Even without the preceding x<all U(c) guard, P_d(c<x)→0 as d→∞. Write N as above, q=|U(c)|. Given c=t, fix all U(c) coordinates in [t,1]. The remaining N labels form an actual ideal after removing c and U(c); every conditional upper cap on them (from c or U(c)) is ≥t. Their legal order-polytope volume is at least t^N times the full remaining internal order-polytope volume V, by scaling [0,1]→[0,t]. The volume with x>t is at most V(1−t^N), since that event implies some remaining coordinate exceeds t, and the entire [0,t] scaled polytope has volume t^N V. Thus uniformly in the fixed U(c) coordinates, the conditional probability ≤(1−t^N)/t^N (truncate at1). This tends to0 as t→1. The true t^d tilt concentrates at1, since the original density has positive mass on every interior interval adjacent to1. Consequently the asserted unconditional decay follows. More explicitly, integrating the U(c) internal polytope volume (1−t)^q e(U(c))/q! and cancelling common constants yields
P_d(c<x)≤B(d+1,q+1)/B(d+N+1,q+1)−1,
again truncated at1. The beta ratio is Π_{j=1}^N (d+q+1+j)/(d+j), tending to1. All probabilities and inequalities involve actual original coordinates and actual caps; no poset enumeration.


### A large true private predecessor chain forces a balanced pair with any fixed original incomparable

Same actual full-poset private attachment as 1851. Start from arbitrary finite P, choose actual c and x∥c. Adjoin a true chain A=(a_1<...<a_d), all a_i<c (and hence below U_P(c)), every a_i incomparable with all original names outside {c}∪U_P(c), no other cross constraints. Let N=|P\({c}∪U_P(c))|≥1, q=|U_P(c)|. These are real counts. For d≥6 let
R_d=B(d+1,q+1)/B(d+N+1,q+1)=Π_{j=1}^N (d+q+1+j)/(d+j).
A sufficient condition for an actual balanced pair {x,a_i}, with 2≤i≤d−1, is
[2N/(d+1)]·B(d+2,q+1)/B(d+N+1,q+1)≤1/3,
and [N(q+3)/(d+q+2)]·R_d≤1/3.
Both left sides tend to zero as d→∞. In particular for every original finite P and fixed x∥c a sufficiently large real private predecessor chain forces a balanced pair involving x and one of the new chain names. This is a conditional cross-width/degree result, not a statement that adjoining an arbitrary non-chain module must create such a pair.

Proof. Use the original order-polytope law of P_d. Given c=t and all U(c) coordinates, let R be the actual remaining N original labels, an ideal in P\{c}. All external upper caps on R from c and U(c) are at least t, and there are no other cross constraints. The full internal R order-polytope has volume V=e(R)/N!; the conditioned volume is between t^N V and V (scale the full polytope into [0,t]). The actual chain A, conditionally independent of R given t,U(c), has coordinates equal to the ordered statistics of d independent U[0,t] variables. Its conditional volume is t^d/d!.

In the full internal R order polytope, for any fixed x and s∈[0,1], the volume of x<s is ≤V[1−(1−s)^N]≤VN s, by conditioning its LE and bounding by the minimum of N uniforms. Likewise the volume of x>s is ≤V[1−s^N]≤VN(1−s), using maximum. The capped numerator is no larger than these full-polytope bounds. Thus after first averaging A order statistics, using E[a_2|t]=2t/(d+1) and E[a_{d−1}|t]=(d−1)t/(d+1), the unnormalized conditional R-volume numerators are bounded by VN·2t/(d+1) and VN·(1−(d−1)t/(d+1)), respectively. The actual U(c) volume factor is (1−t)^q e(U(c))/q!, all true caps of R already handled by the uniform volume bounds; the t^d/d! is retained exactly. The total denominator is at least V times ∫t^{d+N}(1−t)^q dt times these common constants. Integrating yields exactly the two stated bounds for P(x<a_2) and P(a_{d−1}<x), using B(d+2,q+1)/B(d+1,q+1)=(d+1)/(d+q+2). No approximation or induced-law substitution.

Now f_i=P(x<a_i) is nondecreasing in i. For every 2≤i≤d−2, its increment is P(a_i<x<a_{i+1}). Conditional on all original coordinates (including x=s,c=t), it equals 0 when s≥t; otherwise it is the binomial point probability binom(d,i)p^i(1−p)^{d−i}, p=s/t, by actual A order-statistic law. Its maximum over p∈[0,1] is M_{d,i}=binom(d,i)(i/d)^i(1−i/d)^{d−i}. The ratio M_{d,i+1}/M_{d,i}=f(i)/f(d−i−1), where f(k)=(1+1/k)^k is increasing (derivative of k log(1+1/k) positive by log(1+z)>z/(1+z)). Thus M_{d,i} decreases toward the center and is symmetric, so for 2≤i≤d−2 its maximum is M_{d,2}=2(d−1)/d(1−2/d)^{d−2}. For real d≥6 this decreases: logarithmic derivative equals log(1−2/d)+2/d+1/[d(d−1)] < −2/d²+1/[d(d−1)]<0. Hence M_{d,i}≤M_{6,2}=80/243<1/3. This conditional bound survives the full original mixture.

Under the stated sufficient bounds f_2≤1/3 and f_{d−1}≥2/3. Each intervening jump is strictly less than1/3, so either an endpoint equals threshold or some actual fixed index i with 2≤i≤d−1 satisfies 1/3≤f_i≤2/3. Since x∥a_i is an actual relation, this is a balanced pair.

All quantities are dimension/degree-free structural conditions; no rank scans and no numerical parameter search is part of proof. The threshold is sufficient, not claimed sharp.

#### Simple explicit integer threshold

Both beta conditions follow from the single conservative, hand-readable threshold
d ≥ 4N(q+3).
Indeed d≥12≥6 and
R_d ≤ (1+(q+1)/(d+1))^N ≤ exp(N(q+1)/(d+1)) < exp(1/4) < 4/3
(the last bound follows from e^s<1/(1−s) at 0<s<1). The second beta bound is at most N(q+3)R_d/(d+q+2) < (1/4)(4/3)=1/3. The first beta ratio is R_d times (d+1)/(d+q+2)<R_d, while 2N/(d+1)≤1/[2(q+3)]≤1/6, giving <2/9. Thus no implicit numerical beta check is required for this corollary. This is not claimed optimal.


### 1865 — exact many free prefix marker order statistics, arbitrary number

In a true retained word, restore n mutually incomparable named labels, each allowed the genuine prefix of A_i slots, no extra cross constraints. Sort caps a_1≤...≤a_n, retaining original names (ties any order). Sequentially restore them in this cap order. At step j every previous restored label lies weakly before the j-th actual cap, so the available slots are exactly b_j=a_j+j−1. This number is independent of previous choices. Uniform independent choice among these slots therefore induces uniform law on final genuine restored words, total W_n=∏b_j. This is a direct bijection; same-slot orders are kept.

For i<j, let R_i(k) be actual rank of label i among retained word plus first k labels, with rank counted as number of legal preceding slots (rank1 is initial). At creation i, E R_i(i)=(b_i+1)/2. For k>i before j, all slots up to that rank are legal since a_k≥a_i, so probability the next label is before i is R_i(k−1)/b_k, exactly. Thus E R_i(k)=(1+1/b_k) E R_i(k−1). Consequently
P(label j before label i)= (b_i+1)/(2b_j) · ∏_{i<k<j}(b_k+1)/b_k.
This yields all reverse pair probabilities. In particular for n3, it recovers the three ratios in 1862; the formula is independent of later labels and works for arbitrary n, widths, and cap values.

For a true external retained point at rank r with r≤a_i and r≤all prior caps a_k (k<i), its expected rank before restore i is r∏_{k<i}(1+1/b_k), by the identical argument. Hence P(label i before that point)=r/b_i · ∏_{k<i}(b_k+1)/b_k. For r=1 the assumption is automatic; this is exact first-gap occupancy regardless of cap order. More generally if previous caps smaller than r, their insertion certainly precedes the retained point; define R(r,0)=r, and update R→R+1 on a_k<r or R→(1+1/b_k)R on a_k≥r; at step i probability is 1 if a_i<r, or R(r,i−1)/b_i if a_i≥r. All updates are expectations of true ranks, not independent-event approximations.

Illustrative partial application (not an additional proof grade) to original tag49 joint62 physical x1: freeze actual x,z,u and actual C′. Let y,c,d true prefix caps B,K,L relative to retained x,z,u, let v true cap T (v before u), and impose actual v after x (x retained rank1). Restore four independently with caps B,K,L,T then delete the fiber v in initial retained slot1. This excluded fiber has exact triple count W_3(B+1,K+1,L+1), since v fixed before x and the other three caps each shift by one. Its marginal probabilities follow above with x rank2 and v rank1. Thus the base factor2 fixed J sum for all physically legal v is directly the difference of two exact product-ratio expressions in true caps. This does not yet account for a's extra initial-B multiplicity; that is an additional true rank constraint, not arbitrary independent extra label. No family count.
#### Effective lengths factorize all pair probabilities
Define effective length h_i=b_i/∏_{k<i}(1+1/b_k). Then h_{i+1}/h_i=b_{i+1}/(b_i+1)≥1, and the exact pair reverse probability factors as h_i/(2h_j) for i<j. Also first retained point comparison P(i before first point)=1/h_i. Thus every pairwise probability in the entire genuine free-prefix law is exactly represented by independent uniforms on [0,h_i], together with comparison to deterministic coordinate1 for the retained first point. This is only a pairwise representation; the joint law is not independent and higher events must retain true insertion paths. For any retained rank r below all involved caps the comparison is r/h_i. This multiplicative effective-scale identity follows directly by cancelling the adjacent factors, and allows AMGM or real-window mechanisms to transfer across an arbitrary number of free marks without finite pair tables.



### 1205kh — two-sided true support graph, forced core ideals/filters and fixed-pair balance

Extend 1205kd, not the artificial stem model. Fix two genuine incomparable labels i,j in a finite poset. Let E=D(i)∪D(j), U=U(i)∪U(j), S the remaining labels incomparable with both. Suppose every actual E label precedes every actual U label (E<U); this is automatic if there is any S label above all E and below all U, or if the lower and upper support sets are nested in the same direction as below. E∩U empty by incomparability. Transitivity forbids any S<E relation and any U<S relation; all actual S-to-exterior constraints therefore have lower predecessors in E or upper successors in U.

The genuinely forced-core labels are F0={s∈S: E<s<U, with all labels of E/U meant}. Let K_L be the largest actual order ideal of induced S contained in F0, K_R the largest actual order filter of S contained in F0. Set k_L=|K_L|,k_R=|K_R|, and b_L=max(|D(i)\D(j)|,|D(j)\D(i)|), b_R=max(|U(i)\U(j)|,|U(j)\U(i)|). Empty support sets allowed. These are directly computed from actual transitive predecessor/successor graph and actual S comparabilities, no native chart classification.

Define bounds
 θ_N=max{ b_L/(b_L+k_L+2), b_R/(b_R+k_R+2) },
 θ_X=min{1, b_L/(b_L+k_L+1)+b_R/(b_R+k_R+1)}.
For each true retained exterior word of E∪U, the two actual root intervals overlap in a common core, and call the word crossed if one root has a strictly earlier lower cap AND strictly earlier upper cap than the other (so the two exclusive tails are on distinct roots). Otherwise the windows are nested, allowing equality/tied endpoints. This classification depends only on the actual exterior word, not its gap lengths. Let π be the actual ORIGINAL probability mass of crossed retained words after restoring the complete i,j,S law. Then the same fixed pair has
 |2Pr(i<j)−1| ≤ (1−π)θ_N + π θ_X.
In particular that right side≤1/3 suffices, or the graph-only conservative bound θ_X≤1/3 suffices since θ_X≥θ_N. If actual support inclusions D(i)⊆D(j), U(i)⊆U(j), or the reversed two inclusions, force nested intervals in all words, π=0 automatically and the very simple sufficient condition is
 k_L+2≥2b_L and k_R+2≥2b_R.
This last condition requires neither independent core components nor chains, and does not need summing the two tails. If one side has equal true supports, it reduces exactly to kd or its mirror. All bounds are for the one fixed original pair, not a choice of pair after seeing a word.

#### Proof: the true angular posterior for each tail

Fix a genuine retained E∪U linear-extension word. It is lower word then upper word because real E<U. Restore via the order polytope ordinary unit Dirichlet gaps before the i,j,S volume tilt. The earlier/later root lower endpoints l0,l1 and earlier/later upper endpoints u0,u1 use sentinels 0,1 for empty lower/upper sets. Let J=l1−l0, W=u0−l1, B=u1−u0. W is one actual physical gap (possibly between sentinels). J is the sum of d_L actual consecutive unit gaps, d_L≤b_L, since all retained labels in (l0,l1] are exclusive predecessors of the later-lower root. Similarly B has d_R unit gaps, d_R≤b_R, since all retained labels in [u0,u1) are exclusive upper successors of the earlier-upper root. A tail vanishes exactly when the respective endpoints coincide and its ratio below is zero.

For lower side set P_L=J+W, R_L=J/P_L. Condition on P_L, all exterior gaps outside the J,W block (including B), and J internal normalized proportions. Before i,j,S restoration, R_L has exact Beta(d_L,1) law independent of those normalized angles. Every actual K_L label is inside W. Normalize its coordinate to l1+W z with z∈[0,1], preserving its internal partial order, and keep all S\K_L coordinates absolute. This gives actual Jacobian W^{k_L}. As R_L increases with the conditioned coordinates fixed, every affected E coordinate moves right, all U stay fixed, and every normalized K_L coordinate moves right. No S→E or U→S constraints exist. Actual cross-K constraints can only be K_L→S\K_L by the true ideal property, so they tighten, as do lower constraints from moving E. All other constraints stay fixed. Thus the true joint S feasible-domain volume divided by W^{k_L} is nonincreasing in R_L. This is domain inclusion on original joint coordinates, regardless of actual comparabilities between forced and unforced spectators.

The fixed i,j conditional independent uniforms have interval-length product root volume. If windows nested, it is (J+W+B)W=(P_L+B)W. Therefore true lower-angle posterior is Beta(d_L,k_L+2) times the above nonincreasing likelihood tilt. If crossed, root volume equals (J+W)(W+B)=P_L(W+B): before spectator's monotone remainder, this is a positive mixture of Beta(d_L,k_L+1) and Beta(d_L,k_L+2), with coefficients from the actual B and P_L; the W+B factor is not mistaken for an independent W mark. Each reference realization and hence their mixture stochastically dominated by Beta(d_L,k_L+1), and a nonincreasing tilt can only further shift toward smaller R_L by opposite covariance. Thus actual conditional E[R_L]≤d_L/(d_L+k_L+2) nested, or ≤d_L/(d_L+k_L+1) crossed. All conditioned angular distributions and total weights are those of the original law; averaging each same exterior word posterior preserves the respective bound.

Mirror the entire argument for B/(B+W)=R_R, K_R actual S filter, upper coordinates moving left, normalized K_R moving left, cross edges only S\K_R→K_R hence tightening. Lower coordinates outside block fixed, same genuine Gamma/angular weights. Gives upper-side bounds with b_R,k_R. K_L,K_R may overlap: these are two valid marginal expectation estimates under the SAME original probability law, not two separate donor expenditures. No product independence of the estimates is asserted.

For nested windows, one root has both tails and other exactly W. If outer root is i, exact signed skew is (J−B)/(J+W+B), from averaging the inner uniform coordinate; if outer root j, it is the negative. In any fixed exterior word its signed upper and lower bounds individually use at most one of the tail ratios, since J/(J+W+B)≤R_L, B/(J+W+B)≤R_R. The word fixes which root is outer; conditional absolute VALUE OF THE EXPECTED SKEW is thus ≤θ_N (not an assertion E|pointwise skew|≤θ_N). This proves the nested assertion without requiring the same outer root across words or summing both tails. If supports nested in same direction as stated, root i always outer (or j reversed), so π=0.

For crossed windows the left-extending root interval [l0,u0] and right-extending root interval [l1,u1] have exact skew magnitude 1−W²/[(J+W)(W+B)]=R_L+R_R−R_L R_R (reverse-order triangle lies wholly in core); sign determined by which fixed root extends left. It is ≤R_L+R_R, and both true expected marginal bounds give θ_X, capped at 1. Averaging nested and crossed using the ACTUAL original posterior mass π gives the displayed inequality by triangle inequality. No claim about positive association of the two tail ratios; their product is discarded rather than artificially equalized. No new grade count.

#### Actual nonchain nested example with two different coupled core sets

Let E={f1,f2} be a two-element antichain, U={u1,u2} a two-element antichain, E<U. Fixed j above both E and below both U, and i incomparable with every other label. Thus U(i)⊆U(j),D(i)⊆D(j), b_L=b_R=2. Add S labels L1,L2 (incomparable), R1,R2 (incomparable), v,w. Each L and each R label is after all E and before all U. Add L1,L2<v<u1, v incomparable u2. Add w<R1,R2, w incomparable all E, and hence w below all U; choose no other relations beyond transitive closure. All S incomparable i,j. Then F0={L1,L2,R1,R2}; its largest actual S ideal is K_L={L1,L2}, because every R label has w predecessor outside F0, and largest S filter K_R={R1,R2}, because every L label has v successor outside F0. Neither is an independent core component (each has actual coupling to S\K). k_L=k_R=2, thus each side inequality holds at equality and i,j are guaranteed balanced. Neither E nor U is a chain. The example is structural, not a Δ9 example, and no assertion other mechanisms could not solve it.

The one-sided actual countercontrol in 1205kd (finite fixed pair skew100/291 despite two forced core descendants) also shows why neither ideal/filter constraint may in general be replaced by raw forced-core cardinality: in the same-upper special case k_R is unnecessary, but the lower counterpart with all forced descendants and no forced ideal can already fail. No claim of a counterexample to existence of a balanced pair. For genuinely crossed cases with poor θ_X, a sharper simultaneous two-tail proof would require an additional actual law argument, not automatic multiplication of marginal bounds.



### True private interval with arbitrary upper filter: large-chain balanced-pair theorem

Let original finite poset P be partitioned into L,R,K, where L is an actual order ideal (possibly empty), K is a nonempty actual order filter, disjoint, with all L<K. Adjoin private A=(a_1<...<a_d), a genuine chain, whose full external strict predecessor set for every a_i is exactly L and strict successor set exactly K. Thus R is precisely the original set incomparable with every A name; internal R and all true L→R and R→K relations arbitrary. Fix actual x∈R satisfying all L<x (vacuous if L empty). Put N=|R|≥1, q=|K|−1≥0. Then for d≥6 the exact two beta sufficient conditions of 1852,
(2N/(d+1)) B(d+2,q+1)/B(d+N+1,q+1)≤1/3,
N(q+3)/(d+q+2)·B(d+1,q+1)/B(d+N+1,q+1)≤1/3,
give an actual balanced pair {x,a_i} for some 2≤i≤d−1. In particular d≥4N(q+3)=4|R|(|K|+2) suffices. This strictly generalizes principal private predecessor attachment; K may have arbitrarily many incomparable minimal supports and L need not be empty.

Proof: fix genuine coordinates of L; let ℓ=max coordinate of L (ℓ=0 sentinel if empty). For almost every positive-volume conditioning ℓ<1. All K coordinates are in [ℓ,1] due actual complete L<K; fix these coordinates temporarily and let t=min K, with ρ=(t−ℓ)/(1−ℓ)∈[0,1]. The A chain is exactly d ordered uniform points in [ℓ,t], conditionally independent of R given L,K, with volume (t−ℓ)^d/d!. All R's actual external lower caps from L are ≤ℓ, and upper caps from K are ≥t; no other external constraints. Let V_L be its full internal order-polytope volume with only these L lower caps, no K caps. This is positive for almost every fixed L coordinates. Its actual K-capped volume is at most V_L and at least ρ^N V_L: apply the coordinatewise increasing map z↦z for z≤ℓ, z↦ℓ+ρ(z−ℓ) for z≥ℓ. It preserves all R inequalities and lower caps≤ℓ, reaches upper≤t, and the piecewise Jacobian is at least ρ^N (ρ=0 boundary has trivial lower bound). This is a genuine volume estimate, not rescaling a reduced poset law.

For endpoint numerators in the uncapped V_L measure, x has actual lower cap ℓ since all L<x. Condition which R coordinates lie below ℓ and their exact values. Above-ℓ coordinates then have common lower bound ℓ and upper1; the only remaining restrictions are their true internal induced order, since all external L lower caps are≤ℓ and below-ℓ predecessors automatic (a forbidden reverse edge would make that subset infeasible). Thus above-ℓ order polytope is uniform in its own box, including x, with at most N names. For s∈[0,1], by extreme order statistics the probability x<ℓ+s(1−ℓ) is ≤Ns, and x>ℓ+s(1−ℓ) is ≤N(1−s), on every such genuine conditional region. Hence the same inequalities hold for V_L. Adding K upper caps can only reduce the corresponding unnormalized volume numerators. Averaging A's second and penultimate order statistics gives upper volume numerators V_L·2Nρ/(d+1) and V_L·N(1−(d−1)ρ/(d+1)) for events x<a_2, a_{d−1}<x.

Now integrate K's true internal order-polytope coordinates in [ℓ,1]. Its minimum normalized coordinate ρ has density |K|(1−ρ)^{|K|−1} under its own uniform internal law, because each actual internal LE simplex is the sorted uniform sample simplex. The coupling to R has NOT been discarded: R volume upper/lower bounds just derived are used in numerator/denominator. The A volume factor supplies (1−ℓ)^d ρ^d/d!; the K volume supplies (1−ℓ)^{|K|} times its internal extension count / |K|!, with remaining density. These constants and V_L cancel in the ratio, leaving precisely the two beta bounds above (q=|K|−1). They are independent of fixed L coordinates, so the genuine full mixture over L preserves both endpoint inequalities.

For each actual internal adjacent a_i,a_{i+1}, 2≤i≤d−2, condition all original coordinates: if x between ℓ,t its adjacency probability is a Bin(d,p) point mass with p=(x−ℓ)/(t−ℓ), otherwise zero. By 1852 its universal maximum ≤80/243<1/3. Thus the true f_i=P(x<a_i) cannot jump from below1/3 to above2/3 on this internal spine. The two endpoints imply a fixed real balanced pair. The explicit threshold follows exactly as 1852. Each inequality concerns the full original uniform extension law, with the indicated exact supports; if x is not above every L name, the endpoint lower-floor estimate need not hold and no theorem is claimed.


### Arbitrary private module with a genuine bounded-rank-gap spine

Use exactly the actual private interval supports of 1853: P=L∪R∪K, L ideal, K nonempty filter, all L<K; each added A name has external predecessor set L and successor set K, all R incomparable to A. Fix x∈R above every L. Now A is an arbitrary actual internally ordered poset of d names, not necessarily a chain. Set N=|R|, q=|K|−1.

Suppose A contains a fixed true chain s_1<...<s_m (m≥2) with the following rank conditions in EVERY actual internal LE of A:
- rank(s_1) is between k and r;
- rank(s_m) is between d−r+1 and d−k+1;
- rank(s_{i+1})−rank(s_i)≤h for each adjacent chain pair.
Here integers h≥1, k≥3h², r≥k. These may be verified directly by true internal strict predecessor/successor counts:
|D_A(s_1)|≥k−1, |U_A(s_1)|≥d−r,
|D_A(s_m)|≥d−r, |U_A(s_m)|≥k−1,
and |D_A(s_i)|+|U_A(s_{i+1})|≥d−h−1.
Indeed any name strictly between the two in an LE lies outside the disjoint forced sets {s_i}∪D(s_i), {s_{i+1}}∪U(s_{i+1}), giving the gap bound. No rank enumeration needed.

**Theorem.** If d≥4N(q+r+1), some actual pair {x,s_i} is balanced. More generally it suffices that d≥2k and the two actual beta bounds
Nr/(d+1) · B(d+2,q+1)/B(d+N+1,q+1)≤1/3,
N(q+r+1)/(d+q+2) · B(d+1,q+1)/B(d+N+1,q+1)≤1/3.
This is a cross-width/degree parameter theorem for genuine non-chain modules.

Proof: condition the original L,K coordinates as 1853. A has its uniform internal order-polytope law in [ℓ,t], independent of R given L,K. Conditional on any true internal A extension, its coordinate values are the d ordered independent uniforms in that common interval. Each internal LE has equal weight, and which A extension occurs is independent of the sampled sorted coordinates; the external volume depends only on d (times e(A)/d!), not the internal word. In normalized [ℓ,1] coordinates, the means of s_1 and s_m conditional on t and internal word are at most rρ/(d+1) and at least (d−r+1)ρ/(d+1), respectively, by the actual rank guard. The exact R volume lower bound and endpoint upper bounds of 1853 are unchanged. Averaging the true A words, then integrating the true K min density retaining R weights, yields the above two beta bounds for P(x<s_1),P(s_m<x). In the second numerator the integral is 1−(d−r+1)ρ/(d+1); Beta ratio reduces it to (q+r+1)/(d+q+2). The common e(A) factor cancels. Bounds independent of fixed L coordinates survive full true mixture.

For each consecutive fixed spine pair, condition every original coordinate and the internal A LE. If x lies outside [ℓ,t] no adjacency jump occurs. Else with p=(x−ℓ)/(t−ℓ) its jump probability is a sum of at most h binomial point masses of Bin(d,p), at counts from rank(s_i) to rank(s_{i+1})−1. All these counts lie in [k,d−k] by the true endpoint guard. As in 1852, the maximum single point mass M_{d,j} over p occurs at j/d; the ratio in j is f(j)/f(d−j−1), f(z)=(1+1/z)^z increasing. Thus the central interval maximum is M_{d,k}. Its ratio when d increases by1 is f(d−k)/f(d)≤1, by direct cancellation of binomial factors. Hence for d≥2k,
M_{d,k}≤M_{2k,k}=binom(2k,k)/4^k≤1/sqrt(3k+1).
The last elementary inequality follows by induction from k=0: the successive central-binomial ratio is (2k+1)/(2k+2), whose square is ≤(3k+1)/(3k+4), since cross-multiplication difference is k≥0. Therefore every actual jump probability ≤h/sqrt(3k+1)<1/3 when k≥3h², still after averaging all actual words and original coordinates. The fixed sequence P(x<s_i) is nondecreasing, first≤1/3 and last≥2/3 by the beta conditions, so some fixed index gives balance.

For explicit d≥4N(q+r+1), we have d≥2k and the beta ratio R_d≤exp(N(q+1)/(d+1))<4/3 as in 1852. First bound ≤r/[4(q+r+1)]·4/3<1/3; second similarly <1/3. Thus no numerical check required.

Concrete non-chain actual family: take A to be an ordinal sum of antichain blocks of sizes ≤w with at least one block of size≥2. Set h=2w−1, k=3h², r=k+2w−2. Choose one fixed representative from each consecutive block, starting at the first block whose earliest internal rank is ≥k, and ending at the last block whose latest internal rank is ≤d−k+1. Earliest/latest ranks of each block are deterministic. The first representative lies in [k,r], last in [d−r+1,d−k+1], and adjacent representatives have actual rank gap at most2w−1. For d≥4N(q+r+1) there are distinct starting/ending blocks. Thus this is an explicit family with true non-chain A, potentially arbitrarily many blocks, satisfying the abstract guard. The theorem does not assert such a spine in arbitrary A; actual support/degree topology is essential.


### Full true three-gap Dirichlet transfer removes the x-above-L guard

Let original P have actual partition L,R,K, L ideal, K filter, disjoint, all L<K. Either L or K may be empty (sentinels below). Adjoin an actual private module A of d names such that every A name has full external strict predecessor set exactly L and successor set exactly K; every R name incomparable to A. Internal A arbitrary. Fix **any** actual x∈R; no assumption x above all L or below all K. Write l=|L|, k=|K|, N=|R|≥1, T=d+1+l+k, and
D_d=(T)_N/(d+1)_N=Π_{j=1}^N (d+l+k+j)/(d+j).
All counts are real labels.

#### True full volume coupling

In original P_d, set ℓ=max coordinate of L (ℓ=0 if empty), t=min coordinate of K (t=1 if empty), u=t−ℓ, v=1−t. Actual L<K requires ℓ≤t; ℓ+u+v=1. Conditional on every actual L,K coordinate, A is its uniform internal order polytope in [ℓ,t], independent of R, volume e(A)u^d/d!. There are no exterior relations missing: L ideal forbids R→L, K filter forbids K→R, so R's actual lower caps are from L and ≤ℓ; its actual upper caps from K and ≥t.

Let V=e(R)/N! be the full internal R order-polytope volume in [0,1], independent of fixed exterior coordinates. The actual conditional R volume is ≤V and ≥u^N V by the affine map of its whole internal polytope into [ℓ,t]. The map respects all internal relations and every true L lower cap and K upper cap; no assumption on x's exterior relation needed. For any s∈[0,1], the full R volume with x<s is ≤VN s and with x>s ≤VN(1−s), by bounding a fixed-name order statistic between minimum and maximum uniform statistics, mixing all true internal R words. The actual capped *numerators* are at most these bounds (never replace actual capped probability by uncapped probability).

Before coupling to R, the internal L/K volume factors at extremes ℓ,t are constants times ℓ^{l−1} v^{k−1} dℓ dt for l,k>0: in their own internal LE simplices the maximum/minimum have the standard uniform order-statistic densities. Cross L<K imposes exactly ℓ≤t. All actual R coupling retained by preceding numerator/denominator estimates. A contributes u^d. Thus the full original denominator is bounded below by common positive constants times V times the Dirichlet integral of ℓ^{l−1}u^{d+N}v^{k−1}. An uncapped endpoint numerator is bounded above by integrating against ℓ^{l−1}u^d v^{k−1} times its stated linear endpoint factor. The ratio of the two basic Dirichlet integrals is exactly D_d. If l=0 use ℓ=0 and the Beta integral in u,v; if k=0 use v=0 and Beta in ℓ,u; if both zero u=1 and D_d=1. This is exact treatment of empty modules, not a zero-shape density assertion.

#### Fixed module spine endpoints

Suppose s_1,s_m are actual A names with internal ranks at most r and at least d−r+1 respectively in every true internal A LE. The uniform internal extension law and sorted coordinates in [ℓ,t] are independent given actual L,K; conditional means satisfy
E[X_{s_1}|L,K]≤ℓ+r u/(d+1),
E[1−X_{s_m}|L,K]≤v+r u/(d+1).
As A and R conditionally independent, the true R-volume numerator of x<s_1 is at most VN times the first expectation, and that of s_m<x at most VN times the second. Integrate the true three gaps as above. Their normalized Dirichlet expectations are Eℓ=l/T, Eu=(d+1)/T, Ev=k/T. Hence in the full original uniform-extension law:
P_d(x<s_1)≤N(l+r)D_d/T,
P_d(s_m<x)≤N(k+r)D_d/T.
This works for arbitrary x∈R even if x lies before some L or after some K in some extensions. The three-gap integration replaces the conditional x-above-L guard in 1853/1854.

#### Consequences: arbitrary private interval chain and non-chain spine

If A is a true chain a_1<...<a_d, take s_1=a_2,s_m=a_{d−1}, r=2. For d≥6 all their internal successive jumps have conditional binomial point mass ≤80/243<1/3 (1852), also when x outside interval [ℓ,t] (then jump zero). Thus if both displayed endpoint bounds ≤1/3, some actual {x,a_i}, 2≤i≤d−1, is balanced. In particular
d≥4N(l+k+2)
suffices: D_d≤exp(N(l+k)/(d+1))<4/3 and N(l+2)/T,N(k+2)/T≤1/4, with d≥8.

For arbitrary internally ordered A, suppose actual fixed chain spine s_1<...<s_m satisfies 1854's true rank guards: first rank between j,r, last between d−r+1,d−j+1, adjacent rank gaps≤h in every actual internal extension, j≥3h². These can be obtained by true D_A/U_A cardinality conditions in 1854. Then for d≥2j every conditional jump ≤h/sqrt(3j+1)<1/3 by the same actual internal order-statistic argument. Consequently both endpoint bounds≤1/3 suffice for a fixed spine/x balanced pair. In particular
d≥4N(l+k+r)
suffices, since D_d<4/3 and both endpoint factors ≤1/4; d≥4r≥2j. The real ordinal sum of bounded antichain blocks example from 1854 applies without assuming x≥all L.

These are full poset theorems for true private support modules; the added size has become a protecting mechanism for any original incomparable x, not merely an imbalance pressure on another pair. No claim of such module, chain, or rank spine in every finite poset. Thresholds sufficient rather than sharp. All actual weights and exterior relations are preserved.


### 1205ki — genuine joint core expansion with asymmetric ideal/filter exponents

Use exactly the actual support graph and retained exterior law of 1205kh: fixed incomparable i,j, E=D(i)∪D(j), U=U(i)∪U(j), real E<U, S all other labels incomparable with both; actual forced core set F0, actual S order ideal K_L⊆F0 of size k_L and order filter K_R⊆F0 of size k_R. Their choices fixed from the true graph, and they may overlap or have any allowed internal comparisons. All actual S relations remain. The theorem below sharpens crossed-word bounds without multiplying marginal probabilities.

Fix any actual retained E∪U word with crossed root windows (each tail belongs to a different root). Let J be lower exclusive tail, B upper exclusive tail, W common core gap, P=J+B+W, T=J+B. Let d_L,d_R be actual unit gap counts of J and B, h=d_L+d_R. In a positive crossed word both d_L,d_R≥1, and h≤H=b_L+b_R as in kh. Condition on P, all exterior gap coordinates outside these three blocks, θ=J/(J+B) and each tail's own internal proportions. Raw angular R=T/P then has exact Beta(h,1) law, independent of θ and those internal proportions by Dirichlet neutrality. Both tails scale in the fixed ratio θ:1−θ as W varies with P fixed. Define
  k_θ=θ k_L+(1−θ)k_R, u_θ=1+k_θ.
These may be real exponents; k_L,k_R themselves count actual labels. The joint TRUE S volume satisfies
  V_S(W)/W^{k_θ} nondecreasing in W
on this actual angular line. In particular no assumption that tails are independent after spectator restoration.

#### Exact deterministic two-step transport

At fixed B (right tail), increase W by shrinking J, keeping J+W, outside coordinates and angles fixed. The real E coordinates in J move left, all U stay put. Normalize K_L coordinates in the common W interval and move each to the same normalized position of the expanded W; they all move weakly LEFT. The map from old to new coordinates for K_L is affine with Jacobian (W_new/W_old)^{k_L}. Keep all S\K_L coordinates unchanged. All real external lower constraints from E can only loosen (S has no actual successor in E); upper U unchanged; K_L forced inside W and internally respects its order; all crossing K_L edges go K_L→S\K_L by the ideal property, and thus loosen. Every actual old S point maps to a genuinely feasible new one, injectively; the other's coordinates are unchanged. Hence
 V_S(new)≥(W_new/W_old)^{k_L} V_S(old).
This is exactly the deterministic counterpart of kd/kh's conditional monotone volume. Mirror at fixed J, shrinking B expands W, moves affected U right, and normalized K_R coordinates right, with Jacobian (W_new/W_old)^{k_R}; actual cross edges only S\K_R→K_R loosen. Again legal mapping on the entire actual S domain, no factoring of spectator subsets.

Now let W0<W1 along the fixed θ line, δ=W1−W0. Need shrink lower tail by θδ and upper by (1−θ)δ. First perform the side with LARGER k (either order if equal), then the smaller side. Let k_big=max(k_L,k_R), k_small=min(k_L,k_R), λ=θ if k_L≥k_R, λ=1−θ otherwise. The intermediate real Wm=W0+λδ=(1−λ)W0+λW1. Both actual transformations preserve the same retained order and all true external/internal constraints as just proved. In particular they remain legal even if K_L and K_R share labels: the second acts on the actual feasible image of the first, not on independent copies; Jacobian multiplication is precisely the composition of two injective affine-coordinate changes, so no duplicated probability mass or donor. We obtain
 V_S(W1)≥(Wm/W0)^{k_big}(W1/Wm)^{k_small} V_S(W0)
       =(W1/W0)^{k_small}(Wm/W0)^{k_big−k_small} V_S(W0)
       ≥(W1/W0)^{k_small+λ(k_big−k_small)} V_S(W0)
       =(W1/W0)^{k_θ} V_S(W0).
The last inequality is concavity of log on the positive interval: log(Wm/W0)≥λ log(W1/W0). No differentiability or limit is required. Equivalently one could partition W0→W1 into mesh substeps, transport the two sides in either order, sum logarithms and take the rigorous Riemann limit θ k_L+(1−θ)k_R times log(W1/W0), but the displayed two-step order proves the same more directly. If old feasible volume zero the inequality is immediate; endpoints of zero W are null for the angular integral and addressed only by positive limits. This proves the claimed ratio monotonicity for the exact common normalized S volume.

#### Joint Gamma and actual crossed skew

At this conditioned θ, write a_θ=θ(1−θ), u=u_θ, and R=T/P. Actual root interval product is
 (W+J)(W+B)=W²+WT+JB=P²[(1−R)+a_θ R²].
The fixed signed skew for a left-extending versus right-extending root has magnitude
 m(R)=(WT+JB)/(W²+WT+JB)=1−(1−R)²/[1−R+a_θ R²].
This is increasing R since the derivative of the last subtracted core fraction has negative sign: after factoring −(1−R), its numerator is (1−R)+2a_θR>0 for interior R. Its sign as fixed pair skew is determined by this actual word, not by R. Before complete S remainder, the reference angular law is Beta(h,u) (factor W^{k_θ} from raw Beta(h,1)) tilted by the TRUE root product P²[(1−R)+a_θR²]. This root product is a positive sum of W²,WT,JB terms, so the reference already includes its exact full mixture; do not replace by an independently selected Beta. The actual remaining likelihood factor V_S/W^{k_θ} is nonincreasing R by transport, so by opposite covariance actual E[m(R)]≤its reference expectation under this same root-product tilt.

Reference ratio evaluates exactly by angular Gamma moments: multiply numerator and denominator by common (u+h)(u+h+1)/P². Moments of W²,WT and JB under the pre-root-product Beta(h,u) are respectively u(u+1), u h, a_θ h(h+1). Thus
  |E_actual[m_signed | actual word, θ, other actual angles]|
  ≤ [u h+a_θ h(h+1)]/[u(u+1)+u h+a_θ h(h+1)].
This bound holds under the true exterior conditional law; θ and other actual angles may have arbitrary posterior distribution and are averaged with original weights. No product of separate marginal estimates has been used. In particular crossed words satisfy 1/3 upper whenever
  u(u+1) ≥ 2u h + 2θ(1−θ)h(h+1).
A graph-only sufficient test valid across all crossed words uses h≤H=b_L+b_R on RHS (monotone in h). Set u0=1+k_R and Δk=k_L−k_R. The resulting condition is the nonnegativity on θ∈[0,1] of the single convex quadratic
  A θ²+B θ+C,
  A=(Δk)^2+2H(H+1),
  B=Δk(2u0+1−2H)−2H(H+1),
  C=u0(u0+1−2H).
For H>0, A>0, so check the clipped real minimum θ*=max(0,min(1,−B/(2A))) by an explicit quadratic inequality, not a finite shape table. If H=0 the root windows coincide, trivial. Nested words still use the θ_N bound in kh; hence if θ_N≤1/3 and this quadratic passes, the same fixed pair balanced regardless of actual mixed chart mass. If it fails, it only fails this sufficient bound, not actual balance.

For k_L=k_R=k, u=k+1 constant, worst θ=1/2, so the crossed test simplifies to
  u(u+1) ≥ 2uH+H(H+1)/2,
  equivalently u ≥ [2H−1+sqrt(6H²−2H+1)]/2.
This improves the previous symmetric marginal sum guard for many parameters. If b_L=b_R=H/2, the kh marginal crossed condition was u≥(5/2)H; the joint asymptotic threshold here is (1+sqrt(3/2))H. These are sufficient surfaces under stated actual support guards, not asserted universally sharp.

#### Genuine nonchain example where this bound improves kh without independent core

Choose E four mutually incomparable lowers, partition F={f1,f2},X={x1,x2}; U four mutually incomparable uppers partition A={a1,a2},B={b1,b2}. Impose E<U all pairs. Fixed i above F and below A only, j above X and below B only; i,j incomparable, so b_L=b_R=2. Add S labels L_1,…,L_8 and R_1,…,R_8 all incomparable within and between those groups, each after all E and before all U. Add spectator v with all L below v and v below a1 only (not all U), and spectator w below all R, incomparable E (hence w below all U). No other relations except transitive closure. All S incomparable i,j. Then F0 consists precisely of 16 L/R labels; largest S ideal contained in F0 is the eight L labels (R have w predecessor outside), largest filter the eight R labels (L have v successor outside). Neither is independent of remaining S, and no chains are involved in E/U. There are true crossed and nested retained E/U words since exclusive lower and upper supports may each appear in either order. Here k_L=k_R=8,u=9,H=4. The old kh graph-only marginal crossed bound is 4/11>1/3, insufficient without an extra crossed-mass estimate, while the true joint bound gives worst crossed reference 41/131<1/3 (since 90≥72+10), and nested θ_N=1/6. Therefore ki proves this fixed pair balanced for the actual mixed family without estimating its true crossed mass. This only demonstrates complementarity to the previous marginal sufficient test, not failure of all other mechanisms. No new count.



### Exact reference conditioning and large private interval quantile limit

Use true L/R/K private-module support of 1855, with l=|L|,k=|K|,N=|R|, d=|A|, T=l+k+d+1. Construct a mathematically explicit reference law: independently sample the uniform internal order polytope of R and the uniform order polytope of the actual ordinal sum L⊕A⊕K. The latter retains all internal orders and actual complete L<A<K. It has extreme gaps (ℓ,u,v)=(max L,min K−max L,1−min K), with exact Dirichlet(l,d+1,k), empty-side sentinels as in 1855; this follows from uniform order-statistic spacings. Conditional A internal word and coordinates are as in 1855.

The full actual order-polytope law of P_d is exactly this reference law conditioned on the genuine cross comparisons L→R and R→K. There are no other cross constraints, and the product of uniform densities is constant over the accepted domain. Given ℓ,t=ℓ+u and all actual L,K points, every R point in the internal polytope scaled into [ℓ,t] is accepted, probability exactly u^N; thus acceptance probability ≥E_ref[u^N]=(d+1)_N/(T)_N=1/D_d. Total variation between reference and actual joint law is exactly one minus actual acceptance probability, hence at most1−1/D_d. This also bounds total variation of any projection, including actual R coordinates relative to their own internal uniform law. It does not assert the unconditioned reference is the original law.

Let A be a true chain and i(d) any actual index with i(d)/(d+1)→p∈[0,1]. Let F_{R,x} be the internal R order-polytope coordinate distribution of fixed actual x∈R. Its density bounded by N: conditional any R LE, x has an order-statistic distribution with density N·Bin(N−1,s) point mass at its rank−1, hence ≤N; averaging retains this bound. So F is N-Lipschitz.

Under reference, a_i=ℓ+u U_{(i)}, where U_(i) is the i-th ordered uniform among d, independent of the gaps and R. Then
E|a_i−p|≤E(ℓ+v)+E|U_(i)−p|≤(l+k)/T+|i/(d+1)−p|+1/(2√(d+2)),
since ℓ+v=1−u, Beta variance≤1/[4(d+2)]. Consequently
|P_actual(x<a_i)−F_{R,x}(p)|≤1−1/D_d+N[(l+k)/T+|i/(d+1)−p|+1/(2√(d+2))].
This uses independence ONLY in the reference law: its comparison probability is E F_{R,x}(a_i), then total variation returns the actual law. As d→∞ with original P and supports fixed, D_d→1 and the error→0. Thus the large true private chain provides an actual rank-coordinate quantile realization for every original incomparable x. In particular any p with F strictly between1/3 and2/3 gives balanced pairs for all sufficiently large d and indices approaching p; intervals of such quantiles give many distinct actual pairs, not just existence.

This is an asymptotic and finite error-bound companion to 1855, not a new unguarded full-poset theorem; the exact true private support partition is necessary.

### True contact-spectrum denominator and fixed-name rank refinement of 1855

Use the actual private partition L,R,K,A of 1855, with l=|L|, k=|K|, N=|R|≥1, d=|A|, T=d+1+l+k. Keep all original R names and internal relations. Let actual contact subsets
R_+={r∈R: some actual L name below r},
R_-={r∈R: r below some actual K name}.
The first is an internal order filter of R by transitivity; the latter an internal ideal. Set A0=|R_-\R_+| (upper-only), B0=|R_+\R_-| (lower-only), C0=|R_+∩R_-|, M=A0+B0+C0. These are actual support incidences, not arbitrary cap profiles and not a claim R splits as independent modules.

#### True selective compression and exact positive Dirichlet denominator

Fix actual L,K coordinates, ℓ=max L (0 sentinel), t=min K (1 sentinel), u=t−ℓ, v=1−t. For r∈R define binary flags L_r=[r∈R_+], K_r=[r∈R_-]. Map its full internal order-polytope coordinate z to
f_r(z)=z+L_r ℓ(1−z)−K_r v z.
Four cases: no contacts identity; lower-only ℓ+(1−ℓ)z; upper-only t z; both ℓ+u z. Each map is nondecreasing in z on the legal ℓ≤t interval, and enforces every actual cross cap because lower caps≤ℓ, upper caps≥t. For actual r<s in R, flags satisfy L_r≤L_s and K_r≥K_s. Thus for each z, f_r(z)≤f_s(z), and for ordered inputs z_r≤z_s, f_r(z_r)≤f_s(z_s). All actual R internal edges stay valid, including edges between contact classes. The map is injective away from null boundary u=0 and has literal diagonal Jacobian
t^{A0}(1−ℓ)^{B0}u^{C0}=(u+ℓ)^{A0}(u+v)^{B0}u^{C0}≥u^M.
Therefore the full reference acceptance probability of 1856 is at least
Z_contact = E_Dir(l,d+1,k)[(u+ℓ)^{A0}(u+v)^{B0}u^{C0}]
= (1/(T)_M) Σ_{i=0}^{A0}Σ_{j=0}^{B0} binom(A0,i)binom(B0,j)(l)_i(k)_j(d+1)_{M−i−j}.
This is an explicit sum of nonnegative Dirichlet moments, not any sign table. In empty-side cases the corresponding gap is identically0 and (0)_0=1,(0)_i=0 for i>0; if both empty Z_contact=1. In particular
Z_contact≥(d+1)_M/(T)_M =1/D_M,
D_M=Π_{j=1}^M (d+l+k+j)/(d+j).
This improves the all-R compression exponent N in 1855/1856 to the genuine contact union M; when no contacts M=0, the reference is the full actual law exactly. If R internal antichain and all its lower/upper caps attain ℓ,t respectively, the product Jacobian bound itself is exact (not asserted otherwise).

#### Actual fixed-name rank tails via factorial Markov

For fixed actual x∈R let a=1+|D_R(x)| and b=1+|U_R(x)|. In every true internal R LE, its rank lies between a and N−b+1. Under its full internal order-polytope reference, for s∈[0,1] we get
P_R(x<s)≤P(Bin(N,s)≥a)≤[binom(N,p)/binom(a,p)]s^p, 1≤p≤a,
P_R(x>s)≤[binom(N,q)/binom(b,q)](1−s)^q, 1≤q≤b.
Indeed the binomial count exceeding a forces its p-subset count at least binom(a,p), whose exact expectation is binom(N,p)s^p. The reverse count works similarly. This uses actual fixed-name rank extremal bounds, not independent R labels.

Use the true reference law of 1856 (actual P_d is the conditioning on all genuine L→R and R→K edges, accepted with probability≥Z_contact). Its R coordinates are independent of L/A/K ordinal sum *in the reference only*. For actual A spine endpoint s_1 having internal rank ≤r in every true A LE, its coordinate in the reference is stochastically at most the (l+r)-th uniform order statistic among l+d+k total points, because L⊕A⊕K is an actual ordinal sum in this reference. Consequently E_ref[X_{s_1}^p]≤(l+r)_p/(T)_p. Similarly for s_m rank≥d−r+1, E_ref[(1−X_{s_m})^q]≤(k+r)_q/(T)_q. Equivalently, split the Dirichlet middle gap by the actual Beta order-statistic fraction; the (d+1)_p factors cancel to the same rising-factorial moments. Thus, retaining original law denominator via genuine acceptance,
P_actual(x<s_1) ≤ (1/Z_contact) [binom(N,p)/binom(a,p)] (l+r)_p/(T)_p,
P_actual(s_m<x) ≤ (1/Z_contact) [binom(N,q)/binom(b,q)] (k+r)_q/(T)_q.
Either replace 1/Z_contact by simpler D_M or retain the sharper positive sum. For p=q=1 the original endpoint factors N(l+r),N(k+r) improve to N(l+r)/a,N(k+r)/b, and denominator loss N→M. Choice p=a and q=b yields the higher-order rank guard when true internal support is strong. These bounds compare true endpoint events and do not sum unweighted over actual external fibers.

If A is a true chain use r=2 and d≥6, or more general actual bounded-rank-gap spine of 1854 with d≥2j, j≥3h². Whenever the two displayed bounds ≤1/3 the unchanged conditional binomial jump proof of 1855 produces a fixed balanced pair x and a spine element. The contact and rank refinements are independent structural axes and may be combined. No assertion that arbitrary A has a spine or that M is an independent induced module. The reference total variation/quantile estimate of 1856 also improves by replacing 1−1/D_d with 1−Z_contact≤1−1/D_M.

### Reference R-density bound on true spine jumps (complements internal binomial bound)

Actual private module setup, reference conditional law and exact contact acceptance Z_contact as 1857; l,k,N,d,T as there. Fix x∈R, a=1+|D_R(x)|, b=1+|U_R(x)|, and j0=min(a−1,b−1). In the internal R order-polytope reference, x has density at most
L_x=N·M_{N−1,j0}≤N/sqrt(3j0+1),
where M_{n,j}=max_{0≤s≤1}binom(n,j)s^j(1−s)^{n−j} (M_{n,0}=1, including n=0). Indeed conditional on each actual R LE, its density is N times binomial point mass at rank−1. Allowed ranks lie in [a,N−b+1], so their rank−1 in [a−1,N−b] has nearest possible boundary at j0. The monotonicity toward center/symmetry of M_{n,j}, and its bound M_{n,j0}≤M_{2j0,j0}≤1/sqrt(3j0+1), were proved in 1854 (j0=0 trivial). Averaging internal words preserves the density bound.

Suppose actual fixed chain spine s_1<...<s_m in A with m≥2, adjacent rank gaps ≤h in every true internal A LE. No requirement of central ranks. In reference, R independent of L⊕A⊕K, so
P_ref(s_i<x<s_{i+1})≤L_x E_ref[X_{s_{i+1}}−X_{s_i}]≤L_x h/T.
For the last step, condition actual A internal LE: within ordinal sum L⊕A⊕K, the two names have deterministic total order-stat ranks differing by at most h, of l+d+k i.i.d. uniform points. Mean spacing is rank gap divided by T. Averaging their genuine internal words gives the same bound. The actual law is reference conditioned on true cross relations and its acceptance≥Z_contact. Hence for the original full-law sequence f_i=P_actual(x<s_i) the adjacent jump is bounded by
f_{i+1}−f_i≤ h L_x/(T Z_contact).
This is valid for all ranks, including first/last neighbors, and all d≥2 for an actual spine. It does not assume the actual R distribution remains independent of A; the genuine conditioning denominator is retained.

Together with 1857 endpoint bounds (taking p=q=1) and fixed endpoint ranks ≤r and ≥d−r+1, sufficient conditions for some actual balanced pair {x,s_i} are the three true inequalities
N(l+r)/(a T Z_contact)≤1/3,
N(k+r)/(b T Z_contact)≤1/3,
h L_x/(T Z_contact)≤1/3.
The endpoint inequalities imply f_1≤1/3 and f_m≥2/3; the jump inequality prevents crossing directly from <1/3 to >2/3. Any higher-order factorial endpoint bound from 1857 can replace the first two. This route is complementary to 1854/1855's A-internal binomial jump bound, which may be smaller when the spine lies in deep central ranks; take the smaller applicable bound on each actual gap. In particular for a true chain A we can use its entire spine, r=1,h=1, even for d<6.

A simple explicit sufficient parameter condition follows by replacing 1/Z_contact≤D_M≤exp(M(l+k)/(d+1)): require
d+1≥4M(l+k),   T≥4 max{N(l+r)/a,N(k+r)/b,h L_x}.
Then D_M≤exp(1/4)<4/3 and all three inequalities hold (if M(l+k)=0 then D_M=1 exactly). If M=0, the exact reference law holds and the factor4 in the second threshold may be replaced by3. Actual rank depth (a,b), contact union M and spacing h thus provide three complementary independent structural parameters. No rank-profile scan or sign kernel is needed; there is no claim that arbitrary private modules possess such a spine.

### 1205kj — actual antichain row witnesses for core ideals, and the nonordinal escape obstruction

This supplies a direct graph test for 1205kd/kh/ki, complementary to classifying omission-star/matching shapes. It does not classify all omission matrices or prove D9 generally.

#### 1. Direct true support-index witnesses

Let A be an actual maximal antichain of P (maximum suffices). Every outside label is comparable with at least one A label, hence belongs either to the true lower side L={v:v<a for some a∈A} or true upper side T={v:a<v for some a∈A}; cannot belong to both by antichain/transitivity. The sides need NOT be ordinal to each other. For a∈A let M_a={outside names incomparable with a}, its actual omission row including full true comparisons, and M_a^L=M_a∩L,M_a^T=M_a∩T. If A has width w and max incomparability degree Δ, |M_a|≤Δ−(w−1). For maximal but not maximum A the analogous bound uses |A|.

For a fixed pair i,j∈A, set I=M_i∩M_j, I_L=I∩L, I_T=I∩T. In definitions of kh, the union strict lower E=L\I_L, union strict upper U=T\I_T. Define fixed actual witness row sets
 W_L={r∈A\{i,j}: I_L⊆M_r⊆I},
 W_R={r∈A\{i,j}: I_T⊆M_r⊆I}.
Each W_L root has D(r)=E (no omitted common lower outside E becomes its predecessor), U(r)⊇U, and is incomparable i,j; hence lies in actual forced core F0 and has NO predecessor in S. Indeed any actual predecessor already lies in E by D(r)=E, other A labels incomparable; the actual exterior lower names omitted by both are precisely I_L and are all omitted by r. Thus W_L consists of genuine minima of induced S, a true order ideal contained in F0, giving k_L≥|W_L| in kh/ki. Mirror W_R has U(r)=U,D(r)⊇E and is actual maximal in S, giving k_R≥|W_R|. A nonempty witness set immediately implies actual E<U via the witness itself; no assumed global ordinal exterior needed. If both witness sets empty, no such shortcut to E<U is claimed.

True b_L=max(|M_i^L\M_j^L|,|M_j^L\M_i^L|), b_R analogously, simply because exclusive support is reversed exclusive omission on each true side. Thus all parameters of ki's joint crossed quadratic and kh's nested guard can be certified from the original actual antichain support rows, replacing k_L,k_R by these lower bounds. In the two-sided condition increasing either core exponent helps (the crossed ratio decreases in u, the nested one-sided ratios decrease in k). No claim one needs all S internal comparabilities to apply this sufficient guard; when row witnesses are insufficient, the actual bigger forced S ideal/filter may still be useful.

A small combinatorial limitation in a no-balanced-pair setting follows directly: identical omission rows are actual twins (same full lower and upper sets), themselves balanced. Thus all rows distinct. Within W_L only the upper part of I can vary, so |W_L|≤2^{|I_T|}; within W_R only lower can vary, |W_R|≤2^{|I_L|}. Also I and each exclusive omission consume the true per-root capacity Δ−(|A|−1). These facts connect the core witnesses to the actual private-missing budget, not an assertion that large witnesses are automatically forced. No duplication of higher-dimensional omission-code analysis.

#### 2. Actual maximal/maximum antichain example with distinct rows, graph joint improvement

Construct a three-layer poset. Lower exterior L consists of four disjoint exclusive labels f1,f2,x1,x2 plus three common omitted labels l1,l2,l3. Upper exterior T consists of four exclusive labels a1,a2,b1,b2 plus three common omitted labels t1,t2,t3. Within each exterior layer all incomparable; impose L<T. Let A consist of two focal roots i,j and 15 other distinct witness roots. All A mutually incomparable. Root i supports lower f1,f2 and upper a1,a2, misses the other two lower, other two upper, and all common six. Root j mirror supports x1,x2 and b1,b2, same common omissions. Put I_L={l1,l2,l3}, I_T={t1,t2,t3}, I=their union.

The other A omission rows are exactly I_L∪J for all J⊆I_T and I_T∪J' for all J'⊆I_L, identifying the shared full I row once, so 8+8−1=15. Each row supports every other outside name, via lower<root<upper actual edges, compatible with L<T. All actual row omissions distinct (no focal or witness twins). Every exterior label comparable with some root. A is maximum width17: an antichain cannot mix exterior lower and upper; if it includes an exclusive lower/outside label, that label comparable to all15 witness roots and one focal root, hence excludes at least16 roots while at most7 lower labels can be added; if it includes only common lower omissions, at most3 labels, each such label comparable to four W_R roots, excluding at least4. Mirror for upper. Thus maximum17 attained by A. Actual Δ=26 from i,j: 16 other A roots plus 10 exterior omissions; witness roots have at most22 incomparables, common outside label at most 6 same-side plus13 omitted-root names, exclusive outside smaller. This is not a D9 example, just a true support-matrix verification.

Here b_L=b_R=2 and |W_L|=|W_R|=8. Real ordinal exterior admits both nested and crossed words. The marginal graph-only θ_X of kh is 4/11>1/3, insufficient without estimating mixed mass; ki's joint quadratic gives crossed bound41/131<1/3, and nested bound1/6. Thus the same fixed i,j certified balanced using the actual antichain rows alone. The example may have other balanced pairs; no claim this is the only method.

#### 3. Nonordinal escape: actual cross graph and whole-weight stable sort

Drop E<U. For a fixed pair i,j as above (in fact any incomparable pair works), E∩U empty and no actual U<E relation, since u<e would imply one focal root comparable/cyclic through u,e. Actual incomparability graph between E and U records the obstruction. Every lower/upper cross-incomparable edge (e,u) must be covered by each actual A omission row: if any root supports both, then e<root<u, contradicting true incomparability. Thus every A row is an actual vertex cover of this bipartite cross graph; in particular its matching number≤Δ−(|A|−1). For a pair-union edge e∈E,u∈U incomparable, i,j must support opposite endpoints and omit the other; neither endpoint is in I=M_i∩M_j. Hence no W_L/W_R witness can exist (it would support both). This identifies why the row-core theorem cannot automatically handle a nonordinal escape; no cube enumeration needed.

Fix any genuine retained linear-extension word on E∪U. Preserve all actual internal E order and U order, and stable-sort E before U. This target is a genuine retained word: no U<E, all true E<U edges respected, internal words unchanged. At the SAME actual ordered retained coordinates (same raw elementary gaps), every E label moves weakly earlier and every U label weakly later. S has no actual successor in E or predecessor in U as before. Therefore its complete actual feasible region expands by inclusion, retaining all internal S comparabilities; V_S(target)≥V_S(source). Each root's lower cap moves no later, upper cap no earlier, so root volume expands too. This is a true same-gap mass-transport domination, not an equality assumption.

Call a retained word bad if some U appears before some E; then latest lower endpoint occurs after earliest upper endpoint. Because each focal label's own lower predecessors precede its own upper successors, the two actual root windows in a bad word are disjoint, and fixed pair skew is ±1. Both inverted directions cannot occur in one word: D_i<U_i and D_j<U_j would force a cycle in its literal order. In the stable-sorted target, the last E and first U labels are unchanged as identities relative to their own retained internal words. In the source this first U preceded the last E, so these two names are truly incomparable and necessarily support opposite focal roots. Consequently the target root windows CROSS with the SAME sign as every bad preimage. No good nested target can have a bad preimage, and a crossed target cannot have bad preimages of opposite fixed signs.

On the target good word let J,W,B be lower tail, core unit gap and upper tail as kh. In any bad preimage the earliest U lies at rank ≤|E| (some E follows it), and latest E rank ≥|E|+1 (some U before it). Thus the earlier root's source upper cap is at or before the target last-E coordinate, while its source lower cap is at or after its target earlier lower cap. Its source interval length≤J. The later root's source lower cap is at or after the target first-U coordinate, while its source upper cap is at or before its target later upper cap. Its source interval length≤B. Therefore source actual i,j,S weight ≤JB V_S(target) pointwise in the same raw coordinate law. Target actual weight is (J+W)(W+B)V_S(target). This sharper ratio follows from actual disjoint windows, not merely count preimages.

For a particular target E word e_1,…,e_m and U word u_1,…,u_n, all its stable-sort source preimages correspond exactly to integer weakly increasing q_1,…,q_m, where q_j counts U names before e_j and 0≤q_j≤qmax_j. Here qmax_j is index of the first actual U successor of e_j minus1, or n if none. No U<E edge exists; these cut constraints express all real cross relations. All zero is the unique good source. Let N_bad be number of nonzero legal sequences. This is a genuine Ferrers/shuffle inverse count; one can bound it graphically but no need to compute each native shape. The group of target plus bad preimages has fixed skew sign; pointwise combined total mass is at most [W²+W(J+B)+(N_bad+1)JB]V_S(target), while its reverse-event signed gap deficit from 1 is exactly W² V_S(target) (bad roots disjoint). Thus a sufficient same-target angular expectation inequality for balance in this group is
 E[ W² V_S(target)] ≥ 2 E[ W(J+B) V_S(target)] + 2(N_bad+1) E[JB V_S(target)].
All expectations over actual common-rank gap coordinates, not independent source weights. If this holds for every target receiving bad preimages and the other good words separately satisfy fixed-pair bounds, the global fixed pair balanced. This is a valid reduction, not a proof that the inequality always holds.

Crucial obstruction: such a target's last E label and first U label are actually incomparable, so no S label can truly lie above that last E and below that first U. Thus the positive hard-core ideal/filter mechanism in ki cannot be applied at these particular common-core endpoints (even a conditional forced core set defined by those actual labels is empty). One must exploit softer actual volume bias, a different actual fixed-pair support guard, or bound remaining debt with other target groups. Simply importing the ordinal core theorem is invalid.

#### 4. Actual small noncoverage / fixed-pair countercontrol

Poset of two disjoint two-chains i<u and e<j, no other relations. A={i,j} actual maximum antichain width2, L={e},T={u}, M_i={e},M_j={u}. I empty, no W_L/W_R. E={e},U={u} not ordinal. Exactly one retained bad word u,e sorts to good e,u; true pairwise root windows in bad disjoint. The actual uniform linear-extension probability Pr(i<j)=5/6 (only the chain-shuffle e,j,i,u gives j<i), fixed skew2/3. Thus this fixed pair really unbalanced even though both side differences only1; no assertion of absence of another balanced pair (e.g. the two lower roots are balanced). This illustrates the nonordinal escape and why the actual ordinal/core premise cannot simply be discarded. No new count.

---

## 1205kk — nonordinal stable-sort debt paid by true soft contact bulk

This complements 1205kj. It gives a genuine sufficient condition when a retained good target receives bad interleaving preimages, even though its hard forced-core support ideal is necessarily empty. It does not claim all nonordinal escapes close.

Fix the actual incomparable pair i,j, E,D union and U upper union, S remaining incomparable with both, as kj. Keep the actual stable-sort map from every retained E/U word to the actual E-before-U word preserving both internal sequences. Fix one good target retained word receiving N_bad≥1 bad preimages. It is crossed, with all its preimages carrying the same fixed pair sign. Let e=last actual E, u=first actual U; these labels genuinely incomparable. The earlier/later lower cap coordinates are l0,l1=coord(e), earlier/later upper cap coordinates u0=coord(u),u1; use sentinels 0,1 for empty corresponding root support. Define J=l1−l0, W=u0−l1, B=u1−u0, P=J+W+B. In such a crossed bad-target group J,B>0 apart from null coordinate configurations. The number N_bad is the true count of legal monotone cross-shuffles of this exact target internal pair of words, as kj. It is fixed BEFORE angular coordinates and does not change with θ. All raw coordinate laws of the source/target are the same genuine rank gap law; earlier stable-sort lemma proved actual bad source mass≤JB V_S(target) pointwise, with V_S the exact full spectator feasible-domain volume.

## 1. Actual soft contact support sets

For this fixed target word define a LEFT-SOFT label s∈S if it has actual lower relation e<s and is forced by an actual U successor at or before the target later upper cap u1 (if u1=terminal sentinel 1, this latter condition is automatic). Thus its entire feasible interval lies between l1 and u1, length W+B, not necessarily in W. Define a RIGHT-SOFT label s∈S if s<u in the real poset and is forced by some actual E predecessor at or after the target earlier lower cap l0 (if l0=sentinel 0 this condition automatic), so its interval lies in [l0,u0], length J+W. These are actual support tests using the named cap endpoints in this retained word, not a guessed interval based on induced local geometry.

Choose any true order ideal K_L of S consisting entirely of LEFT-SOFT labels, and true order filter K_R of S entirely RIGHT-SOFT labels; denote sizes k_L,k_R. One may take each maximal such ideal/filter (the labels whose actual S predecessors/successors all satisfy the respective soft support test). Neither is assumed independent of S\K. A label belonging to both would imply e<s<u and hence e<u, impossible for this bad target, so they are disjoint; moreover this fact is not needed as a substitute for the actual ideal/filter constraints. Neither is a hard core label: e∥u forbids any real S label forced by both these contact endpoints. The pair of soft sets can be determined separately for each actual target word; the fixed pair comparison is never changed.

## 2. True whole-S volume transport under inward tail contraction

First shrink J, keeping J+W, B, all other exterior coordinates and the J internal proportions fixed. Every affected actual E coordinate moves weakly LEFT; U remains fixed. The target e coordinate l1 moves left, u1 fixed. Normalize each K_L coordinate to [l1,u1], x_s=l1+(W+B)z_s with 0≤z_s≤1, and preserve z_s while expanding this real interval to the left. This gives an injective affine-coordinate map on the full old S domain, with Jacobian ((W+B)_new/(W+B)_old)^{k_L}; all its selected coordinates move weakly left. Its actual E constraints remain satisfied because all E coordinates are at or before the new e, and selected names follow e. Its true U upper constraints are fixed and its coordinate moves left (each selected label's actual upper at/before u1 is already built into true region; any upper after u1 automatic). Internal K_L order preserved by common increasing affine map. Cross K_L→S\K_L constraints loosen; opposite comparisons forbidden by true ideal property. All other S coordinates unchanged, and their actual E predecessors move earlier or stay fixed; no S<E actual relations. Consequently every old actual feasible S point maps to a new actual feasible S point. Hence
 V_S(new) ≥ [(W+B)_new/(W+B)_old]^{k_L} V_S(old).
This needs the full normalized interval and true structural ideal, not merely a count of labels touching e.

Mirror shrink B, keeping B+W,J fixed and U internal proportions unchanged. Actual U coordinates move weakly RIGHT, E fixed. Each K_R coordinate normalized in [l0,u0] expands affinely right with factor ((W+J)_new/(W+J)_old)^{k_R}; real upper constraints satisfied since all U at/after new u, lower E constraints loosen, crossing edges only S\K_R→K_R by filter. Full true domain map again injective. Other S constraints remain or loosen. Thus corresponding volume lower ratio holds.

Now along fixed P, θ=J/(J+B), both tail angles fixed, increase W by shrinking both tails in those proportions. Apply the two legal deterministic expansions successively; each acts on the entire actual feasible output of preceding step and preserves every actual relation. During left step W+B grows but W+J fixed; during right step W+J grows but W+B fixed. Therefore
  V_S(W)/[(W+B)^{k_L}(W+J)^{k_R}]
is nondecreasing W along this genuine angular line. No assumption of independent spectators or disjoint weights between target and source. Null W endpoint limits interpreted by original positive-volume law.

## 3. True angular probability estimate for the stable-sort debt

Set R=(J+B)/P, a_θ=θ(1−θ), h=d_L+d_R (actual unit gap counts of tails in this target). Condition on P, exterior coordinates outside this 3-block, θ, and internal proportions of both tails. Raw R~Beta(h,1) by Dirichlet neutrality (W one actual core gap); θ and N_bad are fixed within this conditioning. Let κ=θ k_L+(1−θ)k_R and assume κ>0. The spectator-only angular law has density proportional to
 R^{h−1} (1−θ R)^{k_L}(1−(1−θ)R)^{k_R} × f(R)
on 0<R<1, where f≥0 is nonincreasing by §2. Constant powers of P cancel. IMPORTANT: this is spectator-only weighting, NOT the root interval-product-weighted angular law. It is the correct one because kj's combined price-deficit inequality sums target root volume and bad root volume bound against V_S directly.

Relative to a Gamma(h, rate κ) variable truncated to [0,1], the ratio of the first three factors is proportional to
 e^{κR}(1−θR)^{k_L}(1−(1−θ)R)^{k_R}.
Its log derivative equals κ−θ k_L/(1−θR)−(1−θ)k_R/(1−(1−θ)R)≤0. Multiplication by f retains nonincreasing likelihood. Thus the actual spectator-only R is stochastically dominated by that truncated Gamma, and in turn by the ordinary full Gamma(h,κ), giving actual conditional
 μ=E[R]≤h/κ, E[R²]≤h(h+1)/κ².
All covariance/likelihood comparisons apply only on positive-volume conditional states and use normalization of the TRUE actual angular weights. No claim of independence of genuine tails under posterior. Unconditioned θ distribution may be arbitrary; apply sufficient inequalities at all actual θ or retain actual weights for averaging.

From kj, same-target stable-sort group balance follows if
 E[V_S (W²−2W(J+B)−2(N_bad+1)JB)]≥0.
After conditioning as above, divide by positive P². The polynomial under spectator-only law is exactly
  p(R)=1−4R+c_θ R², c_θ=3−2(N_bad+1)θ(1−θ).
Thus sufficient bounds (any one applicable):
- If c_θ≥0 and κ≥2h, then Jensen gives E p(R)≥1−4μ+c_θ μ²≥1−4h/κ+c_θ(h/κ)², because c_θ≤3 and the latter function is decreasing on μ∈[0,1/2]. Require this last scalar ≥0.
- If c_θ<0, the actual first and second moment upper bounds give E p(R)≥1−4h/κ+c_θ h(h+1)/κ². Require ≥0.
- A simpler conservative test valid for either sign is κ²≥4hκ+2(N_bad+1)θ(1−θ)h(h+1), by dropping the +3R² term and using both upper moments. In particular if N_bad≤5 then c_θ≥0 for all θ and κ≥4h suffices.

Conditions can be checked on all real θ or by corresponding valid envelope over θ (κ≥min(k_L,k_R) may help). No finite cap-profile sign table. When they hold for all actual conditioned angle states of this target word, averaging with original weights gives the genuine same-target good+bad balance budget. If all targets with bad inverses meet this or another valid bound and all others separately satisfy the same fixed-pair signed bounds, combine their disjoint original groups to conclude fixed pair balanced. Not a selection of pair per target. The method is sufficient and may be far from sharp; if κ=0 or too small no conclusion.

## 4. Genuine nonordinal soft example without hard core

Start with two disjoint two-chains i<u and e<j (no other relation). Add q spectator labels L_1,…,L_q with real e<L_t only, and q spectators R_1,…,R_q with R_t<u only. All S labels mutually incomparable and incomparable i,j, no other relations. Then e∥u remains, E={e},U={u}, only retained good word e,u with one bad source u,e. Earlier lower root i has sentinel l0=0, later upper root j sentinel u1=1. Both soft groups are true relevant ideals/filters because S antichain; no hard forced-core S label exists. Real V_S(good)=(W+B)^q(W+J)^q, V_S(bad)=(source right-tail length)^q(source left-tail length)^q, with domination as kj. Actual d_L=d_R=1,h=2,N_bad=1, κ=q for every θ. Then c_θ=3−4θ(1−θ)≥2. Choose q=7: κ≥2h and scalar lower 1−8/7+2(2/7)²=1/49>0. Therefore the same fixed i,j is truly balanced in this nonordinal family despite the q=0 example's actual Pr(i<j)=5/6. No claim q7 sharp, and other balanced pairs may exist. This concrete example demonstrates a real soft-reserve mechanism where hard F0 is empty, not merely a formal relaxed inequality. 


### Exact sharp fixed-pair threshold in the illustrative disjoint-star family

The q-example itself admits a sharper elementary computation, illustrating that the general q≥7 soft sufficient estimate is conservative. There are two disjoint star components: u has q+1 incomparable actual predecessors (i and all R labels), and e has q+1 incomparable successors (j and all L labels). Under the uniform order-polytope law the two components are independent, u has density (q+2)u^{q+1}, and i conditional u is uniform [0,u]. Hence independent marginal densities of the fixed pair are
 f_i(t)=(q+2)/(q+1)·(1−t^{q+1}),
 f_j(t)=(q+2)/(q+1)·(1−(1−t)^{q+1}).
Integrating F_i(t) f_j(t) gives exactly
 Pr(i<j)=((q+2)/(q+1))² [ 1/2−2/((q+2)(q+3)) + ((q+1)!)²/(2q+4)! ].
At q=0 this gives 5/6 as before; at q=3 it equals 2731/4032>2/3; at q=4 it equals 15049/23100<2/3. Using independent uniform variables, couple u=U^{1/(q+2)} increasing in q and e=1−V^{1/(q+2)} decreasing, then i=u W1 increasing and j=e+(1−e)W2 decreasing, with independent W1,W2. Thus Pr(i<j) decreases with q (strict by positive-volume crossing), and tends to 1/2 by dominated convergence to two independent uniforms. Consequently in this particular actual family the fixed pair is balanced exactly for integer q≥4. This is a sharp actual fixed-pair boundary; it is not the general soft-core theorem threshold nor a conjecture counterexample. The q7 example remains a valid application of the common soft transport theorem with no special component calculation.


---

## Multiple actual private modules with different overlapping supports: concentration and a fixed balanced pair

Let O be an arbitrary finite outside poset. Add m≥2 actual modules A_i, internally arbitrary finite posets of sizes d_i≥1, **pairwise cross-incomparable** (every name in one incomparable to every name in another). Every name in A_i has exactly the same actual outside strict predecessor set L_i⊂O and successor set K_i⊂O. In particular each L_i is an ideal in O, each K_i a filter, and all L_i<K_i whenever both nonempty. No other cross relations are present. The sets L_i may intersect each other in arbitrary fashion, likewise K_i, and supports need not coincide.

Put L=∪L_i, K=∪K_i. They are ideal/filter in O and disjoint: a name in K_i∩L_j would force A_i<A_j (or a cycle for i=j), contrary to hypotheses. Thus no K→L/R or R→L, where R=O\(L∪K); actual L→K need not be complete. Write l=|L|,k=|K|,N=|R|, S=l+k, D=Σd_i.

Take true mathematical reference law as uniform internal order polytope of O, independently of uniform internal order polytopes of all A_i in [0,1]. The full original law is exactly reference conditioned on all actual outside cross relations. For fixed original outside coordinates define ℓ_i=max L_i (0 sentinel), t_i=min K_i (1 sentinel), w_i=t_i−ℓ_i. Each module's acceptance probability of lying inside its real interval is w_i^{d_i}; hence total acceptance is E_O[∏w_i^{d_i}]. Internal e(A_i) constants cancel. Given actual outside coords after acceptance, modules are independent uniform order polytopes in their own real intervals.

For any 0<ε<1/2, map genuine O coordinates of L to [0,ε] by z↦εz; R to [ε,1−ε] by z↦ε+(1−2ε)z; K to [1−ε,1] by z↦1−ε+εz. It preserves all actual internal O edges (possible cross directions only L→R/K and R→K), though it imposes extra order across these sets merely to obtain a subset of legal coordinates. The map injective, exact Jacobian ε^{S}(1−2ε)^N. On this subset every module window contains [ε,1−ε], so total acceptance is at least
Q(ε)=ε^S(1−2ε)^{N+D}.
If S>0 choose ε=S/[2(S+N+D)], giving positive explicit optimized Q; if S=0 all supports empty, acceptance=1 and every window length1 exactly. No assumption of original complete L<K is used.

For any designated module i, under the ORIGINAL actual law
P(w_i<1−δ)≤(1−δ)^{d_i}/Q,
since the reference weighted numerator integrates ∏w_j^{d_j}, bounded by (1−δ)^{d_i} on this event, while the true denominator≥Q. Thus two designated modules i,j have bad-window union ≤2(1−δ)^{min(d_i,d_j)}/Q. This establishes a simultaneous actual support concentration criterion even for genuinely misaligned upper/lower support families. It is not an assertion of independence of windows under the actual law.

## Explicit two-chain balanced-pair consequence

Suppose two modules A_i,A_j are true chains of lengths d≥127 and e≥96 respectively. If S>0 assume the explicit condition
2(7/8)^{min(d,e)}/Q≤1/12,
with Q above; if S=0 no extra condition is needed. Let b be the actual midpoint name of the second chain, rank floor((e+1)/2). We prove an actual pair between b and an interior name of the first chain balanced.

On good outside coordinates both real windows have lengths≥7/8; thus their lower endpoints≤1/8, upper≥7/8. Conditional outside coords, normalized chain order-statistics in their own actual windows are independent sorted uniforms. For a_2 of first chain, its absolute coordinate ≤1/8+U_(2); therefore probability a_2>1/4 is ≤P(U_(2)>1/8)≤16/(d+1)≤1/8 by Markov. Symmetrically probability a_{d−1}<3/4 is ≤1/8. For b, its normalized order-statistic Y has mean in [1/2−1/(2(e+1)),1/2], variance≤1/[4(e+2)]. The absolute event b<1/4 implies Y<2/7 because lower≥0 and width≥7/8; b>3/4 implies Y>5/7 by upper≤1 and width≥7/8 (equivalently reflect). The distance of either threshold from its mean is >1/7 for e≥7, so each tail ≤49/[4(e+2)]≤1/8 by Chebyshev. Thus on each actual good outside conditioning, P(b<a_2)≤1/4 and P(a_{d−1}<b)≤1/4, by the indicated union bounds. The total bad outside probability≤1/12 gives the two original full-law endpoints≤1/3.

Finally, given all actual outside coords and b coordinate, the first chain is its independent ordered uniform sample in its real window; if b outside window, no adjacent jump, otherwise the probability a_r<b<a_{r+1} is a binomial point mass for count r. For 2≤r≤d−2 it is bounded by 80/243<1/3 by 1852. Thus the true named sequence P(b<a_r) cannot jump from below1/3 to above2/3 between the two endpoints, so some fixed pair {b,a_r} is balanced. All cross incomparabilities are actual. The thresholds are intentionally conservative, not sharp; this one theorem works regardless of how the L_i and K_i supports overlap among modules, provided the true cross-module incomparability guard holds. For fixed original outside size and modules whose sizes grow comparably, Q decays at most polynomially in total D while the designated bad-window numerator decays exponentially in their minimum size, so the displayed parameter condition eventually holds.

## Explicit proportional-growth corollary

Let M0=N+D. With S=l+k>0 and ε=S/[2(S+M0)], the lower acceptance bound satisfies
Q=(S/[2(S+M0)])^S (M0/(S+M0))^{M0}≥(S/[2e(S+M0)])^S,
since (1+S/M0)^{M0}≤e^S. Thus the bad-window threshold is guaranteed by
min(d,e) ≥ [log 24 + S log(2e(S+N+D)/S)] / log(8/7)
as well as d≥127,e≥96. This is explicit log-total-size control, not a blanket claim if other modules grow disproportionately.

For a genuine growth family with same outside support sets, suppose a positive integer n parametrizes module sizes and D≤C n, min(d,e)≥c n with constants C,c>0. Put C′=C+N+S and H0=log24+S log(2e C′/S), L0=log(8/7). Since S+N+D≤C′ n and log n≤sqrt(n) for n≥1, it suffices that
n≥max{127/c, 2H0/(c L0), (2S/(c L0))²,1}.
Indeed then c n L0≥H0+S sqrt(n)≥H0+S log n, and chain integer size thresholds follow. If S=0 only n≥127/c is needed. This is a concrete sufficient proportional-growth threshold; no conclusion for arbitrary unbounded D with fixed designated sizes or sizes not meeting the displayed growth control.

---

## True weighted support exposure stabilizes a fixed short-chain pair

Use exact actual multi-module supports and reference acceptance Q from 1859. Each pair of distinct modules cross-incomparable, actual L_i/K_i in O, no other cross relations. Sizes d_i real. Define true support exposure for each actual outside label z by
E^-(z)=Σ_{i:z∈L_i} d_i,
E^+(z)=Σ_{i:z∈K_i} d_i.
These are actual support graph incidence weights; empty sums zero. For two designated modules A_i,A_j, take E_* the minimum of E^-(z) over z∈L_i∪L_j and E^+(z) over z∈K_i∪K_j (ignore empty sets; if both empty their windows identically full). Then for any δ∈(0,1),
P_actual(w_i<1−δ or w_j<1−δ)≤ (1−δ/2)^{E_*}/Q.
Proof: if a designated interval length is <1−δ, its actual lower maximum ℓ or upper deficit 1−t exceeds δ/2. Choose a witnessing actual support label z attaining the maximum/minimum. In the lower case every module with z∈L has window length≤1−δ/2; in the upper case likewise for z∈K. The product of all true module acceptance weights ∏w_i^{d_i} on that original outside coordinate assignment is therefore at most (1−δ/2)^{E_*}. Integrating over the actual outside reference domain gives numerator ≤that value (no union-count factor, since a witness supplies the same pointwise bound on every bad assignment). Divide by genuine total acceptance≥Q. This permits other arbitrary internally ordered modules sharing true supports to create exposure; designated target chains need not be large themselves.

## Fixed short-chain pair perturbation

Suppose designated modules are actual chains of lengths d,e. Look at a fixed pair of rank names a_r,b_s under independent ordered uniform samples in the same [0,1] interval, with comparison probability p0. Suppose 1/3<p0<2/3 and let m0=min(p0−1/3,2/3−p0)>0. (The names are fixed once chosen, not chosen per outside coordinates.) On a genuine good outside conditioning with both lengths≥1−δ, couple their conditional actual coordinates as X′=ℓ_i+w_i X and Y′=ℓ_j+w_j Y, where X,Y independent order statistics of sizes d,e at the fixed ranks. The bounds |X′−X|,|Y′−Y|≤δ follow from ℓ_i+1−t_i≤δ and similarly for j. Hence a comparison changes only if |X−Y|≤2δ. Each order-statistic density bounded by its sample size, so conditional on the other variable this event has probability≤4δ min(d,e). Therefore in the full original law,
|P_actual(a_r<b_s)−p0|≤4δ min(d,e)+(1−δ/2)^{E_*}/Q.
If the right side ≤m0, the actual fixed pair is balanced. The independent windows are used only conditional on the actual outside coordinates, with bad probability bounded in the original law. This is a true support-exposure complement to 1859's requirement that target chain sizes themselves are large.

For clarity, the required strict p0 exists for any two positive chain lengths except the exceptional (1,2)/(2,1). If 1/2<d/e<2, choose their first names: p0=d/(d+e) by uniform shuffle of the two chains, strictly balanced. Otherwise swap chain roles if necessary to assume d≥2e. For fixed b_1 and sequence a_i, f_i=P(b_1<a_i) has f_1=e/(d+e)≤1/3 and f_d=1−1/binom(d+e,e)>2/3 except d=2,e=1. Its adjacent jump at i≥1 is the probability first B occurs just after i A's in the uniform shuffle, namely binom(d+e−i−1,e−1)/binom(d+e,e). This is nonincreasing in i, at i=0 equals e/(d+e)≤1/3, strictly smaller for i≥1 if e≥2; if e=1,d≥3 it is identically1/(d+1)<1/3. Thus every adjacent jump strictly <1/3 and some fixed f_i lies strictly between thresholds. The exceptional chain lengths have only boundary probabilities and this stability argument does not cover them. A different proof may still find balance.

Concrete actual nonempty distinct-support example: O has two incomparable minima ℓ1,ℓ2 and two incomparable maxima k1,k2, all minima below all maxima. Add two singleton target modules A1 with supports {ℓ1},{k1} and A2 with supports {ℓ2},{k2}; add an arbitrary large private internally ordered A3 with supports {ℓ1,ℓ2},{k1,k2}. There are no other relations, in particular all three modules cross-incomparable. Thus actual target windows differ, but each relevant support exposure equals d_3+1. Uniform common-window target p0=1/2 with margin1/6; choose fixed δ small (e.g. δ=1/96, then first error≤1/24). Q from 1859 is polynomially small in total D for fixed O, while (1−δ/2)^{d_3+1} decays exponentially. For all sufficiently large d_3 the actual two singleton targets are balanced. This demonstrates shared true exposure can stabilize short targets even with nonidentical actual supports. No assertion of universal balance for arbitrary non-large exposure or crossing support structures.

---

## True outward affine volume gain and active-support capacity for many private modules

Use exactly 1859's actual outside poset O and pairwise cross-incomparable private modules A_i: each A_i of size d_i has common actual outside strict predecessor ideal L_i and successor filter K_i, no other cross relation. Let L=∪L_i, K=∪K_i, R=O\(L∪K), l=|L|,k=|K|,S=l+k. Actual cross-incomparability implies L∩K=∅; L ideal, K filter; no actual K→R/L or R→L. Supports need not coincide; L<K need not be complete. Empty sets are true 0/1 sentinels.

For actual outside coordinate point z in its own order polytope, set ℓ_i=max_{L_i} z (0), t_i=min_{K_i} z (1), v_i=1−t_i, w_i=1−ℓ_i−v_i. Integrating all modules gives exactly outside density W(z)=Π_i w_i^{d_i} times a constant Π_i e(A_i)/d_i!, which cancels. All subsequent expectations are under this **actual full-law outside density**, not the independent outside reference law.

## Outward affine gain, eliminating total-module-size loss

For 0<θ<1 transform actual outside coordinates by z↦θz on L, z↦1−θ(1−z) on K, keep R unchanged. This is injective, genuine order-preserving: internal L/K orders preserved by their monotone affine maps, and all allowed cross edges L→R/K, R→K become easier. Its determinant θ^S. Each module window becomes exactly w_i′=1−θ(1−w_i), so every factor W weakly increases. On any chosen measurable actual outside event E on which W(z′)/W(z)≥G>0, the image lies inside the legal full outside domain, giving
P_actual(E)≤θ^{-S}/G
by change of variables in the original denominator. Null zero-window points can be ignored.

For a specific actual module with w_i<1−δ, the gain at least [(1−θδ)/(1−δ)]^{d_i}, since w′/w=θ+(1−θ)/w is decreasing in w. Therefore
P_actual(w_i<1−δ)≤θ^{-S}[(1−δ)/(1−θδ)]^{d_i}.
For two designated modules, sum their bounds (or use twice the minimum-size bound). This is independent of all other module sizes, unlike Q-based 1859. For S>0 and exponent m, the best interior θ for this displayed bound is S/[δ(m+S)] if that lies in (0,1), by differentiating its log; otherwise θ→1 gives the trivial bound1. If S=0 all windows full.

For actual support exposures E^−(z)=Σ_{i:z∈L_i}d_i, E^+(z)=Σ_{i:z∈K_i}d_i, let E_* be their minimum over actual lower/upper support labels of the two designated modules (ignore empty sides). If either designated window length<1−δ, a real support witness has lower coordinate>δ/2 or upper deficit>δ/2. Every module using that witness then has w≤1−δ/2, giving pointwise gain at least [(1−θδ/2)/(1−δ/2)]^{E_*}. Thus the bad union itself obeys
P_actual(bad union)≤θ^{-S}[(1−δ/2)/(1−θδ/2)]^{E_*},
no union count and no total D. The same optimization applies with δ/2, E_*. One may also shrink only L or raise only K: the corresponding bad lower/upper witness bounds use θ^{-l} or θ^{-k} and their own minimum actual exposures; sum if useful.

For θ=1/2 and δ=1/8 two designated module windows have bad union≤2^{S+1}(14/15)^{min(d_i,d_j)}. Hence the two-chain fixed balanced-pair conclusion of 1859 holds for d≥127,e≥96 and min(d,e)≥[log24+S log2]/log(15/14), regardless of other sizes. The exposure version gives ≤2^S(30/31)^{E_*} for the same δ, or combine with any strict common-window pair margin as 1860. These are explicit conservative sufficient conditions.

## Actual affine support capacity

Shrink only L by θ (keep K,R), legitimate as L ideal. Determinant θ^l, windows increase by (1−θ)ℓ_i. The denominator gain inequality and nonnegative binomial expansion give
1 ≥ θ^l E_actual Π_i (1+(1−θ)ℓ_i/w_i)^{d_i}
  ≥ θ^l[1+(1−θ)E_actual Σ_i d_i ℓ_i/w_i].
Thus the expectation is finite and bounded by (θ^{−l}−1)/(1−θ). Let θ↑1; no differentiation under the integral is needed. This proves the exact support capacity
E_actual Σ_i d_i ℓ_i/w_i ≤ l.
Likewise raise only K, an actual filter, to obtain
E_actual Σ_i d_i v_i/w_i ≤ k.
In particular E Σ_i d_i(1−w_i)/w_i≤S, and E[1−w_i]≤S/d_i. The two bounds retain actual full outside-law weights.

More local version: shrink any actual order ideal I⊆L (ideal in L is ideal in O). Only those L_i whose actual unique maximal-coordinate witness is in I have first-order lower-floor reduction; uniqueness holds Lebesgue almost surely for nonempty finite supports. Determinant θ^{|I|}. For finite θ apply the same nonnegative expansion with actual width increase Δ_i(θ)≥0. Pointwise Δ_i(θ)/(1−θ)→ℓ_i·1_{argmax L_i∈I} as θ↑1 (for each point with unique witness its order remains in a sufficiently small neighborhood). Fatou on nonnegative terms gives
Σ_{z∈I} μ(z)≤|I|, μ(z)=E_actual Σ_{i:argmax L_i=z} d_i ℓ_i/w_i.
Empty lower support contributes zero. Similarly for actual filters J⊆K the upper active demands ν(z)=E Σ_{i:argmin K_i=z}d_i v_i/w_i satisfy Σ_Jν≤|J|. These are weighted active-support ideal/filter capacity inequalities. They also admit an exact Hall-type transport interpretation: each lower demand at z may be allocated to unit tokens at actual L predecessors or z itself, since for any demand subset its downward closure is an ideal with total demand≥that of subset; the ideal inequality gives the token capacity. Reverse for upper demands. This is a real graph capacity, not an induced-poset probability conjecture.

## Expected-window stability of a fixed short pair via true shared exposure

For two designated modules, E_* as above, pointwise E_* max(ℓ_i,ℓ_j)≤Σ_h d_h ℓ_h/w_h: choose an actual witnessing label achieving the maximum and use all modules containing that support (their ℓ_h no smaller, w_h≤1). Likewise upper deficits. Thus E_actual[(1−w_i)+(1−w_j)]≤2S/E_*. Given actual outside coordinates and designated chain sizes d,e, couple a fixed rank pair to independent same-[0,1] order statistics X,Y. Their coordinate shifts are at most their two deficits, so the comparison changes only if |X−Y|≤sum of deficits. Densities ≤d,e imply conditional error≤2min(d,e) times that sum. Therefore for a fixed common-window comparison probability p0,
|P_actual(a_r<b_s)−p0|≤4S min(d,e)/E_*.
If p0 strictly balanced with margin m0=min(p0−1/3,2/3−p0), the true fixed pair remains balanced whenever E_*≥4S min(d,e)/m0. The shared exposure is an actual incidence sum: it suffices that each support label of the two targets lies in the matching support of additional modules of total size at least this threshold (even non-chain modules); no requirement that target chains themselves grow. For two singleton targets p0=1/2, E_*≥24S suffices, including the distinct-support example of 1860. If both targets have empty supports they already have identical full windows, no exposure needed. This sharper expected-deficit argument likewise has no loss depending on irrelevant huge modules. It is still a conditional support criterion, not a claim for arbitrary modules with low exposure.

---

## Any true antichain: actual support capacity gives a square-root fixed-path balance bound

Let P be ANY finite poset, B a fixed actual antichain of w≥2 distinct names. Define L=∪_{x∈B}D_P(x), K=∪_{x∈B}U_P(x), S=|L|+|K|. These are true actual support labels, not multiplicities: any name incomparable to every B name is neutral and not counted. L is an ideal, K a filter, they are disjoint because B is an antichain, even if L<K is not complete. There is no width or incomparability-degree bound.

For x∈B, condition every actual outside order-polytope coordinate. Because B is an antichain, its coordinates are independent uniforms on their genuine intervals [ℓ_x,t_x], ℓ_x=max D(x) (0 sentinel), t_x=min U(x) (1 sentinel). Denote v_x=1−t_x, w_x=t_x−ℓ_x. The full outside density is exactly Π_{x∈B}w_x. All expectations below use this genuine weighted law. Define
A_x=E[ℓ_x/w_x], C_x=E[v_x/w_x].
By 1861's true outward affine capacity (singleton private modules, no hypothesis on outside structure),
Σ A_x≤|L|, Σ C_x≤|K|, hence T0=Σ(A_x+C_x)≤S.
For completeness shrink all L coordinates by θ<1, keep others; actual outside order inequalities preserved, determinant θ^{|L|}, each window grows by (1−θ)ℓ_x; original denominator≥image integral gives
1≥θ^{|L|} E Π_x(1+(1−θ)ℓ_x/w_x)≥θ^{|L|}[1+(1−θ)Σ A_x].
Let θ↑1 to obtain capacity (finite expectations first bounded for each θ). Reverse affine raising on K gives other inequality. This is a true full-polytope counting proof, not uniform outside conditioning without weight.

## Exact one-sided window comparison bound

For actual x,y∈B, conditional X uniform [ℓ_x,t_x], Y uniform [ℓ_y,t_y], independent. To LOWER P(X<Y), extend X upper endpoint to1 (stoch raises X), extend Y lower endpoint to0 (stoch lowers Y). The resulting independent uniforms are [ℓ_x,1] and [0,1−v_y]. With a=ℓ_x/(1−ℓ_x), b=v_y/(1−v_y), their comparison probability is exactly
(1−ab)_+²/[2(1+a)(1+b)]
by integrating the overlapping triangle (if ab≥1 they are separated; otherwise overlap length=1−ℓ_x−v_y).
At fixed sum s=a+b≤2 this expression minimized when ab=s²/4 (numerator decreases and denominator increases with product); hence it is at least
F(s)=½(1−s/2)_+²,
also trivial if s≥2. F is convex nonincreasing on s≥0 (quadratic until2, then zero derivative/constant). Since a≤ℓ_x/w_x,b≤v_y/w_y, the original conditional probability is at least F(ℓ_x/w_x+v_y/w_y). Jensen under the true outside law gives
P_P(x<y)≥F(A_x+C_y).
Likewise P_P(y<x)≥F(A_y+C_x). Each comparison is on its original fixed actual names.

## Fixed-path selection, quantitative theorem

Order the fixed B names x_1,...,x_w by nonincreasing A_x−C_x (ties arbitrary, any fixed ordering). For i<j we have A_{x_i}+C_{x_j}≥A_{x_j}+C_{x_i}; thus BOTH comparison directions for any consecutive pair are at least F(A_{x_i}+C_{x_{i+1}}). The w−1 nonnegative adjacent cross sums have total
Σ_{i=1}^{w−1}(A_{x_i}+C_{x_{i+1}})≤T0≤S.
Hence some fixed actual adjacent pair satisfies each direction at least
F(T0/(w−1)) ≥ F(S/(w−1))
= ½(1− S/[2(w−1)])_+².
This is an explicit global structural lower bound for the best balanced-pair constant δ(P), indeed a pair within the chosen true antichain; it tends to1/2 when S/(w−1)→0. If S=0 all B actual windows [0,1], every pair exactly1/2. Set τ=2(1−sqrt(2/3)). Since F(τ)=1/3, a sufficient condition for a balanced pair in B is
(w−1)τ≥S, equivalently w≥1+((3+sqrt(6))/2)S.
This is a sufficient analytic threshold, not claimed sharp. No requirement on width/Δ or on outside neutral counts.

## Actual local support expansion (necessary in a no-balance antichain)

Suppose every pair in B is unbalanced. Then for any distinct x,y at least one directed probability <1/3, so the corresponding cross A_x+C_y>τ by the preceding bound. In the same fixed sorted path this forces A_{x_i}+C_{x_{i+1}}>τ for EVERY adjacent edge (the larger cross is always that orientation).

For any nonempty subset E⊂{1,...,w−1} of actual adjacent edges, let L_E=∪_{i∈E}D(x_i), K_E=∪_{i∈E}U(x_{i+1}). These are genuine ideal/filter. Shrink only L_E by θ in the true outside domain; legitimate because it is an actual ideal (no outside predecessor omitted). Every selected source's entire lower support is included, so its lower floor scales exactly; all other windows weakly increase. Same denominator/product argument gives Σ_{i∈E} A_{x_i}≤|L_E|. Likewise raising only K_E gives Σ_{i∈E} C_{x_{i+1}}≤|K_E|. No source or target repeated in this path subcollection. Thus the actual support union must obey
|L_E∪K_E|>τ |E|.
This is a local graph capacity, independent of labels' possible chart reorderings. More generally at least one actual edge in E has both directional probabilities ≥F((|L_E|+|K_E|)/|E|), by the same cross sum averaging, even if there is balance already.

For any actual antichain subset B′ of size≥2 the theorem also applies afresh (other B names are neutral to it); if no balance, its actual support neighbor union S(B′)>τ(|B′|−1). Thus no-balance imposes actual support-graph expansion. A concrete Hall consequence: every supported B name can be assigned to one actual comparable outside support label with at most3 names assigned per support, because for every subset of supported B names its nonempty support union S′ satisfies |B′|≤3S′ (singleton trivial, others from |B′|−1<S′/τ<3S′ and integer arithmetic). At most one unsupported B name is possible (two globally isolated names already balanced by symmetry). Equivalently a fractional allocation with common outside support capacity 1/τ and one universal dummy capacity1 satisfies Hall cut inequalities, allowing the isolated exception. These are necessary support capacities, not converses or complete no-balance classifications.

## Simpler symmetric margin companion (weaker but useful)

For two independent uniforms I,J with lengths w_I≥w_J, deficits D_I=1−w_I,D_J=1−w_J, comparison with full uniform first gives error ≤D_I/2 from 1/2. Replacing the full uniform by J changes the expectation by at most (1/w_I)∫_0^1|F_J(s)−s|ds. Coupling J to U∼Uniform[0,1] via ℓ_J+w_J U bounds the last integral by E|ℓ_J−D_J U|≤D_J/2 (convex in ℓ_J∈[0,D_J], maximum at endpoints). Thus absolute margin ≤½(D_I/w_I+D_J/w_J). Averaging true law and selecting two least expected odds yields a balanced pair when w≥6S. The sharper one-sided fixed-path theorem above replaces this weaker symmetric criterion; both are valid on actual fixed names.

---

## 1205kl — integrate the genuine joint soft-tail angular distribution

Use 1205kk's fixed actual bad-receiving good target, soft ideal/filter sizes k_L,k_R, h_L=d_L≥1,h_R=d_R≥1, h=h_L+h_R. Keep the same original fixed pair and exact target/preimage debt, including its constant actual N_bad≥1. The previous truncated Gamma sufficient estimate conditioned on the split θ. Here we integrate that split without treating the actual two tails as independent and without assuming positive association on a simplex.

Fix P=J+B+W, all outside gaps and the internal proportions of each tail, and normalize P=1. Raw J,B,W have Dirichlet(h_L,h_R,1) density before restoring any spectator or root. True soft transport kk proves the nonnegative remainder
 f(J,B)=V_S/[(1−J)^{k_L}(1−B)^{k_R}]
nonincreasing separately in J (holding B fixed) and in B (holding J fixed). All other actual coordinates and proportions have just been fixed as in kk; each one-sided inward expansion is a legitimate volume map with exactly its chosen soft factor and keeps the other factor fixed. This is not an assumption of independence of S labels. In particular the actual spectator-only angular density is the reference
  ρ0(J,B) ∝ J^{h_L−1} B^{h_R−1}(1−J)^{k_L}(1−B)^{k_R},  J,B>0,J+B<1,
tilted by f. This reference density is positive in its open domain even if some true spectator feasible volume were zero; f≥0, and all conditional comparisons use positive-volume states. The true external word extension gives nonzero total mass, endpoints of the angular domain null. No artificial root volume factors are introduced into this spectator-only law.

## 1. Monotone split coupling (joint, not marginal independence)

Write R=J+B. For fixed R∈(0,1) under the reference law, J=x∈(0,R) has density proportional to
 x^{h_L−1}(R−x)^{h_R−1}(1−x)^{k_L}(1−R+x)^{k_R}.
For R2>R1, on common support x∈(0,R1) the density ratio, up to a positive normalization constant, is
 [(R2−x)/(R1−x)]^{h_R−1} [(1−R2+x)/(1−R1+x)]^{k_R}.
Each bracket is nondecreasing x: the first is 1+(R2−R1)/(R1−x); the second is 1−(R2−R1)/(1−R1+x). Exponents nonnegative because actual h_R≥1 and k_R≥0. The new support extends only to the right. Thus likelihood ratio order, including the added right-only interval, gives J|R2 stochastically no smaller than J|R1. Mirror gives B|R2 no smaller than B|R1. The conditional densities are positive continuous on the interior (integrable boundary behavior), so their CDFs have unique continuous quantiles on (0,1). Couple J_R by the SAME uniform quantile U0. Since B_R=R−J_R equals the conditional B quantile at 1−U0, both J_R and B_R are nondecreasing under this single coupling as R grows. This is stronger than two separate marginal comparisons and relies on their fixed sum.

For any coordinatewise nonincreasing f on the simplex, the coupling therefore gives E_ref[f(J,B)|R] nonincreasing R. In particular the original spectator-only law's R distribution has a nonincreasing likelihood relative to the reference R distribution (conditional expectation above); no claim of general MTP2 on the triangle. It follows that true E[g(R)]≥reference E[g(R)] for any decreasing score function g. More generally if g has a single sign change from nonnegative to nonpositive and E_ref g≥0, then E_actual g≥0: compare the nonincreasing likelihood factor to its value at that sign cutoff (if discontinuous use any between side limits); on both sides g times factor is bounded below by g times that fixed scalar. Zero feasible volume or zero factor values cause no issue, since this assertion uses integrals and normalization on positive total mass only. This latter version will be useful for a sharper bad-weight bound.

## 2. Exact reference Gamma mixture and scalar debt test

Original kj target debt polynomial after dividing P²:
 p(J,B)=(1−R)²−2R(1−R)−2(N_bad+1)JB.
Using JB≤R²/4 gives
 p≥p_*(R)=1−4R+[3−(N_bad+1)/2]R².
Because N_bad≥1, the quadratic coefficient is ≤2, so p_* is decreasing on [0,1]. Thus sufficient to check E_ref p_*≥0, a genuine joint angular reference calculation, not prior θ-wise worst Gamma estimate. This implies actual combined same-target stable-sort group balance by kj/kk. Whole fixed-pair conclusion still requires all other target groups.

The reference can be integrated by exact structural binomial expansion:
 (1−J)^{k_L}=(W+B)^{k_L},
 (1−B)^{k_R}=(W+J)^{k_R}.
Expand a=0..k_L W marks of first factor, b=0..k_R W marks of second. Each component has Dirichlet shapes
 J:h_L+k_R−b, B:h_R+k_L−a, W:1+a+b,
 with positive mass proportional to
 w_ab=binom(k_L,a)binom(k_R,b)(1)_{a+b}(h_R)_{k_L−a}(h_L)_{k_R−b}.
Total shape D=h+1+k_L+k_R common. Tail R in each component has Beta(t_ab,D−t_ab), t_ab=h+k_L+k_R−a−b. Thus if Z0=Σw_ab, M_l=Σw_ab (t_ab)_l, exact reference E[R^l]=M_l/[Z0 (D)_l]. This is a two-binomial moment identity for the single actual target parameters, not a native sign-table enumeration. Any closed scalar bounds for these moment sums yield sufficient proofs.

## 3. Concrete improvement on the general soft threshold example

In the same actual disjoint two-star family from kk, h_L=h_R=1,N_bad=1,k_L=k_R=q, and weights simplify:
 w_ab=(q!)² binom(a+b,a), after exact factorial cancellation.
For q=5 let m=a+b. Common multiplicities H_m=Σ_{max(0,m−5)≤a≤min(5,m)} binom(m,a) for m=0,…,10 are (1,2,4,8,16,32,62,112,182,252,252). They are structural moment multiplicities of this single actual two-star geometry, no cap signs. Their sum Z0=923 (also binom(12,6)−1 by hockey-stick), t=12−m, D=13, first moment unnormalized sum3418, second rising sum18664. Thus exact E_ref p_* for N_bad1 is
 [923·13·14 − 4·3418·14 +2·18664]/[923·13·14]
 =13906/167986>0.
This gives balance for the real q5 stars via this general joint soft method (previous θ-wise Gamma uniform criterion q7). The actual example-specific sharp probability threshold remains q4 as in kk; this joint estimate is still conservative. It is not a proof of all nonordinal pairs, or of D9 soft coverage. 


---

## 1205km — actual soft contact Jacobian from bad source to stable-sorted good target

Use exactly 1205kj/kk/kl: fixed incomparable i,j; fixed ACTUAL stable-sort good target word receiving N_bad≥1 bad E/U interleavings; actual last E=e, first U=u genuinely incomparable, same fixed crossed-pair sign for every source. Target earlier lower cap l0, late lower l1=coord(e), earlier upper u0=coord(u), later upper u1, J=l1−l0,W=u0−l1,B=u1−u0. A genuine left-soft S ideal K_L size k_L is after e and forced at/before actual U cap u1 (or terminal), right-soft S filter K_R size k_R before u and forced at/after actual E cap l0 (or initial sentinel), as kk. Their actual support sets are fixed for this target word; source preserves internal E and U order, so same actual labels give corresponding cap restrictions there too.

Improved pointwise mass bound for each actual bad preimage, at SAME true retained rank coordinates:
 V_S(bad) ≤ [B/(W+B)]^{k_L} [J/(W+J)]^{k_R} V_S(good).
Here V_S is the full actual spectator feasible-domain volume; no artificial independent factors. Consequently bad root+spectator weight ≤JB times this RHS. This strengthens earlier kj's crude Vbad≤Vgood.

## Exact simultaneous source-to-target map

Use subscript s for source, t for target. From the actual stable-sort geometry, l1_s≥u0_t=l1_t+W, u0_s≤l1_t=u0_t−W, l0_s≥l0_t, u1_s≤u1_t. Source disjoint root lengths are u0_s−l0_s≤J and u1_s−l1_s≤B, strictly positive a.e. Every actual K_L coordinate in source lies in [l1_s,u1_s], because it follows actual e and has a real upper successor at or before u1 in target order (same U relative order in source; if sentinel endpoint automatic). Expand this interval LEFT, anchor its actual source upper endpoint u1_s, replace lower endpoint l1_s by l1_t. Map its coordinates preserving normalized position in this real source interval. Each K_L coordinate moves weakly LEFT, remains≥l1_t, and the Jacobian factor per coordinate is
 (u1_s−l1_t)/(u1_s−l1_s) ≥1+W/B=(W+B)/B.
Crucial no expansion toward the target right upper endpoint is needed, which would risk moving coordinates right. All actual E predecessors in target lie at or before l1_t; U upper constraints can only loosen because every actual U moves weakly later under stable sort. K_L internal order preserved by affine common map. Constraints to S\K_L go only outward by ideal property and loosen when moving K_L left, if the other coordinates retained fixed.

For K_R mirror: source interval [l0_s,u0_s] true via actual lower predecessor at/after l0 in E order and s<u. Anchor source l0_s; expand upper endpoint to u0_t, preserving normalized positions. Coordinates move weakly RIGHT and ≤u0_t, per-coordinate Jacobian ≥1+W/J. Actual E constraints loosen (all E move earlier), all U upper constraints met because coordinate≤u0_t first target U, internal order preserved. Cross constraints S\K_R→K_R loosen by filter.

These two coordinate maps can be applied simultaneously to the complete source S domain: K_L,K_R disjoint because a member of both implies e<s<u. There is no relation K_L<K_R (would imply e<u), nor K_R<K_L (K_L ideal and disjoint). Therefore these moved sets have no actual cross constraints threatening opposite movements. Keep all other S coordinates fixed; exterior support constraints only loosen under stable sort as kj. All actual S comparabilities preserved. Result injective affine rescaling with constant Jacobian at least ((W+B)/B)^{k_L}((W+J)/J)^{k_R}. Thus actual V_S(good) at least this multiple of actual V_S(bad). If bad volume zero trivial; all endpoint-zero gap configurations dealt with a.e. positive law/limits. Source root interval product≤JB, as already proved. Every bad preimage has the same fixed target sign, the same actual E/U endpoint identities, and this bound applies separately then sum N_bad terms, no preimage assumed equal weight.

## Joint improved debt and scalar sufficient condition

Write P=J+B+W,R=(J+B)/P,θ=J/(J+B),a=θ(1−θ),K=k_L+k_R. Bad-to-target S ratio controlled above. Pointwise B/(W+B)≤R and J/(W+J)≤R, hence their product powers≤R^K. Combined target+all its bad preimages balance debt sufficient if actual spectator-only V_good expectation of
 W²−2W(J+B)−2JB−2N_bad JB (B/(W+B))^{k_L}(J/(W+J))^{k_R}
is nonnegative. This follows actual kj score numerator, bad skew full ±1 costs 2/3 each in the fixed sign, target W² reverse-event credit. Divide P², and use a≤1/4 to obtain the true pointwise lower function
 p_imp(R)=1−4R+(5/2)R²−(N_bad/2)R^{K+2}.
It has exactly one sign change from positive to negative on [0,1]: for R≤4/5, derivative −4+5R−(N_bad/2)(K+2)R^{K+1}<0 except possible harmless endpoint equality; for R≥4/5 the base quadratic 1−4R+(5/2)R² is already negative (convex and both endpoint values negative), subtracting only more. At R=0 positive. Thus use the genuine joint R likelihood comparison of kl, including its single-crossing integral argument (p_imp need not be globally monotone). It suffices that E_ref p_imp≥0 under the exact two-soft Dirichlet mixture kl. In terms of original structural weights Z0,M_l,D therein, the scalar sufficient inequality is
 1−4 M1/[Z0 D]+(5/2) M2/[Z0(D)_2]−(N_bad/2) M_{K+2}/[Z0(D)_{K+2}]≥0.
This is a true refinement of the previous worst-angle average debt and ignores neither actual soft mark weight nor original bad mass. All marked moments are explicit ordinary Gamma binomial sums. It is enough to prove this same target condition or another valid one for every bad-receiving target, and separate fixed-pair guards for other good words. No pair chosen by target, no donor reused across groups.

## Sharp illustrative disjoint-star example now met by the common enhanced bound

In the actual two-star family kk with q soft labels on each side, h_L=h_R=1,N_bad=1,k_L=k_R=q, the kl structural mixture simplifies after factorial cancellation to H_m=Σ_{a+b=m,0≤a,b≤q} binom(m,a), t=2+2q−m,D=2q+3. For q=4, H_m for m0..8 is 1,2,4,8,16,30,50,70,70, total Z0=251. Exact first/second rising sums M1=912,M2=4858. K+2=10 gives M10=1522346918400 and (D)_10=(11)_10=670442572800 (all directly from Σ H_m(t)_10, structural moment arithmetic). The reference inequality evaluates to
 1−4·912/(251·11)+(5/2)·4858/(251·11·12)−(1/2)·1522346918400/(251·670442572800)
 =2836711/69560634 >0.
Thus the enhanced GENERAL nonordinal soft method already guarantees q4 for this true example, matching its actual fixed-pair sharp threshold (q3 actual probability>2/3, q4 balanced as independently computed in kk). This does not establish sharpness for other families. With D9, the raw total soft count for a genuinely bad focal pair is at most7 (as further row-limit note), so even this improved sufficient moment bound may not suffice and a different fixed pair or sharper actual support geometry can be necessary. No broader D9 claim or new count.

---

## 1205kn — soft support rows directly identified, and a sharp limitation of the current joint sufficient test in D9

## 1. Actual row tests for the soft contact sets

Use any actual maximal antichain A and true outside lower/top polarity L,T as 1205kj. Fix i,j∈A, and a good stable-sort target receiving bad preimages with fixed sign i-before-j (mirror otherwise). Its last E=e∈D(j)\D(i), first U=u∈U(i)\U(j) are truly incomparable; set I=M_i∩M_j, I_L=I∩L, I_T=I∩T. Earlier lower cap l0 is last actual D(i) support or sentinel0, later upper cap u1 first actual U(j) support or sentinel1. Define two directly visible actual A row classes:
 LEFT(e;i,j)={r∈A\{i,j}: I_L⊆M_r, e∉M_r, M_r∩T⊆M_j∩T},
 RIGHT(u;i,j)={r∈A\{i,j}: I_T⊆M_r, u∉M_r, M_r∩L⊆M_i∩L}.
For LEFT, I_L⊆M_r makes its entire actual lower set D(r)⊆E, so it has no predecessor in S (all other A names incomparable, all omitted common lower outside E truly omitted by r). e∉M_r forces actual e<r. Upper omission inclusion gives U(j)⊆U(r), and hence r precedes the actual first U(j) upper cap u1 in every target word (sentinel case vacuous). Thus it is a genuine S-minimum LEFT-SOFT label of kk/km. The entire LEFT class is an actual S ideal, so k_L≥|LEFT|. Mirror RIGHT is a true S-maximal filter and all its labels before u and above all D(i), so valid RIGHT-SOFT set. The two are disjoint and truly mutually incomparable: a relation left<right would imply e<u, and right<left would contradict the left S-minimal/right S-maximal property. No ordinal exterior premise or new pair choice used. The classes can be tested directly from the actual omitted-support rows, using only actual e/u bad-target endpoints.

Every A row covers the actual cross-incomparable edge e∥u (at least one omitted); LEFT omits u, RIGHT omits e. They may contain additional true support labels from S outside A in their maximal ideal/filter, so the row count is only a lower bound on actual k sizes. If a large side of the original row family fits these inclusion guards, it supplies the soft reserve without solving S internally; if it does not, no claim of failure of other mechanisms. The row cap Δ−(|A|−1) bounds each omission count including the necessary opposite endpoint and common omissions. This is complementary to the hard-core row witnesses of kj and the higher-dimensional omission-code classification; no such classification attempted here.

## 2. D9 actual size limitation for any fixed bad-target pair, not only row witnesses

For any such actual bad target in an arbitrary poset, every S label is genuinely incomparable with both i,j. Also i is incomparable with j and with e∈D(j)\D(i): if i<e then i<j; if e<i then e in D(i), both impossible. Mirror j incomparable u∈U(i)\U(j). Thus |S|≤Δ−2, and for D9, |S|≤7. LEFT/RIGHT soft ideal/filter sizes have sum K≤|S|, since any common label would imply e<s<u. This holds for the maximal actual soft sets, even with S names outside A. With θ=1/2, κ=(k_L+k_R)/2≤7/2 and actual tail unit count h≥2. The uniform θ-wise Gamma moment/Jensen sufficient test kk requires κ≥(2+sqrt(2))h when N_bad≥1 and c_θ≥0 (at θ=1/2, c_θ=3−(N_bad+1)/2≤2; select the upper quadratic root because κ≥2h). If c_θ<0 its sufficient inequality requires κ>4h. Thus the first uniform-moment criterion cannot pass for D9 a genuinely bad target (would require K≥14 already at h2). This does not imply the real fixed pair must be unbalanced; actual posterior tilt can be much stronger, angle averaging can improve, and other pairs may be balanced.

## 3. Even the improved exact-reference blanket criterion of km cannot alone certify this D9 bad-target size range

This is a stronger mathematical limitation specifically of the current conservative scalar test E_ref p_imp≥0 of km, not of the actual soft mechanism or the balanced-pair conjecture. Use kl's exact reference density on the unit simplex
  ρ0(J,B)∝J^{h_L−1} B^{h_R−1}(1−J)^{k_L}(1−B)^{k_R}, R=J+B,
and km's single-crossing debt lower function
  p_K,N(R)=1−4R+(5/2)R²−(N/2)R^{K+2}
where actual N=N_bad≥1, K=k_L+k_R≤7, h_L,h_R≥1. As proved km, this function positive at0, negative at1 and has exactly one positive-to-negative sign change (decreases through R≤4/5, then already negative). Reference expectation nonnegative is a sufficient signed repayment condition after replacing source ratios and actual θ term by their worst bounds. We now show it is ALWAYS negative for these D9 size parameters.

First N=1 gives the pointwise largest p_K,N. Next the best tail shapes are h_L=h_R=1: increasing either shape by a nonnegative integer multiplies reference density by J^a B^b. From kl, conditional on R the split admits genuine coordinatewise increasing coupling, so E_ref[J^a B^b|R] is nondecreasing R. Hence the likelihood of the new R law relative to its old R law is nondecreasing. A single positive-to-negative crossing polynomial with negative old expectation has negative expectation after a positive nondecreasing likelihood tilt: compare likelihood to its positive value at the sign cutoff, as in kl with reverse inequality. This also works directly for each unit increment. Thus if h=2 minimal fails, any larger actual tail shapes fail.

Increasing one soft count by1 multiplies reference density by (1−J) or (1−B). Its conditional expectation given R is nonincreasing by exactly the same split coupling. Therefore R law tilts downward, and if a given single-crossing p_K,N passes then its expectation under the increased-soft reference is still nonnegative. The new debt p_{K+1,N} is pointwise ≥p_K,N because R∈[0,1]. Consequently if ANY combination K≤7 passed, some combination K=7 would also pass (mathematical comparison of reference densities, not adding actual donors to a poset).

Now h_L=h_R=1 and K=7 fixed. Show the best split of K between soft sides is the most balanced 3 and4. For fixed R, J∈[0,R] and B=R−J. Put z=|J−B|/(2−R)∈[0,R/(2−R)]. When integrating the split, pair the two symmetric J,B choices. Up to factors independent of k_L,k_R for fixed K, the R marginal density is
  ((2−R)/2)^{K+1} ∫_0^{R/(2−R)} (1−z²)^{K/2} cosh(δ arctanh z) dz,
  δ=|k_L−k_R|.
(The constant factor independent of R and split is harmless.) Indeed 1−J,1−B equal (2−R)(1−z,1+z)/2 in some order, and the symmetric sum gives the stated cosh. For δ≥δ0=1 (minimal imbalance for integer K7), the ratio of cosh factors is nondecreasing z: with t=arctanh z≥0, logarithmic derivative is δ tanh(δt)−δ0 tanh(δ0t)≥0. Therefore the ratio of the two weighted integrals over [0,Z] is nondecreasing in Z (it is a running weighted mean of a nondecreasing integrand ratio). As Z=R/(2−R) increases R, the more imbalanced R reference law is a nondecreasing likelihood tilt of the balanced one. By the same single-crossing sign comparison, if balanced split has negative expectation then all other integer splits do as well.

It remains ONE structural reference moment evaluation k_L=3,k_R=4,h_L=h_R=1,N=1,K=7. The two-soft binomial Gamma mixture of kl cancels common 3!4!, leaving H_m=Σ_{a+b=m,0≤a≤3,0≤b≤4} binom(m,a), m0..7, equal (1,2,4,8,15,25,35,35). Sum Z0=125 (also binom(9,4)−1); tail shape t=9−m,D=10. Exact structural moment sums M1=451,M2=2374,M9=36914330880,(10)_9=17643225600, directly Σ H_m(t)_l. The km reference debt is therefore exactly
  1−4·451/(125·10)+(5/2)·2374/(125·10·11)−(1/2)·36914330880/(125·17643225600)
  =−121141/6077500<0.
This is one actual moment arithmetic countercontrol to a sufficient test, after analytic monotonic reductions of all parameters. No native cap-profile sign table.

Consequently neither the original uniform θ Gamma test nor the current enhanced joint exact-reference worst-angle sufficient test p_imp can alone certify a genuine D9 bad-receiving target by soft counts alone, even with the best actual-soft total7. The issue is not absence of a proof of that scalar test; the scalar inequality actually fails throughout this parameter range. It can still be profitable to use the EXACT angle-dependent debt rather than p_imp, tighter source maps, the real leftover spectator likelihood rather than its worst flat reference, compensation among target words under actual weights, or another fixed pair selected at the actual graph level. There is no claim these refinements fail, no claim the fixed pair is inevitably unbalanced, and no conjecture counterexample. This makes the complementary proof-network bottleneck precise.

---

## Common core is free: sharper actual private-support path theorem for any antichain

Let B be any fixed actual antichain in any finite poset P, w=|B|≥2. Use full strict D/U sets. Define common actual supports
D0=∩_{x∈B}D_P(x), U0=∩_{x∈B}U_P(x),
private support unions L*= (∪D_P(x))\D0, K*=(∪U_P(x))\U0,
S*=|L*|+|K*|.
These are genuine distinct outside labels; common predecessors/successors and R neutral names do not count. D0 and ∪D true ideals, U0 and ∪U true filters; all lower/upper supports disjoint. Condition all actual outside order-polytope coordinates. Genuine independent B intervals [ℓ_x,t_x], width w_x, actual outside density Πw_x. Let ℓ0=max D0 coordinate (0 sentinel), t0=min U0 coordinate (1 sentinel), so ℓ0≤ℓ_x<t_x≤t0 a.e.

## True common-core anchored compression

For θ∈(0,1), change ONLY coordinates z of actual labels in L* by
z′=z−(1−θ)(z−ℓ0)_+.
The reference ℓ0 is unchanged (D0 not moved). This is injective on the actual outside domain: conditional on unchanged coordinates, each map is strictly increasing piecewise linear with derivative 1 or θ. Determinant ≥θ^{|L*|}. It preserves every actual outside order inequality: among changed names the same increasing scalar function applies; a predecessor of a changed name belongs to true ∪D (ideal), so if unchanged it lies in D0 and its coordinate≤ℓ0, preserved; changed predecessor versus unchanged successor only becomes easier by shrinking; all others unchanged. No exterior relation omitted. Every actual lower floor transforms exactly to ℓ0+θ(ℓ_x−ℓ0), since D0 included (if empty ℓ0=0 sentinel). Upper floors unchanged. Each width gains (1−θ)(ℓ_x−ℓ0).
Thus from original denominator≥image integral and product nonnegative expansion as 1861,
1≥θ^{|L*|} E Π_x[1+(1−θ)(ℓ_x−ℓ0)/w_x]
≥θ^{|L*|}[1+(1−θ)Σ_x E[(ℓ_x−ℓ0)/w_x]].
Let θ↑1 after bounding finite expectation:
Σ_x A_x^*≤|L*|, A_x^*=E[(ℓ_x−ℓ0)/w_x].
The exact dual transform only K*, z′=z+(1−θ)(t0−z)_+, preserves all edges because ∪U filter and unchanged successors of changed names lie in U0 with coordinate≥t0. It gives Σ_x C_x^*≤|K*| with C_x^*=E[(t0−t_x)/w_x]. These are full original weighted expectations, common support value need not be independent or fixed across outside words.

## Quantitative structure theorem

Normalize every conditional interval to its common actual envelope [ℓ0,t0] (positive length a.e.). To lower P(x<y), extend x upper cap to t0 and y lower floor to ℓ0. Apply the two trimmed uniform calculation of 1862 in that normalized envelope: the resulting lower odds are (ℓ_x−ℓ0)/(t0−ℓ_x)≤(ℓ_x−ℓ0)/w_x and upper odds (t0−t_y)/(t_y−ℓ0)≤(t0−t_y)/w_y. The same convex decreasing F(s)=½(1−s/2)_+² and true Jensen therefore give
P_P(x<y)≥F(A_x^*+C_y^*).
Order fixed names by A^*−C^* as 1862. A fixed adjacent pair has both directed probabilities at least F(T*/(w−1))≥F(S*/(w−1)), T*=Σ(A^*+C^*). Therefore
δ(P) ≥ ½(1− S*/[2(w−1)])_+²,
with the pair actually inside this chosen antichain. In particular w−1≥(3+sqrt6)S*/2 suffices for a balanced pair, and S*=0 gives true twin symmetry. This removes arbitrarily large common actual cores from the support budget; outside neutral counts still irrelevant. This is an analytic sufficient bound, not claimed optimal.

For any selected subset of adjacent edges in this fixed A^*−C^* path, repeat the lower compression only on the union of D(source) minus D0 (an ideal after adjoining D0), upper analog only selected U(target) minus U0. Their selected floors transform exactly while all other windows only increase. Thus the same local F bound with S*_E=|∪_{i∈E}D(x_i)\D0|+|∪_{i∈E}U(x_{i+1})\U0| and denominator |E| holds. For any B subset recompute its own common core and fixed path; no assumption its path order stays the same.

Under no-balance, every true pair strong (one direction >2/3), and the strong orientation is transitive: x→y→z implies P(x<z)>1/3 by union bound, hence >2/3 if z∥x and no balanced pair (all B antichain). Along any fixed actual strong path, reverse comparison demands A_later^*+C_earlier^*>τ. For selected edges one may use the common support intersection of ALL their endpoints, compress selected reverse-source lower/upper unions minus that actual core, obtaining local strict support expansion >τ|E|. This does not require sorting recomputed expectations, because the original strong directions remain fixed.

## Degree / omission spectrum bridge

If every b∈B has incomparability degree≤Δ, let r=Δ−(w−1)≥0. Every actual support z∈L*∪K* is incomparable with at least one B name (indeed if a lower support is not predecessor of another B name, it cannot be its successor, by antichain; dual upper). Let m(z) be the number of actual B labels incomparable with z, 1≤m(z)≤w−1. Then
Σ_{z∈L*∪K*}m(z)≤wr,
S*=Σ_{x∈B} Σ_{z∈(L*∪K*)∩I_P(x)}1/m(z).
This is the exact fractional omission-spectrum support count, with other actual outside neutral incomparables only tightening the inequality. If every private support is omitted by at least m0 actual B names then S*≤wr/m0, hence δ(P)≥F(wr/[m0(w−1)]). The bound is useful for high-width/large-omission regimes; it is not a blanket D9 classification. More generally any actual incidence-spectrum upper estimate on the displayed fractional sum can be inserted directly.

All actual labels, supports and strong directions are preserved; no shape enumeration, arbitrary cap charts or fake shared core.

---

## Relative exclusive support capacity on a genuine fixed strong path, with disjoint reference guard

Use genuine antichain B in P, all full supports D/U. Conditional all original outside coordinates, independent B uniforms [ℓ_x,t_x], width w_x; outside actual density Πw_x. For any two named B elements, normalize their windows into actual pair envelope [min(ℓ_x,ℓ_y),max(t_x,t_y)] (positive length). Applying 1862's single-side trimming bound gives
P(x<y)≥F(E[(ℓ_x−ℓ_y)_+/w_x+(t_x−t_y)_+/w_y]),
F(s)=½(1−s/2)_+².
Indeed the relative lower odds after envelope extension ≤(ℓ_x−ℓ_y)_+/w_x and relative upper odds ≤(t_x−t_y)_+/w_y; true Jensen as before. No common reference support required for this probability bound.

Suppose a collection E of actual strongly oriented named edges x→y within B, each meaning P(x<y)>2/3, and no repeated source x or target y (e.g. subset of consecutive edges in an actual total strong path). Then P(y<x)<1/3 forces each true edge demand
E[(ℓ_y−ℓ_x)_+/w_y]+E[(t_y−t_x)_+/w_x]>τ=2(1−sqrt(2/3)).
We derive a capacity using only actual relative exclusive support names, provided the following sufficient noninteraction guard holds.

Define T_L=∪_{(x,y)∈E}(D(y)\D(x)). Assume every reference D(x) for edges in E is disjoint from T_L. For each changed actual label z∈T_L, let λ_z=min{ℓ_x : (x,y)∈E,z∈D(y)\D(x)} (nonempty set); ℓ_x uses actual reference predecessor coordinates or 0 sentinel. All λ_z depend only on unchanged coordinates by guard. Map z coordinate to z′=z−(1−θ)(z−λ_z)_+, θ∈(0,1), keeping others unchanged. This is injective conditional on unchanged coords, piecewise derivative 1 or θ for each changed coordinate, determinant≥θ^{|T_L|}.
It preserves every actual outside relation:
- If p<z both changed, every reference edge containing z exclusively also contains p exclusively: p∈D(y) by transitivity, and p∉D(x) by reference-disjoint guard. Thus λ_p≤λ_z. The scalar map is nondecreasing in both input and anchor, so p′≤z′.
- If p unchanged and p<z changed, p∈D(y) for every edge referencing z; p not in its exclusive set else p∈T_L, so p∈D(x) and p≤ℓ_x for each; hence p≤λ_z and p≤z′.
- If only predecessor changed, shrinking cannot violate upward edge; unchanged pairs trivial.
This checks all genuine outside inequalities, including true C/neutral labels. The max floor ℓ_x of each reference x remains fixed. For every selected y, its common/support names in D(x) are unchanged and ≤ℓ_x, while any exclusive z has λ_z≤ℓ_x, so its modified coordinate≤ℓ_x+θ(z−ℓ_x)_+; hence actual lower floor decreases by at least (1−θ)(ℓ_y−ℓ_x)_+. All other B windows only weakly increase, since lower supports shrink and upper supports disjoint and unchanged. Distinct selected y ensure product gain lower bound includes each demand once. True original denominator/image inequality then gives
Σ_{(x,y)∈E} E[(ℓ_y−ℓ_x)_+/w_y]≤|T_L|
via θ↑1 as 1861; no independence or integral differentiation needed.

Similarly let T_U=∪_{(x,y)∈E}(U(x)\U(y)), assume every reference U(y) disjoint from T_U, and apply exact dual transformation (reflect order and coordinate). Then
Σ_{(x,y)∈E} E[(t_y−t_x)_+/w_x]≤|T_U|.
Together necessarily |T_L|+|T_U|>τ|E| for the chosen actual strong edges. Contrapositively if the true guards and |T_L|+|T_U|≤τ|E| hold, not all chosen fixed strong directions can hold (in a no-balance setting, a required actual strong path is excluded). This is narrower but potentially sharper than 1863 common-core support count: it uses only relative exclusive sets of the designated edges, not all partially supported names. If reference-disjointness fails, these particular maps and capacity cannot be assumed.

Under global no-balance, the actual strong relation on B is a total order: for x→y→z the probability x<z is >1/3 by union bound, hence >2/3 since all three pairs are incomparable and none balanced. Thus genuine path edges exist without choosing a conditional chart-dependent direction. The relative lemma itself needs only the selected edges strongly oriented and nonrepeating sources/targets, not global totality.

---

## General true active-private-support closure capacity (no disjoint-reference guard)

Use actual antichain B and common core D0/U0 from 1863. Write L*=(∪D)\D0, K*=(∪U)\U0, true anchored floors ℓ0,t0, and actual B windows [ℓ_x,t_x], w_x. Full outside law weighted by Π w_x. All strict supports in the FULL poset.

For every actual internal ideal I of L*, compress only I toward ℓ0 by z′=z−(1−θ)(z−ℓ0)_+, θ∈(0,1). This preserves every actual outside edge exactly as 1863: an unchanged predecessor of a changed z lies in ∪D true ideal; if not in I and not D0 it would be predecessor inside L* contradicting I ideal; hence D0 anchor ≤ℓ0. Changed-to-changed share same monotone transform, changed predecessor decreases, all others unchanged. Actual Jacobian≥θ^{|I|}. Every true B width weakly increases. At almost every outside point, each nonempty D(x) has unique maximal-coordinate label u_x. The first-order decrease of ℓ_x divided by 1−θ as θ↑1 is exactly (ℓ_x−ℓ0)1_{u_x∈I}: if unique witness moved, it remains maximal for sufficiently small change; if not moved, floor unchanged. Empty support contributes zero. Same true product gain argument with finite θ and nonnegative terms, followed by Fatou, yields
Σ_{z∈I} μ(z)≤|I|,
μ(z)=E Σ_{x:u_x=z} (ℓ_x−ℓ0)/w_x, z∈L*.
Explicitly from image denominator≥θ^{|I|}∫W′, and W′/W≥1+Σ(ℓ_x−ℓ_x′)/w_x, obtain EΣ(ℓ_x−ℓ_x′)/[(1−θ)w_x]≤(θ^{−|I|}−1)/(1−θ), whose limit |I| bounds Fatou. No differentiation under an integral. Similarly for every actual internal filter J of K*, dual active upper capacity Σ_{z∈J}ν(z)≤|J|, ν(z)=E Σ_{x: v_x=z}(t0−t_x)/w_x, where v_x is unique true min-coordinate witness in U(x).

Now select genuine strongly oriented edges E=(x→y) in B, with distinct sources and distinct targets (e.g. adjacent edges of the actual total strong order in a no-balance antichain). Each reverse direction probability <1/3, so 1864's relative-envelope comparison bound forces demand
D_xy=E[(ℓ_y−ℓ_x)_+/w_y]+E[(t_y−t_x)_+/w_x]>τ=2(1−sqrt(2/3)).
If ℓ_y>ℓ_x its actual active witness u_y necessarily belongs to D(y)\D(x), hence L*. Its relative contribution ≤(ℓ_y−ℓ0)/w_y. Since every selected target y appears at most once, aggregate lower demand is bounded by Σ_{z∈T_L}μ(z), T_L=∪_{(x,y)∈E}(D(y)\D(x)). Therefore it is ≤|↓_{L*}T_L| by nonnegativity and the actual internal-ideal capacity just proved. Upper similarly uses active witness v_x∈U(x)\U(y), T_U union, and nonrepeated sources, giving aggregate≤|↑_{K*}T_U|. Consequently a true required strong path has the necessary strict local expansion
|↓_{L*}T_L|+|↑_{K*}T_U|>τ|E|.
Closures are in the actual private support induced orders (common D0/U0 are excluded); this is valid without the reference-disjointness guard in 1864, but may count extra active-token suppliers. When T_L itself ideal in L* and T_U filter in K*, it gives the same |T_L|+|T_U| bound automatically. The 1864 guarded map can give that sharper count even when the sets are not closed.

A matching/transport formulation is exact: for every actual ideal I of L*, total nonnegative demand μ(I)≤|I|. Thus actual lower demand at z can be distributed fractionally to unit capacity tokens at z or its actual predecessors lying in L*, by Hall/finite flow (for any demand subset take its true downward closure). Dual upper demand to successor tokens. Each selected strong edge consumes a submass of these true active demands, so no token is paid twice. This is a real support-budget obstruction; it does not assert sufficiency of any graph expansion, and it does not conflate actual exclusive labels with their closures. No cap charts or shape enumeration.

---

## 1205kq — exact-angle soft debt at D9 saturation, true coordinatewise Dirichlet dominance, and a whole fixed-pair graph guard

This supplies a full analytic exact-angle derivation. It is a genuine positive result beyond 1205kn's limitation of the coarse p_imp sufficient test. No claim all D9 nonordinal cases solved.

## I. Exact target debt and coordinatewise monotone moment transport

Use one actual bad-receiving stable-sort target under kj/kk/km: fixed original pair and target same crossed sign; true left/right soft ideal/filter sizes k_L=3,k_R=4 (or mirror), both valid in the actual target. Actual tail counts h_L=h_R=1 and N_bad=1 (these hypotheses will be structural in §III). Condition on actual union total P and all unaffected exterior variables/angles, scale P=1. The raw angular (J,B,W), W=1−J−B, has ordinary Dirichlet(1,1,1) density. By real soft-domain transport kk/kl, the actual spectator volume is
  V_S=(W+B)^3(W+J)^4 f(J,B)
(up to the common fixed P factor, if normalizing), where f≥0 is nonincreasing separately in J at fixed B and B at fixed J. This is a property at same true coordinates, preserving ALL actual S comparisons and exterior constraints; no independent S assumption. By the stronger actual bad-source compression km, paying the target plus its unique actual bad preimage at the 1/3 boundary suffices if
 ∫_simplex P0(J,B,W) f(J,B) ≥0,
 P0=(W²−2W(J+B)−2JB)(W+B)^3(W+J)^4 −2J^5 B^4.
Indeed bad S/root weight bound is JB·[B/(W+B)]³[J/(W+J)]⁴ V_good, so multiplication cancels the two soft factors in its negative term exactly. We preserve exact θ dependence throughout; no p_imp worst angle replacement. All signed volume normalization factors common and positive.

Key true monomial coupling. For any exponents i,j,c≥0 with i+j+c=9, homogeneous monomial J^i B^j W^c tilts the raw unit Dirichlet law into Dirichlet(i+1,j+1,c+1). Its raw integral relative to the same simplex Lebesgue measure is i!j!c!/11! (raw Dirichlet probability instead multiplies by common2). If i'≥i and j'≥j with same total degree9, the latter Dirichlet distribution can be coupled pointwise with J'≥J and B'≥B: start with the SAME twelve independent unit gamma variables, allocate i+1 to J,j+1 to B,c+1 to W; transfer exactly i'−i of the individual W gamma units into J and j'−j into B, disjoint actual auxiliary units, leaving c'+1≥1. In both partitions their three sums are independent Gamma with the stated shapes; normalize by their unchanged total. Thus E_{i'j'} f≤E_{ij} f by coordinatewise nonincreasing f. These are genuine auxiliary Dirichlet moment laws of the same original exterior angular domain after monomial marking, not assumptions of independent actual roots/spectators. The positive and negative terms use THE SAME f, and this comparison is valid even if it vanishes on some sets. All these densities are equivalent on the open simplex; since the real target has positive feasible volume, E_{00} f>0. Integrability is guaranteed by the original finite order-polytope volume: the positive soft polynomial factors are nonzero interior; only possible quotient boundary singularities can be avoided when applying moment comparisons by using nonincreasing truncated f_M=min(f,M), then monotone convergence term by term to the finite weighted integrals (each relevant monomial term is bounded by a constant times soft factors, except the bad term which is also bounded by root product times soft factors). Explicitly each good expansion monomial times W²/WT/JB is nonnegative and bounded by corresponding full positive soft product, and bad J^5 B^4≤JB (W+B)^3(W+J)^4, so every actual term integrable. No divergent subtraction.

## II. Three positive monomials pay all exact joint negative moment mass

Write C_i=binom(4,i),D_j=binom(3,j), with index outside natural range yielding0. Expansion coefficient of J^i B^j W^{9−i−j} in P0 is
 p_{ij}=C_iD_j−2C_{i−1}D_j−2C_iD_{j−1}−2C_{i−1}D_{j−1}−2·1_{i=5,j=4}.
This follows directly multiplying W²,−2WJ,−2WB,−2JB and the exact bad term. For i≥2 the inequality C_i≤2C_{i−1} (also at boundary i5) ensures p≤0; for j≥2 similarly D_j≤2D_{j−1}; and p11=12−6−8−2=−4. Thus the ONLY positive terms are p00=1, p10=2, p01=1. Their exact factorial-normalized raw positive masses P00,P10,P01 (omit common positive simplex normalizer) are respectively 9!=362880, 2·8!=80640, 8!=40320. Total483840.

On the J-axis j=0, all negative terms i≥2 have total magnitude
 Σ_{i=2}^5 (2 C_{i−1}−C_i) i!(9−i)!
 =2·2!·7!+8·3!·6!+7·4!·5!+2·5!·4!
 =80640.
On the B-axis i=0, all negative terms j≥2 total magnitude
 3·2!·7!+5·3!·6!+2·4!·5!=57600.
These are simple one-axis binomial factorial identities, not per-cap signs.

The full signed unweighted raw Gamma moment sum is18144. Here is a closed derivation (rather than list mixed sign coefficients). Expand (W+B)^3(W+J)^4 with a W marks from first factor (0≤a≤3), b from second (0≤b≤4), m=a+b. Its base normalized moment weight is 3!4! binom(m,a)=144 binom(m,a). Root moments of the first polynomial bracket give (m+1)(m+2)−2(m+1)(9−m)−2(5−b)(4−a). Thus the full weight divided into this good part and the bad term is
 144 Σ_{a=0}^3 Σ_{b=0}^4 binom(a+b,a)[3m²−13m−56+10a+8b−2ab] −2·5!·4!.
The binomial rectangle sums follow from the hockey-stick identity. Denote A=3,B=4,N=A+B+2=9, Z=binom(N,A+1)−1=125. Then
 Σ a = (B+1)binom(N,A)−Z=295,
 Σ b = (A+1)binom(N,B)−Z=379,
 Σ a(a−1)=(B+1)(B+2)binom(N,A−1)−2(B+1)binom(N,A)+2Z=490,
 Σ b(b−1)=(A+1)(A+2)binom(N,B−1)−2(A+1)binom(N,B)+2Z=922,
 Σ ab =B(B+1)binom(N,A)−2B Z+2[binom(N,A+2)−1−B]=922.
All sums include weight binom(a+b,a). For example sum over b first yields binom(a+B+1,a+1); multiply by t=a+1 or t(t−1) and use elementary binomial identities, subtract the t=0 term as needed. For cross ab use Σ_b b binom(a+b,a)=(a+1)binom(a+B+1,a+2), then multiply by a=(a+2)−2 and repeat. Hence Σm=674, Σm²=3930, the bracketed sum is 3·3930−13·674−56·125+10·295+8·379−2·922=166. Thus full signed moment=144·166−5760=18144>0, and total magnitude of all negative moments 483840−18144=465696. No complete coefficient sign table needed.

Now use one and the same coordinatewise actual moment dominance of §I:
- Positive node (1,0) pays every J-axis negative exactly by its80640 mass, since their J exponents≥2 and B exponent0.
- Positive node (0,1) pays40320 of the B-axis negative57600 (it dominates all of them), and node (0,0) pays the remaining17280. Splitting a coefficient budget in this inequality is ordinary nonnegative linear weighting of true moment bounds, not a selection of physical donor based on outcome.
- Every mixed negative has i,j≥1, hence is dominated by (0,0) (also by the more specialized nodes if needed). Their total negative mass is465696−80640−57600=327456. The remaining (0,0) mass=362880−17280=345600 pays all of them, leaving18144.
Thus ∫ P0 f ≥ common positive normalization ×18144 E_{00} f>0. This is a true whole exact-angle repayment of the original target plus unique bad preimage for any actual coordinatewise antitone spectator remainder, with ksum7. It avoids both the worst-angle p_imp failure kn and any false product-marginal bound. The mirror k_L4,k_R3 follows by J↔B. No other parameter ranges claimed automatically.

## III. Actual D9 graph guard yielding whole fixed-pair balance

Let P be any actual D9 poset and i,j a fixed incomparable pair, with genuine nonordinal bad possibility. Assume the full set S of labels incomparable with both (excluding i,j) has |S|=7. Suppose there exists an actual cross incomparable e∈D(j)\D(i), u∈U(i)\U(j), e∥u (otherwise mirror). Since i is truly incomparable with j, all seven S labels, and e, its incomparability degree is already9. Thus no other labels in D(j)\D(i) or U(j)\U(i) can exist. Similarly j incomparable with i, S, u exhausts its degree; hence D(i)\D(j) empty and U(i)\U(j)={u}. Therefore actual supports necessarily have the form
 D(i)=L, D(j)=L∪{e}, U(j)=T, U(i)=T∪{u}.
All retained E/U cross pairs comparable except the SINGLE actual e∥u: L below all T and u via i, e below all T via j. This is a true degree-saturation graph guard, not an imposed two-chain model. L,T may have arbitrary internal order.

Assume S admits an actual partition into 3 left-soft and 4 right-soft labels (or reverse sizes), left group an S ideal, right group an S filter. Every left label follows e and precedes ALL real T labels (or no upper condition if T empty). Every right label precedes u and follows ALL L labels (or vacuous if L empty). This directly recognizable true support guard ensures these are exactly the required soft groups in EVERY bad-receiving good target. The groups are actually mutually incomparable: left<right implies e<u, right<left contradicts ideal/filter and disjointness. Arbitrary internal comparisons within each group allowed. It is enough to check this partition on the actual S support graph; if A is maximal antichain, some of these labels may be found by the row witnesses of kn, but the whole S law remains.

Consider all genuine full retained E∪U words. The only possible bad inversion is u before e. Any such word must have all L before u and all T after e, so after stable sort target has e as last E and u as first U. The target has exactly ONE bad inverse, obtained by the adjacent e,u swap; it is legal because truly incomparable. Here earlier lower i cap is max L (or0), later lower j cap e, earliest upper i cap u, later upper j cap min T (or1); J and B each exactly ONE actual unit gap. Thus h_L=h_R=1,N_bad=1 automatically by actual graph, not assumed. Each such target plus its unique bad inverse is balanced in fixed sign by §II and the full original mass law of kj/km, with no reused donor across internal L/T words.

Every other good retained word has e not last E or u not first U (else it would have the adjacent bad inverse). Consequently at least one of the two true root caps coincides, and any nonzero remaining exclusive tail consists of one unit gap. Its actual same-exterior-word root skew is one-sided nested. Even though real E<U fails globally, this particular GOOD word has literal E before U. Under the single-tail Gamma angular conditioning, use k=0 actual spectator monotonicity from kd/kh (move only E right when lower tail fraction increases, or only U left mirror; true S cannot precede E/follow U). The complete S volume is then nonincreasing tail fraction, and root volume includes one actual W factor. Thus actual conditional absolute expected skew ≤Beta(1,2) mean1/3 (or0 for identical windows). This covers every other genuine good word without assuming structural ordinal E<U or extra hard core. Averaging all disjoint original target/preimage groups and remaining good words yields the SAME fixed pair i,j balanced. No direction chosen after seeing a word.

## IV. Concrete actual D9 nonordinal family

Take two disjoint actual components: e below j and below a three-label chain L1<L2<L3; a four-label chain R1<R2<R3<R4 below u, and i<u. No other comparisons; i,j incomparable. Total 11 labels; i,j each comparable to only one label and hence incomparability degree9, all other degrees≤9. Each component has width2, combined width4. True S for i,j consists of the three L and four R, D(i)=empty,D(j)={e},U(i)={u},U(j)=empty, e∥u. True left/right ideals satisfy graph guard (L/R outside conditions vacuous). This is genuine nonordinal D9, with no hard core and nontrivial internal spectator chain order; §III proves this fixed pair balanced. No claim that other mechanisms do not solve it, or that this covers an original unretired W4 source. It is a structural example of a new complementary route. No net count.


### Sharpness of the 3/4 split for a uniform fixed-pair claim of this actual saturated family

Replace the chain lengths in §IV by a and b=7−a (allow empty chain), with all other relations unchanged. These are equally genuine D9 examples (maximum degree9, width≤4), and the fixed soft partition sizes are a,b. As in kk, the two components' order-polytope variables are independent; internal chain volume only contributes a constant factorial. Conditional i is uniform before actual u, whose density is Beta(b+2,1); j uniform after actual e, whose density is Beta(1,a+2). Thus true independent marginal densities are (b+2)/(b+1)(1−t^{b+1}) and (a+2)/(a+1)(1−(1−t)^{a+1}), respectively. Direct Beta integration gives
 Pr(i<j) = (a+2)(b+2)/[(a+1)(b+1)] · [ 1/2−1/((a+2)(a+3))−1/((b+2)(b+3))+(a+1)!(b+1)!/(a+b+4)! ].
At the four splits a=0,1,2,3 (mirror symmetric), b=7−a, these simplify respectively to 8/11, 38/55, 1997/2970, 877/1320. In particular the nearby 2/5 split is genuinely unbalanced for this fixed pair (1997>1980, denominator2970), while 3/4 is genuinely balanced (877<880, denominator1320). The actual 3/4 theorem is thus sharp as a UNIVERSAL guarantee for the particular fixed pair across all actual saturated graphs with the specified soft-partition support and only those group-size parameters: no alternative split can uniformly guarantee this fixed pair because of these actual component examples. This does not say every 2/5 real graph has the same bias, nor that any of these examples lacks another balanced pair. The exact probability values are examples, not load-bearing in the general 3/4 proof.

---

## 1874 — true prefix insertion rank process: exact joint rising moments

Generalization of the exact prefix rank theorem 1865. Fix a genuine complete retained word, restore mutually incomparable named labels with true prefix caps a_1≤...≤a_n in increasing cap order. At step k, exactly b_k=a_k+k−1 true slots, uniform independent insertion choice yields original uniform restoration law. No fixed width/degree. A retained point or an already restored marked point has actual current rank r, interpreted as number of earlier legal slots before that point. If its entire preceding interval lies in current cap, its rank increments by1 with probability r/b_k, otherwise remains. In particular every previously inserted mark meets this prefix-containment guard (its original cap≤a_k).

For nonnegative integer m, write ordinary rising factorial (r)^{↑m}. Since (r+1)^{↑m}−(r)^{↑m}=m(r)^{↑m}/r for r>0, conditional exact formula
E[(R_new)^{↑m} | current word]=(1+m/b_k)(R_old)^{↑m}.
For r0 and m>0, insertion probability0, and identity by direct zero values. Thus for any already present point/interval whose whole preceding region is under every future cap,
E[(R_t)^{↑m}|R_s=r]=(r)^{↑m}∏_{k=s+1}^t(1+m/b_k).
If an entire preceding interval lies strictly beyond the prefix cutoff, all new positions precede the point, so its rank deterministically increments by1 instead; retain actual guard before applying homogeneous factor.

More generally, take finitely many disjoint true slot intervals (e.g. the regions before/between a fixed ordered set of already present compared marks), all contained in every subsequent legal prefix. Let current integer slot counts be r_1,...,r_j. Inserting a label into interval i increases r_i by exactly1 and leaves all other such interval lengths unchanged (new boundary marks remain true labels). Probability of this event is r_i/b_k, and positions outside their union modify none. With m_i≥0 and M=Σm_i, their joint rising product satisfies
E[∏(R_i,new)^{↑m_i} | current word]=(1+M/b_k)∏(R_i,old)^{↑m_i}.
Consequently joint factorization over true remaining prefix insertions:
E[∏(R_i,t)^{↑m_i}|current state at s]=∏(r_i)^{↑m_i}·∏_{k=s+1}^t(1+M/b_k).
The multiplier depends only on total degree M, not the division among intervals: exact radial moment law. No assumption of independent pair coordinates or arbitrary same-hat equivalence. Intervals must be disjoint as actual slots, not merely share apparent endpoint ranges; if a cap cuts an interval, use legal contained part or split by the true boundary before applying.

For every homogeneous polynomial in the rising-factorial basis of total degree M, expectation is the same scalar radial factor times its initial value. In particular joint rank ratios in this basis are preserved, and conditional Dirichlet-like split moments can be separated from the total. For a tagged prior rank initial uniform 1..b_i, exact average of (r)^{↑m} is (b_i+1)^{↑m}/(m+1), by the finite summation identity ∑_{r=1}^B (r)^{↑m}=(B)^{↑(m+1)}/(m+1). Thus
E[(R_j before mark j restore)^{↑m}] = (b_i+1)^{↑m}/(m+1)∏_{i<k<j}(1+m/b_k).
At m1 this reduces to 1865 effective length pair ratio. For m≥2 it captures higher rank fluctuations lost in pairwise uniform-window representation.

When a future block of q actual independent labels has one common prefix cap (thus b_k=b_0+k), radial factor equals
∏_{k=0}^{q−1}(b_0+k+M)/(b_0+k)=(b_0+q)^{↑M}/(b_0)^{↑M},
by exact cancellation. This is the same Gamma/rising-factor ratio that appears in true common windows, now from literal discrete sequential ranks. No new geometry count, no claim of arbitrary-poset joint independence.
## Exact endpoint/slot convention (guard clarification for audit)
Take the interval boundaries to be fixed actual retained or already restored named points, or true start/end sentinels. An interval means the entire run of legal slots after its left boundary and before its right boundary; the boundaries themselves are points, not slots. Adjacent intervals sharing a named boundary therefore have disjoint slot sets: the slot just before that point belongs only to the earlier interval, and the slot just after belongs only to the later interval. Inserting a new name in an interval replaces exactly one old slot by two adjacent slots between the same fixed boundary names, increasing its length by one. It cannot change any other interval length (it shifts global numerical ranks of later boundaries but not their physical between-boundary gaps), and never reassigns the shared boundary name. Insertion elsewhere preserves each interval length. The containment guard is that the right boundary lies at or before the current genuine prefix's last boundary, so every slot before it in the interval is still legal (e.g. a fixed retained boundary's original slot rank is at most every future original cap, or an already inserted label's cap is at most every remaining cap). Because the actual prefix cutoff is attached to a fixed true retained first successor, earlier insertions shift both endpoints/cutoff consistently; original cap order ensures a previously inserted label stays before every later actual cutoff. Thus this guard persists throughout the declared block, without assuming arbitrary numerical interval cuts remain meaningful. If a future cap cuts inside an interval or either endpoint is not a fixed actual name/sentinel, do not apply the homogeneous factor without a new genuine partition. This also explains why formal zero-length intervals, if included, cannot acquire stochastic hits or change when the true contained interval is empty.

Exact deterministic-rank convention: deterministic rank +1 applies when the fixed point lies after the genuine prefix cutoff and consequently every legal insertion slot lies before that point. It does not require describing the entire preceding interval as outside the prefix.


---

## 1875 — true prefix rank process: exact Dirichlet split despite changing caps

Same genuine disjoint-slot containment hypotheses as1874. At start of future insertion block, selected disjoint actual slot intervals have positive integer lengths r_1,...,r_j, total R. At each true independent-prefix insertion, denominator b_k fixed by exact prefix restoration order, and each interval hit probability current R_i/b_k. Let H_k count total hits to their union through step k. Then H_0=0, H increments at k with probability (R+H_{k-1})/b_k, independent of which actual interval was hit previously. Exact scalar recursion
p_k(h)=(1−(R+h)/b_k)p_{k−1}(h)+(R+h−1)/b_k p_{k−1}(h−1)
with impossible states assigned 0. Actual capacities ensure each needed probability≤1.

Conditional on the full binary hit/no-hit word, at every hit the chosen interval is proportional to its current rank length, exactly the ordinary Pólya update R_i/(R+H). This conditional allocation ratio does not depend on the times of hits or the later hit/no-hit probabilities: future total R+H depends only on number of hits. Hence given total H=h alone, the vector X_i of genuine interval hit counts is exactly Dirichlet-multinomial with initial shape r_i:
Pr(X_i=x_i for all i | H=h)=h!/(∏x_i!) · ∏(r_i)^{↑x_i}/(R)^{↑h}, Σx_i=h.
Equivalently internal split can be generated by a single Dirichlet(r_1,...,r_j) draw followed by h multinomial choices, while the scalar H has its true varying-denominator recursion. This is an exact law for the true slot process and preserves all named interval boundaries. Thus arbitrary admissible prefix-cap variation changes only radial hit count, not the internal Dirichlet split. It does not make the full restored word independent: labels/order outside those intervals and the conditional original joint law still need true paths.

## Commuting rank generator and factorial spectral factor
For functions f on nonnegative integer total length r, let A f(r)=r(f(r+1)−f(r)). One genuine future insertion operator is I+A/b_k, since current r increments with probability r/b_k. Therefore exact conditional expectations are evaluated by commuting factors ∏(I+A/b_k). The order of these factors is algebraically immaterial, although reordering actual marks remains prohibited unless all true caps/labels/legality and intermediate stochastic states permit it (pure operator commutativity is not a new actual poset symmetry).
Rising factorial basis f_m(r)=(r)^{↑m} diagonalizes A with eigenvalue m, giving1874 directly. The operator is a polynomial in A with nonnegative elementary-symmetric coefficients of (1/b_k). Thus on any fixed function whose repeated forward factorial-generator differences have one sign on the relevant integer range, the full true weighted expectation inherits that sign; no need to expand each cap sequence. Guard: for an upper-bound transfer with signed score f, the sign must hold on all actually reached r states (or larger domain used), and all r-observables fixed across the original compared fibers.

## Beta-binomial stochastic sandwich from extremal original caps
For q future marks in increasing cap order, b_k=a_k+k−1. If all original prefix caps satisfy a_min≤a_k≤a_max, then denominators are between a_min+k−1 and a_max+k−1. Under the true containment hypothesis start R≤a_min (all selected intervals already present in smallest legal prefix). Couple total hit processes using shared independent uniforms. A process with larger denominator and no larger current R+H has no greater hit probability, so total H is stochastically bounded between the Pólya hit process for constant original cap a_max and that for cap a_min. Constant cap b increments by one each step, initial hit/nonhit masses R and a−R yield beta-binomial H with q draws (if a=R, all hits). Thus exact stochastic increasing/decreasing rank threshold bounds transfer with only original cap extremal data, while internal conditional Dirichlet split remains common. No width/degrees and no finite cap table. Equal original caps recover exact beta-binomial; arbitrary extra true constraints would require separate guards.

---

## 1205kr — graph-selected fixed-pair OR closes all soft splits of the D9 saturated nonordinal family

Assume the actual D9 setup of 1205kq §III: fixed incomparable i,j, S the other names incomparable with both, |S|=7, and a genuine cross obstruction. By actual degree saturation (kq) the entire support structure necessarily has
 D(i)=L, D(j)=L∪{e}, U(j)=T, U(i)=T∪{u}, e||u,
after fixed global relabeling if necessary. These are full true transitive sets. L and T arbitrary internal posets, and all exterior lower/upper cross pairs comparable except e||u. Every other label is in S, L, T or {i,j,e,u}.

Assume the ACTUAL S admits a full soft partition S=P⊔Q, with P true S order ideal, Q true S order filter; every p∈P follows e and precedes every T label; every q∈Q precedes u and follows every L label. This is the same support guard as kq except group sizes arbitrary, including empty. Actual P,Q are mutually incomparable: P<Q would imply e<u, and Q<P contradicts P's ideal property and disjointness. Internal P,Q orders arbitrary. Let a=|P|, b=|Q|, so a+b=7.

**Theorem.** Every actual poset under these support guards has a balanced pair. The pair is chosen solely from the full actual graph, before any exterior word, by the following disjoint size OR. It need not be the original focal i,j for unbalanced group sizes, a necessity shown by kq's real 2/5 example.

### Both a,b≥3

Necessarily (a,b)=(3,4) or (4,3). Apply the complete kq same-pair theorem to i,j. This is the exact-angle soft transport proof covering all true E/U target/preimage groups; fixed i,j balanced.

### 1≤a≤2

Choose any actual maximal label p in induced P. This is a choice from the actual partial order, not a conditional comparison. Its full actual upper set is exactly T=U(j): it precedes all T by the soft guard, has no P successor by maximality, no Q successor by mutual incomparability, is incomparable i,j by membership in S, cannot precede any L/e lower label (would precede a focal root), and is incomparable u (p<u gives e<p<u; u<p gives i<u<p). Its full actual lower set contains e, some L labels, and precisely its actual predecessors within P, with no other possible predecessors. Let t=#P predecessors of p; maximality means the other a−1−t P labels are incomparable to p. Thus
 |D(p)\D(j)|=t≤a−1≤1.
Actual incomparability degree of p already counts i,j,u (three labels), every Q label (b), and the a−1−t remaining P labels. These disjoint names total 3+b+a−1−t=9−t. Every L label not preceding p is actually incomparable to p, since p<L<i would contradict p||i. Therefore the number of missed common L predecessors is at most t by D9. This is exactly |D(j)\D(p)|≤t (e is a common predecessor). Thus p,j have identical actual upper sets T and maximum exclusive lower difference≤1. Apply the fixed-pair kd theorem with k=0, b≤1, giving Pr(p<j)∈[1/3,2/3]. No use of soft volume or any other pair direction on this branch.

### 1≤b≤2

Mirror the previous branch: choose any actual minimal q in induced Q. Its full actual lower set is L=D(i): above all L by guard, no Q predecessor, no P comparisons, cannot follow i,j,u, e incomparable (e<q<u impossible; q<e<j impossible). Its full upper set consists of u, some T, and t actual Q successors with t≤b−1≤1. Its guaranteed actual incomparable set consists of i,j,e plus all P plus the b−1−t Q noncomparables, totaling9−t. Hence at most t common T labels missed, giving both exclusive upper differences from U(i)≤1. Apply the mirrored kd same-lower fixed-pair theorem with k=0. Thus i,q balanced.

### a=0 (b=7)

The actual e label is incomparable i,u and all seven Q labels: e<q<u impossible, q<e<j impossible. Its degree budget9 already exhausted. Therefore e must be comparable with every L label, and the direction forced L<e (e<L<i impossible). The actual strict lower sets D(e)=L=D(i); U(e)=T∪{j}, U(i)=T∪{u}. Indeed e<j and e<T via j, no other comparable labels beyond L/T/j, and i/u/Q incomparable. Both distinct upper differences have size1, so apply mirrored kd to same-lower pair e,i, k=0. Balanced.

### b=0 (a=7)

Mirror: u incomparable j,e and all P exhausts degree9. Thus u precedes every T (T<u would j<T<u impossible), U(u)=T=U(j), D(u)=L∪{i}, D(j)=L∪{e}; exclusive lower differences size1. kd same-upper pair u,j balanced.

These cases exhaust integer nonnegative a+b=7. The graph guard is directly testable from actual transitive support sets and actual S ideal/filter. When both groups sizeable, the exact original i,j soft transport pays the full bad-target debt; when one group is small, that failure tendency instead forces a genuinely new pair with small true support difference by the SAME Δ9 budget. The empty cases use actual cross endpoint instead. This is a real complementary parameter OR, no conditional sign choice or native cap profile check. In particular the real 2/5 disjoint-component example has unbalanced focal pair i,j, but the small group's maximal label and j necessarily form another balanced pair as shown. No claim all saturated nonordinal D9 graphs admit this full soft partition; that structural guard is essential to this theorem. 


---

## True omission signatures, active-closure capacity and lowest maximum-antichain migration

Let actual B antichain in finite P, w≥2; use genuine private support sets L*,K* of1863. For each actual partial support z define missing signature M(z)={x∈B: x∥z}, a nonempty proper subset (because z supports some B and cannot be predecessor of one/successor of another B). Keep lower/upper sides separate and retain multiplicity of distinct real labels with the same signature. If max incomparability degree Δ, r=Δ−w+1≥0, each B name has at most r outside incomparables, hence total signatures' incidence Σ|M(z)|≤wr, row occurrence≤r. True neutral outside names omitted from both sides only reduce available budget.

## Omission inclusion and actual support closure
For actual lower support comparability p<q, every B above q is also above p, so M(p)⊆M(q). For upper support p>q, every B below q is also below p, so M(p)⊆M(q) in the upper outward direction. Thus noncomparable signatures by set inclusion force actual incomparable labels on that side. In particular distinct signatures of the same cardinality give a genuine external antichain (one representative each); a same-signature group need not be incomparable.

In1866's genuine strong path relative capacity, lower T_L is union of actual D(y)\D(x) for selected edge x→y, i.e. lower columns with x∈M(z), y∉M(z) (true 1→0 transition along edge); upper T_U similarly x∉M(z),y∈M(z) (0→1). Its actual lower token closure ↓_{L*}T_L is contained in the actual labels whose signature is subset of a signature occurring in T_L; likewise actual upper ↑_{K*}T_U. Let C_L(E),C_U(E) count precisely these signature-subset supersets with real label multiplicity, not virtual subsets or fake graph edges. Then any genuine selected strongly oriented edges with distinct sources/targets must satisfy
C_L(E)+C_U(E)>τ|E|, τ=2(1−sqrt(2/3)),
by1866 true closure capacity. This gives an incidence-only necessary obstruction to the actual strong directions (using an upper bound on the actual closure). If all actual signatures on a side are mutually non-containing apart from equality (e.g. equal cardinality), the closure stays inside their signature classes; if each signature unique it is T itself, so no reference-disjoint guard needed. If actual label multiplicity per signature≤μ and every selected witness signature size≤h, each such distinct transition signature contributes at most μ(2^h−1) to this upper bound (only NONEMPTY subsets occur). Better use the exact actual signature-subset count, not this loose upper.

Along the original full strong order under no-balance, any lower private column with no 1→0 transition must be a proper nonempty suffix of omissions, hence omits the last B name; any upper without 0→1 transition is a proper nonempty prefix, hence omits first B. Therefore at most r lower and r upper partial columns are nontransitioning. This is an actual sparse-row restriction; it does not say the transitioning columns each have a unique donor, since closure/same signatures may overlap. With a structural interval signature guard each such column has at most one appropriate transition, which can further constrain the edge-to-support incidence. No claim of a full D9 classification from these necessities.

## Lowest maximum-antichain migration
Now let w be the actual width of P and choose a maximum antichain B minimizing Σ_{x∈B}h(x), h(x)=length of a longest chain ending at x (finite). Then the actual ideal L=∪D(B) has width ≤w−1. Indeed if it contains an actual antichain Q of size w, take any Dilworth partition of the ORIGINAL P into w chains. Both B and Q meet each chain exactly once. For q∈Q paired with b∈B in the same chain, they are comparable. Since q∈L, q<b′ for some actual b′∈B; q cannot be above its paired b (then b<q<b′ contradicts the antichain, including b=b′). Thus q<b, so h(q)<h(b) for every chain pair. Summing contradicts minimality. The reverse statement holds for a highest maximum antichain choosing maximal sum of h (or dual heights), so its upper support filter has width≤w−1. These are separate choices; not asserted simultaneously.

Consequently for a lowest maximum B, the poset of *distinct actual lower missing signatures ordered by set inclusion* has width≤w−1: any antichain of signatures would give an actual equally large lower-support antichain. In particular the #distinct lower signatures of fixed size is ≤w−1, and if every B name had a lower support whose missing signature is exactly that singleton, those w actual pairwise-incomparable support labels would migrate downward, contradiction. Topmost dual. This proof is pure original support geometry; it DOES NOT say any balanced pair in the induced lower ideal is balanced in full P, nor use such an invalid transfer.

An additional degree restriction for ANY actual support-label antichain Q of size t outside B: every z∈Q is incomparable with its t−1 fellow Q names and its |M(z)| actual omitted B names, disjoint sets. Hence |M(z)|≤Δ−t+1. For a family of t mutually non-containing signatures on one side, this applies to every representative; if label choices with same signatures form a larger actual antichain it only strengthens. Thus high-cardinality missing signatures cannot coexist with too wide a genuine support antichain. This is a real lowering of feasible signature-family width: a fixed multiplicity-free group of distinct signatures of sizes ≥h and mutually non-containing has t≤Δ−h+1 (and ≤w−1 for the lower support of lowest max B). It complements 1863's exact S*=Σ missing-edge 1/|M(z)|, without substituting any induced-law balance.

---

## Automatic actual subgroup choice by support signatures, with sparse-row packing complement

Let fixed actual antichain B, w≥2, true partial support columns z∈S*=L*∪K* as1863. Each column is a binary actual omission pattern M(z)⊂B nonempty proper; same-side/actual labels retained. For any T⊂B, a column contributes to its own true private support count exactly iff 0<|M(z)∩T|<|T|. Other B names are neutral to T; globally common or neutral outside labels remain constant. Thus S(T) is exactly the number of actual columns nonconstant on T. The true probability theorem1863 applies to this actual T in the ORIGINAL P.

## Exact partition selection
For any fixed partition B=T1⊔...⊔Tm into nonempty classes, sum of within-class support counts Σ S(Ti) equals the number of mixed-column/class incidences, each actual column counted once per class on which nonconstant. If m<w and
Σ_i S(Ti) ≤ τ(w−m), τ=2(1−sqrt(2/3)),
then some true Ti of size≥2 has S(Ti)≤τ(|Ti|−1), since singleton contributions and denominators both zero. Therefore that fixed subgroup contains an actual balanced pair by1863. More quantitatively some nonsingleton Ti has ratio S(Ti)/(|Ti|−1)≤(ΣS)/(w−m), yielding δ(P)≥F((ΣS)/(w−m)). This is a purely actual graph selection before seeing any exterior coordinates; no conditional score choices.

A natural way to build the partition is by actual omission signatures on selected columns: two B names grouped iff their support bits on those real columns match. Those chosen columns then contribute zero within-class. Remaining columns may duplicate across classes, but only if genuinely mixed there; the exact objective above retains that cost.

For a single actual partial support z, split T into two nonempty groups T0,T1 by its actual bit. Let n_sep be #real columns mixed on T but constant on both T0,T1 (i.e. same split as z or complement on T), n_cross be #columns mixed on BOTH groups (all four joint bit cells nonempty). Each remaining mixed column appears in exactly one child. Thus exact
S(T0)+S(T1)=S(T)−n_sep+n_cross.
For |T|≥3 at least one child nonsingleton. If n_sep−n_cross≥ S(T)/(|T|−1), the smaller attainable support-per-path ratio in the children improves or equals parent, by weighted averaging denominators |T|−2. More directly if S(T)−n_sep+n_cross≤τ(|T|−2), a child gives balance. This supplies an actual support crossing/separation criterion for useful antichain subgroup reduction; a split with excessive crossing duplication is not automatically helpful.

For a uniformly random k-subset T (2≤k≤w), each actual column missing size m contributes in expectation
1−[binom(m,k)+binom(w−m,k)]/binom(w,k)
(with impossible binomials zero), exact hypergeometric. Some real T achieves at most the sum of these expectations, and 1863 applies. This is a lawful combinatorial averaging selection but need not improve the full B bound; structured partitions above are the more useful complementary route.

## Sparse actual omission rows: rotation packing
Suppose max incomparability degree Δ, r=Δ−w+1. Each actual B name has total missing row size ≤r across genuine lower/upper partial columns; partition the row into M_L(x),M_U(x). If two rows share M_L then their FULL strict D sets identical. If their upper rows differ by at most one exclusive label in EACH direction, the actual same-predecessor almost-twin rotation (previous independently signed) gives a balanced pair. Briefly, to upper-bound each orientation, fix its unique extra successor if present, swap the two labels if that successor not between, otherwise rotate the pair and successor; all actual common successors after the later label, all predecessors shared; two injective branches to reverse orders. This does not need the unique extra label to be internal to B, since only full extension probability used here. Dual for equal M_U. Thus no-balanced implies within true equal lower row and fixed upper missing cardinality h≥1 no two upper missing subsets share an (h−1)-subset. The actual #such rows≤binom(S_U,h−1)/h, by counting (h−1)-subsets contained in each (no duplicated). For h=0 at most1 by twin symmetry. Dual for lower. This is actual support-set packing, not rank chart enumeration.

In particular r=1: rows are empty, one lower omission, or one upper omission. Two lower rows balance by same U and dual almost-twin; two upper rows likewise; empty row balances with any single omission row. Thus an antichain of ≥3 actual names under r≤1 has an internal balanced pair (unless already trivial duplicate). This is an immediate independent sparse-support corollary, width/degree parametrized.

For r=2 write S_L=|L*|,S_U=|K*|. Under no balance:
- at most one (0,0) empty row;
- at most one row each type (1,0),(0,1);
- rows type (2,0) have pairwise disjoint two-element lower missing sets (same upper, intersection would give exclusive difference≤1 each). If (1,0) exists its single missing label belongs to none of those pure lower pairs (otherwise one extra difference). Thus if e_L indicator of (1,0), #pure lower pairs≤floor((S_L−e_L)/2), dual.
- type (1,1) rows form a matching in the actual bipartite graph of lower and upper missing labels: no two share a lower label (same full D, upper singleton diff≤1) or upper label (dual). Thus their number≤min(S_L,S_U). All these are actual label signatures, no cap scan.
Hence necessary
w≤e_0+e_L+e_U+floor((S_L−e_L)/2)+floor((S_U−e_U)/2)+min(S_L,S_U),
where e_0,e_L,e_U∈{0,1}, and e_0 incompatible with e_L=e_U=1 or either nonzero (empty row against single omission balances). In particular w≤3+floor(S_L/2)+floor(S_U/2)+min(S_L,S_U)≤3+S_L+S_U. This support packing lower bound on S complements (and can exceed) the square-root capacity lower bound, but is not alone a universal r=2 contradiction because actual S can be large. If all rows type(1,1), their distinct lower support labels have mutually non-containing actual signatures (each misses its own mixed B and supports others); thus for a lowest maximum antichain this all-mixed pattern is impossible by1867 (true lower antichain size w migrates). No assumption that lower induced-poset balances transfer.

These results supply true signature-based subgroup choice, crossing count, and sparse-row parameter necessity. They are not an omitted-shape table, nor a new proof of every D9 case.

---

## 1876 — exact named-probe joint event formula in true variable prefix windows

Same fixed actual disjoint-slot interval and increasing free-prefix guard as1874–75. At future step t, denominator b_t fixed true legal slot count. Select in advance a collection S of genuinely named future restored labels, assigning each to one of the already fixed disjoint actual intervals i (event that this particular label lands there). All unspecified future labels may land anywhere legal. Let m_i be the number of selected labels assigned interval i, M=Σm_i. Then exact joint event probability conditional on initial actual slot sizes r_i is
Pr(all named probes hit assigned intervals)=
   [∏_i (r_i)^{↑m_i}] / [∏_{t∈S} b_t]
   · ∏_{t∉S, t≤last(S)} (1+M_t/b_t),
where M_t=#selected steps strictly after t. The same formula handles a single marked point's preceding interval and arbitrary chosen subset of later labels; no independence assumption, no order-of-probes averaging.

Proof by backward conditional expectation. Define ordinary update P_b=I+A/b on functions of tracked interval lengths, A f(r)=Σ_i r_i(f(r+e_i)−f(r)); true containment makes remaining outside probability exact. For a forced hit in interval i, restricted mass operator H_{i,b} f(r)=r_i/b·f(r+e_i). On product rising basis F_m(r)=∏_i(r_i)^{↑m_i}, exact identities
P_b F_m=(1+|m|/b) F_m,
H_{i,b}F_m=F_{m+e_i}/b.
Starting from constant1 and applying actual step operators in reverse chronological order, each selected probe raises its assigned exponent by1 and contributes 1/b_t; each unselected probe contributes scalar (1+number of remaining forced probes/b_t). Final expression above. Formal zero length intervals give zero probability if any positive number assigned. Actual interval boundary/containment stable as detailed1874.

This yields all intersections of arbitrary named-probe interval events and, by ordinary inclusion-exclusion over finite selected probe set, any prescribed hit/miss pattern or signed multilinear polynomial in their indicators. For a true fixed point z, taking one interval of all legal slots before z (right endpoint z) and enough prefix containment gives exact probabilities for arbitrary selected future labels falling before z, then complements after z by inclusion-exclusion. If z is itself a tagged earlier inserted free prefix label with initial rank R uniformly 1..b_i, integrate the rising factor by (b_i+1)^{↑M}/(M+1) (single interval) as in1874. For M1 recovers exact effective length pair law; M≥2 keeps higher joint information. This is a genuine algebraic extension of two-point rank transfer to named multi-point path events, independent of width and incomparability bounds, but not arbitrary-poset representation: selected interval boundaries and all containment guards must be fixed before future insertions, and the original outer fiber's true multiplicity must still be retained.

## Constant cap consistency
For all future labels sharing one original cap b_t=b_0+t−1, the ordinary unselected scalar factors telescope against forced 1/b_t factors, giving the familiar identity
Pr(assigned named events)=∏_i(r_i)^{↑m_i}/(b_0)^{↑M}.
Thus selected named probes are exchangeable with Dirichlet parameters r_i plus actual untracked slots, consistent with1875. For unequal actual caps, the probe-order dependence is explicit in b_t and M_t; it cannot be dropped. In terms of the operators, A and H_i satisfy A H_i−H_i A=H_i on the rising basis (A eigenvalue |m|, H_i raises degree by1), different H_i commute, and moving an update past a marked event yields exactly the scalar grade shift. This is a marked discrete rank-path algebra, not a claim of ordinary Hibi equivalence.

---

## Hybrid actual omission-spectrum balance function: heavy capacity and light exceptions

Let B be any fixed actual antichain of w≥2 in any finite poset P. For each real lower support z∈∪D(B), or real upper support z∈∪U(B), define m(z)=# actual B names incomparable with z (common support m=0; never include neutral outside names). Choose any nonnegative integer thresholds q_L,q_U. Call a lower support light if m(z)≤q_L, heavy otherwise; upper similarly. Let H be total # genuine heavy support labels (distinct, both sides). Set Q=q_L+q_U. No finite cap chart, width or degree assumptions are needed.

## True anchored capacity for heavy columns
The light lower set is a true ideal in the outside poset: for actual lower p<z, M(p)⊆M(z), so m(p)≤m(z); any predecessor of a lower support is lower support. Likewise light upper filter. Let ℓ_light be max coordinate of actual light lower supports, sentinel0 if none; t_light min coordinate of light upper, sentinel1. Condition all actual outside coordinates with **true full density** Π_{x∈B}w_x, genuine independently uniform B windows [ℓ_x,t_x], width w_x.

Compress only true heavy lower labels z→z−(1−θ)(z−ℓ_light)_+, θ∈(0,1); light and other names unchanged. Same actual edge/injectivity proof as1863: an unchanged predecessor of a changed lower label is light and ≤anchor, changed pairs use same increasing map, other edges safe. Jacobian≥θ^{#heavy lower}. The actual ℓ_x decreases exactly by (1−θ)(ℓ_x−ℓ_light)_+ (if below anchor unchanged; any floor above anchor must be heavy). Upper caps unchanged, all weights weakly increase. Original denominator/image product gain gives
Σ_x E[(ℓ_x−ℓ_light)_+/w_x]≤#heavy lower
by θ↑1 (no integral differentiation). Dual raise heavy upper toward t_light gives
Σ_x E[(t_light−t_x)_+/w_x]≤#heavy upper.
Thus total expected heavy odds ≤H. No common-core assumption on light labels; they may support different subsets.

## Actual light exception bound and fixed majority path
Define auxiliary *expanded* endpoints ℓ̃_x=min(ℓ_x,ℓ_light), t̃_x=max(t_x,t_light), merely to compare endpoint differences in each actual chart (not a replacement probability law). At most q_L actual B names have ℓ̃_x<ℓ_light: if light nonempty, every B supported by its actual maximum-coordinate witness has ℓ_x≥ℓ_light, hence equality after clipping, and at most q_L omit that real witness. If light empty all ℓ̃=0. Likewise at most q_U have t̃_x>t_light. This is an exact actual exception count, even if ℓ_light>t_light (individual expanded windows still contain their true windows; no common light interval assumption needed).

Choose any Hamilton path x_1,...,x_w of the fixed actual majority tournament on B, orienting each pair by probability≥1/2 (ties arbitrary). Such a directed path exists by elementary insertion: append a new name after all if it beats none, otherwise before the first it beats, and its predecessor then beats it. Thus each forward adjacent fixed probability≥1/2. For each edge x→y, call an actual chart bad for this edge if x is a lower light exception or y an upper light exception. At any chart at most Q such edges: every source distinct, every target distinct. Let q_e=P_actual(bad) and let h_e be expectation on good charts of
(ℓ_y−ℓ_light)_+/w_y+(t_light−t_x)_+/w_x.
Then Σ q_e≤Q and Σ h_e≤H by the true capacity above.

On a good chart, ℓ̃_x=ℓ_light≥ℓ̃_y and t̃_y=t_light≤t̃_x. Hence (ℓ_y−ℓ_x)_+≤(ℓ_y−ℓ_light)_+, (t_y−t_x)_+≤(t_light−t_x)_+. The relative-envelope single-side trimming inequality from1864 gives the actual conditional reverse comparison P(y<x|outside)≥F(heavy odds), F(s)=½(1−s/2)_+². This is directly on original windows, not comparing a fictitious independent expanded law. On a bad chart reverse probability≥0. Consequently Jensen on good charts yields
P(y<x)≥(1−q_e)F(h_e/(1−q_e)),
taking 0 if q_e=1 (then h_e=0).

Average over fixed actual path edges. Equivalently take a uniformly random edge independent of the outside law and apply Jensen to their combined good event; good mass a′=1−avg q_e, heavy expectation b′=avg h_e. So average reverse probability≥a′F(b′/a′). This expression is increasing in a′≥0 and decreasing in b′≥0, since F is nonnegative decreasing and multiplication factor a′ also increases; at a′=0 set value0. With
a=(1−Q/(w−1))_+, b=H/(w−1),
some fixed actual path edge has reverse probability≥
G(a,b)=aF(b/a)=(a−b/2)_+²/(2a) if a>0, else0.
Its forward probability≥1/2 by original majority path, so
δ(P)≥G(a,b)
with an actual pair in B. In particular if G(a,b)≥1/3, B contains a balanced pair. This is a single explicit actual support-spectrum structural function; choose q_L,q_U to improve it. Could retain the actual expected missing counts of active light witnesses instead of their q bounds for sharper Q.

## Complementary ends and a simple degree corollary
q_L=q_U=0: light supports exactly true common cores, Q=0,H=S*; recovers1863 private-support function. If no heavy supports H=0: δ≥½(1−Q/(w−1))_+, a genuinely different small-maximum-omission criterion. Intermediate real omission distributions interpolate. In a global no-balance setting, for Q<w−1, necessary H>(w−1)·2(a−sqrt(2a/3)) whenever a≥2/3 (equivalent G<1/3); do not impose it when a<2/3. This is actual fixed-path structural necessity, not a local changed score.

If P has maximum incomparability degree Δ, r=Δ−w+1≥0, then actual private-support missing incidence≤wr. For common equal threshold q, H≤wr/(q+1), Q=2q. Since G(a,b)≥a/2−b/2 for a>0 (trivial also if a≤b/2), it suffices Q+H≤(w−1)/3. For instance if w≥72r+2 (and w≥2), take q=floor((w−1)/12). Then Q≤(w−1)/6, H<12wr/(w−1)≤(w−1)/6 by (w−1)²≥72wr (when r0, H=0 directly). Hence a balanced pair exists. This is a conservative cross-Δ corollary for relatively tiny slack r/w, not a blanket D9 statement. More sharply the exact actual H count, different thresholds on the two support sides, and the nonlinear G should be used whenever the actual omission spectrum is known.

No actual labels or support multiplicities lost, no sign/shape scan, no claim that neutral outside comparisons or induced support balances transfer.

---

## Actual omission staircase index: sharp simple compression of the hybrid threshold objective

Use actual antichain B, w≥2, true partial lower/upper support labels as1863/1869, missing sizes m(z)∈{1,...,w−1} on each side, retaining actual multiplicities. Define the two actual omission-spectrum indices
ρ_L = min_{q≥0 integer} [q + # true lower partial columns with m(z)>q],
ρ_U = min_{q≥0 integer} [q + # true upper partial columns with m(z)>q].
These are real support graph counts; common m0 columns and neutral names never count heavy. A threshold need not exceed w−1. If sorted missing sizes on either side are m_1≥m_2≥...≥m_s>0, put m_{s+1}=0. Then exactly
ρ = min_{0≤h≤s}(h+m_{h+1}).
Proof: a threshold q has h=#m_j>q, so m_{h+1}≤q; conversely choosing q=m_{h+1} makes #m_j>q≤h (ties may lower count). Thus actual sorting and one scalar index suffice, not any poset/cap-profile search.

From1869, with independent chosen side thresholds Q=q_L+q_U, H=heavy column count, a=(1−Q/(w−1))_+, b=H/(w−1), there is actual B pair with δ≥G(a,b). For all a,b≥0, G=(a−b/2)_+²/(2a) if a>0, else0, obeys G≥a/2−b/2 (if positive quadratic expand; if a=0 trivial). If Q≥w−1 the following lower bound is vacuous but still true. Minimizing Q+H over the actual two spectra gives
δ(P)≥ max(0, 1/2−(ρ_L+ρ_U)/(2(w−1))),
indeed on an original pair inside B. In particular ρ_L+ρ_U≤(w−1)/3 guarantees a balanced pair. The full nonlinear G and actual active-witness Q may give stronger bounds; this simple index is only a convenient uniform sufficient condition.

## Ferrers staircase incidence consequence
Let E_L=Σ lower m_j and E_U=Σ upper m_j, true missing-edge incidences, E=E_L+E_U. If ρ=k>0 on one side, then for h=0,...,k−1 (k≤s since h=s gives ρ≤s), the exact minimum formula forces h+m_{h+1}≥k. Thus the first k actual columns have m_j≥k−j+1. Their incidence diagram contains the descending triangular staircase, so
E_side≥k(k+1)/2.
For k=0 trivial. Consequently with t=ρ_L+ρ_U, E≥[ρ_L²+ρ_U²+t]/2≥t²/4+t/2. Solving gives t≤sqrt(4E+1)−1. This is a rigorous actual support-spectrum compression, stronger than the crude threshold Markov bound, and does not assume distinct signatures or uniform multiplicities. Equality of the scalar staircase estimate is possible as a mere spectrum, not claimed a no-balance poset realization.

If maximum incomparability degree Δ is finite and r=Δ−w+1, then E≤wr by actual outside omission budget (all B mutually incomparable account w−1 already; other neutral outside incomparable names only tighten). Therefore
δ(P)≥max(0, 1/2−[sqrt(4wr+1)−1]/[2(w−1)]).
A sufficient explicit condition for a balanced pair is sqrt(4wr+1)−1≤(w−1)/3, equivalently
36wr≤(w−1)(w+5).
For r=0 always; for integer r≥1, w≥36r−3 suffices (w≥33, and w(w+4−36r)−5≥w−5≥0). This improves the elementary 72r+2 sufficient estimate in1869. It remains a high-width/small-slack cross-degree theorem, not claimed sufficient for every D9 width. Whenever actual E smaller than wr or actual spectrum less than its worst staircase, the previous ρ-index or exact nonlinear hybrid function is sharper.

Under no-balance, each actual antichain subset T size≥2 must violate its own index criterion ρ_L(T)+ρ_U(T)>(|T|−1)/3; combined with real support closure/packing can be used as structural obstruction. No induced-law balance or profile scan is presumed.

---

## 1877 — disjoint actual rank probes give product upper cylinders and small signed-path debt

Same true prefix, fixed actual interval boundaries and stable containment for all future marked steps as1874–76. For each of q fixed named probes choose its genuine target interval; require all q targets pairwise disjoint (each used by at most one probe). Let I_t be actual hit indicator at named step t, with p_t=Pr(I_t=1)=r_{i_t}/h_t, where h_t=b_t/∏_{k<t}(1+1/b_k) for the declared insertion block (1875/76). All quantities for one fixed outer word true; no assumption of independent probe allocation.

## Exact negative cylinder inequality
For any subset S of named probes, 1876 joint numerator is ∏_{t∈S}r_{i_t}, because each distinct interval exponent is1. Compare joint probability against product of its single-hit marginals. At unselected step k before some selected probes, their exact joint multiplier is 1+M_k/b_k, where M_k counts selected probes strictly after k. Product of marginals instead has (1+1/b_k)^{M_k}, no smaller. At a selected step k, joint has no factor from subsequent selected probes whereas their marginal product includes (1+1/b_k)^{M_k}≥1. All selected 1/b and initial sizes coincide. Therefore
Pr(I_t=1 for every t∈S) ≤ ∏_{t∈S}p_t.
This is only the indicated upper-cylinder property for distinct genuine target intervals, not general negative association or an assertion about lower cylinders. The proof uses labeled-probe moments, not a probabilistic independence assumption. If target intervals repeat, an exact factor ∏_i(r_i)^{↑m_i}/r_i^{m_i} may appear and inequality must be modified; do not discard reinforcement.

Consequently for nonnegative weights λ_t and θ≥0,
E exp(θ Σ λ_t I_t)=E∏[1+(e^{θλ_t}−1)I_t] ≤∏[1−p_t+p_t e^{θλ_t}],
by expanding the positive subset terms. Also E binom(X,k)=Σ_{|S|=k}Pr(all hits in S) ≤ e_k(p) ≤ (Σp)^k/k!, X=Σ I_t. No finite sign table.

## Fixed original signed two-edge paths and positive debt
For each named probe t, let its assigned interval be between two genuine fixed boundary labels a_t<b_t in actual order. They can be consecutive members of a fixed true anchor chain, producing disjoint target intervals by construction. To use as a fixed comparison proof, both actual boundary direction guards and both comparison names/positive weights must be fixed before outer grouping; no per-fiber choice. With S_uv=3·1(u before v)−2, exact raw identity on every true restoration
S_{a_t,t}+S_{t,b_t}=3·1(a_t<t<b_t)−1=3I_t−1.
For q unit-weight named two-edge paths, J=3X−q. In one fixed genuine retained word, assigned initial interval total size R, all h_t≥h_min, hence Σp_t=Σr_i/h_t≤R/h_min. In particular if 3R≤q h_min, E J≤0: a shared actual capacity guard (no arbitrary independent interval choice). For fixed unequal weights λ_t≥0, corresponding guard is 3Σ λ_t r_i/h_t≤Σλ_t, or sufficient 3R max_t(λ_t/h_t)≤Σ λ_t. The weights must be original fixed constants or justified by a uniform bound, not chosen from each outer word.

If there is a positive debt and a real separate donor mechanism, let k=floor(q/3)+1. Since (3X−q)_+≤3 binom(X,k) for all integer X (at X≥k, X−k+1≤binom(X,k)), exact bound
E[(J)_+] ≤3 e_k(p) ≤3 (R/h_min)^k/k!.
Alternatively e_k≤binom(q,k)(R/(q h_min))^k by the arithmetic-mean bound for elementary symmetric polynomials. For unequal weights, exp MGF bound above gives E[(Σ λ_t(3I_t−1))_+] ≤ inf_{θ>0} (1/(eθ)) e^{−θΣλ_t}∏(1−p_t+p_t e^{3θλ_t}), from z_+≤e^{θz}/(eθ). These are genuine bounds for whole true restoration mass; multiply by the actual number of completions in that frozen outer word. To use against donor reserve, separately show a disjoint genuine reserve in same original comparison law, true mapping/multiplicity as in earlier donor proofs, and bound total debt using actual masses. These inequalities alone do not invent a donor or state a new D9 geometry count.

This provides a width/incomparability-independent structural complementarity path: many named comparisons demand simultaneous hits in different true intervals, whose exact joint cylinders are squeezed by one total rank capacity. Large number of probes increases the factorial denominator of the positive-debt bound. The actual boundary chain/containment and disjoint target guards are essential; if one target repeated, reinforcement can invalidate the product cylinder bound.
Audit clarification: h_t is relative to the same declared future insertion block starting immediately after all actual fixed interval boundary names are present. In that block, for each genuine future step t the denominator b_t is its true prefix slot count (including all earlier restored names, not just chosen probes); h_t=b_t/∏_{k<t, k in block}(1+1/b_k). Each r_i is the actual slot count at block start between the fixed boundary names, not its cap or an outer-count surrogate. The guard must hold for all unspecified insertions in the block as well as selected probes: every chosen target interval fully in every future legal prefix and boundaries remain the same genuine names. In each outer fiber h_min means minimum of these block-relative h_t over the selected actual labels only; to sum a fixed bound over fibers one needs an actual uniform lower bound h_min≥H0 and corresponding admissible R upper bound, or weight each fiber by its own true completion count. No choice of fixed score coefficients based on h_t. The product inequality compares different named probe time indices through exactly their own b_t factors, with every intermediate real insertion accounted in the exponent M_k. No physical reordering.


---

## 1878 — repeated genuine target intervals: Gamma envelope for marked path debt

Uses same actual stable disjoint interval partition and free-prefix restoration as1876/77, but permits many fixed named probes to target the same actual interval. Let interval i initial slot size r_i, assigned probes I_i (a fixed set of names), h_t effective rank scale, individual t hit indicator H_t. For any selected probe subset S, with m_i=#selected targeting interval i and M=|S|, the exact1876 expression and elementary inequality 1+M_k/b_k≤(1+1/b_k)^{M_k} give
Pr(all selected hits) ≤ ∏_i (r_i)^{↑m_i} · ∏_{t∈S} h_t^{-1}.
Here each r_i rising factor retains true repeated-interval reinforcement; no unjustified product of marginal hit probabilities. Formal zero interval gives zero if selected m_i>0.

Let X=Σ_t H_t. Then
E binom(X,k) ≤ Σ_{m_1+...+m_j=k} ∏_i [(r_i)^{↑m_i} e_{m_i}({h_t^{-1}:t∈I_i})].
This is common exact-positive algebra in actual named probes. If h_t≥H0 uniformly and q_i=|I_i|, the elementary symmetric factor is bounded by binom(q_i,m_i)H0^{-m_i}≤(q_i/H0)^{m_i}/m_i!. Hence
E binom(X,k) ≤ [z^k]∏_i (1−q_i z/H0)^{-r_i} ≤ (R)^{↑k}(q_max/H0)^k/k!,
R=Σ_i r_i, q_max=max q_i. The last comparison is coefficient-wise positive since q_i≤q_max. Thus for every fixed q total unit two-edge paths with actual ordered boundary pairs, J=3X−q as1877 and
E[J_+] ≤3(R)^{↑k}(q_max/H0)^k/k!,  k=floor(q/3)+1.
If q_max=1, use1877 sharper independent-cylinder bound R^k (not rising R). Repetition explicitly enters as q_max or the finer individual q_i, yielding a parameter-complement knob: tight repeated multiplicity improves debt without a width or Δ assumption.

For unequal fixed nonnegative path weights λ_t and θ>0, set z_t=(e^{3θλ_t}−1)/h_t, Z_i=Σ_{t∈I_i} z_t. Expanding positive subset events and bounding each e_m(z_t)≤Z_i^m/m! gives
E e^{3θΣ λ_t H_t}
 ≤ ∏_i Σ_{m=0}^{q_i}(r_i)^{↑m} e_m(z_t)
 ≤ ∏_i (1−Z_i)^{-r_i}, provided each Z_i<1.
The right side is precisely the product Gamma MGF with shapes equal the true initial interval slot counts r_i, evaluated at the aggregate marked-probe parameters Z_i. This is an upper envelope, not equality to Gamma or proof of independent true events. When each interval used once, retain finite Bernoulli products from1877 instead.

Therefore E[(Σ λ_t(3H_t−1))_+] ≤ inf_{θ: Z_i<1} e^{−θΣλ_t}/(eθ)·∏(1−Z_i)^{-r_i}. This offers a structural debt bound combining actual interval sizes, repeated probe multiplicities and prefix effective scales; θ chosen globally to prove a numerical sufficient inequality does not change fixed original comparison weights. The actual positive debt in a frozen word equals its true completion count times the expectation. Any later donor payment must still verify actual donor legality, disjoint ownership and correct original weights.

This ties true discrete path-counting to Gamma shape factors without external continuous approximation: the rising factorial reinforcement of repeatedly hit real intervals is exactly the same coefficient kernel as a Gamma moment. No D9 scope/net change, no arbitrary-poset independent-window representation.

---

## Local actual majority-edge subset hybrid capacity

Extension of1869. Let E be any nonempty collection of FIXED actual oriented comparisons x→y on an antichain in full P, each with P(x<y)≥1/2, with distinct sources and distinct targets (e.g. arbitrary subset of a fixed majority Hamilton path). Let V be union of all endpoints, a genuine antichain. Work with this V (other original names remain outside; no induced-law substitution), conditional genuine windows [ℓ_x,t_x] and full actual outside weight Π_{x∈V}w_x. Define actual omission signatures M_V(z) and sizes m_V(z) for all true lower/upper supports of V. Choose q_L,q_U, light if respective m_V≤threshold, heavy otherwise, including common m0 in light as usual. Actual light lower max ℓ_ℓ and light upper min t_ℓ are anchors (empty sentinels).

Let X=source set of E and Y=target set. Define the actual needed heavy count
H_E=|heavy lower ∩ (∪_{y∈Y}D_P(y))| + |heavy upper ∩ (∪_{x∈X}U_P(x))|.
Compress only the indicated heavy lower labels toward fixed light anchor ℓ_ℓ. An unchanged true predecessor of any changed label belongs to the same selected D(y) by transitivity; if heavy would therefore be changed, hence is light and ≤anchor. All true edges preserved, Jacobian≥θ^{that count}; selected y floors reduce exactly by (1−θ)(ℓ_y−ℓ_ℓ)_+, other V widths only weakly increase. The true original weight may of course contain other outside coordinates, but none moved except this support set and independent V law is exact. As in1869, obtain Σ_{y∈Y}E[(ℓ_y−ℓ_ℓ)_+/w_y]≤selected lower heavy count. Dual for selected x upper, total≤H_E. Distinct edge endpoints on their respective role eliminate double counting.

For the actual bad chart edge definition (source x lower light exception, or target y upper light exception) its count across E is bounded by the finer true incidence quantity
Q_E= max_{z an actual light lower support}|M_V(z)∩X| + max_{z an actual light upper support}|M_V(z)∩Y|,
with max over empty side0. Indeed actual active light witness omits exactly the relevant exception sources/targets among those sets, and sources/targets are nonrepeating. This bound can be strictly smaller than q_L+q_U. Anchors use all endpoints V, not just selected sources/targets, so each comparison's common light reference is valid.

For each fixed edge, its actual reverse comparison probability is at least (1−q_e)F(h_e/(1−q_e)), where q_e is true bad-chart probability, h_e is true unnormalized good-chart expectation of heavy lower odds of y plus heavy upper odds of x, F(s)=½(1−s/2)_+². The pointwise good-chart comparison is exactly1869 using relative envelope (expanded endpoints merely determine inequalities). We have Σ_E q_e≤Q_E and Σ_E h_e≤H_E. Apply Jensen to combined genuine good event of uniformly random fixed edge E as in1869. Since every selected edge forward≥1/2, some actual selected pair satisfies both directions at least
G(a,b)=(a−b/2)_+²/(2a) for a>0, else0,
where a=(1−Q_E/|E|)_+, b=H_E/|E|.
This is a computable actual support-spectrum lower bound on δ(P). In particular if G≥1/3, E contains an actual balanced pair. If no such pair along E (every forward strong>2/3), this gives necessary strict local capacity H_E>|E|·2(a−sqrt(2a/3)) when a≥2/3 (if a=2/3 and H_E=0, equality already balances; otherwise demand strictly positive). Actual q thresholds and selected edge set can be jointly chosen from true support geometry. q=0 recovers the common-core local support bound with V's actual common core; H_E=0 gives pure light-exception local bound. This is not an assertion that arbitrary vertex subsets or actual directed cycles satisfy a distinct-role condition; that condition is explicit throughout.

## Stronger actual cross-role spectrum on E

The local result in fact allows the thresholds based directly on role-restricted omission sizes: lower m_X(z)=|M_V(z)∩X|, upper m_Y(z)=|M_V(z)∩Y|. Make light lower if m_X≤q_L over all actual lower supports of V, light upper if m_Y≤q_U, anchors on those sets. Their inclusion monotonicity still gives true ideal/filter; even without using it, any unchanged predecessor of a changed heavy lower label in D(y) is in that same D(y), so if heavy would also be changed, otherwise light and below anchor. The same exact compression and actual edge check applies. The selected heavy count is now
H_cross(q_L,q_U)= #{z∈∪_{y∈Y}D(y): m_X(z)>q_L} + #{z∈∪_{x∈X}U(x): m_Y(z)>q_U}.
Every good/bad chart argument unchanged, with max omitted source/target count of light witness≤q_L+q_U. All true selected target lower and source upper excess capacities sum≤H_cross. Thus the same G(a,b) bound holds with a=(1−(q_L+q_U)/|E|)_+, b=H_cross/|E|, or finer actual light maxima in place of thresholds. This can be stronger than using full V omission sizes because unrelated roles do not pay.

One can directly apply the 1871 staircase index to these two *actual cross-role spectra* (lower columns in union D(targets), sizes m_X>0; upper columns in union U(sources), sizes m_Y>0), treating zeros as free light. Let their indices ρ_L(E),ρ_U(E) be min q+#heavies as before. Then some fixed edge in E has both probabilities at least
max(0,1/2−[ρ_L(E)+ρ_U(E)]/(2|E|)).
The exact relevant total incidence is
E_cross=Σ_{z∈∪D(Y)} |M_V(z)∩X| + Σ_{z∈∪U(X)} |M_V(z)∩Y|.
By the same staircase argument ρ_L+ρ_U≤√(4E_cross+1)−1. So a real subset of majority edges with sufficiently low cross-role omission count can certify a fixed balanced pair even when the entire antichain spectrum is larger. These are actual named role supports and fixed edge choices, not a finite sign scan.

---

## Actual profile dominance and directional cross-support expansion

Let B fixed actual antichain, actual lower/upper missing signatures as1863/1867. For two names define structural dominance x≼y when D_P(x)⊆D_P(y) and U_P(x)⊇U_P(y). Equivalently their actual lower missing rows M_L(x)⊇M_L(y), upper missing rows M_U(x)⊆M_U(y), relative to same full B support union. This forces every genuine conditional window's two endpoints ℓ_x≤ℓ_y,t_x≤t_y; coupling uniforms by a single quantile proves stochastic earlier x. For conditionally independent actual x,y, P(x<y |outside)≥1/2 (e.g. compare x to i.i.d. copy of y by stochastic monotonicity of its CDF). Thus P_P(x<y)≥1/2 under the full actual outside weights. The same support dominance can therefore select legitimate majority edge sets in1870 without calculating original probabilities.

For any nonrepeating actual source/target edge set E of such structurally dominant pairs, all local cross-role G/ρ bounds of1870 apply unchanged. More generally under global no-balance the true strong orientation on B is total, as1864. Any two disjoint actual groups X,Y of equal size k≥1, with every X name earlier than every Y in that original strong order, admit any bijective matching E of true strong comparisons. The exact cross-role omission spectra used in1870 depend only on X and Y, not their chosen matching:
lower columns actual ∪D(Y), missing counts in X;
upper columns actual ∪U(X), missing counts in Y.
Zeros free. No-balance requires the corresponding exact hybrid G<1/3 for EVERY threshold pair, hence in particular
ρ_L(X,Y)+ρ_U(X,Y)>k/3.
By the 1871 staircase incidence estimate this forces
E_cross=Σ_{z∈∪D(Y)}|M(z)∩X| + Σ_{z∈∪U(X)}|M(z)∩Y| > (k²+6k)/36.
The sums count actual omitted edges, with real labels not multiplicity of appearances in target support sets. They are at most ∑_{x∈X}|M_L(x)| + ∑_{y∈Y}|M_U(y)|. This is a true directional support expansion condition across a strong comparison biclique, not a conjectural orientation from chart windows. It supplies a direct obstruction whenever many early heads have few lower omissions deep in the later support union and many later heads have few upper omissions in the earlier union. Actual support dominance can make such strong bicliques automatic in a no-balance poset.

A complementary structural profile-height bound: Suppose Δ finite and r=Δ−|B|+1≥0, so each B row total actual omissions≤r. Along a true strict structural dominance chain, lower missing set decreases by inclusion, upper missing set increases. Total number of individual support-bit changes over its successive edges is at most |M_L(first)|+|M_U(last)|≤2r, by telescoping. In a no-balanced poset no adjacent strict dominance step can change only one bit: that would mean identical full supports on one side, and at most one actual exclusive support on the other, giving the actual true almost-twin rotation balance (or dual). Duplicate full profiles already balance by symmetry. Thus each strict step consumes at least2 changes and such a chain contains at most r+1 names. This is a necessary graph-profile height bound, independent of any incidence-table enumeration. It does not bound widths of the profile poset or imply a full D9 proof.

---

## 1880 — exact cap-jump Gamma ratios and a genuine seven-probe D10 model

Same fixed actual prefix block, stable disjoint interval boundaries and selected named events as1876. Let M_t count selected genuine probes at or after step t, and ε_t∈{0,1} indicate selected step. On the rising basis each single-step probability factor in1876 (either 1/b_t for selected, or 1+M_t/b_t for unselected) has common exact expression
(b_t+1)^{↑(M_t−ε_t)} / (b_t)^{↑M_t}.
Indeed if selected, (b_t)^{↑M_t}=b_t(b_t+1)^{↑(M_t−1)}; otherwise ratio=(b_t+M_t)/b_t. Multiply across the genuine chronological insertions. The terminal degree is0, and at each adjacent step t,t+1 the remaining degree M_{t+1}=M_t−ε_t cancels when b_{t+1}=b_t+1. Thus exact marked joint probability can be written
Pr(all selected assigned hits)=
 [∏_i (r_i)^{↑m_i}]/[(b_1)^{↑M_1}]
 × ∏_{t<last selected} [(b_t+1)^{↑M_{t+1}}/(b_{t+1})^{↑M_{t+1}}].
Only actual original-cap jumps contribute factors, since true b_{t+1}=a_{t+1}+t and b_t+1=a_t+t. Every cap jump is nonnegative and every factor≤1. Thus the exact constant-cap Dirichlet probe law is attenuated by concrete Gamma-shape ratios at actual later cut enlargements, with exponent equal to remaining named probe degree. No hypothetical new independent windows. This yields a direct upper bound by constant original least cap b_1, retaining rising reinforcement for repeated targets; more precise than using a common h_min when the actual large cutoff jumps precede many selected hits. True global comparison weights and actual complete restoration multiplicity remain essential.

## Explicit seven-probe varying-cap D10 instance
This is a genuine finite poset example (not identified with a particular historical K7 source label). Retained anchor chain a0<a1<a2<a3. Three independent probes p1,p2,p3 each have sole additional true upper relation p_i<a3, and four independent probes q1,..,q4 have no relations with anchors. All seven probes mutually incomparable, no other relations. Max incomparability degree exactly10: each q has six other probes and four anchors (10), each p six other probes and a0,a1,a2 (9), anchors at most7. True retained word unique. Assign fixed paths a0→p_i→a1 (three probes, same genuine interval) and a1→q_j→a2 (four probes, same other interval). Both actual intervals are contained in least legal prefix, each initial slot size1. Original cap order is first p caps4 (before a3), then q caps5 (after a3). Real denominators 4,5,6, then 8,9,10,11; genuine cap jump of one adds an actual legal slot after a3.

For i prescribed p-hits and j prescribed q-hits, exact cap-jump identity above gives
P(i p successes and j q successes, fixed names)= i!j!/(4)^{↑(i+j)} · (7)^{↑j}/(8)^{↑j}
 = i!j!/(4)^{↑(i+j)} · 7/(7+j).
This is the exact correction from one cap increase, not a heuristic smoothing. Actual q marginals 7/32, p marginals1/4, E total successes X=3/4+4·7/32=13/8. Fixed weighted score of seven two-edge paths J=3X−7, E J=−17/8.

For a true positive-debt illustration, factorial moments M_k=E binom(X,k) by named-event sums are
M_k=Σ_{i+j=k,0≤i≤3,0≤j≤4} binom(3,i)binom(4,j)i!j!·7/[(4)^{↑k}(7+j)].
This explicit two-block binomial sum (not enumerating poset extensions) gives for k0..7
1,13/8,31/24,359/600,1121/6600,199/6600,7/2200,1/6600.
Since (3X−7)_+=2binom(X,3)−3binom(X,4)+3binom(X,5)−2binom(X,6) for all integer 0≤X≤7 (finite difference identity), E J_+=509/660. Zero-hit event is a true disjoint negative reserve: inclusion-exclusion P(X=0)=1393/6600; on it score −7, so reserve 9751/6600 >509/660. Total original true completions W=4·5·6·8·9·10·11=950400. Positive debt=732960, the actual zero-hit reserve alone=1404144, already strictly covers debt in the same original law. Remaining negative events only reinforce. This example uses repeated probes with genuine changing cap, and shows actual signed positive debt matched by a genuine disjoint event subset, rather than hypothetical or per-fiber changed weights. Numeric rational moment/debt values illustrate exact formulas; not proof-bearing for the negative expectation (already simple first moment). No existing D10 or D9 historical family/grade count claimed.

---

## 1881 — genuine prefix caps as an immigrating labelled-slot urn, partial-interval path capacity

Extends1874–80 when some true target intervals are NOT contained in the smallest legal prefix. Fix complete genuine retained named word, partition into its elementary original slots j=1,...,N+1 (start/end sentinels). At restoration start each cell j has length1; one insertion in that actual cell splits a slot into two, preserving its original retained-name boundaries. Restore mutually incomparable free labels in nondecreasing actual original prefix cap a_t. At step t precisely cells j≤a_t are active; all previously restored labels lie in active cells, so total actual legal slots b_t=a_t+t−1. A chosen original cell j receives the next label with probability R_j/b_t if active, and cannot if inactive. When cap jumps, new original cells enter with initial size1, never any fictitious points or true interval crossings. This is an urn with literal new available initial slots, not a continuous approximation.

On the multivariate rising basis F_m=∏_j R_j^{↑m_j}, ordinary transition operator
P_t F_m=(1+Σ_{j≤a_t}m_j/b_t)F_m
because only active original cells can be incremented. Restricted genuine probe into a fixed target set I_t of original cells (e.g. between two actual retained named anchors) gives the exact positive operator
H_{I_t,t}F_m=Σ_{j∈I_t∩[1,a_t]} F_{m+e_j}/b_t.
Thus backward calculation from constant1 yields exact joint named-target event probabilities as a sum over genuine assigned active cells for selected probes: rising product ∏(1)^{↑m_j}=∏m_j!, divided by selected b_t's, times unselected factors 1+(#future selected assignments into already active cells)/b_t. This retains actual labeled paths when different intervals become available at different real caps. No assertion of joint independence; for fully early target cells recovers1876. A target consisting of many original cells is simply the genuine sum of restricted cell operators, not a fake common interval.

## Exact partial-target marginals and activation capacities
Let t0(j)=first true step at which original cell j enters the legal prefix (if never, cell omitted). For t≥t0(j) define
h_{t,j}=b_t / ∏_{t0(j)≤k<t}(1+1/b_k).
By first-moment operator, P(step t falls in original cell j)=1/h_{t,j}; for t earlier, probability0. Since genuine b increases at least1, h_{t,j} nondecreasing once activated and h_{t,j}≥b_{t0(j)}. For arbitrary actual target interval I_t the hit marginal is exact sum over j∈I_t, j≤a_t of 1/h_{t,j}. This gives a cap-sensitive version of effective lengths for genuine partially contained intervals.

Take fixed named two-edge paths and weights as1879. Reversed actual anchors contribute ≤−weight pointwise. For each original cell j define C_j = sum of weights of forward paths whose target contains j AND whose actual probe step t has j≤a_t (only genuine allowed hits). Then
E J ≤3 Σ_j C_j/b_{t0(j)} − Σ_t λ_t.
Every quantity refers to the same actual retained word, actual named boundaries, true caps and fixed score. For a uniform bound over original fibers one must bound the right side or sum it with true completion weights; do not choose new comparisons in different fibers.

If all C_j≤C (maximum weighted slot incidence), a convenient bound is
Σ_j C_j/b_{t0(j)} ≤ C·[1+Σ_{actual cap jumps t≥2} (a_t−a_{t−1})/(a_t+t−1)]
 ≤ C·[1+log(a_max/a_min)].
Proof: initially active a_min cells each denominator b_1=a_min, total1. Each actual jump admits Δ=a_t−a_{t−1} new original cells, each first denominator b_t=a_t+t−1. Finally Δ/a_t≤∫_{a_{t−1}}^{a_t} dx/x because 1/x decreasing. This is the actual activation harmonic capacity, not a general finite-degree cap histogram surrogate. Consequently fixed score nonpositive whenever total weights Σλ≥3C(1+Σ Δ/b_t), and a weaker clean sufficient guard Σλ≥3C[1+log(a_max/a_min)]. For q unit paths with every genuine allowed target cell in at most k paths, q≥3k[1+log(a_max/a_min)] suffices. With no cap jumps or all targets in initial cells this returns1879. Large actual cap spread is paid by logarithmic capacity and actual named-probe overlap, not by choosing a new pair per fiber.

No source count. This handles prefix-aligned intervals that violate the previous all-contained guard, under the same actual mutually incomparable free-prefix insertion assumption. Lower release intervals or internal partial order on restored labels require separate true guard, not arbitrary extension of this urn.

---

## 1882 — actual two-cap anchor-probe family and seven-probe D10 partial-window compensation

Concrete broader-family application of1881. Retained genuine chain a_0<...<a_{d-1}; q mutually incomparable probes. Some m probes have actual first chain successor a_{A-1} (so cap A original slots, no other predecessors or relations except transitive chain tail); remaining n=q−m have actual first successor at a_{B-1}, B>A, or no chain successor when B=d+1. No cross-probe relations. This is an actual poset family; each early probe is incomparable with exactly A−1 anchors and q−1 other probes, each late with B−1 anchors and q−1 other probes. The latter degree is q+B−2, so explicit D10 regime q+B≤12, not an invented cap condition. All actual anchor/probe relations fixed. True retained word unique; first m insertions use actual cap A, last n cap B. Actual denominator jump after m from A+m−1 to B+m.

For each actual probe choose fixed two-edge score path through it, with forward boundary anchors selected among its actual incomparable chain prefix. Target interval consists of genuine initial slots between those fixed anchors. Repeated and longer intervals allowed; a late target may use original cells not in early cap. Let P be total weighted target-slot length of early probes, Q total weighted OLD-cell incidence of late targets on cells1..A, R total weighted NEW-cell incidence on cells A+1..B; all weights fixed by original comparison, total L=Σλ. (Use unit weights below.) Initially each active cell size1. First m probes Polya with initial A cells: every early probe has hit marginal1/A per initial targeted cell, and expected old cell size after m is (A+m)/A. At genuine late cap jump, new cells size1; denominator B+m; subsequent late block constant cap maintains these marginal probabilities. Thus exact late marginal per old cell=(A+m)/[A(B+m)], per new cell=1/(B+m). Therefore fixed original score J has exact expectation
E J = 3·[(B+m)P+(A+m)Q+A R]/[A(B+m)]−L.
This is one common signed structural inequality across all actual target assignments and genuine widths/degrees under this family: E J≤0 iff 3[(B+m)P+(A+m)Q+A R]≤L A(B+m). It keeps original fixed comparison names; no recoding chosen after exterior fiber. It explicitly measures real new slots vs old reinforced cells. New target cells can compensate longer repeated old target paths, with parameters m,A,B. All actual target intervals are within their own true legal prefix; they need not be contained in least A.

## Genuine D10 seven-probe instance with partial intervals
Take d=4 anchors a0<a1<a2<a3, q=7. Two early probes p1,p2 below a2, no other relations except transitive a3, hence A=3; five late probes q1..q5 fully incomparable with all anchors hence B=5. All probes pairwise incomparable. Each early has degree 2+6=8, each late degree4+6=10, anchor degrees≤7. Exact width8 (seven probes plus lower anchor); no existing historical K7 label asserted. First m=2 genuine cap3 insertions, then five cap5. Select fixed original paths:
- both p_i: a0→p_i→a1 (single old cell2);
- q1,q2: a0→q_i→a2 (two old cells2,3, both repeated);
- q3,q4: a2→q_i→a3 (one NEW cell4, not in initial cap3);
- q5: a1→q5→a3 (one old cell3 and new cell4).
Every listed pair is a genuine incomparable anchor/probe pair. Here P=2,Q=5,R=3,L=7. Formula gives
E J = 3[(7)·2+(5)·5+3·3]/21−7=−1/7.
Equivalently each early probe probability1/3 contributes zero expected two-edge score; late old-cell weight5, new-cell weight3, budget7 per late probe in common denominator21. The two long old-old paths each cost10 (debt3), two short new paths each cost3 (reserve4), and mixed last path costs8 (debt1); real reserve8 beats debt7, exactly one unit. This is a true same-law compensation with repeated/long/partly newly active targets; maximum allowed target incidence4 (cell2) and seven paths would not satisfy the simpler q≥3k guard. The exact new-slot parameter resolves it. No finite extension scan or cap table; no claim these actual fixed pairs are strong (the negative total excludes their simultaneous declared strong directions).

More generally within q=7,A=3,B=5,m arbitrary actual early count, every early probe target must be the one distinct incomparable-anchor gap between a0,a1, so P=m. The signed guard simplifies to
(m+3)Q+3R≤(m+5)(7−m).
This uniformly covers every actual assignment of late targets satisfying aggregate old/new incidence, without tracking each individual path. Long old-old target debt per probe is m+1; old+new long target debt1; old short reserve2; new short reserve m+2; longest old-old-new debt m+4. Thus enlarging the early repeated-head count makes new-cell short reserve more valuable while some old-long debt also grows; the same fixed incidence inequality controls both. Exact degree10 family for every m<7, and no width-specific derivation. No historical source count/grade claimed.

---

## 1883 — exact activation-cohort zeta kernel and cumulative capacity weights

A compact matrix form of1881/82 for any number of actual prefix cap jumps. Distinct true original cap levels are A_1<...<A_s, each with its genuine named free labels forming restoration band t of size m_t. M_t=Σ_{j<t}m_j, b first in band B_t=A_t+M_t. Set A_0=0 and d_r=A_r−A_{r−1} actual new original cells activated in band r. Fix all actual retained boundaries as before. Every probe in band t has the same marginal probability of hitting a specified elementary cell of activation cohort r:
P_{r,t}=0 for r>t; for r≤t,
P_{r,t}=1/B_r · ∏_{j=r+1}^t (A_{j-1}+M_j)/(A_j+M_j).
Reason: at first activation r the original cell has length1, so 1/B_r. Within a constant true cap band, its marginal per insertion remains constant because expected size grows by exactly (b+1)/b. At an actual cap jump, expected size persists while genuine denominator increases from A_{j-1}+M_j to A_j+M_j, yielding the exact ratio. No independent joint selection claim.

Set v_1=1, v_t=∏_{j=2}^t (A_{j-1}+M_j)/(A_j+M_j), u_r=1/(B_r v_r). Then
P=diag(u_r) · Z · diag(v_t),   Z_{r,t}=1_{r≤t}.
The elementary cell/activation-band marginal matrix is therefore a positive diagonal scaling of the ordinary zeta matrix of a chain. It is totally nonnegative: any square submatrix of ordered rows/columns of Z has all minors0 or1, since subtracting each selected row from previous selected row (in increasing order) converts nested indicator tails into disjoint consecutive blocks plus last tail; nonzero determinant requires one selected column in each ordered block, yielding1. Positive diagonal scales preserve all minor signs. Cohort duplicates from individual cells merely add equal rows. This is a literal algebraic marginal representation, not a Hibi ring equality or independence of joint probe events.

Column normalization has an exact cumulative telescope. Define w_r=d_r u_r. Then w_1=1. For r≥2,
w_r=(A_r−A_{r−1})/(B_r v_r)=1/v_r−1/v_{r−1}.
Thus W_t=Σ_{r≤t}w_r=1/v_t, and
P_{r,t}=(w_r/d_r)/W_t   (r≤t).
A band-t probe's marginal original-cell law is a single fixed positive cohort-weight list truncated to cohorts1..t and renormalized; within cohort each actual cell equally weighted. This is exact for varying true caps. Earlier inserted labels and a genuine jump affect only these positive scalar activation weights, no table of target intervals.

For fixed weighted two-edge paths under1881, let L_{r,t} be sum of original weights over each band-t selected path's genuine forward target cells in activation cohort r (r≤t only genuine available cells), counting incidence multiplicity. Reverse anchors contribute≤−path weight as1879. Then
E J ≤3 Σ_t Σ_{r≤t} [w_r/W_t]·(L_{r,t}/d_r) − Σ_all paths λ.
Equality when every anchor pair forward. Thus the true signed mechanism is a triangular positive bilinear pairing between the actual incidence matrix L and the scaled chain-zeta kernel; candidate path parameters can be proved by prefix weighted averages or uniform overlap guards without reconstructing each actual insertion word. Earlier cutoff activation scarcity and later cap enlargement have exact transparent scalar factors. In particular for two bands w_2=(A_2−A_1)/(A_1+M_2), W_2=(A_2+M_2)/(A_1+M_2), recovering actual old/new compensation1882.

Width/degree-independent under exactly the mutually incomparable genuine-prefix restoration guard. This is a more structural bridge between the user's desired marked path algebra, incidence poset structure and Gamma/rank ratios; no new source family or historical count. For joint probe events use1876/80/81, not mere total nonnegativity of this marginal matrix.

---

## 1884 — scaled zeta cohort score: a true parameter-free reset-block envelope

Using actual activation-cohort marginal kernel1883. Fix a genuine retained word and all fixed named two-edge paths. Let L_{r,t} be actual weighted allowed forward target-cell incidence of band t into cohort r, d_r positive actual cohort size, Λ_t total fixed path weights of band t (including any reverse anchor paths). Define signed matrix A_{r,t}=3L_{r,t}/d_r−Λ_t for 1≤r≤t≤s. Then same fixed score E J≤Σ_tΣ_{r≤t}(w_r/W_t) A_{r,t}, with equality if all anchor pairs forward; reverse ones only help. Here w_r genuine positive activation masses and W_t=Σ_{r≤t}w_r, exactly from1883.

## Prefix-reset decomposition
Let θ_t=W_{t−1}/W_t=(A_original,t−1+M_t)/(A_original,t+M_t) for t≥2 (A_original are actual numerical caps, not signed matrix A above). In each new band, the marginal cohort probability vector p_t satisfies
p_t=θ_t p_{t−1}+(1−θ_t)e_t, p_1=e_1.
Thus p_{r,t}=(1−θ_r)∏_{j=r+1}^t θ_j for r≥2, and p_{1,t}=∏_{j=2}^t θ_j. The resulting signed expectation upper function of fixed incidence matrix is multiaffine in θ_2,...,θ_s. It has a positive exact mixture representation: independently choose binary reset variable Z_t with P(reset at t)=1−θ_t; begin active cohort1, replace active cohort by t when a reset occurs, otherwise retain previous. At each t this artificial scalar mixture has exactly the true marginal p_t. It is a representation ONLY of expected incidence score; not a sampling of actual joint restored words or permission to choose score by reset.

A deterministic binary reset pattern partitions bands into contiguous blocks. For a block [r,t] starting at actual cohort r (a reset or initial1), its score is B(r,t)=Σ_{j=r}^t A_{r,j}. Hence exact expected matrix score is a convex combination of these reset-block sums, with weights ∏ θ/1−θ. Universal parameter-free upper bound
E J ≤ max over contiguous block partitions of Σ_blocks B(r,t).
Equivalently H(0)=0, H(t)=max_{1≤r≤t}(H(r−1)+B(r,t)); upper bound H(s). This is a path max on the DAG vertices 0..s with edge r−1→t of actual signed block weight B(r,t). Over arbitrary abstract θ∈[0,1] this is the exact maximum of the multiaffine score (attained at binary vertices), but physical true cap parameters may realize none of those extreme resets—so it is a universal matrix envelope, not an actual cap extremizer or donor construction.

A simple analytic sufficient guard: if every cohort's actual row-prefix sum B(r,t)≤0, every reset-block partition score≤0, hence same original fixed score nonpositive for all genuine prefix jumps, whatever actual positive activation weights. Debt in an individual band can be paid by previous negative entries in that same cohort row; no per-band sign certificate needed. Stronger: even when some row prefixes positive, prove H(s)≤0 via genuine block-weight complementary inequalities (e.g. a barrier function P(t) with B(r,t)≤P(t)−P(r−1), P(s)≤P(0)). This is a width/incomparability-independent structural decision function over actual activation cohorts and fixed path incidence. It does not reduce classification of actual poset/cohort data, nor allow virtual block paths as original donor placements. If actual cap ranges constrain θ to an interval, same multiaffine principle gives tighter vertex envelope on that abstract box, only after genuine scope/containment verified.

Equivalent analytic row formula: Σ_r w_r Σ_{t≥r}A_{r,t}/W_t, and 1/W_t decreases; if all row-prefix sums≤0, summation by parts proves each row≤0 directly. This row-cumulative criterion is not a finite sign scan of cap vectors; it is an ordinary structural signed incidence inequality. All expected-score and actual outer completion weights must remain fixed; no new family count here.

---

## 1205ks — smaller true soft groups, degree slack and dominant-floor chain sweep

This is a conditional extension of 1205kr, not a full S≤6 or D9 assertion.

Assume actual D9 and a fixed genuine nonordinal pair i,j with the same single-cross support structure (now assumed, not forced by saturation):
 D(i)=L,D(j)=L∪{e}, U(j)=T,U(i)=T∪{u}, e||u.
Let S be all other labels incomparable with both, s=|S|≤7, and true full soft partition S=P⊔Q, P an actual S ideal all e<P<T, Q an actual S filter all L<Q<u, with all indicated support labels meant. Thus P,Q truly mutually incomparable, as in kr. Let a=|P|,b=|Q|,a+b=s, δ=7−s (true remaining incomparability slack relative to the saturated argument).

## 1. General small-extreme bound under degree slack

For any actual maximal p in P, U(p)=T=U(j) exactly. Let t=#actual P predecessors of p, t≤a−1. The actual lower differences from j are t and m_p, where m_p counts L labels omitted by p (e true common). Degree p already consumes the disjoint incomparable names i,j,u, Q, and the a−1−t remaining P names: total3+b+a−1−t=s+2−t. Every missed L label is genuinely incomparable (cannot above P by P||i and L<i). Therefore
 m_p ≤9−(s+2−t)=δ+t.
If δ+t≤1, both lower support differences at most1 and same actual upper sets give fixed pair p,j balanced by 1205kd with zero forced-core count. Mirror for any true minimal q in Q with t actual Q successors, compare q,i via equal lower sets.

In particular s6 (δ1) closes whenever either group contains a maximal/minimal label with zero such internal comparables, e.g. singleton or an isolated group label. This is strictly weaker than the saturated s7 theorem; for chains of length≥2 this simple slack estimate need not suffice.

## 2. Shared actual predecessor omission resource: out-star complete when s6

Suppose s=6, P actual out-star with one real g below all a−1 remaining labels p_1,…,p_{a−1}, mutually incomparable maxima, a≥3. No other internal comparisons. For every p_j, t=1, same upper T, actual predecessor set within P exactly {g}, and m_{p_j}≤δ+t=2. If any m≤1 then p_j,j (the focal j) balanced by previous lemma. Otherwise every actual missing-common-L set M_j has size exactly2. Since g<p_j, M_j⊆M_g (any common L predecessor of g would also precede p_j). For g all P other labels comparable (a−1 true successors), so its mandatory degree consumption is i,j,u+Q=3+b; hence |M_g|≤9−(3+b)=6−b=a. This is the true shared missing resource, not a bound on generated covers.

Any two distinct maxima p_h,p_j have same actual strict upper T and identical genuine internal predecessor {g} plus e. Their actual lower differences are exactly M_h\M_j and M_j\M_h (common L supports reversed). If their two-element missing sets intersect, both exclusive differences at most1 and kd certifies these two fixed actual labels balanced. If NO such pair, all a−1 distinct two-element sets M_j are pairwise disjoint, requiring |M_g|≥2(a−1)>a, contradiction. Thus s6 actual P-out-star always supplies a balanced pair in graph. Mirror if Q is actual in-star. This closes genuine small fork/star group shapes that the individual extreme bound did not handle, without any local choice after exterior words. Other P/Q shapes and s<6 not claimed.

## 3. Width/degree-free dominant-floor chain rank sweep

Under the same actual unique-cross + full soft partition graph, SIZE/degree not required for this sublemma. Suppose P is an actual chain p1<…<p_a, a≥2. Fix actual exterior coordinates of L,e,T,u and optionally all other removed labels except P and j. The conditional law of P coordinates and j factors because j incomparable with P and with both soft groups; P incomparable i,u,Q. The actual j floor is max(L,e) and upper cap min(T) (terminal if empty). Every external lower floor of P is at or before that actual j floor (all P after e and above some L, no actual Q predecessors); every P upper cap is exactly that same min(T). All internal P chain inequalities truly retained. If some conditioned exterior state infeasible, ignore its zero original mass.

Let H be the actual number of P names whose coordinates lie below the j lower floor (strict vs weak immaterial). This number can be conditioned on under the ORIGINAL global law together with exterior coordinates; it does not depend on j coordinate. Once H fixed, the remaining a−H P suffix labels lie in the SAME interval as j, with every external lower cutoff already satisfied. Their conditional distribution is uniform ordered a−H order statistics, independent of the uniform j coordinate. Earlier P prefix contributes its true feasible volume, a factor independent of the suffix positions and j. Thus for each fixed actual p_l the exact conditional probability is
 Pr(p_l<j | actual exterior,H) = min{1,(a−l+1)/(a−H+1)}.
This is a true same-law rank formula without choosing a new pair per H; all H averaged with their actual weighted distribution. For 1≤l<a, the formula gives pointwise
 Pr(p_{l+1}<j | ...) ≥ (a−l)/(a−l+1) · Pr(p_l<j | ...).
Indeed either both probabilities unsaturated (equality), or first saturated and second at least that ratio, or both saturated. The ratio≥1/2. Therefore the same inequality between actual global probabilities holds after averaging. Also Pr(p1<j)≥a/(a+1)≥2/3.

Consequently either some actual p_l and j is a balanced pair chosen from these fixed labels by its global probability, OR every p_l precedes j strongly (>2/3). Proof: p1 already at least2/3, if equality balanced; if subsequent first transition to ≤2/3 then adjacent inequality ensures >1/3 (cannot jump to strong opposite). If never such transition all strong before j. Mirror for Q chain versus i gives either some actual balanced fixed pair or entire Q chain strongly AFTER i. This isolates the complementary residual for chain shapes, but does not by itself close the case when all P early/Q late. The point is that arbitrary genuine partial floors cannot produce an interior strong-order jump; no artificial module assumption about their identical lower supports is used.

For a=3, H=0,1,2,3 gives the familiar exact global mixtures for p2: 1/2,2/3,1,1; and p3:1/4,1/3,1/2,1. If p2 strong before j while p3 strong after, those would force P(H≥2)>P(H=0)/2 and simultaneously 2P(H=2)+8P(H=3)<P(H=0), contradiction; the general adjacent-ratio proof is simpler and width-free. No selection of the sign or pair within a conditional chart. No new source count.

---

## 1885 — exact effective nested interval geometry for genuine free-window insertion

Generalizes1865 (common-left prefix) and1881 (slot activation) to *two-sided expanding nested genuine windows*. Fix a complete retained named word. Restore mutually incomparable named labels whose legal insertion windows in that original retained word are contiguous original slots I_i=[ℓ_i,u_i], totally ordered by actual inclusion. Sort in increasing inclusion, I_1⊆...⊆I_n, keeping exact names and original comparison directions. True previous labels lie in new actual window, so exactly b_i=a_i+i−1 possible slots, a_i=u_i−ℓ_i+1; uniform independent choices give original uniform genuine restoration. No width/degree assumption. This requires actual nested legal windows, not just nesting guessed from upper caps when lower releases differ.

Let Φ_i=∏_{k<i}(1+1/b_k), h_i=b_i/Φ_i. At each actual window expansion i−1→i let d_i^−=ℓ_{i−1}−ℓ_i (new original slots on left), d_i^+=u_i−u_{i−1} (new on right). Both nonnegative. Define effective left endpoint g_1=0, g_i=g_{i−1}−d_i^−/Φ_i. Then
h_i−h_{i−1}=(d_i^−+d_i^+)/Φ_i,
so effective real intervals J_i=[g_i,g_i+h_i] are nested exactly in the same orientation: actual left expansion moves effective left boundary d_i^−/Φ_i, actual right expansion moves effective right boundary d_i^+/Φ_i. This is a length-preserving-at-initial-step transformation with new slot scale depending only on real activation time.

For i<j, let R be actual rank of marked i within current legal window, meaning number of legal slots strictly before it. Immediately after restore i this rank uniform1..b_i, mean(b_i+1)/2. Each subsequent real left expansion before step k adds d_k^− to R deterministically (new original slots empty; all previous restored labels in old nested window). Inserting k then increments R with probability R/b_k, multiplying conditional expected rank by(1+1/b_k). Therefore after normalizing by Φ the initial expected marked rank is
((b_i+1)/2)/Φ_{i+1}=h_i/2,
and each actual left expansion adds exactly d_k^−/Φ_k; insertion update itself preserves normalized expectation. Just before restore j,
E[R_i relative J_j]/Φ_j = h_i/2+Σ_{i<k≤j}d_k^−/Φ_k = h_i/2+g_i−g_j.
Probability j precedes i equals expected number of legal slots before i divided by b_j. Consequently exact
P(j before i)= (g_i−g_j+h_i/2)/h_j.
This is precisely the comparison probability for independent uniforms Y_i∼Unif(J_i), Y_j∼Unif(J_j), because J_i⊆J_j and hence Pr(Y_j<Y_i |Y_i)=(Y_i−g_j)/h_j. **All genuine pair margins of a nested free-window restoration simultaneously equal those of uniform real effective nested windows.** It is a pairwise representation only; the actual joint marked-word law retains rank correlations and must use genuine operators for higher events.

Equivalent original-cell picture: each literal original slot cell j activates at first true nested window containing it, step t0(j). Give that cell effective length 1/Φ_{t0(j)}; concatenate cells in genuine retained order, choosing coordinate0 at initial left edge. Effective interval J_i is the union of effective cells active by step i, with total h_i by the exact same activation lengths; the originally active cells have length1. Any fixed retained point whose boundary lies within true I_i then has exact comparison probability against mark i equal to the corresponding effective position's relative length in J_i, since each active elementary cell hit marginal is its effective length divided by h_i (proof as1881, now active set nested on both sides). If retained point outside current actual window, comparison deterministic.

Hence any fixed signed score inequality depending only on pair margins of genuinely nested independent uniform real windows can be transferred to this original discrete poset fiber with the exact effective endpoints and actual completion weight. This offers a concrete bridge from lower-width true slot/rank mechanisms to upper-width Gamma/window comparisons: it does not assume actual discrete joint independence, nor that arbitrary two interval windows are nested, nor that transformed endpoints obey a chosen extra parameter bound without proof. Real width, incomparability degree, and full original no-omission are separately required for a D9 application. Common left expansions zero recovers1865 effective prefix scale; common identical windows all h equal and g equal recover exchangeability. No new historical family/grade count.

---

## True support-rank gap capacity: any actual antichain w≥7 with degree slack≤2 has a balanced pair

Let B be a fixed actual antichain of w≥2 in any finite P. Write L=∪D_P(B), K=∪U_P(B), genuine lower ideal and upper filter, disjoint. Every actual outside coordinate is retained (R neutral allowed and arbitrary). Uniform order-polytope law conditioned on actual outside coordinates gives independent B uniforms on [ℓ_x,t_x], with real width w_x=t_x−ℓ_x and true outside density Π_x w_x. For each support z define actual omitted B names M(z), m(z)=|M(z)| (common support m0). Let r=Δ−w+1≥0 if max incomparability degree Δ is finite. Then each x∈B omits at most r actual distinct support labels across L,K, since its w−1 fellow B incomparable names already use degree; outside neutral incomparables only reduce remaining budget. We first prove a general capacity, then specialize r≤2 under no balanced B pair.

## 1. Exact actual lower/upper rank-gap volume budget
At any actual outside coordinate point of full measure, sort ONLY genuine L support coordinates in descending order z_1>...>z_l (distinct a.e.); use z_{l+1}=0 sentinel, g_j=z_j−z_{j+1} for 1≤j≤l. For x∈B define p_x=min support rank j with z_j's label in D_P(x), or l+1 if D(x) empty. Then ℓ_x=z_{p_x}. The rank is of true support labels, not full exterior coordinate order; neutral labels may lie between ranks. For each fixed integer j≤l, map the actual outside coordinate domain by decreasing the coordinates of the top j genuine L labels ALL by (1−θ)g_j, θ∈(0,1), keep every other actual outside coordinate unchanged. On each genuine lower-support order chart, this is an injective linear map (affine in the sentinel case) and keeps the lower order chart unchanged, since smallest moved coordinate is z_{j+1}+θg_j>z_{j+1}, and within top j ordering unchanged. In lower gap coordinates it scales exactly g_j by θ and keeps all other lower gaps fixed; the ordered coordinates ↔ gaps linear map has determinant absolute1. Thus the true outside Jacobian is θ, independent of j or number of neutral labels. Different original lower-order chart images remain disjoint, so the map is globally injective a.e.

All actual outside order inequalities survive: within L the whole coordinate ordering is unchanged; any true predecessor of a moved L name lies in L because L ideal, and all true successors outside L have their lower predecessor moved earlier, never worse. No neutral coordinate need move and crossing an incomparable neutral name is allowed. K and all upper caps unchanged. If p_x≤j, the actual lower floor decreases by exactly (1−θ)g_j; otherwise unchanged. Hence the actual outside density ratio is Π_{x:p_x≤j}[1+(1−θ)g_j/w_x]. Original denominator ≥ integral on this injective legal image gives
1≥θ E_actual Π_{x:p_x≤j}[1+(1−θ)g_j/w_x]≥θ[1+(1−θ)E_actual(g_j Σ_{x:p_x≤j}1/w_x)].
The finite expectation is ≤(θ^{-1}−1)/(1−θ)=1/θ; let θ↑1. Thus the genuine unit gap capacity is
E_actual[g_j Σ_{x:p_x≤j}1/w_x]≤1.
No differentiation under integral, Gamma reference, or conditioning on neutral order is used. Exact dual for K sorted ascending with final sentinel1: each gap h_j between j-th and j+1-th smallest upper support, raise bottom j by (1−θ)h_j, determinant θ, upper active rank q_x. Then E[h_j Σ_{x:q_x≤j}1/w_x]≤1. If a side has no support labels, its gap sums are empty and sentinel is used. Both capacities preserve true full-law weighting.

## 2. From gap capacity to common-intersection extension odds
Assume all real lower support omission counts ≤q_L and all upper ≤q_U, with q_L+q_U<w (empty side q=0). Let ℓ=max L coordinate (0 if empty), t=min K (1 if empty). These are the true common-intersection endpoints. There is actually a B name supporting both the extreme lower and upper labels (at least w−q_L−q_U>0), hence ℓ<t by true relations (empty sides automatic), so [ℓ,t] lies in every actual B window. Define
α_x=(ℓ−ℓ_x)/w_x, β_x=(t_x−t)/w_x,
the actual conditional probabilities of X_x falling in the left/right extension of this common interval.

For lower gap j let n_j=#B names missing ALL of the top j real lower labels, equivalently p_x>j. Then n_j≤q_L, and n_j=0 for j>r since those x omit j distinct true support labels. Pointwise
Σ_x α_x=Σ_{j=1}^{l}g_j Σ_{x:p_x>j}1/w_x.
At least w−n_j−q_U B names y both have p_y≤j and their actual upper cap equals t (they support the actual minimum-coordinate upper label, or no upper support side). For each such y, w_y=t−ℓ_y≤t−z_j; whereas any x missing top j has w_x=t_x−ℓ_x≥t−z_{j+1}. Thus w_y≤w_x, positive widths. Therefore
g_j Σ_{x:p_x>j}1/w_x ≤ [n_j/(w−n_j−q_U)] g_j Σ_{y:p_y≤j}1/w_y.
If a deterministic true incidence upper bound n_j≤M_j is known, with M_j+q_U<w, the ratio increases in n_j, and unit gap capacity gives
Σ_x E α_x ≤ Σ_{j=1}^{min(r,l)} M_j/(w−M_j−q_U).
Dual upper missing counts N_j and q_L yield Σ E β_x ≤ Σ N_j/(w−N_j−q_L).
In particular simple M_j≤q_L,N_j≤q_U gives the general total extension-odds bound
C:=Σ_x E(α_x+β_x)≤ r(q_L+q_U)/(w−q_L−q_U).
Here M_j may be any actual deterministic bound on common omissions of any j distinct lower supports, not guessed cap profiles; actual support incidence can sharply improve C.

## 3. True fixed adjacent comparison margin
Given actual outside coordinates, each B uniform splits into left extension (prob α_x), common [ℓ,t], right extension (prob β_x). For fixed x,y, to upper-bound true P(x<y|outside), replace X's left extension by an early point −1 and its right extension by a fresh common uniform; leave its common part common. This stochastically shifts X earlier. Replace Y's right extension by late point 2 and left extension by common uniform, shifting Y later. Maintain independent conditional draws (permitted stochastic dominance for independent original X,Y). Then comparison probability exactly 1−(1−α_x)(1−β_y)/2, since whenever neither exceptional atom occurs the two remaining variables are independent identical common uniforms. Hence original conditional margin≤(α_x+β_y)/2. This is an actual one-sided comparison, not an assertion the substituted variables preserve original joint law.

Choose any fixed majority Hamilton path x_1,...,x_w of the original B probabilities (forward≥1/2, ties arbitrary, existence by tournament insertion). Averaging the true conditional upper margin over the full weighted outside law, sum of its w−1 actual forward margins ≤C/2, since each source contributes α at most once and target β at most once. Thus a fixed original adjacent pair has both probabilities≥
1/2−C/[2(w−1)]
(truncate lower bound at0). In particular C≤(w−1)/3 implies an actual balanced pair. This is independent of any induced-poset comparison.

## 4. Independent sparse-row constraints and r≤2 theorem
Assume for contradiction NO balanced pair inside this actual B and actual slack r≤2. Partition each B name's row of omitted partial support labels into lower/upper counts; total≤2. Rows with only lower omissions (including one- or two-element rows) all share identical full U (no upper omissions). If two such rows both omit a given actual lower support, their two missing sets each size≤2 share at least one label, so each directional exclusive lower difference has size≤1. The true dual almost-twin rotation gives balance, contradiction. Explicit rotation reason: with equal full successors and unique exclusive predecessor, dualize the standard swap when exclusive witness not between the two; otherwise cyclically rotate the witness and pair. All true predecessors of witness common by uniqueness, all successors shared. Each direction has at most two preimages in opposite orientation. This applies even if the witness outside B. If no exclusive witness direct swap. Thus at most one pure-lower row omits any fixed lower label. Likewise pure-upper. Among mixed rows there is exactly one lower and one upper omission. If two mixed rows omit same lower label their complete D equal, their upper omission singleton rows differ by at most1 each; true almost-twin gives balance. Hence at most one mixed row omits any fixed lower label, likewise upper. Therefore every lower or upper support label omitted by at most2 actual B names (q_L=q_U=2 safe). Moreover any two distinct lower labels can be simultaneously omitted by at most ONE B name, because any such row must have exactly those two lower omissions, no upper, so two rows identical full D/U and true twins, balanced. Dual upper. Thus actual M_1,N_1≤2; M_2,N_2≤1; no deeper omitted prefix j>2 (r≤2).

For w≥7 we have q_L+q_U≤4<w, so common intersection exists. The general rank-gap estimate now gives
C≤ 4/(w−4)+2/(w−3).
At w=7 the RHS=11/6<2=(w−1)/3; it decreases thereafter while (w−1)/3 increases. Hence fixed majority-path adjacent balance by §3, contradiction.

**Theorem:** Every actual antichain B of size w≥7 in any finite poset with max incomparability degree Δ≤w+1 (equivalently r=Δ−w+1≤2) contains an actual balanced pair. This covers e.g. the high-width Δ9 w8–10 regimes (w9/10 slack≤1), but NO blanket arbitrary-width D9 assertion. No condition on number of neutral outside names, no finite shape enumeration. The numerical thresholds are sufficient, not claimed sharp, and the more general rank-gap bound with actual prefix-missing intersection capacities can strengthen individual true support families.

---

## 1886 — exact laminar free-window geometry: hierarchical effective lengths and all pair margins

Extends1885 from a chain of nested windows to a genuine laminar family of actual legal slot intervals. Fix complete true retained named word, elementary original slots j with their fixed retained point/sentinel boundaries. All restored names mutually incomparable; their actual legal windows in this original word are contiguous slot sets I. Assume laminar: any two actual slot sets are disjoint or one contains the other (equal allowed). Disjoint means no common slot, not merely distinct endpoints. Sort restoration names bottom-up by actual window inclusion (any order among disjoint windows/equal-window names). Then every earlier name's own window either is contained in current I or disjoint; its inserted label accordingly adds exactly one legal slot inside I or none. Hence genuine current b_i=|I_i|+#previous names whose own window subset I_i, deterministic. Uniform independent legal insertion choices give actual uniform restorations; all same-slot true orders preserved. No width or incomparability bound.

## Effective final cell weights and window tree
At insertion i every original cell j∈I_i has current actual slot count R_j and hit probability R_j/b_i, so E R_j multiplied by1+1/b_i; cells outside unchanged. Starting one slot each, define exact effective final cell length
ω_j=∏_{i: j∈I_i}(1+1/b_i).
Concatenate these positive cell lengths in original retained order to form a genuine effective line, and let J_I be the effective interval composed of cells j∈I. This is a deterministic effective geometry from actual window relations and genuine legal-choice multiplicities.

For each unique window node I in the laminar containment forest, let m_I=#actual restored names with this exact window and N_I=#actual restored names in its full subtree including equal-window group. Let a_I=|I|. Before its own m_I names, every strict descendant restored, all disjoint branches irrelevant inside I, so consecutive denominators a_I+N_I−m_I,...,a_I+N_I−1. Hence their common expected cell multiplier is
F_I=(a_I+N_I)/(a_I+N_I−m_I).
All cells j have ω_j=∏_{nodes I containing j}F_I. This formula is independent of ordering of disjoint branches or equal names (each product telescopes). Total effective length of window I is
|J_I|=(a_I+N_I)∏_{strict ancestor node K⊃I}F_K:
after own group, total actual slots within I exactly a_I+N_I; each later ancestor group uniformly multiplies expected count across its whole contained I. This is a genuine hierarchical scale tree, not a chainification of actual partial relations.

## Exact simultaneous pairwise independent-uniform representation
For an actual restored label i, its cell probabilities at restore are E current R_j / b_i for j∈I_i. All future labels affecting I_i are equal-window or strict ancestors (other future windows disjoint), and thus multiply all its cell expectations by the same positive scalar. Hence these ratios exactly ω_j/|J_{I_i}|. Comparisons with every retained point equal comparisons of an independent uniform point in its effective interval against that retained point's effective coordinate (inside/outside determined by original fixed cell boundaries).

For two labels i,j restored in that inclusion order:
* disjoint actual windows: their comparison is deterministic by genuine original left/right order, as also for disjoint effective intervals;
* nested I_i⊆I_j: at insertion i its rank within its own actual window uniform1..b_i, and total slots just after insertion b_i+1, so expected rank before i is exactly half current total. Any later insertion affecting I_i must have a window containing all of I_i; its probability of landing inside the region of I_i before i is rank/b_k, and inside I_i is total/b_k. Both expected sizes multiply by the same factor1+1/b_k. Thus half-total relation persists until insertion j. Disjoint later insertions cannot change the internal region. In I_j, all actual cells to left of I_i precede i, right cells follow. Hence expected number of slots before i inside I_j immediately before j equals expected count of I_j's cells left of I_i plus half expected total of I_i. Divide by deterministic b_j. All future insertions affecting I_j uniformly multiply its expected cell sizes, so these ratios are precisely final effective lengths. Thus
P(j before i) = (effective left offset of J_{I_i} inside J_{I_j} + |J_{I_i}|/2)/|J_{I_j}|.
This is exactly comparison probability of independent uniforms on the two nested effective intervals. If equal windows, offset0, ratio1/2.

Therefore all pairwise comparison margins among restored labels and retained marks simultaneously equal those of independent uniform points on these real effective laminar intervals and deterministic retained coordinates. It is only a pairwise representation: actual joint label orders generally correlated; no independent real uniforms for conjunctions. Any fixed score inequality depending solely on pair margins and genuinely valid for the resulting laminar effective geometry transfers under actual true completion weights. Real extra parameter conditions must be checked in this effective tree; no arbitrary crossing windows, no internal restored poset relation, no width/incomparability claims.

For exact joint named-probe events, the elementary-cell operators in1881 also extend: at step i active set is actual I_i (not necessarily increasing globally), deterministic b_i from laminar restoration; unforced rising multiplier 1+Σ_{cell∈I_i}m_cell/b_i, restricted target sum of raising operators over its actual legal cells. No need pretend globally nested activation when disjoint branches exist. This laminar effective tree provides a sharper explicit bridge from discrete fixed-rank paths to real nested/disjoint Gamma-style window comparison mechanisms, no source-family or historical grade count.

---

## 1887 — genuine nested-anchor-chain probes: explicit Δ/number threshold and balanced pair recurrence

Concrete full-poset application of1885. Let retained named points form one actual chain of d elements. Outside it take q≥2 genuinely mutually incomparable named probes. Each probe has actual chain lower and upper sets defining one legal insertion interval of the chain's d+1 slots, and assume these actual intervals form a nested chain by inclusion. No other relations/points. This is an actual poset family whenever the declared probe antichain and nested windows are genuine; in particular no probe comparison forced via anchor chain. True retained chain has a unique complete word and every probe has only lower/upper chain constraints. Let original window sizes in inclusion order a_1≤...≤a_q. A probe is incomparable with exactly a_i−1 chain anchors (between its last strict lower and first strict upper, including missing endpoints as sentinels), plus q−1 other probes. Thus its actual incomparability degree is a_i+q−2. If maximum Δ then a_q≤Δ−q+2.

By1885 their effective nested uniform intervals have lengths h_i, with
h_{i+1}/h_i=(a_{i+1}+i)/(a_i+i).
For two nested effective uniforms the reverse probability lies between h_i/(2h_{i+1}) and 1−h_i/(2h_{i+1}) regardless of actual left/right offset. Therefore any adjacent pair with 3(a_i+i)≥2(a_{i+1}+i) is a genuine balanced pair in the original full uniform extension law. This is a fixed pair selected from actual whole-poset nested window data, not per-fiber selection (retained chain unique). Equal actual size among adjacent windows gives actual equal windows, hence probability exactly1/2.

## Universal degree/probe-count threshold
Suppose no balanced pair. Every adjacent comparison fails the sufficient length-ratio gate, thus strict
2a_{i+1}>3a_i+i,
equivalently integer a_{i+1}≥floor((3a_i+i)/2)+1.
Starting a_1≥1, define explicit monotone recurrence M_1=1, M_{i+1}=floor((3M_i+i)/2)+1. Then a_q≥M_q necessarily, while actual Δ gives a_q≤Δ−q+2. Thus any such genuine poset is balanced whenever
Δ < M_q+q−2.
Initial M_q=1,3,6,11,19,32,... (check: M2=floor4/2+1=3, M3=floor11/2+1=6, M4=floor21/2+1=11, M5=floor37/2+1=19, M6=floor62/2+1=32).
In particular **any actual chain + at least four nested genuine mutually incomparable probes, Δ≤10, has a balanced pair**: q4 threshold M4+2=13 (indeed covers Δ≤12), and higher q threshold only increases. For Δ≤9 this also covers q≥4; for q3 gives Δ<7 (≤6). This is a specific full actual poset family, not a new source-key claim or arbitrary broad width statement. It applies to changing both true lower and upper releases under nested intervals, independent of chain length (which can be arbitrarily extended by common comparable tails).

An alternative simpler gate if all windows distinct: a_i≥i, so final adjacent pair h_{q−1}/h_q≥(2q−2)/(Δ+1), giving Δ≤3q−4. The recurrence is stronger by accumulating genuine necessary strict gaps. It embodies the user's parameter-complement principle: if one adjacent interval ratio fails, it forces the next true cap to grow by enough that eventual Δ budget is violated. Offset positions can strengthen the actual balanced result further, but never weaken this uniform ratio condition.

## Laminar extension local sufficient gate
For an actual laminar-window restoration as1886, any two named probes with nested distinct actual windows I⊂J have effective interval length ratio
|J_eff(I)|/|J_eff(J)|=(a_I+N_I)·∏_{I⊂K⊆J}F_K/(a_J+N_J) ≥ (a_I+N_I)/(a_J+N_J−m_J),
since F_J cancels the top denominator and intermediate positive factors ≥1. Thus 3(a_I+N_I)≥2(a_J+N_J−m_J) guarantees balanced pair in that true restoration fiber. To infer a whole original poset balanced pair when retained word varies, must choose the same actual pair names before fibers and prove this or another compatible directional interval bound in every genuine fiber (then weight by true completion counts). Cannot use laminarity in only some fibers to choose their own balanced pairs. If retained word unique (actual chain), the full-poset conclusion immediate; but disjoint genuine free probe windows along a true anchor chain would force comparability through an anchor, so mutually incomparable probes there are necessarily overlapping (laminar means nested). No false disjoint-coordinate poset family claimed. No existing historical scope/count changed.

---

## 1205kt — unique-cross true two-chain soft partition: rank sweep OR actual central-window balance

This theorem resolves the chain/chain residual of 1205ks under its actual single-cross full soft partition guard. It is width- and degree-independent once that guard holds.

Fix actual incomparable i,j with full true support sets
 D(i)=L, D(j)=L∪{e}, U(j)=T, U(i)=T∪{u}, e||u,
and all other labels S incomparable to both. Assume the actual S is a full partition P⊔Q, P and Q true mutually incomparable induced chains (of lengths a,b≥1). Every P label follows e and precedes all T; every Q label precedes u and follows all L. Other true cross supports are arbitrary consistent with these actual sets: P may have any true predecessors in L, Q any true successors in T; e may have any true predecessor subset of L, u any true successor subset of T. There are no additional labels. These guards follow the earlier soft graph family when both soft groups are chains. They are not asserted for arbitrary posets.

**Theorem.** If a,b≥1 and at least one is ≥2, there is a balanced pair. More precisely, either some fixed actual chain member p_l and j are balanced, or i and some actual q_l balanced, or the original fixed i,j are balanced. No width/degree cap needed. The proof determines pair options using full actual probabilities, not by conditional word. In particular, the actual S6 D9 chain/chain cases 2/4,3/3,4/2 under the earlier graph guard all close. The case a=b=1 is not asserted by this inequality; size-zero groups likewise outside scope.

## 1. Conditional genuine component factorization

Condition on the actual continuous coordinates of EVERY L,T label in the uniform order-polytope model of the full poset, respecting their entire induced relations, with their true original marginal distribution. Let l=max coordinate of L, t=min coordinate of T, sentinels l=0 if L empty, t=1 if T empty. All L<T by actual transitivity through either focal root, so l<t a.e. (nondegenerate positive feasible states). No assumption of uniformly weighted exterior words; we use the original conditional density and later average.

Given these actual fixed coordinates, the remaining labels separate into two independent feasible-domain factors
 C_left={e,j}∪P, C_right={u,i}∪Q.
Every cross pair is actually incomparable: i,j incomparable; e||i,u; e||Q since e<q<u or q<e<j impossible; u||P by mirror; P||Q and both spectator groups incomparable i,j. Also j||u by the true cross support, i||e. All actual external constraints on these remaining labels have endpoints among the fixed L,T, so no other joint constraint links the two factors. Thus the order-polytope conditional density is product of their two actual uniform feasible-region laws. This independence is a genuine actual graph conditional factorization, not an induced-subposet probability substitution. All actual partial L/T supports remain through their component factors.

## 2. Rank-sweep alternative (same original H distribution)

Use the independently accepted ks chain sweep. For P vs j, conditional additionally on the number H of true P names below j's lower floor max(l,e) (and actual lower/upper relevant coordinates), the remaining a−H P ordered coordinates and j are uniform in the same interval (all lower floors of P already passed, shared upper t). Thus the exact conditional probability for each fixed chain label p_r is min{1,(a−r+1)/(a−H+1)}. Under the SAME original H/exterior law, neighboring global probabilities satisfy P(p_{r+1}<j)≥(a−r)/(a−r+1) P(p_r<j)≥(1/2)P(p_r<j). The initial probability P(p_1<j)≥a/(a+1)≥1/2. If no chain member balanced with j, p1 must strongly precede j (its probability cannot be <1/3); then the adjacent inequality prevents a jump to below1/3. Hence in that case EVERY P member, especially its actual last p_a, strongly precedes j. Mirror for Q and i: if no such balanced pair, i strongly precedes every Q member, especially actual first q_1. This argument works also a=1 or b=1; there the single probability is already ≥1/2 in the corresponding direction.

Assume neither chain supplies any balanced pair, so true unconditional P(p_a<j)>2/3 and P(i<q_1)>2/3. We now prove i,j themselves balanced.

## 3. True component tail distributions and strong-order budget

For the conditioned L,T coordinates let
 q_L(exterior)=Pr(e>l | exterior), q_R(exterior)=Pr(u<t | exterior).
These are genuine component probabilities. Define normalized random tails
 A=(e−l)_+/(t−l), B=(t−u)_+/(t−l).
Actual e<t always via e<j<T (sentinel harmless), actual u>l via L<i<u. Thus A,B∈[0,1] a.e.

On event e>l all L predecessors of e and P are already satisfied, because all L coordinates≤l<e. Every P upper cutoff is t, and j shares same interval [e,t]. Conditional on such actual e coordinate, a P-chain plus independent j yields Pr(p_a<j | e,exterior)=1/(a+1), by the uniform insertion ranks of j among a+1 coordinates. The full left-component density of e within e>l is proportional to the EXACT feasible volume of P,j, namely (t−e)^{a+1}/a! (no other constraints survive after e above l). Therefore conditional on exterior and e>l, A~Beta(1,a+2), and E[A | exterior,e>l]=1/(a+3). If q_L=0 the unconditional factor is zero, no undefined conditioning required.

Similarly on event u<t all T successor bounds of u and Q satisfied; both i and Q share true interval [l,u]. Hence Pr(i<q_1 | u,exterior)=1/(b+1), and the true right-component u density there proportional to (u−l)^{b+1}/b!, giving B~Beta(1,b+2) and E[B | exterior,u<t]=1/(b+3).

Let Q_L=Pr(e>l), Q_R=Pr(u<t) under full original law. Since probabilities in the other event are at most1,
 Pr(p_a<j) ≤1−Q_L+Q_L/(a+1)=1−a Q_L/(a+1),
 Pr(i<q_1) ≤1−Q_R+Q_R/(b+1)=1−b Q_R/(b+1).
Their hypothesized strict strength forces
 Q_L<(a+1)/(3a), Q_R<(b+1)/(3b).
Exact actual tail means therefore satisfy
 E[A]=Q_L/(a+3)<α:=(a+1)/(3a(a+3)),
 E[B]=Q_R/(b+3)<β:=(b+1)/(3b(b+3)).
Moreover the same genuine conditional component independence in §1 applies to A,B, not their unconditional distributions. Thus E[AB | exterior]=q_L(exterior)q_R(exterior)/[(a+3)(b+3)], and averaging yields
 E[AB]≤min(E[A]/(b+3), E[B]/(a+3)).
This retains arbitrary dependence through true exterior weights, never assumes global independence or multiplies unconditional tail means.

## 4. The original fixed focal pair is balanced

Given actual e,u,L,T coordinates, the focal i is uniform on [l,min(t,u)], j uniform on [max(l,e),t], independent of each other given these and all spectator coordinates, since i,j incomparable each other and with S. Their actual density is legitimate from the full order polytope; their own volume factors were retained in the component derivation. Normalize common [l,t] to [0,1]. The intervals become [0,1−B] and [A,1]. Hence fixed signed skew m=2Pr(i<j | coordinates)−1 is always nonnegative. If A+B≥1, windows disjoint or contact, m=1. If A+B<1, the reverse-order triangle gives exact
 m=1−(1−A−B)^2/[(1−A)(1−B)]
   =A+B+AB(1−A−B)/(1−A−B+AB)
   ≤A+B+AB.
The same upper holds if disjoint because A+B≥1. All endpoint zero-length exceptions are original measure-zero and can be ignored.

Therefore whole original fixed-pair skew satisfies
 0≤2Pr(i<j)−1 = E_original[m]
 < α+β+min(α/(b+3),β/(a+3)).
For a,b≥2, each α,β≤1/10 (function decreases with integer a≥1; simple clearing denominator), and min term≤1/50, so bound≤11/50<1/3. If a=1,b≥2, α=1/6,β≤1/10, min term≤β/(a+3)≤1/40; total≤7/24<1/3, mirror likewise. Thus i,j balanced (indeed strict middle on upper side; lower side already ≥1/2). This completes the fixed-pair OR. The degree budget and actual S counts did not enter the proof once the real unique-cross+full chain/chain soft graph supports were given.

At a=b=1 the corresponding coarse bound is 3/8>1/3, and this proof does not claim that case. Even exact conditional both-tail integration need not make THIS bound enough (independent Beta(1,3) active tails can have skew mean21/40), so another degree/support guard or improved true exterior correlation is needed. The current D9 s≤6 chain/chain cases with both groups at least2 are all covered by the theorem, conditional on the actual full soft/unique-cross graph; no full-width D9 assertion or new source count.


---

## 1205ku — exact conditional fork obstruction to extending the chain-rank sweep

This is a limitation of a tempting CONDITIONAL extension of 1205ks/kt, not a full-poset counterexample. The chain/chain theorem 1205kt is unaffected.

Consider actual P in-fork p,q<r (p,q incomparable), all before common top cutoff t. The actual fixed independent root j has lower floor l and upper t; every P member's external floor is ≤l, as in the dominant-floor setting. Normalize l=0,t=1. Fix true partial floors for p,q as −3/5,−1/10 respectively. r has no further floor beyond following p,q. These can occur in a genuine actual conditional model: e coordinate−3/5, one common lower f1 coordinate−1/10, another common lower f2 coordinate0; e incomparable f1,f2; p follows e only, q follows e and f1, r follows both, j follows e,f1,f2; all below common first upper. For example attach the other unique-cross component on the other side from 1205ks/kt without altering these true conditional P,j constraints. Normalized coordinates merely describe an interior positive-volume set of actual exterior coordinates, not arbitrary fake support. Near these values strict continuity persists.

Given r-coordinate R∈[−1/10,1], actual p and q independent uniform on [−3/5,R],[−1/10,R], and j independent uniform [0,1]. Conditional r density proportional to (R+3/5)(R+1/10), the exact P subtree volume. Its normalization integral is D=4477/6000.

Exact induced conditional probabilities:
- Pr(p<q)=1−[∫_{−1/10}^1 (R+1/10)^2 dR]/(2D) =3146/4477.
- Pr(q<j) numerator =∫_{−1/10}^0 (R+3/5)(R+1/10)dR +∫_0^1 (R+3/5)(1/10+R−R²/2)dR =17/6000+311/600=3127/6000, so ratio3127/4477.
- Pr(j<r) numerator=∫_0^1 R(R+3/5)(R+1/10)dR=3080/6000, so ratio3080/4477.
All three exceed2/3 (3 numerators >8954). Consequently the conditional order p→q→j→r can have all three cited strong comparison probabilities simultaneously, with true actual lower supports and common upper. The fact that all P floors are dominated by j floor, plus P an in-fork, does NOT by itself give a no-jump rank sweep as in the chain case. One must use true exterior averaging, support difference/degree constraints or another comparison. Indeed the fixed p,q,j,r conditional law differs from the original full extension law; nothing here says those global comparisons are strong or that other balanced pairs do not exist. No new count.

---

## 1888 — genuine D10 seven-probe equal-lower antichain: all-pair effective logarithmic capacity

A full arbitrary-width application, not a historical K7 source count. Let finite poset P have max actual incomparability degree≤10. Suppose it contains seven fixed named mutually incomparable labels with the same actual strict lower set D(x)=D for all seven. Then some two of these seven form a balanced pair under original uniform linear extensions. If more than seven, preselect any seven. Dual statement for identical actual strict upper sets. No claim of novelty relative to known antichain stability theorems; proof here derives from exact effective-prefix rank geometry1865 rather than old finite sign tables.

## Actual common-law reduction and fixed score
If D nonempty, stop each original linear extension immediately after last actual D element (if empty, start). None of the seven has appeared; conditioning on each complete actual stopping prefix leaves uniform extensions of true residual induced poset, with all seven now minimal. Sum later with exact original completion multiplicities. Freeze any genuine retained residual word deleting the seven. Each of these minimal labels has actual legal prefix cap a_i, equal to first actual exterior successor slot (or all slots if none). Every actual retained label before that successor is incomparable with it in the residual—and in original P, since all its original lower set already stopped—and the six other probes are distinct actual incomparables. Thus each real cap is an integer 1≤a_i≤10−6+1=5. This holds in every true residual word, without assuming the numerical cap order of names fixed across words.

If no balanced pair among these seven, orient each pair by its original strong probability >2/3. This gives one fixed total order on the seven: if x→y and y→z strongly, then P(x<z)≥P(x<y)+P(y<z)−1>1/3, so under no balanced pair it must be >2/3 (transitive). Define one fixed score J by summing S_uv=3·1(u<v)−2 over ALL 21 declared strong ordered pairs. Thus original expected J>0.

In each frozen true word, sort numerical caps a_1≤...≤a_7 (not score names). By1865 all pair margins match independent real uniforms with effective lengths h increasing, h_{k+1}/h_k=(a_{k+1}+k)/(a_k+k). For any fixed orientation, total signed pair margin m_uv=2P(u<v)−1 is bounded above by sum of absolute magnitudes over all pairs, which equals the sorted numerical sum
M=Σ_{i<j}(1−h_i/h_j).
No comparison choices per fiber: this is an upper bound on the sum of the same 21 original fixed directions. We prove M<7 uniformly over actual caps.

## Exact analytic logarithmic bound
Let L=Σ_{i<j}log(h_j/h_i). Telescoping all pair distances gives
L=Σ_{k=1}^6 k(7−k) log[(a_{k+1}+k)/(a_k+k)].
Decompose each real integer cap increment into unit steps r=a_k+1,...,a_{k+1}. Since cap order nondecreasing, each potential r∈{2,3,4,5} occurs at most once; no extra finite sign controls. Put c=r−1/2. With z=1/[2(r+k−1/2)]≤1/5, ordinary log series gives
log[(r+k)/(r+k−1)]=2 atanh(z)≤2z[1+z²/(3(1−z²))]≤(73/72)/(k+c).
For real k≥0, AMGM
k(7−k)/(k+c)=7+2c−[(k+c)+c(c+7)/(k+c)]≤7+2c−2√(c(c+7)).
Therefore
L ≤(73/72)(52−√51−√95−√147−√207) < 19 log(19/12).
For exact rational separation, by squaring positive rationals we have √51>7.1414, √95>9.7467, √147>12.1243, √207>14.3874 (finite decimals exact rationals; check each square less than radicand). Hence first expression <(73/72)·8.6002 < 8.720. On other side log(19/12)=2 atanh(7/31)>2[(7/31)+(7/31)^3/3], and 19 times this rational >8.726. All numeric thresholds follow from stated rational inequalities, not finite cap-vector evaluation.

Seven integer caps take at most five values, so at least two unordered pairs have equal cap and equal effective length (sum binom(m,2)≥Σ(m−1)≥2). Thus at most19 positive log distances among21 pairs. Pad the positive distances by zeros to19. Concavity of f(x)=1−e^{−x}, x≥0, gives
M≤19[1−exp(−L/19)]<19[1−12/19]=7.
Each pair score expectation equals (3m_uv−1)/2. Therefore E[J | true word]≤(3M−21)/2<0, uniformly on actual real caps, despite conditional numeric name order varying. Summing actual true words and stopping-prefix masses yields global E J<0, contradiction.

This theorem is insensitive to width, chain/antichain geometry of the retained remainder, or support overlap among other points. Only the true common strict lower set, original incomparability degree bound, and seven fixed probe labels are required. Mechanism complementarity: seven labels consume six degree units so each true cap has at most five integer levels; enough equal effective lengths remove two terms from the concavity bound, exactly closing the remaining logarithmic capacity. The all-pairs fixed original score avoids picking a convenient conditional balanced pair.

General variable form: for q fixed actual probes with common lower set and Δ degree, A=Δ−q+2 true cap level bound, at least Z=max(0,q−A) equal-length unordered pairs (stronger balanced occupancy count possible). Let N=q(q−1)/2−Z. Then same proof gives M≤N[1−exp(−Lcap/N)] with
Lcap≤Σ_{r=2}^A (1+1/[3((2r+1)^2−1)])·[q+2r−1−2√((r−1/2)(r−1/2+q))],
using continuous AMGM per unit cap change and sharp r-specific atanh bound. Whenever this < q(q−1)/6, a genuine balanced pair exists among the fixed q. This is a width-free degree/probe-count structural sufficient inequality; no arbitrary cap profiles or source counts. If N=0, all pairs equal effective lengths, trivial. It is not asserted sharp.

---

## Coupled true rank-gap identity: improves slack≤2 to w≥6

Use the exact full outside-law support gap capacities of1873; restate the essential guards. For actual B antichain of size w, let real lower/upper supports L,K, outside density Π true widths w_x. Suppose maximum actual omitted B count per lower/upper support is q_L,q_U, with q_L+q_U<w. Then every actual outside chart has a true positive common window [ℓ,t], ℓ=max L (0 sentinel), t=min K (1 sentinel), since a B label supports both extremal witnesses. Put W0=t−ℓ>0, e_x=(ℓ−ℓ_x)+(t_x−t)≥0, w_x=W0+e_x. All actual comparisons and exterior coordinates retained. For every lower support gap g_j of1873, n_j=number B names missing all top j actual lower labels. Define
S_j = g_j Σ_{x: supports at least one of top j} 1/w_x,
R_j = g_j Σ_{x: misses all top j} 1/w_x.
Use exactly the dual upper gap interpretation for upper j; now let j range over BOTH actual side gap lists. The true piecewise top-group shift of1873 (preserving actual lower/upper ordering, injective outside domain, one gap scaled θ with determinantθ) gives E_actual S_j≤1 for each fixed real gap index. No statement S_j≤1 pointwise. All n_j,R_j are true chart variables; there is no assumption they are independent.

For deterministic actual incidence bounds n_j≤M_j (lower/upper respective lists), set M_sum=Σ_j M_j, q_max=max(q_L,q_U). If every antichain member omits at most r outside supports the n_j vanish for j>r on either side, so only those finitely many fixed gap indexes enter. Define total chart extension odds
C_chart=Σ_x e_x/w_x, so C_chart=Σ_j R_j.
And exact
Σ_j n_j g_j = Σ_x e_x,
Σ_x 1/w_x = (w−C_chart)/W0,
S_j+R_j = g_j Σ_x 1/w_x.
Combining,
Σ_j n_j(S_j+R_j) = (w−C_chart) Σ_x e_x/W0.
Now f(s)=s/(1+s) concave increasing, and C_chart=Σ f(e_x/W0). Jensen gives C_chart ≤w f[(Σ e_x/W0)/w], equivalently (w−C_chart) Σ e_x/W0 ≥w C_chart (since C_chart<w as W0>0). Meanwhile Σ n_j R_j≤q_max Σ R_j=q_max C_chart. Subtraction gives a single pointwise identity-derived inequality
Σ_j n_j S_j ≥ (w−q_max) C_chart.
Averaging under genuine original outside law, n_j≤M_j and S_j≥0, E S_j≤1, hence
E C_chart ≤ M_sum/(w−q_max).
This improves the earlier per-gap support/missing-ratio bound and requires no conditioning independence between gap rank and omission counts.

For completeness, the previous comparison argument1873 decomposes each actual conditional uniform B coordinate into left extension, common window, right extension. Left/right masses α_x=(ℓ−ℓ_x)/w_x, β_x=(t_x−t)/w_x. To upper-bound P(x<y |outside), move x-left to −1 and x-right to common uniform, move y-right to 2 and y-left to common uniform (stochastic monotonicity with conditionally independent draws). Margin ≤(α_x+β_y)/2. Choose a fixed actual majority Hamilton path in B (forward probabilities≥1/2). Summing forward margins ≤E C_chart/2 because sources/targets distinct. Therefore some fixed B pair has reverse probability at least
max(0,1/2−M_sum/[2(w−q_max)(w−1)]).
So M_sum/(w−q_max)≤(w−1)/3 suffices for an actual balanced pair.

## Slack≤2, w≥6 (full conditional theorem)
Suppose no balanced pair inside actual B, w≥6 and Δ≤w+1. Then r=Δ−w+1≤2, as before. The independent true sparse-row packing proof in1873 gives q_L,q_U≤2: each real lower label omitted by at most one pure-lower row and at most one mixed row (otherwise full same-side support and at most one exclusive each direction gives balanced actual rotation); dual. Any two distinct lower labels simultaneously omitted by at most1 B name (would otherwise be two identical full pure-lower supports, genuine twins); dual. Thus real deterministic gap bounds M_1≤2,M_2≤1 lower and upper, all others zero; M_sum≤6, q_max≤2. As w≥6>4≥q_L+q_U the real common intersection is positive. The coupled bound gives E C_chart≤6/(w−2)≤1.5 when w=6, decreasing thereafter, while (w−1)/3≥5/3. Contradiction. Hence EVERY such actual antichain w≥6, Δ≤w+1 contains a balanced pair, strictly from full original structure. No w5 claim; no classification scan. In addition to D9 high-width examples, this applies e.g. w6 Δ≤7.

## Optional sharpenings of the same real capacities
Individual-gap Jensen refinement: with O=w−M_j−q_U≥1 and ordinary upper-supported among lower-top supporters, each missing x has width≥each such y width +g_j. Thus g_j/w_x≤f(g_j/w_y); average y and use concavity of f to bound R_j≤M_j f(S_j/O), then actual E S_j≤1 gives E R_j≤M_j/(w−M_j−q_U+1). Dual. This is a useful alternative with asymmetric q sides; take min of total such bound and coupled identity. It is not by itself enough for w6 with both q=2 (bound11/6>5/3).

Stronger coupled nonlinear bound: at most Q=q_L+q_U<w names have positive e_x in any actual chart, since active extreme witnesses are omitted by at most those counts (overlap may reduce). If Q=0 then all e_x=0. Else Jensen over at most Q positive ratios (pad zeros to Q) gives Σ e_x/W0≥Q C_chart/(Q−C_chart), C_chart<Q. Then
Σ n_j S_j ≥ (w−q_max) C_chart + (w−Q) C_chart²/(Q−C_chart).
The right function is increasing convex for 0≤C<Q (derivative positive, second derivative of C²/(Q−C) positive). Averaging and Jensen under true full law yields
M_sum ≥ (w−q_max) Cbar + (w−Q) Cbar²/(Q−Cbar), Cbar=E C_chart.
If Cbar=Q would contradict finite M_sum (and actually C_chart<Q a.e. gives Cbar<Q). This is a scalar analytic tighter certificate in actual support regimes. For example it can replace the simpler M_sum/(w−q_max) condition, but no new small-width universal theorem asserted here.

---

## 1205kv — general nonempty full soft partition via actual active-tail symmetry

This extends 1205kt from chains to arbitrary internal spectator groups. No degree or width bound is required once the actual graph guard holds.

Fix genuine incomparable i,j with full support sets
 D(i)=L, D(j)=L∪{e}, U(j)=T, U(i)=T∪{u}, e||u.
Let S be the other names incomparable with both. Assume real full partition S=P⊔Q with P,Q truly mutually incomparable, every P label following e and preceding all T, every Q label preceding u and following all L. P,Q arbitrary induced partial orders. All actual other supports retained, i.e. P may have arbitrary true predecessors in L, Q arbitrary successors in T, e any actual predecessors in L, u any successors in T. Let a=|P|,b=|Q|.

**Theorem:** if both groups nonempty and a+b≥3, the whole actual poset has a balanced pair, regardless of internal P/Q orders and without Δ or width restriction. More concretely, assuming no other fixed balanced pair, i,j themselves have skew <1/3. Empty groups and a=b=1 are excluded. Therefore all real S6 nonempty/full soft splits of the single-cross graph are covered, not merely chains. Does not assert every nonordinal graph is of this form.

## Actual conditional laws and active tail means, arbitrary internal order

Condition on true coordinates of every L,T label in original order-polytope model (full actual weight). Let l=max L,t=min T (sentinels0,1); true L<T, l<t a.e. Components {e,j}∪P and {u,i}∪Q entirely mutually incomparable, as rigorously checked in kt, so their actual feasible region factors given all L,T coordinates. This is an exact conditional independence, not a substituted induced-subposet distribution. All true partial L/T supports remain.

With A=(e−l)_+/(t−l), B=(t−u)_+/(t−l), Q_L=Pr_original(e>l), Q_R=Pr_original(u<t), the exact active angle identities remain valid for arbitrary P/Q orders:
 E[A]=Q_L/(a+3), E[B]=Q_R/(b+3),
 E[AB]≤min(E[A]/(b+3), E[B]/(a+3)).
Proof: when e>l, every actual L lower support of P already satisfied, and all P share window [e,t]. Its actual uniform order-polytope volume is e(P)(t−e)^a/a!, with e(P) the true internal extension count. j independent uniform on this same interval, factor t−e. e's own fixed earlier L floors satisfied and upper t, so conditional active e density ∝(t−e)^{a+1}, giving Beta(1,a+2) for A. The internal extension count is a true constant, not an independence assumption among P labels. Mirror u<t. Left and right active variables independent conditional fixed exterior as genuine component factorization, so E[AB] exact product of conditional active frequencies divided by(a+3)(b+3); since each frequency≤1, derive stated upper without global independence. All zero event states ignored or contribute zero. Also actual i,j conditional windows normalize to [0,1−B] and[A,1], with skew nonnegative ≤A+B+AB, exactly kt; disjoint case gives 1≤A+B. Hence global fixed-pair skew is bounded by the sum of these three true expectations.

## Active-tail bound from a fixed small group comparison

Assume no balanced pair in the original full poset. For any one fixed incomparable pair with conditional probability ≤2/3 in BOTH directions on an active event, its unconditional true strong direction may be either, but is fixed globally; a sharper conditional probability ≤1/2 in the actual chosen strong direction forces P(active)<2/3 by
 Pr(strong event)≤(1/2) P(active)+1−P(active),
 and strict >2/3. We obtain the following uniform actual tail bound
 τ(a)=2/[3(a+3)] for a=1,2,3,
 τ(a)=1/(a+3) for a≥4,
 such that E[A]<τ(a) when a≤3, and ≤τ(a) otherwise. Right mirror for E[B].

For a=1, the sole label p has actual lower floor≤j floor, same upper t. Given e and exterior, both p,j independent uniforms with this nesting, so Pr(p<j)≥1/2 globally; under no balance its fixed strong direction must p→j. When e>l the floors coincide, conditional probability exactly1/2. Thus Q_L<2/3.

For a=2 or3, if P is a chain, the kt fixed-rank sweep under no balance forces last p_a→j strongly. On active e>l its exact probability1/(a+1), so Q_L<(a+1)/(3a)≤2/3. If P is not a chain, the following complete small internal structural OR is elementary:
- Two labels incomparable, or three-label antichain, or three-label fork/in-fork: choose a fixed actual incomparable pair exchanged by a true automorphism of the INDUCED P (for fork its two symmetric leaves; for in-fork its two symmetric branches). During active event the genuine conditional P law is uniform over its internal extensions, all its external supports already satisfied, so this fixed pair has probability1/2 in either direction there. NOT a claim of global symmetry of their actual exterior supports. Under no balance its actual global strong direction, whichever it is, implies Q_L<2/3 by the same inequality.
- Three labels with exactly one comparable pair and an isolated label p: p is incomparable with both other P labels, so condition on e/exterior and those labels, p and j are independent uniforms with p lower floor≤j lower floor and shared upper t. Thus fixed p→j under no balance, and when e>l the conditional probability exactly1/2, again Q_L<2/3.
These exhaust nonchain posets of size2 or3: 0 edges antichain, one edge+isolate, two comparable edges share one source/sink (fork/in-fork), or total chain with transitive third edge. No native exterior/shape sign computation. For a≥4 use Q_L≤1 directly; no internal balanced-pair theorem invoked. The right-side argument mirrors all actual conditional statements.

## Final arithmetic OR

Let a≤b by symmetry for bounding. With no balanced pair, the global focal skew is nonnegative and ≤τ(a)+τ(b)+min(τ(a)/(b+3),τ(b)/(a+3)), strict in contributions from either small group a≤3 or b≤3.
- a=1,b=2: 1/6+2/15+1/30=1/3, actual STRICT smaller.
- a=1,b=3: 1/6+1/9+1/36=11/36<1/3.
- a=1,b≥4: 1/6+1/7+1/42=1/3, actual STRICT smaller.
- a=2,b=2: 4/15+2/75=22/75<1/3.
- a=2,b=3: 2/15+1/9+1/45=4/15<1/3.
- a=2,b≥4: 2/15+1/7+2/105=31/105<1/3.
- a=3,b=3: 2/9+1/54=13/54<1/3.
- a=3,b≥4: 1/9+1/7+1/63=17/63<1/3.
- a≥4,b≥4: 2/7+1/49=15/49<1/3.
Bounds decrease with larger b within b≥4; no need native caps. Thus original i,j strictly balanced, contradicting no balance. This proof gives a whole actual full nonempty partition support theorem for arbitrary sizes ≥3 combined, whereas kq gives the stronger guarantee of the PARTICULAR original focal i,j for the saturated 3/4 split without assuming absence of other balanced pairs. The two theorems are complementary, no reuse of a conditional strong comparison. S6 every nonempty split is now covered, including 1/5 (also previously ks), 2/4,3/3. No statement about a=b=1 or empty groups, and no claim that all D9 nonordinal graphs admit this actual full partition. No new count.

---

## 1889 — six equal-lower actual probes in D9: exact unit cap-jump exchange bound

Strengthens the logarithmic1878/1888 route for a sharper genuine threshold. Finite poset with max incomparability degree≤9 and six fixed mutually incomparable names sharing the same actual strict lower set has a balanced pair among those six (dual identical upper). This is a full arbitrary-width actual-poset theorem under the stated guard, no historical key count and no novelty priority claim. Reduce by true stop after common lower set, then freeze genuine exterior word exactly as1888; each residual probe minimal, five other probes true incomparables, so original caps integers1≤a_i≤9−5+1=5. Any absence of balanced pair induces one original strong total order, so use fixed score on all 15 original ordered pairs, independent of cap order in fibers.

By1865, in each retained word all-pair signed margin sum is bounded by sorted effective absolute sum M=Σ_{i<j}(1−h_i/h_j). Need M<5. Effective ratios depend on actual integer cap increases. Decompose each unit increase of original cap from r−1 to r, 2≤r≤5, at cut k_r∈{1,...,5} between sorted names. Each r appears at most once, chronological k_r nondecreasing. Its ratio multiplier h_low/h_high=(r+k_r−1)/(r+k_r) for pairs crossing that cut; each pair ratio product of these actual unit factors. This is a pure analytical computation of M, not a change to actual names or score.

## Fewer than four unit increases
Using 1−∏(1−e)≤Σ e, M≤Σ_r k_r(6−k_r)/(r+k_r). For r2, max over integer k1..5≤2 because (k−2)^2≥0. For r3, ≤8/5 because 5k²−22k+24=(k−2)(5k−12)≥0 for integer k. For r4, ≤4/3 because 3k²−14k+16=(k−2)(3k−8)≥0 for integers. For r5 bound no larger than r4 (denominator grows). Thus with at most three increments M≤2+8/5+4/3=74/15<5. In particular if original min cap>1 or max<5, this closes.

## Four real unit increases: analytic cut-position adjustment, not physical transfer
All r2,3,4,5 appear. Consider one r whose abstract numeric cut k can move one position right to k+1 while keeping all unit cut positions nondecreasing (take last r at a repeated cut before moving right). Temporarily remove JUST its ratio multiplier. Let α_i (i≤k) be the remaining ratio of effective length i to middle label k+1, and β_j (j≥k+2) the remaining ratio of middle length to j; L=Σα_i, R=Σβ_j. These ratios unaffected by moving this one increment. Original crossing multiplier f=(r+k−1)/(r+k); after right move f'=(r+k)/(r+k+1). Only three pair classes change: left-middle loses (1−f)L margin; left-right loses (f'−f)LR; middle-right gains (1−f')R. Hence exact change in objective
Δ_right = [(r+k−L)R−(r+k+1)L]/[(r+k)(r+k+1)].
This is a width-independent local cut exchange identity in sorted effective ratio chains; it changes only a hypothetical cap profile for *upper bounding* the scalar M, never the original fiber's physical positions or fixed comparison choices.

First remove any cut at k1 by moving the last such increment to k2. L≤1. All later increments now at positions≥2, so every β_j≥∏_{s=r+1}^5 (s+1)/(s+2)=(r+2)/7 (taking all later factors is a lower bound; some j cross fewer). There are four right labels; R≥4(r+2)/7. Numerator≥rR−(r+2)≥(r+2)(4r/7−1)>0 for r≥2. Thus this analytic right adjustment increases M. Repeat until all cuts≥2.

Next move any cut≥4 one left toward3, selecting first increment at that cut so monotone order maintained. To prove this does not decrease M, analyze reverse right move from k=3 (for 4→3) or k=4 (for5→4). All preceding cuts≥2, so every α_i≥∏_{s=2}^{r−1}(s+1)/(s+2)=3/(r+1); hence L≥3k/(r+1). For k3, R≤2, thus numerator≤2(r+3)−(r+6)L≤0, since 9/(r+1)≥2(r+3)/(r+6) for 2≤r≤5 (equivalent 9(r+6)≥2(r+3)(r+1), quadratic concave difference positive at endpoints). For k4, R≤1, numerator≤r+4−(r+6)L<0 by L≥12/(r+1)≥2. In both cases the left adjustment weakly increases M; no finite graph/order sign enumeration. Repeat until all cuts belong{2,3}, maintaining q=6 and cap level endpoints.

Nondecreasing cut order now means p∈[0,4] initial unit increases at cut2 and remaining at cut3. True ratio values, up to common positive scale, are two low lengths1, one middle length(p+3)/3, three high lengths 8(p+3)/[3(p+4)]. Exact all-pair margin sum
M=2[1−3/(p+3)]+6[1−3(p+4)/(8(p+3))]+3[1−(p+4)/8]
 =(58−3p−66/(p+3))/8 <5,
because equivalently (18−3p)(p+3)<66, i.e. p²−3p+4>0 (negative discriminant). This is a single analytic inequality valid for all real p∈[0,4], not a finite check of the five patterns. Thus every original true cap profile satisfies M<5.

Finally in every genuine frozen residual word the sum of the same 15 original pair scores is ≤(3M−15)/2<0, contradicting their original strict strong directions after weighting actual complete extensions and actual stopping prefixes. This proof does not select favorable pairs per fiber; only absolute numerical margin sum bounds the fixed global order. Combined with1888 seven equal-lower D10 threshold, gives structural adjacent degree/probe tradeoff. No new historical source grade.

---

## Recursive actual private-row-slack balance theorem

For any fixed actual antichain B in any finite poset P, let L* and K* be its true partial lower/upper support unions (1863). Define the PRIVATE ROW SLACK
r(B)=max_{x∈B} |I_P(x) ∩ (L*∪K*)|,
the largest number of actual partial support labels omitted by a B name. Common actual support and neutral outside names do not count. This is at most Δ−|B|+1 when Δ is bounded, but the theorem below needs no degree or width assumption.

**Theorem.** Define f(0)=2, f(1)=3, and f(r)=5·2^{r−2}+1 for integers r≥2. If an actual B has private row slack≤r and |B|≥f(r), there is a true balanced pair INSIDE B in the full original law. In combination with1869/1871 one may also take the smaller linear staircase threshold (e.g. 36r−3 for r≥1 when |B|≥2, replacing degree slack by actual row slack), but the recursive bound is much stronger for small r. These thresholds are sufficient, not claimed sharp.

## Actual support deletion under taking a subgroup
Let z_1,...,z_j be any distinct actual partial support labels of B and let T⊆B consist of names omitting all those j labels. For the fixed actual subgroup T, considered still in FULL P, those j labels are now neutral to all T and not partial supports. Every original common or neutral label stays constant on T; any other original partial column may become common/neutral, never creates a new partial support from a constant column. B\T names incomparable to every T name, so add no actual comparable supports. Thus each T row has actual private slack ≤r−j. This is a structural incidence fact, not a claim about the uniform law of an induced subposet. If B has no balanced pair in original P, neither does any T, and an already-proved theorem for smaller slack gives |T|≤f(r−j)−1. This applies to ANY j distinct partial support names, not just actual same-side or same-cap labels.

## Base cases
r=0: every B name has identical complete D/U sets, all actual intervals identical under genuine outside conditioning; every actual pair probability1/2.
r=1: omission rows either empty or single lower or single upper. Two lower rows have same full U and at most one exclusive lower difference each, so true dual almost-twin rotation gives balance; two upper similarly. Empty row balances with any singleton row via same-side rotation. Thus no-balance size≤2. No induced-law step.
r=2: use the actual full weighted rank-gap theorem1873/1874. Its proof only uses that every B row omits at most2 ACTUAL PARTIAL SUPPORTS: same-support rotation packing gives max lower/upper omission multiplicity q≤2, two chosen columns simultaneously omitted by at most1 B, and deeper prefix omissions impossible. The bound on n_j vanishing for j>2 therefore holds with private row slack, without any global degree constraint; common labels are never omitted and neutral labels never in support sort. For w≥6>4 common intersection guaranteed and coupled gap capacity gives total expected extension odds ≤6/(w−2)≤1.5<(w−1)/3, yielding actual balance. Hence f2=6 is valid in this stronger form.

## Induction for r≥3 via genuine prefix intersections
Assume theorem all smaller slacks and suppose no balance in B of size w. Set q=f(r−1)−1=5·2^{r−3}≥5 (for r3, q=5). Taking j=1 in the actual subgroup deletion fact, every real partial lower/upper support column is omitted by at most q B names, otherwise its omitted subgroup would have slack≤r−1 and size≥f(r−1), creating a balanced pair in the full original law. Common supports have m0. Thus if w≥2q+1, every actual outside chart has true common intersection of B intervals: the genuine extreme lower/upper witnesses together omit at most2q<w heads.

Use true rank-gap capacities and coupled identity of1874. On each actual lower support order chart, the number n_j of B names omitting all top j real lower labels (and dual upper bottom j) is zero if j>r. If any of those labels is common then n_j=0; otherwise apply the actual subgroup deletion fact to these j distinct true support labels, giving deterministic n_j≤f(r−j)−1, independent of which chart's real labels occur. This is a bound on actual rank-gap counts, not enumeration of charts. Therefore in the coupled theorem we may take
q_max≤q, M_sum≤2Σ_{j=1}^r [f(r−j)−1]
=2[1+2+Σ_{t=2}^{r−1}5·2^{t−2}] =4q−4.
(The actual real support side may have fewer than r gaps, reducing the sum.) True expected total extension odds C≤M_sum/(w−q) by the same full weighted identity; a fixed majority path gives a balanced pair if that ≤(w−1)/3. For w≥2q+1,
(w−q)(w−1)≥(q+1)·2q≥3(4q−4),
the last equivalent to 2(q−2)(q−3)≥0. Thus the fixed B pair exists, contradiction. Since 2q+1=5·2^{r−2}+1=f(r), induction complete.

Everything is in the original full P, including recursive subgroup conclusions. This is an actual parameter-complement theorem: large antichain with small private row slack cannot avoid balance because repeated support omissions force a smaller-slack actual subgroup, which feeds the real weighted rank-gap capacity. For arbitrary large r use the separate exact omission-spectrum/ρ-index bound of1869/1871, whose total missing incidence ≤w·r by private row slack alone. Neither bound claims a universal finite-poset proof or resolves unsatisfied width/degree regimes.

---

## 1890 — universal pruning of cap-increment cuts and two-cut all-pair bound

General form of1889 local numerical cut adjustment, for q fixed true mutually incomparable free prefix labels and actual integer cap bound 1≤a_i≤A. Independently of actual name order, absolute pair-margin sum from1865 is M=Σ_{i<j}(1−h_i/h_j) for the sorted numeric caps. Write each unit cap increase r−1→r at cut k_r∈{1,...,q−1}; chronological k_r nondecreasing, crossing ratio multiplier f=(r+k_r−1)/(r+k_r). If some initial/final cap levels absent, append missing low increments at cut1 and high increments at cut q−1 as a *numerical upper envelope*: existing ratio factors unchanged, new factors≤1 decrease crossing ratios and increase M. Thus for universal upper bounds can take all r=2..A (unless A1 trivial). No actual illegal marks or virtual donors are created; only a scalar maximization relaxation.

Exact cut move r from k to k+1 (preserving nondecreasing positions) is
Δ_right=[(r+k−L)R−(r+k+1)L]/[(r+k)(r+k+1)],
where L=sum of ratios left→middle and R=sum middle→right with just moved increment omitted, as proven1889. All other unit factors unchanged. This permits structural rather than profile-by-profile max pruning.

**Low-cut exclusion.** If 2(q−k−1)≥ k(A+k+1), all increments currently at k can be moved to k+1 (take the last such increment in rank order) without reducing M, provided no increments below k remaining if pruning recursively from left. In fact L≤k, and all future cuts≥k+1 after selected move, so R≥(q−k−1)(r+k+1)/(A+k+1), by taking product of all remaining possible unit factors at smallest allowed later cut. Numerator≥rR−k(r+k+1), nonnegative since r≥2 and stated sufficient inequality. Thus prune consecutive low cuts starting k1 to some minimal retained cut ℓ.

**High-cut exclusion after low pruning.** To move all increments at k+1 left to k (take first such increment, preserve order), analyze reverse right move. With all remaining earlier cuts≥ℓ, L≥k∏_{s=2}^{r−1}(s+ℓ−1)/(s+ℓ)=k(ℓ+1)/(r+ℓ−1); R≤q−k−1. Thus Δ_right≤0 if
k(ℓ+1)/(A+ℓ−1) ≥ (q−k−1)(A+k)/(A+q),
because left side decreases in r and right side increases in r, sufficient at r=A. Prune consecutive high cuts until some maximal retained position u. Both pruning rules are analytic parameter inequalities on q,A,ℓ,k, not evaluating actual cap profiles.

If u=ℓ, then all unit increments concentrate at one cut k, exact upper M=k(q−k)(1−(1+k)/(A+k)).
If u=ℓ+1 with k=ℓ, let p initial unit increments use k, remaining A−1−p use k+1. Numerical h levels up to common scale: k low=1, one middle=(p+k+1)/(k+1), q−k−1 high=middle·(A+k+1)/(p+k+2). Set R=q−k−1 and t=p+k+1 ∈[k+1,A+k]. Exact all-pair sum
M(t)=k+ kR+R − kR(k+1)/(A+k+1) − R/(A+k+1)
      − [k(k+1)+kR(k+1)/(A+k+1)]/t − [R/(A+k+1)] t.
For R>0, convex AMGM on positive t-term + reciprocal term gives continuous maximum upper C−2√(αβ), with C the displayed constant, α the reciprocal coefficient, β linear coefficient. If stationary t exceeds actual interval, endpoint bound sharper. This is a single analytic formula, no per-breakpoint sign table. For q6,A5 pruning yields k2/3 and exactly1889 inequality.

Use in genuine poset proof as1888/89: choose all pairs of fixed equal-lower actual probes, under no balanced pair orient by their global strong total order; every true residual word has that fixed score ≤(3M−q(q−1)/2)/2. If structural upper M≤q(q−1)/6, whole same-law contradiction. Degree Δ gives A≤Δ−q+2. This yields further complementary degree/probe-count gates when cuts prune to at most two positions. For wider cut sets combine with1888 logarithmic Jensen or other true rank inequalities. The cut moves here are numerical envelope identities, not actual cap replacements in source fibers. No new source or novelty claim.

---

## Two-sided true private-row-slack recurrence (sharper asymmetric parameter theorem)

Let B fixed actual antichain in any finite P. Use true partial lower/upper support sets of1863. Suppose each B name omits at most a actual lower partial supports and at most b actual upper partial supports (nonnegative integers). These are separate real row parameters, no degree bound required. We give a recursively defined sufficient integer threshold f(a,b) for a **balanced pair inside B in the full original law**, not claimed optimal.

Set f(0,0)=f(1,0)=f(0,1)=2. For other nonnegative a,b define, from already-defined smaller total slack parameters,
q_L = f(a−1,b)−1 if a>0, else0;
q_U = f(a,b−1)−1 if b>0, else0;
Q=q_L+q_U, q=max(q_L,q_U),
M = Σ_{j=1}^a (f(a−j,b)−1)+Σ_{j=1}^b(f(a,b−j)−1).
Choose f(a,b) to be the smallest integer w≥2 with w>Q and, writing c=(w−1)/3, either c≥Q, or c<Q and
(w−q)c+(w−Q)c²/(Q−c) ≥ M.
Such an integer exists since eventually c≥Q. This is an explicit scalar recurrence, not scanning any poset geometry. Conditions remain satisfied for higher w: in c<Q region c and positive coefficients w−q,w−Q increase, and c²/(Q−c) increases; beyond it c≥Q suffices. Symmetric in exchanging a,b.

Proof induction. a=b0 means true equal complete D/U supports, actual pair1/2. If a=1,b=0 all full upper supports identical and each lower missing row size≤1; any two rows differ by at most one exclusive actual predecessor EACH direction, actual dual almost-twin rotation gives balance. Similarly a=0,b=1. Those are genuine full-extension injections, not induced-law rank estimates.

For other a,b, suppose no balanced pair among actual B. If a genuine subgroup T omits a fixed set of j distinct lower partial support labels of B, these names become neutral to T, hence the private lower row slack in T is≤a−j; private upper slack≤b (other columns can become constant, none new). All other original B names neutral to T, so no additional support labels. The theorem for T is in ORIGINAL P, thus inductive no-balance forces |T|≤f(a−j,b)−1. Same for j real upper columns with upper slack decreased. Hence every true lower missing multiplicity≤q_L, upper≤q_U, and every true top-j lower rank-gap missing count n_j≤f(a−j,b)−1 (zero when j>a, or if a common support appears), dual. These are structural actual incidence bounds on any real support order chart.

If w>Q, actual endpoint extremes have a common supported B name (at most q_L miss active lower, q_U active upper), so every genuine insertion window contains positive intersection. Apply original true rank-gap capacities1873 and joint identity1874: total extension odds expectation Cbar=EΣ_x[(ℓmax−ℓ_x)+(t_x−tmin)]/w_x satisfies
M ≥ (w−q) Cbar+(w−Q) Cbar²/(Q−Cbar),
with Cbar<Q unless Q=0 (then Cbar=0). Indeed maximum actual #positive extensions≤Q, largest actual n_j≤q, and sum of rank-gap missing multiplicity bounds ≤M; 1874 uses only these upper bounds, so the same convex Jensen certificate holds. (Increasing Q or q weakens RHS, so using inductive upper bounds is legitimate.) Thus if c≥Q then automatically Cbar≤c; otherwise the displayed recurrence condition and increasing RHS force Cbar≤c. The fixed actual majority-path margin sum≤Cbar/2 by1873 therefore gives an original B pair with both probabilities≥1/3, contradiction. This completes induction.

Illustrative exact small integer evaluations of the sufficient recurrence:
f(2,0)=3 (q=Q=1,M=2,w3,c2/3; RHS=4≥2);
f(3,0)=4 (q=Q=2,M=4,w4,c1; RHS=4);
f(1,1)=4 (q_L=q_U=1,M=2,w4,c1; RHS=5; w3 RHS5/3 only);
f(2,1)=7 (q_L=3,q_U=2,M=6; w6 c5/3 gives RHS35/6<6, w7 c2 RHS32/3≥6);
f(2,2)=13 (q_L=q_U=6,M=16,w13,c4 RHS30≥16).
These are evaluations of the theorem's scalar formula, not claims of optimal actual thresholds. In symmetric total-slack regimes use 1875 or 1871 if stronger. In asymmetric true supports (one side common or sparse) the two-sided recurrence can be substantially stronger. No whole D9 or new scope count is asserted.

---

## 1891 — arbitrary Δ,q: explicit linear degree/probe threshold from effective log capacity

General consequence of true same-lower antichain reduction1888 and effective prefix geometry1865, not finite cap-sign checking. Let q≥3 fixed actual incomparable labels share one identical actual strict lower set in a finite poset of max degree Δ. If no balanced pair among these q, stop after common lower set and freeze genuine retained residual word. All chosen labels minimal, q−1 actual marked incomparables; hence true integer caps satisfy 1≤a_i≤A=Δ−q+2. Absence balance fixes one global strong total order. Sum ALL q(q−1)/2 original directed score comparisons in that order. In each frozen word sorted effective numerical lengths h_i give upper bound to fixed sum of pair margins:
M=Σ_{i<j}(1−h_i/h_j).
Let P=q(q−1)/2, L=Σ_{i<j}log(h_j/h_i). Concavity Jensen gives M≤P(1−e^{−L/P}). Sufficient L<P log(3/2) to contradict fixed all-strong score. No equality-cap count is needed here (1888 repeated-cap improvement remains available).

## Continuous integral envelope with exact discrete correction
From adjacent h ratios, split each true integer cap increase into unit changes r−1→r at cut k, each r∈{2,...,A} used at most once:
L=Σ k(q−k)log[(r+k)/(r+k−1)].
With x=r−1/2 and z=1/[2(r+k−1/2)], ordinary log series gives
log[(r+k)/(r+k−1)]≤ (1/(k+x))·[1+1/(12r(r+1))].
Indeed 2atanh z≤2z[1+z²/(3(1−z²))], k≥1 makes error≤1/[3((2r+1)^2−1)]=1/[12r(r+1)]. Continuous AMGM:
k(q−k)/(k+x)≤g_q(x):=q+2x−2√(x(x+q)).
This function decreases, is convex on x>0 (g_q''(x)=q²/[2(x(x+q))^{3/2}]>0), and 0<g_q(x)≤q. Thus by midpoint convexity and exact telescoping ∑_{r≥2}1/[12r(r+1)]=1/24,
L≤Σ_{r=2}^A g_q(r−1/2)+q/24
 ≤∫_1^A g_q(x)dx+q/24.
A=1 all equal effective lengths already balanced. For A≥2 write α=A/q and
I(α)=∫_0^α [(√(t+1)−√t)^2]dt
=α+α²−(α+1/2)√(α(α+1)) +(1/4) ln[2α+1+2√(α(α+1))].
Scaling and decreasing g_q imply
L≤q² I(α)−g_q(1)+q/24.
For q≥3, √(q+1)≤1+q/3 (square), so g_q(1)=q+2−2√(q+1)≥q/3. Therefore universal clean bound
L≤q² I(A/q)−7q/24.

## Universal linear threshold
Let α_* be the unique positive solution I(α_*)=(1/2)ln(3/2). Existence/uniqueness from positive integrand, divergence since (√(t+1)−√t)^2≥1/[4(t+1)], continuous integral. Numerically α_*≈0.461754793 (illustration only).
If A≤α_* q, then
L≤(q²/2)ln(3/2)−7q/24 < [q(q−1)/2] ln(3/2),
because (1/2)ln(3/2)<1/4<7/24. Thus same 15/21/etc fixed original pair-score general argument gives balanced pair. Equivalently a sufficient width-free degree condition is
Δ≤(1+α_*)q−2.
This is a proved sufficient asymptotic linear threshold with exact integral constant, not claimed optimal. Stronger small q results1888/89 exploit repeated caps or cut adjustments.

For an entirely rational simpler bound, α_* >23/50=0.46. At α=23/50, sqrt(α(α+1))=√1679/50 and log argument corresponds to 2atanh z with z²=23/73. Exact lower sqrt1679>40.9756 (square), z<0.56131 (square). The upper log series
2atanh z ≤ 2·0.56131[Σ_{n=0}^5 (23/73)^n/(2n+1)+(23/73)^6/(13(1−23/73))]
gives I(23/50)=1679/2500−24√1679/1250+(1/4)log < 2023/10000 by ordinary rational substitution. Meanwhile ln(3/2)>2(1/5+(1/5)^3/3), hence half log >0.202666...>2023/10000. Therefore simpler integer-checkable gate
**50(Δ+2)≤73q** suffices for every q≥3 true same-lower antichain. This check is a structural cap/rank condition, not enumerating any cap profiles. Choose a smaller fixed subset if convenient; degree bound measured on that chosen subset. Dual equal upper sets by reversal. No arbitrary-poset or historical family/count claims, no novelty assertion vs known stability literature.

---

### 1205kw — empty-side soft chain: true radial upper on first chain label

This covers a further actual single-cross full soft partition subcase (not all empty shapes). Maintain the actual support graph of 1205kr/ks:
 D(i)=L, D(j)=L∪{e}, U(j)=T, U(i)=T∪{u}, e||u,
and S all other labels incomparable with both i,j. Now P empty, Q=S all follow every L and precede u, may support arbitrary actual subset of T. e,j and i,u,Q are genuinely mutually incomparable across their components except within e<j and i<u,Q<u. We assume D9, and first prove a bound when Q has a unique actual minimum q1 and size b≥2 (internal order otherwise arbitrary). If Q is an actual CHAIN, this bound suffices for existence of a balanced pair. Symmetric empty Q case by reversing poset. No claim for arbitrary nonchain empty S existence yet.

#### 1. True exterior and reference truncation

Condition on a genuine full L∪T exterior word. Real L<T by transitivity through i,j. In absolute coordinates l=max L (sentinel0) and t=min T (sentinel1). Let g_u be u's cap at its first actual T successor (terminal if none), g_u≥t. Since u truly incomparable e,j and every T name before its first actual successor, Δ9 gives h≤7 such missed T labels. Thus W=t−l is one actual unit gap and J=g_u−t actual sum of h unit gaps, raw independent Gamma(1,1),Gamma(h,1) before all remaining factors, with J=0 if h=0. Fix all other exterior coordinates, union P0=W+J, and normalized internal J angles. Translate l to0; normalized s=W/P0. True raw s~Beta(1,h) for h≥1, and s=1 if h=0. No marked label outside L,T erased: all remaining e,j,i,u,Q are integrated below. Any true outer common scale factor cancels in the same original restore law, or use directly conditional Dirichlet angles. Other L coordinates (and lower e cap) fixed during this conditioning.

Left component {e,j} conditionally independent of right {i,u,Q}. Let d be the actual latest lower L predecessor coordinate of e (sentinel0 absolute if none), D0=l−d≥0 fixed. e<T, e<j, j after all L and before all T. Their full actual component volume is
 ∫_{l}^{t} (j−d) dj = D0 W+W²/2.
This is the exact original weight, positive terms m=1,2 in W, not an independently normalized artificial reference.

For fixed actual u coordinate l+r P0, 0≤r≤1 (all L before u via i), i uniform in [l,min(u,t)], Q above all L and below u, with each true Q upper cutoff clipped by u and its actual T successors. Since unique minimum q1 truly precedes every other Q label, q1 is first in EVERY actual internal linear-extension word of Q. Compare to reference where all Q upper cutoffs are u, retaining true internal Q order. For each actual internal Q word, normalized coordinates in [l,u] are ordered b independent uniform order statistics conditioned on coordinatewise upper caps. Full unconditioned ordered statistics are associated: each order statistic is coordinatewise increasing in the independent uniform inputs; for any increasing functions of these sorted coordinates their pullbacks are increasing functions on a product measure (elementary product association/repeated covariance). Event of all actual upper cutoffs is coordinatewise decreasing in those sorted coordinates. Thus its conditional distribution of the minimum is stochastically no larger than full unconditioned minimum. Averaging over the actual internal Q words preserves this bound, since q1 minimum for every word. i uniform independent of Q at fixed u, so conditional Pr(i<q1) ≤ corresponding reference minimum probability. Actual Q volume relative to reference e(Q)(u−l)^b/b! is a number f∈[0,1], the average over actual internal words of normalized cap-feasibility fractions. This fact both gives the per-coordinate bound and supplies the EXACT likelihood ratio of right-component volume to reference, used next, not a discarded weight.

If u≤t (r≤s), all actual Q T caps ≥t already satisfied, so f=1 and reference Pr(i<q1)=1/(b+1), the exact insertion rank. If r>s, set x=s/r=W/(u−l)∈(0,1). The normalized actual Q cap of a label is min(1,[s+θ(1−s)]/r), where θ∈[0,1] is the fixed proportion of J at its first actual T successor cap. It exists by q<u ⇒ first successor cutoff≤u cap (terminal allowed). Equivalently this cap is min(1,(1−θ)x+θ/r). Thus f(x,r) nondecreasing x for fixed r and nonincreasing r for fixed x, by actual ordered-simplex domain inclusion. Conditional minimum formula under the full reference is
 q(x) = [1−(1−x)^{b+1}]/[(b+1)x] = (1/x) ∫_0^x (1−v)^b dv,
decreasing x, with q(1)=1/(b+1). Our actual conditional probability is at most this q(x), but we must still average against its actual full weight.

#### 2. Restore full radial weights: actual likelihood improves the short-cap ratio

For h≥1 and either genuine positive left factor W^m (m=1,2) with its fixed coefficient, the full reference joint density at u>t, before normalization and fixed common P0 scale, is proportional to
 s^{m+1} r^b (1−s)^{h−1} ds dr,
because i has length W=sP0, Q all-u reference volume ∝r^b, and u integrated coordinate contributes dr. Change variable s=xr. The density becomes
 x^{m+1} r^{b+m+2} (1−xr)^{h−1} dx dr, 0<x,r<1.
For x2>x1, ratio of the two conditional r densities is proportional to [(1−x2 r)/(1−x1 r)]^{h−1}, nonincreasing r (h≥1). Thus reference r|x stochastically decreases as x increases. The actual ratio f(x,r) of normalized allowed Q volumes is increasing x at fixed r and decreasing r at fixed x, as above; consequently its conditional average under reference r|x is nondecreasing x (first compare pointwise x, then apply stochastic shift of r to the decreasing function). At x=1 the true reference also includes all r≤s; every one of these has actual ratio1. So the augmented distribution of x (with this atom at1) is tilted by a nondecreasing likelihood under the actual Q support. This is an exact same-weight comparison: left W^m retained, i volume retained, u integrated, and no reference components or actual caps discarded without their ratio. Since q(x) decreases, the actual conditional E[Pr(i<q1)]≤the full reference E[q(x)] in each m term. Averaging with the ORIGINAL actual weights of m terms and exterior variables preserves a common upper. Endpoint h=0 is simpler: all u≤t and all Q caps already satisfied, so the true exact comparison is 1/(b+1). All null-volume conditionings omitted.

#### 3. Exact radial reference integral and uniform bound

At fixed W,J let P0=W+J and n=b+2. Restoring u in the all-u Q reference with its true i cap min(u,W) gives total and signed event numerator (here ordinary event probability, not skew), after canceling e(Q)/b! common:
 Den(W,J) = [(b+2)W P0^{b+1}−W^{b+2}]/[(b+1)(b+2)],
 Num(W,J) = [P0^{b+2}−J^{b+2}]/[(b+1)(b+2)].
Indeed for u≤W total u^{b+1}, event probability 1/(b+1); for u>W total W u^b, event numerator [u^{b+1}−(u−W)^{b+1}]/(b+1). Integrate both in u∈[0,P0]. Thus reference probability at given s=W/P0 is
 [1−(1−s)^n]/[n s−s^n].
It decreases s for n≥3. To see this, numerator and denominator vanish at0; ratio of their derivatives is (1−s)^{n−1}/(1−s^{n−1}), nonincreasing s since s^{n−2}(1−s)≤1−s^{n−1}. The function ratio is the running average of this decreasing derivative ratio with positive denominator derivative weights, hence nonincreasing (s=1 by continuity).

Under true reference radial law for m, total mass carries W^m Den, so its s distribution is raw Beta(1,h) tilted by s^m times positive Den(s)/P0^n. Increasing m shifts s up by a monotone likelihood ratio, decreasing the reference probability; increasing h shifts s down by (1−s) factor, increasing it. All other fixed geometry factors common and nonnegative. Thus worst m=1,h=7. Explicit Beta angular moments give for m1
 reference probability = [E s−E s(1−s)^n]/[n E s²−E s^{n+1}]
 = [(2h+n+1)/((h+n)(h+n+1))] / [2/(h+2)−(h+1)E s^{n+1}/n],
 where s~Beta(1,h). With fixed h=7,n≥4 (b≥2), numerator factor decreases n (direct elementary derivative, or compare rational values), denominator increases because E s^{n+1}/n nonincreasing; denominators positive. Therefore worst n=4. At h7,n4,
 E s=1/8, E s(1−s)^4=7/(11·12)=7/132, E s²=2/(8·9), E s^5=5!/(8·9·10·11·12)=1/792.
The numerator is19/264 and denominator29/264. Hence globally for the actual original fixed pair
 Pr(i<q1)≤19/29<2/3.
All actual partial T supports of Q are retained via the original likelihood f and the true exterior weights. For b1 this particular bound is insufficient (not claimed). No native cap-profile sign checks.

#### 4. Empty chain OR

If Q is an actual chain of length b≥2, apply the mirrored dominant-floor chain sweep 1205ks/kt: i and Q share actual common lower L, and i's upper cap min(u,t) is at or before each actual Q upper cap. If no fixed chain member gives a balanced pair with i, the chain sweep from its last end forces i strongly before EVERY Q label, including q1. This contradicts the true bound19/29 just proved. Thus actual empty P and actual Q chain (b≥2) is closed for existence of a balanced pair under D9 unique-cross support graph. Mirror empty Q too.  The comparison q1 upper bound also holds for arbitrary unique-min Q as explained, but the full chain-sweep implication does not automatically extend to arbitrary Q; consequently no blanket empty nonchain claim. No source-count change.


### Separate actual antichain empty-side support guard (no radial argument needed)

If Q=S is an actual antichain of size b=5 or6, every q has D(q)=L=D(i), U(q)={u}∪T_q with T_q⊆T. Each q is truly incomparable e,i,j and the b−1 other Q labels, so its omitted T set M_q has size≤7−b. Since q<u, actual U(u)⊆U(q), hence all these omitted T sets lie inside the single actual omitted T set of u, size≤7 (u incomparable e,j). For b=6, every q has |M_q|≤1, so i,q equal lower sets and exclusive upper difference at most1, balanced by mirrored kd. For b=5, each |M_q|≤2. If any ≤1, same argument; otherwise every missing set has size2. If two intersect their exclusive upper differences at most1 and equal lower L give a fixed balanced pair q,q'. If no such pair, all five two-element missing sets are pairwise disjoint within seven labels, impossible. Thus this pure antichain empty-side guard also closes in D9 by actual support graph. This does not cover arbitrary Q or width4-specific families (such large pure antichain Q already forces width≥b+2); it is simply a separate width-transferable graph mechanism.


---

### 1892 — exact calibrated tangent for ordered effective log margins, arbitrary probe subset size

Improves1891's Jensen bound while preserving original fixed comparison law. Pure scalar theorem: for r≥2 ordered real log lengths z_1≤...≤z_r, let d_k=z_{k+1}−z_k≥0. P_r=r(r−1)/2, total log distance L_r=Σ k(r−k)d_k, and absolute prefix-uniform pair margin sum F_r=Σ_{i<j}(1−e^{−(z_j−z_i)}). We construct a single exact calibration d* whose concave supporting tangent has coefficient only L_r, not individual cap profiles.

#### One-parameter calibration
For λ∈(0,1], define for k=1..r:
D_k=1+λ(r−2k+1), P_k=λ(k−1)(r−k+1),
u_k=(√(D_k²+4P_k)−D_k)/2 (u_1=0).
Then u_k(u_k+D_k)=P_k, and u_k>0 for k≥2. Since evaluating this quadratic at k−1 gives k(k−1)(1−λ)≥0, u_k≤k−1. Implicit differentiation gives u'_k>0: numerator (k−1)(r−k+1)−u_k(r−2k+1)>0, using u_k≤k−1 when the second coefficient positive, trivial when negative; denominator 2u_k+D_k>0. At λ→0, all u→0; λ1 gives u_k=k−1. Hence unique λ*=λ_r∈(0,1) satisfying
Σ_{k=1}^r u_k(λ*) = 2P_r/3.
Define calibrated gaps d_k*=log[(u_k+1)/u_{k+1}]. They are strictly positive: plug u_k+1 into next quadratic u(u+D_{k+1})−P_{k+1}, exact difference from old zero equals 2(1−λ)(u_k+1)>0; hence u_{k+1}<u_k+1. Define L_r*=Σ k(r−k)d_k* and T_r=L_r*/P_r.

#### Exact tangent proof
Construct positive x_k=e^{z_k*} with x1=1, U_k=Σ_{i≤k}x_i, x_k=U_{k−1}/u_k for k≥2. Then x_{k+1}/x_k=(u_k+1)/u_{k+1}, as desired. Let V0=1+λ(r−1), V_k=V_{k−1}−1/x_k. Induct U_k V_k=λ k(r−k): initially k1 U1V1=λ(r−1). Given U_{k−1}V_{k−1}=P_k, x_k V_{k−1}=P_k/u_k=u_k+D_k. Thus
(U_{k−1}+x_k)(V_{k−1}−1/x_k)=P_k+(u_k+D_k)−u_k−1=λk(r−k).
Last V_r=0 so V_k=Σ_{j>k}1/x_j exactly; no fictitious rank law. Consequently gradient ∂F_r/∂d_k at calibrated gaps equals Σ_{i≤k<j}x_i/x_j=U_kV_k=λ k(r−k). Also F_r(d*)=P_r−Σ_j U_{j−1}/x_j=P_r−Σ u_j=P_r/3. Since F_r is concave in the real gaps (sum of 1−exp of negative linear forms), its global supporting tangent is
F_r(d) ≤ P_r/3+λ_r(L_r(d)−L_r*).
It bounds any ordered effective log length list; no actual free labels are reordered in original comparison proof, only numerical all-pair absolute margins as before. In particular T_r is the exact least mean log distance at which the maximum real ordered-margin sum can reach average 1/3, attained by calibrated d*; this is optimal for this scalar constraint, not necessarily a realizable prefix-cap poset extremizer.

#### Lift scalar tangent to q≥r probes and arbitrary degree
For q sorted effective numerical lengths, apply the preceding tangent to every r-subset of them, then sum. Each unordered pair occurs in C(q−2,r−2) subsets, and number subsets divided by that factor is P_q/P_r. Therefore
M_q ≤ P_q/3+λ_r(L_q−P_q T_r).
This is an analytic grouped identity over comparison pairs, not per-cap sign checks. One sufficient log budget is L_q<P_q T_r; combine with1891 L_q≤q² I(A/q)−7q/24 for q≥3, A=Δ−q+2. Whenever I(A/q)≤T_r/2, fixed all-pair score strictly negative if T_r/2<7/24. The latter always holds: choose r real logs in two balanced groups at endpoints separated by d=log(c/(c−1/3)), c=floor(r²/4)/P_r≥1/2 cross-pair fraction. That geometry reaches F_r/P_r=1/3 with mean log distance c log(c/(c−1/3))≤(1/2)ln3 (function decreasing in c). Tangent then implies T_r≤(1/2)ln3, so T_r/2≤(1/4)ln3<7/24 (e.g. ln3=2atanh(1/2)<7/6 via first term and positive geometric tail bound). This transfer is a genuine common-lower antichain balanced-pair theorem under exact degree cap, by the fixed all-strong-pair argument1888/89/91, not a per-fiber pair selection.

Special r2 λ=2/3, T2=ln(3/2) recovers1891. r3 gives T3=−(4/3)ln(√3−1) from equal calibrated two gaps; r4 T4≈0.422559858, r5≈0.427222275, r10≈0.438500099; these approximate numbers only illustrate the exact root formula, not proof-bearing checks. For chosen r≥3, corresponding α_r=I^{-1}(T_r/2) improves the sufficient linear Δ≤(1+α_r)q−2 threshold when verified stronger; e.g r3 α≈0.480528, r4≈0.492812, r5≈0.501483, r10≈0.522822. A fixed r can be chosen as a theorem parameter before evaluating actual cap fibers; no new count or historical source assertion. All actual outer completion multiplicities retained, no claim of joint independent uniforms.

---

### True common-intersection certificate and failure complement (no induced-law transfer)

Let B be actual antichain of w≥2 in full finite P. Let L=∪D(B) true ideal, K=∪U(B) true filter, disjoint; L_max its actual maximal elements, K_min actual minimal elements, p=|L_max|,q=|K_min|. They are genuine outside antichains. Empty sides use sentinels ℓ=0,t=1. At a true outside order-polytope point define ℓ=max L coordinate, t=min K coordinate. All genuine B intervals [ℓ_x,t_x] contain [ℓ,t] iff ℓ≤t. The true outside marginal density is Π w_x, as previous.

#### Exact structural guarantee and degree complement
The common intersection ℓ<t holds a.e. in the full outside law iff every actual pair l∈L_max,u∈K_min satisfies l<u (vacuous for empty side). Sufficiency: actual extrema are in these sets, and all cross inequalities respected. Conversely if some such pair incomparable (u<l as actual relation impossible, since L and K disjoint ideal/filter), the true outside poset has a legal extension with u-coordinate<l-coordinate. Each true outside extension simplex admits strictly positive B window widths: every actual D(x) lies below every U(x) by transitivity, so outside legal coordinates satisfy true intervals. Thus positive actual measure of that reverse ordering, and on it ℓ≥coord(l)>coord(u)≥t. No arbitrary exterior order chosen or unweighted used. All lower supports below all upper supports follows already from all extremal pairs comparable; every lower below a maximal lower, every upper above a minimal upper.

For a true incomparable extremal pair l,u, their actual supported B sets Y={b:l<b}, X={b:b<u} are nonempty and disjoint (common B would imply l<u). Hence m(l)+m(u)≥w. If Δ is max incomparability degree, l has at least p−1 actual fellow lower-extremal incomparable names, m(l) real omitted B names, and actual u∥l; disjoint sets. Likewise u has q−1 plus m(u) plus l. Adding gives
2Δ ≥ p+q+m(l)+m(u) ≥ p+q+w.
Consequently p+q>2Δ−w (=w+2r−2 for r=Δ−w+1) suffices for full true common intersection, even if crude maximum-omission q_L+q_U≥w. In this regime rank-gap theorem/recurrences may use the actual overlap without needing that crude union bound. If common intersection fails with positive probability, the displayed degree/extremal-count inequality is NECESSARY, not sufficient. More sharply for each candidate pair use actual m(l)+m(u) in the first inequality.

#### Actual subgroup and directed cross-role complement
For any genuine extremal incomparable l,u as above, partition B into X supported by upper u, Y supported by lower l, Z omitting both. These are disjoint and cover B. On X every name omits l; on Y every name omits u; on Z both. Thus relative to its own true subgroup support union, X row private lower slack drops by≥1, Y upper slack drops≥1, Z both (original omitted labels become neutral, no new columns appear). Use 1875/1876's actual subgroup thresholds; any such subgroup attaining its real reduced parameter threshold gives an ORIGINAL full-P balanced pair. Under no-balance their sizes obey corresponding strict max bounds. No comparison in an induced outside subposet is passed off as an original comparison.

If the actual pair l,u balanced, the full poset already has a balanced pair (not necessarily in B). If no balance and u→l is its original strong direction, then every actual X name precedes every actual Y name strongly: x<u and l<y are true relations, so P(x<y)≥P(u<l)>2/3. Hence any equal-size actual subgroups X′⊆X,Y′⊆Y and matching give the 1870/1872 genuine cross-role spectral obstruction. In particular no-balance requires ρ_L(X′,Y′)+ρ_U(X′,Y′)>|X′|/3. This detects an actual directional support split. The reverse orientation l→u alone does NOT imply corresponding group directions, and no such inference is made.

#### Quantitative good-chart fallback (allows some true common-intersection failure)
Let p_bad=P_actual(ℓ≥t) in the original full outside law (ties measure zero except sentinels impossible interior). Let q_max=maximum actual omission count of any partial support label (0 if none), always <w; take deterministic same-side prefix-missing bounds M_j,N_j as in1873 and Msum their sum. The true unit gap capacities hold on all outside charts without common overlap. On the good charts ℓ<t, the exact coupled identity proof1874 gives (w−q_max)C_chart≤Σ n_j S_j, with C_chart sum actual left/right extension odds relative to true common window. Thus E[C_chart·1_good]≤Msum/(w−q_max), because S_j≥0 and each true E S_j≤1 globally.

Take any fixed original majority Hamilton path on B. On each good chart its sum of reverse probabilities is ≥(w−1)/2−C_chart/2 by the true directional window-mixture argument1873. On each bad chart it is at least0. Sum true probabilities, some actual path pair hence both probabilities at least
max(0, (1−p_bad)/2− Msum/[2(w−q_max)(w−1)]).
In particular balance if p_bad+Msum/[(w−q_max)(w−1)]≤1/3. This is a CONDITIONAL quantitative bound explicitly retaining bad mass, not a uniform overlap-free extension.

The true event ℓ≥t is union over actual incomparable extremal pairs of the events u-coordinate before l-coordinate (any comparable pair cannot contribute). Therefore p_bad≤Σ_{l∥u, l∈L_max,u∈K_min} P_P(u<l), where each comparison is in full original law (their outside marginal order equals actual order). If exactly one possible incomparable extremal pair and its original l→u strong, then p_bad<1/3, but this alone need not leave enough gap budget for B balance; if instead u→l, use the preceding actual group-directed spectral mechanism. No claim that this complementary split exhausts all remaining cases with enough numerical slack.

All results are actual support/degree and full-law conditional criteria. No width classification or invalid induced-poset transfer.

---

### 1893 — clean rational 3/2 degree threshold via five-point tangent

Concrete sharpened corollary of1891/92, avoiding solving any calibration root. For every q≥5 actual mutually incomparable named probes sharing one identical actual strict lower set in a finite poset of max actual incomparability degree Δ, if
**2(Δ+2)≤3q**,
then there is a genuine balanced pair among the fixed q (dual equal upper). Width arbitrary. No novelty/historical source count asserted.

#### A single rational symmetric five-point tangent
For five ordered effective log lengths with adjacent gaps x1..x4≥0, let F=sum ten absolute prefix-uniform margins 1−exp(−distance), L=4x1+6x2+6x3+4x4. F concave. Evaluate its exact tangent at symmetric gaps (a,b,b,a) where a=ln(5/4), b=ln(16/13), so exp(−a)=u=4/5, exp(−b)=v=13/16. Let t=v(1+u)=117/80. Exact pair sum
F0=10−[2u+2t+t²]=21351/6400.
Gradient of outer two gaps g1=u+uv+uv²+u²v²=3841/1600, inner two g2=t+t²=23049/6400. Thus max gradient-to-L-weight ratio is λ=max(g1/4,g2/6)=7683/12800 (other ratio7682/12800). Since all gaps nonnegative, global supporting tangent gives
F≤F0−2g1 a−2g2 b+λ L.
Exact lower bounds a>2231/10000, b>2076/10000 follow from ln(1/x)=2atanh((1−x)/(1+x))≥2(z+z³/3+z⁵/5) with respectively x=4/5,13/16. Substitute these rationals to get
F0−2g1 a−2g2 b+λ·(10·427/1000)<10/3.
(The rational inequality is direct cross multiplication; equivalently (10/3−F0+2g1·2231/10000+2g2·2076/10000)/(10λ)>427/1000.)
Therefore sum this tangent over all five-subsets of q ordered effective numerical lengths. Each pair occurs C(q−2,3) times, number of subsets divided by that =P_q/10. If global mean log distance L_q/P_q≤427/1000, then global absolute margin sum M_q<P_q/3. This is one exact symmetric tangent, not optimizing/checking each sampled cap profile. Same fixed original all-pair score as1888/91; numerical length sorting only absolute bound.

#### Actual degree cap drives the log distance budget
Under true common-lower stop and residual exterior freeze, a_i≤A=Δ−q+2 as1888. The degree condition gives A/q≤1/2. General exact integral envelope1891 shows
L_q≤q² I(A/q)−7q/24, I(α)=∫_0^α(√(t+1)−√t)^2dt.
I increasing. At α=1/2,
I(1/2)=3/4−√3/2+(1/4)ln(2+√3)<2133/10000.
For exact rational comparison: √3>173205/100000; ln(2+√3)=2atanh(1/√3); put z²=1/3 and z<577351/1000000. Upper bound logarithm by 2·(577351/1000000)[Σ_{n=0}^6 (1/3)^n/(2n+1)+(1/3)^7/(15(1−1/3))]. These rational bounds give I(1/2)<2133/10000. Hence
L_q < (2133/10000)q²−(7/24)q < (427/1000)P_q,
because (427/1000)P_q=(2135/10000)(q²−q) and 7/24>2135/10000.
Consequently each true retained word has absolute pair margin sum <P_q/3, ruling out positivity of the same globally fixed all-strong ordered pair score. Weight by actual complete residual words and actual prefixes as1888. No per-fiber pair choice.

This gives a simple linear parameter-complement condition Δ+2≤1.5q for q≥5, stronger than1891's rational 1.46q threshold, with one transparent rational tangent point and general subset identity. Sharper specific small-q thresholds remain1888 seven D10,1889 six D9. No assumption of actual joint independent uniform words; pair representation only.

---

### 1894 — two genuine crossing free windows: exact effective geometry and sharp private-tail defect

Complement1885/86 beyond actual laminarity, with exact nonlaminar correction (not a false pairwise uniform representation). Freeze any genuine complete retained word and restore exactly two actual mutually incomparable labels x,y, each with its true contiguous legal slot interval based on all actual retained predecessors/successors. Suppose the intervals cross with both endpoints coordered, x left of y (swap names only for evaluating formula; original score directions remain fixed). Denote actual slot lengths a,b, nonempty overlap r, and two nonoverlap private lengths a−r,b−r. No extra actual cross relation. Every slot pair gives one word except a same-slot pair gives two literal orders. Hence true count N=ab+r. True reverse count y<x (y earlier despite later interval endpoints) is exactly r(r+1)/2, since both slots must lie in overlap, and ties contribute one each. Thus P(y<x)=r(r+1)/(2N).

#### Effective geometry preserving every retained comparator
For x, probability of a particular genuine private cell=b/N, overlap cell=(b+1)/N; for y analog a/N or(a+1)/N. Give original overlap cells effective length1, x-only cells length b/(b+1), y-only cells length a/(a+1) (irrelevant outside cells arbitrary positive). Concatenate in actual retained order. Effective intervals lengths
A=N/(b+1), B=N/(a+1), overlap R=r.
Then **all** actual x/retained-point and y/retained-point marginals exactly equal independent-uniform interval-vs-fixed-boundary comparisons in this common effective geometry: actual cell probabilities equal effective cell length divided by own interval length. But the x,y pair itself has a precise defect. Independent uniform comparator reverse probability would be r²/(2AB)=r²(a+1)(b+1)/(2N²); actual difference
P_true(y<x)−P_eff(y<x)= r(a−r)(b−r)/(2N²).
Indeed (r+1)N−r(a+1)(b+1)=(a−r)(b−r). Thus for normalized forward margin m=2P(x<y)−1:
m_true=m_eff−δ, δ=r(a−r)(b−r)/(ab+r)^2≥0.
The discrepancy vanishes when a private tail is empty (laminar nesting, consistent with1886, even though nested reverse count also includes external side), or r=0 (disjoint). For actual genuine crossing (both private positive), exact common geometry preserving retained comparator marginals does NOT preserve pair margin without this defect. This is a constructive limit to naive effective-window equivalence.

#### Sharp universal integer defect
Write x=(a−r)/r,y=(b−r)/r. Then δ=rxy/[r(1+x)(1+y)+1]^2. For fixed r, put p=√(xy), and x+y≥2p. Thus δ≤r p²/[r(1+p)^2+1]^2. Elementary derivative or completing square gives maximum at p²=1+1/r, value 1/[4r(1+√(1+1/r))²]. For r≥2, denominator≥4r·4≥32, so δ≤1/32<2/49. For r1 let integer private lengths x,y≥1, product P=xy. Universal continuous bound in P decreases for P≥2 (maximum at P=2). If P≥4, δ≤4/[(1+2)^2+1]^2=1/25 (using continuous bound monotone after2). Products P1,2,3 correspond to exactly three structural factor possibilities for positive integers (up to symmetry): (1,1),(1,2),(1,3), giving 1/25,2/49,1/27 respectively. Thus exact sharp integer constant
**δ≤2/49**,
achieved at r1 with private lengths1 and2 (a,b=2,3). This is sharp normalized-margin correction, not optimal balanced-pair constant. The actual crossing can be realized by a retained word with four elementary slots and windows [1,2] and [2,4], under appropriate true incomparable labels/exterior predecessor and successor supports. Actual same-slot ordering counted.

#### Fixed score use
Every genuine crossing pair compared in its coordered forward direction has actual margin ≤ effective margin, so for an upper bound on a fixed all-forward positive score no extra correction needed for this pair. If original direction is reverse, add actual correction δ≤2/49 (margin units; raw S=3P−2 contribution correction3δ/2). This can quantify a boundary debt when reducing two actual nonnested windows to a common effective geometry preserving both sets of anchored comparisons. Retain true same-word restoration count N and original comparison weights; outer word direction may vary, so use actual guard or universal correction on each weighted fiber. No claim that an arbitrary many-window crossing family simultaneously admits this effective geometry, no arbitrary joint independence. For more restored labels one can condition on actual other restored words before this two-window step, provided their genuine constraints preserve the two legal intervals and x∥y; sum by original weights. Different pair-conditioned geometries cannot automatically be merged into a single common polytope. No family count.
Explicit sharp actual poset: retained chain t1<t2<t3; free x constrained only x<t2 (hence x<t3), free y constrained only t1<y; no other cross relations. Then x∥y, true original slots are [1,2] and [2,4], a2,b3,r1, N7. The effective common geometry preserves both sets of anchor comparisons and exact crossing margin defect2/49. No artificial cap pair needed.

---

### 1895 — bounded crossing deletion: true laminar conditional geometry and one-exception segment compression

General actual-window decomposition beyond laminarity. Fix genuine complete retained word E. All restored marked names mutually incomparable, with their true contiguous legal windows (actual lower/upper insertion bounds). Make the crossing graph on restored names: edge if two genuine original slot sets overlap and neither contains the other (equal/disjoint no edge). Suppose a fixed named exceptional set D meets every such crossing edge, so remaining windows truly laminar. This is an actual structural guard, not a numerical cap coincidence.

Condition on every genuine reduced restoration word τ of the labels D into E, retaining exact same-slot orders and all true D positions. Every original full restoration restricting to τ corresponds bijectively to legal remaining-name restorations into this new genuine retained word. A remaining name's actual legal window is obtained by splitting each original cell at the placed D names; all new subslots inside that cell have identical membership in any remaining window, since those other labels are genuinely incomparable with D and their original lower/upper boundaries are fixed true E points. Thus inclusion/disjointness of all remaining windows is preserved. Original uniform law conditioned on τ is uniform remaining restorations, exact count W_τ=∏ genuine deterministic laminar insertion denominators from1886. Even without conditionally equaling W across exceptional placements, original full count is Σ_τ W_τ. All remaining-name pair comparators, and those against actual E or D now retained marks, have exact effective real laminar geometry1886 in that fiber; within retained names comparisons deterministic. Any fixed original signed score is evaluated there under same fixed named directions and then weighted by W_τ. A common geometric inequality verified over all genuine τ implies original score inequality. No selected comparisons or cap changes per fiber, no invented equal weighting, and no guarantee that conditional geometry parameter constraints hold merely because original crossing vertex cover small.

#### One exceptional label: exact grouping by genuine endpoint segments
If D={w}, w original legal cells form its actual contiguous interval K. For each original cell j∈K, one genuine reduced retained word has w in cell j. The remaining laminar tree is unchanged; each unique remaining window I has new original slot size a'_I=a_I+[j∈I]. Partitions of K at all actual remaining-window endpoints give contiguous segments of cells with constant membership in every remaining window. Further split at every retained fixed anchor name used by the score (these are genuine fixed boundaries). In one such segment:
* all a'_I and tree subtree counts N_I, m_I constant, so true restoration count W_j and all effective tree factors F'_I=(a'_I+N_I)/(a'_I+N_I−m_I) are constant;
* every cell in segment has same effective cell length ω=∏_{I containing that cell}F'_I. The one cell chosen for w splits into two effective cells each of length ω; all other cell weights fixed;
* each remaining effective window length is constant, and left offset between any nested pair is constant: extra split cell lies consistently inside/outside each relevant prefix of outer window before inner window, because segment does not cross any window endpoint. Remaining/remaining comparators from1886 therefore constant. Remaining/fixed E anchor comparators also constant: whether extra split cell lies before that anchor is fixed throughout segment. W versus fixed E anchors deterministic and constant;
* for comparison of w to a remaining label z, if this segment outside z's actual window then deterministic. Otherwise w is an actual retained point inside z's effective interval, at distance from its effective left endpoint equal to fixed prefix length + ω times (relative cell index within segment +1). This is because w lies between the two equal split subslots. Thus P(z<w) is exactly affine in original cell index, dividing by constant effective |J_z|. Reverse comparison complementary affine.

Consequently for any fixed linear signed pair score (including comparisons to w) the conditional expected score is an affine function of w's actual cell index on each genuine segment, and each such reduced word has the same true W_j. Exact unnormalized contribution of the segment is its length·W_j·[first score+last score]/2 (degenerate one cell identity). No individual cell sign tests, no conditioning on favorable paths, no numerical profile scan. Up to two endpoint values per genuine segment suffice for exact sum (or affine sign if both endpoint scores≤0); segments are defined by true window and compared anchor boundaries, not historical keys. If some segment still has debt, its exact weighted affine sum can be paid by a separate genuine donor segment under the same original score.

This provides one exact path-preserving extension from laminar tree to a crossing graph with bounded vertex cover: conditional decomposition always valid, and vertex cover1 has an especially short actual segment compression. For multiple exceptions, same original cell may contain several actual D names with distinct orders; retain those true orders and completion factors. Do not claim the one-exception affine compression unchanged in higher-dimensional crossing decomposition. No arbitrary internal partial orders among restored names accepted, no D9 source count.

---

### 1896 — any bounded genuine crossing cover: segment occupancy and exact named-midpoint transfer

Strengthens1895 to any fixed exceptional set D whose deletion leaves actual free-window laminar family. Freeze genuine complete original retained E. All restored labels, including D, mutually incomparable; every genuine original legal window contiguous in E's elementary slots. Choose contiguous segments of original cells by all actual endpoints of remaining laminar windows, all actual D legal window endpoints, and all fixed retained anchor names used in the linear comparison score. On each segment S of length m_S≥1, membership in every remaining window and every exceptional label's own legal window, and side of every relevant retained anchor, is constant. No historical profile or guessed cut.

Fix ONLY assignment of each named exceptional label to an actual allowed segment; let k_S be the number assigned there. Every chosen exceptional label genuinely allowed in every cell of its assigned segment. With a particular actual relative order of those k_S names in the segment, their original cell indices form arbitrary weakly increasing sequence
1≤j_1≤...≤j_{k_S}≤m_S.
Each such sequence yields one literal reduced retained word (same-cell order already specified by actual relative order), count binom(m_S+k_S−1,k_S). Since exceptional labels mutually incomparable, all k_S! true relative orders are jointly legal. Different segments ordered physically, independent choice of these reduced allocations; actual reduced word count for this fixed named segment assignment is
∏_S k_S! binom(m_S+k_S−1,k_S).
No fictitious exchange of labels with different full legal windows: conditioning on this assignment restricts each to the same genuine segment when grouped, where all actually allowed. Relative permutations stay true and are counted.

#### Laminar residual true weight uniform over within-segment placements
For every remaining laminar unique window I its new true original-slot count is a'_I=a_I+Σ_{S contained in I}k_S. Every inserted exceptional point splits a slot inside the same membership chain, and residual laminar inclusion/disjointness preserved. Thus all deterministic residual insertion products W, all tree factors F'_I and effective elementary slot weights are constant for this fixed assignment, regardless within-segment cell/order choices. Each original segment now has m_S+k_S genuine subslots, all equal effective length ω_S=∏_{I containing S}F'_I. Every remaining effective window length and pairwise nested left offset are fixed. Residual/residual and residual/original-retained comparisons therefore invariant. Exceptional/original-retained comparisons and exceptional pairs in different segments deterministic by true segment side. Exceptional pairs in same S have conditional comparison probability exactly1/2, because all k_S! relative orders equally weighted by identical W and same weak-slot count; this is conditional exchangeability only.

For a named exceptional w assigned S, conditional on it being the i-th actual name in that segment, its actual weak cell ordinal has mean E j_i=1+i(m_S−1)/(k_S+1). Proof: add i−1 to obtain uniformly chosen strictly increasing k_S-subset of [1,m_S+k_S−1], whose ith order statistic mean is i(m_S+k_S)/(k_S+1) by uniform gap composition symmetry. Its effective position from segment left boundary equals ω_S(j_i+i−1): first j_i old slots before it plus one extra split per earlier exceptional name, even if same original cell. Averaging actual order, E i=(k_S+1)/2 uniformly, yields
**mean effective position of every named exceptional in assigned S = ω_S(m_S+k_S)/2**,
the exact effective segment midpoint. If remaining label z window contains S, 1886 comparison z vs the retained w is affine in that effective position; if disjoint deterministic. Hence after summing all genuine within-segment placements and same-segment named orders, comparisons of w to any residual label equal evaluation at the effective segment midpoint; comparisons between same-segment exceptional names equal1/2 (do NOT treat them as the same deterministic point for strict order). All original pairwise score expectations exactly computable from one enlarged effective laminar geometry and these marked midpoint rules.

Thus exact unnormalized contribution of each fixed NAMED segment assignment to any linear fixed comparison score =
[count(segment choices)=∏ k_S! binom(m_S+k_S−1,k_S)] × [true residual restoration count W] × [one explicit pairwise score expectation].
Sum over genuine allowed named segment assignments; no individual original cell allocations or internal exceptional permutations remain. This is a true bounded-cover reduction, complexity located in assignments to actual endpoint segments rather than every cap profile/slot tuple. If k bounded, at most (#real segments)^k assignments, but no claim sign follows by counting these; prove common mechanism on actual assignment parameters or pay genuine donors. Could group assignments further only if fixed labels and comparison weights preserved.

For D=1 this midpoint rule is exactly affine endpoint averaging1895. For general D it retains all actual restoring names and their distinct legal segment choices, even when their overall windows cross. No claim of actual joint independent uniforms or nonlinear path-score equality (pairwise only); higher events require actual marked moment formulas with conditioning. No new source-family grade or historical count.
#### Equivalent simultaneous laminar pair geometry after assignment
Instead of representing each exceptional name by its mean position for comparisons with residual labels, assign it an independent uniform point on its enlarged effective segment interval (length ω_S(m_S+k_S)). Every residual effective window either contains that entire segment or is disjoint, since original membership constant. Exceptional segments mutually disjoint or equal. Thus the resulting effective intervals of *all* restored labels form one laminar family. Uniform-vs-residual comparison for a nested/disjoint segment has exactly the same midpoint/deterministic probability as above; exceptional pairs within same segment become independent same-interval probability1/2 and across segments deterministic, matching all actual pair margins. Retained fixed score anchors lie at segment boundaries/outside because included in the segmentation, so their comparisons also exactly represented. Therefore conditional only on the true named segment assignment (not individual exceptional cell/order), all pair margins relevant to the fixed score equal those of independent uniforms on this laminar effective family, with exact true mass ∏ k_S!binom(m_S+k_S−1,k_S)·W. This is stronger than merely summing affine scores and provides an exact real-laminar pair representation after bounded crossing cover decomposition. It does NOT preserve exceptional comparisons to an unsegmented retained point internal to its segment; if those matter, split there too. Nor does it represent joint label order events (pairwise only). No new sign claim absent a true laminar score inequality.

---

### 1205kx — actual internal twin block packing in the empty unique-cross soft domain

Independently audited conditional theorem. No source-count assertion. The same genuine empty P support guard of 1205kw is used: D(i)=L, D(j)=L∪{e}, U(j)=T, U(i)=T∪{u}, e∥u. Q consists of ALL other labels incomparable to both i,j, each above every L and below u, with arbitrary actual internal order and actual upper support in T. In particular each q∈Q is incomparable to e (otherwise e<q<u contradicts e∥u, or q<e<j contradicts q∥j). Let b=|Q|, H=T\U(u), where U(u)⊆T is the actual strict upset. H is an actual downset of T, |H|≤7 because u is incomparable with every H member and with e,j. All actual T relations are retained.

For any q∈Q put M_q=T\U(q). This is a downset of T contained in H, because q<u. Write d_q=|D_Q(q)|, s_q=|U_Q(q)|. The actual incomparable neighbors e,i,j and b−1−d_q−s_q other Q labels consume  b+2−d_q−s_q of the degree budget; hence under Δ≤9,

 |M_q| ≤ 7−b+d_q+s_q.                                         (1)

There are no hidden outside labels: the actual partition is L,T,{e,u,i,j},Q. In particular D(q)=L∪D_Q(q), U(q)={u}∪U_Q(q)∪(T\M_q).

#### 1. General internal twin packing

An internal twin block C⊆Q means that all its labels have identical actual strict D_Q and U_Q (within Q); they are mutually incomparable. They have equal full D, and their full U differ ONLY in their respective omissions M_q. If two have both directed differences at most one, i.e.

 |M_q\M_r|≤1 and |M_r\M_q|≤1,

then they are a fixed balanced pair by the earlier global small-support rotation bound 1205ai (same strict lower set; each directed exclusive upper set at most one). This uses the full actual poset and does not condition on an exterior word. Thus in a hypothetical no-balance poset, omission rows in C form a packing avoiding this relation.

If H is an actual chain, omissions are nested prefixes. Therefore different twin rows have sizes differing by at least two, and a block of size c necessarily spans at least 2(c−1) distinct omission names. If all rows contain a fixed ideal M_* of H, write m_* = |M_*| and B=7−b+d+s−m_* for the common internal d,s. Necessarily 2(c−1)≤B. This immediately closes any violating actual chain-H guard, regardless of all other internal Q labels. If B<0 the degree budget itself is impossible.

#### 2. Two-chain H: a simple coarsened lattice packing

Suppose H has width≤2. By Dilworth (or a given true two-chain partition of H) partition H into chains H_1,H_2, possibly one empty. Any M_q∖M_* is represented by the lengths (a_q,b_q) of its extra prefixes on these two chains after the fixed baseline M_*. The two directed differences of two rows are the sums of the positive coordinate differences, since they are actual nested prefixes on each disjoint chain. Consequently, rows in the same coarsened cell (floor(a_q/2),floor(b_q/2)) have coordinate differences ≤1. If their total sizes differ by at most one, both directed differences are at most one: the only possible directed difference two would require both coordinates increase by one, then the total size difference is two. Hence such a collision gives a full balanced pair. This criterion is applicable to any internal twin block, not only a global antichain.

A particularly useful uniform capacity is B≤2. All extra coordinate points satisfy a,b≥0 and a+b≤2. The only cells are (0,0),(1,0),(0,1), the latter two containing exactly (2,0),(0,2). Inside cell (0,0) the only potentially non-close pair is (0,0),(1,1); all other pairs have both directed differences ≤1. If that non-close pair occurs, (1,1) is close to both (2,0),(0,2), so neither of the other cells may be occupied. Otherwise each cell contains at most one row. Therefore every no-balance internal twin block with B≤2 has size at most three. This uses just the geometric coordinate difference, no probability table or individual cap sign.

#### 3. Actual nonchain examples of the structural guards

Let Q be an actual out-star: one root q0 below all b−1 leaves, leaves pairwise incomparable (and arbitrary true support in T). The leaves are internal twins with d=1,s=0. Every leaf omission M_q contains M_{q0} because q0<q. The common extra-omission budget (1) is B=8−b−|M_{q0}|. If H is a chain and b≥5, 2((b−1)−1)=2(b−2)>8−b, excluding no-balance. If H has width≤2 and b=6, B≤2, and five leaves exceed the packing capacity three. If H has width≤2, b=5 and M_{q0} nonempty, B≤2 again, and four leaves exceed three. All are actual nonchain empty-side support guards, with no restriction on the unintegrated internal T order except stated H chain width. The analogous reversed order applies with the opposite side empty. This is not a blanket nonchain empty-Q theorem.

A separate new pure antichain guard: Q actual antichain b=4, H width≤2. Every q has D(q)=L=D(i), and U(q)=(T\M_q)∪{u}, so any |M_q|≤1 already gives balanced i,q. Otherwise (1) gives 2≤|M_q|≤3. With M_*=∅, the coarsened cells can only be (0,0),(1,0),(0,1); every two rows in one cell have sizes differing ≤1 and hence are close. Four rows exceed three cells. This extends the earlier b=5,6 antichain guard of 1205kw conditional on genuine H width≤2.

#### 4. Exact limitation

For general H width≥3, the two-chain coding is absent. Even when H has width two, increasing the bound B from two to three can allow four rows with no close-pair collision: H two disjoint length-three chains, extra prefix vectors (0,0),(1,1),(3,0),(0,3). Every pair has a directed difference at least two. Such a collection can be realized as true omission ideals among four actual twin leaves of an out-star Q of size five, all above all L, below u, root supporting every T label, with T=H and no u-T relation: q0 precedes all leaves, and all leaves follow L; root precedes all H and each leaf precedes precisely its nonomitted T labels. Add i,j,e,u as in the unique-cross guard, with L empty allowed. This actual finite poset retains the stated support graph and all four omissions; the packing condition alone cannot retire this branch. It makes no claim of a no-balanced-pair poset or failure of another theorem. For example here q0 and some other labels may already give balance. More generally an uncovered packing is only a limitation of this local sufficient guard.

---

### 1897 — bounded crossing deletion: uniform support-sensitive laminar score robustness

Extends1896 with a structural sufficient condition that avoids exceptional named segment assignment enumeration. Freeze a genuine retained word E. Restored marked labels mutually incomparable, each with true actual legal slot interval. Remove a fixed named exceptional set D meeting every actual crossing-graph edge, so remaining windows laminar. Every actual exceptional reduced placement τ splits original cells and preserves residual laminar tree (1895); exact residual comparison geometry from1886. The base comparison law below means same E with D simply omitted; it is an analytical reference, not claimed original uniform law. Fixed original pair score restricted to residual labels and actual E anchors.

For each unique residual laminar window node J define a_J original slot count, m_J own equal-window labels, N_J total residual subtree labels, and T_J=a_J+N_J−m_J>0. Its elementary ordered partition consists of immediate strict child windows H with base mass s_H=a_H+N_H and leftover original elementary cell gaps with mass1 each. Sum these genuine masses=T_J. In actual conditional τ, let k_J=#exceptional labels placed in original cells of J; each child H mass becomes s_H+k_H, each leftover cell mass1+k_cell. Total T_J+k_J. This is exactly the effective interval geometry's relative mass distribution at node J: its own label group scales all cells by F_J uniformly, as do strict ancestors, so those factors cancel normalized local proportions. Thus conditional child/gap selection distribution is a positive mixture of base distribution (fraction T_J/(T_J+k_J)) and actual exceptional count distribution (fraction ε_J=k_J/(T_J+k_J)). No assumption that actual exceptional placements are uniformly distributed.

Define genuine support bound e_J=#exceptional named labels whose actual original legal window intersects J. Then k_J≤e_J and ε_J≤bar ε_J=e_J/(T_J+e_J), regardless of named assignment or overlap among exception windows. These are actual support incidences; may tighten by incompatibility/budget if justified.

#### True nested pair perturbation
For residual label x at node I and label y at strict ancestor J, their pair reverse probability p=P(y<x) in base effective geometry is computed along unique tree path J=J_0⊃J_1⊃...⊃J_d=I. At node K with next child H, let p_K left-of-x probability conditional y's uniform location in that node, and q_K=s_H/T_K base probability of selecting the actual child. Then
p_K=(mass of left siblings/gaps)/T_K + q_K p_H,
terminal p_I=1/2. The same recursion holds with exceptional augmented masses and p'_I=1/2 in each actual τ. In the extra mass mixture, probabilities of left/right/child evaluate as 1,0,p'_H respectively, so an added-mass contribution v_K∈[0,1]. Exact difference
p'_K−p_K=(1−ε_K)q_K(p'_H−p_H)+ε_K(v_K−p_K).
Thus
|p'_K−p_K| ≤ q_K|p'_H−p_H| + bar ε_K max(p_K,1−p_K).
Iterate along actual ancestor path to obtain assignment-uniform perturbation
B(I,J)=Σ_{l=0}^{d−1} [∏_{j<l} q_{J_j}] bar ε_{J_l} max(p_{J_l},1−p_{J_l}),
and |P_τ(y<x)−P_base(y<x)|≤min(1,B(I,J)).
The deep-node uncertainty is attenuated by the genuine base probability of reaching it. Dropping max factors gives a simpler bound; using actual signs of v_K−p_K may sharpen when exception support restricted to a side. Equal-window pair always 1/2 in both laws; disjoint-window pair deterministic, zero perturbation. Comparison with a fixed retained anchor uses same tree recursion following the unique child containing that actual boundary in its interior (if none, terminal node's ordered children/elementary cells decide left/right immediately); same perturbation sum through terminal node. Outside window deterministic. Every score orientation just takes P or 1−P, so same absolute perturbation guard.

#### Fixed-score robust sufficient condition
Let J=Σ λ_{xy}(3·1(x before y)−2) be fixed original signed score with positive fixed weights and comparisons among residual names/actual retained anchors (the exceptional names are not read by this comparison list; if they are, separately bound their positive contribution by at most sum of their weights, or use1896 exact conditional geometry). In each genuine E, suppose base expected score ≤−η, and actual support/tree bound obeys 3Σ_{pairs}λ_{xy} B_{xy}≤η (B=0 on deterministic/equal pairs, min1 if wanted). Then for every true exceptional placement τ, expected same residual score≤0. Sum with the exact true W_τ completion masses, then all original E fibers; no enumeration or per-fiber score change. Contradiction if the original directions all strong. This is a bounded-crossing / actual-omission-support robust transfer theorem, not an assumption that base margin survives arbitrary omitted labels.

A useful assignment-uniform fixed balanced-pair specialization: for residual nodes I⊂J, effective length ratio in any true τ satisfies
|J_eff(I)|/|J_eff(J)| ≥ (a_I+N_I)/(a_J+N_J−m_J+e_{J\I}),
where e_{J\I} counts exceptional named labels whose true original legal window intersects J\I. Proof: exact direct child mass ratio along ancestor chain multiplies intermediate node factors F≥1, so ratio ≥(a_I+N_I+k_I)/(a_J+N_J−m_J+k_J); since k_J=k_I+k_{J\I}, k_{J\I}≤e, and base denominator≥numerator, drop common k_I by monotonic ratio. If 3(a_I+N_I)≥2(a_J+N_J−m_J+e), the same marked pair (one label each node) is balanced in EVERY τ, by nested uniform interval margin bound. If this structural guard holds for the same two actual names in every genuine outer E, then original pair balanced after true weighting. No per-fiber pair selection. This explicitly measures only possible exceptional occupation of the true outer-minus-inner region, not all deleted labels.

All support, tree, and ratio statements refer to actual legal slot windows in each frozen outer word and genuine conditional placements. This is general width/degree-free transfer; no original D9 source count, no arbitrary crossing representation, no assumption of equal exceptional-placement weights.
#### Genuine full-poset example where actual omission support matters
Retained actual chain t1<t2<t3<t4<t5 gives six elementary slots. Two fixed residual labels x,y have true legal windows I=[3,5] (actual t2<x<t5) and J=[1,5] (actual y<t5, no lower anchor). Let k exceptional mutually incomparable labels w_1,...,w_k each have true window [4,6] (actual t3<w, no upper anchor), with no other cross relations. All these restored labels mutually incomparable (their original windows overlap in cells4,5). Every w crosses both I and J, so deleting all k gives the two-node laminar residual tree. Yet J\I consists solely of cells1,2, not touched by any true exceptional legal window. Thus e_{J\I}=0 for arbitrary k. Here a_I+N_I=3+1=4, a_J+N_J−m_J=5+2−1=6; exact robust gate 3·4=2·6 holds, whereas replacing e by k would fail for every k>0. For any true exceptional reduced placement let h=#w in cells4,5 (inside I and J), remaining w in cell6 outside J. Effective length ratio is exactly(4+h)/(6+h); I is the right-end subinterval of J, so original conditional P(y<x)=1−(4+h)/(2(6+h)) in [1/2,2/3]. Same fixed pair x,y balanced after summing genuine exceptional placements, even though many crossing windows exist. Degree of y is 4+(k+1)=k+5, x degree2+k+1=k+3, exceptions degree2+k+1=k+3, anchors at mostk+2; so for k≤5 this is a genuine D10 family, and theorem remains valid for all k without degree restriction. This exhibits actual omission-support complementarity, not simply bounded number of deleted names, and does not require enumerating exceptional assignments. No historical source count.

---

### Genuine support-rank charts and adaptive depth-weighted gap capacity

Use actual antichain B, original full outside order-polytope density Π w_x, true lower/upper supports L,K. As1873 sort the actual L coordinate labels descending and K ascending (a.e. unique, empty-side sentinels). A **support-order chart** consists only of these two actual label permutations; does not fix neutral exterior order, and does NOT choose any original comparison. Top-j gap scaling within L or bottom-j within K preserves these two support orders, hence each such actual chart. All original legal outside edges preserved by the same ideal/filter argument, determinant θ. Thus the unit capacity E S_j≤1 of1873 holds even conditional on any positive-mass actual support-order chart. It also holds conditional on that chart AND the genuine event good: ℓ=max L < t=min K, whenever positive mass, since outward scaling decreases ℓ or raises t and keeps good legal. No probability statement on bad domain inferred from this.

More generally take any collection of nonnegative, finite weights a_j determined solely by the true support label orders (and fixed incidence), across both sides. On each support-order chart scale each actual lower/upper gap g_j by θ^{a_j}, in the outward direction holding the outer sentinel0/1 fixed (equivalently perform the respective gap maps, all other same-side gaps independently scaled). This moves every lower earlier and upper later, preserves support permutations and all actual edges, neutral coords unchanged. The map is injective globally across charts because the preserved support label orders identify the chosen exponents and the inverse; determinant θ^{Σ a_j} from diagonal gap coordinates. Width of each actual B window weakly increases by the sum of removed gaps whose rank is at or above its genuine active support rank. Thus original denominator/image inequality and nonnegative product expansion imply
1≥E[θ^{Σa_j}]+E[θ^{Σa_j} Σ_j (1−θ^{a_j}) S_j],
where S_j is exact supported reciprocal capacity variable from1873. These are true outside-law expectations. Dividing by1−θ and Fatou as θ↑1 gives
E Σ_j a_j S_j ≤ E Σ_j a_j,
provided weights bounded (automatic finite chart space for fixed actual support-dependent weights). Same holds after conditioning on an invariant good chart/event, as its whole domain maps into itself. This is a weighted true capacity, not a new conditional probability law after weighting by arbitrary gap values. It requires weights depend only on preserved support order, not arbitrary coordinates.

Important actual application: n_j=#B names omitting all first j genuine support labels on respective side is FIXED by each true support-order chart, bounded and nonnegative. Choose a_j=n_j. The complete joint gap identity of1874 thus sharpens from sum of separate worst-case n_j upper bounds to
E Σ_j n_j S_j ≤ E Σ_j n_j.
Here Σ n_j is the exact total consecutive omitted depth count of all original B names in these true support orders, not total residual omissions if some later missed labels are nonconsecutive. It is ≤actual total missing incidence, but can be strictly smaller. This keeps correlations between actual rank order and omission multiplicities.

On an individual good chart, set q=max(n_1^L,n_1^U) (0 empty), Q=cardinality of UNION of omitted sets of its two actual extremal support labels (not their sum), M_depth=Σ_j n_j. These are fixed actual graph numbers on that chart, exact #positive-extension labels=Q. Same identity and nonlinear Jensen of1874 therefore give the conditional mean total extension odds Cbar satisfying
M_depth ≥ (w−q)Cbar+(w−Q)Cbar²/(Q−Cbar)
if Q>0 and Q<w; if Q=w use just (w−q)Cbar≤M_depth (no nonlinear bonus), Q=0 gives Cbar=0. Each support label supports at least one B so q<w. The bound on good charts does NOT require global common intersection or uniform q_L+q_U. Summing these bounds under the genuine conditional probabilities of actual charts/good events restores full original law. Together with1877's bad mass estimate this can improve fixed-path balance:
average reverse≥(1−p_bad)/2 − E[C_chart 1_good]/[2(w−1)].
Here the new true per-chart capacities can bound the last term by the original good-chart weighted depth spectrum, or uniform analytic support estimates. This is a structural function of actual graph/rank support orders; strict-proof use should establish a uniform analytic bound or a genuine weighted estimate, not merely scan finite support-order charts for sign.

No assertion of local majority, no change of original fixed path, and no claim of new blanket D9/W5 closure.

---

### Lowest maximum antichain forces strict actual lower-support Hall expansion

In a finite poset P width w, choose one actual maximum antichain B minimizing Σ h(b), where h is longest-chain-ending height. (This is an existence/structural choice, not a probability order.) Let L=∪_{b∈B}D_P(b). For actual lower label l∈L, Supp_B(l)={b∈B:l<b} nonempty, and M(l)=B\Supp_B(l) exact omitted set; l cannot be above any B since B antichain.

**Claim.** For every nonempty actual antichain Q⊆L,
|Q| < |∪_{l∈Q} Supp_B(l)|.
Equivalently |Q|+|∩_{l∈Q} M(l)|≤w−1.
Proof: put X=union support sets. Every name in B\X is truly incomparable with every Q name by definition/polarity, so Q∪(B\X) is a genuine antichain of size w−|X|+|Q|. If |Q|>|X| this exceeds width. If |Q|=|X| it is another maximum antichain. Fix any true Dilworth partition of ORIGINAL P into w chains. Both maximum antichains hit each chain exactly once. The chains meeting common B\X have same element in both; on every remaining chain the paired q∈Q and x∈X comparable. q cannot be above x since q below at least one actual B name, which would yield two comparable B names. Thus q<x on each such chain, h(q)<h(x), and new height sum strictly smaller, contradiction. All used labels remain actual; no probability law is transferred.

Consequences:
* No actual lower support label has singleton support for a lowest max B (Q singleton).
* For any fixed nonempty X⊆B, the genuine set of all lower labels whose supports are contained in X has width≤|X|−1: any actual antichain Q therein has support union⊆X. In particular labels supported by the same two actual B names must form a chain, and there are no labels supported by a lone named B. This is stronger than only width(L)≤w−1.
* Actual mutually non-containing distinct omission signatures give true antichain representatives (1867). Hence their number plus the cardinality of their common omitted intersection at most w−1. With Δ bound, each representative's m(l) additionally ≤Δ−|Q|+1 due true incomparable Q peers and omitted B names.
* Exact dual holds for highest max B chosen by reversed height: strict expansion of actual upper-support antichains into B. No claim of both extrema choices simultaneously.

This is a true support graph necessary geometry independent of no-balance. It complements the full original support probability mechanisms; it does not assert an induced lower-side balanced pair remains balanced in full P or that all missing spectra are characterized by it.

---

### 1205ky — empty soft forced stem and full-support terminal twig; sharper packing OR

Independently audited conditional theorem. Same true actual empty-P unique-cross model as 1205kw and kx. Let Q≥2 have a unique actual minimum q1. By 1205kw, the global fixed comparison Pr(i<q1)≤19/29<2/3 under D9, retaining the entire true Q support and original weights. Thus if no balanced pair, q1 strongly precedes i, writing p1=Pr(i<q1)<1/3.

#### 1. Forced initial stem in an arbitrary nonchain Q

Suppose q1<q2<...<q_r are actual initial forced ranks of Q: they form a chain below every remaining Q label, with no other predecessors. The suffix can have arbitrary branching and actual T supports. Conditional on the real full L,T,e,j,u coordinates, i is uniform on [l,K] where K=min(u, first T coordinate). Every Q coordinate has lower l and actual upper bound at least K (each follows all L, precedes u, and its possible T successors are at or after first T). Now additionally condition on the actual Q ideal I consisting of all labels with coordinates below K, and all coordinates of Q outside I. The earlier I is indeed a downset; the true Q coordinates inside I have uniform order-polytope law in [l,K]: each external actual upper cap is at least K, and comparisons to Q outside I are automatic by actual ideal and coordinate separation. This conditioning does not involve i, which retains its independent uniform law. Given I of size n, each q_k∈I has deterministic internal rank k in every true LE of I, and therefore

 Pr(i<q_k | I, remaining coordinates) = k/(n+1) if q_k∈I, and 1 otherwise.

These are exact insertion/order-statistic probabilities, not changing the original Q or the true weights. For k<r, pointwise p_{k+1}(I)≤((k+1)/k)p_k(I): if both inside exact; if q_k inside but q_{k+1} outside then I ends exactly at rank k (forced prefix!), n=k, and equality holds; if both outside both are1. After the true averaging, p_{k+1}≤((k+1)/k)p_k≤2p_k. Thus in no-balance, p_k<1/3 inductively for the entire fixed initial stem. The same comparison is retained across all actual words.

#### 2. Full-support terminal twig

Suppose there exists a Q label q with U_Q(q)=∅ and D_Q(q) exactly {q1,...,q_k} for some nonempty forced initial stem prefix, and with true M_q=∅ (q supports every T label). Then conditional on the genuine coordinates of all remaining labels except i,q, these two incomparable names have independent uniforms

 i ∈ [l,K],     q ∈ [q_k,K],

with the SAME actual K=min(u,first T). Actual q_k<K because q_k<q. There are no hidden constraints: i has lower L and upper T+u; q has lower L+prefix and upper T+u (internal terminal), incomparable to all other Q labels except its specified predecessors. At fixed other coordinates, put z=(q_k−l)/(K−l) ∈[0,1]. Exact comparison probability Pr(i<q | coordinates)=(1+z)/2. Also conditioning only omits i,q, and Pr(i<q_k | coordinates)=z. Therefore under the ORIGINAL common law (with both actual volume factors retained),

 Pr(i<q) = (1+Pr(i<q_k))/2.

Under no-balance, the forced stem propagation gives Pr(i<q_k)<1/3, hence the right side lies in [1/2,2/3), contradiction. This closes the genuine arbitrary nonchain Q guard of a forced initial stem and an actual full-support terminal twig attached to it. A leaf of an out-star attached directly to its unique root is the simplest instance. No assumption about the remaining Q shape or its deadlines is needed for this twig lemma.

#### 3. Consequences for actual out-stars, complementing 1205kx

Let Q be an actual out-star, b≥3, root q1 and b−1 leaves. In a no-balance poset, every leaf has NONEMPTY M_q, by the terminal twig lemma (r=k=1). These sets are real downsets contained in H=T\U(u), each contains M_{q1}, and degree bound |M_q|≤8−b from 1205kx. Their full D is the same L+q1; full U differ only by actual T omissions. Thus any two leaf omissions with both directed differences≤1 give a fixed balanced pair (global rotation). The new positive lower bound on all leaf omission sizes yields the following exact genuine graph OR:

* If H is a chain, all actual leaf omission sizes in [1,8−b] must be separated by at least two; this requires 2(b−2)≤7−b. For b≥4 impossible. Unlike the previous kx bound requiring b≥5, this closes b4 as well.
* If H width≤2 and b=5, four leaves are impossible. If common baseline M_{q1} nonempty, extra budget B=8−b−|M_{q1}|≤2, so kx's capacity three applies. If M_{q1}=∅, every actual extra vector in the two-chain grid has size in [1,3]. The only coarsened cells (floor(a/2),floor(b/2)) are (0,0),(1,0),(0,1). In cell (0,0), nonempty vectors are (1,0),(0,1),(1,1), all mutually close. In the other cells same-cell vectors have total sizes differing by at most one. Thus at most three rows in a no-balance twin family. For b6, kx already gives the stronger unconditional two-chain capacity. Consequently b≥5 in the present s≤6 guard closes for H width≤2.
* If |H|≤2 and b≥3, any two distinct nonempty subsets of the actual H have both directed differences≤1. There are at least two leaves, so this directly closes even the smallest genuine nonchain b3 out-fork, independent of the shape of H.

These are fixed full-poset comparison guards, with only the genuine actual graph deciding which theorem to invoke; no local exterior-word pair choice. The b4 out-star with width-two H and many omitted labels, and b3 out-fork with |H|≥3, are not claimed by the OR. The same statements reverse to the opposite empty side.

The B=3 four-vector countercontrol from kx necessarily includes the zero vector, which is now genuinely retired by the independent radial/terminal-twig mechanism. Thus these two sufficient proofs are complementary on the actual graph, not just two alternative upper estimates.

---

### 1205la — arbitrary full-support terminal module after a forced stem

Independently audited conditional theorem. This is a true parameter-independent rank sweep over a fixed actual module, not a conditional choice of pair. Retain the empty unique-cross soft model of 1205kw/kx/ky: actual D(i)=L, D(j)=L∪{e}, U(j)=T, U(i)=T∪{u}, e∥u; Q is all remaining names incomparable to i,j, all above L and below u. Q≥2 has a unique actual minimum and a forced initial stem q1<...<qr (these are the first r actual internal ranks in every Q word, all below Q outside the stem). Under D9, kw gives Pr(i<q1)≤19/29<2/3. The exact early ideal rank propagation in ky then forces Pr(i<q_k)<1/3 for every stem rank if no balanced pair. Alternatively, the theorem below needs only the actual fixed comparison p=Pr(i<q_k)<1/3 with the stated full module supports, independent of degree or width.

Take a nonempty set M⊆Q, of size m, such that EVERY x∈M has identical actual outside relations in Q: its actual lower set outside M is exactly the same initial stem prefix {q1,...,q_k}, and its actual upper set outside M is empty. In particular all other Q labels not in the prefix or M are incomparable with every M label. Assume every x∈M has full actual T support (M_x=T\U(x)=∅). Internal M order is arbitrary. All actual remaining support relations of the full poset are retained. Thus in the full poset each M label has common strict lower set outside M equal to L plus that prefix, and common strict upper set outside M equal to T+u, and i is incomparable to all M labels. No assumption that M is a chain, connected, or that its internal conjecture is already proved.

#### 1. Exact true-law rank interpolation

Use the coordinate representation of uniform full linear extensions by normalized uniform volume on the true order polytope. Condition on actual coordinates of all labels outside {i}∪M. Let l=max L (sentinel0 allowed), V=min(u coordinate, first T coordinate with sentinel1 when T empty), and h=coordinate of q_k. Then h∈[l,V) almost surely on positive-volume conditionings because q_k actually precedes M. The conditional i coordinate is uniform in [l,V]. The M region is exactly its actual internal order polytope scaled into [h,V], with volume (V−h)^m e(M)/m!, since all outside lower and upper relations are the actual common ones and i∥M. In particular its internal linear extension is uniform on all L(M), independent of these exterior coordinates, and conditional on its internal word its coordinate ranks are uniform order statistics. This is exact conditioning; the original exterior law includes both the i interval length and M volume and all other real supports.

Write μ_x = E_M rank(x) for the true mean rank in the uniform internal linear-extension law (1-based). At fixed exterior coordinates, conditional E coordinate(x) = h+(V−h)μ_x/(m+1). Independence from i's uniform gives

 Pr(i<x | exterior) = z+(1−z)μ_x/(m+1),  z=(h−l)/(V−l).

Also Pr(i<q_k | exterior)=z. Averaging under the SAME original exterior law gives the exact joint rank interpolation

 Pr(i<x)=p+(1−p) μ_x/(m+1),   p=Pr(i<q_k)<1/3.             (1)

The internal relative probabilities for any two M names are likewise exactly those of uniform L(M) in the original P. Endpoint null intervals are excluded by the true positive conditioned volume.

#### 2. Width-free true strong rank sweep

If M itself has a balanced pair, its actual global probabilities are identical and we are done. Otherwise every pair of its labels has a strong directed orientation (including comparable pairs). These orientations form a total transitive order x1,...,xm. Indeed any directed triangle would have three individual event probabilities >2/3, but its three cyclic events have sum at most2 in each literal total word, impossible. A tournament without directed triangles is transitive. This is the actual global strong order on fixed names, not a choice dependent on exterior coordinates.

For the first and last labels, linearity of ranks gives
 μ_{x1}=1+Σ_{z≠x1} Pr_M(z<x1) ≤ (m+2)/3,
 μ_{xm}=1+Σ_{z≠xm} Pr_M(z<xm) ≥ (2m+1)/3.
(Strict when m>1; weak stated for m=1 too.)

For m≥2 and adjacent x,y in that fixed strong order, every other z lies either before both or after both in the strong order. Consequently Pr_M(z<x), Pr_M(z<y) are both in [0,1/3) or both in (2/3,1], so their absolute difference is ≤1/3. The mutual two terms in their rank difference contribute 2Pr_M(x<y)−1, of absolute value at most1. Therefore

 |μ_y−μ_x| ≤ 1+(m−2)/3 = (m+1)/3.                        (2)

No monotonicity of the expected ranks themselves is needed. This inequality is for consecutive ACTUAL strong ranks in one fixed full distribution.

By (1), first comparison f_1=Pr(i<x1)≤p+(1−p)(m+2)/(3(m+1))<2/3: the RHS increases in p, at p=1/3 it is ≤2/3 for every m≥1, and p<1/3 makes it strict. The last comparison f_m≥p+(1−p)(2m+1)/(3(m+1))≥1/2>1/3. For m≥2, (1)-(2) give every consecutive jump |f_{j+1}−f_j|≤(1−p)/3≤1/3. If none lies in the closed interval [1/3,2/3], first f<1/3 and last f>2/3, requiring a consecutive jump strictly exceeding 1/3, contradiction. For m=1 the first and final conditions already force its f in the balanced interval. Thus a fixed actual balanced pair (either within M or between i and a fixed M label) exists. This proof invokes no assumption about an internal balanced-pair theorem.

#### 3. Meaning and scope

This extends the earlier single terminal twig identity in ky (m=1), and any terminal chain branch, to arbitrary genuine terminal modules with nonchain internal order. For instance a forced initial Q stem can have several mutually incomparable residual components, and if one component has full support of all T and all its labels follow the entire stem, it is exactly such an M. No restriction is placed on the other components or their partial T supports. This supplies a structural alternative to omission packing: in a hypothetical no-balance empty soft poset, each such residual component must contain at least one genuine omitted T name. This statement is conditional on a true common outside support module, not just a common physical cap in a single exterior word. No new source count, no blanket empty Q closure.

#### 4. Small partial-support genuine module reduction

Even if an actual terminal module M has a common partial T support rather than full T support, all its labels still have identical full outside strict lower and upper sets. Conditional on exterior coordinates, their common interval can have a different upper cap from i, but uniform internal linear extensions of M are still the exact global internal law. In the present D9 soft model |M|≤6. If M is not a chain, it necessarily has a balanced pair, with the following short reduction to already established width-two theorem (Linial): if its width is two use that theorem. If its width is at least three, choose an actual maximum antichain A inside M. There are at most three exterior names z∈M\A, each comparable to at least one A label by maximality and of one true polarity (below some A labels or above some, never both by transitivity). Give each a bit b_z(x), for x∈A: 1 if z is lower and supports x, or if z is upper and does not support x; otherwise 0. If no balanced pair, the sharp global rotation theorem 1205ai implies that every fixed strong i→j in A requires at least two such bits to change 0→1, because their count is precisely |D_M(j)\D_M(i)|+|U_M(i)\U_M(j)|. The no-balance directions on A form a transitive total order; any interior member of three consecutive labels must have at least two bits 1 from the incoming strong edge and at least two bits 0 for the outgoing edge. This needs at least four exterior names, contradicting the true bound three. Thus any nonchain small genuine common-support M has a balanced pair and transfers to full P. This applies to arbitrary common partial T support; the remaining issue for partial-support genuine M reduces to actual chains, not arbitrary nonchain shapes. It uses no width-five classification.

---

### 1898 — directional nested-pair center imbalance: charge each crossing exception at most once

Strengthens1897 for a fixed actual nested residual pair, without enumerating exceptional assignments. Same setup: freeze true retained word E, fixed exceptional cover D, remaining truly laminar windows and actual allowed free restores. Choose actual residual label x at node I, label y at strict ancestor J. Their conditional comparison P_τ(y<x) after any true exceptional placement equals nested effective uniform comparison1886. Write tree path J_0=J ⊃ J_1 ⊃ ... ⊃ J_d=I; at every level l<d the next path child is J_{l+1}. Pre-own mass T_l=a_{J_l}+N_{J_l}−m_{J_l}; let L_l,R_l be base total masses of actual ordered sibling windows and leftover cells strictly left/right of that child (nonempty or zero). Actual exception counts k_l inside J_l, partitions k_l=k_{l+1}+k_l^L+k_l^R according to true location outside/inside that next child. Let F_l'=1+m_{J_l}/(T_l+k_l), g_l'=∏_{j=1}^l F_j' (g_0'=1). All actual original named interval boundaries fixed.

#### Exact centered path identity
For normalized within-node comparison p_l=P(y sampled from effective J_l falls before x), the exact local recursion is
p_l−1/2=(L_l−R_l+k_l^L−k_l^R)/(2(T_l+k_l))
 +(T_{l+1}+m_{J_{l+1}}+k_{l+1})/(T_l+k_l)·(p_{l+1}−1/2),
terminal p_d=1/2 because x is the uniform label of I. Multiplying and telescoping every child numerator as (T_{l+1}+k_{l+1})F'_{l+1}, we obtain exact
p_τ−1/2 = [Σ_{l=0}^{d−1} g_l'·(L_l−R_l+k_l^L−k_l^R)]/[2(T_0+k_0)].
This is the signed left/right sibling imbalance decomposition; all intermediate scalar factors are actual subtree mass multipliers from1886, no score or pair changed. Crucial complementarity: exceptional points INSIDE I appear only in common positive denominator/factor corrections, not direct imbalance. Exceptional points outside J do not enter. Each exception inside J but outside I lies at exactly one level's genuine left/right exit, because these side regions along nested path are pairwise disjoint actual original cells.

#### Uniform structural support bound with one charge per actual exception
Let e_l=#{w∈D: true original legal window of w intersects J_l}, so k_l≤e_l. Define base upper/lower factor products
g_l^+ =∏_{j=1}^l (1+m_{J_j}/T_j),   g_l^- =∏_{j=1}^l (1+m_{J_j}/(T_j+e_j)).
Then g_l^-≤g_l'≤g_l^+. For each actual exceptional name w, define
E_w^L=max{g_l^+: its true original legal window intersects genuine left exit cells at level l}, default0;
E_w^R analog right.
Because w has exactly one actual exit at most (or inside I/outside J), its positive left contribution is ≤E_w^L, its positive right magnitude≤E_w^R. In particular a label whose legal window intersects several latent exits is NOT charged repeatedly. These are fixed actual support incidences, no assignment enumeration.

Let A_l=L_l−R_l, positive/negative parts A_l^+, A_l^−. Define
U=Σ_l[g_l^+A_l^+−g_l^-A_l^−] + Σ_{w∈D} E_w^L,
V=Σ_l[g_l^+A_l^−−g_l^-A_l^+] + Σ_{w∈D} E_w^R.
Exact identity bounds the numerator above by U and below by−V, with true denominator≥2T_0. Thus
−max(0,V)/(2T_0) ≤ p_τ−1/2 ≤ max(0,U)/(2T_0).
If max(U,V)≤T_0/3, same fixed pair x,y balanced for every genuine exceptional placement τ, without enumerating assignments, even where effective interval ratio below2/3 (near-geometric centering may save). If this true guard holds for the same fixed names in every genuine outer E, balance holds in original full law under exact completion weighting. For fixed strong-score upper bound use one appropriate directional side (and actual baseline p) rather than absolute error; this may preserve a strict sign even if opposite-side guard large.

If every possible exception either outside J or inside I, E_w^L=E_w^R=0: they cannot create any new signed sibling imbalance. Moreover when all base A_l share one sign, adding common inner mass h to each k_l monotonically decreases that nonzero centered probability magnitude (denominator grows and every g_l' decreases), moving the actual nested pair toward balance. For mixed signs, do not claim monotone actual p; displayed two-sided bounds remain valid. This strengthens naive bounded-number-of-deletions estimates by actual omission-support and single-exit ownership. Width/incomparability independent, no historical geometry count or novelty claim.

---

### 1899 — shared signed influence capacity for bounded exceptional placements

Assignment-free fixed-score robustness beyond sum of independent pair perturbations1897. Same actual setup: freeze genuine retained word E, mutually incomparable restored labels, exceptional named cover D, remaining genuine laminar windows, exact pair geometry conditional every exceptional reduced placement. Restrict score to fixed residual/residual and residual/retained comparisons (exceptional comparisons can be separately bounded, not silently dropped). Let κ_j=#exception names placed in actual original cell j. Actual κ are nonnegative integer vector, total k=|D|. Extend the exact laminar normalized child/gap mass formulas algebraically to nonnegative real κ for the following derivative inequality only; no virtual poset assignment asserted.

For each nested pair or residual/retained comparison, orient a probability p_K along the unique actual tree path. At a node K with continuation child H, its value is
p_K=(L_K(κ)+C_K(κ)p_H)/T_K(κ),
where T_K base pre-own mass +Σ_{cells inside K}κ_j, L_K base left block mass + left-cell κ, C_K base child mass + child-cell κ. At terminal equal-window pair p_I=1/2 constant; at terminal fixed retained anchor p=L/T with actual left cell indicators (take no child). Probabilities stay in[0,1] for all nonnegative κ. Disjoint/equal pairs fixed.

Write derivatives with respect to original cell coordinates j,l. T,L,C are affine with indicator partials T_j,L_j,C_j∈{0,1}; when K has no continuation child use C=0 and zero child derivative. Exact differentiation:
T p_j = L_j+C_j p_H−T_j p+C (p_H)_j,
T p_{jl} = C_j(p_H)_l+C_l(p_H)_j−T_j p_l−T_l p_j+C(p_H)_{jl}.
The first non-child numerator is bounded in absolute value≤1: if cell j outside K all indicators0; if left it is1−p; if right −p; if in continuation child p_H−p. Thus with base T_K (all actual κ≥0 only increase denominator) and path reciprocal budget
H_K=Σ_{actual nonconstant path nodes M from K to terminal}1/T_M(base),
one has uniformly |p_j|≤H_K by induction, since C/T≤1. Also |p_{jl}|≤2H_K²: induct child bound, then added terms ≤[2H_H+2H_K]/T_K(base)=2(H_K²−H_H²), telescoping exactly. For terminal equal-window constant H=0; terminal anchor contributes reciprocal T. Any coordinate outside top actual window has derivative0. This is a true smooth inequality of the explicit finite rational geometry, not reliance on sampled sign profiles.

#### Shared fixed-score influence and support budget
Let original fixed residual score expectation as function of κ be J(κ)=Σ_{pairs}λ_t(3 p_t(κ)−2) for its declared directions (if using opposite orientation write 1−p_t and include sign), λ_t>0. Define base signed influence at each actual cell j
G_j=∂_j J(0)=3Σ_t λ_t σ_t (p_t)_j(0).
The individual derivatives follow the displayed tree recurrence; the sign cancellations are preserved across ALL fixed comparisons reading the same added slot, rather than bounding each pair independently. G_j is constant on actual segments defined by laminar window endpoints and fixed compared retained boundary names: every derivative indicator of left/right/child membership is then constant. To bound a particular named exception w, let M_w=max_{j in w's genuine original legal cells} G_j (use allowed segments). M_w can be negative; this is guaranteed negative first-order influence, not silently replaced by0.

For comparison t whose top actual window is J_t, let e_t=#exceptional named legal windows intersecting J_t. Only those exceptions can modify its probability, hence Taylor's theorem with integral remainder and uniform Hessian bound gives
|p_t(κ)−p_t(0)−Σ_j κ_j(p_t)_j(0)| ≤ e_t² H_t².
Indeed total κ in J_t≤e_t, all outside derivatives0, and 1/2 sup second derivative ≤H_t². Therefore exact assignment-uniform signed upper bound
J(κ) ≤ J(0) + Σ_{w∈D} M_w + 3Σ_t λ_t e_t² H_t².
Here each actual exception contributes at most one signed base influence (its genuine cell), even if many fixed comparisons read that cell. Distinct actual e_t preserve omission support and deep tree masses attenuate curvature. This is a sufficient condition: if base score plus displayed support influences and curvature≤0 in every true E, then every actual τ conditional score≤0, and original fixed score after exact outer weights≤0. No assignment enumeration/equal-mass assumption, no per-fiber directions, no virtual donor path. If base margin large relative to k/mass, bound can be effective; if tree deep/small masses, use exact1897/98 instead. Comparisons involving exceptional labels themselves need a separate actual bound and are not accounted here.

This provides a concrete first-order signed-capacity with rigorous nonlinear remainder, general width/incomparability independent. Actual support restriction for each M_w and e_t is essential, and the score must be fixed from the original named directions. No new historical source count or novelty claim.
#### Genuine small example: shared influence succeeds when independent absolute defects fail
Retained actual chain t1<t2<t3<t4<t5 (six initial cells). Three residual mutually incomparable probes x1,x2,x3 each have sole true upper anchor t5, so common window J=[1,5]; one exceptional independent w has sole lower anchor t3, window [4,6], genuinely crossing J. No other cross relations. Actual max degree≤7. Fixed six original comparisons t1→x1→t2, t2→x2→t3, t3→x3→t4, all chosen probe-anchor pairs genuinely incomparable. Target cells2,3,4 exactly. Residual base expected sum J0=3·(3/5)−3=−6/5. Node J pre-own T=a+N−m=5, each residual/anchor path H=1/5, e_pair=1. Exact residual score as function of κ is 3·[(3+κ_2+κ_3+κ_4)/(5+Σ_{j≤5}κ_j)]−3. Shared signed derivative G_j at base is +6/25 for target cells2..4, −9/25 for nontarget cells1,5, and0 outside J. Actual w legal cells4,5,6, so M_w=6/25. The uniform curvature penalty from six pair comparisons is 3·6·(1/5)^2=18/25. 1899 therefore gives same actual fixed score ≤−30/25+6/25+18/25=−6/25<0 without assigning w to any slot. In contrast1897 separate absolute pair defect bound has sum 3(1/6)(.8+.6+.6+.6+.6+.8)=2, larger than base margin6/5; it cannot close by that bound. Actual same-law conditional scores are indeed −1 if w cell4, −3/2 if cell5, and −6/5 if cell6 (not needed for proof). This demonstrates real cancellation of signed shared influence, not a fabricated donor or arbitrary source-family claim.

#### Exact zero-curvature numerator transfer for one true common residual window
Special case all residual named probes have the SAME actual legal window I, a initial cells, and are mutually incomparable. Keep fixed score on residual labels and retained anchors. Every residual pair comparison has expected raw S=−1/2 (conditional exchangeability), and comparisons whose retained anchor outside I are deterministic; collect any such constant score terms into C_0 (one fixed real total). For each original cell j∈I define G_j as sum of weighted raw comparison scores of residual-label vs retained-anchor terms if each such indicated residual probe lies in cell j; because all residual probe marginals uniform over current actual legal subslots, this single common cell-score function exactly aggregates the fixed comparative names. Specifically if anchor precedes cell then S_{anchor,probe}=1, S_{probe,anchor}=−2, and otherwise reversed. Different residual probe names may have different comparison lists, but sum remains fixed; no changing orientation. In any actual exceptional placement with κ_j split slots, shared residual window has length a+Σ_{j∈I}κ_j, so exact conditional expected fixed score is
J(κ)=C_0+[Σ_{j∈I}(1+κ_j)G_j]/[a+Σ_{j∈I}κ_j].
Consequently its sign numerator equals a C_0+Σ_j G_j +Σ_{j∈I}κ_j(C_0+G_j), affine in actual placement counts. Let R_0=a C_0+Σ G_j. Each actual exception w contributes C_0+G_j if placed in cell j∈I and zero if outside I. Thus exact assignment-independent sufficient guard
R_0+Σ_{w∈D} max_{j∈actual legal_w} ( [j∈I](C_0+G_j) )≤0.
This is a shared fixed-score numerator budget, no curvature remainder, each exceptional name charged once and actual support can force negative contribution (if every legal cell inside I with C_0+G_j negative). G_j constant on genuine fixed compared-anchor segments. Any score terms involving exceptional labels themselves still need their own actual bound. This exact formula specializes the small example above, and may be especially useful for genuine repeated common-window modules. If several residual common windows are disjoint, analogous per-module affine numerators exist but their denominators differ; don't simply add signs without actual weights or a proven shared price. No source count.

In the one-common-window formula, each fixed comparison term is allocated exactly once: C_0 contains all residual-residual scores and any deterministic residual-anchor scores chosen to be extracted; G_j contains the remaining residual-anchor terms only. One may instead include every residual-anchor term in G_j (deterministic ones then constant over j) and leave C_0 as just residual-residual/other fixed constants. Do not count an extracted term twice.

---

### Transfer signed actual residual-three threshold into general private-slack recurrence

Use 1875's actual B private row slack definition and true rank-gap induction; actual smaller-slack subgroups remain in FULL original P. Incorporate independently established whole-original theorems: residual0 threshold2, residual1 threshold3, residual2 threshold5 (nq with arbitrary genuine common omitted S), residual3 threshold7 (completed actual K7/Q bridge and all SEP/no-double paths, now root+independent accepted). These are precisely usable as private row slack bases: for any actual antichain B, take S to contain every actual outside name incomparable to all B. Every other omitted outside label necessarily is a true partial support (some B comparable, cannot both lower and upper), so the remaining exterior omission count equals the actual private row slack. Conversely if a chosen common omitted S leaves residual≤r, actual private row slack≤r. All original labels and weights retained, no induced-poset transfer. Residual-three theorem for ≥7 names also follows by fixed seven original subset with other B names added to actual common omitted S.

**Improved sufficient recurrence.** Set f(0)=2, f(1)=3, f(2)=5, and f(r)=6·2^{r−3}+1 for r≥3 (so f(3)=7,f(4)=13,f(5)=25,...). Then every actual antichain B of private row slack≤r and size w≥f(r) contains a true balanced pair within B, in full P.

The bases are the accepted above whole-original theorems. For r≥4, assume smaller slacks, no B pair balanced. As in1875, a subgroup simultaneously omitting j distinct actual private support columns has reduced private row slack≤r−j (the omitted columns become genuinely neutral; no new partial columns), so its size≤f(r−j)−1. This gives true max omission multiplicities q=f(r−1)−1=6·2^{r−4}≥6 on either side, and true rank-gap prefix missing bounds n_j≤f(r−j)−1 (zero j>r). With w≥2q+1 true common intersection guaranteed by common support of extremal lower/upper witnesses. The total deterministic missing-count budget for both rank-gap lists is
Msum ≤ 2 Σ_{t=0}^{r−1}(f(t)−1)
= 2[1+2+4+6(2^{r−3}−1)] =4q+2.
By accepted same-full-law joint gap identity 1874, expected total extension odds ≤Msum/(w−q). A fixed majority path has balanced pair if this ≤(w−1)/3. Indeed for w≥2q+1,
(w−q)(w−1) ≥ 2q(q+1) ≥3(4q+2) (q≥6; difference 2q²−10q−6≥0 at q6 and increasing).
Thus contradiction, proving f(r).

If instead using independent new f2=6 from1874 as base with f3=7 accepted, Msum=4q+4 and the same conclusion holds, since 2(q+1)(q−6)≥0. This documents robustness and the distinct proof mechanisms. For large r combine this explicit recursion with the independently proved linear omission staircase or exact actual hybrid spectrum bounds (1871/1869), or asymmetric recurrence (1876) when true sides imbalanced. The threshold is sufficient, not a claim of optimality or external novelty.

For context, BEFORE the accepted f3=7, merely using signed f2=5 with the 1874 nonlinear common-intersection capacity already gave a conservative f3≤9: q4,Q8,M14,w9,c=8/3 yields (w−q)c+(w−Q)c²/(Q−c)=44/3≥14. The new actual residual-three proof is now the stronger genuine base. This note is a transfer of proven mathematical mechanisms, not another external task/shape grade.

Scope clarification: the residual bases (T0, T1, T2, T3) contradict no balanced pair in the specified fixed antichain itself, not a no-balance assumption on outside pairs. Their actual full-P law and subgroup transport are justified by the independent scope reconstruction in Chapter 02 (1437ov). This stronger within-B conclusion is essential to the recursive column bounds above. No induced-P probability transfer.

---

### 1205lb — true partial-support terminal chain after forced stem

Independently audited conditional theorem. Extends 1205la to a genuine chain module with common partial upper support. Maintain the actual empty-side unique-cross soft family of kw/ky: D(i)=L,D(j)=L∪{e},U(j)=T,U(i)=T∪{u},e∥u, Q all other labels incomparable to i,j, all above L and below u. A forced initial stem prefix ending at q_k is known to satisfy the fixed comparison p=Pr(i<q_k)<1/3 in the no-balance hypothesis (kw+ky under D9). The result below can instead assume this actual comparison directly, independently of degree/width.

Let M⊆Q be a nonempty actual chain of length m, whose names have identical full outside lower and upper relations: outside lower set in Q exactly the same entire stem prefix ending at q_k; outside upper set in Q empty; all other Q labels incomparable to M. All M members support the same actual subset T_M⊆T and precede u. Their actual T omission count h0=|T\T_M| need not vanish. Assume h0≤(m−1)/3. Then the actual full P has a balanced pair. This is a sufficient guard, not a bound on every partial-support module.

#### 1. Exact conditional first-label formula and chain sweep

Condition the actual full coordinates outside i and M. Let l=max L (sentinel0 possible), t=min T (sentinel1), t_M=first actual successor coordinate in T_M (sentinel1 if none), and u its real coordinate. Define i-window upper V=min(u,t), M-window upper V'=min(u,t_M), h=coordinate(q_k). Actual V'≥V. Conditional on the full exterior, i is independent uniform [l,V], and M coordinates are the order statistics of m independent uniforms on [h,V']; this is exact actual module geometry, not replacement of the original law. Positively weighted fibers have h<V' and l<V.

Put z=min(1,(h−l)/(V−l)), j=(V'−V)/(V−l)≥0. Then p=E z in the original full law. For h<V, the probability f of i preceding the first actual chain label is the expectation of the conditional minimum's coordinate clamped to [l,V], normalized by V−l. Explicitly integrate its survival law on that interval:
 f = z+(1+j−z)/(m+1) − j^{m+1}/[(m+1)(1+j−z)^m].
For h≥V, f=1 and z=1. Therefore in both cases
 f ≤ (m z+1+j)/(m+1).                                  (1)

If no balanced pair, EVERY label of M must be strongly after i. Proof of this fixed chain sweep: when h<V, additionally condition the actual prefix of M below V, of size n, and coordinates of the remaining chain labels. The early chain is uniform ordered in [h,V], since its cap is at least V; this conditioning is independent of i and retains the true weights. For its actual k-th member if k≤n the conditional probability of i before it is z+(1−z)k/(n+1), and otherwise1. Consequently consecutive probabilities have ratio at most two (if k=n then next is1 and the former at least n/(n+1)≥1/2; if both early immediate; if both late trivial). If h≥V both are1. These inequalities average under the original law, so any comparison <1/3 propagates to the next being <2/3, hence in the absence of balance it must remain <1/3. Last chain label has global probability of i before it at least m/(m+1)≥1/2: at fixed exterior, its rank is the max of m uniforms on [h,V'], which stochastically dominates the max on [l,V] by the common quantile coupling, as both endpoints are no earlier. Thus propagation from any earlier label strongly before i is impossible. In particular the first fixed chain label has Pr(i<M_1)>2/3 if there is no balanced pair.

#### 2. Actual Gamma bound for the cap extension

Here uppercase W=t−l, J0=t_M−t. Condition a genuine entire exterior order of L∪T. This is a true L<T ordinal split by actual i,j relations. W is one unit physical gap and J0 is the sum of h_T actual unit gaps, where h_T equals the number of T labels before the first T_M name (or all T labels if T_M empty). All such labels are actual omissions, so h_T≤h0. If h_T=0, J0=0 and j=0. Otherwise the raw uniform simplex (equivalently independent unit Gamma angular) law, fixing W+J0 and normalized internal J0 proportions, has s=W/(W+J0)~Beta(1,h_T). Fix also the other exterior gaps/coordinates, all L coordinates, and the true u coordinate. This does not alter the base angular law before imposing genuine remaining support/volume factors; u can be integrated with ordinary coordinate measure and later conditioned. Its actual upper cap among T is at or after t_M because M precedes u and all successors of u in T are successors of M. In any case any actual cap before t_M is nondecreasing with W and cannot create a decreasing feasibility indicator.

At this fixed geometry, as W increases with W+J0 fixed, all T coordinates before t_M move weakly right (each is l+W+θ J0 with fixed θ∈[0,1]); all later T coordinates remain fixed. Hence the entire genuine Q feasible region (with u fixed) expands: every Q is above L and below u, its actual T upper constraints relax, internal Q relations stay exactly the same. The i volume min(u−l,W) is nondecreasing in W. The actual left e,j component has exact volume W(D0+W/2), D0=l minus the true latest L predecessor coordinate of e (sentinel allowed), by the same integration of kw; D0 fixed nonnegative, and its only changing cap is t. Indeed these two components at fixed L,T are internally disjoint except their own relations, with no cross constraints. Thus the genuine residual volume factor after extracting W is nondecreasing in s. Any fixed feasible u restriction remains unchanged or relaxes as W increases, so is also nondecreasing. All positive-volume conditionings of this actual law have s distributed as Beta(2,h_T) multiplied by a nonnegative nondecreasing likelihood, with all actual supports and actual normalization retained.

The function J0/W=(1−s)/s is decreasing and integrable under Beta(2,h_T), whose expectation is h_T. Chebyshev/opposite covariance gives E[J0/W | true fixed exterior variables]≤h_T; the inequality extends to possibly unbounded integrand by truncation. If u≤t, j=0; if u>t, V=t and V'−V≤t_M−t=J0, so pointwise j≤J0/W. Using the genuine conditional law and then the original mixture over all true exterior words, angles, and other variables yields

 E j ≤ h0.                                             (2)

No normalization of an independently frozen Q or M reference is used. In particular M volume is included within the changing true Q volume, not discarded. The left W factor comes from the true e,j integration; no degree bound on e beyond the original model is required.

#### 3. Conclusion

Averaging (1) with the original true law, using p<1/3 and (2), gives
 Pr(i<M_1) ≤ (m p+1+h0)/(m+1)
           < (m/3+1+(m−1)/3)/(m+1) = 2/3.
This contradicts the fixed first-chain strong orientation required by the no-balance chain sweep. Thus the asserted partial support guard implies a balanced pair.

For example, an actual terminal chain module of length at least four after the true forced initial stem, all its members omitting the same one actual T name and otherwise supporting T, satisfies this condition without any need for a full-T-support leaf. More generally actual h0 allowed up to floor((m−1)/3). For h0=0 this recovers the chain part of la, whose separate rank-interpolation proof is stronger for arbitrary internal module shapes. The D9 application is only conditional on the genuine actual empty unique-cross graph and stem and module guards, no blanket empty-Q claim or source count.

Explicit u-fixed feasibility check for §2: every actual successor of u belongs to T, and is also a successor of every M label because M<u. Thus in each true T word its first successor cannot occur before t_M. All of these T coordinates are fixed by conditioning W+J0 and later gaps. No T label can precede u in the actual poset, since e<j<T and e∥u; any T predecessor of u would force e<u. Thus moving earlier T coordinates never violates a true T<u relation. The actual u floor from L is fixed, and its relations with i and every Q are integrated exactly as their common upper coordinate held fixed. Its incomparability to e,j introduces no constraint. This establishes that fixing the true u coordinate in the angular proof is legitimate for every actual word under the stated support guard, without equalizing u's conditional distribution across words.

---

### Fractional fixed-majority comparison support-token certificate

Let B be any fixed actual antichain in P, genuine common core D0,U0 and partial supports L*,K* as1863. Full outside law is true Π w_x after conditioning. Fix ANY set E of actual directed pairs x→y on B with their original full-law P(x<y)≥1/2 (ties allowed); this may be an actual majority path, or a real support-dominance subgraph as1872. Fix nonnegative real weights λ_xy on E, not depending on outside coordinates or local signs, W=Σλ>0. We derive purely actual support graph cost bounds for the existence of a fixed pair. No degree/width assumptions, no cap-profile sign test.

#### A. Absolute common-core support cost, arbitrary weighted degrees
Recall A_y=E[(ℓ_y−ℓ0)/w_y], C_x=E[(t0−t_x)/w_x]. For any subset Y⊂B, actual anchored compression only on ∪_{y∈Y}D(y)\D0 is legal (outside predecessors are in that union or D0, where reference floor ℓ0 unchanged). Thus Σ_{y∈Y}A_y≤|∪D(Y)\D0|. Dual for C over any actual source subset. These are true full-law capacities. Define t_y=Σ_x λ_xy (incoming), s_x=Σ_y λ_xy (outgoing). By layer cake of finitely many nonnegative coefficients,
Σ_y t_y A_y =∫_0^∞ Σ_{y:t_y≥v}A_y dv
≤ Σ_{z∈L*} max_{y:z∈D(y)} t_y.
Likewise Σ s_x C_x≤Σ_{z∈K*} max_{x:z∈U(x)}s_x. All sets and maxima actual labels (empty max0).

For every edge, true reverse P(y<x)≥F(A_y+C_x), F(u)=½(1−u/2)_+², by1863. Weighted Jensen shows weighted average of reverse probabilities at least F(C_abs/W), where
C_abs=Σ_{z∈L*}max_{y:z∈D(y)}t_y + Σ_{z∈K*}max_{x:z∈U(x)}s_x.
Thus some fixed actual E pair has both directions at least F(C_abs/W), since all fixed forward probabilities≥1/2. If C_abs≤τW, τ=2(1−sqrt(2/3)), balanced. This generalizes fixed paths: λ=1 and vertex nonrepeated roles give ordinary support-union cost, but arbitrary fractional repeated roles are legitimate. The bound does not require choosing a conditional comparison.

#### B. Relative actual active witness token cost
Let μ_{y,z}=E[(ℓ_y−ℓ0)/w_y ·1_{z actual argmax D(y)}] for z∈L*, similarly ν_{x,z}=E[(t0−t_x)/w_x ·1_{z actual argmin U(x)}] for z∈K*. Empty support gives zero, unique witness a.e. These are nonnegative actual demands. 1866 proves every actual ideal I in L* has Σ_{z∈I,y}μ_{y,z}≤|I|; every actual filter J in K* has Σ_{z∈J,x}ν_{x,z}≤|J|. Thus lower masses may be transported to actual lower tokens p∈L* with p≤z, each token total capacity1 (Hall for arbitrary demand subset by taking downward closure); upper to p≥z in K*. Split transport by actual named y or x submass if needed. This retains every original active witness, not an unverified capacitated graph.

For a fixed edge x→y, actual reverse relative demand is
d_xy=E[(ℓ_y−ℓ_x)_+/w_y+(t_y−t_x)_+/w_x].
By 1864 true pair-envelope trimming, P(y<x)≥F(d_xy). If lower difference positive, y's actual max predecessor witness z lies in D(y)\D(x), and difference≤ℓ_y−ℓ0. Thus
d_xy≤Σ_{z∈D(y)\D(x)} μ_{y,z} + Σ_{z∈U(x)\U(y)} ν_{x,z}.
For weighted edges, define
c_{y,z}=Σ_{x:(x,y)∈E, z∈D(y)\D(x)} λ_xy,
d_{x,z}=Σ_{y:(x,y)∈E, z∈U(x)\U(y)} λ_xy.
Then weighted demand ≤Σ c_{y,z}μ_{y,z}+Σ d_{x,z}ν_{x,z}.
Using actual unit-capacity transported masses, each lower token p can pay only witnesses z≥p and their respective target y, so contribution at most
u_p=max{c_{y,z}: z∈L*,p≤z,y∈B}.
Upper token p similarly v_p=max{d_{x,z}: z∈K*,p≥z,x∈B}. Empty max0. Therefore
C_rel=Σ_{p∈L*}u_p+Σ_{p∈K*}v_p
bounds truedemandΣ λ_xy d_xy. Weighted Jensen gives an actual fixed E pair with both directions≥F(C_rel/W). Take min of valid absolute and relative costs. For λ=1 on distinct-role path subset, each coefficient zero or1, C_rel exactly size of private lower downward closure of exclusive witnesses plus upper upward closure as1866. This is a strictly more general fractional token version.

#### C. Linear optimization and no-balance feasibility obstruction
Normalize W=1. Relative C_rel minimization is an actual finite linear program: nonnegative edge weights sum1; introduce u_p,v_p≥0, impose u_p≥each displayed c_{y,z} for p≤z, v_p≥each d_{x,z} for p≥z, minimize sum tokens. Similarly absolute cost LP. Any EXPLICIT choice of fixed weights with cost≤τ proves balance on E using the theorem. More generally optimum C implies δ(P)≥F(C). This optimization has only actual support graph and fixed majority-edge incidences; it is not a finite sign table on cap profiles or an assertion of local comparison orientations. In a strict analytic use one may exhibit analytic weights/cost bounds; the LP theorem itself is exact.

Equivalent resource obstruction under no balance: each fixed strong edge x→y has d_xy>τ. Thus the actual active-token transport described above gives a feasible fractional assignment of each lower token p (unit capacity) to pairs (actual witness z≥p, actual target y supported by z), and each upper token to (actual witness z≤p, actual source x supported by z). A lower assignment mass contributes simultaneously to precisely those actual edges entering y whose source omits z; an upper assignment contributes to actual edges leaving x whose target omits z. Each strong edge receives total mass >τ. If the actual graph admits no such allocation, original no-balance is impossible. This is a genuine edge resource certificate, not a sufficient condition for a poset to lack balance. It is exactly the linear dual feasibility companion to weighted costs (one token chooses its maximum-cost allowed witness/source or target). Both formulations preserve all actual labels and support comparabilities. They sharpen the support-union and closure capacity functions without asserting a universal D9 classification.

---

### 1205lb sharpening: definitive uniform threshold

#### 4. Sharpened, definitive threshold retaining the truncated i factor

The coarse E j≤h0 bound above can be improved by exactly a factor two without changing any geometry or using independent moments. In the same conditioning of §2, put a=min(1,(u−l)/(W+J0))∈(0,1] and s=W/(W+J0). Then the actual j is exactly (a−s)_+/s, and the ACTUAL i interval volume is (W+J0) min(a,s). After extracting W from the actual e,j volume, preserve this truncated i factor in the reference law: density proportional to s(1−s)^(h_T−1) min(a,s). The remaining true likelihood is (D0+W/2) times the genuine Q volume and any actual fixed-u feasible indicator, nondecreasing in s exactly as in §2. Since j decreases in s, the original expectation is at most the reference expectation. At h_T=0 it is zero as before.

For h_T≥1, write h'=h_T for clarity. Under this reference the unnormalized denominator and numerator are
 D(a)=∫_0^a s²(1−s)^(h'−1) ds + a ∫_a^1 s(1−s)^(h'−1) ds,
 N(a)=∫_0^a (a−s)s(1−s)^(h'−1) ds.
For 0<a<1 their derivatives have N'(a)=∫_0^a s(1−s)^(h'−1) ds, D'(a)=∫_a^1 s(1−s)^(h'−1) ds>0. The ratio N'/D' is nondecreasing, because the numerator increases and denominator decreases. Both N,D vanish at zero, so N(a)/D(a) is a running weighted average of N'/D' over (0,a), hence nondecreasing. By continuity the worst allowed a is1. At a=1 the reference tilt includes an extra s and is Beta(3,h'), giving E[(1−s)/s]=h'/2 exactly (Beta integral). Thus the true same-law uniform bound improves to

 E j ≤ h0/2.                                             (2*)

The conclusion §3 consequently holds under the strictly larger genuine parameter region h0 ≤ 2(m−1)/3. In particular a terminal chain of three actual names, all omitting the same single T label, already closes in the real empty-soft forced-stem model. If the true left e,j volume specializes to W²/2 (D0=0), the same argument uses Beta(3,h') before the truncated i factor and Beta(4,h') at a=1, improving to h0/3; this specialization is not needed and often already closed by other fixed support comparisons. The h0/2 result is the definitive uniform claim, preserving all original weights and the actual u cap.
