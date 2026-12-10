# Width-seven q233: original-capacity initial-price audit

Scope: seven labelled noncentral-wing allocations of actual non-00 windows (a+b≤3), both wings present, q=(2,3,3) with the separated and one crossed exterior orders, complete original occupancy capacities f_a≤1 and n_a+f_a+f_{a+1}≤2, and one fixed path with endpoint edge weights 6, internal 7. The stronger relaxed profile theorem remains separate. This audit uses only initial prices: no row sweep, matching, or path enumeration.

## Exact enumeration and prices
Generate multisets in increasing order among all admissible triples (a,b,g) with g∈[-a,b] excluding zero; after each addition enforce the true f,n capacities. This was independently implemented using a single ordered generator, rather than the submitted separate pure/mixed recursions. Every labelled instance is equivalent by renaming to one such multiset; endpoints are both named and all 42 ordered distinct pairs checked. No physical reflection or distance relaxation is used. A true window type contributes its actual depth d=a+b whenever its label stays in its assigned wing gap g.

For each outside set O compute W(O)=(7−|O|)!∏_g|O_g|!∏_{i∈O}d_i; fold all 128 subsets into the skew comparison matrix under each of the two measures, independently. Their multipliers are 1 and 1+[all pure labels are outside], respectively. Write H_i=Σ_j T_{ij}=7h_i. On legal edges (no self-edge or s→t; omit row t and column s) put
\[
X_{ij}=7w_{ij}T_{ij}-(7-[i=s])H_i+(7-[j=t])H_j.
\]
Thus X=7D. Set R_i=positive row maximum of X, C_j=positive column maximum of X, V_j=max(0,max_i(2X_{ij}−R_i)). Then the initial score budget scaled by 14 is \(12(H_s-H_t)+\sum_iR_i+\sum_jV_j\), and the easier upper budget U has C_j in place of V_j. V_j≤C_j since R_i≥X_{ij}. Exact integers were compared by cross multiplication.

## Reproduced bounds (independent calculation)

|Mixed|Far mixed|Profiles|Max B0/Z|Max U/Z|
|---:|---:|---:|---:|---:|
|0|0|1080|572751/67312|290999/33656|
|1|0|3366|796933/85386|270855/28462|
|1|1|822|107821/11738|54241/5869|
|2|0|5136|316917/31003|92217/8858|
|2|1|1908|1094965/107408|276337/26852|
|2|2|156|87915/9298|616271/65086|

Thus all 12468 true-capacity profiles give B0≤(316917/31003)Z and even U≤(92217/8858)Z<10.5Z, under both measures. The initial feasible dual therefore proves the fixed-path threshold and a row sweep is unnecessary on this domain. Since the combined score separately passes under both original weights, each fixed wing allocation pays its own crossed debt, while preserving total original mass after aggregation. The former 11Z overshoot with repeated full type 12 remains a valid control only for the larger relaxed domain.

The maxima of B0 and U need not be attained by the same instance. Both overall maxima occur in the combined measure, with two 11 windows, one on each nearest wing gap and no far mixed occupancy. One reproducible B0 maximum uses triples (0,2,2),(0,3,2),(1,0,−1),(1,1,−1),(1,1,1),(2,0,−1),(3,0,−1), endpoints last to second; Z=106296 and 14B0=15212016. For U, use (0,1,1),(0,2,1),(0,3,1),(1,1,−1),(1,1,1),(2,0,−2),(3,0,−2), endpoints last to third; Z=106296 and 14U=15492456. Thus an analytic follow-up should explain the two nearest mixed labels and endpoint coupling, rather than exclusively excluding far-full windows.

Proof grade: original true-capacity common finite moment certificate (independently replayed), not a paper proof of a uniform budget and not a theorem on any other cut. A useful analytic target is U≤10.5Z on this true domain; proving the exact rational maximum is unnecessary.
