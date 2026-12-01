# D9 analytic review, V196: two bands replace a signed table

Whole analytic: two-successor 2,171 / 3,469, strict index unchanged at 3,466; three-successor 141 / 174; two-point private chain 451 / 1,731. The rosters are separate. The original full D9 proof is computer-assisted.

- 73112557 is now independently reviewed whole analytic. The initial replacement removed the original profile sweep but retained a smaller table of signed debts by real cutoff and rank. The new proof removes that remaining table: split actual positions into only two bands, sum their costs by explicit moments, and compare uniform continuous bounds to real initial supply from the same exterior. The old mixed proof is preserved only for historical comparison.
- e16cd7ee has a different score despite sharing much of the placement graph with d809. The analytic proof bounds the actual negative ranks by concavity, with a separate correction when a new true slot opens at a boundary. Five endpoints follow from the proved interval reductions; there is no native cutoff-grid sign test.
- f078 has a reviewed whole mixed proof. Its remaining load-bearing sign table is explicitly not treated as pure analytic.
