# W577: #363, symbolic sign of every nonempty late-occupation coefficient

This proves all **nonempty late** coefficients A(k) in the pinned W576 occupied-band identity (D9_PRIVATE_363_ALL_HOLE_LAYERS_FIXED_OCCUPATION.md at 0a5a9c6d6d9e297dd1fce200d09dc342453c863b) without running the profile or coefficient scan. Every nonzero-mass such coefficient is strictly positive; impossible assignments have coefficient zero. The proof keeps the six old labels and original score, and even works for the relaxed nested-slot data in the pinned coefficient construction. The constant k=0 terms are deliberately outside this manuscript. Independently checked, including all original donor positions and both fixed b/c formula families. No source-ledger or other-bank change.

## 1. True separation of the late mass

Original #363 has Q=(0,0,1,1,2,5,13,77) on (a,b,u,v,c,x,p,q), actual marked ideal, and raw −2+3[u<b]+3[c<x]. Cold binding: Fathi v22 verification/degree_nine/two_chain/length_two_certificates.json, SHA-256 7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83; zero-based flag0 #363, ref 01235467, [[1,1],[9,1]]. The h+1 optional baseline slots are gaps before, between, and after the h genuine leading holes of c, where h≤3, all b,c in baseline. A fixed coefficient specifies a sequence of genuine nonempty slots beyond baseline, with their original allowable labels and mandated occupancies, not a new uniform shuffle. For proof of the formal coefficient cone the baseline can equally be described by h ordered separators e_1,…,e_h and the pinned nested allowable sets. Every baseline allowed-set rule is an upper deadline on a marked label. a is forced before all separators. The b cap selects the first stopper among its h separators, or none; c may use all baseline slots. These facts also hold for relaxed signatures generated in the pinned code.

Every split has some late old set T≠∅ because at least one slot is required nonempty. For a fixed T, its correct late placement count is separate: it depends on its actual late allowed sets, the order on T and nonempty slots, not on the particular earlier labeled word, all old ancestors outside T already being present. Thus the early signed mass is multiplied by the genuine nonnegative count of late labeled placements. If x∈T then [c<x]=1 in each individual original word, so its raw is ≥1. If x∉T then u∉T. Only a,b,u,c,x and an initial segment of v<p<q are early, and at least one member of the latter chain is late. Thus the early reduced body after erasing b,c is exactly J_3={a,u,x}, J_4=J_3+v, or J_5=J_4+p. Fix T and any allowed late placement once and for all; all transfers below remain in its own full baseline stock.

## 2. Stationary unscored tape and the exact two-chain formula

Temporarily delete b,c,u,x in the baseline segment. It retains a first, then a true tape of H unscored separators: the h exterior holes and any early v,p in their original exterior gaps. If present, v<p is true with exactly that tie order. Consequently H=h,h+1,h+2 for J_3,J_4,J_5, always H≤5. Fix this tape. Neither v nor any hole can be a real predecessor of u or x; p only adds the true early bound u<p, and x∥p. Thus restore the true little chain u<x in gap pair 0≤i≤j≤H measured after a, with i≤A, j≤X where A≤X are the genuine v/p/tape-adjusted upper deadlines (for u include p if present). There is one u then x tie order. The other true v,p tests are already kept.

Let d be the number of unscored separators before the first actual b-stopper. If b has no hole stopper, put d=H; otherwise p,v are never b-stoppers. Once u,x are inserted,
M=H+4, r(u)=i+2, s(x)=j+3, L=1+d+[i≤d]+[j≤d].
In particular L=M−1 when b has no hole stopper. Restore b,c in real gaps 0≤B≤C≤M−1, B≤L, with tie b then c. Each restored (N,U,Xhit) is exact:
N=Σ_{B=0}^L(M−B), U=Σ_{r≤B≤L}(M−B), Xhit=Σ_{C=0}^{s−1}(min(C,L)+1).
Use original G(i,j)=3(U+Xhit)−2N. No v/p position is averaged into i or j; each valid original tape uniquely restores.

## 3. Every fixed stationary tape with d≥1 is strictly positive

For fixed j, G(i,j) is nonincreasing in i. Inside i≤d this holds because L is unchanged, s fixed, and the U term decreases as r moves right. If i crosses d, necessarily j>d. At the crossing i=d→d+1 the sole lost b gap is B=d+2, whose entire original column at i=d had [u<b]=1 and raw +1 or +4; the retained slots all have U=0 before and after, and Xhit is otherwise unchanged. Later i>d leaves counts fixed. Therefore it suffices to lower bound the complete column i=0,…,j: an allowed initial part i≤min(j,A) has at least its mean, hence positive if the complete column is. The following formulas use only two column types.

For j≤d the mean of G over 0≤i≤j simplifies to
\[
(d-2-3j/2)M-\binom{d+4}{2}+(j+3)(2j+7).
\]
This is increasing in integer j≥0 because M≤9. At j=0 its minimum for d=1 is at M=9 and is 2. For d≥2 use M≥d+4 to lower it by (d²−3d+14)/2>0.

For j>d the i≤d portion has mean
\[
-(d/2+3)M+3(d+3)(j+2-d/2).
\]
For i>d each term is ((d+2)(3(j+3)-2M-(d+1)/2)). The full sum is the first mean times d+1, plus the second term times j−d. It decreases in M, so putting M=9 and j=d+1+t gives the lower bound
\[
\tfrac32 d(d+1)(d+6)+3(d+1)(d+3)t+(t+1)(d+2)((5d-13)/2+3t).
\]
At d=1 this is 9+21t+9t²; at d=2, 66+51t+12t²; at d≥3 every summand is nonnegative and the first positive. This proves the claimed strict sign and allows a donor to use only its complete initial columns without paying its positive later columns elsewhere.

## 4. d=0, with symbolic transfers inside one baseline stock

d=0 means the first unscored separator really stops b. If H=0 (no separator) the sole score is +7 and can be included in the same formula. The exact fixed-tape sum with u cap A, x cap X is
\[
T_0(H,A,X)=15-2M+\sum_{j=1}^{X}\bigl(9j+18-3M+min(j,A)(6j+17-4M)\bigr).
\]
This follows from G(0,0)=15−2M, G(0,j)=9j+18−3M for j≥1, and G(i,j)=6j+17−4M for i≥1. The two latter regions are respectively u before the b-stop and u after it. Early-column bounds suffice:
* H≤3: first score ≥1; the j=1 column ≥1, and j≥2 positive.
* H=4: score at j=0 is −1, j=1 is at least −6, j=2 at least +6, remaining columns positive. Universal debt ≤7, and if A=0 debt ≤1.
* H=5: score at j=0 is −3, j=1 is at least −13, j=2 at least −5, remaining columns positive. Universal debt ≤21; if X=0 debt ≤3.

H≤3 is closed. For H=4, v necessarily occurs early (otherwise would have only h≤3 separators). Fix any p exterior gap when p is present. Each possible d=0 tape has v after e_1; there are at most h≤3 such v positions, tied v before actual p. If even one exists, moving v before e_1 gives a genuine distinct donor tape with d=1: v only requires a and remains before p, moving earlier fulfills every real v test. Hold p's exterior gap fixed, and define A_0,X_0 by removing v from the separator tape altogether while keeping all u/x deadlines along the remaining separators. (p still stops u if present and earlier than its first actual exterior stopper.) The donor's caps are A_0+1,X_0+1 because v moved before the first exterior with no artificial u/x test. If A_0=0 then e_1 really tests u; every d=0 tape has A=0, so total debt≤3. Donor caps≥(1,1); its complete columns j0,j1 sum to +15 at H4,d1, all further partial columns positive. If A_0≥1 then both donor caps≥2, its complete columns j0,j1,j2 sum to +37, and total possible debt is at most 3·7=21. In this grouped proof other d≥1 tapes stay strictly positive and are not reused: donors retain their literal p location.

For H=5 necessarily J_5 and h=3. A nontrivial d=0 tape requires both v,p after e_1. Pool all such tapes within the same actual E, same early set and same late stock. There are at most binom(4,2)=6 weak exterior-gap pairs (1≤g_v≤g_p≤3); ties literally v,p and no additional ordering. If the actual x-stop is at the first hole, then e_1 tests u by the genuine edge u<x, so A=X=0 in all these d=0 tapes, total debt≤18. Otherwise their common universal debt bound is 6·21=126. Move v and p both before e_1 (literal order v,p among the separators), now d=2, and all true v/p tests remain satisfied. The only deadline before p for u is p itself, so A=1. No artificial x test is added; if the cap in the exterior-only tape was X_0 then the donor carries X=X_0+2. When X_0=0 exactly j0,1,2 occur and their stock at H5,d2,A1 is +66. With X_0≥1 the first four columns at these same true u cap and d give +133, and the rest have positive allowed-prefix sum by §3. This pays either possible debt, with a genuine strict residual. There is only one such donor in the (J_5,late stock,E) group. Tapes with v before e_1 but p after e_1 have d≥1; they are left untouched. This is why summing v positions while fixing one late p location is not sufficient in general.

These transfers only alter truthful unscored positions inside baseline; they never cross a real later old or exterior successor unfavorably, and they preserve the identity and multiplicity of the entire late stock. If a debt group is absent there is no need for its donor, so every nonempty x-early coefficient subtotal is strictly positive. Multiplying by the exact late-placement multiplicity and combining §1 proves the announced result. This leaves the k=0 constant term distinct; its all-layer proof grade is not changed by this manuscript.

## 5. A genuinely negative fixed-p subgroup and a true repayment

To Q append closed masks (3,295,807,1919,4095), take this genuine exterior chain as E. Then first hole e_1 tests only a,b; second and third truly test u,x, but miss v,p,q. G=1919 succeeds c and p, misses q, and T=4095 is full. The real q late trace is G<q<T, forcing exactly J_5 early. c bears degree9, and width4 follows from the exterior chain and old width3, with actual antichain {c,v,x,e_1}. Direct original labeled predecessor DFS, keeping this actual E, gives full N=6122, hits U=2058/X=2260, raw +710; q-early N4548/raw576 and q-late N1574/raw134.

In q-late with p after e_3, the v-before-e_1 truthfully fixed p subgroup gives +18; the three later v positions give −21,−16,−16 (N129,71,71). That entire fixed-p group is really negative −35, so it is not legal to assert per-p sign. Summing only genuine v,p both after e_1 over their six weak pairs gives raw −95. The one true v,p-before-e_1 donor has N265/U125/X96, raw +133, pays those −95 on the same E and q placement; the other three v-before/p-later groups have +60,+18,+18. Every original word has been kept with original weight. The negative subgroup refutes that narrower grouping only, not the actual coefficient or conjecture.
