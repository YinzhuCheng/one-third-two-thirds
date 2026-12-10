# Width six: proof-grade coverage (2026-12-10)

Denominator: 48,120 normalized true-window multiset–cut keys, not labeled paths. Exact recount uses the 15 nonnegative (a,b) with a+b≤4, six-label multisets, both endpoint minima zero, the common D9 capacity f_a≤1 and n_a+f_a+f_(a+1)≤2, and the 70 monotone cuts with q_b≥4−a for b<4. This yields 15,626 multisets and 48,120 keys. A sector counts only if its stated proof covers all relevant fixed paths on every included key.

| Disjoint audited bucket | Keys | Share |
|---|---:|---:|
| Paper mechanisms tracked below | 872 | 1.81% |
| Additional common finite structural certificates | 42,432 | 88.18% |
| Not counted in the two buckets above | 4,816 | 10.01% |

Paper list: 86 all-shallow keys (00/10/01/11), 725 with exactly one type occurrence outside that set, and 61 with the two exceptional occurrences 20+02 and four shallow labels. This is a tracked lower bound, not an exhaustive upper bound on paper-covered keys. Same-wing 20+20 (or reflection) and smaller separately processed sectors are not credited here before integration.

Additional structured finite bucket: of the 42,138 keys with at most one extreme type (40/04), subtract the 872 already credited on paper. Add 1,166 keys with both extremes but only the separation order of positive weight (q_0=4 or 00 present); the exact shared short-segment tail recurrence covers these. Total with at least one of the two replacement mechanisms is 43,304. The 4,816 residual keys for this conservative partition have both extremes and potentially non-separated orders. Nonforward extreme positions already have a common flow certificate; the main unsimplified full-path branch is the forward pair of endpoints. The true full-depth staircase contributes 56 keys in all, 50 within this residual bucket. These are not 4,816 open validity cases: all 48,120 have the original exact finite proof, and there are smaller structured sectors outside this conservative count.

Proof targets: (i) finish a common signed central-shell/chord guard for the forward-extreme interleavings, starting with one depth-at-most-two insertion into the true full-depth spine; (ii) replace the common finite occupancy-flow and separated-tail recurrences by a proof of a symbolic local payment rule; (iii) lift single-shell paper arguments to genuinely multiple interacting shells without discarding true multiplicities or splitting the original path. Do not count directional-order pruning percentages as key coverage, and do not count a stress test from a non-D9 window family as a true key.
