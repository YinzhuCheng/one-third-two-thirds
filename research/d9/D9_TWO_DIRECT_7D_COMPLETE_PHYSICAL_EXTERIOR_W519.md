# D9 two-successor 7d: sign for every genuine exterior order

Let the true marked ideal Q on labels 0 through 9 have closed predecessor masks
`(0,0,1,1,7,7,23,23,39,119)` in an original parent of any width with maximum incomparability degree at most 9. Retain the native signed score
`−10 + 12[2<1] + 3[4<3] + 3[7<5] + 6[6<7] + 6[8<6]`.
For every actual relative exterior order of that parent, the sum of this score over the corresponding original labelled words is strictly positive. There is no extra condition on the literal exterior supports or their length. This is for the exact marked ideal and bank above, not the whole two-successor branch or all D9.

## 1. Why six exterior labels suffice

The maximal marked labels are (3,7,8,9), with internal incomparability degrees (8,5,5,3), respectively. Because Q is an ideal, a true exterior label that does not have one of these marks below it is incomparable to that mark. At most (1,4,4,6) actual exterior labels can omit those four marked requirements.

Now fix a genuine exterior order (E=e_1,e_2,\ldots). If it has at least seven labels, the union of the literal marked predecessors of (e_1,\ldots,e_7) contains every maximal mark and hence all of Q. Each requirement was already met before its own exterior label. Consequently **(e_7) itself**, not merely the labels after it, must be after all of Q. There need not be any literal exterior gate requiring all of Q on its own.

Delete the actual exterior suffix starting at (e_7). Every original word projects to a word of the induced parent on Q and the first six true labels, with that literal exterior prefix. Conversely, append the deleted suffix in its actual E order after all labels in any such retained word. This restores exactly one original word. It is legal because its marked predecessors are already present, and relative order of its exterior predecessors is prescribed by E. Hence the signed word sums of the two conditional families are equal. The induced parent still has maximum incomparability degree at most nine. No step needs an upper bound on width.

## 2. One moment recurrence on 46 actual ideals

It remains to sign the true exterior orders of length 0 through 6. A marked cut is a genuine ideal (I) of Q. There are 46 such ideals, including the empty one. Every exterior label has a nonempty predecessor ideal: an empty one would give that label ten incomparables with Q. Thus only 45 literal supports can occur at any one true cut.

Use directed arcs (I\longrightarrow I\cup\{j\}) when all marked predecessors of the actual label (j) are in (I). On that step add each native comparison weight whose right endpoint (j) is now inserted and whose left endpoint is already in (I). In particular inserting mark 3 after mark 4 genuinely adds the original (+3); no early-root simplification discards it. The forward count and score moment follow
[
 (n_J,v_J) \mathrel{+}= (n_I,,v_I+w_{I,J}n_I).
]
A backward copy gives suffix counts (b_J) and suffix moments (v'_J) from each ideal.

To insert one real exterior label of support (S), keep actual arrivals only at ideals containing (S), then propagate over further marked arcs. This includes the legitimate path of length zero: two distinct exterior labels at the same marked cut are counted once in their fixed E order. For the (i)-th real exterior label we may use the cumulative support (S_1\cup\cdots\cup S_i) instead of (S_i): every earlier marked cut is contained in this cut. This changes neither a true word nor its score and does not make the exterior labels comparable in the ambient poset.

After inserting the first (m-1) exterior labels, the raw column for a final marked cut (J) is
[
 M_J=v_J b_J+n_Jv'_J-10 n_Jb_J.
]
It includes **all** earlier actual choices before taking a positive or negative part. For the actual last support (S_m), precisely the columns with (S_m\subseteq J) are allowed. In particular the final column (J=Q) is always legal.

## 3. Certified grouped reserves

The companion checker implements the coefficient recurrence without source files or external dependencies. It is finite sign-bearing arithmetic on the real prefix states, not a per-parent extension scan. The following are uniform lower bounds for the retained true exterior orders:

| Retained exterior labels | Certified raw lower bound |
|---:|---:|
| 0 | +2392 |
| 1 | +90 |
| 2 | +2392 |
| 3 | +2392 |
| 4 | +2187 |
| 5 | +85 |
| 6 | +2392 |

For one label, the five negative shared columns sum to −2302 and the final column supplies +2392. For two and three, grouping prior cut choices first makes the final column pay all potentially negative columns. With four there is one failed crude final-only estimate, cumulative prefix ((2,11,11)). If the actual final support omits marked 9, the extra true (J=511) column is legal; if it includes 9, only the negative columns containing 9 are charged. Both give positive reserves. This is a case distinction on the original final support, not a new gate inserted into the exterior.

For five labels use the same two-way reserve. Of 25,274 cumulative chains, 112 fail a final-only bound and 71 fail the refined coarse bound. For those 71, restore candidate literal supports and discard realizations violating the original degree. In fixed E, if a literal earlier support is not contained in a later support, the two actual outsiders must be incomparable; this and their missing marked predecessors give necessary degree checks. The 6,680 passing sequences give 140 distinct final-filter checks on 50 of the chains, all positive. These exact exception checks are part of the proof; they are not 45 independent scans for every exterior position.

For six labels, marked 7 and 8 must each occur in the genuine support union of the first five exterior labels: each permits only four actual misses. For the last true gate, split by the 16 subsets (X) of the four maximal marks actually required there. All cut ideals containing the ideal obtained by removing the omitted maximal marks are guaranteed legal donors. Only ideals containing all of (X) can be legal debts. This pays every negative column after grouping the earlier five cuts, without any enumeration over last-gate parents. The 52,160 allowed cumulative prefix profiles give strictly positive reserves, with minimum +2392.

The exact six-label proof and the genuine suffix deletion in §1 give the stated theorem for arbitrary outside length. The geometry used by the coefficient proof is degree only, including the degree pruning in the five-label exception; width is not used in the sign argument. The method deliberately retains its finite grouped coefficient check; it is not an arithmetic-free proof or a change to any source-certificate count.

## Checks in the original geometry

The companion diagnostic replay uses genuine exterior labels for these examples; it is separate from the sign-bearing coefficient checker.

| Appended actual masks | Width | Maximum incomparability degree | Original conditioned words; raw |
|---|---:|---:|---:|
| (511,1535,3583,7679,895,17279,50047) | 4 | 8 | 2880; +6504 |
| (11,11,11) | 6 | 9 | 46320; +43437 |
| (15,15,15,15) | 7 | 9 | 97440; +127344 |
| (11,151,1035,5215,14207,32767) | 4 | 9 | 31297; +6296 |

In the first example the literal exterior supports are four 511s and three 895s. No actual exterior gate requires all marked labels. Removing the seventh exterior label nevertheless preserves both the word count and original score exactly, as §1 predicts. The wider controls also show why a width-four/five hypothesis is not part of the theorem.

