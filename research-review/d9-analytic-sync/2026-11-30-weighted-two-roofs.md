# D9 analytic review: two weighted rows and a tied-root certificate

The two native records `b57ffbde` and `405d32e7` now admit whole analytic replacements. They have the same marked order and analogous weighted scores, but the proof uses each row's own exterior and its own original comparison bank. With the terminal roles oriented as in b57, the raw score is
`6[2<1] + 6[4<3] + 3[8<7] + 9[9<8] - 8`.

The last obstacle was the adverse terminal orientation: 9 stays available longer than 8, although the weighted score rewards 9 appearing first. The finite sign checks for that orientation are now diagnostics, not proof premises.

* Condition on a true exterior and the **actual** rank of root 1. Keep the two literal orders of gates 5 and 6 when they share a rank.
* The terminal word count and its weighted moment have explicit common-window formulas. Normalize by the initial terminal volume; the resulting lower bound decreases as the longer window grows. This gives a worst-width comparison without requiring a real exterior to attain that width.
* With initial root 1, sum the low gate cells as moment polynomials and bound the remaining positive parts by convexity. Higher ranks use the first two integer moments of their movable slots.
* For a late root, count the early and late losses by their literal site multiplicities. Shape comparisons reduce the large-window cases to a diagonal and a short base. A binomial convolution bounds the diagonal losses, paid once by the mandatory initial-4 stock at the tied gates. The raw margin at the comparison width is at least 74 for root rank one and 30 for root rank two in that sector.

The other pivot and terminal orientations were signed separately. This partition does not assume that an isolated literal gate order must be nonnegative, or that equal exterior ranks mean interchangeable literal slots. It does not import words between the two rows.

The native record `503aeb92` also now has a whole analytic proof. Here the last root sharing gate 5's rank can give a genuinely negative held group (−45 in a width-four, degree-nine example). At each fixed actual rank of gate 5, eight initial-root orders are available on the same exterior. Moving 4 among its earlier legal slots and, separately, placing 6 before 5 gives disjoint reserves for that tied-root debt. The other root ranks need no reserve from this account.

The audited whole-analytic count for the original two-successor branch moves from 2,035 to 2,038. The strict index remains 3,466 of 3,469; the three separately recorded equality witnesses are unchanged. This does not make the original full D9 theorem computer-free.
