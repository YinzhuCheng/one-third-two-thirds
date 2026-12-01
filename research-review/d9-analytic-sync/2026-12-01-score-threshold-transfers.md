# D9 analytic sync: when a release changes

These are separate native continuation trees. The original D9 result is computer-assisted.

| Native tree | Whole pure proofs | New cases in this checkpoint |
| --- | ---: | --- |
| Two-successor | 2,152 / 3,469 | 6e9c885c, b250968c, cc473f4c, 48cc5a7e, 293ecef9, edf8a14c. Strict index unchanged: 3,466. |
| Three-successor | 126 / 174 | #71, #72, #89, #154. The latter treats three linked comparisons together with a separate comparison. |
| Length-two private chain | 430 / 1,731 | #570 now whole pure. All 297 singleton-score rows remain whole pure. |

## Different scores need different transfer arguments

For a changed predecessor relation, keep the same real exterior order and first verify exactly which words are newly admitted and which source constraints survive. In b250968c, every newly admitted word has a scored comparison sufficient to reach the threshold. That pointwise shortcut fails for the neighboring edf8a14c: a genuine exterior has 144 individually negative new words. Nevertheless the original score over all 290 new words at that same exterior is positive; pooling genuine tail positions and retaining their actual multiplicities proves positivity for the entire new region. The old region transfers only after the independent no-table update for 293ecef9.

For cc473f4c and the separately checked opposite-scored 48cc5a7e, the same true lower count of favored placements works regardless of which outer site is longer. Closed-form estimates replace the last endpoint sign tables. For #570 the formerly bearing 120 reduced cells are superseded by analytic prefix and polynomial bounds. These are specific audited cases and do not imply that every neighboring score or change of release admits the same compensation.
