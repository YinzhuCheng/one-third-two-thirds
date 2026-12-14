# TWO r8: joint original c counts when actual u is early and v late

Keep the original four fixed inverse events \(v<u,c<v,x<w,w<c\) and the true common exterior-word law. This proof handles all actual words in the joint c-early/c-late sector with actual \(B\ge V\), and also handles either leaf cutoff zero for arbitrary true b cutoff. The exact eight-point downset and genuine D9 cap ranks are retained. This is not a full original-key claim.

## The exact joint c proof when B is at least V

The native exact eight masks are (0,0,1,1,2,18,5,5) in order a,b,u,v,c,d,w,x. Fix one genuine exterior word; \(B,C,D,V,W,X\) are its actual post-first-exterior cutoff coordinates. Assume u truly early and v truly late and \(B\ge V>0\), \(B\le C\le D\). The proof signs the one fixed raw score \(3(N(vu)+N(cv)+N(xw)+N(wc))-4Z\), jointly summing whether c is genuinely early or genuinely late, within each original exterior word. It does not borrow any v-early words. References: exact equal-leaf baseline and true B/C transfers in the equal-leaf companion appended below; the [early-u,c and late-v exact formula](D9_TWO_DISTINGUISHERS_R8_EARLY_LEAF_COMMON_MOMENTS_PAPER.md). No source grade.

## Same-law leaf sorting and common reverse polys

At fixed real exterior coordinates and fixed all six other marks, the leaves w,x have the same true lower cutoff u and two allowed upper endpoints. If the actual w cap is the later one, compare the true integral to a *formal* reversed assignment of these upper endpoints (same product volume). On their common square, swapping labels preserves the integral. On the tail strip, write \(L<R\) for the early-cap and late-cap leaf coordinates. In the reversed assignment the two leaf-sensitive hits \(x<w,w<c\) sum to \([L<c]\); in the original longer-w assignment they sum to \(1+[R<c]\ge[L<c]\). The other two hits are unchanged. Thus it suffices to lower-bound the reversed assignment \(W\le X\); the actual signed integrals retain the same measure and no probability law is interchanged.

Write \(T=X-W\ge0\). Restore the actual v length \(V\) after all following formulas (or size-bias by \(V\), whose expected weight is the true rank \(v=h_v\)). The actual c-early contribution, after averaging the true first Gamma gap \(\xi\), is
\[
 E_0=5W^2+32W+89-T(10W+8)+D[3W^2+22W+57-T(6W-2)].
\]
The actual c-late contribution is
\[
 \int_0^C(D-z)\,[P_0(z)+\min(z,B)P_1(z)+f(Q_0+\min(z,B)Q_1)]dz,\quad f=(1-z/V)_+,
\]
where \(q=\min(z,W)\) and
\[
\begin{aligned}
P_0&=5-8W-15W^2/2+(9W+12)q+T(-12W-4+9q),\\
P_1&=1-2W-5W^2/2+(3W+3)q+T(-4W-1+3q),\\
Q_0&=9W^2+24W+30+T(9W+12),\qquad Q_1=3W^2+6W+6+T(3W+3).
\end{aligned}
\]
For clarity, fix \(t=\xi-u\) inside the first gap, with a allowed length \(\xi-t\). For late c at z, b has length \(\xi+\min(z,B)\), d length \(D-z\); the leaf rectangle has mass \((W+t)(X+t)\), x<w area \((W+t)^2/2\) and w<c area \((q+t)(X+t)\). Since \(v<u\) false and \(c<v\) fraction \(f\), insert these ordinary areas in the raw score. The listed coefficients result from the true Gamma integral of \((\xi-t)(1,\xi)t^j\), with \(0\le t\le\xi\). For example its j=0,1,2 moments are \((1,1,2)\) without \(\xi\) and \((3,4,10)\) with it. The early and late formulas have their single common first-gap normalization; no conditioned density is swapped. 

## W=0

Here \(T=X\), \(P_0=5-4T,\ P_1=1-T\). The non-f late terms give lower bound \(-2TD^2-TD^3/6\) by discarding positive terms and using \(\min(z,B)\le z,\ C\le D\). The true f portion contains all \(z\in[0,V]\) since \(V\le B\le C\). Its \(Q_0=12T+30\) contribution is at least \((12T+30)DV/3\), and \(Q_1\)'s term nonnegative. Under the actual V tilt, expectation \(EV\ge2\); positive Gamma association of \(V\) with the nonnegative polynomials D and TD gives \(E[TDV]\ge2E[TD]\) and \(E[DV]\ge2ED\). Therefore the normalized signed lower bound is
\[
89-8ET+77ED+10E[TD]-2E[TD^2]-E[TD^3]/6 .
\]
Within each individual V-gap tilt the true D shape is at most five. The conditional mean of T given D is a nonnegative linear function of D plus a nonnegative constant, since the shared-part proportion is independent of D and the remaining gaps independent. Thus \(E[TD^2]/E[TD]\le7,\ E[TD^3]/E[TD]\le56\) (omit if zero); this persists under mixing. The exact mixed second moment yields \(E[TD]\le6ED\) (mean T≤5 plus overlap≤D shape), while \(ET,ED\le5\). Lower bound \(89-40-3ED\ge34\), strictly positive.

## Positive W and first consider V≤W; low part c≤W

Clip actual B,C to W only for the contribution from the true \(c\le W\) portion, which includes all true c-early inventory. Let \(g\) be the rank of whichever of D and W is smaller. For \(T=0\) use the earlier equal-endpoint note. In that note the pinned score with ranks \(B=C=D=W\) at \(v=1\) is
\[
 f(g)=(2808+2688g+296g^2-146g^3-29g^4-g^5)/6,
\]
with values 936,1284,1167,84 at integer g=1,2,3,4; concavity on \([1,4]\) gives a strict bound. For all pinned variants below, normalize after restoring the true V factor. Given the inner radial sum (\(\min(D,W)\)) and all farther true blocks, the only V-dependent terms are the true f hits, pointwise increasing with V in the expression divided by V. Under V size bias the inner proportion V/radial is Beta\((v+1,g-v)\), stochastically increasing with v, and the conditional V mass is \(v/g\) times radial. Thus the pinned signed lower bounds may be calculated at \(v=1\) and multiplied by the true \(v\).

**D≤W and T nonzero.** Extend the true B to C, then extend diagonal B=C to D exactly as in the equal-head note. All added c slots lie past V. Their \(P_1\) or \(P_0+zP_1\) signs only decrease when W increases from D (the derivatives at f=0 are \(-5W-2+3z\) and \(-15W-8+9z+z(-5W-2+3z)\), negative for \(z\le D\le W\)), and each T increment is negative (its coefficients \(-12W-4+9z,-4W-1+3z\)). Thus these comparisons lower the signed numerator, even for T>0. At pinned B=C=D, the equal-leaf contribution at \(v=1\) is \(f(g)+e a(g)+e(e+1)b(g)\), where \(e=h_w-g\), \(12a=1488+854g-389g^2-146g^3-7g^4,\ 12b=120-10g-75g^2-5g^3\) (earlier equal-head proof). The additional T coefficient is bounded below (drop the positive true f terms) by
\[
 K=-10W-8-(6W-2)D-(6W+2)D^2+(8-4W)D^3/6+D^4/4 .
\]
Indeed extend the non-f negative T contribution to D and use \(\min(z,B)\le z\). Under V tilt, \(D\) has shape \(g+1\), \(W=D+\Gamma(e)\); T is independent of both. Means of K for g=1,2,3 are respectively \(-234-74e,-558-140e,-1110\) (g3 forces e0 since T nonzero). Multiply by \(ET\le4-g-e\): the two affine losses times \((4-g-e)\) decrease as e increases, hence largest adverse bills are 702,1116,1110. The corresponding equal-leaf pinned bounds are ≥936,1274,1167. The low sign is strict. 

**D≥W and T nonzero.** Write \(Y=D-W\), with T,Y actual possibly overlapping blocks of shapes \(t_0,y\) supported after W. The equal-W B→C then diagonal C→W comparisons cost at most \(20v\,EY\) by the earlier note (the two possible \(j=3\) errors are disjoint); reverse T coefficients in all added late slots after V are negative, so cannot increase this bill. At pinned B=C=W, before restoring V the ξ-integral is affine in each of T,Y. At \(v=1\), after W and V integration, the four coefficients (constant, Y, T, TY) are
\[
\begin{array}{c|rrrr}
g=h_w & 1\text{ term}&Y&T&TY\\
1&936&318&-102&-36\\
2&1284&318&-324&-118\\
3&1167&213&-750&-240 .
\end{array}
\]
These four moment formulas come by the single identity \(E[V^kW^j]=(1)_k(g+k)_j\), not by testing the signs of cap profiles. Specifically the T base polynomial (before its positive f correction) is \(-8-8W-8W^2-14W^3/3-5W^4/12\), the TY base \(2-10W-8W^2-W^3\); add respectively
\[
 Q'_0(WV/2-V^2/6)+Q'_1(WV^2/6-V^3/12),\quad Q'_0 V/2+Q'_1 V^2/6,
\]
with \(Q'_0=9W+12,\ Q'_1=3W+3\), and then multiply by V. Constant and Y coefficients are those from the pinned note. Crucially \(E[TY]=t_0 y+m\) with true overlap shape \(m\le\min(t_0,y)\). For g1, \(t_0,y\le3\) yields ≥\(936-306+y(298-108-36)\ge630\). For g2, \(t_0,y\le2\) yields ≥\(1284-648+y(298-236-118)\ge524\). For g3, \(t_0=1,y\le1,m\le y\), and at worst \(1167-750+193-480=130\). The inequalities remain true if T=0 (keep the same conservative bounds when g≤3); if g4 then T=0 and no further high c slots.

## Actual c>W tail when V≤W

Only \(D>W\) matters. At each actual late c slot \(j>h_w\), the true Gamma split gives left after-W block of shape \(\alpha=j-h_w\), true right d-length S of shape \(\beta=h_d-j+1\), and farther block through rank four. Here f=0 and the two coefficients above are
\[
 P_0=\tfrac32W^2+4W+5-T(3W+4),\qquad
 P_1=\tfrac12 W^2+W+1-T(W+1).
\]
Split \(\min(z,B)=B_0+M\) into a W-side allowed b part \(B_0\le W\) and real after-W part \(0\le M\le\text{left block}\). Enlarge T in these negative slope terms to every true gap after W through rank four, including both pieces of the split. Its total shape is \(5-h_w\); under the true right-length S tilt increase by 1, and under an extra after-W b tilt by one more. W has shape \(h_w+1\) under the V factor, and \(h_w+2\) with V and W-side b factor (Dirichlet homogeneity, also \(E[VB_0]/v\le h_w+1\)). Thus for w2 the normalized lower bounds on P0/W-side P1/after-side P1 are \(-17,-5,-10\), respectively: debt per actual c slot ≤\(v\beta(32+10\alpha)\), at worst \(136v\) total. For w1 they are \(-28,-10,-12\): at worst \(408v\) total using \(\beta\le5-j\). For w3 only j4 is possible, P0≥3 and W-side P1≥3. If the b cap reaches beyond W, B0 is the full W and contributes at least \(12v\), while the sole after-W P1 contribution is at worst \(-5v\). Otherwise there is no after-W b factor. This tail is therefore nonnegative at w3. All other tail debts are strictly paid by the low reserves 524v or 630v respectively.

## V>W>0 (still B≥V)

Here \(w=h_w=1,2\). Put \(R=V-W\), true shape \(r=v-w\) in the after-W gap block, and \(Y=D-W\) with \(y\ge r\). The true c≤W portion is pinned B=C=W automatically (\(B\ge V\)). V≥W makes the *true raw* score affine in V there: evaluate at \(V'=W\), then add R times the exact slope (do not sum a second copy of early c). The V′=W low reserves above are \(630w\) for w1 and \(524w\) for w2. Integrating f's linear numerator before c gives the slope, polynomial in W with coefficients for \(1,Y,T,TY\):
\[
\begin{aligned}
s_0&=W^5/3+19W^4/6+85W^3/6+89W^2/2+89W+89,\\
s_Y&=5W^4/4+9W^3+57W^2/2+57W+57,\\
s_T&=W^4/12+W^3/3-2W^2-8W-8,\\
s_{TY}&=W^3/2+5W^2/2+2W+2.
\end{aligned}
\]
For instance add the true f=1 slope \(Q_0(W^2/2+WY)+Q_1(W^3/6+W^2Y/2)\) to the f=0 coefficients already evaluated. W is independent of the actual R,Y,T blocks. For w1 its untilted means \(Es_0=468,\ Es_Y=255,\ Es_T=-16\), plus \(Es_{TY}>0\). Hence extra low ≥\(404r+255ry\) by \(E[RT]\le4r,\ E[RY]\ge ry\), at least 659 for r1 or 1828 for r2. For w2, \(Es_T=-18,\ Es_0\ge89\), \(E[RT]\le3r\), so the extra low term is positive.

For c>W, ignore f≥0 for a lower bound and split its actual V factor \(W+R\). The W part has the earlier tail bound \(408w\) at w1 or \(136w\) at w2. For the R part use the same γ split. Enlarge T only in negative slope terms as before; its shape ≤\(7-w\) under R and d-length S factors and ≤\(8-w\) under an after-W b factor as well. W now has untouched shape w, or w+1 under a W-side b factor. Since the after-W b-part lies to the left of c, it is disjoint from S; under the combined RS tilt its mean is ≤\(\alpha+1\) (only the R factor can add a left-gap unit). At w1 the normalized P0, W-side P1 and after-side P1 bounds are −30,−12,−11 respectively, with W-side b mean at most 1; hence debt ≤\(E[RS](53+11\alpha)\). At w2 the bounds −28,−10,−12, W-side b mean≤2, give \(E[RS](60+12\alpha)\).

If the actual c rank \(j\le v\), the R block includes the split. For \(r=1\) this means \(j=v\), so at most one S atom (the immediate right piece) overlaps R and \(E[RS]\le2\beta+1\). For \(r=2\) the overlap can contain more than one atom, but always has shape at most \(\beta\); thus \(E[RS]\le(r+2)\beta=4\beta\). If \(j>v\), R lies entirely before c, giving \(r\beta\) exactly. At w1 r1, slots j=2,3,4 respectively give debt at most \(448,150,86\), total 684. At w1 r2 one may bound \(E[RS]\le4\beta\) in j2,3 and by 2 in j4, giving total 1540. At w2 r1, j3 and j4 give at most 432 and 84. These simultaneous crude debt budgets are paid by the distinct appropriate low piece: \(630+659>408+684\), \(630+1828>408+1540\), \(1048>272+516\), respectively. This completes arbitrary V given B≥V.

## Boundary

The result signs the joint u-early/v-late proof whenever actual \(B\ge V\), for both outside leaf cutoff orders. The \(B<V\) geometry remains unproved by this note. It is not legitimate to sign only actual c-late: the same held tape has true narrow examples of negative raw original signal, including the fully closed masks (0,0,1,1,2,18,5,5,5,269,799,1823,4095), width5/D9, where c-late/v-late is −1134 and c-early/v-late +1974. All charges above use these two genuine c regions and never a v-early count.


## W=0 refinement beyond B≥V

For a genuinely zero shorter cutoff the W=0 proof needs \(C≥V\), not \(B≥V\): the part using the full true f support on \(0\le z\le V\) only uses its \(Q_0\) term, independent of B. All other dependence on B was bounded by \(\min(z,B)\le z\). If \(C<V\), then \(f\ge1-z/C\) on the whole true late c range. Its mean under the decreasing density \(D-z\) is at least 1/2. Under density \((D-z)\min(z,B)\) it is at least 1/3, since the ratio of this density to \(z\) decreases, so it is stochastically no larger than the density proportional to \(z\) on \([0,C]\); if \(B=0\) this second contribution is absent. Thus the true nonnegative f terms cover the deficits of both \(P_0=5-4T\) and \(P_1=1-T\) separately: \(Q_0/2=6T+15\), \(Q_1/3=T+2\). The strict residual is the early c term, whose expectation under actual V tilt is at least \(89-8ET\ge49\), plus a nonnegative D term. The exact leaf swap imports this to either leaf of cutoff zero. This refinement signs the whole shorter-zero branch even for \(B<V\); positive shorter cutoff with \(B<V\) remains separate.

## Companion: the genuine equal-leaf endpoint calculation

The native eight named marks have complete D-masks (0,0,1,1,2,18,5,5) in order \(a,b,u,v,c,d,w,x\). Fix the genuine exterior word and use the four original reverse comparisons \(v<u,c<v,x<w,w<c\), with unnormalized score \(3\sum N-4Z\). This note treats true \(u\) early and \(v\) late, summing *both* actual c locations. Write \(\xi\) for the first exterior gap and \(B,C,D,V,W,X\) for the actual cutoffs from that first exterior point onward. In this proof \(W=X=D\), and the true nested endpoints obey \(V\le B\le C\le W\); all are partial positive-gap sums (true \(v\) late requires positive \(V\)). No independent replacement of their law is made.

## True shared exact formula

Put \(t=\xi-u\) measured from the left boundary of the first positive gap, so \(u\) leaves a true early length \(t\) for its two children. Early \(a\) has interval length \(\xi-t\). For late \(c=z\ge0\) measured from the first exterior point, \(b\) has interval length \(\xi+\min(z,B)\), and \(d\) has interval length \(W-z\). Conditional on \(u,c\), the true leaf lengths are \(W+t,X+t\); in this equal case the \(x<w\) hit mass is half their product and the \(w<c\) hit is \((\min(z,W)+t)(W+t)\). The v indicator \(c<v\) has fraction \(f=(1-z/V)_+\), and \(v<u\) is false. After exact Gamma integration of \(\xi\), with each actual \((\xi-t)t^k\) polynomial integrated first in \(t\in[0,\xi]\), the late score divided by the common true factor \(V\) is
\[
\int_0^C (W-z)\{P_0(z)+\min(z,B)P_1(z)+f[Q_0+\min(z,B)Q_1]\}\,dz
\]
where
\[
\begin{aligned}
P_0(z)&=5-8W-15W^2/2+(9W+12)z,\\
P_1(z)&=1-2W-5W^2/2+(3W+3)z,\\
Q_0&=9W^2+24W+30,\quad Q_1=3W^2+6W+6 .
\end{aligned}
\]
This counts chronological placements in each shared gap without lost orders by volume decomposition. The genuine c-early term under the same actual normalization \(V\) is \(5W^2+32W+89+W(3W^2+22W+57)\) (the root's c-early exact integral; includes both true d windows; no \(B,C\) dependence). The exact score is the Gamma expectation after restoring \(V\).

## Exact true-gap monotonic estimates, no cap scan

First extend \(B\) to \(C\) in the formula, leaving all other endpoints. Its increment is \((z-B)P_1(z)\) precisely on \(z\in(B,C)\), with \(f=0\) there since \(B\ge V\); the early term is unchanged. Treat each truly added gap independently. For actual late c slot \(j>h_b\), the original unit exponential gap \(j\) splits into pieces on either side of c; the exact Gamma integral uses two rate-one exponential pieces (Jacobian 1). Then \(z\) and \(S=W-z\) are independent gamma sums with shapes \(j\) and \(K=h_w-j+1\). Conditional on \(z\), the factor \(V(z-B)\) is a positive scalar times \(z^2\) by Dirichlet scaling on those pre-c pieces (in fact the two named supports are disjoint). Thus the two genuine factors \(V,z-B\) give \(J=j+2\le6\); the true \(d\)-length factor \(S\) increments \(K\) to \(K+1\). At \(W=z+S\) one has
\[
P_1(z)=\tfrac12z^2+z+1-2zS-\tfrac52S^2-2S.
\]
The normalized mean is maximized by lowering \(K\) to 1 (all \(S\)-terms are negative); at that shape it is \(J^2/2-5J/2-18<0\) for \(1\le J\le6\). Thus the signed extension cannot improve the score.

Now \(B=C\); extend their common endpoint to \(W\). Existing c terms are exactly unmodified because \(\min(z,B)=z\) in all allowed c slots. Each newly included genuine \(j>h_c\ge h_v\) has \(f=0\), \(b\)-factor as in the diagonal formula, and true \(V\)- and \(S\)-weight. Under these weights the two shapes are \(J=j+1\le5\) and \(K+1\ge2\). At \(W=z+S\),
\[
 P_0(z)+zP_1(z)
 =\tfrac12z^3+\tfrac52z^2+5z+5-S(2z^2+8z+8)-S^2(5z/2+15/2).
\]
Again maximize at \(K=1\); the result is \((J^3-53J-112)/2<0\) for \(J\le5\). Thus this extension also worsens the same original signed integral. These are comparisons of signed numerators; no artificial enlarged cutoff is treated as a new actual probability law.

## Pinned true equality lower bound

At \(B=C=D=W=X\) integrate the late formula up to \(W\); only \(0\le z\le V\) contributes the \(f\) term. Adding the early contribution, the exact score divided by \(V\) is
\[
H=-W^5/6-7W^4/3+7W^3/6+59W^2/2+89W+89
+Q_0(WV/2-V^2/6)+Q_1(WV^2/6-V^3/12).
\]
For fixed \(W\), both \(V\)-sensitive bracket terms increase on \([0,W]\). Write \(g=h_w\) and \(v=h_v\). Conditional on \(W\), \(\mathbb E[V|W]=(v/g)W\); size-biasing by the true \(V\) gives Beta\((v+1,g-v)\) for \(V/W\), stochastically increasing with \(v\) at fixed \(g\), with \(V/W=1\) when \(v=g\). Therefore \(\mathbb E[VH]/v\) is at least its value at \(v=1\). The exact formula \(\mathbb E[V^kW^j]=(v)_k(g+k)_j\) gives at \(v=1\)
\[
 \frac{2808+2688g+296g^2-146g^3-29g^4-g^5}{6}.
\]
This polynomial is concave on \([1,4]\) (the numerator's second derivative is \(592-876g-348g^2-20g^3<0\)) and has endpoint values \(936,84\). This completes the advertised equal-head subfamily. It does not prove separate positivity of the late-c sector.

## Exact obstructions to isolated accounting

Real D9 width-five complete masks with names \(a,b,u,v,c,d,w,x,e_1,\ldots,e_5\):
* \((0,0,1,1,2,18,5,5,5,269,799,1823,4095)\), cap vector \((0,2,0,1,2,4,4,4)\). u is genuinely forced early. For \(c,v\) both late the true tuple \((Z,N_{vu},N_{cv},N_{xw},N_{wc})=(4788,0,1620,2394,1992)\) gives \(-1134\). With c still late but v genuinely early score \(+660\) leaves \(-474\), so that donor alone cannot work. Disjoint c-early/v-late contributes \(+1974\), giving \(+840\) in u-early/v-late union.
* Tight equality case \((0,0,1,1,2,18,5,5,5,269,781,1805,4095)\) with caps \((0,4,0,1,4,4,4,4)\) gives \(-1890\) plus \(1974\), net \(84\).
* True reverse unequal case \((0,0,1,1,2,18,5,5,5,269,781,1887,4095)\), caps \((0,3,0,1,3,4,3,4)\), gives \(-1196+1346=150\).

These are failures of local signed lower bounds, not balance or majority-reference counterexamples. The equal-head proof does not cover h_b<h_v, unequal leaves, or D≠W. For the last unequal ordered side there is the additional exact per-coordinate identity before integrating ξ: at \(W\ge X\), relative to the equal smaller cap \(W=X\), the late-c signed leaf difference divided by V is
\[
 (X+t)\{(3f-1)(W-X)+3(\min(z,W)-\min(z,X))\}.
\]
For c genuinely early it is \(2(W-X)(X+t)\) because \(f=1\) and the w<c area is independent of the late cap. No funds are allocated from both-early v,u.


## Extension: D≥W, C may exceed W, V≤B and V≤W

For \(C>W\), the \(z>W\) slots are positive since \(w<c\) holds and \(x<w\) has probability \(1/2\), so discard those signed terms. Clip \(B\) to \(W\) if needed because it enters only \(\min(z,B)\) in remaining terms; the early term did not depend on \(B\). Now \(V\le B\le C\le W\). Split \(D=W+Y\) in the true interval factor, with \(Y\) independent of the original cutoffs through \(W\). The above argument applies to the coefficient at \(Y=0\). If \(Y>0\), the true \(g=h_w\le3\).

In the \(Y\)-coefficient, the added \(c\) slots now have no \(S\) size bias. On extending a diagonal \(B=C\) to \(W\), \(J=j+1\le4,K\ge1\), and the upper bound at \(K=1\) on the normalized mean is \(J^3/2+2J^2-13J/2-18\). It is nonpositive for integer \(J\le3\), and at \(J=4\) it is 20; the only positive error for this comparison is a truly added \(j=3\) slot, of weight \(v=h_v\). In the \(B\to C\) comparison \(J=j+2\le5\); the upper bound at \(K=1\) is \((J^2-J)/2-6\), nonpositive at \(J\le4\), and only at \(j=3\) is it 4. The already calculated factor \(\mathbb E[V(z-B)]=v(j-h_b)\) is at most \(2v\), so its possible adverse comparison is at most \(8v\). These two \(j=3\) errors cannot both occur: actual \(c\)'s cap already allows that gap for the first-\(B\) extension, or it does not for the diagonal extension. Therefore at most \(20v\) is lost in comparing the coefficient to its pinned \(B=C=W\) version.

At the pinned point its exact expression divided by \(V\) is
\[
 -W^4/4-3W^3+3W^2/2+27W+57+Q_0 V/2+Q_1V^2/6 .
\]
The \(V\) terms increase on the true inner interval and the same conditional V-size-bias reduces normalized positivity to \(v=1\). At \(v=1\) the expectation after restoring \(V\) is \(255+82g-53g^2/4-11g^3/2-g^4/4\), concave on \([1,3]\) with endpoint values 318 and 213. The entire \(Y\)-coefficient remains positive after the \(20v\) deduction. This extension avoids any \(D<W\) claim.

## Extension: D<W with V≤B≤C≤D

Put \(H=D\), \(T=W-H\); \(T\) is a true independent Gamma block. In B→C and diagonal C→H, all added slots are past \(V\), and \(z≤H\). Both \(P_1\) and \(P_0+zP_1\) decrease with \(W\) at such z:
\[
\partial_W P_1=-5W-2+3z<0,\qquad
\partial_W(P_0+zP_1)=-15W-8+9z+z(-5W-2+3z)<0.
\]
The already proved slotwise negative extension bounds for virtual \(W=H\) therefore hold for actual \(W>H\), with the same true \(d\)-length \(H-z\). At pinned \(B=C=D=H\), the late density enters the polynomial exactly as in the previous pinned formula but with \(H\) replacing \(W\) in the two brackets \(WV/2-V^2/6,\ WV^2/6-V^3/12\) and in the coefficients from integrating the late \(P\) portions only. More explicitly, writing \(P_0=a_0+s_0z,\ P_1=a_1+s_1z\) with their original true \(W\) coefficients, the combined early and late score divided by \(V\) is
\[
 5W^2+32W+89+H(3W^2+22W+57)+a_0H^2/2+(s_0+a_1)H^3/6+s_1H^4/12
 +Q_0(HV/2-V^2/6)+Q_1(HV^2/6-V^3/12).
\]
Monotonicity in the actual V-sensitive terms, conditional on H and T, again reduces normalized sign to rank \(v=1\). Put \(g=h_d,\ e=h_w-h_d\); here \(g+e≤4\). Using \(W=H+T\), \(E[T]=e,E[T^2]=e(e+1)\), and \(E[V^kH^j]=(v)_k(g+k)_j\), expansion gives \(f(g)+e\,a(g)+e(e+1)b(g)\), where \(f(g)\) is the earlier pinned score and
\[
12a(g)=1488+854g-389g^2-146g^3-7g^4,\qquad
12b(g)=120-10g-75g^2-5g^3.
\]
Both a and b decrease for \(g≥1\) (differentiate; \(a'(1)<0\) and its derivative decreases). For \(e=1\), \(g≤3\) so the perturbation is at least \(-330-2\cdot60=-450\). For \(e≥2\), \(g≤2\) so it is at least \(30e-20e(e+1)≥-150\) as \(e≤3\). Concavity gives \(f(g)≥936\) on \([1,3]\); thus strict positivity.

Combined honest scope of the equal-leaf note and both extensions: \(W=X,\ V≤\min(B,W)\), actual \(B≤C≤D\) otherwise arbitrary. The remaining geometry in u-early/v-late includes B<V, V>W, and genuinely unequal W,X; separate isolated c-late positivity in those remaining regions was neither assumed nor needed for any signed result above.

**Independent review.** The exact true c splits and Gamma factor tilts, the ordered-to-reverse comparison, the cutoff extensions, and the signed budgets were independently checked. The maximal two-overlap (R,S) case uses covariance bounded by the entire true d-length shape, rather than an artificial independence assumption. No source-grade change.
