# Two ways to reinsert two marks in D9

The three-direct-successor continuation has three more full analytic replacements, for 43 of its 174 original rows. The two-point private-chain continuation has twelve more, for 46 of 1,731. These are separate ledgers. The two-successor continuation also adds one analytic transport, for 2,057 of 3,469, and the published D9 theorem remains computer-assisted overall. See [Fathi's original proof and accompanying data](https://doi.org/10.5281/zenodo.23933091).

## Shared release, delayed third mark

Fix a real exterior order throughout. For pairwise incomparable marks a, b, z, suppose a and b share all predecessors, and z additionally requires a mark above every common predecessor. Hold the entire literal word without a, b fixed. Both insertion windows open together; each crosses at most eight retained letters, because the other erased mark already consumes one incomparable neighbor. The extra prerequisite supplies at least two base gaps before z after the shared release (individual caps can of course clip either window).

If a has the longer cap p and b the shorter cap q, with gaps indexed starting at zero, the joint count gives

    P(a < b) + P(b < z) = (q + 2)/(2(p + 2)) + min(1, c/(q + 1)),

where c is the number of base gaps before z after the shared release. When q >= 2, substituting p = 8 and c = 2 gives a minimum of 41/60; the case q < 2 already has b < z. If a has the shorter cap, exchanging their positions gives P(a < b) >= 1/2, and the multiplicity of a later site for b is nonincreasing, so P(b < z) >= 2/9. Each conditional weighted mean exceeds 2/3. These counts distinguish the two literal orders when both insertions occupy the same base gap.

The same argument replaces three nonterminal rows in the three-direct-successor continuation and two nonterminal rows in the private-chain continuation. Strictly larger predecessor sets are not sufficient: their additional predecessor must enforce the delay after the common release. Erasing only the middle mark can give a truly negative conditional group.

## Reinsert the root together with the scored mark

In four of the further private-chain rows, a scored mark x has a single minimal predecessor r, and the objective is 2[x < y] + [x < z]. The y-initial words already have a separate analytic proof. For y late, fix the exterior and the base word after removing r and x. In its ith possible gap, x can be reached in exactly min(i,q) ways, where q is the number of root gaps; this includes the common-gap placement with r immediately before x.

The score is nonincreasing in i. The worst normalized mean can therefore be bounded by extending x to ten sites and increasing the root cap to the number u of base gaps before y. Indeed, increasing q biases min(i,q) toward later i. The predecessor constraints make u and the number v of gaps before z distinct, both at least four. At those extremal caps, the net contribution of the first comparison after subtracting the required mean-one cost is u(3u-19)/2. If u = 4, the second comparison contributes at least 14 because v >= 5; otherwise it contributes at least 10. Both bounds give nonnegative total without computing a cutoff table. Thus the late and initial cases cover each full original bank.

The common principle is to erase both marks whose placements determine the count, then recover the original multiplicities within one actual exterior. The reinsertion rule is different in the two mechanisms: same-gap orientations for incomparable marks, and order-preserving prefix multiplicity for a root and its dependent.

The same root-chain reduction also handles the six weight-3-to-1 rows. In a word with y late, if u = 4 then the only three retained letters before y are its two other roots and the first exterior letter; z requires a different third root, so v is at least six. This excludes the potentially deficient extremum without a cutoff scan. When y is initial and that third root is late, both z and the unscored mark must be late. The only deficient literal tapes then place the root and z at the first exterior rank, before the unscored mark. There can be at most three such tapes, and the already signed all-initial group pays their total debt within the same exterior. This reserve is used once after accounting for its existing obligations.

## Moving an unscored maximal mark to the exterior

The new two-successor replacement uses a different change of conditioning. Relabel its retained ideal after moving an unscored maximal mark into the exterior, without deleting the point from the poset. Fixing that mark's position among the original exterior letters gives a disjoint partition with precisely the same literal completions and scores. The smaller bank already has a proof valid on every genuine fixed exterior, not just those satisfying a canonical selection guard. The strict index stays at 3,466 of 3,469; the new whole row is an analytic replacement inside that existing index.
