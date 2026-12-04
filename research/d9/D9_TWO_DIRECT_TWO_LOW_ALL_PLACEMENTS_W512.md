# Exactly two low gates at arbitrary positions in the D9 two-successor family

**Conditional analytic result.** Let the marked ideal on labels 0 through 10 have closed predecessor masks `(0,0,1,1,7,7,23,39,119,503,503)`. The true ambient poset has width 4 or 5 and maximum incomparability degree 9. Outside the ideal there are exactly two low labels: p with literal marked gate 11 and q with literal marked gate 13 or 15. All other exterior labels have literal marked gate 191 (A), 255 (B) or 383 (C). No requirement that either low precede the suffix or that any two exterior labels form a chain. There may be no medium, or no exterior labels other than p,q. Then every actual exterior order has strictly positive sum of the original bank
`6[2<1] + 3[5<4] - 3`.
This covers all actual exterior orders of the stated class. It does not cover an extra low gate, another gate alphabet, or an entire original certificate key.

## 1. Classify by actual order, not by adding relations

Fix one true linear extension E of the induced exterior order. An exterior label before p cannot be above p in the poset; it also cannot be below p, since it requires a marked predecessor absent from p (2 for q, 4 for A/B/C). Each such label contributes a genuine incomparable of p, in addition to its eight marked incomparables. Hence p is first or second. If E starts with q, p must be second. If E starts with A/B/C, then p is second, and q must be 15 and truly above p: literal 13 would give p a second exterior incomparable. If p is first and there is a body gate before q, q must be 15: literal 13 already misses eight marked points and is incomparable both to p (incomparable gates) and the preceding body gate (marked predecessor 4 and the actual order). These alternatives exhaust E.

## 2. The original marked-body partition

Use cuts relative to the seven body points 4 through 10. Retain the literal terminal orientation 9/10. The first five body positions consist of 4 through 8; all orders come from the actual marked predecessors. If a medium appears before C or C is absent, the first medium requires 4,5,7; first B additionally requires 6 at a weakly later cut. Any later C requires 8 and thus occurs only after all five early body points when accounting for the preceding medium. The three opposite-sign pairs
`45678/54678, 45687/54687, 45768/54768`
preserve the relevant cuts. Each of the two additional adverse orders `46578,46587`, when allowed, has its own respectively first or second pair available: rank of 7 is the same, and rank of 6 in the paired words is no later than that rank of 7. The remaining order `57468` is favorable. When C comes first at body cut 4, exactly the possible body triple `45687,46587,54687` satisfies that cut; any later medium requires cut at least 5. Repeated C at cut 4 imposes the same requirement. If first C cuts at least 5, all nine body orders are free. If no body gate exists, all nine are also free.

## 3. Where the genuine slot sums are needed

For root orders 012, 021, 102, its insertions of mark 3 after 0 and before a gate at body cut s number s+3, s+3, s+2 respectively. If all of 0,1,2 precede that gate, this yields N=3s+8 and H21=s+3 for each body. The adverse and favorable total raws are then −3s−6 and +6s+18. Every opposite-sign pair is positive and each adverse/adverse/favorable triple has raw +6.

* **p first, q second.** For s≥1, the first body enforces 0,1,2 before p. At s=0, p waits for 0,1,3 and can precede 2. The three additional words start 013,031,103 before p and then place 2 in its unique slot before the first of q and the first body label; all miss 2<1. Thus the adverse/favorable raws become −15/+18 at s=0. Fix cuts of the body gates and a terminal orientation. If d is the first body gate's cut (d=7 if none) and j is q's cut, sum 0≤s≤j≤d. A triple at fixed j gives −12+6j, and the full nested sum is 3(d+1)(d−4). This is nonnegative at d≥4. For d=3 only the distinct body orders 45768,54768,57468 are possible, equally feasible with all later constraints: they share rank 6 = 4 and rank 7 = 3, with later C only allowed at cut≥5. They have strict stock. In all cases the total is strict, since assigning every body-gate cut 7 is genuinely possible and that packet is positive.
* **p first, first body gate before q.** Here q=15, and the first body gate enforces all four roots, so q adds no constraint on roots or body. Keep its exact cut and every other actual later cut fixed and vary only p's cut s=0,…,d. The same three late-2 words are available at s=0, each with 2 in the only slot after p before the first body label. A triple gives −12+6d>0, as d≥3; the pairs and favorable singleton are already positive.
* **q first, then p.** With q=15 all roots already precede q. With q=13, at cut s=0 the two extra initial orders 023 and 032 are followed by q and then the unique legitimate position of 1, before the first of p and the first body label. The order 203 is not legal because 0<2. Both added words hit 2<1. Thus N=10, H21=5, and the adverse/favorable raw at s=0 is 0/+30. This is strictly positive on every nonempty legal body packet because its pairs and triples each contain a favorable body. At later cuts the ordinary positive pairs, triples and favorable singletons apply. Physical totals and the scope of the theorem are unchanged.
* **A/B/C first, p second, q later.** Both low labels add no root restriction after the first gate, which already needs all four roots. Retain every actual cut, and use s=d in the ordinary root counts, where d is the first exterior cut. Every allowed pair, triple and favorable singleton is positive at its actual complete cuts.

In every case we sum original labelled words and original weights. Conditioning on E is not resampling any of the roots. Summing over E preserves the strict sign under the original uniform measure.

## 4. Physical checks (diagnostic, not load-bearing)

With exterior labels appended after the marked ideal, these exact closed masks give the indicated original fixed-order raw scores:

| Exterior predecessor masks, in the selected true order | N | H21 | H54 | Raw |
|---|---:|---:|---:|---:|
| (11,2239,2063) | 17,388 | 5,970 | 8,276 | +8,484 |
| (11,2431,2063,10431) | 23,616 | 8,118 | 10,058 | +8,034 |
| (11,2239,2303,2063) | 31,614 | 10,848 | 15,244 | +15,978 |
| (191,11,4111) | 8,340 | 2,910 | 4,180 | +4,980 |
| (383,11,4111) | 5,610 | 1,950 | 2,360 | +1,950 |

In this table the order of the masks is ambient label numbering. The selected actual exterior order is that same ascending label order. Antichain and degree checks are on the unmodified parent. The earlier first-two result is [W511](https://github.com/YinzhuCheng/one-third-two-thirds/blob/0490b379d9e3a2cdb46a95b1900bff29f457dfce/research/d9/D9_TWO_DIRECT_TWO_LOW_ALL_ACTUAL_ORDERS_W511.md); the new proof handles the omitted exterior placements and no-medium boundary, using the original bank and no certificate tally changes.

