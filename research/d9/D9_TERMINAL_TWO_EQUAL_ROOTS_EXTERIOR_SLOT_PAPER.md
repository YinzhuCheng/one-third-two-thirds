# Two equal roots with a private branch: a shared FKG insertion comparison

In a finite poset of maximum incomparability degree at most nine, use the actual terminal v-first Q=P−U(v), heads a,b,u,v with only a,b minimal and D(u)=D(v)={a}; all roof H lies above b,u and is incomparable with v. Assume exactly two true roof roots r,s (both D={a,b,u}), every nonroot roof follows r, and at least one nonroot is incomparable with s. Put E=P−Q, D={x in E:x∥u}, G=E−D. No restrictions on true upper continuation beyond D9. Mark the actual fixed original inverse comparisons U=[u<b], V=[v<u], R=[r<v]. Write δ for three times the inverse count minus total extensions.

**Results.**
- If d=|D|≥4, fixed (7/2)δ_V+δ_R>0.
- If d=3, fixed 200δ_V+δ_R>0.
- If d=2, |H|=3, fixed 3δ_U+(7/2)δ_V+δ_R>0 (here the unique nonroot roof is r-only).
These conditional results have been independently checked. A complete original terminal key does not generally force this count of actual exterior labels; no source coverage is claimed.

## Actual late caps and shared reference

Each true exterior follows v, so it cannot precede u; hence G really is above u. D cannot have any H predecessor (H follows u) or successor in H (Q is an ideal), and no G can precede any D. In particular d≤7 because u is incomparable with b,v and all D. Likewise h=|H|≤7 because v is incomparable with b,u and H.

Fix literal whole H/G order (without heads) and actual literal order of the D labels. With heads still erased, each D label has a cutoff before its first genuine G successor, or the end, and there are no G/H predecessors to impose lower slot bounds. The restored ordered D ranks form a genuine weakly increasing tuple satisfying the true per-label upper ceilings. A pre-cut retained name is a truly incomparable H or G point (the group H of size h and u already are incomparable to each D label). Thus each D label has at most 8 names before its cutoff and the exact admissible ordered tuples are a downward closed subset of the reference 0≤x1≤...≤xd≤8. Uniformity here corresponds to one literal roof/exterior word per slot tuple: no claim is made that full extensions are equal across head multiplicities, or that different retained words are equal.

Write n for the genuine number of H names before the first G (take all H if G empty). Define q=# of D names at gap zero, and k=min(n,x1), the actual H count before the first exterior. The shared score bank refers to δ_U,δ_V,δ_R throughout. Below α,β,1 denote their respective fixed coefficients, with β≥2. All of the actual b-late contributions omitted below are nonnegative for the displayed choices of α,β.

## True head decomposition, including real b-late cases

First sum words where b is before every D. Any other actual word must have b after some D and hence after the first true exterior, with every roof after b. If u is before the first exterior, u and v are both in the actual head (if the first exterior is G it is truly above u; otherwise this is the u-early subcase); their only predecessor a is already before both, and b later does not obstruct exchanging u,v. Neither r<v holds. Each such genuine pair has aggregate 4α+β−2 ≥0, because u<b in both (alternatively this is the exact head count of one later b slot). If u is after the first actual exterior, that exterior must be D and v precedes u; again r<v cannot hold. Each such complete word contributes at least −α+2β−1≥0. These words are simply partitioned out, not used in adjusting the true ceilings.

Now suppose b before all D, and fix an admissible ordered D slot tuple. If q>0 then the first exterior is D in the zero slot. The standard eight head orders preceding first roof/exterior have δ-vector (1,4,−8), giving α+4β−8. There are exactly 3q extra orders in which u follows one or more of the first q D names but still precedes the first held G/H name: a,b,v may use any of three actual orders, and u can use each of the q genuine later positions before the first G/H. Every one scores −α+2β−1. There is no b-late possibility when q>0 in this group.

If q=0 and k≥1, the ordinary head patterns give score α+4β−8+(6−3β)k when r is first roof, and that minus 9 when s is first roof. Indeed both b,u precede the first roof; eight head orders with v early and three per next v gap give δ_U=1, δ_V=4−3k. If s is first, r is actually the second among roofs, including k=1 when r has no inverse win at all. If q=k=0 the first exterior is G and u precedes it; the eight initial heads give α+4β−8, and every optional true b-late slot has aggregate 4α+β−2≥0. Additional truncation for b before D does not affect any of these fixed-count conclusions.

Thus for any actual admissible tuple there is a lower bound
   L = C + E0 q + B0 k − 9 [q=0 and s-first and n≥1],
where C=α+4β−8, E0=6β−3−3α, B0=6−3β.
For the parameter choices above E0≥0 and B0≤0. The lower function is coordinatewise nonincreasing: increasing slots decreases q, increases k, and can only activate the negative indicator. Uniform lattice FKG therefore lower-bounds its average on true cap subsets by its average on the same 0..8 reference. When distinct literal H/G words are paired below, their exact true D domain is identical, because D is incomparable with every roof and the physical G cutoff positions are unchanged.

## Closed moments and margins

Each ordered tuple corresponds to a unique occupancy of the nine rank gaps, so E q=d/9 and P(q=0)=8/(d+8). Also the first rank x1 has mean 8/(d+1): express the weakly sorted tuple by the d+1 gaps x1,x2−x1,...,8−xd, which sum to 8 and are symmetric as uniform weak compositions. In particular E k≤8/(d+1). For d=3 it sharpens to E k≤2−1/165 because n≤7 and the all-8 tuple is one of the 165 reference tuples.

For d≥4 with α=0,β=7/2 the reference lower, even paying the possible s-first deduction in every word, is
   6+2d−36/(d+1)−72/(d+8)>0
(4/5 at d=4 and increasing). For d=3 with α=0,β=200 use the refined E k; the exact lower is (β−197)/55=3/55>0. Both hold strictly on every real held pair of words, including arbitrary G relations and no assumption on which D labelling precedes b.

For d=2,h=3 choose α=3,β=7/2. Now E q=2/9, P(q=0)=4/5. By stars and bars E min(n,x1) is ≤36/45 for n≤1, equals 64/45 for n=2, and equals 85/45 for n=3. Since C=9,E0=9,B0=−9/2, the pre-deduction average is at least 37/5,23/5,5/2 respectively. Any first group therefore stays strictly positive even after −36/5. If n=2 and s is the first roof, r is necessarily the second, both before the first G; swap their true adjacent positions before G, giving a distinct r-first word. Their pair has exactly the same actual D-domain, the charge appears in only one word, and their reference lower is 2·23/5−36/5=2. A r-first without a partner has positive average without the charge. If n=3, all three roofs precede first G and the single nonroot roof w has predecessor r but is incomparable with s, by the assumed private roof. All three H orders s,r,w; r,s,w; r,w,s are genuinely legal with the same G tail, and exactly the same real D-domain. Together the lower is 3·(5/2)−36/5=3/10, charging only the s-first order. Each pair or triple of held words is disjoint and evaluated with its own common exact cardinality, including actual ties. This proves strictness on the full original law in this third gate.
