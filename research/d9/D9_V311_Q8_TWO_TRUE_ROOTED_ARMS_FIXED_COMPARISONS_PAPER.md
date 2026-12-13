# V311 Q8: two true rooted arms, original bank c<v, r<c, s<t

**Independently checked mathematical proof.** Source coverage is audited separately.

Let the degrees of incomparability in P be at most nine. Its **actual lower ideal** with names a,b,u,v,c,r,s,t in that order has full strict predecessor masks
\[
(0,0,1,1,2,5,p,q),\qquad p\in\{11,13\},\quad q\in\{37,39,45,47\}.
\]
In particular r waits for u, s waits for a,v and one of {b,u}, and t waits for r with optional b and v, but t never waits for s. Let each genuinely first exterior label, whenever present, be a true successor of at least one of c,r,s. The actual upward support family is \(\{18,37,64+p\}\). No other external hypotheses.

In the full original uniform law,
\[
P(c<v)+P(r<c)+P(s<t)>1 .
\tag{1}
\]
All three events are the original native bank, not a path chosen after conditioning. In a raw native canonical K with these exact masks and whole measured completion, a possible genuine first exterior above neither c,r nor s is in \(K=P\setminus U(c)\) and cannot be above t (t is above r). Its predecessors are among the first five labels, giving raw mask at most31, which would canonically preempt raw7 of mask at least37. This is the source interface to verify, not a mathematical assumption inferred from an arbitrary labeling.

## No loss outside five true low patterns

Fix one entire actual exterior order and the corresponding simplex of exterior coordinates. The mark-filling signed volume uses score \([c<v]+[r<c]+[s<t]-1\). Let \(\xi\) be the first exterior coordinate or the endpoint if empty; true low marks are before it. When c is low and v high, r low and c high, or s low and t high, the signed score is nonnegative pointwise by a forced win. If the first exterior requires r without c low, the second win applies. If it requires s and t high, the third applies. If it requires s and t low, r is also low, so either c high pays or c is low. Therefore outside the already nonnegative statuses we can assume c and v are both low; this forces a,b low as well.

With r high, t is high; if s low this pays, so retain the two patterns with both s,t high and u low or high (masks 31 and 27). With r low u is low, so all first six marks are low. If s,t are both high we have mask63; if t low and s high we have191; if both low all eight are low. The remaining pattern, s low and t high (mask127), is already nonnegative and will also supply a useful exact positive donor. This classification exhausts all true statuses, without checking signs on ranked exterior configurations.

Take normalized low volumes in units \(\xi^{|J|}/|J|!\). The fixed low masses and exact truncated centered counts (temporarily omitting a possible high/high s<t), denoted (Z,N), are
\[
\begin{array}{c|c|c}
\text{low }J&Z&N\\\hline
27&6&-3\\
31&20&-11\\
63&45&-7\\
127,\ p=11&111&76\\
127,\ p=13&105&77
\end{array}
\]
Mask191 has respectively \((84,2),(78,1),(63,-7),(60,-7)\) across q=37,39,45,47. The all-low counts across the same q are
\[
\begin{array}{c|rrrr}
p=11&(245,104)&(234,103)&(218,95)&(212,95)\\
p=13&(252,114)&(232,108)&(224,105)&(210,100).
\end{array}
\]
All are elementary exact moments of the fixed common marked chamber. To reproduce them without a ranked profile program, fix the low base \(a,b,u,v\) in \([0,1]\) with \(a<u,a<v\) where the respective variables are present. A low r integrates over \([u,1]\), a low c over \([b,1]\), a low s over \([L_s,1]\) with \(L_s=\max(v,b)\) or \(\max(v,u)\), and a low t over \([L_t,1]\) with \(L_t=\max(r,[b],[v])\) using the true optional parents from q. In the first readout replace c length by \((v-b)_+\); in the second replace it by \(1-\max(b,r)\) if r is low, otherwise the readout is zero. In the third readout, when s,t are low replace their factor by
\[
\mathcal A(L_s,L_t)=
\begin{cases}
(1-L_s)(1-L_t)-(1-L_t)^2/2,&L_s\le L_t,\\
(1-L_s)^2/2,&L_s\ge L_t .
\end{cases}
\]
When s is low and t high the readout equals the full low mass, and when s is high and t low it is zero. These formulas yield the displayed integers by sorting the four base marks (eight orders), splitting r at b,v when necessary, and using the monomial simplex integral \(\prod_i(i+\sum_{j\le i} k_j)^{-1}\) on \(\prod_j x_j^{k_j}\). On the shorter masks simply omit absent variables and constraints. Equivalently legal low words give the same exact integers (not possible real upper-continuation profiles). For example the all-low hit faces at p=11 are \((65,147,137),(64,136,137),(50,126,137),(50,120,137)\); at p=13 they are \((62,164,140),(61,144,135),(47,142,140),(47,128,135)\).

## Integrate the three joint debts against the same real caps

Pass to the homogeneous rate-one exponential-gap representation for this actual exterior simplex. All signed fill volumes have degree eight, so the entire uniform simplex expectation differs by one common positive factor. The genuine first \(\xi\) is independent of all later gaps and has shape one, hence each low factor has mean one. Measure high coordinates relative to \(\xi\). Let \(S,T\) be the actual excess cutoff of s,t respectively, each a prefix sum of the same actual post-\(\xi\) gaps. The shape of S is at most five: actual s has the four marked incomparables c,r,t and exactly one of b,u, and every exterior before its first true successor is incomparable to s. The endpoint has the same real gap count. Thus \(E S^2\le30,E S^3\le210,E S^4\le1680\).

- **Mask27:** u,r,t are high with \(0\le u\le r\le t\), and s is high. Fix a true high t. The s lower is either 0 (p=11) or u (p=13). For t<S its exact signed contribution after integrating s is \(6t-3S\) or \(6t-3u-3S\), respectively. Here u≤t, so there is no fake lower clipping; if t≥S, all possible s are earlier than t and this part is nonnegative. At fixed t the true u density after integrating r is proportional to \(m-u\), \(m=\min(t,\text{actual r excess cutoff})\), and is truncated at the actual u cutoff. Its average is at most \(m/3\le t/3\). Hence the signed conditional mean is at least \(5t-3S\), with available (u,r) area at most \(t^2/2\). The full negative payment is at most
\[
\int_0^{3S/5}(3S-5t)t^2/2\,dt=81S^4/3000.
\]
It is also at most \(3S T^3/6\) by discarding all positive s<t income within this same row.

- **Mask31:** r,t are high with \(0\le r\le t\), and s has genuine lower zero. When t<S the integrated centered s-cost is \(20t-11S\); the true r length is at most t. For t≥S all possible s<t and the cost is nonnegative. The full debt is at most
\[
\int_0^{11S/20}(11S-20t)t\,dt=1331S^3/2400.
\]
A second bound obtained by discarding its positive income is \(11 S T^2/2\).

- **Mask63:** independent high t,s begin at zero. The exact signed s integral for t<S is \(45t-7S\); the t≥S part is nonnegative. The entire debt is at most
\[
\int_0^{7S/45}(7S-45t)\,dt=49S^2/90.
\]

- **Mask191:** only s high; exact possible debt at most \(7S\).

In each enlargement only the negative part is extended in its t range. The true cutoff of each mark and the real same-domain s<t income have not been interchanged or modeled as independent Gamma caps.

## Uniform sign, by one actual cap degree only

The all-low and mask127 donors together give at least \(95+76 E T\). When actual T shape ≥2, the total expected debts are bounded by
\[
(81/3000)1680+(1331/2400)210+(49/90)30+35<214<247\le95+76E T.
\]
When T is shape one, the true same-prefix moment \(E[S T^j]=(\operatorname{shape}(S)+j)j!\) if the S prefix is nonempty, and zero otherwise. The first two debts therefore sharpen to 24 and 77. The sum with the other two is \(24+77+49/3+35<153<171\). If T is identically zero, all three high-t debts vanish; only the possible \(7 E S\le35\) remains. Thus every genuine exterior order has a strictly positive signed integral. Summing their actual masses proves (1).

The proof uses one common degree-five s cap and no branch-specific numerical search; the only scalar split is whether the actual t cutoff has zero, one, or at least two post-first gaps. This argument is for the rank geometry stated in the first part; the variants below require separate bounds on the same signed moments.

## Extension to the nine remaining lower-ideal shapes

The following proof has been independently checked under its stated hypotheses. Source coverage is a separate question. This addendum retains the original comparison bank and first-support method of the proved r=5 Q8 arm result, but checks different actual caps and the genuinely free u in t=35.

### Actual scope, original bank, and shared normalization

The true eight-name lower ideal \(a,b,u,v,c,r,s,t\) has complete strict predecessor masks \((0,0,1,1,2,d,p,q)\), with the following actual triples:
\[
(3,11,35),(3,13,35),(3,13,39),(3,13,47),(3,15,35),\quad
(7,7,39),(7,7,47),(7,9,39),(7,13,39).
\]
Maximum incomparability degree is nine. The first actual exterior point in any true exterior order, if any, succeeds at least one of c,r,s. Their actual upward support is \(\{18,32+d,64+p\}\). Every other real continuation is allowed. Then
\[
\Pr(c<v)+\Pr(r<c)+\Pr(s<t)>1
\]
in the original uniform extension law. For a canonical source proof of the first-support hypothesis, a first exterior point missing (c,r,s) also misses (t) because (r<t). Such a point belongs to the true (K=P\setminus U(c)), has a predecessor mask at most 31, and would preempt a marked last point whose mask is at least 35, provided the canonical order ranges over that whole set. This observation does not by itself identify a source row.

Fix a true exterior order. Let \(\xi\) be its first coordinate (endpoint if empty), and call named points before it low. The centered score is \([c<v]+[r<c]+[s<t]-1\). Three mixed low/high supplies are certain: c low/v high, r low/c high, s low/t high. The first-support condition shows every status outside these supplies has c,v low: if c high then either r low by the first support, or s low and t high, or s,t low forcing r low. Thus a,b are also low for every outstanding status. If r is high and s,t high the only cases are J27 and J31 according as u is high or low. If r is low and u low, genuine remaining cases are J63, J191, J255, along with useful donor J127 where s is low and t high. If r is low and u high, possible only for d=3, the four genuine s/t statuses are J59 (both high), J187 (s high/t low), J251 (both low), and automatically nonnegative J123 (s low/t high). In the last cases impose true t/s parents; absent statuses have zero mass.

As for the earlier arm theorem, homogenize the genuine exterior simplex by iid rate-one exponential spacings. Every signed fill volume has degree eight, so the scale factor is one common positive scalar. The independent first gap cancels each low factorial via \(E[\xi^{|J|}/|J|!]=1\). Measure all high coordinates relative to \(\xi\). Actual caps \(U,R,S,T\) of \(u,r,s,t\) are nested prefixes of the **same** post-\(\xi\) gaps. In particular \(R\le T\), and \(U\le S\) when u is an actual parent of s. Write k for the actual shape of T and \(\ell\) for S. The shape of any actual excess cap is at most \(9\) minus the fixed marked incomparables of that name (every exterior before its first successor is a true incomparable). Thus for d=7, \(\ell\le5\); for d=3, \(\ell\le5\) except p=15 where \(\ell\le6\). In the q=35 cases, U shape is at most3 for p=11, at most4 for p=13/15.

### Exact low areas

Below, \(J\) is the mask of low labels. The two common debt rows J27 and J31 have low masses 6 and 20 and low signed counts −3 and −11, omitting only a possible high/high s<t payoff. J59 (only d=3) has mass16 and low signed count−1. J63 has (mass, signed count) \((70,-5)\) for d=3, \((40,-8)\) for d=7. The other needed signed integers are:
\[
\begin{array}{c|rrrrrr}
(d,p,q)&J95&J127&J187&J191&J251&J255\\\hline
3,11,35&12&140&3&16&37&238\\
3,13,35&9&102&3&16&-&146\\
3,13,39&9&102&-&7&-&137\\
3,13,47&9&102&-&-5&-&125\\
3,15,35&9&100&3&16&-&142\\
7,7,39&18&111&-&-2&-&197\\
7,7,47&18&111&-&-8&-&131\\
7,9,39&12&70&-&-2&-&94\\
7,13,39&9&62&-&-2&-&81
\end{array}
\]
J95 is a nonnegative mixed-supply row used only as an additional donor when indicated. To check the low moments, keep actual low a,b,u,v with \(a<u,a<v\) when present. Low r integrates from \(\max(a,b)\) for d=3 or \(\max(b,u)\) for d=7, low c integrates from b, and s,t use their actual full indicated lower maxima. All upper ends are one. In the c<v and r<c readouts, replace c length by \((v-b)_+\) or \(1-\max(b,r)\), respectively (zero when r high and c low). When s,t are low the s<t readout replaces their rectangle length by its true half-plane area: for lower ends \(L,M\), the area is \((1-L)(1-M)-(1-M)^2/2\) if \(L\le M\), else \((1-L)^2/2\). With s low and t high it is the entire mass. With s high it is zero for the low coefficient. Multiply the resulting integrated signed coefficient by \(|J|!\); equivalently use the fixed lower-ideal word recursion \(Z(I)=\sum_{x\text{ maximal in }I}Z(I-x)\), and when appending the last label count each already completed real inverse. These are exact fixed low chamber moments, not finite cutoff sign cases.

### Shared bounds for J31 and J63

In J31, high t follows high r, so for fixed t the true r length is \(\min(R,t)\). High s starts at zero. Its centered t integrand after s is \(20\min(t,S)-11S\). Thus the debt is at most
\[
\int_0^{11S/20}(11S-20t)t\,dt=\frac{1331}{2400}S^3,
\]
and also at most \(11 S T^2/2\). When T shape1 and R nonzero, the actual R prefix equals T. If S nonzero then T≤S, hence the exact expected centered term is \(20 E[T^3]/3-11 E[S T^2]/2=18-11\ell\); that formula bounds debt by37 for \(\ell\le5\), 48 for \(\ell\le6\).

A useful sharper signed bound for larger k comes from the actual prefix case \(R\le T\le S\). Exact J31 before expectation is
\[
-RT^2+\tfrac{11}{2}R^2T-\tfrac{10}{3}R^3-11(S-T)(RT-R^2/2).
\]
Use \(R^3\le R^2T\), set \(p_0=\operatorname{shape}(R)\), and take true same-prefix moments. The result is at least \(A p_0^2+B p_0\), with
\[
A=\tfrac{13}{6}(k+2)+\tfrac{11}{2}(\ell-k),\quad
B=-(k+1)(k+2)+\tfrac{13}{6}(k+2)-11(\ell-k)(k+\tfrac12).
\]
For a bound uniform over \(\ell\le L\) we may substitute \(L\) for \(\ell\) before completing the square, since the actual expression decreases in \(\ell-k\) through a nonnegative r/t area. For k=2 with \(L=5\), \(B^2/(4A)<74\); for k=2,3,4 with \(L=6\) it is, respectively, less than 105,143,141. If S≤T instead, the univariate negative-only debt has \(S\) shape at most k; at k=2 it is less than14. No actual (R,S,T) shape profiles are tested.

J63 integrates \(Z\min(t,S)-mS\) over t, with \((Z,m)=(70,5)\) or \((40,8)\). Its debt is at most \(m^2 S^2/(2Z)\), giving at most \(15/2\) for d=3, and at most24 for d=7 after expectation. If \(\ell\le5\) and d=3, the sharper value is \(75/14\).

### First group: d=7, four true triples

J27 high u,r,t satisfy \(u\le r\le t\). The high s lower is u if u is a true parent, otherwise zero. For \(t<S\) the exact centered s integral is \(6t-3S-3u\) or \(6t-3S\). At fixed t, the true u density after integrating r is proportional to \(\min(R,t)-u\), truncated at the actual u cap. Its mean is at most \(t/3\), and the available area is at most \(t^2/2\). Only on the negative range, extend to obtain debt \(81S^4/3000\), as in the existing arm theorem. The alternate bound by dropping the positive hit is \(S T^3/2\) (for T shape1 it gives at most24). J191 owes at most \(8E S\le40\). The donors J255 and J127 give \(81+62k\). If k≥3, sum the preceding rough debts to get \(<226<267\). At k=1 use \((24,37,24,40)\) to get \(125<143\). At k=2 use \((46,74,24,40)\) to get \(184<205\). At k=0 all high-t debts vanish and \(40<81\). This covers all actual d=7 caps.

### Second group: d=3,p=13 and q=39 or47, two true triples

r and u are truly independent once their low parents are fixed; t now genuinely waits for both. For J27 and \(t<S\), u has genuine upper \(\min(U,t)\), so its mean is at most \(t/2\); r independently has length at most t. The signed s integral is \(6t-3S-3u\), hence conditional mean at least \(9t/2-3S\). Available area at most \(t^2\) gives expected debt at most \(E[2S^4/27]\le124.45\). The alternative crude bound is \(E[S T^3]\le48\) at k=1. In J59 the true r is low and u remains high, so mean u at most \(t/2\) similarly yields \(16t-15u-S\ge17t/2-S\) in mean, with length at most t. Negative-only enlargement gives \(2E[S^3]/867<1\). J191 owes at most25. Thus k≥2 combined debts \(<125+117+6+1+25=274<125+102k\); k=1 combined debts \(<48+77+6+1+25=157<227\), and k=0 only J191 can owe.

### Third group: d=3,p=11,q=35, one true triple

Here u has **no** relation to either high s or t; in J27 its independent excess mass is U. The centered s integral \(6t-3S\) and true r length at most t give debt \(E[U S^3]/8\le157.5\). The inequality uses true Gamma monomial tilts \(E[U S^j]\le(\operatorname{shape}(U)+j)E[S^j]\). In J59 the same free u multiplies the t-integral of \(16t-S\), giving \(E[U S^2]/32<5\). J191 is positive here. Whenever k≥1, these plus J31 and J63 total \(<158+117+6+5=286<238+140k\). At k=0 there is no debt.

### Fourth group: d=3,p=13/15,q=35, two true triples

Here u **is** a true s-predecessor but **is not** a t-predecessor. Keep its actual law and put \(F_U(x)=\int_0^x\min(U,y)\,dy\). This is the common exact (u,s)-area when the upper s end is x. For \(0\le t\le S\), \(F_U(t)\ge(t/S)^2 F_U(S)\), since in the scaled integral \(\min(U,\alpha y)\ge\alpha\min(U,y)\). At \(t>S\) the hit is certain. In J27 the separate true r length is \(\min(R,t)\). Thus the full possible debt is at most
\[
3E\left[F_U(S) S^2 g(T/S)\right],\qquad
g(x)=\int_0^x (1-2y^2)_+y\,dy.
\tag{*}
\]
This uses a common envelope of the signed s<t area, not independent application of two cutoff bounds. J59 has r low and the centered s count improves from 6 to16, so its debt is at most
\[
E\left[F_U(S)\int_0^{S/4}(1-16t^2/S^2)dt\right]\le E[S^3]/12.
\]
It is at most 28, or \(35/2\) when \(\ell\le5\).

To bound (*) both factors \(F_U(S)\) and \(S^2 g(T/S)=\int_0^T(1-2t^2/S^2)_+t\,dt\) are nondecreasing in U and S. On this **negative envelope alone** dominate U,S by the same-prefix shape-4, shape-6 pair if necessary, adding independent rate-one spacings beyond the existing prefix when needed. No such cap substitution is made in a positive score. Using \(g\le1/8\), the exact common Beta moment \(E[F_{U_4}(S_L) S_L^2]\) is 784 for \(L=5\), 1296 for \(L=6\): indeed \(F_U(S)/S^2=\beta-\beta^2/2\), \(\beta=U/S\), and the radial factor is \(E[S^4]\). Thus the crude bounds are 294 or486, respectively.

For k=1,2,3,4 it is useful to retain the actual T prefix. For \(0\le x\le1\), \(g(x)\le x^2/2-x^4/2+x^8/8\). Below \(1/\sqrt2\) the first two terms already equal g; above it \(g=1/8\) and the claimed inequality is equivalent to \((x^2-1)^2(x^4+2x^2-1)\ge0\). After the safe negative-only enlargement \(T\le U_4\le S_6\). Write \((h)_j=h(h+1)\cdots(h+j-1)\). The three needed exact Gamma/Beta readouts are
\[
E[F_{U_4}(S_6)T^2]=33(k)_2,\quad
E[F_{U_4}(S_6)T^4/S_6^2]=(26/55)(k)_4,\quad
E[F_{U_4}(S_6)T^8/S_6^6]=(17/35)(6)_4(k)_8/(6)_8 .
\]
For the first, weighting by T squared raises its prefix shape by2, giving U shape6 and S shape8 and \(E F=6\cdot2+6\cdot7/2=33\). For the last two, the common Dirichlet proportion tilt by \((T/S)^j\) raises the U and S shape parameters by j in the ratio \(U/S\) but leaves the independent original \(E S^4\) radial moment. This gives \(\beta-\beta^2/2\) means \(26/55\) at j=4 and \(17/35\) at j=8. Substituting these exact formulas in the displayed g majorant bounds J27 by less than 83,216,358,465 at k=1,2,3,4. They are four scalar degree values from one elementary envelope, not values of actual named cutoff profiles.

Donors J255 and J127 supply at least \(142+100k\); J191 adds \(16E S=16\ell\). In addition J95 provides \(9E[RT-R^2/2]\), which is at least \(9k\) whenever R is nonzero (true shape between1 and k). If \(\ell\le5\), for k≥3 the rough debts total \(<294+117+18+6=435<442\); k=2 gives \(<216+74+18+6=314<342\), and k=1 gives \(<83+50+18+6=157<242\). If \(\ell=6\), combine J59 and J63 into \(28+7.5=35.5\). For k=1,2,3,4 the total debt is respectively \(<168.5,356.5,536.5,641.5\); donors without J95 are \(338,438,538,638\). For k=4 add J95's 36 when R is nonzero, and otherwise both J27 and J31 are identically empty. For k≥5 the rough debt is \(<486+187+35.5=708.5<738\). At k=0 there is no debt. These bounds close the only new genuine free-u gate.

All branches prove strict positive signed measure for every actual full exterior order, with the same original three fixed comparisons. Thus (1) follows by summing the actual exterior-order volumes. No assumptions are made on sources beyond the exact first-support and lower-ideal gate stated above.
