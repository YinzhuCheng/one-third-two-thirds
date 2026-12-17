# 双膨胀 · S68–S70 历史与核验

这是 2026 年 9 月的模板族研究，不是 D9 分宽或 B.6 原项验收。

| 历史轮次 | 原结论与原证据（保留原位置） |
|---|---|
| S68 · 可比链外双膨胀 | [报告](../../../S68/REPORT.md) · [数学稿](../../../S68/notes/PROOF.md) · [首次出现计数模块](../../../S68/src/skeletons.py)。S70 的合并推论 S70-OUTER2 继承此轮有限核范围；未重新刊载旧大 CSV。 |
| S69 · 不可比双链与内部标签 | [报告](../../../S69/REPORT.md) · [数学稿](../../../S69/notes/PROOF.md) · [3×50 首副本原校准](../../../S69/evidence/first_copy_3_50.json)。此反例只排固定首副本菜单，不反原猜想。 |
| S70 · 双链全参数 (2/5) | [报告](../../../S70/REPORT.md) · [数学稿](../../../S70/notes/PROOF.md)。S70-UV 主证明不依赖 S68 的大有限核；历史原稿审查状态保留。 |

### 原核验入口

在仓库根运行下面两条只读命令。第一条从 S69 原位置跨轮导入 S68 计数模块，输出可与原校准 JSON 对照；第二条走 S69 分布核的真实 CLI。S70 在这份树内只有报告与证明，**没有另立全证明命令**；不能把下列 S69 对照当成 S70 的全参数验收。

```bash
python3 -B S69/src/first_copy_probe.py
python3 -B S69/src/kernel.py 3 50 --v 33
```

### 实际迁入：只移 S68 一份过程日志

S68 原数学稿第212行的 `PROCESS_LOG.md` 是修补生成器过程的历史文件名，不是原证明运行输入。现在的普通文件为 [S68/PROCESS_LOG.md](S68/PROCESS_LOG.md)，Git blob `1f7a93fd77d5dc50943d72586fdd369862a87538` 原样；旧地址 `S68/notes/PROCESS_LOG.md` 在采用此布局的分支上明确撤去，不做符号链接或空转跳。仍可在[原冻结路径](https://github.com/YinzhuCheng/one-third-two-thirds/blob/d5ff70aa1e6fc9388c75084b76facfef6b942cb8/S68/notes/PROCESS_LOG.md)打开同字节文件。S68 原证明第212行未改；根研究过程的历史引用已指向冻结原件和新地址。明确保留 S68–S70 的报告、数学稿、核验驱动、计数模块和原 JSON。

此试点不迁 S69/S70 文件、不改站点/等级。[返回研究目录](../../../research/README.md)
