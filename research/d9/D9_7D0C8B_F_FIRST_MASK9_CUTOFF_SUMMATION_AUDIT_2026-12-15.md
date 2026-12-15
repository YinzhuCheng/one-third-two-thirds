# 7d0c8b first exterior mask 9: audit of the paper replacement

**Independently checked.** This retires finite rank tests on the branch with the **first** exterior's complete predecessor mask 9. It is different from the earlier second-exterior cumulative G9. It adds no full-key paper credit. Source: the contributed five-page *F-first, mask 9* proof; this is our audit summary, not a republication.

The original true ten-point ideal has masks \((0,0,1,1,7,7,23,23,39,119)\), label indices zero based. Fix a complete actual exterior word \(E\), whose very first label \(F\) has \(D(F)=\{0,3\}\), and keep the bank
\[
R=-10+12[2\prec1]+3[4\prec3]+3[7\prec5]+6[6\prec7]+6[8\prec6].
\]
Then the sum of \(R\) over precisely the original words with this fixed exterior word is at least 2101. In the reference control with appended complete masks \((9,1055,3103)\), the whole sum is 60152 over 42700 words, while the cut at marked mask 11 alone has score \(-8649\). Isolated-slice positivity is neither true nor used.

The four minimal marked ideals before \(F\) are 9, 11, 13, 15, with prefix pairs (count, signed sum) \((1,-10),(3,-30),(2,4),(8,-44)\). Other admissible ideals contain 15. Here each actual prefix appends \(F\) once; there is no earlier exterior multiplicity. Independently recomputed the fixed-ideal recurrence on all needed score shifts. If the complete original exterior tail is not above \(F\), one can add \(F<e\) for every later \(e\) while considering this one exterior word. All and only the same original completions remain. The only new marked ancestors of later points come from \(\{0,3\}\), already present; the marked ideal and remaining cutoffs are unchanged, and incomparability degrees cannot increase. This is a word-by-word restriction, not an equality between different exterior-word probabilities.

After \(F\) let \(a,b,d,c\) be the last true gaps of marks \(6,7,8,9\), with \(a\le4,\ b,d\le3,\ c\le5\). At the end of gap \(t=\min(a,b,d)\) at least one of \(6,7,8\) has occurred. Same-ideal and same-suffix contributions that can be removed by earlier tests on \(1,2,4,5\) are first replaced by their nonpositive part, then the earlier tests may be relaxed. The fixed recurrence is the same operator principle as for [second-exterior G11](D9_7D0C8B_G11_CUTOFF_SUMMATION_AUDIT_2026-12-15.md), but with these new prefix moments. No other branch's reserves enter the arithmetic.

On a genuine held \(7,9\) tape, the 383 group pays its possible 95 debt from restoring \(5,8\); deleting them identifies the tape uniquely. A late 4/7 debt uses the 447 group only when 8 was already placed at the cut. In the other case 447 is available exactly once on the held \(6,9\) tape and combines with one \(8\prec6\) position against later 8 positions; cases are disjoint. Both same-slot orders are retained where legal. For \(t=0,1,2\) the lower-bound sum is decreasing in the number of true later 9 columns, yielding uniform lower bounds 2835, 2101, 11444 respectively. For \(t=3\), the surviving three coefficient groups alone give at least 37179. The proof retains fixed marked-ideal coefficients and elementary quadratic endpoints, not a sign table on true tail cutoff profiles. Other F-first masks and the whole native source obligation remain distinct.

## New application of the same summation: first-exterior mask 13

**Independent SIGN.** The same lower bound 2101 holds for first-exterior mask 13, i.e. \(D(F)=\{0,2,3\}\). The same four caps and fixed-exterior restriction apply: \(F\) misses all of \(6,7,8,9\). At a positive-cut stage at least one of these three marks \(6,7,8\) has been placed and hence so have both 1 and 2. Restrict the fixed initial moment \(f_I(s)=B_I+N_Is\) to actual ideals containing 13 rather than 9. Apply the same true-gap operator \(\Phi\), clipping only as before when a zero-gap state lacks one of \(1,2,4,5\); the occurrence and disjointness of genuine suffix tapes are unchanged. Adding \(F\) before the rest of the already fixed exterior word still preserves exactly the same original completions; the newly propagated marked ancestors are already before \(F\).

For transparency, the following are the **changes from mask 9 to mask 13**, not recomputed signs over cutoffs. At \(t=0,1,2\) the original proof uses precisely the following named coefficients and shifts:
 
| Fixed marked mask and shift | \(t=0\) | \(t=1\) | \(t=2\) |
|---|---:|---:|---:|
| 1023,0 | 275 | 2655 | 13897 |
| 511,0 | 130 | 1160 | 5522 |
| 447,0 | 33 | 203 | 846 |
| 895,0 | −18 | 54 | 708 |
| 383,0 | −42 | −52 | 162 |
| 639,0 | 24 | 124 | 492 |
| 127,0 | 24 | 100 | 368 |
| 95,0 | 0 | 20 | 84 |
| 319,0 | 24 | 100 | 368 |
| 303,0 | 0 | 20 | 84 |
| 767,0 | 163 | 1166 | 5012 |
| 255,0 | 139 | 879 | 3354 |
| 223,0 | 0 | 109 | 415 |
| 191,0 | 99 | 531 | 1692 |
| 159,0 | 23 | 104 | 285 |
| 303,6 | 0 | 0 | 0 |
| 191,6 | 9 | 70 | 275 |
| 159,6 | 0 | 5 | 21 |

For \(t=3\) the only used coefficients 1023,511,447 at zero shift rise by 52203,18856,2676 respectively. The two apparent exceptions in the earlier rows lie wholly in the paid late-7 sector: 895 only needs to be nonnegative (at \(t=0\) it is 3069), while 383 was used to cover at most 1680 from 95. In the new mask, 95 at zero shift is exactly zero and its shifted values are nonnegative, so no reserve at all is required. The remaining bounds of the earlier summation, point by point on genuine suffix tapes, are retained. Hence the full F-first 13 branch has the same strict \(2101\) bound. This uses a fixed moment identity, not an actual gap-profile sign check or a transfer from a second exterior. First masks 11 and 15, and whole-key closure, require separate attention.

## First-exterior mask 15: lower bound 1294 with the same tail pairing

**Independent SIGN.** For \(D(F)=\{0,1,2,3\}\), all the true cutoff arguments above apply. Change only the fixed prefix plane to ideals containing 15. The old late-7 account is nonnegative with the new moments (95 and 303 at zero shift, and 303 at shift 6, are zero); the held 447 term may all be used in the late-8 account.

For \(t=0,1,2\) put \(n=3-t\), \(A=\max(0,-G_{767}(0))\), \(B=-G_{255}(0)-nG_{223}(0)\), \(P=G_{191}(6)\), \(D=-G_{191}(0)-(n+1)G_{159}(0)\), \(H=\min(K+P,D)\), \(K=G_{447}(0)\). The new \(G_{159}(6)=0\), so \(P\) is the positive per-position credit when 8 comes before 6. \(M_0=G_{1023}(0)\), \(L=G_{511}(0)\). These are the same genuine slots and clipping scheme as for mask 9. The elementary bound on the \(j\)-th real later-9 column is
\[
\Delta_j=L-nB+jH-\tfrac12Dj(2n+3-j)\quad(1\le j\le n);
\]
the later-column value is \(\Delta_{\rm tail}=\Delta_n+nD\). No column beyond the actual 9 cutoff is included. The leading differences equal \(H-D(n+2-j)\le0\), so the entire remaining sum is at least
\[
M_0-nA-nB+n\min(0,\Delta_n)
\]
as soon as the tail difference is nonnegative. Independent fixed-moment arithmetic gives:

| \(t\) | \(M_0-nA-nB\) | \(\Delta_n\) | \(\Delta_{\rm tail}\) | lower bound |
|---:|---:|---:|---:|---:|
| 0 | 8080 | −2262 | 159 | 1294 |
| 1 | 17098 | −1647 | 1701 | 13804 |
| 2 | 34020 | 2923 | 5843 | 34020 |

At \(t=3\) the three remaining stock terms are positive with \(M_0=67758\). This is one symbolic estimate in the actual 9 cutoff using only fixed marked moments. There is no enumeration of tube profiles or varying exterior parameters. The original F-first masks 9,13,15 are now covered on every true exterior order, independently of the already separate second-exterior masks 9 and 11. The F-first mask 11 and whole original key have not been admitted.

## First-exterior mask 11: uniform paper proof for 9, 11, 13, 15

**Independently verified contributed manuscript** *Ffirst11.pdf*. It covers the four low **literal first** masks, not the second-exterior G11 and not by itself all of 7d0c8b. It retains the original score, true fixed exterior word, and the earlier interpretation of the gap indices. It does not use the earlier masks' separate positive lower bounds.

At first mask 11, if mark 2 is still absent at \(F\), the marked prefix is exactly 11. Inserting 2 into a fixed suffix before 4 and 5, with \(s=1+\min(\ell_2,k)\) choices at the true cutoff (\(k\) is the earlier of their two gaps), gives signed contribution \(3s(v-10)\); here \(v=3[7\prec5]+6[6\prec7]+6[8\prec6]\) on the same tape. Prefix 15 gives \(-44+8v\). Their sum is negative for the genuinely possible \(v=0,3,6\). In the full original calibration with appended masks \((11,1055,3103)\), these two pieces are \(-8649,3396\); the whole group is nevertheless \(45224\).

The new common proof distinguishes whether the first post-\(F\) separator already waits for 5. At \(t=\min(a,b,d)\ge1\), if it does, retain only actual states containing 5 and apply the previous nonpositive clipping to states missing other still tested labels. If it does not, heads containing \(1,2,4\) pass that first separator. Perform one actual gap summation before taking the common lower coefficient of the four entry masks and two first-separator cases. Then clip states still missing one of \(1,2,4,5\), so they cannot introduce a spurious positive if the next actual separator rejects them. Sources already containing all four are never rejected by the intermediate tests. At \(t=0\) use the earlier one-gap clipping. This is taking minima of fixed marked-ideal coefficient functions at actual suffix scores, not of sign values across exterior cutoff vectors.

The crucial tail refinement is that on the same genuine \(6,9\) tape a later 8 in gap \(k\) allows at most \(k+1\) eligible slots for its marked predecessor 5, before 8 and 9 and subject to the true last gap of 5. The possible extra 9 split is charged once. Using the \(k+1\) bound rather than \(n+1\) (\(n=3-t\)), the early-row deficits save \((5\cdot3+4)\cdot81=1539\) at the relaxed last cutoff, turning the \(t=0\) lower estimate from \(-1283\) to \(256\). This is a reduction of debits, **not** an extra positive group. The 383 reserve pays the at-most-1345 late-7 debt determined by its own \(7,9\) tape. The 447 reserve pays the at-most-662 late-7/6 debt when 8 is already placed, or is used once on a \(6,9\) tape for a different disjoint late-8 block when 8 is not yet placed. It is never used for both functions in one fixed exterior family.

Independent recomputation of all used fixed coefficients and the monotonic lower function gave lower bounds \(256,1987,195,18461\) at \(t=0,1,2,3\). In particular the \(t\le2\) expression is \(256+1731t-3523\binom{t}{2}\ge195\). The bound covers arbitrary true later relations: adding \(F\) below them in this one fixed exterior order preserves the exact completion set. The existing stronger separate bounds for 9, 13 and 15 are not superseded. Whole-key coverage and source-grade matching are separate.
