# D9 width seven: verified structural selectors on the original blocks

This note records a **partial analytic replacement** for the width-seven finite verification. The author's full D9 result is a computer-assisted baseline. Here the objects counted are the original normalized **canonical side-order blocks**, not ambient posets. The original support has 9,892 sorted profile multisets and 24,313 normalized blocks. A block can admit several true lower/upper exterior interleavings. A proof that applies to only one such interleaving does not certify the block. The proof directions and all six adjacent weights stay fixed at their original values.

## Structural selectors, before the most recent disjoint additions

Write each marked profile as $(\ell,u)$, the effective number of omitted lower and upper positions. Neither the same conditioned profile nor a small canonical index licenses a new assertion of physical twins. The following selectors were audited as whole-block statements:

| Selector | Blocks | New relative to the preceding four-grid lines |
|---|---:|---:|
| No double-active mark, at most two lower-active and two upper-active (W321) | 100 | 100 |
| Genuinely one-sided | 167 | 148 |
| Exactly three lower-active, three upper-active and one neutral, no double-active mark | 100 | 100 |
| Profiles among $(1,0),(1,1),(0,1)$, both axial types present | 42 | 42 |

The four selectors above give 390 distinct blocks. Two disjoint **type-walk** selectors can then be added: at most two types (427, with 49 already in the 390), or exactly three types and at least one singleton type (3,228, with 132 already in the 390). The union is 3,864. In the singleton argument a directed triangle consumes the only incoming and outgoing occurrences at that type and cannot coexist with a two-edge residual simple path; the centered triangle sum is strictly less than \(1/2\) under the true completion mass. At three types with no singleton, a separate geometry still has to bound the residual two-edge path. This is not an arbitrary three-type result.

The genuine one-sided proof uses a biased law of successive actual rank ratios and gives a six-term backward sum of at least 277/120. For three lower-active, three upper-active and one neutral, the neutral enforces physical separation. The genuine two-side Dirichlet weights give the same-side residual bound 1/7, and the original backward sum is at least 91/45. In the three-slack-type proof, paired separating and crossing tapes are compared at the same sorted exterior coordinates: their signed deviations are opposite, but their original masses are unequal. The separating volume dominates. Reweighting the tapes equally, or requiring each tape to pass separately, would invalidate that argument.

## Audited mixed extensions

1. All three slack types A=$(1,0)$, M=$(1,1)$, B=$(0,1)$ occur, plus one N=$(1,2)$ and no other type. The real upper span ratio has density $9R^8$ under the original volume, and the old path bound survives. This adds 20 block keys.
2. A and B occur, M is optional, and K=$(2,1)$ and N=$(1,2)$ occur exactly once each. The true joint spacing density is proportional to $r^7(p+r)(r+q)$, not a product of the two tail factors. The audited original backward sum is at least $2+4/801$. This adds another 20 distinct block keys.
3. Three lower-active marks share one effective cap; four upper-active marks have at most two effective caps. There is no neutral mark and no double-active mark. The true exterior may cross: the proof signs the genuine same-side-order block in either case and yields a backward sum of at least 21/10. This selector and its order dual each select 173 original keys, overlap the already verified union in 136, and contribute 37 new keys apiece. Reversing both the whole extension and the fixed reference preserves each of the six original backward hits; the two additions are disjoint.

## Coverage and proof grade

**3,978 distinct blocks of the 24,313-block canonical support** are in this explicitly audited union. Sorted original decimal block IDs, one per line with LF, hash to SHA-256 **9ea5696e887fc04315f44f8bb8ada3eb6b85b26bed6604346d58afd3ca184c2c**. Membership and overlaps were checked against the cold original keys, without rerunning the signs or permutations. This is a lower bound on structurally covered blocks, not a classification of every other original block as unresolved: additional earlier proofs or pending routes may apply.

The remaining configurations still call for work, especially more distinct effective upper and lower caps and double-active marks outside the audited sets. This does not alter the [independent replacements for all ten original two-distinguisher references](./D9_TWO_DISTINGUISHERS_ALL_TEN_REFERENCES.md), a separate D9 branch and denominator.
