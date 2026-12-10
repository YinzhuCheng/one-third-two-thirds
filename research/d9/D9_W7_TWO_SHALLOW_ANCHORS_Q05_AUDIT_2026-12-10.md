# Q05 return audit: ordinary separated width seven with at least two shallow labels

Scope: true separated exterior order LLLUUU, depth 1–3 original windows, at least two depth-one labels and the original f,n capacities. Same seven actual labelled windows, no 00, arbitrary fixed path with weights (6,7,7,7,7,6). Empty-wing families are included. This is a finite exact proof, not a paper upper bound across the window types.

For the actual anchor s, d_i=M_is, R_s=max d−min d, E_s=max|M_ij−d_i+d_j|. The weighted potential contribution telescopes to 6d_1+d_2−d_6−6d_7, at most 7R_s; the real incident edges of s have zero residual. Thus 3H≤21R_s+102E_s. Each gap assignment has true factorial mass, and tied gaps contribute zero signed comparison.

An independent generator visits all multisets of seven from the nine true types, enforcing both full and adjacency capacities and the shallow-label condition; name permutations and the global physical reflection preserve Z, R, E. There are 657 multisets, 331 reflection representatives, and 522 distinct representative (family, anchor type) pairs. Using factor increments n_g+1 to accumulate factorial mass in a recursive gap placement and integer comparison sums verifies:

|Subsector|Representatives|Max (21R+102E)/(40Z), all shallow anchors|Same, choosing best real shallow anchor|
|---|---:|---:|---:|
|Exactly two, opposite wings|11|405139/449340|391937/449340|
|Exactly two, same wing|20|11441/12940|11441/12940|
|At least three|300|38543/43196|57573/66080|

So every real shallow anchor passes, with any-anchor sharp ratio 405139/449340 (about 0.902), attained by 01,02,03,10,11,21,30 with anchor 10, maximal chord 30–03, and (Z,R,E)=(67401,59076,11669). Best-anchor sharp 11441/12940 comes from 01,01,02,03,11,21,30, anchor 01. An additional independent fixed-path subset recurrence reproduced worst actual ratio 75459/149780, but is not needed for the proof. Dropping capacities yields four excesses of the sufficient anchor inequality up to reflection; all violate an original full-type quota and none is an original-capacity path counterexample.

## New true downward-weight obstruction to this sufficient bound only

Take the actual ordinary-weight extremal type multiset in name order (01,02,03,10,11,21,30), but assign zero mass unless the central occupancy is exactly m=0 (a nonincreasing weight). Then Z=2760. For the two real shallow anchors 01 and 10, respectively, R=3810 and3978, E=1218 in both cases. The margins 40Z−21R−102E are −93846 and −97374, so even choosing the best shallow anchor does not repair this bound. On that very exact layer the true maximum weighted path is only 33348, still leaving 40Z−3H=10356. Thus this is not a path obstruction, and is not a failure for the ordinary untilted question. It shows why a paper follow-up should start with ordinary or nondecreasing occupancy weight, and why an arbitrary decreasing tilt cannot simply inherit the same sufficient guard.
