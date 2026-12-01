# D9 analytic checkpoint: two comparison families close

This update adds whole-row analytic replacements to two separate D9 continuation trees:

| Continuation tree | Previous | Current | Milestone |
| --- | ---: | ---: | --- |
| Three-successor | 65/174 | 72/174 | Every original row with one or two scored comparisons is now pure analytic. |
| Two-point private chain | 68/1,731 | 136/1,731 | All 73 terminal single-comparison rows and all 72 single-direction *4 before 5* rows, over both modes, are covered. |

The original two-successor ledger remains 2,070/3,469 whole analytic, with 3,466 in the strict index and three separate equality witnesses. The continuation ledgers are not added together. This is not a fully analytic proof of D9.

## Three-successor: preserve the favorable words before strengthening

The seven remaining two-comparison rows use the unit bank *2 before 1* plus *3 before 2*. The proof fixes the actual exterior order and counts the literal roof and head positions, not just their rank values. The zero and first middle ranks are pooled. In the first-rank part, relations may be added after verifying that the excluded words are favorable. In the zero-rank part those favorable native words are retained; discarding them can leave a negative strengthened aggregate. The neutral-point insertion count splits into one basic slot per allowed rank plus extra slots that exactly clip a core deadline. This works with both comparable and incomparable roof pairs.

## Private chain: exact multiplicities and an auxiliary association inequality

Deleting a root and its private child leaves a simple restoration rule: if the child uses actual slot i, the root has min(i,q) legal positions, where q is its first blocking slot. That factor is part of the signed count, not an assumption that the child's choices are uniformly distributed. Together with literal-position maps and compulsory early-rank reserves, it closes the remaining rows for *4 before 5* and eight terminal rows for *4 before 3*. The three final *4 before 5* records need a separate same-exterior account because the target has a marked successor.

For terminal *3 before 2*, hold the genuine exterior and a literal roof order fixed. Rank tuples form a finite ordered lattice. A decreasing lower envelope for the signed count can be averaged with uniform weight over the auxiliary tuples; an actual deadline cuts out a decreasing subset, so positive association gives the required lower bound. The unequal numbers of original completions are already accounted for in the signed envelope. When an opposite roof order can be negative, it is paid using a separate reserve in that same exterior order.

The new proofs were independently audited. The exact original record identities, original comparison directions and historical deduplication were checked separately. None of the proofs relies on a finite sign sweep.
