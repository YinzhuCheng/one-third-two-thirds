# D9 author node 130: all genuine first supports by fixed moments

**Theorem.** Let (Q=(0,0,1,1,3,7,23,55,183)) be an actual marked ideal, encoded by its closed lower masks, in a finite poset of maximum incomparability degree at most 9. Assume every outside point is above marks 0 and 1. For every true order E of the exterior, including the empty order, the original labelled signed sum with score

    -5 + 6[3<2] + 6[4<3] + 3[7<6]

is strictly positive. Use the author's stage 0, node 130, row 0, flag 0, reference 012345678, fixed list [1] and coefficients [[3,2],[5,2],[11,1]]. This is not the independent same-Q four-term cae43809 bank. No fixed order of the two roots is imposed on the counted words.

## Complete cover

The nonempty first literal support must be an ideal containing 0 and 1. There are 24. The 18 that test 4 use [one true-slot reserve](D9_TWO_DIRECT_AUTHOR130_FIRST_MARK4_TRUE_CAP_BAND.md); the other six are 3,7,11,15,39,47. [39/47](D9_TWO_DIRECT_AUTHOR130_FIRST39_47_TRUE_FIVE_RELEASE.md) and [11/15](D9_TWO_DIRECT_AUTHOR130_FIRST11_15_ALL_GENUINE_OCCUPIED_BANDS.md) already have full arbitrary-later proofs. The new argument below covers 3/7 for *every* later true support, not just the earlier second-345 subdomain. Empty E has 221 counted words, score +413.

## The two genuine late gaps for mark 3

For physical E, let h_i count the actual exterior points before the first point above i, or the whole length if absent. Those points are genuinely incomparable to i since Q is an ideal. Thus the caps for marks 2–8 are at most (6,2,6,6,5,7,7). Root caps are zero. By the degree budgets of the three maximal marks 3,6,8, the eighth exterior point, when present, follows all Q. The literal suffix from there restores uniquely to every reduced word; trim to at most seven points. Keep every earlier exterior label in its true order.

For a first support F=3 or 7, h=h_3 is 1 or 2. Gap 0 is unrestricted, gap 1 excludes the labels in F. Sort the true caps of B=(2,4,5,6,7,8) for F=3 and B=(4,5,6,7,8) for F=7. For comparable marks the earlier cap is no larger, so ties can be sorted along a linear extension of the induced order. When h=2, let p count the sorted body labels with cap 1 (including mark 2 when applicable); gap 2 admits 3 and the remaining body. For h=1 set p=0. Label 3 uses only baseline gaps 0 through h. If the sorted body caps are c_i, let x_i be successive differences of max(h,c_i), starting at h. Zero lengths are allowed. In band i, the only allowed labels are the i-th and subsequent sorted body marks (1-based). The sum of lengths is at most 7−h. For F=7 mark 2 can occur only in gap 0.

## Fixed coefficient construction and exactness

A genuine extension is exactly a true marked linear word and a nondecreasing assignment of it to allowed gaps. The exterior is never permuted, and the marked word keeps all labelled tie orders. For fixed sorted body order and p, write the signed sum as a polynomial in products of binomial factors C(x_i,k_i). A coefficient counts assignments to the baseline gaps (which may be empty) and k_i ordered nonempty occupied slots of band i. The choice of actual gaps for those slots is the corresponding binomial factor. A slot only receives a contiguous block whose labels are all allowed there. Each word contributes its original signed score; absent signatures have coefficient zero. No real cap profile is queried for its sign.

For reproducibility, generate original words recursively by appending each unused i whose lower mask is contained in used, and add indicators to its score at their second label. Generate the sorted orders as linear extensions of the restrictions to B. For each order/p and nonnegative k with sum at most 7−h and k_i=0 for i≤p, construct the slot list above with k_i copies of the i-th band mask. For each word initialize d[0]=1, other entries zero. For each slot replace d by d_new: for each j add d[j] to d_new[l] for each l from j through the longest allowed contiguous segment starting at j, omitting l=j in required nonempty slots. Sum d[9] times the original score over words. This computes the stated coefficients including zero. Equivalently, assigning r labels to j occupied slots of one band contributes C(r−1,j−1) if positive, one if both zero, and zero otherwise.

For each p the first p bands are identically zero length, so discard signatures using them before taking a minimum; among the remaining signatures an absent coefficient is zero. When merging bands use multivariate Vandermonde: a lower bound on every coefficient of the same total degree gives that lower bound times C(z,j) where z is the total band length. For the only two-group case minimize by the degree in each group and apply Vandermonde separately. In the p≥3 rows the displayed reduced arrays deliberately discard nonnegative linear terms.

## Common envelopes

For these three classes the rows give lower coefficients in ascending degree of C(z,j), with z at most 7−h:

| F,h | p | Lower coefficients | Lower floor |
|---|---|---|---:|
| 3,1 | 0 | (3229,1064,0,−167,−327,−108) | 720 |
| 3,2 | 0 | (14264,4134,0,−384,−566,−192) | 14264 |
| 3,2 | 1 | (13165,3724,0,−715,−737,−183) | 13165 |
| 3,2 | 2 | (11571,3162,0,−316,−171) | 11571 |
| 3,2 | ≥3 | (3749,0,0,−30) | 3449 |
| 7,2 | 0 | (9219,2307,−288,−1191,−759,−154) | 2015 |
| 7,2 | 1 | (8529,2162,−164,−320,−162) | 8529 |
| 7,2 | 2 | (4434,1176,−54,−82) | 4434 |
| 7,2 | ≥3 | (2984) | 2984 |

All second and higher coefficients are nonpositive, so the second forward difference is nonpositive and the minimum lies at z=0 or z=7−h.

For F=7,h=1, take s as the length of the first two bands and t as the length of the last three. The lower matrix, rows by t-degree, columns by s-degree, is

    (2542,2997,1526,67,−294,−85)
    (821,150,−519,−400,−89)
    (−42,−412,−374,−93)
    (−104,−171,−62)

All unspecified coefficients are zero. At fixed s there is discrete concavity in t; use t=0 or t=6−s. At t=0 the cost of the two negative terms is at most 820s, by C(s,j)≤s C(6,j)/6 for 0≤s≤6. At t=6−s the binomial expansion is

    4758−1654s+1548 C(s,2)+1398 C(s,3)−432 C(s,4)+50 C(s,5).

The first three terms equal 774s²−2428s+4758 with real minimum greater than 2853. The fourth term pays the fifth since C(s,4)≤3 C(s,3)/4 on this interval. Both endpoints give the common floor +2542.

## Scope and independent checks

Independent reviews separately reproduced fixed coefficients and endpoints, and the original support geometry and labelled extension counts. Genuine exterior chains with successive exact supports (3,39,47,127,127,127,127), (3,3,11), (7,15,31,127,127,127,127), and (7,7,15,127,127,127,127) all have degree 9. The original (count, score) are (40816,+40690), (18214,+32872), (33906,+10602), and (47348,+21728). These test all four F,h classes, not their proof coverage. Two independent genuine controls with no 3 tester, (3,503) and (7,503), retain mark 3's baseline gap 2 and give (1883,+3749) and (1598,+2984).

All 24 nonempty first supports and empty E are now signed using fixed coefficient constructions and analytic inequalities, with no sign tests on changing profiles. Summing the original fixed-E scores signs the original bank. The original row and its weights do not change. This closes this node under the fixed-moment convention, not whole D9 or the same-Q four-term bank.
