# Original-record crosswalk for the complete gate theorem

The [complete physical-gate theorem](https://github.com/YinzhuCheng/one-third-two-thirds/blob/5d86099b66721415c2e2c1ac1d82efe8f6109b1a/research/d9/D9_TWO_DIRECT_COMPLETE_PHYSICAL_GATE_ALPHABET_W518.md) applies directly to the two independent source records identified by prefixes `7ac` and `22a17`. The original record inspection and the theorem were reviewed separately.

Both records occur in the independent v-first stage-zero packet at record 1111 (rows 0 and 1), mode 0, with no exhausted pivots listed. The two final reference words differ by the order of their last two marked labels. Their closed predecessor masks are exactly
`(0,0,1,1,7,7,23,39,119,503,503)`,
and their bank is exactly
`2[2<1]+[5<4]`.
The native one-based comparison positions are (3,2) and (6,5) for both reference words. The theorem keeps those orientations, weights and real label incidences, and handles both possible actual terminal orders.

For any true parent in the stated width and degree range, the theorem signs every actual exterior order, so summing the original counts gives
(2\Pr(2<1)+\Pr(5<4)>1).
This is incompatible with both reversed-majority probabilities being less than (1/3). In particular no genuine exterior configuration of those two mode-0 rows is left out by a guard on which gate appears first, by an exhausted-(b) assumption, or by a bound on repetition other than the original degree condition. Infeasible abstract cut states need not be verified as realizable words.

An adjacent author-tree record has the same marked ideal and reference orders, but is a different certificate: the old (b) is exhausted there, and its original bank has an extra (8<7) term. It is not a literal original-weight replacement of that other record.

This crosswalk describes proof scope for two already tracked records. It neither adds two records to the original count nor asserts a complete proof of the two-successor branch or D9.

