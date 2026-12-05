# D9 node 282: the adverse tester order and the fixed-moment completion

For every genuine exterior order of the marked ideal below, with first literal gate 3, 7, 11, or 15 and with the first actual tester of 7 earlier than the first actual tester of 6, the original whole-exterior signed numerator is at least +260. The [favorable order](https://github.com/YinzhuCheng/one-third-two-thirds/blob/81888d1da7965ac27f76812359cb648bd261b6b2/research/d9/D9_TWO_DIRECT_AUTHOR282_SHARED_FAVORABLE_SIX_SEVEN_PREFIX_W522.md) covers all other tester orders for those first masks. Together with the previously established 36 first-mask cases, this completes the first-mask classification of node 282 **under the fixed-moment convention**, not a fully table-free proof. The coefficients below use finite exact marked-word arithmetic. No source-ledger count or whole-D9 status changes.

**Physical setup.** Fix a genuine labeled exterior order E. Use Q=(0,0,1,1,7,7,23,23,39,119), an actual lower ideal, degree ≤9, every outsider above 0 and 1, and raw −7+9[4<3]+12[6<7]. Let e denote the exterior index of the first true 6 tester. If none exists, append a true unique maximum, restoring it uniquely. Since the first mask is g=3,7,11,15 and a 7 tester precedes e, we have 3≤e≤6 by the degree budget of 6. After the first label all cumulative masks contain 3. The true first 7 tester has cumulative mask h=159,191,447. Before it, interior cumulative masks omit both 6 and 7. From h up to e they contain 7 and omit 6. If e=6, the fifth cumulative mask is necessarily 447: the tests of both 7 and 8 must have appeared by then, while 6 and 9 are absent. If the first 7 tester is itself fifth, use that one anchor for both roles.


## Global budget and same-exterior reserve

Immediately before e the actual marked prefix ideal J contains 223, as both 6 and 7 have already appeared. The five possibilities are 223, 255, 511, 767 and 1023. R_J is the signed count of literal prefixes before e having this J; the true e is then appended. For fixed J, e and exterior order the possible labeled continuations do not depend on the particular prefix; both scored comparisons are already fixed. The terminal J=1023 contributes exactly R_1023. 

The internal residual degree budgets by mark are (8,6,7,1,6,5,5,4,4,6). At exterior rank t, every mark with budget less than t must already be present: otherwise the first t outside labels all miss it. Thus by rank seven all marked points must precede the outside label, by the forcing of maximal marks. If needed, append successive actual greatest labels, each with one uniquely restorable order. For nonfull J, bound the number of genuine continuations by dropping literal later support conditions except these degree constraints, counting an ordered exterior suffix via successive positions, not arbitrary exterior permutations.

| e | 223 | 255 | 511 | 767 | 1023 |
|---:|---:|---:|---:|---:|---:|
| 3 | 14 | 10 | 4 | 2 | 1 |
| 4 | 4 | 4 | 3 | 1 | 1 |
| 5 | — | — | 2 | — | 1 |
| 6 | — | — | 1 | — | 1 |

Replay the bounds by starting after e at J, appending any permissible remaining marked label or the next ordered exterior once all degree-forced marks are present, and stopping at exterior rank seven. Eligible J for the bounds contains h, the forced degree marks at e, and the fixed fifth cumulative 447 if distinct. The actual total is bounded below by R_1023+Σ cap_J·min(0,R_J), equivalently the minimum of L=R_1023+Σ_(J∈D)cap_J·R_J over subsets D of those nonfull J. Each charge stays in this same exterior measure. No assumption of pointwise positivity is needed.

**Fixed-rank coefficients.** Keep the literal g and h. For e=6 also keep the fifth gate 447 if distinct. There are n=e−3 variable exterior labels with e≤5, n=2 for e=6 with a distinct fifth gate, and n=3 for e=6 when h is fifth. Let p of these labels precede h and q=n−p follow it. The type of an additional label specifies its actual cumulative marked mask and its side of h. Allowed before types are downward-closed subsets of h containing g∪{3} and omitting 6,7. Allowed after types are closed supersets of h omitting 6. Keep inclusion order and all fixed anchors. In the fifth-h case use before types only.

For each allowed ordered sublist T, count the original-weight numerator R_J(T) with only the anchors and T, retaining the target e and cap_J. For a sublist S define Δ_J(S)=Σ_(T⊆S)(−1)^(|S|−|T|)R_J(T), where inclusion is on labeled positions, including equal masks. For any fixed debt subset D the full score L is the sum over sublists S of Δ_1023(S)+Σ_(J∈D)cap_J·Δ_J(S). For each S separately replace this by the smaller coefficient Δ_1023(S)+Σ_eligible_J cap_J·min(0,Δ_J(S)); this needs no enumeration of debt subsets, and is a valid lower bound even though D must be fixed within one actual exterior. For direct replay, generate the literal marked words of each J. Give each retained label its true weak cut at or after the largest marked predecessor rank and keep order on ties. Count weak cuts by cumulative sums and weight each word with its original raw. Take coefficientwise minima by i labels before h and j after h. There are C(p,i)C(q,j) copies of that coefficient in the lower bound. The minima can be taken across g,h together, except when p=0 and e≥4 retain whether h truly tests 5. This is one binomial inequality per row with no sign tests on variable cutoff profiles.


**Replay table.** Below, list c00 then the necessary other coefficients in the displayed order. Floors follow by multiplying by the binomial multiplicities.

- e=3, p=0 gives 26782.
- e=4, p=0, h misses 5 gives (31681,c01=−28856), floor 2825. If h tests 5, (26782,−24274), floor 2508. p=1 gives (26782,c10=19143), floor 45925.
- e=5, p=0, h misses 5 gives (31681,c01=−5992,c02=−14799), floor 4898. With 5, (26782,−4700,−8335), floor 9047. p=1 gives (26782,c10=19143,c01=−5992,c11=−30303), floor 9630. p=2 gives (26782,c10=19143,c20=7335), floor 72403.
- e=6 with distinct fifth gate, p=0, h misses 5 gives (31585,c01=−8092,c02=−15141), floor 260. With 5, (27964,−4700,−8335), floor 10229. p=1 gives (27964,c10=18192,c01=−8092,c11=−33741), floor 4323. p=2 gives (27964,c10=18192,c20=6831), floor 71179.
- e=6 with h fifth and p=3 gives (26782,c10=19143,c20=7476,c30=1260), floor 107899.


## Tests of the exact measure

The sharp original chain with literal gates (11,159,159,159,447,511) has maximum incomparability degree nine. Its pre-e J511 packet contributes 9741 words and −13908; its all-marked terminal packet has 42775 words and +14168. The original full score is +260 on 52516 extensions. With first genuine tester7 at position five, the original degree-nine chain (3,303,303,303,447,511) gives 78565 words and +332195. A shorter real chain (11,159,159,223) has −124 in its J223 packet at the fourth gate (first tester6) but +35861 overall.

Independent review and a separate original-word replay matched all 13 coefficient rows, the suffix caps, and the physical controls. The highest finite differences may contain all of the at most three variable prefix labels: the claim is a uniform fixed-coefficient inequality, not elimination of every finite coefficient computation.
