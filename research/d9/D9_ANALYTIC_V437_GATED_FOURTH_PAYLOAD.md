# V437: close the same-parent three-exception shard

## Statement

Work in the D9 singleton-minority branch with true ordinal private stem a1<q, seven genuine private tail labels H, singleton b incomparable with the entire private ideal, and every exterior label above a1,b. The native no-balanced-pair entry gives Pr(b<q)<1/3.

Suppose the three true minima of H are X,y,z. Exactly three of the four nonminimal labels have only X among their minimal ancestors. The remaining label Q is above X and at least one of y,z. The four-label X-arm is X and its three exclusive payloads. Neither X nor the other root supporting Q has to be first in the old reference. Then the ambient poset has an original balanced pair under arbitrary real exterior relations.

V436 covered the complementary case Q is disjoint from the X-arm. This result handles Q as a genuine extra gate on that arm, including gates before the first exterior.

## Upper bound: use Q in the actual degree bound

With no exterior, y,z have equal predecessors and their upper sets differ by at most Q, so the same-downset exchange with at most two inverses proves balance. Otherwise use the fixed candidate b,X. As in V436, write L_q=3[b<q]−1, U_X=2−3[b<X], L_X=3[b<X]−1 and S=U_X+(9/8)L_q. Any b-deleted word whose first exterior precedes q gives two real b positions, both hitting b<q,b<X, hence S=5/2 and L_X=4. We may treat the other words with q before every exterior.

Fix the actual internal X-arm word and the actual base word on y,z,Q,C. All cross constraints go from arm to base: a base root or Q has a non-X root ancestor or is that root, and the true exterior cannot precede a private label. Let d be the first exterior base rank (1≤d≤4), R the number of arm labels before that exterior, and A the number of base labels before X itself. The original b-restorations number R+d+2, with exactly two b<q and 3+min(A,d−1) b<X. Thus the original S summed over those b slots equals
```
(7/8)(R+d)−1/2−3 min(A,d−1).
```
It decreases when the arm gaps move later.

Inspect the last real arm label W. In the **whole base, including Q**, every label before the first real successor of W is incomparable with W. The original b is one additional true incomparable, so this base prefix has length M≤8. If W has no base successor, the entire base has length at most eight by the same degree count. Otherwise all four arm labels are required before that successor. Within the resulting uniform weak-gap reference, every remaining true gate only imposes an upper coordinate cutoff. By positive association, applying these caps cannot lower the reference mean of the decreasing signed score.

If d lies within or immediately after the reference prefix, E[R]=4d/(M+1); if it lies further beyond, all four arm labels precede it and E[R]=4. In either case E[R]≥4d/9. The probability that A≥j is the corresponding binomial ratio on the grid when j≤M and zero otherwise, bounded by the ratio for M=8. For d=1,2,3,4 these worst-case reference means of S are 55/72, 1/36, 5/264 and 257/495, the same as in V436. All are positive. The original native premise makes total L_q negative, so total U_X is strictly positive.

## Lower bound: an actual early Q gate and its matching base

The original sum of L_X over b-restorations is 7−d−R+3 min(A,d−1). This is already nonnegative except possibly d=4,R=4. In that remaining case every private label precedes the first exterior, so exterior gates no longer constrain early placements. Only the real Q gate remains. Q is at base rank j=2 or 3. For a fixed X-arm word let k≥1 be its last required arm position, so Q must have at least k arm labels in its first j gaps.

Given an exact total s≥k of arm labels in those gaps, early placements are uniform weak compositions, and there are binom(s+j−1,j−1) binom(4−s+3−j,3−j) placements including the other early gaps. The expected A is (j−1)/(s+1). At rank j=2 the resulting exact signed sector is therefore (5−s)(2−s); at j=3 it is (5−s)(s+2)/2. The latter is positive for every allowed 1≤s≤4.

Any true rank-2 base starts y,Q,z, or its reflection, with Q missing the late root. Move that root before Q, obtaining a true rank-3 base while preserving the entire genuine exterior suffix and the same real arm word and gate rank k. The map is injective: the Q predecessor among y,z identifies the former first root, and the exact original placement of Q relative to the late root is determined. The two actual signed sector totals for each s add to
```
(5−s)(6−s)/2 > 0.
```
Unpaired rank-3 bases are positive on their own. Combining the actual full original weights proves L_X≥0 and U_X>0, hence b,X is balanced. No finite table of slopes, cutoff vectors, or source sign checks carries the proof.

For a genuine width-four degree-nine check, in order (a1,q,X,y,z,U1,U2,U3,Q,b,C), use masks (0,1,3,3,3,7,39,103,47,0,831). Q waits for y and U1 but not z, and the two early base ranks genuinely occur. Original counts are N=1338, b<X=489, b<q=282. Using Q mask 63 instead makes Q wait for both y,z; the original counts are 1004,374,212. These exact checks are nonvacuity controls, not the proof.

## Exact native effect

The immutable V436 roster has exactly 834 remaining seven-tail references of this private shape, with zero previous structural or literal overlap. They are the full remaining (3,0) shard: 361 FX, 237 FXZ, and 236 XZ according to Q's true minimal predecessors, where F is the native first root and Z the third. All are tier 0, across 36 raw shapes and 183 literal shape-bank pairs. The exact replay identifies the corresponding original keys; it does not check any sign in the proof.

| Seven-tail metric | V436 | V437 |
|---|---:|---:|
| Original references | 84,147 | 84,147 |
| Original literal-weight ledger | 22,871 | 22,871 |
| Structural analytic coverage | 74,559 | 75,393 |
| Union of literal and structural coverage | 76,331 | 77,165 |
| Outside the union | 7,816 | 6,982 |

The remaining source types are (1,1), (2,0), (2,1), and (2,2). Other D9 branches and the original literal-weight ledger are unchanged. This does not claim a complete pure analytic proof of D9.
