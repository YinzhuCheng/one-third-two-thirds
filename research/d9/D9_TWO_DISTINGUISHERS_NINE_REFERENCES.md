# D9: Analytic replacements for nine two-distinguisher references

This note concerns **only** the ten original majority-reference words in the minority-private three-chain subbranch with two selected distinguishing marks. It is not a proof of all D9. The eight marked elements satisfy (a<u<w,x), (a<v), (b<c<d), with the true lower sets of (w,x) both ({a,u}). This equality does not say that the upper sets coincide.

## Exact scope

For a fixed actual exterior order, write (h_j) for the last allowed gap for mark (j). The original domain has (h_a=0), (h_v\le 3), (h_w,h_x,h_b,h_c,h_d\le 4), (h_u\le\min(h_w,h_x)), (h_b\le h_c\le h_d), and $\min(h_b,h_u,h_v)=0$. There are **5,900** abstract cutoff vectors in this shared domain. They are neither distinct posets nor ten disjoint banks of cases. A proof sums over the original completions for each true exterior order, then averages with their original completion masses.

| Original strict-majority references | Fixed reverse comparisons |
| --- | --- |
| `abuwvcdx`, `abuvcwdx` | `c<v, x<d` |
| `abuvcdwx` | `c<v, x<w, w<d` |
| `abuvwcxd` | `u<b, c<w` |
| `abuwvxcd`, `abuvwxcd` | `u<b, c<x` |
| `abuwvcxd` | `u<b, v<w, c<v` |
| `abuwxvcd` | `u<b, v<x, c<v` |
| `abuvwcdx` | `c<w, x<d` (historical); [Width-four acceptance and true entrance](https://github.com/YinzhuCheng/one-third-two-thirds/blob/5db8a113b8bcfafa1104c4d577c4a12bfbe3c6de/research/d9/D9_W4_PROOF_GRADE_RECONCILIATION_2026-12-13.md#L1683-L1701): the later whole-key paper proof uses `c<v, x<d`, not this historical bank. |

For each listed reference, the expected sum of the indicators is at least one third times the number of comparisons. This contradicts the assumption that every listed reverse event has probability strictly below (1/3). Seven references were recorded in the [preceding checkpoint](./D9_TWO_DISTINGUISHERS_SEVEN_REFERENCES.md). The two replacements below use the original signs and unit weights.

## Eighth replacement: condition on the actual position of x

For `abuwxvcd`, keep **(v<x)**, not (x<v). Decompose the original words by the actual gap of (x). The true gap-zero and (v)-initial packets use early order moments. Gaps one and two use signed local marked-word counts, with all donations in the same exterior order and the same actual (x) gap. At gap three, the legal same-gap (c/x) transposition preserves (u<b); the residual debt in the equal late (c,d) packet is paid by disjoint genuinely allowed (d)-positions. At gap four every word already hits (v<x), since (h_v\le3). These pieces form an exact partition, without reweighting. The disjoint abstract count check is (2450+705+840+930+975=5900); it is not the positivity proof.

## Ninth replacement: integrate the true intervals and preserve the shared rank moments

For `abuvwcdx`, the fixed score is (3([c<w]+[x<d])-2). If (h_w\ge h_x), condition on (u) and the exterior timing: the genuine interval for (x) lies in that for (w), and (P(c<w)\ge P(c<x)). Since (c<d), the indicators of (c<x) and (x<d) together are at least one.

In the remaining ordered windows (h_w<h_x), integrate (b,c,d) and the genuine (w,x) intervals with the same true stopping times. For example, normalized by the actual (d) stopper, write (t,k) for the cutoffs of (w,x), (z,g) for those of (b,c), and (s) for the actual timing of (u). With (B=\int_0^g\min(c,z)(1-c)dc), let (R(y)=\int_0^g(y-c)_+\min(c,z)(1-c)dc) and (Q(y)=\int_0^g\min(c,z)\int_c^1(y-d)_+\,dd\,dc). The two count kernels after integrating the leaves are
$
(k-s)(R(t)-R(s)),\qquad
(t-s)((k-s)B-Q(k)+Q(s)).
$
Multiply both by the actual early (a,v,u) contribution and apply the original total-mass term. Splitting continuous charts at genuine cutoff crossings gives polynomials. Shared rank moments preserve the dependence of all cutoffs in one exterior order; independent redraws would change the coefficients. Positivity follows from reduced rational Bernstein coefficient bounds and direct marked-order arguments on short windows. This is a continuous coefficient proof, not an assertion that every conditioned timing has nonnegative score and not a sweep of the original 5,900 vectors.

The disjoint cutoff census is (3700) for (h_w\ge h_x), then (560, 660, 600, 380) for (h_w=0,1,2,3) with (h_w<h_x). Within (h_w=2<h_x), the four (b/v) zero-or-positive groups have sizes (90,270,120,120). The last group forces (h_u=0) and can have a genuine third minimal distinguishing point. The original bank selects two marks without requiring exactly two; the stronger condition must not be substituted.

## Remaining reference

`abuvcwxd` has the fixed reverse comparisons `v<u, c<v, x<w, w<c`. Its last comparison is the **opposite direction** from the ninth replacement. Some original fixed-exterior groups have negative signed contributions before combining genuinely compatible completions. The reductions above therefore do not settle that reference. The author's complete D9 result remains the computer-assisted baseline; this checkpoint only replaces the nine listed comparison certificates.
