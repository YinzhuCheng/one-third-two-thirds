# S91–S99 · 真放行、扰动与择对历史

2026 年 10 月的九个相接研究轮。以下是原报告／证明／已发表核验位置，不是 D9 分宽、B.6 台账或对旧候选作新认证。

| 轮次 | 真证据及范围 |
|---|---|
| S91 | [报告](../../../S91/REPORT.md) · [原证明](../../../S91/notes/PROOF.md) · [原诊断](../../../S91/evidence/check_s91.json)。任意链的分割点惩罚按真原权；仍有低拥挤条件。 |
| S92 | [报告](../../../S92/REPORT.md) · [原证明](../../../S92/notes/PROOF.md) · [原诊断](../../../S92/evidence/check_s92.json)。用联合碰撞取代边缘，原目标可无伙伴；跨块分位数可选固定对。反控不是总猜想反例。 |
| S93 | [报告](../../../S93/REPORT.md) · [原证明](../../../S93/notes/PROOF.md) · [原诊断](../../../S93/evidence/check_s93.json)。真实放行阈值改变时，分别保留非末端原子及末端质量；均匀子序的任意平衡对不能按半数对回搬。 |
| S94 | [报告](../../../S94/REPORT.md) · [原证明](../../../S94/notes/PROOF.md) · [原诊断](../../../S94/evidence/check_s94.json)。两个自由入口下用真实联合生存和 XYZ 安全区，不把群体顺序当成固定标签。 |
| S95 | [报告](../../../S95/REPORT.md) · [原证明](../../../S95/notes/PROOF.md) · [原诊断](../../../S95/evidence/check_s95.json)。真宽三的避入口链和带真实身份的晚期放行；不外推所有宽三。 |
| S96 | [报告](../../../S96/REPORT.md) · [原证明](../../../S96/notes/PROOF.md) · [原诊断](../../../S96/evidence/check_s96.json)。用经典对数凹控制各入口真实尾部，有限位置不是反例点数界。 |
| S97 | [入口](../../../S97/README.md) · [原证明](../../../S97/notes/PROOF.md) · [原诊断](../../../S97/evidence/check_s97.json)。下一轮 S98 仍直接引用这份证明。 |
| S98 | [报告](../../../S98/REPORT.md) · [原证明](../../../S98/notes/PROOF.md) · [原诊断](../../../S98/evidence/check_s98.json)。共享矩阵的链消元和固定方向结论，不是一般平衡对存在性。 |
| S99 | [报告](../../../S99/REPORT.md) · [原证明](../../../S99/notes/PROOF.md) · [依赖](../../../S99/DEPENDENCIES.md) · [核验摘要](../../../S99/evidence/summary.json)。固定入口的后继／分叉与 MC3 小边界保留各自适用条件。 |

### 原命令与本批实际搬迁

在原仓根运行。S92、S93 会原位写生成的证据 JSON，须在**临时 checkout** 执行，不能覆盖刊载证据。

```bash
python3 -B S91/src/check_s91.py
python3 -B S92/src/check_s92.py
python3 -B S93/src/check_s93.py
```

只搬 [S92 当时的下一断点](S92/NEXT_SESSION.md)，普通文件 blob `182931906b30e6c176e7e4336ed3f805800b60a9` 不变。它记的是当时的设问，不是现在的 agent 指令，也不是核验输入。旧活地址 `S92/NEXT_SESSION.md` 在采用此布局的分支上明确撤去；[原发表冻结副本](https://github.com/YinzhuCheng/one-third-two-thirds/blob/d5ff70aa1e6fc9388c75084b76facfef6b942cb8/S92/NEXT_SESSION.md) 和 S92 同轮同步记录中的发表地址仍有效。其余 16 个 S91–S93 文件均留在原路径、原字节，包括相邻轮次共同使用的原证明与程序。S94 及以后的共享核和引用不上移也不重写。

### S94–S96 的原命令与第二批移动

在仓库根运行，下列 S95 命令会生成 `S95/evidence/check_s95.json`；请在**临时 checkout** 使用。当前 S95 程序输出比刊载简本多保留若干分解字段及不带原刊的归档提示，二者已有的共同数值字段相同；本次不回写原证据。S94 和 S96 命令输出到终端。

```bash
python3 -B S94/src/check_s94.py
python3 -B S95/src/check_s95.py
python3 -B S96/src/check_s96.py
```

本批只把 [S96 当时的下一数学断点](S96/NEXT_SESSION.md) 移入历史，普通文件 blob `1e5b8cec5052363df8807fe33f2f35cc2111c6fc` 原样；它仅记录当时的任务，不是当前研究指示，也不被核验器读取。在采用本布局的分支，旧活地址 `S96/NEXT_SESSION.md` 撤去、无替身；仍可用[固定发表版](https://github.com/YinzhuCheng/one-third-two-thirds/blob/d5ff70aa1e6fc9388c75084b76facfef6b942cb8/S96/NEXT_SESSION.md)逐字查。S94–S96 其余 16 个原文件、S97/S98 的既有相对依赖和 HANDOFF 的数学证明位置不变。

### S97–S99 的原命令与第三批移动

在仓库根运行。S97/S98 用绝对临时输出路径；S99 的组合命令用真实相邻文件、会原位写生成证据，须只在**临时 checkout** 执行。

~~~bash
python3 -B S97/src/check_s97.py --output /tmp/s97-check.json
python3 -B S98/src/check_s98.py --output /tmp/s98-check.json
python3 -B S99/src/check_s99.py
~~~

本批只实迁 [S98 当时的下一断点](S98/NEXT_SESSION.md)，普通文件 blob 9c0dfa22af472f136133c388ab24243382f2d939 原样。该页开头的旧相对位置按 **S98 原目录** 解读，可直接用上表的原证明入口。它不是现行 agent 指令或核验输入；在采用此布局的分支，旧活地址 S98/NEXT_SESSION.md 撤去，无重定向，仍可从[固定发表版](https://github.com/YinzhuCheng/one-third-two-thirds/blob/d5ff70aa1e6fc9388c75084b76facfef6b942cb8/S98/NEXT_SESSION.md)获取原文。三个目录其余真正的报告、数学证明、证据、可执行文件与跨轮引用保持原路径和原字节。
