# 档案迁入状态与组织

2026-09-30。所有者明确允许公开这两个研究包及其研究内容。

## 实际状态

GitHub 已保存核心入口、研究原则、路线与文献说明、S68 完整证明稿及网站源码。**这不表示两个 ZIP 的全部文件已经进入远端仓库。** 本次运行环境不能直接联网传输二进制；GitHub 连接器支持文本写入，但没有上传本地 ZIP / Release 附件的接口。

本地已展开完整包 215 个文件、阅读包 213 个文件，以及嵌套 S67 原档 1,583 个文件。这个本地组织完成数不冒充远端上传完成数。完整的云端导入尚待原始 ZIP 附件。

原文中的“本包”“本轮”指 S68 交接包及其原有研究，不是这次网站迁移，也不是对迁移完整性的确认。旧原稿中的验证建议保留历史语境；当前研究原则以 [AGENTS.md](AGENTS.md) 为准，数学证明不要求程序性验证。

## 原档布局

| 原始材料 | 导入后的路径 |
|---|---|
| 完整 S68 包的 215 个文件 | 仓库根目录下原有相对路径 |
| 阅读包的 213 个文件 | `archive/reading_kit_S68/` |
| 完整包所含 S67 原始 ZIP | `archive/S67_original.zip` |
| S67 ZIP 内 1,583 个旧文件的展开副本 | `history/S67/`，保持全部原相对目录 |
| 133 份扁平规范报告 | `reports/` |
| 现有文献、注册表和旧指南 | `literature/`、`registry/`、`legacy_registries/`、`legacy_guides/` |

这样既能直接读取历史证明和程序，也保留原始累计 ZIP。阅读包不是完整备份，其特有的限制说明和清单也保留。旧报告中的相对链接应在 `history/S67/` 的原目录中使用。

如果导入材料与现行同路径文件不同，现行研究不被覆盖，原字节保存到 `archive/source_*`。不改写已失败路线，不将旧状态自动升级为新结论。

## 已经准备的附件入口

已创建 [Release 草稿](https://github.com/YinzhuCheng/one-third-two-thirds/releases/tag/untagged-be88c2aa7c78297ea210)，标签为 `s68-source-archives`。此草稿需要所有者登录查看。将原先提供的两个 ZIP 拖入附件区，上传完后发布。

准备草稿的实际运行已成功：[运行记录](https://github.com/YinzhuCheng/one-third-two-thirds/actions/runs/36698284721)。其中 `prepare` 成功、`import` 尚未运行。不能把这个绿色运行记录当作全部档案已导入。

发布后 `.github/workflows/import-archives.yml` 下载这两个原附件，调用 `tools/import_archives.py` 展开文件，提交到 main；原附件继续保留。只使用该仓库工作流提供的临时 GitHub 权限，无需提供个人密钥。

完整导入后会写入 `archive/IMPORT_COMPLETE.json` 和 `.md`，记录源文件数量、时间和冲突保存情况。它们只表示所在副本的文件搬运状态，不证明数学正确。没有新增数学测试、形式化或哈希验收门槛。

文件导入脚本已在本地对原来的两个 ZIP 实际执行，读取 215 + 213 + 1,583 个原始文件条目；没有运行旧研究程序。云端下载、提交的完整路径仍需附件到位后实际完成。

## Vercel 状态

`site/index.html` 为自含静态阅读入口，`vercel.json` 仅发布 `site/`。无数据库、环境变量、在线数学程序或自主后台 agent。已做本地桌面/手机排版查看；这不是线上部署验证。

**本次没有成功部署 Vercel。** 已连接的部署操作返回 `Tool deploy_to_vercel not found`；设计导入操作又只接受其指定来源主机，不支持本仓库 HTML。配置文件不等于成功部署。

在 [Vercel](https://vercel.com/new) 导入 `YinzhuCheng/one-third-two-thirds`，框架 Other，根目录为仓库根目录、输出目录 `site`，不需要环境变量。部署成功后才记录真实网址。无需把完整 ZIP 或大计数表再上传到 Vercel。

## 后续更新

完整导入之后，直接提交新增 Markdown、必要程序或文献笔记，不再反复复制整包。网站源文件变更走其普通 Git 部署；目录在读者打开或刷新时读取 GitHub 的实际文件。它不自动研究，也不把草稿合并解释为定理认证。

## 2026-12-17｜研究分支的实体目录整理预检与试点（尚未迁移正文）

以下从最初的导览和路径预检出发，保留当时的树基线；实际试点的冻结结果见下方。不更改 main、部署、权限、原证或等级。现行[研究总入口](README.md)在数学层用三个并列口径：D9 原目录、Early Prefixes／不限度数、通用机制。**实体目标不是把链接再做一张总表，而是让树可逐级展开。**

### 以现有树为起点

在[研究分支冻结树](https://github.com/YinzhuCheng/one-third-two-thirds/tree/06644055aca65462b6ddf7dd6dddcf650dfd9bc2)读到根层 75 个条目（55 文件夹、20 文件，其中 43 个根层 S 编号目录），完整递归树 3823 个条目、3412 个文件，未截断。research/d9/ 有 1253 个文件，目前 research/ 下只见一个 d9 子目录，不限度数的 B.6 正本和同行核验程序都混放其中。

期望的实体层次（文件逐个按作用域判定，而不是按文件名前缀搬）：

- **根层**保留项目介绍和规则（含 AGENTS）、一个开始入口，以及 research/、tools/、site/、history/；运行所需 .github/、vercel.json 保留原位。旧 CURRENT_RESEARCH、旧入口和仓库规范的调用关系未改前列为兼容入口。
- **research/** 分为 D9 原目录、Early Prefixes／不限度数、通用机制；共同数学结果只有一份正文，其他作用域用交叉链接。D9 宽度验收／去重键，Early Prefixes 中 D9 限定的 B.6 831 行，以及不限度数的 B.6 831 行依然是不同的账。
- **专题内部**才展开正文、独立核验及校准／证据，例如 research/early-prefixes/unrestricted/b6/{proof,verify,evidence}/；目录介绍写清数学假设及哪些核仍承重。
- **history/** 用阶段及专题组织旧 Sxxx，保持 S 编号和原相对证据关系；不以历史内容覆盖现役状态。现有 increments/、reports/、core/、literature/ 与 registry/ 不按名字一锅搬，各自确认用途和稳定标识。

### 两个最小试点及通过条件

1. **B.6 的低风险第一步：** 先在独立候选分支将现有九行独立核验器 research/d9/B6_NINE_FOLDED_HEAD_VERIFY_2026-12-17.mjs 原字节移到上述专题的 verify/；它不导入项目模块、不读其他文件。旧命令保留一个很小的转接入口（转发 Node 参数、退出状态），不是重复存程序。九行核的 PASS、原数字与原证明的回接无变化后，才迁同一专题内其他可独立项目。暂留 B.6 大正文及编号索引的现行真实路径；大量既有冻结行锚可原样用，活支旧行锚不能随短转接文自动保真。带外部作者原证参数和固定 blob 检验的 B6_CONE25… 先保持原接线，单独测试可选 certs.jsonl 输入，再判断是否迁。同一作者 B.6 不另复制整份原表。
2. **S104/S105 原整搬预案（试验未通过，未采用）：** 两目录分别有 65、35 个文件；S104/REPORT.md 已有 ../S105/REPORT.md 的状态修订链接，两目录还各有相对脚本/JSON、日志及原 SHA256SUMS。拟把**两目录整组**移至 history/2026-10/mc3/，而不是只搬两篇报告。同组相对边可在新位仍逐条访问；根 CURRENT_RESEARCH 等入边在同一候选里改指新路径，历史 SHA256SUMS 不重写，其原包相对路径以冻结提交验证。例验收：新位 S104 状态修订能到 S105 的对应反例；两篇报告各至少一条公式/程序链接、一条 JSON/日志链接可读；原仓路径、明确的旧深链接及不可改的原证分别有兼容方案。若未能兼容已用旧路径，不合试点，不以全部迁移完成报道。 **混合试点替代：** 整移的隔离实测通过原命令，但旧分支深链与 raw 访问不保，因此只实际迁走两个无已知活依赖的重复出版日志，原证报告、行锚、证书及执行脚本留普通文件原字节。[MC3 历史与核验命令](history/2026-10/mc3/README.md)列被撤的两个旧 URL、真实新位置和冻结全包校验口径。这不是根层 S 目录整搬。隔离候选经原命令和新旧路径回读后，已按 [56f13df 的相同树](https://github.com/YinzhuCheng/one-third-two-thirds/commit/56f13df247d31da657cf07b664859ce47708591c)合入研究分支；main 未改。

后续两次混合移动也只选单份历史记录：[S68 的过程日志，d546467](https://github.com/YinzhuCheng/one-third-two-thirds/commit/d546467ba19182974639a89ac81fe51bc23e6542)；[S71 的探索笔记，3778146](https://github.com/YinzhuCheng/one-third-two-thirds/commit/3778146b6480c7b4b5c67b04ca49004fe0ac47eb)。[历史及核验页](history/2026-09/chain-expansions/README.md)给出真新址、已撤旧地址、原冻结副本和保留的核验入口；其余原证和原运行依赖未迁。

- **以后几批也只移历史字节：** [S82 过程记录](https://github.com/YinzhuCheng/one-third-two-thirds/commit/9ad111a334c3b7a53ac2b30fa9a4a7f7c8b3e52d)，[S92 旧断点](https://github.com/YinzhuCheng/one-third-two-thirds/commit/ba1f2802fdecea0b6f5080917281288cd9235477)，[S96 旧断点](https://github.com/YinzhuCheng/one-third-two-thirds/commit/137badc033bbaa2f92408007cf5fdae3a9d2cc80)，[S98 旧断点](https://github.com/YinzhuCheng/one-third-two-thirds/commit/5f61575d34f5eef5329db180bd5b745cbe9b6a8f)，都已只合入研究分支。原证及核验从 [真窗口历史](history/2026-10/slot-windows/README.md) 或 [S91–99 真放行历史](history/2026-10/gated-release/README.md) 继续进入。已撤的旧历史文本 URL 有固定原件，不宣称重定向。S98 按两布局实跑五条原命令，六个输出文件完全一致；仅两份 stdout 中用到的临时绝对路径做比较归一。
- **邻批预检，暂不移：** S100、S101 只有各自原报告；S102 的验证日志是反例报告的公开证据链接，共享算式也被后续研究直接引用；S103 有完整发表清单和来源记录。已见的 S109–S112 核验日志均属发表或独立审查包，活路径与冻结包校验暂不可随意拆开。这些暂留不算迁移失败或进度；未新建平行历史页，未动 main 或站点。

### 旧路径与站点边界

1. 先用固定树的 tracked file 清单，用整支 Git 搜索列出 Markdown 相对路径、branch blob/raw URL、行锚、HTML 资源/站点列表、工作流、脚本固定 CWD、import/readFile/清单，以及已知 Notion 外链。对于明确的旧新路径映射可自动查回链、解析相对路径、比较文件 blob 和调用样例；外网既有分享、Notion 未索引对象、字符串动态拼接及分段数学锚需人工补查。GitHub 默认分支搜索不能替代研究分支扫回链。
2. 固定提交的深链接继续按原处读取，无须重写。活支有稳定标题的旧 URL 可留短兼容转接，且先改能控制的活链接；**GitHub 不会把旧 `#L…` 自动跳到新行。** 对仍承重的活支行锚，迁前换成同义冻结链接或保留旧正文位置，不能用空页面冒充兼容。需要保留的旧入口可暂挂根层，直到确知哪些入边已经迁走。
3. 已核实际站点输出是 site/；site/index.html 的起步链接和动态树目前读 main，站点仍是扁平检索（展示前200个）而非研究分支树。候选迁移不能靠推研究分支声称站点已同步。若另按授权更新站点，先加明确的“研究分支”范围，再把 GitHub 真路径渲染为文件夹逐层展开；保留已发布的 /Sxx.html、/toolchain.html、/progress.json 和资源 URL，兼容证据用真实存在的提交。不要触发历史导入工作流：它在发布条件下读原档并写 main，不是目录重排工具。
4. 顺序为：冻结与记录已知回链 → 候选分支只试一组 → 从顶层树展开到真实 proof/verify/evidence，旧入口与已知深链接双检 → 回读后再分批推进。迁移清单只存旧／新真实路径和验证结果，不把原证或大段正文复制到另一套入口。测试路径是整理验收，不是重新数学认证。
