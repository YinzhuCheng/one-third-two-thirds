# A single common successor: stability under an old strict majority prefix

**Scope.** This is a degree-free stability result for one merger of otherwise detached rooted branches, not a global coverage theorem. The projection and stability argument were independently checked. Its starting point is the collaboration's fixed-group-position coupling; this note supplies the strict-majority constraint and a quantitative conclusion. It does not use an external finite certificate, and it does not change D9 grades.

## Model and statement

A finite poset \(P_0\) has the four-label down-set \(a,b,u,v\), with complete strict predecessor sets \(\varnothing,\varnothing,\{a\},\{a\}\). Its remaining poset \(S\), with \(n\) labels, has no relations between its detached components. Each \(H\)-component has a unique minimum and all its labels wait for \(a,b,u\) but not \(v\). Each \(K\)-component is the \(u,v\) reverse. All other components wait for all four head labels, except for an optional detached singleton waiting for \(a,u,v\) but not \(b\). No restriction is placed on the internal order of a rooted component.

Adjoin a single maximal label \(z\) whose complete predecessors are the four heads and all of one \(H\)-component and one \(K\)-component. Let \(m\) count the labels in those two components, and call the new poset \(P_+\). All probabilities on either full poset are uniform linear-extension probabilities.

**Theorem.** Assume the old heads form a strict majority prefix (the forward comparisons have probability \(>2/3\)). Fix \(\varepsilon>0\). If a specified pair of old \(H/K\) roots has probability \(q_0\in[1/3+\varepsilon,2/3-\varepsilon]\) in \(P_0\), it is still balanced in \(P_+\) once \(n\) is sufficiently large in terms of \(\varepsilon\) only. No majority-prefix condition is imposed on \(P_+\).

## 1. The old majority controls initial-run tails

For a uniform old residual word let \(A,B,L\) be the initial runs belonging to \(H,K,\) and the optional singleton, respectively. At most one is positive. The true number of four-head completions is
\[
W=8+3A+3B+2L.
\]
This follows by considering the three possible three-label prefixes of the head and then inserting the fourth label before its first actual successor; the eight completions with all four heads first are the common baseline. For the two inverse events the signed counts \(3N-Z\) per residual word are
\[
1-3B+4L,\qquad 4+6B-3A+L
\]
for \(u\prec b\) and \(v\prec u\), respectively. Their means are negative under the strict majority assumption.

Write \(h=|H|\), \(k=|K|\). Detached components interleave in uniformly chosen positions, so \(\mathbb E A=h/(n-h+1)\) and \(\mathbb E B=k/(n-k+1)\). It follows that
\[
\frac14 < \frac{k}{n+1}<\frac13,\qquad
\frac23 < \frac{h}{n+1}<\frac34.
\]
The run tails are bounded by \((h/n)^j,(k/n)^j\); for the second-moment bound one can use the exact moment of a uniform weak composition, \(\mathbb E A^2=\mathbb E A+2h(h-1)/[(n-h+1)(n-h+2)]<21\), and similarly \(\mathbb E B^2<1\). Thus \(\mathbb EW^2<512\) and \(\mathbb EW\ge8\).

## 2. A large merger is controlled without majority

Use uniform order-polytope coordinates in the residual poset. Conditional on the new \(z\) coordinate \(\rho\), old coordinates in its two predecessor components are scaled from \((0,1)\) to \((0,\rho)\), and all other old components are unchanged. Here \(\rho\) has density \((m+1)\rho^m\). Independent uniforms within each component may be sorted and assigned according to an independent uniform internal extension. Its root is always its minimum.

Let \(I\) be either fixed comparison direction. Conditional on \(\rho\), write the scaling factors \(c_i\in\{\rho,1\}\) for these uniform variables. The weight \(W\) is 8 plus nonnegative coefficients times indicators of individual labels preceding **all** labels of another class (the labels counted in an initial run). The sink \(z\) cannot interrupt a nonempty early run in this representation: it waits for labels of both sides, so the first label outside either side precedes it.

For a weight indicator and a winning root comparison, contract just its early label and the winner's minimum variable \(j\) by the factors \(\rho/c_i,\rho/c_j\) (one contraction if they coincide). The scaled times of those variables become their old times times \(\rho\), while all others have factors at least \(\rho\). Thus both events are preserved and \(j\) is still identifiable in the image as the winner's minimum. The injective coordinate map has Jacobian at least \(\rho^2\). The constant term of the weight only requires the winner. Conversely, an early-label indicator in the scaled model injects into the old event by contracting just that average's early variable by \(\rho\), with Jacobian \(\rho\). After integration,
\[
q_+\ \geq\ \frac{\mathbb E\rho^2}{\mathbb E\rho^{-1}}q_0=\frac{m}{m+3}q_0 .
\]
Apply it to the reverse direction as well. In particular \(m\ge1/\varepsilon\) suffices for the closed balance interval.

## 3. A bounded merger with a long genuine prefix

Put \(M=\lceil1/\varepsilon\rceil\) and now consider \(m<M\). For \(n\ge8(M+2)\), all early-run tails in both residual laws are bounded by \((7/8)^j\): in the new residual word the detached merger block occupies uniformly chosen positions, and treating its entire \(m+1\) labels as the desired class can only enlarge that class's early-run event. The old majority bounds the ordinary class fractions before this enlargement.

If neither compared root is involved, couple the two words using the same positions for the merged group with a hypothetical independent \(z\), then either delete \(z\) for the old law or move \(z\) to the end of its group for the new one. Both laws are correct and the fixed comparison indicator is unchanged. A prefix of length \(j\) can differ only if it touches the marked group positions, with probability at most \(j(m+1)/(n+1)\). Summing the indicator differences, bounded also by two geometric tails, gives
\[
|q_+-q_0|\le \mathbb E|W_+-W_0|/8\longrightarrow0
\]
uniformly as \(n\to\infty\) with bounded \(m\).

If one root is involved, with old component size \(s\le m\), and the other has component size \(d\), then the old residual comparison probability is \(p_0=s/(s+d)\). Cauchy–Schwarz applied to both weighted directions, using \(\mathbb EW^2<512\), \(\mathbb EW\ge8\), and their old full probabilities at least \(1/3\), gives both residual directions at least \(1/72\). In particular \(d\le71s\).

Let \(G'\) be the entire detached group containing the two compared components and the merger group, at most \(T_*=72M+1\) labels (if both roots are involved the group is smaller). For any specific genuine length-\(j\) past that misses \(G'\), the comparison still has its unconditional residual probability \(p\): the internal word of \(G'\) was not touched. For a run-tail event \(F_j\), in either law this gives
\[
|\operatorname{Cov}(I,1_{F_j})|\le
\min\{jT_*/n,(7/8)^j\}.
\]
Consequently \(|q-p|\le T_*J(J+1)/(2n)+8(7/8)^{J+1}\) for any integer \(J\ge1\), for the old and new weights separately.

If both roots participate, \(p_+=p_0\), since the sink follows both branches. If just the root of size \(s\) participates, its old minimum is \(X\sim{\rm Beta}(1,s)\), so \(p_+=\mathbb E(1-\rho X)^d\), with \(\rho\) independent of \(X\). Let \(\rho'=V^{1/(s+1)},\rho=V^{1/(m+1)}\) for common uniform \(V\). As \(m>s\), \(\rho>\rho'\) almost surely; \(\rho'X\) is the minimum in the corresponding \(s+1\)-sample with its designated sink last. Therefore
\[
p_0\le p_+< \frac{s+1}{s+d+1}.
\]
For sufficiently large \(n\), the already quantified covariance estimate makes \(p_0\) strictly balanced, so the integer inequality \(s+1\le2d\) bounds this endpoint by \(2/3\). In fact
\[
\frac{s+1}{s+d+1}-p_+
\ \ge\ d\,\mathbb E(\rho-\rho')\,\mathbb E[X(1-X)^{d-1}]
=\frac{ds(m-s)}{(m+2)(s+2)(s+d-1)(s+d)}.
\]
The lower distance of \(p_+\) from \(1/3\) is at least \(1/[3(s+d)]\) by the strict integer inequality for \(p_0\). Apply the same argument to the reverse direction if needed. For both participants the integer margins of \(p_0\) apply. The covariance estimate now transfers these uniform margins to the original law of \(P_+\).

For an explicit, conservative size choice take
\[
\eta=\min\{\varepsilon/2,\ 1/[3(72M)],\ 1/[(M+2)^2(72M)^2]\}.
\]
Choose \(J\) with \(16(7/8)^{J+1}<\eta/4\), and \(n\ge8(M+2)\) with \(T_*J(J+1)/(2n)<\eta/4\). This controls both the coupling and covariance estimates and completes the bounded-merger case.

The load-bearing global input is **old** majority, not a positive lower bound on every candidate's first-outside mass. Neither the covariance estimates nor the exact degree-free large-merger inequality asserts independent effects of two or more sinks sharing a branch. For such a generalization one must retain the joint scaling law and control the new residue, rather than apply the old-majority premise at an intermediate stage without proof.
