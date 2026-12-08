# D9 width 6 — two-wall fixed-path checkpoint

Status: bounded, independently checked replacement work on the existing D9 route, not a new proof of all width-six or all D9 cases. The source is the version-pinned original width-six antichain model inventory. The full inventory contains 48,120 model rows; the ledger below concerns only the `3,4,4,4` cut with no actual central window.

## Audited source scope

| Actual mixed windows | Source rows | Historically covered | New structural replacements checked | Still open in this ledger |
| ---: | ---: | ---: | ---: | ---: |
| 0 | 730 | 222 | 508 | 0 |
| 1 | 2,248 | 164 | 2,084 | 0 |
| 2 | 3,138 | 69 | 3,069 | 0 |
| 3 | 1,984 | 24 | 1,664 | 296 |
| 4 | 544 | 20 | 0 | 524 |
| Total | 8,644 | 499 | 7,325 | 820 |

Each new row is counted once by its actual window multiset and original two-wall key. The 499 historical rows retain their earlier proof grade. The literal two-mixed branch now has no unassigned source key: the two real mixed marks may be equal, comparable, crossed, or strictly contained. Rows in the different one-wall cut are not counted here even when the window multiset agrees.

## Mechanisms that passed

- **Same-path and true-measure pooling.** The two exterior orders are paired by swapping the adjacent (L_4,U_1) endpoints. All six actual window lengths enter each wall's total mass, and signed moments are combined before normalization. One original labeled path is held fixed.
- **Weighted anchor drift.** Under weights (5,6,6,6,5), subtracting potential differences leaves (5(p_6-p_1)+(p_5-p_2)), not just an endpoint term. Two different true anchors have signed half-rows; they are not treated as identical.
- **Physical incidence accounting.** With three real mixed anchors, an ordinary marked label has one possible incoming and one possible outgoing charge; a path endpoint cannot spend its missing incidence. Actual equal anchors can give exact zero mixed residuals. Actual core/hull changes can reverse and attenuate curvature, but keep separate real densities. A geometric overlap window is not a virtual label or an extra weight.
- **Audit boundary.** Positivity in several branches uses a shared continuous Gamma-moment certificate or a marked local port comparison. It does not depend on checking each native path or sign separately. These are research-internal checks, not a table-free claim, external peer review, or a statement of priority.

## Open work

The remaining 296 three-mixed and 524 four-mixed rows need a verified fixed-path proof under the same physical law. Beyond this ledger, additional exterior-order cuts require their own coverage and comparison arguments. Keep reductions, fixed-path inequalities, and source coverage on separate ledgers.
