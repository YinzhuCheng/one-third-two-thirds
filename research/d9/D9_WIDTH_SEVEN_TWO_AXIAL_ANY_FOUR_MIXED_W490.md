# D9 width seven: one true neutral and two pure axial marks (W490)

For the original true fixed-side-order canonical block, suppose exactly one marked label is truly neutral, exactly two are purely axial (arbitrary permitted positive spans), and the other four are genuinely double-active (arbitrary multiplicities of D11, D12 and D21). Then the sum of the original six adjacent backward probabilities of **every fixed reference** is at least `1091/530 > 2`. Same-side axial marks have the stronger bound `209/100`. Both geometry branches have been checked independently. This neither redraws the exterior mixture nor proves the full D9 result.

The new distinction is geometric rather than by multiplicity: the two pure marks are either opposite, or on the same side. Both use the original enlarged common window of all mixed marks. Two opposing saturated-to-saturated residual edges, if both occur, consume all four mixed marks and rule out stacking the most favorable first and last potential. With same-side pure marks, one pure-to-pure edge uses up **both** of the corresponding pure incidences, rather than sharing the path with a second allocation of the same edge budget. Those incidence constraints supply the extra margin without a scan over reference orders.

## Original coverage

[W488 baseline](https://github.com/YinzhuCheng/one-third-two-thirds/blob/6e7e6b77bd80e3c58edd33036e4c66048a541c18/research/d9/D9_WIDTH_SEVEN_REAL_COMMON_WINDOW_W488.md): 8,683. This checkpoint is **9,105 of 24,313 original canonical blocks** (4,931 separated and 4,174 nonseparated), net **422** (292 separated and 130 nonseparated). Source enumeration is used for coverage only, not the signs in these theorems.

| Added proof scope | Full original models in the stated slice | Net after deduplication |
|---|---:|---:|
| One neutral, opposite two axial, arbitrary four mixed | 135 | 126 |
| No neutral, repeated two axial and repeated one mixed, two exact mirror histograms | 28 | 28 |
| No neutral, one axial repeated and one mixed tripled or one axial tripled with one mixed repeated; eight exact histograms | 112 | 112 |
| One neutral, same-side two axial, arbitrary four mixed | 180 | 156 |

The original normalized TSV SHA is `83c029b458cfe4c6d642c1b2389ef5fda4e654a7c5f51feef1686a9cfb89f996`. Roster convention: original numeric IDs in increasing decimal order, newline after each. Union SHA `460d9a17dda0f2595219ef42190b6010bf02c6cee1209f538e3e735b3cd1d574`; exact net from W488 SHA `f6e801743772930abccc4d009d1c2a7d61d687f9ddeb7d247bb74c9babe84f49`. The two-axial headline theorem represents 315 original blocks, of which 33 were already in the union; the new credit is 282. No-neutral savings are counted separately.

## Opposite pure axial marks

Work in W341's original fixed side-order block, with its true weight-preserving three-by-three exterior normalization. Exactly one genuine neutral \(O\), one pure lower \(L\) and one pure upper \(U\) (any positive caps 1–3), and four double-active marks, independently chosen among the real types 11,12,21 with any multiplicities. The actual order dual reverses the literal reference. This is different from the one-axial or no-axial papers. **Every fixed six-edge original backward sum is at least \(1091/530>2\)**. This is a weighted structural argument, not an original sign census.

## 1. Genuine common interval and modified potential

The real neutral forces the true separated exterior tape. Let \(Z=U_1-L_3,\ j=L_3-L_2,\ k=U_2-U_1,\ x=L_2-L_1,\ y=U_3-U_2\). The common ordinary-double interval has width \(S=Z+j+k\). The left-saturated type \(P=21\) has width \(S+x\), right-saturated type \(Q=12\) has width \(S+y\), ordinary type \(D=11\) has width \(S\). The lower/upper pure excesses \(J,K\) are actual nested-side spans including \(j,k\) respectively. For multiplicities \(m_D+m_P+m_Q=4\), the unit-Dirichlet separated exterior law has the exact marked weight
\[
 Z S^{m_D}(S+x)^{m_P}(S+y)^{m_Q}(Z+J)(Z+K).
\]
Conditional independence of labeled uniforms holds only after fixing actual exterior coordinates. In particular the saturated widths cannot be reweighted as copies of \(S\).

The usual three-band potential \(p=e-\ell\) for left/right outside masses is \(p_0=(j-k)/S\) on D; for P it is \((1-A)p_0+A\), \(A=x/(S+x)\); for Q it is \((1-B)p_0-B\), \(B=y/(S+y)\). On L,U,O it is \(a=J/(Z+J),-b=-K/(Z+K),0\). Instead use the modified potentials
\[
 \widetilde p_D=p_0,\quad \widetilde p_P=p_0+A,\quad
 \widetilde p_Q=p_0-B,\quad \widetilde p_L=a,\quad
 \widetilde p_U=-b,\quad \widetilde p_O=0 .
\]
This changes no measure. Inside the double family the actual overlaps use the **whole common interval of width \(S\)**: \(P\to D,D\to Q,P\to Q\) have doubled forward biases \(A,B,A+B-AB\). The first two are exact one-endpoint nested comparisons, and a reverse \(Q\)-before-\(P\) order requires both marks in the true common interval and then occurs half the time. Thus relative to the modified potential only the \(Q\to P\) orientation has positive within-double residual \(AB\); reverse has \(-AB\). Equal-type pairs compare exactly half in the true conditional window.

## 2. Joint potential bounds in the original law

- \(E[a],E[b]\le3/5\). Group the actual center with the relevant pure excess after the neutral tilt. At fixed aggregate, internal fractions, and outside spacings the pure outside fraction has base Beta(actual side shape,2), with side shape at most 3. The true pure width on that side is constant, every D width decreases, and the opposite pure factor decreases. For a saturated width its same-side span is nested with the pure excess: if smaller, its internal fraction is fixed, whereas if larger, any excess beyond the grouped span stays fixed. Thus even those true widths give a nonnegative decreasing tilt. Its original mean cannot increase over the base mean.
- \(|E[p_0]|\le1/6\), and \(|E[A p_0]|\le E[A]/6,\ |E[B p_0]|\le E[B]/6\). Fix \(t=j+k>0,Z,x,y\) and the other spacings. In the base of the neutral and all four double factors, \(j\) is uniform on \([0,t]\), \(k=t-j\). The original axial weight \(f=(Z+J_0+j)(Z+K_0+k)\) with \(J_0=J-j,K_0=K-k\) fixed satisfies \(f(j,k)-f(k,j)=(K_0-J_0)(j-k)\). Its genuine weighted difference ratio gives \(|E[p_0\mid t,Z,x,y,\ldots]|\le t/(3S)\): \(E_{\rm base}[(j-k)f]=(K_0-J_0)t^2/6\), while the denominator \(E_{\rm base}f\ge(J_0+K_0)t/2\); if their sum is zero the numerator vanishes. Now condition instead on \(S\), \(j/t\), \(x,y\), and the remaining spacings after the neutral tilt. The fraction \(t/S\) has base Beta(2,2); all four double widths are constant and both pure factors decrease in \(t/S\). Its actual true mean is at most \(1/2\). The quantities \(A,B\) are fixed in both conditioning operations, so averaging gives all three original bounds, without multiplying independent marginals.
- \(E[A],E[B]\le1/3\). For \(A\), after the neutral tilt fix \(S+x\), all internal proportions of \(S\), and the other spacings. The base law of \(A=x/(S+x)\) is Beta(1,4) because \(S\) includes the neutral tilt and two ordinary side gaps. A left-saturated factor is constant. Ordinary and opposite-saturated factors and the pure upper width are decreasing in \(A\). The pure lower width may grow if it includes \(x\); in either case its ratio to \(A\) is decreasing, since it is a nonnegative affine function with nonnegative intercept. Thus the full true density ratio to Beta(2,4) is decreasing and its mean is at most \(2/6\). The result for \(B\) is the true dual conditioning. For an absent type only the bounds for the present types matter.
- If both P and Q exist, \(E[AB]\le9/53=:\kappa\). Cancel one actual saturated factor on each side; two genuine other double factors, two pure factors and the neutral remain. In matching Dirichlet monomials the shapes \(v,w\) of \(x,y\) have sum at most \(2+4=6\); the S shape \(s\ge4\). The actual ratio of moments \(vw/[s(s+1)+s(v+w)+vw]\) has envelope \(9/(20+24+9)\) by the integer product maximum at sum 6. If either type does not occur there is no \(Q\to P\) term.

The usual potential and modified one differ on a saturated mark by \(-p_0 A\) or \(-p_0 B\). Accordingly any neutral edge costs at most \(1/18\) in expected residual (each incident saturated uses \(|E[p_0A]|\) or \(|E[p_0B]|\), the neutral itself has zero), so all neutral edges together cost at most \(\nu=1/9\). The sign of either term alone was not assumed under the opposite pure axes.

## 3. Original pure-incidence residual costs

For the usual outside potential \(p=e-\ell\), the exact three-band residual is \(\ell_P e_Q-e_P\ell_Q+e_Pe_Q B_L(P,Q)+\ell_P\ell_Q B_U(P,Q)\), with true nested uniform comparisons within each band. All averages below cancel only the two genuine compared width factors, positively expand the other actual volume, and compare numerators to restored denominators in the same Dirichlet monomials, where the neutral ensures \(\gamma\ge2\). By exact order duality it is enough to analyze the pure upper incidences.

**Direct pure reverse.** \(U\to L\) costs \(\rho\le25/51\), and \(L\to U\) is nonpositive. After cancelling the two compared pure factors, four actual mixed factors remain so the combined disjoint side shapes satisfy \(\eta+\theta\le10\). The ratio \(\eta\theta/[\gamma(\gamma+1)+\gamma(\eta+\theta)+\eta\theta]\) is bounded by the integer balanced-product envelope at sum 10, \(\gamma=2\).

**Ordinary D versus pure U.** Let \(u=\operatorname{shape}(k),w=\operatorname{shape}(j),\eta=\operatorname{shape}(K)=u+c\). There remain three mixed factors and the opposite pure axial. Hence \(u+w\le6,\eta\le6,u\le4,w\ge1\); here \(c\le5\) (base up to two beyond \(k\), plus at most three mixed extra-right contributions). The original signed \(D\to U\) ratio is
\[
 \frac{uc-(u+c)w}{\gamma(\gamma+1)+\gamma(\eta+u+w)+u(\eta+1)+\eta w}.
\]
For a positive forward ratio lower \(w\) to 1 and \(\gamma\) to 2. At fixed \(u\) this increases with \(c\); for \(u=2,3,4\) use \(c\le4,3,2\) from \(\eta\le6\), which give \(2/44,3/53,2/62\), respectively. \(u=1\) has no forward positive moment. Thus forward cost \(\le3/53\). For the reverse, increase \(w\) to \(6-u\) and take \(\gamma=2\); the nonnegative ratio is at most
\[
 \frac{u(6-u)+c(6-2u)}{18+9u+8c}.
\]
Use affine-over-affine monotonicity in \(0\le c\le5\). At \(c=0\) ratio at most \(9/27\); at \(c=5\), \((30-4u-u^2)/(58+9u)\le25/67\) whenever positive. Both are less than \(7/18\). This pair needs no change in residual for the modified potential.

**Saturated versus pure U; always forward nonpositive under the usual potential.** Cancel just the actual chosen saturated width and pure upper width, leaving three actual mixed factors and the pure lower. Let \(R\) and \(J_{\rm mix}\) be the right and left outside spans of the chosen mixed mark. If \(K\supset R\) the true signed forward numerator is \(R(K-R)-J_{\rm mix}K\), yielding moment numerator \(u(\eta-u)-\eta w\) where \(u=\operatorname{shape}(R), w=\operatorname{shape}(J_{\rm mix}),\eta=\operatorname{shape}(K)\), with the same restored denominator above. If left-saturated, \(R=k,w\ge2,\eta\le6\); the forward moment is at most \(\eta^2/4-2\eta<0\). If right-saturated, \(R=k+y\) and the extra \(K-R\) uses no surviving mark power, so \(\eta-u\le1,w\ge1\) and it is nonpositive. The actual shorter case \(K=k\subset k+y=R\) directly gives signed numerator \(-k(j+y)\le0\).

For the reverse in the left-saturated case, \(u\le4,u+w\le7,\eta+w\le9,\eta\le6\), where \(w\) includes both of its left base spacings. At \(u=1,\gamma=2\) the ratio is
\[
 \frac{(w-1)\eta+1}{9+2w+(w+3)\eta}.
\]
It increases in \(\eta\), and for \(w=2,3,4,5,6\) maximal allowable \(\eta\) is \(6,6,5,4,3\) respectively. These yield \(7/43,13/51,16/52,17/51,16/48\), all \(\le1/3\). At \(u=2,3,4\) use \(w=5,4,3\) and \(\gamma=2\); the envelopes \((3\eta+4)/(22+9\eta),(\eta+9)/(23+9\eta),(16-\eta)/(24+9\eta)\) are bounded by \(11/38,6/25,1/5\). Thus the reverse cost is \(\le1/3\). In the right-saturated containing case \(\eta=u+c,\ c\le1,\ u+w\le7\); with \(w=7-u,\gamma=2\) the reverse envelope is
\[
 \frac{u(7-u)+c(7-2u)}{20+10u+9c}\le1/3,
\]
as seen at \(c=0,1\). In the shorter case \(K=k\), use \(u=\operatorname{shape}(k),w=\operatorname{shape}(j+y)\) with \(u+w\le7\); the reverse numerator is \(uw\) and the ratio has the same envelope with \(c=0\).

Changing to \(\widetilde p\) adds at most \(1/18\) in either orientation of a saturated–pure edge by Section 2. Thus uniformly every pure-to-double reverse incidence (\(U\to\) double or double \(\to L\)) costs at most \(\delta=7/18\), and every forward incidence at most \(\epsilon=3/53\) (which dominates \(1/18\)). The lower-side statements are the exact order dual of this calculation, leaving the opposite pure factor as the correct opposite weight.

## 4. Reference endpoints and actual incidence closure

Use one literal reference. A favorable endpoint is first lower \(L\) or last upper \(U\). Direct reverse \(U\to L\) consumes both reverse pure incidences, so if neither favorable endpoint exists it costs at most \(\max(\rho,2\delta)=2\delta\); if both exist neither reverse is possible, and if exactly one exists at most one reverse costs \(\delta\). The forward pure incidences cost at most \(2\epsilon\) altogether (one outgoing \(L\), one incoming \(U\)). All neutral costs together are at most \(\nu\). Let \(r\) be the number of actual positive \(Q\to P\) edges, \(r\le2\). If \(r=2\), necessarily both saturated types have multiplicity two, **every P already has an incoming edge and every Q has an outgoing edge**. There is then no ordinary D in the reference, and first cannot be P nor last Q. This ties the endpoint potential to genuine internal incidence rather than just its largest independent extremes.

The modified potential on a double lies in \([-1/2,1/2]\); their common \(E[p_0]\) offset cancels between double endpoints. With neither favorable pure endpoint, the expected telescope is at most \(2/3\): the double span has width at most \(E[A]+E[B]\le2/3\), extension to the neutral's zero is at most \(1/2\), and pure U first or pure L last cannot worsen that range. If \(r=2\) and neither favorable endpoint exists, first is not P and last is not Q; therefore telescope \(\le1/3\) using first at most \(1/6\), last at least \(-1/6\). If exactly one favorable endpoint holds, bound telescope by \(3/5+1/2=11/10\) generally or \(3/5+1/6=23/30\) when \(r=2\). If both favorable hold, telescope \(\le6/5\).

Thus the original forward doubled total \(E[R]\) has the following exhaustive ceilings:
\[
\begin{array}{c|c}
\text{fixed reference regime}&\text{upper bound}\\ \hline
\text{both favorable} &6/5+2\epsilon+2\kappa+\nu\\
\text{exactly one, }r\le1 &11/10+\delta+2\epsilon+\kappa+\nu\\
\text{exactly one, }r=2 &23/30+\delta+2\epsilon+2\kappa+\nu\\
\text{neither, }r\le1 &2/3+2\delta+2\epsilon+\kappa+\nu\\
\text{neither, }r=2 &1/3+2\delta+2\epsilon+2\kappa+\nu .
\end{array}
\]
The largest is the second line, \(8/5+15/53=499/265\). Conversion proves \(3-E[R]/2\ge1091/530\) on the original fixed side-order block. No candidate comparisons were selected after knowing exterior coordinates.

## Physical real check, including two Q-to-P arrivals with only one favorable endpoint

Labels \((L_1,L_2,L_3,A_0,\ldots,A_6,U_1,U_2,U_3)\). \(A_0\) is cap3 pure lower, \(A_5\) cap3 pure upper, \(A_6\) the sole neutral.
- Split two versus two with no ordinary D: real transitive masks \((0,1,3,0,1,1,3,3,7,7,527,1599,3839)\). \(A_1,A_2\) left-saturated, \(A_3,A_4\) right-saturated. True width 7 and degree vector \((1,3,5,9,9,9,9,9,9,6,5,3,1)\). Original \(N=98380\). Reference \((A_0,A_5,A_3,A_1,A_6,A_4,A_2)\) has two real \(Q\to P\) edges, first lower but not last upper, and original backward hits \((14268,63210,61831,42270,42270,61831)\).
- All four right-saturated: real masks \((0,1,3,0,3,3,3,3,7,7,527,1551,3839)\), width 7, degrees \((1,1,5,9,9,9,9,9,9,6,5,5,1)\), original \(N=107184\). Reference \((A_0,A_3,A_1,A_6,A_4,A_2,A_5)\) gives original backward hits \((26064,53592,63216,43968,53592,38880)\). There is no internal cross residual when both saturated directions are not represented.

These physical checks are not used by the proof and do not count original source cases.


## Same-side pure axial marks

In W341's actual fixed side-order block and true weight-preserving three-by-three exterior normalization, there is exactly one genuine neutral \(O\), two pure upper axial labels \(U_i\) of any positive actual grades 1–3 (equal or unequal), and four double-active labels, each genuinely D11, D12 or D21 with arbitrary multiplicities. The true order-dual and reversed literal reference give two lower axial instead. This is the complement to W489's opposite-axis split, not its repetition or an original sign census. **Every fixed six-edge original backward sum is at least \(209/100\)**. 

## 1. Original weight and the expanded-common-interval potential

A true neutral forces the separated exterior. Define \(Z=U_1-L_3,\ j=L_3-L_2,\ k=U_2-U_1,\ x=L_2-L_1,\ y=U_3-U_2\). The genuine common ordinary mixed interval has width \(S=Z+j+k\), left-saturated \(P\) width \(S+x\), right-saturated \(Q\) width \(S+y\). The pure axial upper excesses \(K_i\) are nested genuine spans containing \(k\). With four mixed marks \(m_D+m_P+m_Q=4\), the full original marked volume weighting the true unit-Dirichlet exterior simplex is
\[
 Z S^{m_D}(S+x)^{m_P}(S+y)^{m_Q}(Z+K_1)(Z+K_2).
\]
Conditional uniforms of the seven labels are independent only after fixing the actual exterior coordinates. Let \(p_0=(j-k)/S,\ A=x/(S+x),B=y/(S+y),b_i=K_i/(Z+K_i)\). As in W489 use modified potentials
\[
 \widetilde p_D=p_0,\quad\widetilde p_P=p_0+A,\quad
 \widetilde p_Q=p_0-B,\quad \widetilde p_{U_i}=-b_i,\quad \widetilde p_O=0 .
\]
For doubles the actual common overlapping interval is the entire ordinary window of width \(S\). Thus the conditional doubled forward biases \(P\to D,D\to Q,P\to Q\) are \(A,B,A+B-AB\). After subtracting the modified potential difference the sole positive within-double residual is \(+AB\) on \(Q\to P\). Equal types have zero residual. This true enlarged core being used for the pair identity is not the smaller neutral center used in the volume.

## 2. Exact weighted endpoint and small residual bounds

For each pure upper, \(E[b_i]\le3/5\). Group \(Z\) with the largest actual pure span after the neutral tilt. At fixed aggregate, real internal proportions and other spacings, the fraction outside the center has base Beta(actual side shape,2), whose mean is at most \(3/5\). Every other true factor is nonnegative decreasing in this fraction. Right mixed spans are nested relative to the grouped pure span, so any extra beyond it is fixed and the part inside has a fixed internal proportion; this includes the true saturated increment. Hence the genuine weighted mean cannot increase. Shorter pure spans are bounded pointwise by the longest.

The actual joint ordinary potential has \(E[p_0]\in[-1/4,0]\), and for \(C=A,B\) we have \(0\le-E[C p_0]\le E[C]/4\). To prove these, fix \(t=j+k,Z,x,y\) and the other spacings. The base split \(\theta=k/t\) is uniform after neutral and all four mixed factors, and the remaining pure weight is \(\prod_i(Z+K_i-k+t\theta)\). It increases in \(\theta\), and its ratio to \(\theta^2\) decreases. Thus the true conditional mean of \(\theta\) is in \([1/2,3/4]\) by comparing to the actual split base and Beta(3,1). This gives \(E[p_0\mid t,Z,\ldots]\in[-t/(2S),0]\). Condition instead on \(S,\theta,x,y\) and the other spacings after the neutral tilt. The base \(t/S\) has Beta(2,2), every mixed width is fixed, and both real pure widths decrease in \(t/S\). Its actual weighted mean is at most \(1/2\). This also holds conditioned on the choice of \(A,B\), since both are fixed under this conditioning. Hence the joint bounds as claimed.

For expansions of whole \(S\), \(E[A]\le1/5\), \(E[B]\le3/7\). To see the former, group \(S+x\) after the neutral tilt, fix all internal proportions of \(S\) and other spacings. The true base outside fraction \(A\) is Beta(1,4); every true remaining width is decreasing in \(A\) or constant, since there is no pure lower width. For \(B\) use the analogous grouping \(S+y\); each pure upper width may increase if it includes \(y\), but its ratio to \(B\) is decreasing because it is affine with nonnegative intercept. Dividing the two pure widths by \(B^2\) compares the full original tilt to Beta(3,4), of mean \(3/7\). Thus every expected first potential is at most \(1/5\). A good uniform range of the non-pure potentials (including the neutral zero) is at most \(19/28\): the double-to-double span is at most \(1/5+3/7=22/35\) because the common \(E[p_0]\) cancels, and the largest downward reach from zero is \(1/4+3/7=19/28\).

For \(Q\to P\) use \(\kappa=9/53\). Cancelling one actual left and one right saturated factor leaves two genuine others plus two pure factors; in corresponding monomial moments the shapes \(v,w\) of \(x,y\) have sum \(\le6\), while the total S shape \(s\ge4\), so \(vw/[s(s+1)+s(v+w)+vw]\le9/53\). If there are two \(Q\to P\) edges, all four double marks must be \(2P,2Q\). Then after cancelling a compared pair, only one remaining P factor can add to \(x\) (there are no pure lower factors), so \(v\le2,w\le4\), giving the improved per-edge \(\kappa_2=2/13\).

On changing from the outside potential \(p=e-\ell\) to \(\widetilde p\), saturated-to-neutral gains a correction \(-E[p_0A]\) or \(-E[p_0B]\), hence costs at most \(\nu=3/28\). The reverse correction is nonpositive; only one positive incoming incidence at \(O\) is possible. On pure-to-saturated \(U\to P,Q\), this modification adds the nonpositive expectation \(E[p_0 A]\) or \(E[p_0 B]\); saturated-to-pure may increase by at most \(\nu\). This uses the true sign of \(p_0\)'s conditional mean, not a raw coordinate sign.

## 3. Pure outgoing/incoming costs in the original measure

For the usual band potential, the conditional doubled forward residual is \(\ell_Pe_Q-e_P\ell_Q+e_Pe_Q B_L(P,Q)+\ell_P\ell_Q B_U(P,Q)\). The \(B\)'s compare actual uniform intervals in a shared-endpoint outer band. All bounds here cancel only the genuine compared factors and expand the remaining true marked density positively. Center shape \(\gamma\ge2\) from the true neutral. Each comparison is a ratio of matching numerator and restored denominator moments of the same monomial.

**Ordinary D against pure upper U.** Write \(u=\operatorname{shape}(k),w=\operatorname{shape}(j),\eta=\operatorname{shape}(K)=u+c\) after cancelling the genuine D and chosen U widths. Three true mixed factors and the other U remain, so \(u\le5,w\le4,u+w\le6,\eta\le7\). The \(D\to U\) moment numerator is \(uc-(u+c)w\) and its denominator is
\[
 \gamma(\gamma+1)+\gamma(\eta+u+w)+u(\eta+1)+\eta w .
\]
For positive forward use \(w=1,\gamma=2,c\le7-u\): the ratio is increasing in \(c\) for fixed \(u\). For \(u=2,3,4,5\) the respective upper bounds are \(3/49,5/59,5/69,3/79\) (\(u=1\) nonpositive). Hence incoming ordinary cost \(\le5/59\). For the reverse bound take \(\gamma=2,w=\min(4,6-u)\). At \(u=1,2,3,4,5\) the ratios are \((3\eta+1)/(17+7\eta), (2\eta+4)/(20+8\eta), 9/(21+8\eta), (16-2\eta)/(22+8\eta),(25-4\eta)/(23+8\eta)\). Over \(u\le\eta\le7\) their positive maxima are at most \(1/3,9/38,1/5,4/27,5/63\). Thus reverse cost \(\le1/3\).

**Left-saturated P against U.** After cancelling the chosen actual factors, still three D widths and the other upper remain. The true right span is \(k\); the left span is \(j+x\). With \(u=\operatorname{shape}(k),w=\operatorname{shape}(j+x),\eta=\operatorname{shape}(K)\), the same forward numerator \(u(\eta-u)-\eta w\) is nonpositive, since \(w\ge2,\eta\le7\) and it is bounded by \(\eta^2/4-2\eta<0\). The constraints are \(u+w\le7,\eta+w\le9,w\le5\). For the reverse positive ratio at \(u=1,\gamma=2\), use \(((w-1)\eta+1)/(9+2w+(w+3)\eta)\): for \(w=2,3,4,5\) the allowed \(\eta\) maxima are \(7,6,5,4\) and the corresponding ratios \(1/6,13/51,16/52,17/51\) are \(\le1/3\). For \(u=2,3,4,5\), take \(w=5,4,3,2\); the envelopes \((3\eta+4)/(22+9\eta),(\eta+9)/(23+9\eta),(16-\eta)/(24+9\eta),(25-3\eta)/(25+9\eta)\) are bounded by \(5/17,6/25,1/5,1/7\). Thus the reverse cost is \(\le1/3\).

**Right-saturated Q against U.** If pure grade is 1, \(K=k\) is actually shorter than the mixed right span \(k+y\), so the forward numerator is exactly \(-k(j+y)\le0\). For the reverse use \(u=\operatorname{shape}(k),w=\operatorname{shape}(j+y)\), \(u+w\le7\), in the ratio with numerator \(uw\) and the restored widths. It is bounded by \(u(7-u)/(20+10u)\le1/3\). If \(K\) contains \(k+y\), set \(u=\operatorname{shape}(k+y),w=\operatorname{shape}(j),\eta=u+c=\operatorname{shape}(K)\). Here \(c\le2\): beyond the genuine saturated interval there is at most one base spacing and only the other pure upper can add a power there. The same numerator \(uc-\eta w\) can be positive only at \(c=2,w=1,u\in\{3,4,5\}\) (since \(\eta\le7\)), with forward ratios bounded by \(1/47,2/62,3/79\) at \(\gamma=2\). For reverse increase \(w\) to \(7-u\) and lower \(\gamma\) to 2; the envelope
\[
 \frac{u(7-u)+c(7-2u)}{20+10u+9c}
\]
is \(\le1/3\) at both \(c=0,2\) and therefore throughout by affine-over-affine monotonicity. The inequalities are \(-3u^2+11u-20\le0\) and \(-(3u+4)(u-1)\le0\), respectively.

Changing to the modified potential cannot increase saturated reverse \(U\to P,Q\) in expectation, and can increase saturated forward into U by at most \(\nu\). Therefore each \(U\to\) double cost is at most \(\delta=1/3\), each double \(\to U\) at most \(\epsilon=3/79+3/28\), dominating the ordinary \(5/59\).

**Equal or unequal pure axial hats.** If they agree, their actual intervals coincide, so their conditional doubled bias and residual are zero. If unequal, a favorable pure edge's residual after cancelling both true widths is a nested-span moment \(v(u-v)/[v(u+1)+\gamma(u+v)+\gamma(\gamma+1)]\), with larger shape \(u\le7\) (at most three base spacings and four remaining D factors). At \(u=7,\gamma=2\), \(v(7-v)/(10v+20)\le1/4\) because \(-2(2v-5)(v-2)\le0\) at integral \(v\). A favorable pure edge uses both a pure outgoing and pure incoming, so charge at most \(\sigma=1/4<\delta+\epsilon\); the unfavorable edge has nonpositive residual. Thus the equal-cap and unequal-cap cases are distinguished in the literal incidence method without requiring them to share the same internal comparison.

## 4. Fixed path budget and first/last exclusions

Let \(r\le2\) be the number of actual positive \(Q\to P\) edges of the one literal reference. If \(r=2\), the quadruple is exactly two P and two Q, all P have incoming and all Q outgoing, so **first cannot be P and last cannot be Q**. In that case the double endpoint constraint is stronger and internal cost is at most \(2\kappa_2\). Otherwise internal cost is at most \(\kappa\). Only saturated-to-neutral may incur positive neutral cost, at most \(\nu\); every edge out of \(O\) has nonpositive residual under the modified potential.

- If a pure U ends, at most one pure outgoing and two pure incoming are available. If \(r\le1\), telescope \(\le3/5+1/5=4/5\), so forward total is at most \(4/5+\delta+2\epsilon+\kappa+\nu\). If \(r=2\), first is not P, hence its expected potential is nonpositive, giving \(3/5+\delta+2\epsilon+2\kappa_2+\nu\).
- If no U ends and \(r=2\), first not P and last neither Q nor U force telescope at most \(1/4\): first nonpositive, last (P or O) at least \(E[p_0]\) or zero. Total at most \(1/4+2\delta+2\epsilon+2\kappa_2+\nu\).
- If no U ends, \(r\le1\), and neutral is last, telescope \(\le1/5\), with unrestricted remaining cost \(\le2\delta+2\epsilon+\kappa+\nu\).
- If no U ends, \(r\le1\), and neutral is not last, telescope \(\le19/28\), since the final potential is within the non-pure range and a possible U first is nonpositive. Here **deduct at least \(\nu\) from the naive pure+double+neutral independent incidence budget**. If a positive pure-to-pure edge occurs, it uses both pure incidences at cost \(\sigma\), saving \(\delta+\epsilon-\sigma>\nu\). Otherwise every counted possibly positive residual edge occupies just one of six available budget entries (two pure reverse, two pure forward, one \(Q\to P\), one incoming \(O\)). The neutral has a leaving edge and it is nonpositive. Thus at most five of these entries pay out, and each unused entry costs at least \(\min(\delta,\epsilon,\kappa,\nu)=\nu\). The true forward total is at most \(19/28+2\delta+2\epsilon+\kappa\).

All five bounds are below \(91/50\), with the largest being the final branch (about \(1.8053\)). Thus the same fixed original backward sum is \(3-E[R]/2\ge209/100\). The missing edge argument uses the actual literal neutral position and distinguishes a favorable pure–pure edge (two incidences) from a pure–double edge (one), rather than assuming independent budgets.

## Genuine equal-hat and distinct-hat checks

Labels \((L_1,L_2,L_3,A_0,\ldots,A_6,U_1,U_2,U_3)\), with \(A_0,A_1\) left-saturated, \(A_2,A_3\) right-saturated, \(A_4,A_5\) the two pure uppers, \(A_6\) the true neutral. The original controls both have width7 and max degree9.
- Distinct pure hats 1 and 3: transitive masks \((0,1,3,1,1,3,3,7,7,7,519,1695,3839)\). \(N=76080\), pure pair \(A_4<A_5\) count 47544, not half. The literal reference \((A_0,A_4,A_2,A_1,A_6,A_5,A_3)\) has neutral internal, one actual \(Q\to P\), no upper last and true backward counts \((27660,38772,46902,36880,19024,47274)\).
- Equal pure hats 3,3: transitive masks \((0,1,3,1,1,3,3,7,7,7,519,1567,3711)\). \(N=107040\), pure pair count exactly 53520. In \((A_4,A_2,A_0,A_6,A_3,A_1,A_5)\) there are two actual \(Q\to P\) edges and an upper last; backward hits \((67392,67392,50720,41280,67392,27660)\).

These are exact original labeled checks of genuine intervals and incidence regimes, not an input to the proof or a native count.

