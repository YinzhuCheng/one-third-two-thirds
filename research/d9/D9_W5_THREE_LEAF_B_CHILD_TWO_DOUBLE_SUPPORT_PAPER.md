# Width-five (3,7) three-leaf: early compensation on the same true exterior law

## Fixed setup and the aligned sector

Let \(P\) have width five and maximum incomparability degree at most nine. In the three-leaf entrance below, the marked \(a,b,u,v,w,x,y\) form a genuine ideal, a,b are the actual two minima and every other point above a. The actual leaf parents are \(D(u)=D(v)=D(w)=\{a\}\); the two children have \(D(x)=\{a,b\}\), \(D(y)=\{a,b,u\}\). All predecessor sets are complete in the original poset. The original source literal starts a,b,u,v,w then the two children in either order. Any outside label missing all of v,w,x,y is truly incomparable to them; six-antichain exclusion makes the unsupported set have at most one true minimal label \(E\). Its actual parents are in \(\{a,b,u\}\). The canonical original order excludes masks 1,3,5: mask 1 preempts the recorded first child 3, an independent mask 3 remains available even after the first actual D3 and preempts the next D7, as does 5. Therefore \(D(E)=\{a,b,u\}\) if it exists. This is the exact original canonical bridge, not an arbitrary width-five assertion.

If E is absent use the genuine quartet support in the [width-four (3,7) fork](D9_W4_THREE_LEAF_B_CHILD_DOUBLE_SUPPORT_FORK_PAPER.md) and the table replacements in the appendix below; its only width use is the support condition. If E precedes w in the fixed original reference, use the width-free [early](D9_W4_THREE_LEAF_TRUE_U_CHILD_ARBITRARY_TAIL_PAPER_2026-12-13.md) or [middle](D9_W4_THREE_LEAF_MIDDLE_DOUBLE_SUPPORT_FIXED_GUARD_PAPER_2026-12-13.md) D7 guard corresponding to its fixed position relative to v. Otherwise \(w<_T E\), so mark E as the third child and use the single original inverse bank \(20(v<u)+20(w<v)+4(x<w)+4(y<w)+4(E<w)+15(u<b)\) on centered counts. We divide by 20 in computations. All three child directions reverse the original reference, independently of their literal order. True five-antichain support holds after marking E.

If the two actual twins y,E have each strict upper difference of size at most one, their whole-poset blocker transfer already gives a fixed balanced pair. Otherwise those two cannot both miss four common initial exterior elements. In the **original** model x misses u,v,w,y,E, so its actual exterior tail shape is at most four. Thus among the three sorted actual tails \(z\le h\le j\), \(z\le3,h\le4,j\le5\). Also p,e, the V,W tail shapes, are at most three. On the genuine \(u<x\) sector, adding that relation creates exactly the three-equal-parent law, recomputing only u's actual cutoff, with the same remaining exterior orders and child cutoffs. The [(5,7) aligned transfer calculations](D9_W5_THREE_LEAF_U_CHILD_TWO_DOUBLE_SUPPORT_PAPER.md) apply under these same exact tail bounds, but we reserve its true early-earliest-child mass only in the single real \(X=\xi\) branch identified below. The rest of its contribution is independently positive. No whole-poset balanced-pair exit is applied to a conditioned poset.

The complementary \(x<u\) sector satisfies \(b<x<u\), so \(u<b\) is false. All its genuinely late \(u>\xi\) pieces are proved in the late-sector derivation below: preserve the real y/E overlaps, with no debit to the aligned sector. The remaining early layer is as follows.

## Early original \(x<u\) on a true exterior word

When \(u\le\xi\), keep the two actual later child cutoffs \(\xi+H,\xi+J\) of y,E with \(H\le J\), so in shape notation \(H\le3,J\le5\), because these two full-parent labels would otherwise give the fixed pair. Put
\[
T=u-a,\quad L=\xi-u,\quad A=\xi-a,\quad M=A+p,\quad N=A+e.
\]
The genuinely initial b/x volume at fixed a,u is \(R=aT+T^2/2\), and its x-coordinate first moment above a is \(F=aT^2/2+T^3/3\). The two other children have actual lower endpoint u, widths \(H+L,J+L\); no upper or lower support is added. With \(q_t=\min(e,t)\), write \(G(t)=2e q_t-q_t^2+2eL+L^2\). The exact score after integrating the five other marks at fixed a,u is
\[
(H+L)(J+L)\left[R\left(3TN+3 f(M/N)MN-\frac{11}{4}MN\right)-\frac35 MF\right]
+\frac3{10}MR\{(H+L)G(J)+(J+L)G(H)\}.
\]
Here \(f\) is the true w-before-v ratio. The x/w weighted probability uses its actual first moment \(F\); the two other areas are on those same actual widths.

Substitute \(u=\sigma\xi,a=\tau u\) with two uniforms and explicit Jacobian \(\sigma\xi^2\); apply actual Gamma tail moments. Denote 10 times the resulting raw polynomial by \(B(p,e,h,j)\), now using shapes \(h=H,j=J\). In the aligned proof write \(Q(p,e,h,j)\) for 10 times its true early earliest-child clause. Both are positively homogeneous identities on the real exterior law. They use the same radial factor and no changing bank. Exact coefficient reproduction: on a prescribed order of p,e,h,j expand each true nested tail as a sum of independent increments, replace each increment's \(k\)-moment by the rising factorial of its shape, \(\xi^k\) by \(k!\) and uniform \(\sigma,\tau\) moments by \(1/(k+1)\) for B; Q has its original Beta prefactor. At ties keep the same continuous polynomial.

### Easy actual fronts: \(p=0\), \(e=0\), or \(h=0\)

When \(e=0\), the three possible actual placements of p relative to h,j have a B polynomial with nonnegative coefficients except for the term \(-phj\) inside an overall factor \(1/2\). Its positive \(hj\) coefficient is at least 410; since \(p\le3\) this is harmless. Its constant is 408. To reproduce, the three forms in order \(ephj,ehpj,ehjp\) before dividing by 2 have coefficient vectors for \((phj,hj,hp,h,jp,j,p,1)\)
\((-1,412,31,770,32,358,246,816)\),
\((-1,411,31,801,33,358,215,816)\),
\((-1,410,32,801,33,391,182,816)\).

When \(p=0\), use the following three explicit half-polynomials:
\[
\begin{array}{ll}
e\le h\le j:&
2B=(412-85e)hj+(42e^2-215e+770)h+(42e^2-130e+358)j+276e^2-150e+816;\\
h\le e\le j:&
2B=j(358-87e-eh-42h^2+369h)+42e^2h+54e^2+145eh-115e-138h^2+735h+816;\\
h\le j\le e:&
2B=hj(410+83e-42h-42j)+(735+104e-138h)h+(325+21e-54j)j+816-82e .
\end{array}
\]
The first is positive by \(e\le3\) and completing the j coefficient's square. In the second the j coefficient is \(\ge97+240h\), while \(735h-138h^2\ge321h\); the remaining negative e term costs at most 345. In the third \(h,j\le e\le3\) makes all four coefficients positive.

For \(h=0\), B is affine or concave in j by its exact polynomial, so it suffices to check true endpoints \(0,p,e,5\) within the relevant symbolic intervals. Here are elementary checks, including the appropriate formulas rather than assertions about a box.

If \(p\le e\), on \(j\ge e\) use the affine polynomial from order hpej. Its formal value at 0 is at least \((240p^2-597p+471)/2>0\), from its exact numerator \((12p+54)e^2-260ep-115e+240p^2+183p+816\). Its value at 5 is
\[
(6p+27)e^2-345ep-275e+270p^2+109p+1303.
\]
This decreases in e up to 3 and there gives \(270p^2-872p+721>0\) by completing the square. For \(p\le j\le e\) use concavity and its two true ends, and for \(j\le p\) use its ends 0,p. At \(j=0\) in the latter chamber use \(-62ep-41e+60p^2+89p+408\ge60p^2-97p+285>0\). The common value at \(j=p\), multiplied by two, is
\(-62ep^2-165ep-82e+48p^3+119p^2+508p+816\ge48p^3-67p^2+13p+570>0\); split \(p\le3/2\) and \(p\ge3/2\).

If \(e\le p\), the affine \(j\ge p\) chamber hepj has at formal 0 the half-polynomial \((12p-162)e^2+196ep-147e+215p+816\), positive by \(p\ge e\). At 5 its polynomial is \(6e^2p-231e^2+183ep-356e+190p+1303\), at least its value at p=e, \(\ge373\). The affine \(e\le j\le p\) chamber hejp at formal 0 instead has numerator \((12p-162)e^2+162ep-147e+182p+816>0\), and at 5 twice B is \(12e^2p-462e^2+332ep-542e+347p+2771\), minimized at p=e and there positive by \(e\le3\). For \(j\le e\), concavity reduces to this common value at e and zero, where \(-60e^2+58ep-43e+91p+408\ge-2e^2+48e+408>0\).

These three real fronts retain their own strict original \(x<u\) positivity, so they do not borrow any aligned mass.

### The only remaining real front: \(X=\xi\)

If p,e,h are all positive, the true first exterior must be above some mark in the five-antichain, but cannot be above v,w,y,E. Thus it is a true x-successor and \(X=\xi\). Add the disjoint true aligned earliest-child cases giving \(Q(p,e,h,j)+Q(p,e,0,h)+Q(p,e,0,j)\) to B on **the same exterior word**. In this front the shortest cutoff is \(\xi\), so the whole aligned case has earliest child by \(\xi\); neither a late aligned donor nor a different exterior order is invoked. Call the combined polynomial \(\mathcal C\).

The same formal division lemma applies: \(\mathcal C\) is separately concave in h,j, and its formal axes are positive. For B, the only nonzero \(-B_{hh}/6\) forms according to order are \(2jp+7j+8p+23\) in phej/phje; \(2jp+11j+8p+39\) in hpej/hpje/hepj; \((j+3)(2p+13)\) in hejp/hjpe/hjep. The only nonzero \(-B_{jj}/6\) are \(2hp+7h+4p+9\) in phje, \((h+1)(2p+9)\) in hpje, and \((h+1)(2p+13)\) in hjpe/hjep. The three Q terms have the already established concavity, including the one-variable cuts at formal child 0. At true order ties use continuity.

For the axes it suffices by formal concavity to check \(\mathcal C(0,0),\mathcal C(3,0),\mathcal C(0,5)\) in (h,j). If \(e\le p\), their common coefficientwise lower polynomials, in \(a=e,d=p-e\), are respectively
\[
124a^2+454ad+1039a+1192d+2604,\quad
168a^2+1222ad+1219a+4307d/2+2838,\quad
145a^2+1156ad+1911a/2+4899d/2+2514.
\]
If \(p\le e\), the common first-axis envelope in \(a=p,d=e-p\) is \(124a^2-474ad+1224a-285d+2604>0\) by \(a,d\le3\). For the other two axes, the following elementary smaller polynomials are sufficient; each follows by the fixed moment rule above and \(e\le3\), using the common p-coefficient and e-square in the first row:
\[
\begin{array}{c|l|l}
&\mathcal C(3,0)\text{ lower}&\mathcal C(0,5)\text{ lower}\\ \hline
pehj&\frac32(1530p^2-1549p+2950)&(5220p^2-4901p+9000)/2\\
phej&(4590p^2-6159p+5979)/2&(5220p^2-3677p+4434)/2\\
phje&(4590p^2-3861p+5979)/2&(5220p^2-3979p+4573)/2\\
hpej&1605p^2-182p+1368&1170p^2-245p+2217\\
hpje&(3210p^2+1514p+3927)/2&(2340p^2-662p+4573)/2\\
hjpe&(1830p^2+1903p+3927)/2&(1860p^2+2121p+3351)/2
\end{array}
\]
For example the first row there is exactly \(\frac32[(122p+400)e^2-(1514p+983)e+1530p^2+1895p+3554]\) on the first axis and \([(426p+1416)e^2-(5100p+3185)e+5220p^2+6565p+10818]/2\) on the second. Each row lower is strictly positive by completing the square or all coefficients positive. These formal evaluations only establish a coefficient inequality; no fictitious zero exterior tail is assigned mass.

Hence the concave chord with positive formal intercept makes \(\mathcal C/(hj)\) decrease across each true chamber, and by continuous ties we may put \(h=3,j=5\). At this endpoint for \(p\le e\),
\[
\mathcal C=258e^2p+870e^2-5556ep-4807e+4770p^2+4595p+13356.
\]
At \(p=0\) complete the e square. At genuine \(p=1\) the e polynomial decreases to 1784 at e=3. For genuine \(p\ge2\), the p derivative is positive on \(e\le3\), so put p=2; the e polynomial decreases to 6343 at e=3. For \(e\le p\),
\[
\mathcal C=258e^2p-3384e^2+3468ep-5851e+5639p+13356.
\]
It increases in p; at p=e it is \(258e^3+84e^2-212e+13356>0\). Thus the combined early contribution is strictly positive on each genuine first-short-x exterior order. No exterior order is assigned a separate price or used twice.

## Appendix: old no-E W4B-child / D7-fork endpoint table replacement

The true no-E (3,7) W5 region has exactly the genuine quartet support needed in the old public W4 (3,7) proof. The old aligned true twin part uses the two elementary replacements already published in [Appendix A of the three-equal-child proof](D9_W5_THREE_LEAF_DOUBLE_SUPPORT_THREE_EQUAL_CHILDREN_PAPER.md#appendix-a-removing-the-two-old-sign-tables-in-the-e-absent-dependency). The other inherited Bernstein table, for the old single-later-child \(x<u\) early proof, can also be removed directly. For the exact old scaled polynomial \(G\), let \(a=\min(p,e),d=|p-e|\), \(a,d\ge0,a+d\le4\). The old genuine affine/concave h reduction remains unchanged. Its eight endpoint polynomials become:
\[
\begin{array}{c|c|l}
 &h&G\\\hline
p\le e&0&-10a^2-110ad+280a+195d+1878\\
p\le e&p&-60a^3-110a^2d-55a^2+50ad^2-75ad+1883a+175d^2+325d+1878\\
p\le e&e&-60a^3-220a^2d-55a^2-160ad^2-225ad+1883a+130d^2+1913d+1878\\
p\le e&6&50a^3+100a^2d-565a^2+50ad^2-1290ad-605a+175d^2+55d+11406\\
e\le p&0&-10a^2+90ad+280a+95d+1878\\
e\le p&e&-60a^3+40a^2d-55a^2+135ad+1883a+95d+1878\\
e\le p&p&-60a^3-70a^2d-55a^2-10ad^2-25ad+1883a+5d^2+1688d+1878\\
e\le p&6&50a^3+50a^2d-565a^2+60ad-605a+130d+11406
\end{array}
\]
For the first row use \(d\le4-a\) to get \(100a^2-160a+1878>0\). For the second, \(-60a^3-110a^2d\ge-440a^2\) and \(-75ad\ge-300a\), giving \(1878+1583a-495a^2\ge290\) by its two endpoints. For the third, its three negatives of degree three factor \(-20a(a+d)(3a+8d)\ge-960a-400ad\); then \(625ad\le2500d,\ 923a-55a^2\ge0\) and keep \(130d^2-587d+1878>0\). The fourth is at least \(50a^3+725a^2-5765a+11406\); the quadratic part is \(\ge636\) for a≤3 and \(>-55\) everywhere, so \(50a^3\) suffices for a≥3. Rows five and six are immediate by \(a\le4\). Row seven's cubic negatives factor \(-10a(a+d)(6a+d)\ge-240a^2-40ad\); together with the other negatives, \(1883a-295a^2-65ad\ge443a\). Row eight is at least \(50a^3-565a^2-605a+11406\), positive by splitting at a=3 (its quadratic part is at least 4506 before 3 and at least -54 throughout). Thus neither old Bernstein table remains necessary.

## Scope

Together with the exact late-\(u\) companion and aligned h4 proof, these are all original true placements for the optional D7 third-child gate, with the one original fixed bank when \(E\) is late in T. All coefficient arrays concern a fixed polynomial formula, not source or cutoff-profile sign checks.


## Late sector with \(x<u\)

Same fixed bank as the three-equal-child proof: 20(v<u),20(w<v),4 on each of the three actual child-before-w comparisons,15(u<b), all centered. Here the first child x has complete \(D(x)=\{a,b\}\), and y,E have \(D=\{a,b,u\}\). Start with the hardest \(x<u\), \(\xi<u<V,W\) section (coordinate inequalities). The actual first exterior must follow x, so \(X=\xi\), and b,x are early. Their true common area is \(aA+A^2/2,\ A=\xi-a\). At fixed a,u the other two children have actual lower endpoint u and true lengths \(Y-u,E_{\max}-u\). The actual conditional mean of x−a is at most \(2A/3\), from its density proportional to a+x-offset on the true early interval. Hence \(P(x<w)\ge1-2A/(3N)\) where \(T=u-a,M=V-a,N=W-a\).

For each of the two longer child intervals split its true length \(D\) into \(K=\min(D,W-u)\) and the post-W excess. The actual child<w area, before the w length N normalization, is at least \(K(W-u)/2\). Thus on each term of the product expansion of the two child lengths, a selected real overlap K can pay its own positive child<w area, never an unrelated denominator. Let \(\ell=0,1,2\) be how many such overlaps are selected. After retaining the actual u late slot, and further expanding each chosen length into true positive bulk gap powers, the actual W-tail tilted shape satisfies \(n\le4+\ell\): at most three original W gaps, one genuine u insertion and exactly those selected overlapping prefixes. V-tail shape m is at most six. Let j be the actual u-tail shape, \(c=EA,r=EA^2\), with \(j\ge1,c\ge2,r\ge6\) in the two true early b/x area components. All are conditioned in the same true density.

Because u<b is false and the fixed divided score has total weight \(67/20\), the probability target is \(67/60\). For M≤N the 60-scaled true lower kernel is
\[
60TN+30M^2-55MN-8AM+6\ell(N-T)M.
\]
Since \(j\le m\le n\), true nested moments give \(E[(N-T)M]=(n-j)(m+c)+(m-j)\). The coefficients of j and c after account remain positive (the j coefficient is at least \(60(n+c+1)-12(m+c+1)>0\)), so put j=1,c=2,r=6. The resulting lower is
\[
30m^2-(55n+31)m+70n+342+6\ell(nm+2n-3).
\]
For n≤4 drop the positive overlap increment (or note it was a nonnegative actual comparison before lowering) and complete the square, using the two endpoints for the negative completed-square lower. For n=5 use \(\ell\ge1\); the completed-square floor is \(734-276^2/120>0\). For n=6 use \(\ell=2\); floor \(870-289^2/120>0\).

For M≥N the raw kernel is
\[
60TN+5MN-30N^2-8AM+6\ell(N-T)M.
\]
Here \(E[(N-T)M]=(n-j)(m+c+1)\) since that full subinterval is contained in M. Substitution of the same true minima gives
\[
-30n^2+45n+342+(5n-6)m+6\ell(n-1)(m+3).
\]
At n=1 use m≤6. At n≥2 put m≥n; for n≤4 the base \(-25n^2+39n+342\) is positive, for n5 add \(6\cdot4\cdot8\), for n6 add \(12\cdot5\cdot9\). This proves the narrow late section on each same true factor. The aligned \(u<x\) part is handled by the cited (5,7) transfer with its \(h\le4\) bound; the early \(x<u\) part was handled above.

### Other late-u relations for the same fixed bank

The remaining late \(\xi<u\) sectors can be paid without the overlap polynomial. The needed absolute threshold is \(67/60\) for \(P(v<u)+P(w<v)+P(x<w)/5\), after ignoring the two other children as positive probability hits because their mass remains. Conditional on \(a,u\), the actual x measure on \([a,\min(X,u)]\) has density proportional to \(\min(B,x)\); it has mean coordinate above a at most \(2T/3\), by decreasing ratio to the linear density in \(x-a\). Child caps for y,E and the true b area are retained.

If \(u\ge V\), \(v<u\) is certain. If \(W\le V\) then \(w<v\ge1/2\). If \(V<W\le u\) and x is early, the true \(F(a)=aA+A^2/2\) gives \(EA\ge2\) under every actual positive late-child gap monomial. The larger W tail has no tilt from the two true child lengths (both begin after u), hence shape \(n\le3\). Under the actual \(F(y-u)(E_{\max}-u)\) prefactor, \(N-M\) is an independent later Gamma span of \(M\). Thus
\(P(w<v)=E M^2/(2E MN)\ge EM/[2(EM+E(N-M))]\ge1/5\).
If x is late in this same subcase, the first real exterior must support \(v\) or \(w\); \(V<W\) forces \(V=\xi\). Keep x at its actual late coordinate. Since W is before u, the only possible extra shapes before W are x and a true b-length tilt, hence \(n\le5\). The true A moments give \(EA^2/EA\ge2\), and \(P(w<v)=EA^2/(2E AN)\ge1/7\). Both alternatives exceed the needed \(7/60\).

If \(V\le u<W\), \(P(x<w)\ge1/3\) by the stated mean and \(T\le N\). With \(M\le N\), true nested gap expansion for w/v gives \(EA\ge1,n\le8\) (three genuine exterior gaps, x and u insertions, plus at most true b-length and the two later child factors). Hence \(P(w<v)\ge 1/[2(1+8)]=1/18\) by the same independent-span ratio; the sum \(1/18+1/15>7/60\).

If \(W\le u<V\), pointwise \(P(v<u)+P(w<v)\ge1+T/(2M)\), since \(N\le T\). If x is genuinely late, the real first support forces W=\(\xi\) (v late too, and the children are all after \(\xi\)). Then \(N=A\) gives \(EA\ge2\) in the common true ratio under the \(N\)-prefactor, and the V-tail shape \(m\le8\). If x is early, use its whole \(F(a)\) factor, and multiply by the genuine N factor when comparing T with M. The V-tail shape is then \(m\le7\) (three original gaps, u insertion, two real later-child factors and possibly one true N tail), again \(EA\ge2\). Since the true u-tail shape is at least one, the same true ratio \(ET/EM\ge3/10\) in these cases. Thus the probability target strictly holds throughout.

Only the early-u original \(x<u\) sector remains open for (3,7) in the current transfer. Do not award native coverage from this late-layer note.


## Original source application

This covers the two singleton phase-0 mode-0 width-five obligations cid11/r2 and cid11/r4, with raw prefix `(0,0,1,1,1,3,7)` and references `0123456` and `0123465`. In every branch the comparison directions come from the complete original reference, not from the retained word. The paper replacement uses the width-five exterior support, the original true probability law, and the explicit endpoint inequalities above; no Bernstein sign scan remains.
