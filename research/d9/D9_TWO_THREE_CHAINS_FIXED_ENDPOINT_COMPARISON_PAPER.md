# Fixed endpoint comparisons for two three-point chains

## Endpoint comparison lemma

Let two independent endpoint variables have densities on \((0,1)\) proportional to \(D_i(\min(z,c_i))\), where \(D_i(x)=A_i x+\int_0^x(x-t)w_i(t)\,dt\), \(A_i\ge0\), and each \(w_i\) is nonnegative and nonincreasing. If both caps coincide, either order has probability in \([2/5,3/5]\). If the smaller actual cap is at least two thirds of the larger, either order is in \([1/3,2/3]\). Below we derive this law with the true cutoffs of a poset and then prove the bounds. The earlier one-sided interval \([1/2,3/5]\) follows under a common cutoff and an extra decreasing weight on the first chain alone.

## Application and labels

Take the actual finite lower ideal on \(a,b,u,v,r,r_1,r_2,E,F,Y\) with complete masks \((0,0,1,1,7,7,7,23,11,267)\) in that order. In particular the two actual chains are \(u<r<E\) and \(v<F<Y\); they each have their second and third nodes above b, and no cross relation. The other two true roots \(r_1,r_2\) must succeed \(a,b,u\). Here \(D(E)=\{a,b,u,r\}\), \(D(F)=\{a,b,v\}\) and \(D(Y)=\{a,b,v,F\}\). Fix all these labels once from the original P; they are never selected by a true extension.

Let \(\mathcal C\) be the common actual exterior successor set of the six chain marks. More explicitly require that any actual exterior label succeeding at least one of \(u,r,E,v,F,Y\) is a genuine common successor of E and Y. All other exterior labels are genuinely incomparable to the six chain marks, by the lower ideal. Such neutral exterior labels may still follow a or b. Require the actual exterior successors of \(r_1,r_2\) to be in \(\mathcal C\). Extra \(r_1,r_2\)-predecessors are not allowed, and their upper cutoffs need not coincide with each other or with \(\mathcal C\)'s first cutoff. In this geometry \(U(F)=U(E)\cup\{Y\}\), with the full upper sets actually unequal. The genuine previous fixed pair \((E,F)\) theorem therefore cannot be invoked.

Then the fixed original pair \((E,Y)\) is balanced, with
\[
\frac12\le P(E<Y)\le\frac35.
\]
It is independent of the order of E and Y in the original reference, so in particular works when E's true parent r is first and E is after both other roots in the fixed projection. No extra direction is chosen by a retained word. The theorem is width/degree-free conditional on its exact structural hypotheses; source width and D9 are required only to attach an original obligation.

## Common middle and endpoint cutoffs

The stronger application hypothesis that all six marked cuts coincide is sufficient, but not needed for a fixed E/Y pair. It suffices instead that the **true exterior upper sets of E and Y agree**, and that the **true exterior upper sets of the middle labels r and F agree**. For each actual held exterior order these give common endpoint cutoff T and common middle cutoff \(R\le T\): the inclusions of true successors along each actual chain guarantee that inequality. The common middle cutoff is allowed to be genuinely earlier than T. The actual u and v cutoffs U,V can be distinct and earlier, and the real \(H_1,H_2\) of the u-only children r1,r2 may now be arbitrary (including earlier than R or T). Keep the common marked ideal and the true two independent branches. More generally true later-only children of either first head with the stated same lower endpoints may simply supply separate positive factors on its own branch. No multiplicity or support claim is made for a cross-dependent child.

Condition on the same genuine exterior order/coordinates and actual a,b. On positive conditional mass let \(L=\max(a,b)\), \(\ell=T-L>0\), and \(c=(R-L)/\ell\in(0,1]\); if \(R\le L\) there is no conditional mass. For scaled endpoint \(z=(e-L)/\ell\), split its real first-head integration at L. The actual interval below L contributes a nonnegative scalar \(A_i\) times \(\min(z,c)\) for branch i, including any true truncation of its first-head cap below L; this scalar need not agree across branches. In the real interval above L the available middle width at first-head coordinate \(t\) is \((\min(z,c)-t)_+\). The branch weight \(w_i(t)\) is a nonnegative nonincreasing product of its true factors and head-stop indicators: e.g. on the E side
\[
w_E(t)=[L+\ell t<U]\prod_{j=1}^2(H_j-L-\ell t)_+,
\]
and on the Y side \(w_Y(t)=[L+\ell t<V]\) if there are no additional children of v. If \(U<L\) the continuous E weight is identically zero while its actual initial atom can be nonzero. This is why one must not assume a common atom or change the initial length to a more favorable value. The common nonnegative densities are exactly proportional to
\[
D_i(\min(z,c)),\qquad D_i(x)=A_i x+\int_0^x (x-t)w_i(t)\,dt .
\]
Any volume constants removed from this expression are independent of z and positive on the particular conditional region. The endpoints remain independent on that same actual region.

For \(x>0\), \(D_i(x)/x\) is nondecreasing: its integral formula uses \(1-t/x\) on \([0,x]\) with a nonnegative fixed \(w_i\). Also directly
\[
D_i(x)/x^2=A_i/x+\int_0^1(1-s)w_i(xs)\,ds
\]
is nonincreasing by the true nonincreasing weight and \(A_i\ge0\). Thus the density ratios put **each** endpoint stochastically between the normalized laws with densities
\[
g_1(z)=\min(z,c),\qquad g_2(z)=\min(z,c)^2.
\]
The first is the earlier law, the second later; covariance with one monotone threshold indicator establishes each distribution comparison without any regularity assumption on the stop indicators. This symmetric version does not require either endpoint to dominate the other. Coupling the independent bounds gives
\[
1-P(g_1<g_2)\le P(E<Y)\le P(g_1<g_2).
\]
For clarity \(P(g_1<g_2)\) denotes probability for independent variates from the two normalized laws. Their total masses are \(c-c^2/2\) and \(c^2-2c^3/3\). In the order probability numerator the parts before and after c are respectively \(c^5/10\) and \(c^3/2-c^4/2\), by the primitive of \(g_1\). Thus
\[
P(g_1<g_2)=\frac{1/2-c/2+c^2/10}{(1-c/2)(1-2c/3)}\le3/5,
\]
since after multiplication by the positive denominator the surplus for 3/5 is \((1-c)^2/10\). In particular the fixed original \((E,Y)\) always lies in \([2/5,3/5]\) under these relaxed true cutoff hypotheses. This proves the new branch even with actual early r1/r2 or asymmetric head stops. It still does not turn an unequal pair of middle cutoffs into a common one, and the raw23 source alone does not force either true upper-set agreement. The earlier 1/2 lower conclusion is retained only for its separately established one-sided setup.


### Quantified conditional tolerance of unequal middle caps (not a new shape gate)

Keep a common actual endpoint T, but let the two actual normalized middle caps be \(c_E,c_Y\in(0,1]\). Set \(d=\max(c_E,c_Y)\). The same density comparison applies separately with \(g_{1,c_i}(z)=\min(z,c_i)\), \(g_{2,c_i}(z)=\min(z,c_i)^2\). Each of these distribution families shifts stochastically later as its own c increases (the ratio for a larger cap to a smaller cap is nondecreasing in z). Hence if the **actual conditional values** satisfy \(\min(c_E,c_Y)\ge (2/3)d\), both comparison probabilities are at most the comparison of \(g_{1,(2/3)d}\) with \(g_{2,d}\). To see the numerical bound, for \(c=\kappa d\le d\) split the same primitive integral at c and d. The resulting exact probability is
\[
\frac{1/2-(\kappa/2)d+d^2(-1/4+\kappa/3+\kappa^4/60)}
 {1-(\kappa/2+2/3)d+(\kappa/3)d^2}.
\]
For \(\kappa=2/3\), subtract its numerator from \(2/3\) of the denominator to obtain \(1/6-d/3+(839/4860)d^2>0\), whose discriminant is negative. Thus that real conditional sector also has the fixed E/Y balance. This proportion is in actual lengths measured above L, not rank counts; it cannot be imposed on a full source only from a shape inequality or by averaging unrelated laws.


## Stronger one-sided interval under the stronger cutoffs

## Exact original conditional law

Fix the genuine ordered exterior coordinates. Let T be the coordinate of the first real common successor in \(\mathcal C\), or the true endpoint if \(\mathcal C\) is empty. All six chain labels have that one common **true** upper cutoff, not an arbitrary substitute for individual ranks. Let \(H_1,H_2\ge T\) be the actual full upper cutoffs of \(r_1,r_2\). Further condition on the actual coordinates a,b; their own unequal real upper cutoffs, including any neutral exterior constraints, have already been retained. On a genuinely nonzero conditional region put
\[
L=\max(a,b),\qquad \ell=T-L>0,\qquad m=(L-a)/\ell\ge0 .
\]
In particular no factor allows an interval where an early root violates b's actual predecessor role. At fixed u, the real r1/r2 intervals are \([\max(b,u),H_1]\) and \([\max(b,u),H_2]\) independently. The exact positive weight they supply is the product of those two lengths. It affects the u branch only, not v. For \(t=(u-L)/\ell\ge0\) write
\[
w(t)=(H_1-L-\ell t)(H_2-L-\ell t),
\]
nonnegative and nonincreasing on [0,1]. For \(u\le L\) the genuine bound \(\max(b,u)=L\) is constant, of actual total u-span \(L-a\). Cases of endpoint equality are null for the continuous law or give zero marginal contributions. The same proof allows further incomparable marked u-children with complete D=\{a,b,u\} whose true upper cutoffs are at least T: only the nonnegative nonincreasing actual product \(w\) changes.

Scale each chain endpoint to \(z=(\mathrm{endpoint}-L)/\ell\). For E at coordinate z, integrating the actual r position contributes \(E-\max(b,u)\) and then one integrates \(u\) over its true interval; for Y do the same with F,v and with no u-children weight. Thus on exactly the same conditional law the two endpoint densities (up to their distinct positive normalizers) are
\[
f_E(z)=m z w(0)+\int_0^z(z-t)w(t)\,dt,\qquad
f_Y(z)=m z+z^2/2,\qquad 0<z<1.
\]
These endpoints are independent after conditioning on the genuine exterior and a,b, since the two real chains have no cross relations and the u-children factor is wholly in the E branch. One may use ordering of continuous uniform original coordinates because each original linear extension has exactly the same simplex volume. No conditional probability measure is swapped between the two comparisons.

## Two distribution comparisons in the same law

The ratio \(f_E(z)/z=mw(0)+\int_0^z(1-t/z)w(t)dt\) is nondecreasing, by retaining the nonnegative integral when z increases and the integrand \(1-t/z\) increases at every old t. Hence the scaled E is stochastically no earlier than the distribution with density \(2z\), namely Beta(2,1). Explicitly, a nondecreasing density tilt increases every positive threshold indicator by the nonnegative covariance of two nondecreasing functions in one law. The Y law is a positive mixture of \(2z\) and \(3z^2\), hence stochastically no later than Beta(3,1).

For the other direction, \(f_E/f_Y\) is the genuine expectation of w(t) in the following auxiliary distribution for a fixed z: atom at 0 of unnormalized mass m, plus a continuous triangular component on [0,z] of mass z/2. The latter has law \(z\,\mathrm{Beta}(1,2)\). As z increases, both its normalized weight and its support increase monotonically; couple with one common uniform variable for the mixture indicator and one for the triangular variate. Thus t is stochastically nondecreasing in z, and the expectation of the nonincreasing \(w\) is nonincreasing. This gives a nonincreasing \(f_E/f_Y\) tilt, so E is stochastically no later than Y.

With the actual conditional independence, the last comparison gives \(P(E<Y)\ge1/2\), using an independent copy of Y as the equal-law baseline. For the upper bound couple independent Beta(2,1) and Beta(3,1) bounds as above:
\[
P(E<Y)\le P(\mathrm{Beta}(2,1)<\mathrm{Beta}(3,1))
 =\int_0^1 z^2\,3z^2\,dz=3/5 .
\]
The bounds hold in each nonzero true conditional region, so they persist upon restoring all actual a,b and exterior weights. They produce a fixed pair, without a finite score check.

## Calibration showing why retaining Y matters

In the ten-mark poset itself all stipulations above hold with no real exterior; raw \(Z=2376,\ N(E<F)=528,\ N(E<Y)=1266\). These finite counts can be seen by merging the two three-element chains after a,b, keeping the two extra leaves after u. In detail, after a,b have both appeared, u/v may have already appeared in \((0,0),(1,0),(0,1),(1,1)\) with \(2,1,1,2\) real prefix orders respectively. The numbers of suffix completions are then \(672,420,252,180\); E<Y hit counts in those suffixes \(362,252,110,90\); E<F hit counts \(156,126,30,30\), all preceding multiplicities. Thus \(P(E<F)=2/9\): the old E/F pair can genuinely fail under just one extra successor Y. This is not a failure of the new E/Y pair or the conjecture. If exact width five is desired for an example, append five common maximal points as an ordinal-sum antichain; the original width is at most 5 (cover by chains \((a,u,r,E),(b,r_1),(v,F,Y),(r_2)\)), and the appended top multiplies counts by \(5!\), meets all true common-upper assumptions, and changes no old degree. In the ten-point example the maximum incomparability degree is six. The word \(a,b,v,F,u,r,E,r_1,r_2,Y\) shows a genuine bare b-only F preceding u while F and E are incomparable. E is the unique actual complete D23 child; the new bare Y waits for v,F, not r.


## Source restriction

Raw23 forces the actual bare E but does not force a bare \(F=D11\), its true bare successor \(Y=D267\), or common upper caps through the remaining actual exteriors. Thus this is an honest solving branch enclosing unequal E/F upper sets, not proof-grade credit for any complete original obligation. It requires actual Y and scope chosen before any exterior word; it does not retune the old fixed score.




## One real private successor of either middle mark

The actual middle cutoffs need not agree if their difference comes from integrating genuine private successors. Retain the two independent arms, the fixed endpoint labels \(E,Y\), and the common actual endpoint limit \(T\). After holding the other true coordinates, require the same actual middle limit \(R\) from the held points, with \(L<R\le T\). On each arm one may leave **one** extra true middle successor \(C\) unheld. It must be incomparable to both endpoints and the other arm and must have no unheld predecessor besides its own middle mark and already-required ancestors. If there is one such label on each arm, the two must be unrelated. Its upper limit \(B\) from the held successors must be at least \(R\). Keep its actual held lower limit as well. These are conditions on the actual remaining inequalities, not an added relation between the different true cutoff coordinates. In particular \(C\) can occur earlier than \(R\), making the two actual middle caps unequal. No lower bound on a coordinate ratio involving that cap is needed.

Normalize \(L,T\) to 0,1 and write \(c\in(0,1]\) for the normalized held middle limit. At an actual middle coordinate \(s\in(0,c)\), integration of the first head contributes \(q(s)=A+\int_0^s w(t)\,dt\), with \(A\ge0\) and nonnegative nonincreasing \(w\), exactly as in the preceding proof with genuine head stops. In particular \(q\) increases and \(q/s\) decreases. The first-head lower relation stays exactly as in the original marked ideal: fixed conditioning can supply the actual upper stops and the below-\(L\) atom but must not impose a new first-head lower bound above \(L\). Such a lower bound would not justify the claimed monotonicity. Integration of \(C\) contributes \(H(s)=B'-\max(h',s)\), where \(h'\) is its normalized held lower limit (including the bottom) and \(B'\ge c\); zero-mass sectors can be discarded. If no such \(C\) is present, use \(H=1\). The ratio \(H/(c-s)\) increases and \(H\) decreases. Thus \(m(s)=q(s)H(s)\) has increasing ratio to \(c-s\) and decreasing ratio to \(s\). The endpoint density is proportional to the primitive of \(m\) evaluated at \(x=\min(z,c)\). A ratio of primitives is a weighted running mean of the ratio of the integrands, so the endpoint law is between the normalized densities \(g(z)=x-x^2/(2c)\) and \(j(z)=x^2\) in stochastic order. All these comparisons are on the same true conditioning law.

The two arms remain conditionally independent. For independent draws from \(g,j\), the numerator of \(P(g<j)\) is \(c^3(1/4-c/6-c^2/90)\) and its denominator is \(c^3(1/2-c/6)(1-2c/3)\), obtained by splitting the primitive integral at \(c\). Two thirds of the denominator minus the numerator is
\[
c^3\left((1-c)^2/12+c^2/540\right)>0.
\]
Hence either direction of the actual fixed endpoint comparison has probability strictly below \(2/3\), and therefore strictly above \(1/3\). Restoring the actual outer law preserves both strict inequalities. This does not extend by the same comparison envelopes to two independent unheld successors on a single arm: at \(c=1\), the relaxed density obtained from \((1-s)^2\) compared with \(z^2\) can give an order probability of \(71/105>2/3\). That only limits this bound, not the actual fixed-pair theorem under more general incidence.

For a true unequal-cap width-five, D9 example, take the complete masks \((0,0,1,1,7,7,7,23,11,267,55,3,3391,8191)\) on \((a,b,u,v,r,r_1,r_2,E,F,Y,C,N,Q,T_0)\). In the common conditioning hold the last three true exterior labels \(N,Q,T_0\) and the ancillary \(r_1,r_2\). Both endpoint limits are set by \(T_0\); the held middle limit and actual cap on \(C\) are both set by \(Q\), while the actual limit of \(r\) further waits for \(C\). The full counts are \(Z=133156\), \(N(E<Y)=76752\), \(N(b<a)=40600\), by exact ideal recurrence. The degree is nine and the actual width is five (five-antichain \(v,r,r_1,r_2,N\), with chain cover \((a,u,r,E,T_0),(b,r_1,C,Q),(v,F,Y),(r_2),(N)\)). This is a calibration of the actual new condition, not a claim that any complete original obligation forces it.


## Matched actual first-head windows: four private successors per arm

This is a complementary sufficient condition, not an extension to arbitrary unequal first-head windows. Hold the genuine exterior coordinates as in the independent-arm result. The endpoint windows are \((L,T)\) and the base middle windows are \((L,R)\), \(L<R\le T\). The two integrated first-head volumes must both be proportional to the **same** \(A+(s-L)\), \(A\ge0\), as functions of their own middle coordinate \(s\). For instance the genuine first heads have the same lower limit \(L-A\) and no earlier upper cutoff. There are no unheld cross-arm constraints. A private successor of a middle point is unrelated to both endpoints and to the other arm, with actual window \((\max(s,h_i),B_i)\), \(B_i\ge R\). Permit up to four such real names on each arm. Mutually independent private blocks with one common genuine window per block work too, since a block of \(m\) names contributes the window length to power \(m\), times its internal extension count divided by \(m!\). The bound counts names, not blocks.

Normalize \(L=0,R=1\), write \(a=A/(R-L)\ge0\), \(t=(T-R)/(R-L)\ge0\), and ignore zero-mass backgrounds. Each private volume factor \(B_i-\max(s,h_i)\) is nonincreasing; its ratio to \(1-s\) is nondecreasing on \(0<s<1\) (in the region \(s\ge h_i\) the derivative of that ratio is \((B_i-1)/(1-s)^2\)). Therefore the product \(H(s)\) is nonincreasing, and \(H(s)/(1-s)^4\) is nondecreasing, with the unused powers contributing nondecreasing factors. The endpoint density is the primitive of \((a+s)H(s)\) up to \(\min(z,1)\). A ratio of primitives is the running weighted mean of the integrand ratio and preserves its monotonicity. Each true endpoint law is thus stochastically between the normalized densities
\[
 g(z)=\int_0^{\min(z,1)}(a+s)(1-s)^4\,ds,
 \qquad j(z)=a\min(z,1)+\min(z,1)^2/2
\]
on \((0,1+t)\). The matched head factor cancels in both comparisons. The two endpoints are conditionally independent, so either order probability is bounded above by \(\Pr(g<j)\).

Put \(G=\int_0^1 g,\ J=\int_0^1j,\ g_1=g(1),j_1=j(1)\). The numerator for \(\Pr(g<j)\) is
\[
 \int_0^1 j(z)\int_0^z g(u)\,du\,dz+j_1(Gt+g_1t^2/2),
\]
and its denominator is \((G+g_1t)(J+j_1t)\). Two thirds of the denominator minus the numerator is \(p_0+p_1t+p_2t^2\), where
\[
 p_0=\frac1{30240}+\frac a{3024}+\frac{5a^2}{1008},\quad
 p_1=-\frac1{3780}-\frac a{420}+\frac{a^2}{90},\quad
 p_2=\frac1{360}+\frac a{45}+\frac{a^2}{30}.
\]
If \(p_1\ge0\), positivity is immediate. Otherwise \(|p_1|\le(1+9a)/3780\) and
\[
 3780^2(4p_0p_2)\ge\tfrac{21}{4}(1+10a)(1+8a)
 \ge\tfrac{140}{27}(1+9a)^2>(1+9a)^2 .
\]
The quadratic is strictly positive. Integration in the original true outer law preserves both strict inequalities for the fixed pair.

**Five is already false for the named pair.** Ordinally sum \((a<a_1<a_2)\sqcup\{b\}\), then the disjoint middle arms \(u<r<E\) with \(r<C_1<\cdots<C_5\), and \(v<F<Y\), then a five-point antichain. Its true width is five and maximum incomparability degree is eight. The first heads have matching slack and the common upper cutoff comes from the top. In the left middle arm the rank of \(E\) takes each value \(k=3,\ldots,8\) once. Shuffling against the right three-chain gives \(\binom{11}{3}=165\) words per rank, of which \(\binom{k+2}{3}\) put \(Y\) before \(E\). The middle tuple is \((Z,N(E<Y))=(990,665)\). Multiplication by the prefix and top factors \(4\cdot120\) yields \((Z,N(E<Y),N(b<a))=(475200,319200,118800)\), so \(\Pr(E<Y)=133/198>2/3\), even with strict \(b\) minority. The verified full strict masks in the order \((a,a_1,a_2,b,u,r,E,C_1,\ldots,C_5,v,F,Y,\text{five tops})\) are \((0,1,3,0,15,31,63,63,191,447,959,1983,15,4111,12303,32767,32767,32767,32767,32767)\). This refutes extension to five for this pair, not the conjecture or an original C77 key.

**One sufficient unequal-head variant.** Instead allow the two first-head profiles to vary with \(q(s)\) nondecreasing and \(q(s)/s\) nonincreasing after \(L=0,R=1\), as in the preceding unequal-head proof. At most two independent private successors per arm are allowed; on each doubly occupied arm one genuine privatized upper endpoint must satisfy \(B_i-L\ge(8/5)(R-L)\). Comparing the two length factors to \(1-s\) and \(8/5-s\) yields primitives of \((1-s)(8/5-s)\) and \(s\) as the stochastic envelopes. Unused factors in a singly occupied arm preserve the ratio direction. In this normalization the same unscaled two-thirds surplus is \(1/6300-t/216+19t^2/360>0\) (negative discriminant). This is an actual-window condition, not an inferred comparison of rank cutoffs. All these results have been independently checked; no exhaustive enumeration bears the general inequalities and no complete native alias is graded by them here.


### Actual original family where the matched-head premise is not forced

The genuine W5 singleton alias cid499/r4 is phase 0/mode 0, literal \(\texttt{012346578}\), with original term list \(\texttt{[[8,1],[9,1]]}\) and real nine-point masks \((0,0,1,1,7,7,7,23,39)\). Append \(F\) of complete mask \(11\) and \(Y\) of complete mask \(523\), then append five actual universal maxima, each with predecessor mask \(2047\). Only the original nine points are in the true \(K_v\); the first endpoints \(E\) and the ancillary roof \(X\) remain their original fixed named points. The true width is five and the maximum incomparable degree seven. The precise counts on the first eleven points are \((Z,N(b<a))=(8820,2520)\); the top multiplies both by \(5!\), so actual strict \(b\)-minority holds.

Fix genuine outer coordinates \(a=.10,b=.20\), ancillary roots of physical indices 5 and 6 at \(.35,.45\), \(X=.55\), and the first universal maximum at \(.80\), with the rest later. The two arms have common \(L=.20\) and actual equal middle and endpoint caps \(R=T=.80\). But their exact first-head profiles at middle coordinate \(s\in(.20,.80)\) are
\[
 q_u(s)=\min(s,.35)-.10,\qquad q_v(s)=s-.10.
\]
The first profile flattens strictly before the common cutoff and the second does not. The obstruction has positive measure since the relevant inequalities are strict. Simply leaving the two ancillary roots unheld does not give equal affine profiles either: with \(X\) and the top held, their true factor on the \(u\)-head is \((X-\max(b,u))_+(T-\max(b,u))_+\), absent from the \(v\)-head.

Thus equal true middle and endpoint caps in a legal, strict-minority original continuation do not force the matched-head premise. The new four-private-successor comparison alone does not cover this original obligation. This is not a counterexample to balance of the fixed pair (or to the separate old weighted score). Exact source key and grouped original alias digests are \(\texttt{c7646e151adf886544304669a6ef30e58ed0e2f741fcac81b3a9a8522fca900e}\) and \(\texttt{73cb233e164a406dd7e3a97d4497122720cb372c2c9e9bb098338574a6fc2d09}\). No key is promoted.


## Two genuinely short successors: integrate the actual ancillary chain

A different unequal-head extension works without the \(8/5\) longer-cap assumption. Retain the \(E\)-arm \(u<r_0<E\), the \(Y\)-arm \(v<F<Y\), the actual ancillary chain \(r_1<X\) with \(u<r_1\), and a two-name chain \(C_1<C_2\) with both \(r_0,r_1<C_1\). All these relations are actual, and no other unheld cross-constraints are allowed. The genuine conditioned lower limit of \(r_0,F,r_1\) is the common \(L\) in addition to their corresponding head predecessors. Both middles have a true held cap \(R\), both endpoints a true cap \(T\), \(L<R\le T\). Require the actual upper caps of \(r_1,X,C_1,C_2\) all to be \(T\). The actual \(u,v\) head weights beyond \(L\) may differ and be truncated, but are nonincreasing (genuine held upper cutoffs suffice), with any nonnegative mass of head positions below \(L\) retained. Crucially do **not** hold \(r_1,X\) fixed. Under these conditions the fixed endpoints \(E,Y\) are strictly balanced.

Normalize \(L=0,T=1\), \(c=(R-L)/(T-L)\). At \(r_0=s\) and effective \(u\)-threshold \(t=\max(0,u)\le s\), integrating the genuine \(X\) and the two ordered private names yields, up to the common factor \(1/2\),
\[
                      I_t(s)=\int_t^1(1-z)(1-\max(s,z))^2\,dz .
\]
Here \(z\) is the actual unheld coordinate of \(r_1\). For \(s_1<s_2\), the ratio of the two kernels \((1-\max(s_i,z))^2\) increases with \(z\). Hence \(I_t(s)/I_0(s)\), the conditional tail probability \(r_1\ge t\), is nondecreasing in \(s\). For each actual fixed \(t\), the additional cutoff \([s\ge t]\) preserves this ratio direction. Taking primitives and a positive mixture over the head positions shows that the law of \(E\) is stochastically no earlier than the normalized density
\[
 P_0(\min(z,c)),\qquad P_0(z)=\int_0^z I_0(s)\,ds
         =z/4-z^3/3+z^4/4-z^5/20.
\]
In the other direction, write the effective \(E\)-middle weight as \(m_0 I_0(s)+\int_0^s w(t)I_t(s)\,dt\), with \(m_0\ge0\) and \(w\) nonincreasing. Dividing by \(s\) yields the sum of a nonincreasing term and the average on \([0,s]\) of an integrand nonincreasing separately in \(t\) and in \(s\); hence the ratio is nonincreasing. Therefore \(E\) is stochastically no later than the normalized density \(g_2(z)=\min(z,c)^2\). The independent \(Y\)-arm, whose integrated head volume is nondecreasing with ratio to \(s\) nonincreasing, is between \(g_1(z)=\min(z,c)\) and \(g_2\).

For the lower bound, \(P(g_2<g_1)\ge2/5\): after cancelling \(c^3\), the surplus over \(2/5\) of the denominator is \((1-c)^2/10\). For the upper bound, let \(F_0(z)=P_0(\min(z,c))\) and compute \(P(F_0<g_2)\). By splitting the single integral at \(c\), two thirds of the product normalization minus the hit numerator is
\[
 \frac{c^3}{30240}
   (3+9y+858y^2+814y^3-81y^4-315y^5-28y^6),\qquad y=1-c .
\]
This is strictly positive: the three negative higher powers cost at most \(424y^3\). At \(c=1\) the comparison upper bound is \(557/840\). Both bounds are for one true background after integrating the actual ancillary chain; integrating the held background gives the original fixed-pair conclusion.

For original-shaped width-five D9 controls, use literal marked labels
\((a,b,u,v,r_0,r_1,r_2,E,X,F,Y,C_1,C_2)\) with full masks \((0,0,1,1,7,7,7,23,39,11,523,55,2103)\). Both stoppers need the actual \(r_1\), and the second also needs the first. The exact tuple \((Z,N(E<Y),N(b<a))=(119070,73359,34650)\) has strict \(b\)-minority. Holding \(r_1,X\) individually can give a legal conditional value above \(2/3\): with \(a>b\), scaled \(r_1=1/100\), no earlier cut elsewhere, the resulting \(E\)-middle density is proportional to \(\min(t,h)(1-\max(t,h))^2\) with \(h=1/100\), whereas the other endpoint density is \(z^2\). For this conditional claim, the sign of \(3N-2Z\) after cancelling positive factors is the sign of the integral against \(1/4-t+3t^4/4\); dividing by \(h\), its untruncated limiting integral is \(1/140\) and the removed initial contribution is at most \(h/4\), with a nonnegative restored contribution. Hence the conditional violation is real. The whole fixed pair in the original fixture is nevertheless balanced.

Append actual masks \(607,16383\) to these thirteen marks for a genuine \(R<T\) calibration: the first is above both middles but not the endpoints, ancillary chain or stoppers, and the second is a common top. Now the independent exact tuple is \((455910,266568,131970)\) with the same genuine width and degree. The canonical initial nine remain correct; the new middle-cap and top points both follow \(v\). No new native key is inferred: forced ancestry and true coincident caps in every continuation still need a source argument.
