# Width five, two actual double-support children: retain a third child when it exists

## Claim and the true alternatives

Let \(P\) have width five and incomparability degree at most nine, with two minima \(a,b\), and every other point above \(a\). The seven marked head and children \(a,b,u,v,w,x,y\) form an actual ideal with
\[
D(u)=D(v)=D(w)=\{a\},\qquad D(x)=D(y)=\{a,b,u\}.
\]
Here \(D\) denotes the complete strict predecessor set. Suppose in addition the original canonical entrance implies: if the actual exterior has a minimal label missing all of \(v,w,x,y\), its complete strict predecessor set is \(\{a,b,u\}\). This last source condition follows from genuine lexicographic preemption of any mask smaller than the recorded raw mask 7. It is not a claim that general W5 forces that predecessor set. Fix the original reference inducing \(a,b,u,v,w\) followed by \(x,y\) in either order. Then either \(P\) has a fixed balanced pair, or this reference cannot be a strict majority reference.

Every actual exterior label missing all of \(v,w,x,y\) is incomparable with them, since the marked set is an ideal. There cannot be two actual minimal such labels, since they and the four marks would make a six-antichain. Thus if an unsupported exterior exists it has a unique genuine minimum \(E\) with \(D(E)=\{a,b,u\}\). If there is no \(E\), the genuine quartet support needed by the [published W4 twinned-child proof](D9_W4_THREE_LEAF_TWO_DOUBLE_SUPPORT_CHILDREN_PAPER.md) is now available, and that proof applies: its use of ambient W4 was only to obtain this true support condition. It retains the actual original degree, lengths, and fixed reference. If \(E\) exists and precedes \(w\) in the original reference, then its genuine induced order is \(a,b,u,E,v,w\) or \(a,b,u,v,E,w\). Use, respectively, the published width-free full-law [D7 before-v](D9_W4_THREE_LEAF_TRUE_U_CHILD_ARBITRARY_TAIL_PAPER_2026-12-13.md) and [middle-v/w](D9_W4_THREE_LEAF_MIDDLE_DOUBLE_SUPPORT_FIXED_GUARD_PAPER_2026-12-13.md) comparisons (the former allows \(\{a,b,u\}\) as well as \(\{a,u\}\)). No actual exterior word is selected in those two exits.

It remains \(w<_T E\). Mark \(E\) as a **third genuine child with the same full parents** as \(x,y\); the eight marks still form an ideal. There is now a genuine five-antichain \(\{v,w,x,y,E\}\), so every remaining exterior point actually succeeds at least one of these five. All three child comparisons with \(w\) are fixed inverses, regardless of the order among \(x,y,E\) in \(T\). In the full original uniform law we prove strict positivity of
\[
20\delta(v<u)+20\delta(w<v)
 +4\{\delta(x<w)+\delta(y<w)+\delta(E<w)\}
 +15\delta(u<b),\qquad \delta(\mathcal E)=3N(\mathcal E)-Z,
\]
unless a fixed sibling pair is already balanced. In computations divide the score by 20: weights \(1,1,1/5,1/5,1/5,3/4\). Write \(C=3/5\) for the total child price and \(\alpha=3/4\).

A fixed pair of actual siblings whose two strict successor-set differences have size at most one is balanced by the exact two-blocker-count argument: interchange if no blocker intervenes, otherwise the unique blocker \(d\) in an extension \(x\,A\,d\,B\,y\) gives the legal map \(y\,A\,x\,B\,d\); there is at most one preimage per branch and the reverse direction is identical. The sole blocker is fixed by the whole poset, not chosen independently in a retained word. Exclude this fixed-pair exit below. Each child misses \(v,w\) and the other two siblings: its actual exterior cutoff tail has shape \(\le5\). If in any genuine held word two child cutoffs both have tail shape at least four, their four commonly missed exterior points force both actual successor differences to have size at most one. Therefore the two smaller child tails have shape \(\le3\). Each of \(v,w\) already misses six named marks and has genuine exterior tail shape \(\le3\).

## One true law and the shared early-child moment

On a genuine exterior order let \(\xi\) be the first exterior coordinate, or the actual endpoint if none; use true first exterior successor cutoffs \(B,U,V,W\) and the three child cutoffs. Each remaining exterior coordinate is kept in its actual ordered simplex. All homogeneous moments below may use independent unit-rate Gamma increments instead, dropping just one positive common radial factor. The shape of every unweighted exterior gap is one, and nested sums retain the common increments.

Order the three actual child cutoffs; their tails from \(\xi\) have genuine length/shape notation \(z,h,j\) with \(z\le h\le j\) (lengths are used before taking moments). At fixed \(a,b,u\) all three child lower ends are one same value \(\max(b,u)\). Integrate by the label of the earliest actual child, whose coordinate \(t\) ranges up to the shortest cutoff. In each of the three clauses the other two children independently occupy \([t,\xi+H]\) and \([t,\xi+J]\), with \((H,J)\) respectively \((z,h),(z,j),(h,j)\). These are true distinct clauses with true products of lengths, not three equal masses. Each has smaller later tail shape \(H\le3\) and larger \(J\le5\). This state split does not change the symmetric score.

Consider \(t\le\xi\), retaining the whole v,w intervals, or their actual early clips in cases using such a clip. Then \(b\in[0,t],u\in[a,t]\); set
\[
p=V-\xi,\quad e=W-\xi,\quad A=\xi-a,\quad
M=A+p,\quad N=A+e,\quad L=t-a,\quad s=\xi-t.
\]
Use \(p=0\) when \(v\) is clipped early at \(\xi\). Let \(f(M/N)=P(w<v)\) in these true independent intervals, so \(f(r)=r/2\) for \(r\le1\) and \(1-1/(2r)\) otherwise. Put \(\sigma=t/\xi,\ \tau=a/t\). The head factor \(tL\,da\,dt\) becomes \(\xi^4/8\) times the law of independent \(\sigma\sim\mathrm{Beta}(4,1)\), \(\tau\sim\mathrm{Beta}(1,2)\). From the true b,u supports, their centered u-before-b term is \(1/2-3\tau/2\). The exact two later-child clause score divided by this head factor is
\[
\begin{split}
F={}&(H+s)(J+s)\{ \tfrac32 LN-3C LM
 +[\alpha(1/2-3\tau/2)-2+2C]MN+3f(M/N)MN\}\\
 &-\frac C2 M\{ (H+s)\Lambda(J)+(J+s)\Lambda(H)\},\\
\Lambda(t_0)={}&(t_0+s)^2-(t_0-e)_+^2.
\end{split}
\]
Indeed \(v<u\) has probability \(L/(2M)\), and the earliest child precedes \(w\) with probability \(1-L/N\). Each later child loses exactly the positive area \(\Lambda(t_0)/(2N(t_0+s))\) compared with that same probability. Thus neither the three child lengths nor their overlap with \(w\) is optimized separately.

### An analytic lower bound for the whole early clause

Let \(Q=10E[\xi^4F/8]\), with the beta weights and true exterior gap moments. In this subsection rename the later tail shapes by \(h,j\). The domain is \(0\le p,e,h\le3,\ h\le j\le5\). We prove strict positivity on each genuine clause via the same divided-child comparison, no Bernstein sign verification. To reproduce the exact polynomial in any prescribed order of \(p,e,h,j\), replace each nested tail by the cumulative sum of independent increments in that order, take the increment of shape \(d\) to moment \((d)^{\overline{k}}\) at power \(k\), and replace \(\xi^k\) by \(k!\), \(\sigma^k\) by \(4/(4+k)\) and \(\tau^k\) by \(2/((k+1)(k+2))\). Also \(3fMN=3M^2/2\) if \(p\le e\), and \(3MN-3N^2/2\) otherwise. This rule includes every actual overlap and is consistent at ties.

The polynomial is separately quadratic or affine in \(h,j\) on every ordered chamber. Both squared coefficients are nonpositive. For checking this, the following lists \((-Q_{hh}/6,-Q_{jj}/6)\) on its genuine symbolic order:
- pehj, ephj, ehpj, ehjp: both zero.
- phej: \(3jp+11j+12p+36,\ 0\).
- phje: same first, \(3hp+11h+6p+14\).
- hpej, hepj: \(3jp+17j+12p+60,\ 0\).
- hpje: same first, \((h+1)(3p+14)\).
- hejp: \((j+3)(3p+20),\ 0\).
- hjpe, hjep: \((j+3)(3p+20),\ (h+1)(3p+20)\).

The formal axes in either child variable are positive. It suffices by separate concavity to bound the three formal polynomial evaluations \(Q(0,0),Q(3,0),Q(0,5)\) in \((h,j)\), even outside the chamber; they are coefficient calculations, not feasible exterior laws. When \(e\le p\), write \(a=e,b=p-e\). The coefficientwise common lower polynomials for these three axes are
\[
42a^2+132ab+352a+367b+732,\quad
153a^2+528ab+1241a/2+928b+768,\quad
84a^2+429ab+372a+1909b/2+762 .
\]
They are positive. When \(p\le e\), write \(a=p,b=e-p\). At \(Q(0,0)\) a common coefficientwise lower polynomial is \(42a^2-144ab+392a-123b+732\), at least 243 since \(a,b\le3\).

Here are the remaining formal axes for \(p\le e\), with indicated multipliers so their positivity can be checked by a uniform elementary argument. Columns are \(Q(3,0)\) and \(Q(0,5)\).
- pehj: \(\frac32[(66p+210)e^2-(630p+523)e+720p^2+1031p+1154]\); \((117p+381)e^2-(1035p+763)e+1215p^2+1739p+1687\).
- phej: \(\frac32[(30p+94)e^2-350ep+94e+720p^2+515p+347]\); \((18p+42)e^2-630ep-386e+1215p^2+1739p+1687\).
- phje: \(\frac12[-720ep+296e+2160p^2+1545p+1041]\); \(\frac12[-768ep+121e+2430p^2+1918p+1009]\).
- hpej: \(6[(6p+28)e^2-70ep-29e+120p^2+295p+128]\); \((9p+42)e^2-315ep-386e+405p^2+1153p+1687\).
- hpje: \(2[-144ep-34e+360p^2+885p+384]\); \(\frac12[-384ep+121e+810p^2+1526p+1009]\).
- hjpe: \(4[-48ep-17e+90p^2+328p+192]\); \(\frac12[-336ep-119e+630p^2+2323p+1524]\).

In the first row, group the p-linear coefficient as \(66e^2-630e+1031\) or \(117e^2-1035e+1739\), bounded below by \(-265,-313\) respectively, since these decrease up to e=3. The independent e-polynomials have completed-square floors greater than 828 and 1300 respectively. The remaining p-quadratics immediately give positivity. In the other five rows use \(e\le3\) against every negative \(ep\) and negative e-linear term. In left row hpej retain \(28e^2-29e+128>120\) instead. After dropping positive terms the only negative remaining p-linear coefficients occur in left and right phej or phje; these have bounds given by the positive quadratics
\[
720p^2-535p+347,\quad 1215p^2-151p+529,\quad
2160p^2-615p+1041,\quad 2430p^2-386p+1009
\]
inside their indicated prefactors. This gives positivity of every formal axis (indeed the joint lower floor 243 above suffices). The listed axes and derivative coefficients are fixed integrals of the shared clause; no real cutoff profile is assigned its own score.

For positive \(h,j\), on each real symbolic interval the chord from formal zero to \(t>0\) for a concave polynomial \(g\) gives \(g(s)/s\ge g(t)/t+(1/s-1/t)g(0)\) for \(0<s<t\) in that interval. Thus \(Q/(hj)\) decreases as first \(j\) is raised to 5 and then \(h\) to 3; across order ties use the continuous moment formula. If either tail is zero use the already positive axis. This normalization bounds actual moments; the terminal maximum is not asserted attainable by any given poset.

At that common endpoint \((h,j)=(3,5)\), for \(p\le e\) the value is
\[
2(72e^2p+240e^2-1260ep-1406e+1215p^2+1627p+2408).
\]
At actual \(p=0\), it is the strictly positive completed square \(480e^2-2812e+4816\); at \(p=1\), \(624e^2-5332e+10500\) decreases to 120 at e=3. At integer \(p\ge2\), derivative in p is positive for \(e\le3\), so put p=2; the resulting \(768e^2-7852e+21044\) decreases to 4400 at e=3. For \(e\le p\) the exact moment is
\[
2(72e^2p-831e^2+1026ep-1523e+1744p+2408),
\]
increasing in p. At p=e it is \(144e^3+390e^2+442e+4816>0\). This proves the common early-clause positivity throughout the genuine domain.

## Completing the actual head placement cases

If some true child cutoff equals \(\xi\), then \(u,b,t\le\xi\), and the formula just proved retains the whole true v,w intervals. It settles this entire exterior order.

Suppose no child cutoff equals \(\xi\). Split by u,v genuinely early/late relative to \(\xi\), with exact true densities.

### Both u,v early

The true earliest-child part \(t\le\xi\) was settled above, clipping \(v\) at \(\xi\). Restore the three later-child clauses with \(t>\xi\) to the exact product of all three original child intervals. Denote their whole true tails after \(\xi\) by \(L_1,L_2,L_3\), with the two smaller original shapes at most 3 and the largest at most 5. For \(b\le\xi\), \(u,v\) are both uniform on \([a,\xi]\), and the children all independently range over \([\xi,\xi+L_i]\) given the actual gap lengths, since both true u,b lower endpoints lie before them. Thus this part has the true product factor \(L_1L_2L_3\), not a proxy law on earliest orders.

Let
\[
K(e,L)=\int_0^1(e-tL)_+\,dt.
\]
The exact conditional child-before-w probability is \(K(e,L_i)/(A+e)\), because \(w\) is uniform on \([a,\xi+e]\). With \(b\) genuinely in \([0,\xi]\), integrate \(a,u,v,b,w\) using the same true mass. After extracting the common positive factor \(\xi^4L_1L_2L_3\), the signed coefficient is
\[
\frac{11\xi}{80}-\frac{161e}{480}
+\frac15\sum_{i=1}^3 K(e,L_i).
\]
For example the independent \(u,v\) contribute centered \(1/2\) to \(v<u\), the before-w probabilities are retained with their individual \(1/5\) weights, and \(P(u<b)=1-(a+\xi)/(2\xi)\) in this precise early-\(b\) interval. Integrating \((a+\xi)(\xi-a)^3\) and \((a+\xi)(\xi-a)^2\) gives the displayed constants.

Take expectations under the genuine product tilt \(\xi^4 L_1L_2L_3\). Its actual moments satisfy \(E\xi=5\), and \(E L_1,E L_2,E L_3\le6,6,8\), respectively, while \(X=Ee\le6\). Indeed expanding the positive \(L_1L_2L_3\) into actual gap monomials adds only three units of shape; the bounds apply within every such monomial tilt, hence also to the exact mixture. No child area is estimated under an unrelated measure. The function \(K\) is jointly convex, as an integral of positive parts of affine functions, and nonincreasing in \(L\). Jensen and \(0\le X\le6\) therefore give
\[
\sum_i E K(e,L_i)\ \ge\ 2K(X,6)+K(X,8)
   =\frac{11}{48}X^2 .
\]
Consequently the normalized same-law margin is at least
\[
\frac{11}{16}-\frac{161}{480}X+\frac{11}{240}X^2
\ \ge\ \frac{3119}{42240}>0
\]
by completing the square. This is a margin under the normalized tilted integral, not an unnormalized source count.

On the remaining genuine interval \(b>\xi\), the three children all have actual lower endpoint \(b\), their true widths are retained, and \(u<b\) is certain. Clearing the genuine \(w\) denominator, the nonchild part of the score, including the child constants, is \((2/5)(A+e)+(3/2)A\) plus the nonnegative child comparison areas. Thus this separate late-b mass is nonnegative and has not been used in the Jensen bound.

### u early, v late

The true first exterior must succeed \(w\), since it cannot succeed v or a child in this case, so \(W=\xi\). For \(t\le\xi\) use \(v\in[\xi,V]\), \(w\in[a,\xi]\) and the same beta head factor. For genuine later lengths \(H+s,J+s\), after removing the positive v length \(V-\xi\), the raw kernel is bounded below by
\[
(H+s)(J+s)\left[\tfrac35 s+\bigl(\tfrac{31}{40}-\tfrac98\tau\bigr)A\right]
\]
plus the nonnegative later-child comparison terms; their true volume factors have been kept. Conditional on \(\sigma\), the factor \(A=\xi(1-\sigma\tau)\) decreases in \(\tau\), and the \(\mathrm{Beta}(1,2)\) mean is \(1/3\). The average displayed negative-tau term is therefore strictly paid by \(31/40-(9/8)/3=2/5>0\) on the same \(A\) tilt. For \(t\ge\xi\), all children truly follow w, \(v<u\) is false and \(w<v\) true. At the true b bound \(B'\ge\xi\) the centered head coefficient after a integration is proportional to \(B'(1-3/5+2\alpha)-15\alpha\xi/8\), at least \(\xi(1-3/5+\alpha/8)>0\).

### u late, v early

All three children are late. Retain their actual positions and use \(B'=\min(B,x,y,E)\), \(U'=\min(U,x,y,E)\) in actual coordinates. Positive head factor outside a,v,w is \(B'(U'-\xi)\). Expand those two factors into positive true gap factors. Let \(k\) of the three actual children precede W in this fixed clause; the W-tail Gamma shape \(n\le 3+k+2=5+k\) counts at most three original increments, k actual child insertions and two real factor tilts. The tilted first-gap shape \(i\ge1\). Against \(A(W-a)\) and after a integration, w<v has ratio \((i+2)/(2(i+2)+3n)\); each child-before-W contributes an actual child<w ratio at least \(3/(2(i+2)+3n)\) using one real gap to W. Since v<u is certain and u<b has centered lower floor −1, the normalized score is at least
\[
-\frac7{20}+\frac{3(i+2)+(9/5)k}{2(i+2)+3(5+k)}
\ \ge\ -\frac7{20}+\frac37=\frac{11}{140}>0.
\]
The ratio increases with i (numerator slope vs denominator at nonnegative k) and its lower value at i=1 increases with k. Zero-mass layers supply no debt.

### Both u,v late

Again actual first support forces W=ξ. Thus w<v is certain, all child<w events false. Retain true u and all three children; after a integration their common positive head factor is \(B'\xi^2/2\). If \(u\ge V\), v<u is certain; otherwise in the same M-factor the true ratio is at least \(1/8\), because the actual \(V-\xi\) tail shape is at most three plus four retained u/child insertions plus one positive \(B'\) factor, while \(u-\xi\) has shape at least one. With u<b left at its true lower floor the centered score is at least \(-5/8+2-3/5-3/4=1/40>0\).

These cases exhaust the original law. One fixed bank works on all true exterior orders, with no need to reserve a potential late placement of E. When E is absent the old true quartet-supported proof retains its own fixed bank selected by that whole-poset fact alone. The only source restriction new to W5 is the true canonical gate for the optional third child.

## Appendix A. Removing the two old sign tables in the E-absent dependency

The two-child theorem is used only under actual quartet support and D9. Its exact signed formulas are retained. The following elementary inequalities replace its two published small Bernstein tables without changing any old case cut or density.

### A.1 Early degree-two and degree-three endpoints

Let \(a=\min(p,e)\), \(d=|p-e|\); \(0\le a,d,\ a+d\le4\) and \(ad\le a+d\) (since \(ad\le(a+d)^2/4\)). The same old exact polynomial (scale \(100/3\)), after substituting each of the claimed old endpoint values of \(h\), gives:

\[
\begin{array}{c|c|l}
 &h&\text{exact expression}\\ \hline
p\le e&0&1736+454d+1156a-152ad+148a^2\\
p\le e&p&1736+454d+1599a+75ad+226a^2-76a^2d-a^3\\
p\le e&e&1736+846d+28d^2+1599a+226a^2-a^3-ad(346+151d+152a)\\
e\le p&0&1736+554d+1156a+448ad+148a^2\\
e\le p&e&1736+607d+1599a+724ad+226a^2+149a^2d-a^3\\
e\le p&p&1736+971d+53d^2+1599a+454ad+74ad^2+226a^2+73a^2d-a^3\\
e\le p&6&3920+925d-385a+1115ad+40a^2+75a^2d+75a^3
\end{array}
\]
For \(p\le e,h=0\), use \(152ad\le608a\). For \(p\le e,h=p\), use \(-76a^2d-a^3\ge-308a^2\), and then \(1599a-82a^2\ge1271a\). For \(p\le e,h=e\), \(346+151d+152a\le954\), so the last term is bounded below by \(-954(a+d)\); also \(226a^2-a^3\ge0\), proving a floor \(1736-4\cdot108=1304\). The \(e\le p\) rows are immediately positive by \(226a^2-a^3\ge0\) and \(3920-385a>0\). The old \(p\le e,h=6\) completing-square/integer \(p\)-monotonicity proof remains unchanged; it had no Bernstein sign.

### A.2 Late discriminants

In the true order \(e\le z\le h\), the old first late polynomial is \(A e^2+B e+C\) with
\[
 A=200h+200z+1350,\quad B=-421hz-468h-889z+468,\quad
 C=558hz+364h+922z+1736.
\]
Keep exactly its old allowed \(h\) endpoints, derived from affine \(h\)-dependence and the fixed-pair exit. The reversed discriminant \(D=4AC-B^2\) is:

- \(h=z,\ z\in[0,5]\): \(9155376+10992152z+3623407z^2-249794z^3-177241z^4\). For \(z>0\), \(D/z^2\) is decreasing by direct inspection of this expression; \(D(5)=12701436>0\). At zero the constant is positive.
- \(h=5,\ z\in[0,5]\): \(29922016+26528064z-5994436z^2\), concave with endpoint values \(29922016,\ 12701436\).
- \(h=6,\ z\in[0,4]\): \(34508400+30707800z-8246225z^2\), concave with endpoint values \(34508400,\ 25400000\).

Together with the old exact positive leading coefficient, ordinary completing the square pays all three late endpoints. The later other-order arguments already use elementary inequalities. Neither table is needed. The main third-child proof plus cube Jensen and these two dependency repairs satisfies the mathematical pure-paper standard, with exact native alias reconciliation separate.

## Appendix B. Native source scope and deduplication

Native W5 three-leaf cid30/r2 and cid30/r4, literal \(0123456\) and \(0123465\), are two original aliases of one normalized key. Actual strict predecessor mask tuple \((0,0,1,1,1,7,7)\), true phase/mode 0/0. The two before-w comparisons are the published width-free full-law D7 early/middle theorems, and E-absent old twin is the conditional geometry of the published W4 double-support-child paper. The complete independent source join yields one previously unclassified normalized key and two original aliases. Tagged key SHA `e43015798384f7168b0f957cb9fc0707dd3d5df7cffcab0d1d11e8638704694a`; grouped all-alias SHA `6136c78fc85ff0566808e1553647c875f8ae6c987437de443bf9d389c61779a2`. The fixed bank in the E-present last branch is an alternate full-original-reference exclusion; it does not claim identity with a native scored word. No denominator or other source class is changed.
