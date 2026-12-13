# Width four: the three-leaf entrance with v below y

## Fixed comparisons and scope

Let P have width four and maximum incomparability degree at most nine. Its two minimal elements are a and b; all other elements are above a. The seven named elements (a,b,u,v,w,x,y) form an ideal with complete predecessor masks (0,0,1,1,1,7,47). In particular v is below y. On the original linear extensions let δ(E)=3N(E)−N_total. The four events, in order, are u before b, v before u, w before v, x before w. Let M be the number of linear extensions of the complementary induced subposet.

Two separate exact arguments apply:
* If no exterior element has complete predecessor set {a,b}, the vector (3,3,3,2) has score at least 114M.
* If such an exterior element exists, the vector (1,3,3,2) has score at least 96M.

This is a split by an actual order relation in P, not by extension or insertion position. Both bounds are paper proofs. The case v incomparable to y is not covered by this entry.

## Main counting identity and verification scope

For a fixed exterior order, the upper bound of a core element is the number of exterior elements before its first exterior successor (or all of them if there is none). Keep an original order of a,b,x,y. If the allowed insertion positions of u,v,w after a are nested initial segments of lengths U≤V≤W, let B and X count positions before b and x. Provided U≤X, the four event counts under this single completion law are
```
Z  = U (V+1) (W+2)
N1 = min(U,B) (V+1) (W+2)
N2 = binom(U+1,2) (W+2)
N3 = U binom(V+2,2)
N4 = U [(V+1) max(W−X,0) + max(V−X,0)].
```
Insert u, v, w in that order. Each earlier insertion creates one additional admissible position in the later initial segments. If v is after x, it creates an extra position after x for w, yielding the last summand. This is an exact count of all allowed orders, including within one exterior gap.

The no-exterior-{a,b} argument takes the union of the three cases in which the upper bound of u, v, or w is zero. For a zero upper bound of u, nonzero b positions are nonnegative after the two marked counts are combined; sum the remaining positions by two successive discrete-concavity endpoint reductions. For a zero upper bound of v, each fixed y position pays for its own late u positions. For a zero upper bound of w, the u=0 layer remains intact and the positive u layers are nonnegative after summing the v positions. In the other branch, the exterior elements incomparable with v,w,x form a chain. If all three upper bounds are positive, the first exterior element is the actual element with predecessor set {a,b}; thus the upper bound of b is zero and that of u is at least one. After the resulting exact identification of admissibility tests, nested insertions and two discrete-concavity reductions give a bound for every coordinatewise prefix. The two submitted proofs' signed counts and polynomial reductions were independently reviewed. Integer checks were used for review only, not for the proof. No arithmetic tensor geometry theorem is used.

## Source crosswalk

The six complete mode-0 obligations are the seven zero-based record/reference aliases (65,0), (65,1), (71,0), (71,1), (74,0), (74,1), (75,0). Record 74's aliases identify the same normalized obligation, and either possible named y there satisfies v<y. The four comparisons are inverse to the original fixed reference in every alias. The obligation is to exclude that reference under strong majority; equality to the original certificate's coefficients is not required. All six keys and all seven aliases are disjoint from the prior paper set.

* Normalized-key SHA-256: `94f0939c1e1ddf9ddb51f0c415b757e13ff8691dca263ffa8a99d3bbdd051322`
* Literal-alias SHA-256: `f27e735aa6601cb3725a8df12b4202ec565609503a54b63138d9f93c91077c03`
* Updated three-leaf paper-key SHA-256: `6ef4f43d2e7169a85d7eeba7feaa82af6469d833551c88426e4bb57fa16563a9`

The three-leaf paper count is 74/153 (75 source aliases): net +6. The other five double-predecessor keys, with v incomparable to y, retain structured finite proofs. The width-four paper count is 49,083/52,234 formal obligations, not a proportion of all width-four posets.
