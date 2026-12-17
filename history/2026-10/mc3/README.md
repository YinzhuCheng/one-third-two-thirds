# MC3 · 历史证据与核验

- [S105 固定五对菜单的真反例](../../../S105/REPORT.md) · [S104 双侧条件化与保留的辅助结果](../../../S104/REPORT.md) · [现役依赖说明](../../../S105/DEPENDENCIES.md)。固定菜单被否定，不是否定主猜想。
- [54 点原报告第43行](../../../S105/REPORT.md#L43) · [证书输入](../../../S105/mc3_coupled_search/shrunk_0.json) · [独立核验结果](../../../S105/mc3_coupled_search/verified_shrunk_0.json)。这些普通文件与原执行脚本留在旧路径，不变字节。
- 外部引用可用[原发表冻结树](https://github.com/YinzhuCheng/one-third-two-thirds/tree/d5ff70aa1e6fc9388c75084b76facfef6b942cb8)；例如[冻结报告第43行](https://github.com/YinzhuCheng/one-third-two-thirds/blob/d5ff70aa1e6fc9388c75084b76facfef6b942cb8/S105/REPORT.md#L43)和[冻结真输入](https://github.com/YinzhuCheng/one-third-two-thirds/blob/d5ff70aa1e6fc9388c75084b76facfef6b942cb8/S105/mc3_coupled_search/shrunk_0.json)。

### 本次真正迁入两份历史出版日志

| 旧分支路径（本布局中明确撤去） | 新普通文件 | 等字节原记录仍保留在旧路径 |
|---|---|---|
| `S104/publication_label_slack.log` | [出版日志](S104/publication_label_slack.log) | [结果 JSON](../../../S104/check_label_resolved_slack_result.json) |
| `S105/publication_two_tail_symbolic.log` | [出版日志](S105/publication_two_tail_symbolic.log) | [符号检查 JSON](../../../S105/two_tail_symbolic_check.json) |

两个旧日志 URL 在采用本布局的分支上不再提供，不设置符号链接或空重定向。若引用这两个旧名，请用[原冻结 S104 日志](https://github.com/YinzhuCheng/one-third-two-thirds/blob/d5ff70aa1e6fc9388c75084b76facfef6b942cb8/S104/publication_label_slack.log)、[原冻结 S105 日志](https://github.com/YinzhuCheng/one-third-two-thirds/blob/d5ff70aa1e6fc9388c75084b76facfef6b942cb8/S105/publication_two_tail_symbolic.log)，或上表新位置。这里只承诺已核的回链，不推断所有外部收藏都已更换。

### 从原路径运行真正的证明核验

在仓库根可运行：

```bash
python3 S105/check_full_mc3_root.py
python3 S105/check_full_mc3_root.py S105/mc3_coupled_search/shrunk_0.json
```

前者默认72点，后者显式选择54点。另一个独立核验脚本用原目录相对输入，并生成同名结果；**只在临时检出**中运行：

```bash
(cd S105/mc3_coupled_search && python3 verify_certificate.py shrunk_0.json)
```

### 原完整发表包校验：只在冻结完整树运行

原 `SHA256SUMS` 两份保持原字节。校验发表包时，先在另一个临时检出切到 `d5ff70aa1e6fc9388c75084b76facfef6b942cb8`；不要在当前活工作树用原整包列表判断迁移是否成功。进入这个冻结检出的仓库根，再运行：

```bash
sha256sum -c S104/SHA256SUMS
sha256sum -c S105/SHA256SUMS
```

S104 清单还记录发表时的6个原仓根文件。活研究树不提供原整包布局；这不影响上面的真实证明核验器。

[返回研究目录](../../../research/README.md) · [实体迁移计划](../../../MIGRATION.md)
