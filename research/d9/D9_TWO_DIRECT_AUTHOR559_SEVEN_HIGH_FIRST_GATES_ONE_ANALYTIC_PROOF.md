# Seven literal high first gates for native D9 author559: one true-body decomposition

Assume the original marked lower ideal Q=(0,0,1,1,7,7,23,39,119,503,503), original signed law `-7 + 12[2<1] + 6[5<4] + 3[8<7]`, and the native exhausted-root guard: every real exterior label succeeds 0 and 1. The degree bound is nine. Mark 3 has nine old incomparables, so every real exterior label also tests 3. We prove strict positivity for every true exterior order whose first actual marked predecessor mask is one of 127,255,383,511,1023,1535,2047. This reduces the dependence on finite sign tests; the original ledger does not change.

Fix a real exterior order E, and fix the order of the two old terminals 9 and 10. Write L for the first terminal's gap (number of preceding exterior labels), q for the actual cutoff of the second terminal, and p for the smaller of both terminal cutoffs. For each 0≤L≤p, the second terminal has q−L+1 positions, with actual labelled order kept even at a tie. Every first mask in the theorem includes 2, so the old root backbones 012,021,102 are all entirely before the first exterior. Before the first exterior, restore mark 3 in j+3,j+3,j+2 slots respectively, where j counts the old body labels and terminals in this first gap. Mark 3 has no old successors. Only backbone 021 hits 2<1. For body word w the exact contribution is
`F(w,j)=12(j+3)+(6[5<4]+3[8<7]−7)(3j+8)`.

The body relations are 4<6, 5<7, and 8 after 4,5,6. All nine legal body words fit when all five are before the first exterior by the ideal property. Their total is 18j+84. At L=0, j=7 when both terminals are in that gap, otherwise j=6; the exact complete L=0 packet is 210+192q. If L≥1 both terminals are later, and marks 4,5,6 are truly forced before first; only 7 and/or 8 can appear late. Hold their actual gaps and order for each row:
    
| Late ordered word | Old prefix or reason | Signed coefficient per true late placement |
| --- | --- | ---: |
| empty | all nine body words, j=5 | +174 |
| 7 | prefixes 4568,4658,5468, j=4 | +132 |
| 8 | six shuffles of 46 and 57, three hit 5<4, j=4 | +24 |
| 78 | prefixes 456,465,546, j=3 | −39 |
| 87 | same three prefixes, j=3 | +114 |

The actual tests after the first exterior only constrain which of these late placements are allowed; within a row the early permutations have exactly the same actual suffix law. At the same gap the two labels both occur, in their chosen order.

For first255 only 8 may be late, for first383 only 7, and for first511,1023,1535,2047 no body label is late. These are all positive from the rows above. Now let first127 genuinely test 4,5,6 but neither 7 nor8. Put A=min(h7,L), B=min(h8,L), where h is the true number of exterior labels before the first actual testing label, or the length of E if none. For L≥1, 1≤A≤5 and 1≤B≤7 by the true internal degrees of 7 and 8. If A≤B, the 78 count is binom(A+1,2)+A(B−A); the 87 count is binom(A+1,2). Thus the total is
`174+132A+24B+75 binom(A+1,2)−39A(B−A)`.
The coefficient of B is 24−39A<0, so substituting B=7 bounds this below by `342−207A/2+153A²/2≥315`, since the polynomial strictly increases for integers A≥1. If B≤A, the excess beyond the shared triangle is genuinely 87 and positive: the signed total is `174+132A+24B+75 binom(B+1,2)+114B(A−B)`. Hence each fixed late terminal rank is positive before multiplication by q−L+1. No cutoff profile signs are checked; the five coefficients come directly from the displayed labelled prefixes.

Physical controls (each exterior is a true chain; an outside point's full predecessor mask equals its literal marked mask plus the bits of all earlier exterior labels): literal (127,255,255,255,255,255,255) gives Δ9, total N=50,334, raw +24,108. At actual L=7 in each terminal orientation its sharp +315 is attained, with 1,515 actual words. Literal (255,255,255) gives N=6,810/+4,140; (383,383) gives N=3,180/+3,288. Single literal 511/1023/1535/2047 gives (1,404,+1,152), (756,+612), (756,+612), (522,+420) respectively, all within Δ9. Independent labelled replay and an independent derivation of the five coefficients agree. No assertion is made for a different original bank or a first mask outside the stated seven.
