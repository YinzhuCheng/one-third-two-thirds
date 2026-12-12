# 宽六：一枚真中央窗、两纯翼非空且一翼全深一

在真实六窗模型中，取恰一枚实名 \(00\)，其他五枚全为纯窗，两纯翼均非空，其中一翼的全部纯窗深度为一。每窗深度至多四。保留原始窗长积、同隙阶乘、任意事先固定的实名路径及原权 \((5,6,6,6,5)\)。则
\[
 H/Z\le 319/35<28/3,\qquad 28Z-3H\ge23Z/35.
\]
不需要额外的窗型容量验号。真 \(00\) 强制完全分离。可物理反射并同时反转原路径，使全浅翼在右，不重新选路径。

## 同一真权下的势与余价

以独立单位指数隙长作 Gamma 积分；其单项式矩恰保留同隙阶乘。设中央隙为 \(c\)，取真势 \(d_i=M_{i,00}/Z\)。令 \(E_{ij}=M_{ij}/Z-d_i+d_j\)。给定一外隙 \(g\)，固定 \(c+g\) 和其他真实隙，所有含 \(g\) 的旁观窗也含 \(c\)，其长度因子在此分割上恒定；其他窗长对 \(c\) 有非负系数。因此，若已含 \(c^p\) 且固定的其他活动隙不在 \(\{c,g\}\)，将一次 \(g\) 选择改为 \(c\)，质量至少增为 \(p+1\) 倍：对分割上每项 \(c^k\)，精确倍数为 \(p+k+1\)。于是单枚窗的中央质量至少为任一外隙质量的两倍，故
\[
 0\le d_L\le 2/3,\qquad -1/3\le d_R\le0.
\]
只有同时在不同外隙的两活动标记能有余项；真中央的邻边余项为零。同一翼余项沿原槽序带符号；左→右为非正，右→左为非负。

对指定两活动窗，记 \(K(S,T)\) 为保留其他四个真正因素（包括 \(c\)）后，两窗分别取槽集 \(S,T\) 的未归一化矩。两个独特外槽的一步回填倍数为 2，双回填为 6。因此，长宽分别为 \(l,r\) 的跨翼矩形质量 \(B\) 满足
\[
 Z\ge \left(1+\frac2l+\frac2r+\frac6{lr}\right)B .
\]
这里两类单外块按每个实际槽的度数分配，双中央只取一次。真实右纯窗的 \(r=1\)，故右→左 的余价至多 \(1/5\)（\(l\le4\)）。相同的两个右纯窗仍有两个真实因子，其同翼比较和势差均为零。

两枚左纯窗若不等深，写 \(A\) 为共壳，\(D\) 为较深窗的私有远壳，\(l=|A|,r=|D|\)，则 \(l,r\ge1\), \(l+r\le4\)。对真实共壳的两个实名方向换位，余项只剩一个符号的 \(t=K(D,A)\)。还需保留同左共壳碰撞：
\[
 K(A,A)\ge\frac{l+1}{r}K(D,A).
\]
证明是固定 \(A,D\) 两组的总长之和、各组内部的真实比例，以及所有其他隙长；令 \(u\) 为 \(A\) 占两组总长的比例，则基准律为 \(\mathrm{Beta}(l,r)\)。任何旁观左纯窗若接触 \(D\)，已包含 \(A\) 全部槽；否则至多取 \(A\) 一部分且不取 \(D\)。其长度因子随 \(u\) 不减。旁观右纯窗和中央因子与 \(u\) 无关。用 \(u(1-u)\) 倾斜基准律后，\(u/(1-u)\) 与全部旁观因子的乘积同向，故加入真实旁观因素不会使基准矩比 \(E[u^2]/E[u(1-u)]=(l+1)/r\) 下降。

保留 \(D,A\)、\(D,c\)、\(A,c\)、\(c,A\)、\(c,c\) 和 \(A,A\) 六个不同真块。由中央替换及上述共壳碰撞，
\[
 Z/t\ge 1+2/l+(l+5)/r+6/(lr)\ge7.
\]
最后一步令 \(r=4-l\) 取每个 \(l=1,2,3\) 的最小值即可；同深情况余项直接为零。因此同翼的双向余价均至多 \(1/7\)。

## 固定原路径

势差在原权下恰望远镜化为 \(5(d_s-d_t)+d_2-d_5\)。若真中央在首或尾，势分别至多 \(8/3\)、\(13/3\)，其余边权和 23，余价至多 \(23/5\)，都低于 \(319/35\)。

若真中央在内，势至多 6。三条非中央边分成至多两段，其中至少两条相邻，且两条相邻边不能都是实际的右→左。因此实际正向跨翼（右→左）权和 \(W_+\le12\)，全部非中央边权和 \(W\le17\)。左→右余项可弃，其余不属 \(W_+\) 的边用 \(1/7\) 帽，故
\[
H/Z\le 6+\frac{W_+}{5}+\frac{W-W_+}{7}
\le6+\frac{12}{5}+\frac57=\frac{319}{35}.
\]
整证不是在排序路径上求极值；只在原实名路径上用实际中央位次和边权。

## Independent review and exact source alignment

The common-shell collision inequality was independently rederived at fixed actual group totals and proportions, with the correct monotone Beta tilt from every genuine spectator. The disjoint actual fiber terms give a two-sided same-wing residual estimate, not an assumed ordering of the path. The argument then uses only the actual central position and fixed original adjacent edges.

After subtraction of the previous 47,555-key basis, the pinned `models_w6.tsv` (SHA-256 `f8b556678f73c9a2cd93c409cf0253f16208f423d4149e369e7772865d92b1ae`) has exactly 22 zero-mixed cases, all with one true 00, both pure wings nonempty and one true wing entirely depth one. They comprise 10 pure 3+2 and 12 pure 4+1 cases, and are distinct from previously accepted keys. Sorted decimal LF digest `284b450de4e8277a7a977b9a4c36d21300872d9c77231797d9589e11704214d3`.

```text
3162
3259
3270
3450
3452
3580
3582
3714
3725
4099
4165
4775
4777
4905
4907
5330
5332
5534
5545
5919
5985
7691
```
