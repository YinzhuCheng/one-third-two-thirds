# Analytic sign appendix: the last two-successor exception

Use the exact retained order, head counts, and same-order donor of the [parent proof](D9_W4_Z_TWO_CSTAR_MISSES_Z_TWO_WEAK_STRUCTURED_FINITE.md). The sections below replace the rank-profile minima and the corresponding late-column scalar sign table, without changing the score or allocating a new donor. The squared/degree and cutoff inequalities supply the signs instead. In the rank-one base, the independently checked bound is 3823, not 3748; it is below the same reserve 4160. Consequently the combined proof does not require finite sign validation. The parent listing is retained for historical reproducibility only.

## Analytic removal of the short base when C* has no tau ancestor (z-two, both C* types)

This is a proof-layer replacement for all d=0 rows of the signed 5:1:1/2 candidate the [parent proof](D9_W4_Z_TWO_CSTAR_MISSES_Z_TWO_WEAK_STRUCTURED_FINITE.md). It adds no source grade and makes no assertion about d≥1. The two realistic d=0 C* ideals are empty and {s}. Use that paper's exact scaled P,Q, genuine tau and t, and retained first strong gap K. Late columns and the normal-first proof are unchanged. On the base K=t+2 it is enough to show the following inequalities with one or both actual early weak normals. If the actual ordered weak rank e or f exceeds t, it is unavailable in the base; otherwise keep each genuine rank-raising record, replacing a rank below the previous actual record by 0 without deleting the named label or any actual tie. A single ordinary early marker can be treated by omitting all terms for the later marker, or equivalently use only the l=K slice of the two-marker argument with f=0. If no early ordinary marker, the published full late column is already sufficient.

Let P^F_m and Q^F_m be full sums over C* gaps n=0..m, for i0 and positive i respectively, if C* is H-free. In type 0 exact sums are (m+1)P_0 and the polynomial Q_0 sum from the other note. In type 1 subtract \(34\binom{m+3}{3}\) from the former, while the latter follows directly by summing negative \(Q_1(n,m)\). When C* needs s, the exact i0 sum starts at n1, and each adverse i>0 sum starts at n=i+1. Define \(r_m=43,106,205,374\) at m=0,1,2,3. Every adverse single-root row at those gaps costs at most \(r_m\), for either actual s status and C* type: with no s constraint this follows from the displayed whole-row polynomials/negative type-1 formula, and with s one takes a suffix of length at most m−1; its only potential increase over the unsliced type-0 debt comes from removing positive Q_0 at n0,m3, and the actual n≥2 row costs 267<374. The other m≤2 Q_0 terms are nonpositive. This bound applies when an ordinary label's real tau record forces i,j positive; such charges will always have m≤3.

At m≥1 when a real root row includes i0, the root-specific eligibility of each ordinary marker is uniform in i unless the marker's gap equals its true latest rank. Indeed at one gap above the rank it only tests j≥rank, and above that it is unconditional. In the uniform case include the full j-group to lower bound it, with c=t≤3 (or keep its actual c; reducing c only helps). Any genuine s requirements of the two normals only remove negative nested n-sums in i>0; the sole positive omission at i0 is m0, which is deliberately dropped below, not presumed illegal. If C* needs s, all these full j-groups are nonnegative at m=1..5: at j3 their exact type-0 values are 156,474,900,1197,1247, and type-1 values 122,346,618,745,680, directly \(\sum_{n=1}^m[P(n,m)+\min(3,n-1)Q(n,m)]\). Smaller j merely removes adverse i rows. For H-free C* and m=1..5, the type-0 group \(P^F_m+jQ^F_m\) is nonnegative even at j3, while type 1 at j3 has only the possible debts 142,115,50,35,212 and at j2 only the debt 36 at m1. For j≤1 all are nonnegative. These are single-column polynomial endpoint differences, not minima over support profiles. For the ordinary nonfinal m1..K−1 layers, therefore, the total uniform-group debt is bounded by \(F_t=0,0,144,1570\) at t0,1,2,3. For example t3 gives \(5(142+36)+4(115)+3(50)+2(35)=1570\) using at most K−m+1 literal later locations. At t2 only \(4\cdot36\) can owe. The late third physical gap equals m as a genuine single same-gap order when used.

In addition to F_t there are only the following three sources of possible debt; upper bounds may double count debt but never spend a positive donor twice.

1. At m0 we charge all adverse rows and discard every positive i0 contribution (because if an ordinary marker needs s that contribution can genuinely vanish). This costs at most \(43\binom{t+1}2(K+1)\), and occurs only if the first ordinary rank e=0 (if e>0 it is impossible). When C* needs s these rows are absent anyway.
2. A first positive record e≥1 may give a sole partially released first gap m=e, permitting exactly i,j≥e. The debt at that contour is at most \((K-e+1)\binom{t-e+2}2 r_e\). All later lower-release tests for that mark only test j, not i. For t=1,2,3 the bounds are respectively 318,1272,3180: from \(r_1=106,r_2=205,r_3=374\), e2 costs at most 2460 at t3, e3 at most1122, hence the e1 bound dominates at each t. No e1 set of losses may be borrowed from the proof of a different original comparison.
3. A second positive record f>e creates a sole further partially released later physical gap l=f, with i,j≥f. Over all m≤f its loss is at most \(\binom{t-f+2}2\sum_{m=0}^f r_m\). If e>0 omit m<e. Thus for t=1,2,3 it costs at most 149,447,1062 if e=0, and 0,311,933 if e>0 (f≥2). At f3 and t3 the bound is 728 when e=0 and 685 when e>0. If there is only one ordinary early marker, this last source is absent and the previous weights were deliberately overestimates.

For clarity, for \(m\ge1\) all genuine root groups not in the two special contours are either absent or contain their i0 term and a full initial run in i; their poor group value has already been paid in F_t. Dropping an optional s cutoff on a weak normal at i>0 only adds an adverse summed suffix, as used by the main proof. With two true comparisons C*→normal or normal→normal the literal orientations filtered out are absent whole books, not selective rank deletions. All bounds therefore apply to one fixed original chronology and one true tuple domain.

Reserve comes from the same fixed book at first ordinary gap m=K (and l=K with two weak normals). It is a single genuine same-gap exterior order; any real eligible rank is released on the full pair prefix because rank≤t, K=t+2. The exact full-column lower bound for t0,1,2,3 is 424,1722,3885,6040, respectively, across both C* types and either genuine d0 ideal. To reproduce the bound: for type 0 H-free substitute \((t+1)P^F_K+\binom{t+1}2Q^F_K\); with {s}, substitute \((t+1)\sum_{n=1}^KP_0(n,K)+\sum_{i=1}^t(t-i+1)\sum_{n=i+1}^K Q_0(n,K)\); the same formulas with P_1,Q_1 handle type 1. These are sums of one late column only; no rank-profile minima. Compare total worst debts:
- t0 has no adverse rows.
- t1: with e0 total≤172+149=321; with e>0 total≤318.
- t2: with e0 total≤144+645+447=1236; with e>0 total≤144+1272+311=1727.
- t3: with e0 total≤1570+1548+1062=4180; with e>0 total≤1570+3180+933=5683.
Each bound is below the same-book true final reserve. We have excluded m=K from F_t and there can be no special contour there. This settles all d=0 base signs analytically, including the genuinely available positive i0,m0 case and the actual {$s$} rather than just the H-free C*. No cutoffs of the normal-first book or the K5(d3) donor are used.

## Remaining analytic base at real C* tau ranks 1,2,3

Companion to Part I above in the same addendum. Use same fixed 5:1:1/2 t0/t1 signed proof and definitions (type 0 and type 1 differ only by actual X1<C*). We replace all d≥1 short-base minima. The optional true s constraints can now be weakened as in the main proof: C* n≥1, so no i0,m0 positive term is deleted; C*'s additional s condition and weak normal s conditions only drop individually adverse i>0 sums, hence omit them in lower estimates. Increasing c to t likewise only adds adverse terms. Let K=t+2. A rank >t makes the base empty (uniform release rank+2). Thus d≤t≤3; d≥4 only occurs in those already positive late uniform columns. Keep the true early literal order fixed throughout.

### d=1: signed contours, with no profile minimum

For an early first normal at m and optional second at l≥m, write the exact per-i row as a sum over C* gaps. At j≥1 the positive row has C* starting at n2, each negative row at n1; at j0 the positive starts at n3. Let \(D_m\) bound an adverse suffix at m=1,2,3 by (52,145,333) respectively across the two actual types; these follow by summing the exact Q over n1..m. At any group which contains i0, the total negative parts for m=1,2,3,4, all j≤3, are at most 312,208,154,189. More explicitly, m1 pays 52 per positive-i row; m2 only j2 and j3 can owe at most 34 and 174 (type 1: 246−3·140=−174); m3,4 only j3 can owe 154,189. These follow directly from \(L_0(m)=\sum_{n=2}^mP(n,m)\), \(L_-(m)=\sum_{n=1}^mQ(n,m)\) and \(L_0+jL_-\); j0 never owes. Thus at t3 the universal full-group debt if the first normal really has no new record is at most \(5(312)+4(208)+3(154)+2(189)=3232\). At t2 it is at most \(4(156)+3(34)=726\), at t1 at most \(3(52)=156\).

Any strictly new first record e is 2 or 3. At m=e the true rows have i,j≥e; at m=e+1 only j≥e, so no extra debt beyond the full-group bound there. At t3, if e2, its sole contour costs at most \(4\cdot3\cdot145=1740\), and all m≤2 full-group terms can be omitted from the baseline bill (m≤1 absent and m2 already counted). Remaining full-group bill is at most \(3\cdot154+2\cdot189=840\). If e3 its sole contour costs at most \(3\cdot333=999\), and the other full-group bill is at most 378. At t2 e2 costs at most \(3\cdot145=435\) and the remaining full-group is nonnegative. At t1 there is no new e.

If a second actual record f exceeds the previous real record, the only further lower-i restriction is l=f, rows i,j≥f. When e=0, the possible f2 costs ≤\(3(52+145)=591\) at t3, or \(52+145=197\) at t2; f3 costs ≤\(52+145+333=530\) at t3. When e2, only f3, with m≥2, costs at most \(145+333=478\). No f exists after e3. These are overcounts of distinct contour losses, not overlapping donor allocations. The total t3 bill is therefore ≤3823 for e0, ≤3058 for e2, ≤1377 for e3; t2 ≤923; t1 ≤156. Compare same-book last m=l=K (or just m=K with one normal), where all genuine weak ranks are eligible. Its full column, summing the real n ranges, is at least 846,2490,4160 at t1,2,3, respectively (the type-1 value; type0 is respectively 981,2961,4860). Thus the same reserve pays all; dropping the second marker only reduces the debt upper bounds. A book with no weak ordinary marker uses the full last column directly.

### d=2: signed deletion of one possible rank-3 contour

At t2 there is no new record, m2 costs at most 86 per row (only i=j=2) and m3 has nonnegative full j-group, so the first-normal low sum costs at most \(3\cdot86\) against the always eligible last m4 margin ≥1197. This also covers one normal.

At t3, start from the true no-new-record book, temporarily allowing all physical weak gaps above the preceding true marker. Count all two actual labels and their single prescribed tied order. For m=2,3,4,5 the all-j sums (using the exact two C* cutoff layers and full n-tail) are
\[
A_0=(-258,-219,756,1980),\qquad A_1=(-234,-130,971,2456).
\]
For reproducibility these use \(\rho_2\): at n2 the i,j≥2 rows occur, at n3 j≥2, and at n≥4 all j. Substituting exact P,Q from the common formula gives, in same m order, the sole i=j3 row \(E_0=(-86,-267,-621,-1253)\) or \(E_1=(-78,-226,-496,-958)\), and j3 sums \(J_0=(-172,-243,-441,-979)\) or \(J_1=(-156,-178,-250,-514)\). These are six one-dimensional head arrays; no comparisons chosen from their signs. Without an additional record the two-normal reserve is \(\sum_m(6-m)A(m)=1803,3072\) for type 0,1, or \(\sum_m A(m)=2259,3063\) with one normal.

There can be just one genuine rank-3 record. If it is the first normal, enforce it by deleting m2 outright; changing m3 from A(3) to E(3); changing m4 from A(4) to J(4); leaving m5 intact. With two normals the literal later multiplicities on these changes are 4,3,2 respectively, giving:
\[
1803+1032-144-2394=297,\qquad 3072+936-288-2442=1278.
\]
With one normal the same deletions have weight 1, giving \(2259+258-48-1197=1272\) and \(3063+234-96-1221=1980\). If the second normal, the exact same cutoff acts instead on l: delete its l2 cohort; at l3 keep only i=j3; at l4 keep only j3; l5 intact. At l3 sum m2,3, and at l4 sum m2,3,4. This yields
\[
1803+258+124-1135=1050,\qquad 3072+234+60-1191=2175.
\]
This is a signed deletion of the two actual cutoff contours and their whole predecessor-level gap slices, not a minimum over choices of retained words. If ranks of both labels equal 3, the second cutoff is already implied by its literal order after the first and no money is taken a second time. The ignored optional s cutoffs can only improve all lower versions.

### d=3: the actual two-low-layer debt and single donor

Only t3 is relevant in the base; both normals' tau cutoffs are redundant. At m3 the sole allowed root row is i=j3 and n3, at m4 the i=j3 n3 part is augmented by j3 all i on n4, and at m5 n5 is fully released. Consequently type0 m3,4,5 have signed coefficients −147,−315,+612; type1 −130,−220,+920. These are the three explicit true level sums by substitution, with no free-support profiles. For one ordinary marker total is 150 or570. If two, weight in earlier physical m is \(6-m=3,2,1\): type1 has positive reserve 90; type0 owes 459. If none take the positive last m5 term. The already signed genuine K5→K7 payment stays unchanged for the only negative case and gives 4164 scaled per donor versus at most six debts each 459, with all true predecessor data, exterior order and early chronology retained.

Together with the separate d0 proof this eliminates the table of minima over up to ten rank patterns in the old candidate. The only finite coefficients used here are the explicit one-dimensional head values of P and Q in a named actual cutoff. No counterexample, whole-source bridge or new ledger assertion is part of this addendum.

## Optional polynomial replacement of the late-column low/high scalar table

For the same z-two C* misses-z candidate and two analytic short-base replacements, this removes the old late-column low/high bounds table as a proof input too. Maintain the same fixed bank and the same true roof order. The d0 late cases already follow from the full-prefix and n0+n1 identities in the main candidate; d>t has a uniform release n≥d+2 and needs no cutoff accounting. Here \(1\le d\le t\le3\), \(m\ge t+2\), and \(m\le7\). In this range the true first normal rank is fully eligible, and the optional s cuts and smaller c only improve the summed column for the reasons already shown. We therefore use c=t and no optional s on C* in this lower bound.

Define physical gap t-summed column \(L_{d,t}^\epsilon(m)\), type epsilon0/1. For a true top cutoff d, let \(P_k(m)=\sum_{n=k}^m P_\epsilon(n,m)\), \(Q_k(m)=\sum_{n=k}^m Q_\epsilon(n,m)\). When j<d every row starts at n=d+2; when j≥d the i0 and negative i<d rows start at n=d+1, and i≥d at n=d. Hence, with \(u=t-d+1\),
\[
L_{d,t}^\epsilon(m)= dP_{d+2}+\binom d2 Q_{d+2}
+u P_{d+1}+u(d-1)Q_{d+1}+\binom{u+1}2Q_d .
\]
This is simply the binomially summed true prefix; no least over putative root releases. It remains polynomial in \(x=m-d-2\) on \(0\le x\le5-d\). Substitute the P,Q suffix polynomials from the main note (available explicitly as hockey-stick sums) to get the following **coefficient vectors** of \(1,x,\binom{x}{2},\binom{x}{3},\binom{x}{4}\); these are identities, not a check of finitely many sign profiles.

| d,t | eps=0 coefficients | eps=1 coefficients |
|---|---|---|
|1,1|981,1476,729,72,−27|846,1250,576,48,−18|
|1,2|1191,1770,695,−90,−81|990,1500,576,−60,−54|
|1,3|1068,1704,384,−384,−162|836,1470,384,−256,−108|
|2,2|1197,1762,499,−171,−81|1221,1749,516,−114,−54|
|2,3|756,1224,−135,−546,−162|971,1485,128,−364,−108|
|3,3|612,792,−681,−708,−162|920,1268,−236,−472,−108|

For d1, \(x\le4\), so every quadratic-or-higher block is bounded below by \((384-384\cdot\tfrac23-162\cdot\tfrac16)\binom x2 =101\binom x2\). For d2, \(x\le3\), so the cubic-or-higher debt and any negative quadratic total at most \((135+546/3)\binom x2=317\binom x2\le317x\), strictly below the least linear reserve 1224x for x>0. For d3, x≤2 and the quadratic debt at most \(681\binom x2\le681x/2\), below the smallest linear reserve 792x. All constants strictly positive. Thus every necessary late column is positive by a single signed degree bound per d, including all actual t. No late scalar positivity table or original-path scan is needed.