# S78–S86 · 真窗口与附接历史

2026 年 10 月的证明、局部边界和原始反控。这里是原证和核验入口，不是 D9 分宽或 B.6 逐键台账，也不把旧稿的研究状态升级为已认证结果。

- **S78–S81：窗口、方差与极限。** [S78 范围审查](../../../S78/REPORT.md) · [S79 联合窗口](../../../S79/REPORT.md) · [S80 外部分类源重查](../../../S80/ACPP_SOURCE_RECHECK.md) · [S81 自治块增长与阈值缺口](../../../S81/REPORT.md)。记录保留原先的限制与待审条款，不把有限检查当一般下界认证。
- **S82：单点／整块窗口勘误。** [报告](../../../S82/REPORT.md) · [数学稿](../../../S82/notes/PROOF.md) · [实际诊断数](../../../S82/evidence/checks.json) · [可执行核验](../../../S82/src/check_s82.py)。这一步是窗口机制的数学修补；旧一般界不能由下方小例核直接认证。
- **S83–S86：有标签转移、部分前驱和条件传递。** [S83](../../../S83/REPORT.md) · [S84](../../../S84/REPORT.md) · [S85](../../../S85/REPORT.md) · [S86](../../../S86/REPORT.md)。各原报告、原范围、脚本和证据仍在原真实地址；S84 报告引用的[探索边界](../../../S84/EXPLORATION.md)也保持原位。

## 实际命令与本次移动

S82 核验使用 Python 标准库，会写固定的原 `S82/evidence/checks.json`，只在**临时 checkout** 的仓库根运行：

```bash
python3 -B S82/src/check_s82.py
```

本次唯一实体移动是 [S82 的过程日志](S82/PROCESS_LOG.md)，原普通文件 blob `7a666b43d611dba79c28a72f8c6557090e9c9401` 原样。日志中提到的算术证据仍以[原位置](../../../S82/evidence/checks.json)为准；日志不是执行输入。采用此布局后，旧活地址 `S82/PROCESS_LOG.md` 明确撤去、不作软链。仍可读[原发表提交的同字节日志](https://github.com/YinzhuCheng/one-third-two-thirds/blob/d5ff70aa1e6fc9388c75084b76facfef6b942cb8/S82/PROCESS_LOG.md)。不搬其余 38 个原文件；S104/S105 和 S68/S71 已选的混合路径不变。
