# D9 native #363: whole original bank under one fixed-occupation identity

**Theorem.** Keep the actual marked ideal Q=(0,0,1,1,2,5,13,77) on (a,b,u,v,c,x,p,q), maximum original incomparability degree 9, and the native condition that every outside point is above a and at least one of b,u,v. Then every true exterior order, including the empty one, has strictly positive original signed mass

    −2 + 3[u<b] + 3[c<x].

This is the whole native #363 flag-0 bank under the fixed-coefficient convention, with no sign checks on varying original cutoff profiles. It is not all D9, not a claim of a coefficient-free proof, and the original ledger does not increase. Source binding: Fathi v22 verification/degree_nine/two_chain/length_two_certificates.json, SHA-256 7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83, zero-based flag0 #363, reference 01235467, literal entries [[1,1],[9,1]], as in [the prior native audit](D9_PRIVATE_363_ALL_H1_AND_B_FREE_H2_W525.md).

## All original exterior orders reduce to one kind of occupied-band calculation

Fix a genuine exterior order E. The cap of old mark i is the number of genuine exterior labels before its first actual successor, or the whole length if no such successor appears. Since Q is a lower ideal, everything before that actual stopper is incomparable to i. The maximal old marks c,x,q have old incomparable degrees 6,5,3, and so true caps at most 3,4,6. If there is a seventh exterior label, it follows all three maxima and hence every mark, by the literal exterior chronology and actual stopper relations. Trim the true suffix from the seventh label and restore that same ordered suffix uniquely to each word. This preserves the exact original count and both original comparisons.

Let h be the c cap; h is 0,1,2,3 and the b cap beta is at most h because b<c. If E is empty, direct original count 196, hits (90,98), raw +172. Otherwise the first real support F is a closed marked ideal containing a and at least one of b,u,v. If h=0 then F contains c and b, giving the ten masks 19,23,27,31,55,63,95,127,223,255. When h>0 then F misses c and ranges over the nineteen rows below. In either case beta=0 precisely when F contains b, and otherwise 1≤beta≤h.

Let B be the marks among u,v,x,p,q not already required by F. Sort these marks by caps, breaking ties along the actual marked order; comparable marks have nondecreasing caps along actual edges. Write B_i for the suffix starting at position i (1-based), empty past the end. Gap 0 allows every mark. For each baseline gap g=1,…,h, write p_g for the number of B caps less than g. The allowed marks of this gap are B_(p_g+1), and c, and b when beta≥g. Hence p_1=0 and the nondecreasing p_g lie between 0 and |B|. All labels with cap 0 can occur only in gap 0; a really is in F. When h=0 there is just the universal gap 0.

For gaps beyond h let x_i be the successive increments of the sorted capped values max(h,cap_i), starting at h. Band i has those x_i real gaps with allowed marks exactly B_i; b,c are in no late band. The first p_h bands have length zero (interpret p_h=0 at h=0). The exterior really has at most six labels after trimming and the late lengths satisfy sum x_i≤6−h.

## Factorization into fixed coefficients

Each original extension is exactly a true old linear word and a valid nondecreasing assignment to real exterior gaps; same-gap old labels retain their own order. In band i with k_i occupied gaps, the choices of actual gaps number C(x_i,k_i). Define A(k) as the original signed sum on the h+1 optional baseline slots and k_i ordered nonempty slots allowed B_i in band i. Then the actual original signed sum is

    sum_k A(k) product_i C(x_i,k_i).

In constructing fixed coefficients only use k_i=0 in the first p_h bands and sum k_i≤6−h. There is no choice of original weights, exterior order, or comparison pair here. The indexed data for A(k) are only F, beta, a linear order of B compatible with the marked order, the short baseline cut levels p_g, and k. No further numeric band length feeds its sign.

To reproduce the moments by ideal recursion, initialize the empty state with count 1 and signed score −2. For every slot and each entering old ideal, append any chain of eligible allowed marks. At a step from I, add 3 times the entering word count to the score when appending b after u or x after c. Allow the chain to end at any reached ideal, excluding length zero in a mandatory slot. Propagate and sum over these exact labelled chains, retain both moments; the final score is the state at complete Q. Alternatively generate each of the 196 old words with its original score and split it into compatible consecutive (possibly empty baseline) slot blocks. These independent constructions agree. The [fixed coefficient calculator](https://github.com/YinzhuCheng/one-third-two-thirds/blob/2faaf2f7c497f2829ffbc9420f33203ab5def11f/research/d9/d9_private_363_fixed_occupation.py) implements the ideal transfer and needs no external files.

All fixed coefficients are nonnegative; fixed signatures (including zeros) number 5,139, 4,128, 5,310, 6,492 for h=0,1,2,3 respectively. In h=0 the constant term is +172 for each F. The constant floors for all other h are:

| F | h=1 | h=2 | h=3 |
|---:|---:|---:|---:|
| 3 | 790 | 682 | 574 |
| 5 | 1122 | 1150 | 1178 |
| 7 | 772 | 710 | 648 |
| 9 | 993 | 999 | 1005 |
| 11 | 716 | 650 | 584 |
| 13 | 927 | 945 | 963 |
| 15 | 707 | 659 | 611 |
| 37 | 306 | 320 | 334 |
| 39 | 256 | 240 | 224 |
| 45 | 297 | 309 | 321 |
| 47 | 257 | 243 | 229 |
| 77 | 618 | 630 | 642 |
| 79 | 536 | 515 | 494 |
| 109 | 264 | 273 | 282 |
| 111 | 242 | 234 | 226 |
| 205 | 309 | 315 | 321 |
| 207 | 290 | 285 | 280 |
| 237 | 177 | 182 | 187 |
| 239 | 170 | 168 | 166 |

The polynomial therefore stays strictly positive. These are fixed coefficient recurrences with a uniform positive constant term; the proof does not require estimating, enumerating, or checking the sign at possible actual vectors of late band lengths. Retaining the finite construction of these coefficients is part of the claimed grade.

## Physical scope checks

For h=1,2,3, each table floor is attained by a true chain of h exterior points with literal supports (F,239,…,239). In particular the unforced body caps are all 1, the final optional baseline follows exactly h holes, and the construction has actual maximum incomparability degree at most 9. For h=0 the full first support 255 attains +172. Authentic additional h=2 first3 control has appended original masks (3,259,787), original (N,U,X,raw)=(8330,2016,5727,+6569), width 4 and degree 8. Authentic h=3 first3 control has (3,259,771,1811), original (20874,4368,14213,+13995), width 4 and degree 9. These test the genuine timing but are not the coverage argument.

The [H3-only synchronized proof](D9_PRIVATE_363_THREE_LEADING_C_HOLES_ALL_19_FIXED_MOMENTS.md) and earlier [H1 true-slot proofs](D9_PRIVATE_363_ALL_H1_AND_B_FREE_H2_W525.md) retain their original scope and serve as complementary explanations; the statement above encompasses them as a single coefficient identity. Summing over genuine exterior orders gives the native whole original weight, with no change to the ledger.
