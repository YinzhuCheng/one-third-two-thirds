# W7 Q03: a single far label damps a same-group shortcut

**Scope.** The original Q03 true two-book wing-assignment model, with three actual occupied wing gaps, exactly one pure label \(f\) in the far gap of the split wing, and \(f\) internal on the fixed path. Both actual neighbours \(u,v\) of \(f\) must belong to the **same** other actual group. This includes both neighbours in the near group, and also both in the opposite group. A far path endpoint or neighbours in different groups is not claimed. No path/window enumeration or shared coefficient sign test is used, but this placement-and-path subclass alone gives no whole-key credit.

## One score identity, not a modification of the true measure

Reflect the physical order and the whole oriented path if needed so the split wing is on the left. The occupied order is far \(F\), near \(N\), centre, opposite \(Q\). Condition on the Gamma variables of the [real wing-slot law](./D9_TWO_REAL_WING_SLOTS_MEDIAN_TRANSFER_2026-12-10.md), retaining all seven original length factors. In book zero the named states outside are conditionally independent with probabilities \(q_i\). In the extra part of book one the pure states are fixed outside and the two mixed states are conditionally independent with the same logistic rule. Write \(s_{ij}\) for these conditional normalized comparison signs.

**Same-actual-group attenuation identity**
\[
 s_{uf}+s_{fv}=(1-q_f)s_{uv}.
\]
For \(u,v\in N\), \(s_{uv}=q_u-q_v\),
\(s_{uf}=q_u-q_f-q_uq_f\) and \(s_{fv}=q_f-q_v+q_fq_v\). For \(u,v\in Q\), \(s_{uv}=q_v-q_u\), \(s_{uf}=-q_u-q_f+q_uq_f\) and \(s_{fv}=q_v+q_f-q_vq_f\). These give the same identity. In other words the true triangle is \(-q_f s_{uv}\), not an independently charged cycle. The unique far label stays present in the true measure, but its scored degree-two segment can be replaced by a damped real chord.

For an internal far position not adjacent to a path endpoint, both its weights are 7. Use a shortcut edge with weight \(7(1-q_f)\). If \(f\) is adjacent to the first endpoint, its pair of edge weights is \(6,7\); use the shortcut weight \(6(1-q_f)\) and leave exactly \(s_{fv}\) as the residual. If it is adjacent to the last endpoint, use \(6(1-q_f)\) and leave \(s_{uf}\). In either case the residual is at most one. The true shortcut joins the same two physical groups already present, and only its same-group edge has been weakened.

## Book zero, weighted medians

The shortened scored path (not the density) has six labels in two nonempty groups. For each fixed Gamma vector, keep the attenuation fixed while comparing the six probabilities to group medians. Any one label influences its two incident signs in opposite one-sided intervals, so its Lipschitz weight is at most 7 for an interior label and 6 for an endpoint, also on a weakened same-group edge. Use the real range bound \(\delta=2-\sqrt3\) for a single occupied group with depth ratio at most three. After medians, within-group signs vanish; the weighted cross-wing telescope gives a price at most 7, or at most one if the two endpoints have the same physical wing.

- For \(f\) not next to an endpoint, \(\sum_G\lfloor |G|/2\rfloor\le3\) gives \(S\le7+21\delta\).
- If \(f\) is next to an endpoint and the two endpoints are in the same wing, \(S\le2+21\delta\), including the extra edge.
- If \(f\) is next to an endpoint and the endpoints are on different wings, use **weighted** medians. The sum of weighted absolute deviations from a median is the integral across the probability range of the smaller of the two cumulative weights. A group of even size \(2r\) that contains an endpoint has this integrand at most \(7r-1\): either side with fewer than \(r\) labels weighs at most \(7(r-1)\), or both sides have \(r\) and one of them contains the cheaper endpoint. If both groups are even, this gives a total of at most \(19\delta\). If both are odd, the cheaper unweighted-median estimate already gives at most \(14\delta\). Thus \(S\le8+19\delta=46-19\sqrt3<40/3\).

The density is the original seven-label density, so these are valid pointwise comparisons under that density. In particular \(H_0/Z_0\le46-19\sqrt3\) on the entire stated scope.

## Book-one increment

In the true all-pure-outside component \(q_f=1\). The shortcut contribution is exactly zero; the extra endpoint-adjacent term is at most one. In the shortened comparison with both mixed labels outside the price is at most seven. Returning each mixed label to centre can raise this comparison by at most seven. The mixed group can have **no** pure label in this problem, so use the nonempty lower count \(t=c+1\ge1\) rather than assuming \(t\ge2\). In the exact four-state weights \(1,\alpha,\beta,\chi\), with \(\alpha=d_ut/2,\beta=d_vt/2,\chi=d_ud_vt(t+1)/2\), the expected number of central mixed labels is at most \(4/7\): \(4\chi-3(\alpha+\beta)-10\ge0\) is increasing in each depth on \(d_u,d_v\ge2\), and at both depths two it is \(8t^2+2t-10\ge0\). Thus \(H_+/Z_+\le8+7(4/7)=12\). Combine the two components by their true masses to get \(H_1/Z_1\le46-19\sqrt3<40/3\).

## Dependency role

The same real-chord calculus used in the dual-anchor and slot arguments explains both reductions: **first compute the actual signed triangle, then charge it together with the edge it corrects**. Here it is just an attenuation, whereas a far singleton with neighbours on different groups has a genuine mixed triangle. This removes the fallback bound for the full same-group-neighbour topology and isolates what the three-real-gap question still needs. It does not turn an upper bound for the fixed path into an upper bound for the independently sufficient endpoint price.
