# Early Prefixes · B.6 不限度数专题

这条线查作者的 B.6 原终端，不限制宽度或不可比度。它与 B.6 的 D9 限定版、D9 分宽原目录不是同一个验收口径。

- [现役证明正文](../../../d9/EARLY_PREFIXES_B6_UNBOUNDED_VISIBLE_SUCCESSOR_PAPER_2026-12-16.md) · [原行和承重证据索引](../../../d9/D9_ACTIVE_PROOF_EVIDENCE_INDEX.md#early-prefixes-b6-evidence) · [最近一次冻结的整体验收和等级构成](https://github.com/YinzhuCheng/one-third-two-thirds/blob/db065fb892347bbdfb4ac3c647d38f4626402a93/research/d9/EARLY_PREFIXES_B6_UNBOUNDED_VISIBLE_SUCCESSOR_PAPER_2026-12-16.md#L6357-L6361)。
- [本次搬迁对应的冻结九行论证（§81）](https://github.com/YinzhuCheng/one-third-two-thirds/blob/cc29e4c9d0eab852816407de0283ba6eadb63f82/research/d9/EARLY_PREFIXES_B6_UNBOUNDED_VISIBLE_SUCCESSOR_PAPER_2026-12-16.md#L5165-L5229)；[旧路径的原核验器完整字节及行锚](https://github.com/YinzhuCheng/one-third-two-thirds/blob/285637c764f25b8547009a336cd164878315d14d/research/d9/B6_NINE_FOLDED_HEAD_VERIFY_2026-12-17.mjs#L1-L72) 保持不变。

## 独立核验器

[折合真头九行核验器](verify/B6_NINE_FOLDED_HEAD_VERIFY_2026-12-17.mjs)，Node.js 18+，不需要源码目录外的相对输入、安装或联网。在仓库根目录运行任一条：

```bash
node research/early-prefixes/unrestricted/b6/verify/B6_NINE_FOLDED_HEAD_VERIFY_2026-12-17.mjs
node research/d9/B6_NINE_FOLDED_HEAD_VERIFY_2026-12-17.mjs
```

新版目录中的核验器原样 4,668 字节，SHA-256 `6b893c3bc0c68005ffc9867d140f394c4d50cdc94f3b3ff8a91b6b32f4fe9dcc`；旧路径是兼容启动入口，不是第二份实现。根目录和各自目录的启动测试均为 exit 0，实际输出逐字相同：202 根、1,033 叶、122,231 个非零末叶系数。89,292 是原定标位置数，不是这份核验器的新重跑规模。

本次只迁核验器，不搬证明正文，不变动任何原键、范围、统计或核验结果。
