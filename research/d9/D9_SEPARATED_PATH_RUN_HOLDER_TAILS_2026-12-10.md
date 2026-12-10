# Fixed-path off-centre runs and true Hölder mass: separated occupancy tails

**Scope.** Ordinary true weights in the separated window word, one fixed named path with endpoint weights \(w-1\), interior weights \(w\), and an actual common central gap. No capacity, profile or path sign sweep; only the named outsider runs matter. This strengthens the previous central-insertion tail bound. It does not settle lower tails, crossed words, or whole-key coverage.

Let \(T\) be the actual outside-name set, \(k=|T|\), \(Z(T)\) its true mass on the complete-word scale, \(d_i\) its actual number of allowed outside gaps and \(d\) their upper bound. Let \(A_i\) be the sum of those real gaps under unit exponentials. Since exact central labels give a independent central factorial and the shells use only real noncentral gaps,
\[
 Z(T)=(w-k)!\,\mathbb E\prod_{i\in T}A_i.
\]
Hölder gives the bound \((w-k)!(d)^{\overline k}\) despite arbitrary overlaps of the shells. The useful refinement is
\[
 Z(T)\le (w-k)!\,(d)^{\overline k}\frac{\sum_{i\in T}d_i}{kd}.
\]
Indeed \(\mathbb E A_i^k=(d_i)^{\overline k}\le d_i(d+1)\cdots(d+k-1)\), then apply Hölder and AM--GM to \((\prod_{i\in T}d_i)^{1/k}\). If any \(d_i=0\), the corresponding exact mass is zero. This does not multiply in separately normalized one-label escape masses.

Let \(Q=w(w-1)-2\), and let \(e\in\{0,1,2\}\) count runs of \(T\) meeting an endpoint and \(r\) its internal runs. For \(0<k<w\),
\[
 H(T)\le (wk-e-(w-1)r)Z(T).
\]
A run touching an end uses that actual weight \(w-1\); an internal run returns to the same central gap and has at least one negative comparison, with the central/central signs zero under the true within-gap average. Charge only positive debt \([3(wk-e-(w-1)r)-Q]_+\) to that outsider set. The number of sets of a given topology is
\[
 \binom{2}{e}\binom{k-1}{e+r-1}\binom{w-k-1}{r}.
\]
Choose occupied ends, then compose the \(k\) outsider vertices into their nonempty runs and the \(w-k\) central vertices into their \(r+1\) nonempty runs. Impossible patterns are zero. Thus no score maximization over actual paths is involved.

## Width 7, all true depths up to three: \(m\ge4\)

Write \(N_k=\sum_{|T|=k}Z(T)\), so \(m=w-k\). At zero outsiders \(Q N_0=201600\); at one and two the signed surpluses are at least \(22N_1,N_2\). At three outsiders the indebted topologies are: one end run (2 sets at 20), two end runs (2 at 17), one internal run (3 at 5), one end plus one internal run (12 at 2). Their debt coefficients sum to 113. Each such true set has mass at most \(4!\cdot3\cdot4\cdot5=1440\), giving
\[
 \sum_{m\ge4}(40Z_m-3H_m)\ge38880+22N_1+N_2>0.
\]
All shorter high tails also pass. This removes the former depth-two restriction on this W7 tail, with no genuine-anchor count assumption. As an additional special case, if all depths are at most one, the four-outsider debt coefficient from the same composition formula is \(700\), and both the three- and four-outsider mass caps are \(144\). Thus \(m\ge3\) has reserve at least \(84528+22N_1+N_2\).

## Width 6, all true depths up to two: \(m\ge3\)

For two outsiders only the two endpoint pairs and the two disjoint endpoint singletons have debt, with per-position incidence vector \((7,5,0,0,5,7)\). For three outsiders the five charged families are single endpoint triples (2 at 23), endpoint pair plus opposite endpoint (2 at 20), consecutive internal triple (2 at 11), one endpoint run plus one internal run (8 at 8), and both endpoints plus a separated singleton (2 at 5). Their incidence vector is \((105,86,82,82,86,105)\): for the 8 sets in the fourth family use one end singleton plus one consecutive internal pair, or an end pair plus a singleton, and then reflect. This is counting positions in a six-vertex linear path, not testing windows or comparison signs.

The sharper mass bound gives \(36\sum_{i\in T}d_i\) for \(k=2\), \(24\sum_{i\in T}d_i\) for \(k=3\). With \(D=\sum_i d_i\le12\), the charged debt is at most \(2772D\). The zero and one outsider layers pay \(20160+1560D\), because \(N_1=5!D\). The remaining signed surplus is at least \(20160-1212D\ge5616\). All shorter high tails consequently pass as well.

The signed upper-tail lifting lemma now applies to a nonnegative nondecreasing occupancy tilt supported in the certified range and positive on the all-central layer. It cannot pay weight placed below that range. In particular none of these separated statements justifies a tilted crossed word or an original-key promotion.
