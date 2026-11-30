# D9 fixed-exterior signed transport and reserve

The object remains the degree-nine case of the finite-poset 1/3–2/3 problem. These analytic replacements are for exact subproblems in the existing computer-assisted proof; they do not constitute a full analytic proof of D9. Counts in different trees, and preliminary cutoff profiles, have different denominators.

## Preserve the comparison and transport two counts

Fix the actual exterior linear order. For a neutral-terminal recut in the two-direct-successor tree, the late-pivot subpopulation can contain a negative complete word. So it cannot be discarded merely because the removed label is uncharged. Keep the same exterior and fix a common marked skeleton instead. The original signed contribution of each skeleton has the form
`C × (number of words) − (number losing the remaining comparison)`,
where the retained score C is identical and nonnegative in the source and target.

It suffices to have one positive constant, uniform across skeletons, which lower-bounds the ratio of total multiplicities and upper-bounds the ratio of losing multiplicities. For this native row, choosing 3/11 works at every skeleton: with t marks before the first exterior label and c ≤ t before the first terminal or exterior label, the target has mass 3 times the sum of binomial(t−j+2,2) for j=0,…,c, and losing mass 3. The physical source has mass (3t+11)(c+1), and losing mass 8(c+1)+3. The uniform factor lets us sum against the already proved source inequality even though neither model needs to have a nonnegative score at every skeleton. The complementary early-pivot sector is a direct neutral recut. All cutoffs and same-gap literal orientations remain genuine.

## Boundary work in the other proof families

In the three-direct-successor continuation, fixing one charged mark's genuine rank allows the mandatory initial placements of another charged mark to pay the triangular number of deficient later placements. This replaces native terminal sign checks, independently of the previously handled preliminary screen of 978 profiles.

In the private two-point-chain continuation, a permitted swap makes a weight-two or weight-three comparison win at least half the time. Its contribution alone then pays the weighted third for a bank with one additional unit comparison. This removes the latter comparison's deadline hypothesis on this subpopulation, but does not close entire rows.

In the large two-successor 7d subproblem, neither late opening nor unequal terminal deadlines are a sufficient obstruction by themselves. A bundled double-swap and third legal tape prove one late-gate sector; another restricted exterior family is now signed for all true terminal deadlines. The local packages are not all reusable as additional reserve: where a newer package absorbs an older one it replaces it. The whole 7d row remains computer-assisted in our index.

Source context: [Fathi's D9 proof and companion artifacts](https://doi.org/10.5281/zenodo.23933091).
%EOF%