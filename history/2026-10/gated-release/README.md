# S91–S93 · 真放行、扰动与择对历史

2026 年 10 月的三个相接研究轮。以下是原报告／证明／已发表核验位置，不是 D9 分宽、B.6 台账或对旧候选作新认证。

| 轮次 | 真证据及范围 |
|---|---|
| S91 | [报告](../../../S91/REPORT.md) · [原证明](../../../S91/notes/PROOF.md) · [原诊断](../../../S91/evidence/check_s91.json)。任意链的分割点惩罚按真原权；仍有低拥挤条件。 |
| S92 | [报告](../../../S92/REPORT.md) · [原证明](../../../S92/notes/PROOF.md) · [原诊断](../../../S92/evidence/check_s92.json)。用联合碰撞取代边缘，原目标可无伙伴；跨块分位数可选固定对。反控不是总猜想反例。 |
| S93 | [报告](../../../S93/REPORT.md) · [原证明](../../../S93/notes/PROOF.md) · [原诊断](../../../S93/evidence/check_s93.json)。真实放行阈值改变时，分别保留非末端原子及末端质量；均匀子序的任意平衡对不能按半数对回搬。 |

### 原命令与本批实际搬迁

在原仓根运行。S92、S93 会原位写生成的证据 JSON，须在**临时 checkout** 执行，不能覆盖刊载证据。

```bash
python3 -B S91/src/check_s91.py
python3 -B S92/src/check_s92.py
python3 -B S93/src/check_s93.py
```

只搬 [S92 当时的下一断点](S92/NEXT_SESSION.md)，普通文件 blob `182931906b30e6c176e7e4336ed3f805800b60a9` 不变。它记的是当时的设问，不是现在的 agent 指令，也不是核验输入。旧活地址 `S92/NEXT_SESSION.md` 在采用此布局的分支上明确撤去；[原发表冻结副本](https://github.com/YinzhuCheng/one-third-two-thirds/blob/d5ff70aa1e6fc9388c75084b76facfef6b942cb8/S92/NEXT_SESSION.md) 和 S92 同轮同步记录中的发表地址仍有效。其余 16 个 S91–S93 文件均留在原路径、原字节，包括相邻轮次共同使用的原证明与程序。S94 及以后的共享核和引用不上移也不重写。
