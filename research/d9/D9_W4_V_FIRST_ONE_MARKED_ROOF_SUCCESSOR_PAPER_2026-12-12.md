# Saturated v-first: a common roof branch with a genuine first-successor cutoff

This extends the accepted saturated-isolated-roof theorem in the frozen original v-first route. The true Q is a lower ideal of size 11, T has a,b,u,v as its first four Q names, the true predecessor sets are D(a)=D(b)=∅ and D(u)=D(v)={a}, and v has 9 actual marked incomparables, so all true exterior are above v. Let R=Q minus these four be the actual seven-name roof, all above b,u and incomparable to v. Let r,s be its two actual roots, with original fixed T having r before s. In R'=R minus s, r is the least point. The marked successors of s, if any, all lie in the branch and above r. In each fixed retained branch order let z be the first actual marked successor of s and let ℓ be its branch rank (ℓ=∞ if there is none). This is only the cutoff for legal insertions, and is never a comparison selected for the score. The moves of exterior names never change branch order, so z and ℓ are preserved within every block. No additional exterior or T-order restrictions. Use unchanged F=27[u<b]+20[v<u]+11[r<v]+2[s<r]−20, with the four comparisons reversed in the true fixed T.

## One early cutoff changes

Delete a,b,u,v,s and fix genuine σ on R' plus E. If t is the number of initial branch labels before first E and m is the number of real late s slots after first E, then all accepted isolated-roof formulas still hold whenever z comes after first E: t≥1 raw F=7t−10+m; t0,m0 raw −10; t0,m≥1 raw ≥7. The cutoff defining m must be the very first true s successor (inside or outside Q), not merely a first exterior successor. For t0,m≥1 the original first late s slot right after E lies before r,z, so the 8-order recovery still applies. If z comes before first E, write ℓ for z’s branch rank, with ℓ≥2. Then t≥ℓ and the only real s slots are the ℓ initial slots before z, all early. Every slot produces n=t+1 roof labels before E, and exactly one has s before r. The old raw roof-first subformula 1+[s<r](6n−17) is unchanged; summing now yields \(\ell+6t-11\ge3\). An absent first E is handled by the end sentinel, in this same z-before-exterior situation.

## Original true budget and two cases

Strict majority b→u forces a true exterior label not above u, since its sole marked directional blocker is a. Fix a genuine minimal label X of the lower ideal E minus U(u) in the exterior order. It has no exterior predecessor and is incomparable with u and all seven true roof labels. Those eight distinct names already spend eight places, so it has at most one exterior incomparable W. Every other actual exterior name is a successor of X. Also X∥s,r. This is precisely the old budget; the fact that s may have additional true successors changes its own slack, not X's actual eight incomparable marks.

### No early exceptional W

Meaning there is no exterior W incomparable with X that both succeeds s and has no nonroot branch predecessor. Every negative σ has t≤1 and z after first E. No t0m0 or t1m0 can occur: first E could not be X (not s successor), nor W if W is a genuine late s successor, nor a successor of X (would not be first E). Thus debt only t1,m1/m2, at most 2 raw units.

If σ starts r,X, swap r and X to obtain an X-first image, at most one inverse. If it starts r,W, then W∥s in the debt case and there are two alternatives:
- If X appears before the first true s successor, the only possible negative pattern is r,W,X,y with m=2. Move X across W,r to obtain X,r,W,y. It is uniquely invertible, and can share a supply image with at most one source of the first kind. X-first images have t0,m≥1 and pay at least 7; at most two demands of at most 2 each fit.
- If X is after the first true s successor, that successor must be the actual marked z (all exterior except X,W require X first). Then the only debt prefixes are r,W,z or r,W,L,z, with L the second branch name in the latter. Move W to immediately after z: prefixes r,z,W and r,L,z,W. Legal since W precedes the crossed true branch labels and Q is an ideal, ruling out both comp directions with those branch labels. Recover source by moving the same W back just after r. The two images have t=2 and t=3 respectively, so each supply is used once, and neither is an X-first image. They have true z-before-E and thus raw F≥3, paying the original debt ≤2.

All other words pay separately. No root or named comparison is chosen from sampled words; L is just a moved label, never used for scoring.

### There is a unique early exceptional W=Y

Then X∥Y spends the ninth actual incomparable place, forcing b<X (also a,v<X). All E except Y are successors of X, and Y has no exterior predecessor (would force X<Y). Y is incomparable to every nonroot branch name, including all marked successors of s, since it has none as predecessor and cannot be below a marked branch by true idealhood. It may satisfy r<Y or r∥Y.

Delete X,Y as well and fix the same genuine residual word η. Let n count initial branch names before first remaining E. Restore X in every gap p=0,...,n, no later; Y can use every early gap q=0,...,n except q=0 if r<Y, and additionally some true late slots based on its actual successors. Counting first both labels early, include both same-gap named orders.

For Y before X the raw score is \(A(q)=7q-10\) when \(q<\ell\), and \(A(q)=\ell+6q-11\) when \(q\ge\ell\). In particular q=0,1 gives −10,−3, and q≥2 gives ≥3. For X before Y, p≥ℓ gives the same z-before-E formula at p, while \(1\le p<\ell\) gives \(6p+\min(q+1,\ell)-10\), from the actual s upper cutoff at min(Y,z). Thus p=1 costs at most2 and p≥2 pays at least3. For p=0 the exact score is \(12+\min(q+1,\ell)\ge13\): initial s costs10; the first late s slot after X and before r gives23 (the genuine eight 0-gap a,b,u,v orders score17 with s<r, and three orders with u in gap1 score6); each additional late s slot is after r and gives1. Here b precedes X; u can enter no farther than gap1 because the next retained label after X is either r or Y, both successors of u. Both counts remain true even if a later exterior after X is incomparable with u. The cap z cannot precede r.

If r∥Y, summing early layers without conditional asymptotic estimates gives \(13(n+1)-10(n+1)-3n-2n+3n(n-1)=3-2n+3n(n-1)>0\). Indeed X-first p0 has n+1 placements, Y-first q0 has n+1, Y-first q1 has n (zero if n0), X-first p1 has n, and each of the two positive upper triangular regions has \(n(n-1)/2\) slots. If r<Y with n≥1, delete the forbidden q0 exact subtotal \(13-10(n+1)<0\), improving the result. If r<Y and n=0, there is no early slot, giving zero.

For each genuinely legal late Y slot, combine all X gaps p=0,...,n once. The p0 base word begins X and gives at least+7 (first s late slot right after X, before r and z, is legal). For p1 its first true E is X∥s, so m≥1 and it loses at most2; z has rank≥2 and cannot cut p1 early. Every p≥2 pays, regardless whether z cuts before or after first E. Thus every late Y slot has nonnegative raw supply. This uses exact suffix weights by counting all full completions, no assumption of equal weight between distinct η.

The expected F has now been proved nonnegative. All four reverse events would have probabilities <1/3 under the real original strict majority, forcing negative F. This closes the whole gate paper-only.


## Frozen source selector

Read the original 085 v-first catalog under the formal denominator. Restrict to phase 0, literal roles (0,1,2,3), mode 0, eleven marked labels, and literal-normalized first five predecessor masks (0,0,1,1,7). The unique later roof root s has mask 7. Every other roof label has low-five mask 23: it is genuinely above r and not above v. Keep the actual literal order r before s. The count of actual marked successors of s partitions the exact retained aliases as follows. On this frozen source s is always in position 5 (zero-based); the mathematics does not require it to be in that position.

| Actual marked successors | Normalized keys | Original literals | Denominator-format sorted JSONL SHA-256 |
|---:|---:|---:|---|
| 0 | 14 | 16 | `faff27cece38b3d30d550a05a55c4028d081e264bcdfe112411b3df35dbf375c` |
| 1 | 48 | 52 | `fb30b1fc950737b0cbc1820ce38a136d53dd3829440439b2e10a1e089edfdcff` |
| 2 | 74 | 81 | `1a8b8d1a4203f21bafd7cc8354326897bb7c91acd18e07b248753bbfa68568d2` |
| 3 | 131 | 171 | `1cbe035edc10fc384f87f0e6cdf86f2373ea30b50174826a06e447804009cbc4` |
| 4 | 92 | 130 | `0ce8b150937eb6a28af125a4f8ecdc670401b07c9f7fbeaccaf1a1396e2d8666` |

The first two rows were accepted previously. The last three rows add 297 keys and 382 aliases. Their exact normalized predicates are disjoint from older one-blocker, least-roof, two common minima, and four-mark-release credits. No re-credit for the earlier four- or five-exterior examples, the isolated roof, or the single marked successor. The fixed score proof does not classify the other saturated roof structures.

## Independent review

The marked cutoff accounting, both legal W moves, and the full two-label insertion were rederived independently. With several marked successors, the first one in branch order is invariant under the described exterior moves and under X/Y restoration; its identity and its rank remain for all the relevant insertions. The n=0 and n=1 counts and the actual predecessor sets of the four roots were checked. The no-marked-successor case recovers [the original arbitrary-exterior isolated-roof application](./D9_W4_ISOLATED_ROOF_ARBITRARY_EXTERIOR_PAPER_2026-12-12.md).
