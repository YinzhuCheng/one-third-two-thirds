# D9 V319 — Exactly three minimal elements
For a finite poset of width at most five and maximum incomparable degree at most nine with exactly three minimal elements, some pair in its complete first two layers is 1/3–2/3 balanced. This closes the exactly-three-minima branch, not the distinct three-immediate-successor bank or all of D9.

Method: fix the literal exterior order of the complete two-layer ideal. The genuine first exterior element must depend on a second-layer mark. Its first actual requirement mask, the occupied later requirement bands, and the cumulative degree bounds determine the allowed placements. Repeated gates yield finite binomial polynomials (each nonidentity transition strictly grows the marked ideal). Sign these on continuous regions using exact coefficients, with a physical surplus split when one extra exterior letter cannot occupy two bands. The real exterior partition keeps original weights and multiplicities. A poset with no balanced pair has transitive strict majority (a directed cyclic triangle would total >2, impossible in any total ordering); the source-bound reverse bank would have strictly negative total score, a contradiction.

| Second-layer size | Canonical types | Legal marked reference occurrences | Original weight banks |
|---|---:|---:|---:|
| 1 | 3 | 26 | 8 |
| 2 | 9 | 195 | 58 |
| 3 | 23 | 1,659 | 187 |
| 4 | 50 | 14,722 | 379 |
| 5 | 89 | 121,882 | 509 |
| Total | 174 | 138,484 | 1,141 |

V318 covered 43,548 occurrences and 712 banks. New, disjoint independent continuous audits: first 29 types 48,250 references/230 banks; next 30 types 38,676/116; final four types 8,010/83. The exact complete crosswalk preserves V318 coordinates and binds each legal marked reference to an original bank that reverses all its comparisons. Reference occurrences are not distinct full posets. Per-cell coefficient arithmetic and finite shape/reversal routing are still verified with exact computation; this is not an enumeration-free hand proof. It replaces individual exterior-cutoff sign checks.

A diagnostic fractional extension gives −21/8 on one native bank when two bands are allocated (1/4, 3/4) of one spare letter. The real split uses one whole letter. One actual fibre has contributions −6,132 and +6,306, total +174 with the original weights.

For replay, use the separately obtained original v22 replication archive and the pre-existing V318 checkpoint. These are inputs, not redistributed here. Run `python replay/three_full_source_bind.py ORIGINAL.zip V318_THREE_NATIVE_REFS_43548.json out.json`. Compare output with `ledger/THREE_NATIVE_REFS_138484.json`. Proof notes include the independent exact sign methods and executable snippets; the independent audit scopes are not summed as if their chart schemas were interchangeable.
