# D9 native #363: all 19 first supports with three genuine leading c-holes

**Theorem.** In the original flag-0 #363 bank on (a,b,u,v,c,x,p,q), keep the true marked ideal Q=(0,0,1,1,2,5,13,77), degree at most 9, and actual native entry: every exterior label is above a and at least one of b,u,v. Fix *any* original compatible exterior order E whose first three actual labels miss c. Then the original signed mass −2+3[u<b]+3[c<x] is strictly positive. This is the full H3 layer of this bank. It is not every H2/H1/H0 layer, every private-branch bank, or a new source row. Source and actual h_c guards are inherited from [the native binding and three-hole proof](D9_PRIVATE_363_H3_SIX_NEAR_FULL_FIRST_SUPPORTS_W570.md).

## Genuine exterior and original label constraints

The six marked c-incomparables and the three actual leading c-holes exhaust its budget. Every later exterior point is genuinely above c. Thus the true c cap (number of exterior labels before first actual successor, or whole exterior if absent) is 3. The true b cap is at most 3 because b<c. The maximal old marks are c,x,q with incomparable degrees 6,5,3 inside Q, so their caps are at most 3,4,6. If the exterior has a seventh point it follows all marked labels by actual transitivity through these three. Delete that literal suffix and restore it uniquely to every word; this preserves all original signed counts. There are now at most six exterior points, and no more than three gaps beyond gap 3.

The true first mask F within Q omits c, contains a, contains at least one of b,u,v, and is closed. These give exactly the nineteen rows below. Fix F and the real b cap beta: beta=0 if b is in F, otherwise beta=1,2,3. Remove all F-marked labels and b,c from the movable set; the remaining marks B are a subset of u,v,x,p,q. Sort B by actual caps, breaking ties respecting marked order (caps are nondecreasing along old edges). Let p1 be the number of caps 1 and p2 the number of caps at most 2. Indexed from 1, write B_i for the suffix of the sorted B starting at i; the suffix after the final label is empty. Baseline gap 0 allows all marks. Baseline gap 1 allows B_1, gap 2 allows B_(p1+1), gap 3 allows B_(p2+1); **add c to all three, and b only up to its actual cap**. No actual dependence is removed.

For later gaps, give band i the length x_i equal to the increment in max(3,cap) at its sorted index, starting from 3, and allow exactly B_i there. The first p2 bands have length zero. This retains literal tied marked order and includes every labelled original extension exactly once via its marked word and actual nondecreasing gap assignment. Neither b nor c can use a late band.

## One fixed coefficient construction, no variable profile sign check

For a signature k=(k_i), let A(k) be the signed sum on the four optional baseline slots, followed by k_i **required nonempty slots** of band i allowed mask B_i, in increasing i. The coefficient of product C(x_i,k_i) is exactly A(k): choosing the actual distinct occupied gaps in each band is independent of redistributing marked labels within the chosen slots. In particular no all-empty-late factor is missing. Evaluate fixed coefficients only for k_i=0 at i≤p2 and sum k≤3. Slots not used in a word are represented by the binomial placement factor, never by an extra labelled word.

Here is a reproducible recurrence for the fixed moments. State (N,S) initially equals (1,−2) at the empty ideal. In each slot, for every entering state J allow all chains of adding labels i not in current ideal I with Q[i] contained in I and i allowed at this slot. At each step add 3N to its signed moment if i=b and u is in I or if i=x and c is in I. Propagate counts and signed sums; let every reached ideal exit the slot (except a zero-step exit at a required slot). Keep old marked ties in actual order by separately counting the chains. Read S at full Q after the last slot. The fixed index sets are obtained by enumerating the nineteen F, the permitted beta, the linear extensions of B, 0≤p1≤p2≤|B| and the signatures just defined. This is a finite computation on old coefficient slots, not a scan of actual outside path configurations.

Independent reproductions by original marked-word segmentation and ideal recursions agree on 6,492 coefficients, including 4,350 nonempty ones. All are nonnegative. The following shows the smallest nonzero value by occupied late-slot count; zero coefficients are retained as zero in the formula. All baseline entries are positive.

| F | 0 late slots | 1 | 2 | 3 |
|---:|---:|---:|---:|---:|
| 3 | 574 | 134 | 22 | 2 |
| 5 | 1178 | 456 | 129 | 20 |
| 7 | 648 | 232 | 57 | 7 |
| 9 | 1005 | 348 | 72 | 141 |
| 11 | 584 | 193 | 37 | 101 |
| 13 | 963 | 336 | 72 | 107 |
| 15 | 611 | 208 | 43 | 83 |
| 37 | 334 | 120 | 30 | 4 |
| 39 | 224 | 72 | 12 | 1 |
| 45 | 321 | 111 | 24 | — |
| 47 | 229 | 75 | 15 | — |
| 77 | 642 | 168 | 156 | — |
| 79 | 494 | 133 | 132 | — |
| 109 | 282 | 81 | — | — |
| 111 | 226 | 66 | — | — |
| 205 | 321 | 213 | — | — |
| 207 | 280 | 189 | — | — |
| 237 | 187 | — | — | — |
| 239 | 166 | — | — | — |

Thus the constant term alone gives a uniform positive floor in each row and all genuinely late terms are nonnegative. For every F this bound is attained in a real degree-nine parent by the literal three-point exterior chain with supports (F,239,239), i.e. complete appended masks (F,495,1007). All unforced old caps are then 1 and no later gaps are needed. For instance F=3 gives N=1498, score +574; F=5 gives N=1664, +1178; F=7 gives N=1284, +648; F=9 gives N=1560, +1005; F=11 gives N=1223, +584. Independent genuine nonterminal control with first mask 3 uses actual masks (3,259,771,1811); its original counts N=20874, hits (4368,14213), raw +13995. It must keep the three genuine holes when placing c. The original ledger is unchanged.

The uniform scope is whole H3 under the fixed-moment convention: no varying cutoff sign tests, with fixed coefficient recurrences retained. It does not assert a purely symbolic proof of all fixed coefficient signs or whole D9.
