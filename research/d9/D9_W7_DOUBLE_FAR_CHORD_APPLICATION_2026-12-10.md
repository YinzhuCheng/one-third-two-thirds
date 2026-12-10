# W7 application of the signed-chord lemma: two pure far names in one real gap

**Scope.** Use the genuine \(q=(2,3,3)\) two-book placement with two pure far marks \(f,g\) at the same left gap and two mixed labels in a single near gap. End weights 6, other weights 7. The far labels are internal. This proves the forward adjacent segment of A04, also adjacent same-group neighbors and reverse adjacent neighbors except when actual endpoints go \(N\to Q\). It also proves two nonadjacent internal contractions when each is same-group or forward. It neither counts an extra native key nor addresses far endpoints. The whole genuine density is unchanged each time.

## True joint law

Let \(c,x,y,z\) be independent unit exponential gap lengths for center, near left \(N\), opposite right \(Q\), and left far. The two far depths \(p,q\) lie in \(\{2,3\}\). Integrating the two true far factors gives
\[
K=c^2+(p+q)c+2pq,\quad P_f=(pc+2pq)/K,\quad P_g=(qc+2pq)/K.
\]
The coefficient 2 is the same-gap factorial, not an independence approximation. The signed \(fg\) comparison is \(P_f-P_g\) even with dependent states. The other labels are independent of their joint state conditional on the remaining lengths.

## One forward comparison covers the singleton and the run

For \(u\in N,v\in Q\) let \(a=d_u x/(c+d_u x), b=d_v y/(c+d_v y)\). The actual forward chord is \(a+b-ab\). The adjacent run scores \((1-P_f)a+(1-P_g)b\), and the singleton \(u,f,v\) with \(g\) elsewhere scores \((1-P_f)(a+b)\). Clearing the actual factors \(K(c+d_u x)(c+d_v y)\), the excess over the chord is
\[
d_ud_v xy(c^2+\varepsilon c-2pq)
-c\big[(pc+2pq)d_u x+(tc+2pq)d_v y\big],
\]
where \((\varepsilon,t)=(0,q)\) for the run and \((q-p,p)\) for the singleton. Expand the remaining three true near/opposite factors into nonnegative monomials, each giving independent Gamma means \(A,B,C\) with \(A+B+C=6\). Dividing its integrated excess by \(d_ud_v BC\), using \(1/B+1/C\ge4/(6-A)\), the upper bound is
\[
A(A+1)+A-8-\frac{4[2A(A+1)+8A]}{3(6-A)}
\le (6/5)A-8<0 .
\]
This uses \(1\le A\le4,d_u,d_v\le3,p,t\ge2,pq\ge4,\varepsilon\le1\). In particular it is safe to use the same signed law for each eligible contraction, including two with a shared retained vertex but distinct charged edges. It is not safe to integrate under two separate truncated densities.

For same-group neighbors an adjacent run is its actual chord attenuated by \(1-(P_f+P_g)/2\) with absolute error at most \(|P_f-P_g|\). This is zero for equal depths; otherwise \(c/K\le1/(5+2\sqrt{12})<1/11\). A singleton has exactly attenuation \(1-P_f\). A reverse adjacent segment is pointwise nonpositive, so it may be omitted when the two remaining pieces do not both cross forward.

## Complete the two real books

Use the least original weight within a contracted segment, retaining only the actual extra weight-1 endpoint edge where applicable. Five other labels remain; replacing their scores with medians in their actual same-gap groups costs at most \(14(2-\sqrt3)\), using one actual maximum incident weight per label and at most two pairs of deviations. The original mass remains unchanged. On an unbroken reduced path the median baseline is at most 7. Thus a nonadjacent contraction pair costs at most \(9+14(2-\sqrt3)\), and one adjacent run at most \(8+14(2-\sqrt3)+7/11\). For a dropped reverse run with endpoints both in the same group, the baseline of the two pieces is at most \(7+1\); with actual endpoints \(Q\to N\) each piece has same-group endpoints and the combined baseline is at most 2. Add any single real weight discrepancy and the same median error. All pass \(40/3\). When the actual endpoints are \(N\to Q\), dropping the reverse run creates two forward pieces; this proof does not claim that case.

In the genuine extra part of book one the two far names are actually outside. Their true segment contribution is zero before any real endpoint weight discrepancy. With all other names outside, the same reduced baselines plus real residuals are at most 9. Recentring each mixed mark changes score by at most 7, and under the actual four-state joint weights the expected centered mixed count is at most \(4/7\), as in the [single-far proof](./D9_W7_Q03_SINGLE_FAR_SAME_GROUP_DAMPED_CHORD_2026-12-10.md); the fixed pure far factors cancel in that conditional law. Thus the increment here is bounded by 13. The true mass-weighted mixture passes in all claimed topologies. No new structural definition, whole-key claim, or match/flow certificate is required.
