# W570: #363 exactly three true leading c-holes, six near-full first gates

**Theorem.** In original #363 there cannot be more than three genuine leading exterior holes of c. At exactly three, if the first true marked support is one of 109,111,205,207,237,239, the original raw bank 3([u<b]+[c<x])−2 has sum at least +166 in every nonempty original fixed-exterior-order fiber. +166 is attained in a real width4 Δ9 fixture. The later two holes may have any physically legal true marked supports and any compatible genuine exterior dependencies. The proof has exact sector formulas and does not require a case scan over support pairs. This is a new H3 stratum only, not an all-H3 or whole native flag0 promotion.

## Literal original and the degree-saturated outside boundary

Cold binding inherited from W513/W520: Fathi v22 verification/degree_nine/two_chain/length_two_certificates.json (SHA-256 7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83), zero-based #363 flag0: Q=(0,0,1,1,2,5,13,77) on (a,b,u,v,c,x,p,q), reference 01235467, original [[1,1],[9,1]], two unit hits [u<b] and [c<x]. Q is a genuine lower ideal. b<c is the only old comparison involving either b or c, and c has exactly six old incomparables a,u,v,x,p,q. Every exterior label whose old support omits c is genuinely incomparable with c (it cannot precede c in a lower ideal). At Δ≤9 there are therefore at most three such exterior labels in the entire parent. If an actual exterior order has exactly three initial c-incomparables, they are all three actual exterior c-incomparables; **every** later exterior label truly succeeds c, not merely the first one.

Fix true E=(e_1,e_2,e_3,E'), with the three real holes leading, and preserve it throughout. On W520 native continuation, each of the last two holes has a closed c-free exact old support containing a and one of b,u,v; the list of 19 is 3,5,7,9,11,13,15,37,39,45,47,77,79,109,111,205,207,237,239. The count works for any actually compatible c-free ideal even without this source entrance rule. No all-pairs geometric or native-majority realizability claim is needed. Genuine e_i<e_j requires support inclusion and is kept; genuine e_j<e_i excludes this chosen E rather than creating a donor.

First supports 237,239 force all six residual olds a,u,v,x,p,q before e_1. First 109,111 force all but the genuine old maximal q. First 205,207 force all but the genuine old maximal x. Within each pair the smaller mask genuinely misses b and the larger genuinely requires b. Write t=none,q,x respectively. In the missing-t cases every other residual old mark is before e_1; all true old ancestors of t are among those five. Let τ be the number of initial holes truly missing b before the first true b-successor among the three (τ=3 if none); let κ be the corresponding number for t (in the missing-t cases κ≥1). These are measured in the actual exterior order, not imposed common cutoffs.

## Exact original sectors and the actual b stop

Read the original remaining tape after deleting b,c. It contains the true three holes in order with all forced old points before them. Since old Q is an ideal, no exterior predecessor constrains placement of t. Use the following disjoint sectors.

* **All six old points before e_1.** Always possible; all seven genuine old tapes occur. In the old+holes segment there are 9 labels, before first E' if present. Its legal c gaps have indices 0 through 9. True first b-stop is B≤6+τ (if τ=3, B≤9 only because of end of the segment).
* **Early moving t after exactly m holes, m=1,…,κ, but before first E' or end.** There are still 9 labels. The first five old labels are forced, and t is appended after hole m in the reduced tape, fully retaining any later genuine t test. The real first b-stop is B≤5+τ+[m≤τ]. If m≤τ, t actually precedes the b-stopping hole and shifts it one slot. If τ=3 there is no hole b-stop and the same formula gives 9; in particular it retains b after all three holes. For q there are five genuine prefixes of the five forced old labels, and for x there are two.
* **Late moving t in E'.** This exists only if all three holes genuinely miss t. For each actual prefix of E' through the point just before the first true t-successor (or the entire E' if none), putting t after that prefix gives one genuine distinct late gap. The prefix must be nonempty; t after the three holes but before first E' was already an early m=3 sector. Denote the number of these genuine late positions by ℓ, zero if E' absent or κ<3. All old points except t and both b,c lie before first E'; that exterior really succeeds c. Thus this part of the tape has 8 labels before restoring b,c, and the real b cap is B≤5+τ (true stopper or actual last gap). There is a unique original suffix per chosen late slot, with no renormalization. Old q has three internal incomparables b,c,x, so here ℓ≤3; old x has five b,v,c,p,q, so ℓ≤1. The exterior three holes add their three genuine misses when ℓ>0.

In every sector restore literal b,c to gaps 0≤B≤C≤M−1, where M=10 in the first two sectors and 9 in the third. Ties are b then c; \(B\le L\) is the cap just derived. This is an original-word bijection. u is already before the first hole, so [u<b]=[B≥r] with r its actual rank. For early x, [c<x]=[C<s] for its actual (possibly hole-shifted) rank s; for late x it is automatically 1. e_2/e_3 have no additional old labels to test other than b and t, already paid by their respective first actual requirements. All actual exterior predecessors are respected by fixed E, and all marked points except possibly t are ahead of first E'. For a fixed suffix t position, later true tests of t are respected by its actual first-stop check. No ghost b slot is used.

## Exact sector formula and original strict sign

For nonnegative L with L≤M−1, write (A_M(L)=sum_{B=0}^L(M-B)) and (C_L(s)=sum_{C=0}^{s-1}(min(C,L)+1)). In a sector with d genuine old tapes, original
N=d A_M(L), U=N−M∑r+∑binom(r,2).
The latter formula is sound since all r≤3 and L≥5. X is (sum C_L(s)) over tapes unless x is late, in which case X=N. These are unnormalized hit counts.

The seven full old tapes are a,u,x,v,p,q, and the two adjacent u/v orders after a followed by any one of the three placements of x relative to p<q. Thus r=2 four times, r=3 three times and s=3 once, 4/5/6 twice each; (d,∑r,∑binom(r,2))=(7,17,13), X=98. When t=q is not before the holes, the five true q-last old tapes yield the five prefixes a,u,x,v,p, or adjacent u/v orders followed by either x,p or p,x; (d,∑r,∑binom)=(5,12,9), s=3,4,5,4,5, so X=56. When t=x is not before the holes, the two true x-last old tapes have the u/v orders then p,q, giving (2,5,4); in early m its actual s=6+m and X=2C_L(6+m), while each late slot has X=N. Together with M,L from the three sectors, this gives exact original (N,U,X) for any τ,κ,ℓ, including when actual q/x shifts the b stop.

For clarity on sign, retain only the genuine part with b before e_1 in each sector. This is a true subset, not a claim of a parent b-incidence. Its cap is 6 in the first sector, 5 in every other. Exact retained sector masses and signs are:

| Original sector | (N,U,X) with b before first hole | raw |
| --- | --- | ---: |
| all six old before first | (343,186,98) | +166 |
| q early after m holes, each m | (225,114,56) | +60 |
| q late, per true late slot | (195,96,56) | +66 |
| x early after m=1,2,3 | (90,44,54/66/78) | +114/+150/+186 |
| x late, per true late slot | (78,37,78) | +189 |

Every restored word with b after e_1 has [u<b]=1, since e_1 truly needs u in all six masks. Its original raw is therefore +1 or +4, never negative. Accordingly the full actual fixed-E sum is at least +166. For fixed first 237 or 239 there is no moving t and τ=0,1,2,3 gives exact (N,U,X,raw)=(343,186,98,166),(364,207,98,187),(378,221,98,201),(385,228,98,208). The original h=2 results W559/W560 are not recounted; in particular 343 is the new true H3 denominator when first b-gated. The proof only controls the whole actual E: individual true u/v-order rows can have debt and are not independently charged.

## Physical width-four controls with true holes and genuinely late t

The following are appended **closed predecessor masks** after the eight original labels, with E the displayed outside order. In every row c has degree exactly9 (six old plus three true leading holes). All checks were by direct labeled predecessor traversal retaining actual E, independent of the formulas above, with no scan of source rows.

| Appended masks | Actual geometry | (N,U,X,raw) |
| --- | --- | --- |
| 239,239,239,2047 | first b-stop and no moving old label; width4 Δ9 | (343,186,98,166) |
| 237,239,237,2047 | first b-stop at e_2, genuine b between first two | (364,207,98,187) |
| 237,237,239,2047 | first b-stop at e_3, both genuine between-hole gaps | (378,221,98,201) |
| 237,237,237 | no E' and no outside b-stop; b,c may follow all holes | (385,228,98,208) |
| 109,365,109,1919,3967,8063,16383 | true e_1<e_2, both b/q-free through all three holes, three actual late q gaps | (1885,1098,434,826) |
| 111,367,111,1919,3967,8063,16383 | true e_1<e_2, early b-stop, all three real late q gaps | (1603,816,434,544) |
| 109,495,79,2047 | e_1<e_2 and e_2 genuinely stops both q and b; only q early m=1 besides base | (624,356,154,282) |
| 205,461,207,2015,4095 | true e_1<e_2, first b-stop at e_3, one genuine late x gap | (786,450,402,984) |
| 207,463,207,2015,4095 | true e_1<e_2, early b-stop, one genuine late x gap | (691,355,374,805) |
| 237,3,515,2047 | e_2<e_3 genuinely, neither depends on e_1, first b-stop at e_2 | (364,207,98,187) |

Every displayed row is width4 Δ9. For the plain near-full rows, c and the three mutually incomparable holes witness width4; in the genuine q/x late-chain rows, c,t,e_1,e_3 do so. In 109,495,79 the witness is c,q,e_1,e_3; in 237,3,515 it is c,x,p,e_2. For upper bounds in the plain rows, an antichain containing an outside hole can use at most one of b,c plus the other holes; an all-old antichain has size at most three. In the q/x late-chain fixtures, the two near-full holes e_1,e_3 permit only t or one of b,c among the old points when an antichain includes any near-full hole, and e_1,e_2 are comparable; true later G labels can only share with t and do not enlarge the width. In 109,495,79 and 237,3,515, e_2/e_3 or e_1/e_2 form the indicated actual chain; if an antichain does not include a near-full hole there is at most one possible low-support hole alongside the old width-three Q. Comparable later masks genuinely restore no old predecessor not recorded. Diagnostics check exact width by antichain subsets and Δ by closed masks. In the q cap-3 fixtures, q hits degree9 through b,c,x plus e_1,e_2,e_3 and the three G's; in the x cap-1 fixtures, x hits degree9 through b,v,c,p,q plus the three holes and first G.

For example the q b-free row's full true b-position multiplicities (before e_1, between first and second, between second and third, after third) are (1603,141,94,47); the paired genuinely early-b row has (1603,0,0,0). In the 205 x row its early x m=2 and m=3 sectors differ because x really shifts the terminal b stop only in the former: the original (N,U,X,raw) are (108,62,72,186) versus (104,58,88,230), while late x contributes (88,47,88,229). This specifically tests an ineligible fake shared b-cap. These controls certify physical geometry and original multiplicity, not additional native bank records or realizability of the excluded strict-majority reference.

No implication for first masks that miss both x and q (e.g. 77/79), lack a second other old mark, or for the global #363 grade. No source-ledger increase is inferred.
