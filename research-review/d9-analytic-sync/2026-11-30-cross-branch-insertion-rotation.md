# D9: actual insertion sites and exceptional successors across branches

This update concerns two certificate trees separate from the original 3,469-row two-successor ledger. It does not change that ledger. The original proof of D9 is computer-assisted; these are analytic replacements for particular certificate inequalities, not a replacement for tree coverage or the separate opening inequalities.

## Three direct successors: 19 new whole rows

Fix one actual exterior order. Delete the charged label x and count the sites into which it can be reinserted. A site before y is good. When a bad site exists, the gaps immediately after a, u, and v are all good: x needs only a, whereas y needs a, u, and v. Only points incomparable with x can create extra bad sites past y. If another incomparable label b is forced before y, at most six bad sites remain, against at least three good.

When b is incomparable with y, delete b as well and group all its reinsertions with the same ordered remainder. Each legal placement after y costs at most one in the signed count 2G−B. There are at most five such placements by the incomparable-degree budget of b. If any exists, minimality of b supplies three earlier placements, each of which adds a fourth good site for x and has signed count at least two. The three groups therefore pay for all late groups in the very same exterior. The one-deletion and two-deletion proofs cover 11 and 8 native single-charge rows, respectively, bringing the tree's separate analytic roster to 24 of 174.

## Two-point private chain: 6 new whole rows

For incomparable x,y, suppose every predecessor of x also precedes y, and let k count the successors of y that are not successors of x. In a bad extension, rotate the literal positions y, its j exceptional successors before x, and x to x, y, those j successors. This is legal: any successor of a delayed point that is not exceptional must follow x. For fixed j, reverse the rotation using the first j exceptional successors in the image. Each image has at most k+1 bad preimages, so the indicated probability is at least 1/(k+2). The bound is sharp for x isolated and the other k+1 elements a chain starting at y. No upper bound on the indicated probability is implied.

Upon fixing the exterior order, adjoin that order as a chain. The exterior successors of each marked point form a suffix beginning after its cutoff. Consequently, k is the count of marked exceptional successors plus max(0, h_x−h_y). The six original rows have no marked blocker and h_x≤1 from its marked incomparable degree of eight, so k≤1 even when the first exterior element blocks y. The rotation preserves the exterior order. The separate analytic roster is now 34 of 1,731.

Related primary source: Lluis Eriksson, 2026-11-29 preprint [Theorem 3.1](https://doi.org/10.5281/zenodo.24649797), proves a two-sided bound under a different, stronger set of hypotheses involving equality of the predecessor sets and upper-set constraints. The arguments here concern a one-sided lower bound and its use at the native fixed-exterior interface. No priority claim is made. Original D9 source: [Fathi v22](https://doi.org/10.5281/zenodo.23933091).
