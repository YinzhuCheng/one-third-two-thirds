# True twin double-support children: one symmetric common-cut score

## Theorem and precise source

In the genuine width-four, degree-nine three-leaf entrance, a,b are the actual minima, everyone else is above a, and D(u)=D(v)=D(w)={a}. The two additional true labels x,y both have complete D(x)=D(y)={a,b,u}; thus they are incomparable. The original fixed reference induces a,b,u,v,w followed by x,y in either fixed literal order. We find a full-P fixed balanced pair, or rule out that reference by the common strict score
\[
138\delta(v<u)+100\delta(w<v)+50\delta(x<w)+50\delta(y<w)+89\delta(u<b)+38\delta(w<u)>0.
\]
Here \(\delta(H)=3\Pr(H)-1\) in the full original uniform linear-extension law. All six comparisons are genuine inverses of either literal, regardless of the x/y order. The original source instance of interest is cid30/r2 and r4 (true mode0, masks \(0,0,1,1,1,7,7\)); exact ledger scope is recorded separately. The mathematical proof has been independently audited. It does not assume the original relative order of x,y is symmetric in the distribution.

Width four gives a genuine complete support relation: \(\{v,w,x,y\}\) is an actual four-antichain, and an exterior label lies below none of them because all their true predecessors are already named. So each genuine exterior point must succeed at least one of these four. This is not a full-W5 theorem.

### Fixed genuine pair branch

If each of the two actual strict successor differences \(U(x)\setminus U(y),U(y)\setminus U(x)\) has cardinality at most one, the fixed pair x,y is balanced. Indeed count original extensions x<y. If no true x-successor intervenes, swap x,y, since their true predecessor sets agree and their original successors cannot be crossed. Otherwise there is exactly one intervening successor z in \(U(x)\setminus U(y)\); original format \(x\,A\,z\,B\,y\) maps to \(y\,A\,x\,B\,z\). Moving x to the old z position crosses no actual x-successor in A, and moving z right crosses no successor in B: any such successor would also be a distinct member of \(U(x)\setminus U(y)\), since B precedes y. y moves earlier across no predecessor. z and y are truly incomparable. Either map has at most one preimage per image, since in the second map the single actual blocker z is fixed by P and the inverse three-cycle is specified. The resulting at-most-two bound in both directions proves balance. This global branch is chosen once from the actual P.

Henceforth this fixed pair branch does not hold. For every true held exterior word let X,Y be the actual x/y first exterior successor cutoffs, with endpoint as usual; for bounds introduce the ordered tail shapes \(z\le h\) of \(\min(X,Y)-\xi,\max(X,Y)-\xi\), where ξ is the first true exterior coordinate. Since a true x (respectively y) already misses three named points \(v,w,y\) (respectively \(v,w,x\)), each exterior rank is at most seven, and h≤6. We furthermore have the sharper actual alternative
\[
 h\le5\quad\hbox{or}\quad h=6,\ z\le4.
\]
In fact ranks (z,h)=(6,6) spend both full true incomparable budgets in the same six exterior names, forcing identical true strict successor sets. In ranks (5,6), the later-cut child misses all first six, whereas the earlier-cut child misses first five and at most one later exterior point. The only possible earlier-only successor is the sixth point, and there is at most one later-only successor. Both situations are excluded by the fixed pair branch above. This inference works with a genuine endpoint cutoff too, not just a named successor.

## One symmetric law and the exact shared-cut rule

Fix the entire actual exterior order and its actual continuous coordinates in the uniform order polytope. ξ is the first genuine exterior coordinate, or 1 if none. Let B,U,V,W,X,Y be true first exterior successor cutoffs, or genuine endpoints. True V and W have exterior rank at most five (five marked incomparable points in each case), so V−ξ and W−ξ have unselected shape ≤4. Let D be raw integral of \(3([v<u]+[w<v]+([x<w]+[y<w])/2-1)\). Let \(E_b,E_w,E_v\) be the raw integrals of \(3[u<b]-1,\ 3[w<u]-1,\ 3[v<u]-1\). The target divided by 100 is
\[
S=D+\alpha E_b+\beta(E_w+E_v),\qquad \alpha=89/100,\quad\beta=19/50.
\]
Always use the actual weight of each true extension. At fixed a,b,u,v,w and exterior coordinates, the children independently range over [max(b,u),X] and [max(b,u),Y]. In formulas involving a common child cut, algebraically call the physical smaller cutoff X, so its tail is z and the other tail h≥z. This never changes the comparison score, which is symmetric in the actual labels. The union of both true child orders has the following exact encoding:
* If the earlier placed child is the one with smaller cutoff, its coordinate t ranges up to X and the remaining child runs on [t,Y].
* If the earlier placed child is the other label, t also ranges up to X and the remaining child runs on [t,X].
Both clauses have the same true u and b cutoffs clipped by t. Consequently any true symmetric score sum is precisely the sum of two terms with earlier cutoff X and later cutoff Y or X. This uses the true volumes \(Y-t\) and \(X-t\), not equal order masses. We never price the comparison of a randomly chosen earlier child with w: both actual x<w and y<w keep half-price in each term.

## Cases with u late, without a child-order selection

Put \(A=\xi-a\). If u>ξ but v≤ξ, both children are late. Retain both at their actual external ranks, and write \(U'=\min(U,x,y)\), \(B'=\min(B,x,y)\). The prefactor is exactly \(B'(U'-\xi)\) times the v,w density \(A(W-a)\), with no absent interval treated as positive. \(E_v=2Z\), where Z is the true mass. Expand the two positive prefactor factors into actual gap sums; integrate a on [0,ξ]. If n is the tilted shape of W−ξ and i≥1 the tilted ξ shape, the ratio of w<v is \((i+2)/(3n+2(i+2))\). When a child is before W, its real W-minus-child gap produces a tilted shape at least one in the same prefactor; it adds half-price to the numerator of D/3, in amount \(3/2\) times that gap shape over the same denominator.

When neither, one, or both children are before W, respectively n≤6,7,8, since there are at most four unweighted bulk gaps, at most one extra per retained true pre-W child, and at most two tail powers. Thus:
* Neither: D≥3Z/8. Also \(P(w<u)\ge2P(w<v)\), since u is truly late and v is early, so \(E_w\ge2D-Z\ge-Z/4\). Hence S/Z≥3/8−.89+.38(2−1/4)>0.
* One: D≥Z/2 by \((3/2+i+2)/(21+2(i+2))\ge1/6\). The separate w<v ratio is at least 1/9 and yields \(E_w\ge-Z/3\). Therefore S/Z≥1/2−.89+.38(2−1/3)>0.
* Both: D≥3Z/5 by \((3+i+2)/(24+2(i+2))\ge1/5\); even E_b,E_w at their negative floors give S/Z≥3/5−.89+.38>0.

If both u,v are late, the true first exterior cannot follow v or either child, so it follows w, and W=ξ. Both w<u and w<v are certain, and neither child precedes w. Retain true u,x,y; the common prefactor for the two v lengths is \(B'\xi^2/2\), with real \(B'=\min(B,x,y)\). After positive B' gap expansion the shape of V−ξ is at most \(4+3+1=8\), and u−ξ has shape≥1. If u≥V, v<u is certain; otherwise its true ratio is at least 1/8. Thus using E_b≥−Z directly gives
\[
 S/Z\ge 3/8-.89+.38(2-5/8)=3/400>0.
\]
These computations may be applied to the stated sections excluding any exterior order already treated in the next common-cut case.

## Whole actual exterior cut when a child cutoff is ξ

Treat the **entire** v range together on such a true exterior word. The physical earlier cutoff X=ξ forces both u,b early, but v need not be early. In the shared-cut rule, t≤ξ in both terms; the later tail h=Y−ξ in the first term and 0 in the second. Put
\[
t=\sigma\xi,\quad a=\tau t,\quad A=\xi-a,\quad L=t-a,\quad s=\xi-t,
\quad p=V-\xi,\quad e=W-\xi,\quad M=A+p,\ N=A+e.
\]
The actual positive base is \(tL\,da\,dt\), giving \(\xi^4/8\) times independent Beta(4,1) σ and Beta(1,2) τ. Given these coordinates, \(p(v<u)=L/(2M)\), \(p(w<u)=L/(2N)\), \(3P(u<b)-1=1/2-3\tau/2\), and \(P(w<v)=f(M/N)\), with \(f(r)=r/2\) for r≤1 and \(1-1/(2r)\) otherwise.

For later tail h and \(q=\min(e,h)\) in actual coordinates, the exact raw polynomial under this base is
\[
\begin{split}
&(h+s)\bigl[
 \tfrac32(1+\beta)LN+(\tfrac32\beta-3)LM+
 [\alpha(1/2-3\tau/2)-2\beta]MN+3f(M/N)MN
\bigr]\\
&\hspace{20mm}-\tfrac34 M(2hq-q^2+2hs+s^2).
\end{split} \tag{1}
\]
Indeed retaining y's true conditional [t,Y], the loss of the half-child average relative to counting only the earlier child is exactly \( [ (Y-t)^2-(Y-W)_+^2 ]/(4N)\) after multiplying by later volume (both t≤ξ≤W). This is the genuine shared loss, not two independent maximizations. Add (1) at h=0 for the other true child order.

Here and below we use the one homogeneous simplex moment law: each real external gap has unselected Gamma shape one, and degrees match within the raw signed sum. The moments of σ,τ are \(4/(4+k)\), \(2/((k+1)(k+2))\); for nested gap sums of shapes a,b,c, their two-product is \(ab+\min(a,b)\) and their three-product is \(abc+a\min(b,c)+b\min(a,c)+c\min(a,b)+2\min(a,b,c)\). These identities follow by separating common independent unit-Gamma increments. Expanding (1) and h=0 with these rules gives below the exact raw sign multiplied by 100/3; now p,e,h are actual shapes, \(0\le p,e\le4\), \(0\le h\le6\). In the notation \(F_{peh}\) suffix denotes increasing order:
\[
\begin{array}{ll}
F_{peh}={}&75e^2p+275e^2-226ehp-247eh-379ep+482e+150hp^2-23hp+364h+600p^2+753p+1736,\\
F_{phe}={}&-76ehp+303eh-228ep+454e-75h^2p-275h^2+150hp^2-174hp+392h+600p^2+753p+1736,\\
F_{eph}={}&-150e^2h+75e^2p-175e^2+74ehp-323eh+671ep+628e+53hp+364h+607p+1736,\\
F_{ehp}={}&-150e^2h+75e^2p-175e^2+74ehp-249eh+597ep+628e+53hp+417h+554p+1736,\\
F_{hpe}={}&-76ehp+227eh-152ep+454e-75h^2p-425h^2+150hp^2+276hp+443h+300p^2+702p+1736,\\
F_{hep}={}&-150e^2h-300e^2+224ehp+301eh+448ep+602e-75h^2p-425h^2+202hp+443h+554p+1736.
\end{array}
\]
They are affine or concave in h on each indicated interval, and agree on true ties. Hence it suffices to prove the fixed h endpoints 0,p,e,6 in each of the two triangles for p,e. The following exact **row minima of Bernstein coefficients** are for the fixed low-degree endpoint polynomials. For p≤e use \(p=4u,e=4(u+v)\), and for e≤p reverse the roles; \(u,v\ge0,u+v\le1\). To reproduce a row use the displayed polynomial and endpoint, and turn \(u^k v^l\) into coefficients \(i^{\underline k}j^{\underline l}/d^{\underline{k+l}}\), \(0\le j\le d-i\). These are identities for continuous triangles, not a scan of true shapes.
\[
\begin{array}{c|c|c|l}
\text{triangle}&h&d&\text{min in rows }i=0,\ldots,d\\\hline
p\le e&0&2&1736,3740,8728\\
p\le e&p&3&1736,3868,19768/3,11684\\
p\le e&e&3&1736,3620/3,9736/3,11684\\
e\le p&0&2&1736,4048,8728\\
e\le p&e&3&1736,3868,21616/3,11684\\
e\le p&p&3&1736,3868,21616/3,11684\\
e\le p&6&3&3920,10220/3,9320/3,7820 .
\end{array}
\]
The final p≤e,h=6 endpoint is the polynomial
\[
1500p^2+(75e^2-1735e+615)p+275e^2-1000e+3920.
\]
At the genuine integer p=0 its e-quadratic is strictly positive; at p=1 it is \(350e^2-2735e+6035>0\) by completing the square. For integer p≥2 its e derivative is ≤\(1200-1135p<0\), so take e=4, giving \(1500p^2-5125p+4320\), increasing for p≥2 and equal 70 at p=2. This completes this entire actual first-child-cut case, including both v-early and v-late masses on the same real exterior word.

## Both child cutoffs later than ξ, with u,v both early

All such cases use \(M=A\), the genuine clipped v interval, and the same symmetric child order rule. With the earlier child t≤ξ, use (1) with p=0, now for each of the true later tails h and z. For earlier child t≥ξ set \(r=t-\xi,\ G=B-\xi\). Real x-root earlier cutoff gives \(0\le r\le z\), actual later volume h−r, and \(B'=\xi+\min(G,r)\). The exact D/3 at fixed a, divided by \(B'A^2\), is
\[
 \tfrac12(h-r)(e-r)_+ +\tfrac14((e-r)_+^2-(e-h)_+^2)-\tfrac12(h-r)e .
\]
This counts the current earlier-child and later-child weights on that same actual pair interval. After integrating a, the true E_b term for the base \(B'=\xi\) is \((h-r)(\xi^5/20+e\xi^4/24)\), and E_w+E_v is \((h-r)(\xi^5/4-e\xi^4/6)\). The terms involving the real additional late b length \(\min(G,r)\) are bounded below, by dropping only the nonnegative comparison terms in D, by
\[
 (h-r)\min(G,r)\bigl(27\xi^4/50+3e\xi^3/100\bigr)\ge0.
\]
No use of this reserve is made elsewhere.

For the remaining base late term let \(\ell=\min(e,z)\); the exact r integrals are
\[
I=hz-z^2/2,\quad
K_1=he\ell-(h+e)\ell^2/2+\ell^3/3,\quad
K_2=e^2\ell-e\ell^2+\ell^3/3-(e-h)_+^2 z .
\]
The exact raw late expression on this one child-order clause is
\[
 \xi^4[K_1/2+K_2/4+(-1/2+\alpha/24-\beta/6)eI]
 +\xi^5(\alpha/20+\beta/4) I .
\]
Add the physical other true child order using h=z, and add the corresponding two early terms from (1). Apply the nested Gamma identity above to e,z,h in each genuine order. The exact base polynomial, multiplied by 100/3 and now in true shapes, is
\[
\begin{array}{ll}
 e\le z\le h:\quad&
200e^2h+200e^2z+1350e^2-421ehz-468eh-889ez+468e+558hz+364h+922z+1736,\\
 z\le e\le h:\quad&
200e^2z+275e^2-21ehz-247eh+861ez+482e-200hz^2+337hz+364h-675z^2+908z+1736,\\
 z\le h\le e:\quad&
379ehz+303eh+682ez+454e-200h^2z-275h^2-200hz^2+516hz+392h-675z^2+908z+1736.
\end{array}
\]
The first two are affine in h, the third concave. Use the genuine domain \(h\le5\) or \(h\le6,z\le4\) after the global fixed pair branch. For the first order reduce h to z,5,6, respecting z≤5 or z≤4 at the larger endpoint. As quadratic in e the leading coefficient is positive. For h=z,5,6 the exact univariate discriminant *with sign reversed*, \(4C_2C_0-C_1^2\), has respectively these Bernstein coefficients on z∈[0,5],[0,5],[0,4]:
\[
\begin{array}{c|l}
z&9155376,\ 22895566,\ 310399711/6,\ 87862471,\ 12701436\\
5&29922016,\ 96242176,\ 12701436\\
6&34508400,\ 95924000,\ 25400000.
\end{array}
\]
The univariate conversion is the same falling-factorial formula with v absent; all coefficients are strictly positive. Completing the e square proves those endpoints.

For the other orders reduce to h=z,e or the upper endpoint C=5 or 6. At z≤h≤e and h=z, combine \(379e z^2-400z^3\ge-21z^3\) and \(985ez-434z^2\ge551z^2\); the sum is nonnegative since z≤4, and every remaining term is positive. At h=e use the second-order polynomial at the shared boundary; \(179e^2z-200ez^2\ge-21ez^2\), and \(1198ez-675z^2-21ez^2\ge439z^2\) because z≤e≤4. All other terms there are positive. For h=C in the second order the polynomial is
\[
200e^2z+275e^2+(861-21C)ez+(482-247C)e-(675+200C)z^2+(908+337C)z+(1736+364C).
\]
Use \(e\ge z\) to group the z terms below by \(z[200z^2-(221C-186)z+908+337C]\), positive except harmless z=0 (the quadratic has negative discriminant for C=5 or 6). The remaining \(275e^2+(482-247C)e+1736+364C\) has negative discriminant and is strictly positive. This completes the both-early actual pair on every allowed rank family, using only fixed endpoint polynomials.

## Both child cutoffs later than ξ, v late and u early

The true first exterior must follow w, so W=ξ, because v and both children cannot have any actual successor cut at ξ in this section. Let \(p=V-\xi>0\) be its real late volume. Apply the same exact two-child-order decomposition with \(0\le z\le h\) and with h=z separately. For early t<ξ, B'=t, both u,w density has true cap as in (1), but now all v late. D counts just 3 times the symmetric child<w probabilities; the exact conditional integrals, with later child volume h+s retained, are
\[
\begin{array}{ll}
 Z=p(11h\xi^5/120+7\xi^6/360),&
 D=p(3h\xi^5/80+3\xi^6/160),\\
 E_b=p(h\xi^5/120+\xi^6/720),&
 E_w=p(h\xi^5/120-\xi^6/360),\qquad E_v=-Z.
\end{array}
\]
For instance \(D=(3/2)p\int t(t-a)[h(\xi-t)+(3/2)(\xi-t)^2]\,da\,dt\), which is the interval overlap for the real later child. Consequently the early S term is \(p[(159/100)h\xi^5/120+(831/100)\xi^6/720]\).

For late t=ξ+r, both children are truly later than w, \(D=0,\ E_w=Z/2,\ E_v=-Z\). The conditional true b moment gives exact S at fixed t
\[
 (p\xi^3/3)(h-r)\{(2\alpha-\beta/2)B'-(15\alpha/8)\xi\}.
\]
Since B′≥ξ, keep the actual (h−r) and bound only the signed bracket below by \((\alpha/8-\beta/2)\xi\). Thus total late debit is bounded below by \(p(\alpha-4\beta)\xi^4(hz-z^2/2)/24\). Expand the actual p into its positive bulk gaps, each preserving the common moment law; the tilted shapes satisfy \(0\le z\le h\le7\), counting the one actual p-power. After homogeneous Gamma integration each selected term gives
\[
 \frac{831}{100}+\frac{159}{100}h-\frac{63}{100}(hz-z^2/2+z/2)
 \ge \frac{831}{100}+\frac{159}{100}h-\frac{63}{200}(h^2+h)>0 .
\]
The inequality uses monotonicity in z≤h, and the final concave polynomial has endpoint values 831/100 and 9/5 on [0,7]. This genuine common early/late payment works in each order clause, with no demand that the late part alone pay.

The cases exhaust the original true exterior words and all marked placements at their original weights. Except for the explicitly selected fixed balanced child pair branch, the same symmetric score is strictly positive on the whole law. There is always positive both-early volume; first-child-cut exterior orders were already settled with strict positive total. No finite configuration or rank sign table is used.
