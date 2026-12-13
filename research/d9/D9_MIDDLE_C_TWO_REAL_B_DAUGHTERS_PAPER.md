# Two actual b-daughters: the common six-mark 1:5:4 cutoff proof extends

## Theorem: full true extension law, not a local completion

Let P have maximum incomparability degree at most 9, exactly three genuine minima a,b,c, and complete true second layer \(L=\min(P\setminus\{a,b,c\})\). Let \(D(d)=D(e)=\{a\}\). Exactly two other genuine layer points x,y miss c, each having complete predecessors \(\{b\}\) or \(\{a,b\}\). Every other layer point is genuinely above c. No upper-layer restrictions beyond these complete predecessor relations and D9 are assumed. In the original uniform extension law,
\[
\Pr(d\prec b)+5\Pr(c\prec d)+4\Pr(e\prec c)>10/3.
\]
Thus a fixed strong-majority reference with projection \(a,b,d,c,e\) is impossible. The exact W5 EC2 (2,0) source gate satisfies these hypotheses on the full poset. An additional genuine c/ac daughter can be retained as exterior; this does not affect the theorem, although that source branch also has the simpler single-comparison proof.

Delete the true ideal \(a,b,c,d,e,x,y\) and fix any complete true retained order. Its unit order-polytope coordinates are integrated over the full ordered simplex. The respective genuine first retained successor cutoffs are \(A,B,C,D,E,X,Y\), with genuine endpoint if no successor. Here capital D as a coordinate is distinguished from \(D(p)\) for predecessor sets. Write \(\xi\) for the first retained coordinate (or the endpoint if empty). Completeness of the true second layer gives
\[
\min(C,D,E,X,Y)=\xi .
\tag{1}
\]
Indeed, the first retained name, if any, has some predecessor in the removed layer unless it is itself a true second-layer name; in the latter case its actual support includes c. Always \(A\le D,E,\ B\le X,Y\), and \(A\le X\) or \(Y\) when the respective mark is shared (its actual parents are a,b rather than just b). The true cutoff ranks, counting the end coordinate in the empty-cap case, satisfy
\[
C\le4,\quad D,E\le5,\quad X,Y\le6 .
\tag{2}
\]
For c the six other marked names are incomparable; for d (respectively e), the five names b,c,e,x,y (respectively b,c,d,x,y) are incomparable. For x at least c,d,e,y are incomparable, and similarly for y. Every retained name strictly before its true cutoff spends one further incomparable; no deleted predecessor is miscounted. 

Let \(L(t)\) be the true b,x,y volume when \(a=t\). Each genuine daughter interval has length \((U-\max(b,\epsilon t))_+\), with \(\epsilon=0\) private or 1 shared and \(U=X,Y\); integrate their product over \(0\le b\le B\). Hence \(L(t)\) is nonnegative and nonincreasing. Conditional on the marks a,b,x,y and actual exterior, c is uniform in \([0,C]\) and d,e are independently uniform in \([t,D],[t,E]\). If \(E\le D\), then \(\Pr(e<c)\ge\Pr(d<c)\) conditionally, and the displayed 1:5:4 score is at least \(5-\Pr(d<c)\ge4>10/3\). Otherwise \(D\le E\). Put \(J_U(t)=(C-t)_+^2-(C-U)_+^2\), and write \(N_{db}\) for the exact unnormalized d<b moment within the same exterior. The exact signed numerator of \(3([d<b]+5[c<d]+4[e<c])-10\) is
\[
P=3N_{db}+\int_0^A L(t)
\big[5C(D-t)(E-t)-\tfrac{15}{2}(E-t)J_D(t)+6(D-t)J_E(t)\big]\,dt.
\tag{3}
\]
All later integrations pay into this same true numerator.

## D first: one extra positive degree, same lower-degree quadratics

Suppose \(D=A=\xi\). Normalize \(D=1\), and set \(r=C-1,z=E-1,\Delta=r^2-(r-z)_+^2,\ b'=B-1,x'=X-B,y'=Y-B\). At \(a=t\in[0,1]\),
\[
L(t)=L_0-\alpha t^2/2+\beta t^3,\quad
L_0=X Y B-\tfrac12(X+Y)B^2+B^3/3,
\quad
\alpha=\epsilon_xY+\epsilon_yX,\quad
\beta=(\epsilon_x+\epsilon_y)/6+\epsilon_x\epsilon_y/3 .
\]
This follows by comparing the true range \(b<t\) with the private base; it keeps the double-sharing correction. In d<b, both daughter lower limits are b regardless of sharing, so
\[
3N_{db}=(1+r)\big[L_0(1+3z/2)-XY(5/8+z)
 +(X+Y)(9/40+3z/8)-7/60-z/5\big].
\tag{4}
\]
Indeed, integrate \(3[(1+z)d-d^2/2]\int_d^B (X-b)(Y-b)\,db\) over \(0\le d\le1\); prefactor c-length is \(1+r\). With \(s=1-t\), the bracket of (3) is
\[
5s^2-\tfrac32s^3+2rs^2+z(5s-\tfrac{15}2s^2)-10rzs+6s\Delta.
\]
Hence the following exact five coefficients are ordered as \((1,r,z,rz,\Delta)\):
\[
\begin{array}{c|rrrrr}
P_0\ (\epsilon_x+\epsilon_y=0)&17/36&19/72&1/20&-97/60&1\\
P_0\ (\epsilon_x+\epsilon_y=1)&521/1260&17/72&-1/80&-77/60&4/5\\
P_0\ (\epsilon_x+\epsilon_y=2)&191/504&79/360&-1/30&-67/60&7/10\\
P_1\ (\lambda=0)&179/240&13/30&1/8&-19/8&3/2\\
P_1\ (\lambda=1)&27/40&2/5&1/24&-47/24&5/4\\
P_2&5/3&25/24&1/2&-9/2&3\\
P_3&55/24&5/3&3/2&-7/2&3
\end{array}
\tag{5}
\]
Here \(P_0\) has post-degree zero. \(P_1\) is taken affine in \(\lambda\in[0,1]\) separately on the three real monomials \(2b',x',y'\), with \(\lambda=(\epsilon_x+\epsilon_y)/2,\epsilon_y,\epsilon_x\), respectively. The common positive degree-two prefactor is \((b'+x')(b'+y')\), and degree-three is \(b'^3/3+b'^2(x'+y')/2+b'x'y'\). To reproduce (5) directly, expand \(L_0=B^3/3+B^2(x'+y')/2+Bx'y'\), \(XY=(B+x')(B+y')\), and (4), and use \(\int_0^1s^n(1-s)^m ds=n!m!/(n+m+1)!\). These seven rows are homogeneous pieces of the exact joint kernel, not sign checks of any actual exterior profiles.

Restore homogeneous degree 7. In a degree-j piece, factor \(D^{5-j}\) from the remaining quadratic in \(D,R=C-D,Z=E-D\); the post factors are the genuine nonnegative differences \(B-D,X-B,Y-B\). Expand each of their positive monomials in actual gaps. Under the resulting genuine monomial Gamma tilt, D is independent of the post-D independent Gamma gaps, and has shape \(s_0=6-j\). The post-shape through C is at most \(3+j\), and through the later of C,E at most \(4+j\). This is the standard exact exponential representation of polynomial simplex moments: all homogeneous signed terms have the same degree and same positive radial normalization, so Gamma signs agree with the original simplex signs. A zero post difference simply deletes that term.

Here is a symbolic sign verification. Write a row as \((p,q,u,v,w)\), so its quadratic is \(pD^2+qDR+uDZ+vRZ+w\Delta\), with \(\Delta=R^2-(R-Z)_+^2\). For \(R\le Z\), put \(Z=R+V\) and independent shapes \(i,\ell\) on R,V. The mean slope on \(\ell\) is \(s_0u+vi\). For \(i\ge1\) it is negative in rows 1–6, and also in row 7 once \(i\ge2\). At \(i=0\) substitute \(\ell\le4+j\) if the slope is negative, otherwise discard it. In row 7 when \(i=1\), discard the positive slope and use the positive constant and remaining linear terms (the net coefficient of \(i(i+1)\) is \(-1/2\), so the value is still positive). In all negative-slope cases \(\ell\le 4+j-i\) gives
\[
p\,s_0(s_0+1)+s_0u(4+j)+(s_0q+v(5+j)+w)i+w i^2 .
\]
Its continuous minima for the seven rows are respectively
\(3233/240,\ 2773/240,\ 5329/504,\ 5903/864,\ 821/120,\ -433/108,\ 77/3\), by completing the square. The \(i=0\) positive-slope cases satisfy the same rough floors below by their constants.
For \(Z\le R\), put \(R=Z+V\). The coefficient of the independent extra shape \(\ell\) is \(s_0q+(v+2w)i>0\) (each \(v+2w>0\)). Drop it. The remaining quadratic in i is concave with coefficient \(v+w<0\), so compare its two ends \(i=0,3+j\). The right endpoint values are \(217/12,1871/120,214/15,385/24,179/12,115/6,127/2\), all positive; the left endpoint is the positive constant in each row. Thus the floors on the true tilted parts by j are \(10,6,-5,0\), strictly exceeding their floor except for unnecessary weakening.

The possible degree-two debt is paid by the genuine degree-one stock. Write \(S=2(B-D)+(X-B)+(Y-B)\), \(Q=(X-D)(Y-D)\), and \(T=\max(X,Y)-D\). Pointwise \(Q\le ST/2\), and under any actual one-gap tilt from the linear S, \(T\) has shape at most 6 by (2). Therefore \(\mathbb E Q\le3\mathbb E S\), with expectations in the genuine post-D Gamma variables. The signed degree-one and degree-two contributions together are at least \(4!\cdot6\,\mathbb E S-3!\cdot5\cdot3\,\mathbb E S\ge0\). The degree-zero term is strictly positive and the degree-three is nonnegative. No debt was priced separately on an artificial set of cutoffs.

## C first: same constant row, no exterior path case

Suppose \(C=\xi\). The \(a>C\) portion is nonnegative since c<d is certain. Retain \(a\le C\) and normalize \(C=1\), so \(B,X,Y\ge1\) and the same L formula holds. Put \(u=D-1\ge0,z=E-1,s=1-t\). Now \(J_D=J_E=s^2\), and all added terms containing \(u\) in (3) are nonnegative. For \(N_{db}\) keep only \(d\le1\), so its lower bound is exactly (4) with \(r=0\). The remaining kernel is precisely (5) at \(r=\Delta=0\), with \(b'=B-C,x'=X-B,y'=Y-B\). All j≥1 terms have nonnegative coefficients. The j=0 terms are bounded below by \(C^6[(191/504)C-(E-C)/30]\). Under this true pre-C tilt C has shape 7 and \(E-C\) has shape at most 4, independent of C. Thus the lower integral is strictly positive.

## One real b-daughter first: a common monotone moment lemma

Only the case \(B=X=\xi<C,D\) remains, after naming the first-cap daughter x (swap x,y once in this true retained word if needed; the signed fixed comparisons never mention either). This exhausts (1), since \(D\le E\) and \(B\le X,Y\). On \(0\le t\le T\le U\) set \(J_j'=\int_0^T L(t)(U-t)^jdt\). Then
\[
J'_2\ge\tfrac23 UJ'_1,\quad J'_2\le UJ'_1,\quad
5UJ'_2-\tfrac32J'_3\ge\tfrac{31}{12}U^2J'_1,\quad
5UJ'_1-\tfrac{15}2J'_2\ge-\tfrac52UJ'_1 .
\tag{6}
\]
These hold for every nonnegative nonincreasing L: use its positive layer-cake representation by truncated constant intervals \([0,T']\). For each constant piece put \(u=U-T'\). After dividing by the positive mass factor \(T'L\), the four coefficients of \(5UJ'_2-\tfrac32J'_3\) in \(u^3,u^2T',uT'^2,T'^3\) are \(7/2,31/4,31/6,31/24\); those of \(U^2J'_1\) are \(1,5/2,2,1/2\). The first bound follows similarly from \(J'_2/(T'L)=u^2+uT'+T'^2/3\) versus \(UJ'_1/(T'L)=u^2+3uT'/2+T'^2/2\); the other bounds use \(U-t\le U\).

A provenance fact for (6) is important. \(J'_1\) is a positive homogeneous degree-five polynomial in the genuinely retained gaps: write \(U-t\) as the volume of one extra factor ranging over \([t,U]\); integrate the true \(a,b,x,y\) constraints and this factor by their actual ordered slots, with positive simplex monomial contributions. This is only an exact expansion of the cofactor, not an enumeration for sign. All a,b,x and the extra integration factor are at most U, because \(a\le T\le U\) and \(b,x\le \xi\). Only y can be above U. The y>U part has exactly one post-U factor \((Y-U)_+\) and leaves precisely the earlier one-daughter \(L(t)\) on the inner domain, since y above U is above both its potential predecessors. The y≤U part has no post-U factor. Thus, under any positive monomial tilt of \(J'_1\), U has shape at least 6 (real rank at least 2 plus degree at least 4 up to U), and post-U shapes can be raised by at most one.

### D≤C 

Use \(U=D,T=A\). With \(R=C-D,\ Z=E-D,\Delta=R^2-(R-Z)_+^2\), (3), after dropping nonnegative \(3N_{db}\), is exactly
\[
5DJ'_2-\tfrac32J'_3+2RJ'_2+Z(5DJ'_1-\tfrac{15}2J'_2)+(6\Delta-10RZ)J'_1.
\tag{7}
\]
By (6) its lower bound divided by \(J'_1\) is \((31/12)D^2+(4/3)RD-(5/2)DZ+6\Delta-10RZ\). If \(R\le Z\), let \(i,v\) be the independent true tilted shapes of R,Z−R. Then \(i\le3\), \(i+v\le4\). For \(i\le2\), its mean is minimized in the D shape at 6: the positive forward difference from \((31/12)\mathbb E D^2\) exceeds the largest adverse advance 10. At D shape 6 and \(v\le4-i\) it is at least \(48.5-36i+6i^2\ge1/2\) for \(0\le i\le2\). For \(Z\le R\) the last two terms are at least \(-4Z^2\), and the Z shape is at most 3; even dropping RD, the same monotone D bound gives \((31/12)\cdot42-(5/2)\cdot6\cdot3-4\cdot3\cdot4=15.5>0\).

The only extra boundary \(R\le Z,i=3\) forces D rank 2, C rank 4 and exactly one true degree from y>D inserted into the R-block. The y>D term in (7) has the common factor \((Y-D)_+\); after extracting it the actual inner L is exactly the one-daughter private or shared L. Under that precise post tilt let \(m\) be the shape of Z, so \(3\le m\le4\). Integrating the post blocks in the exact (7) gives, after its common positive normalization,
\[
5\mathbb E[D J'_2]-\tfrac32\mathbb E[J'_3]+2i\mathbb E[J'_2]
 +m(5\mathbb E[D J'_1]-\tfrac{15}2\mathbb E[J'_2])
 +(6i(i+1)-10i(m+1))\mathbb E[J'_1].
\tag{8}
\]
Here the J moments are now the one-daughter moments **before** the \((Y-D)_+\) factor. Since D is the second real coordinate and \(A\le D\), \(A=\xi\) or \(D\); if x shared then \(A=\xi\). Write \(D=\xi+\eta\) with independent Gamma shapes 1,1. At \(A=\xi\), the respective moments \((\mathbb E J'_1,\mathbb E J'_2,\mathbb E J'_3,\mathbb E[D J'_1],\mathbb E[D J'_2])\) are \((9,38,204,54,266)\) private or \((7,32,180,42,224)\) shared: expand \(J'_j=\sum_\ell {j\choose\ell}\eta^{j-\ell}\xi^{\ell+3}c_\ell\) with \(c_\ell=1/[2(\ell+1)]\) private or \((\ell+4)/[2(\ell+2)(\ell+3)]\) shared. The coefficient of m in (8) is negative, and at 4 the core is 490 or 376. For \(A=D\) the x case is private, \(J'_2=(2/3)D J'_1,\ J'_3=(1/2)D^2J'_1\). A positive \(J'_1\) tilt gives D shape at least 6; (8) divided by the mass is at least \((31/12)\cdot42+24-78=54.5\). This exact last calculation is necessary; the looser small-shape bound is not extended to i=3.

### C≤D

The \(a>C\) portion is positive. On the rest use \(U=C,T=\min(A,C)\), \(s=C-t,u=D-C,v=E-D\). The bracket of (3) is
\(5C(u+s)^2-\tfrac32(u+s)s^2+v[5C(u+s)-\tfrac{15}2s^2]\).
Using (6) and \(s^2\le Cs\) its integral is at least
\(C J'_1[(31/12)C+(17/2)u-(5/2)v]\).
The genuine tilt from \(C J'_1\) gives C shape at least 7 and the true increment v shape at most 4 (real gap count at most three by ranks, plus at most one from y). Dropping the nonnegative u term gives strict positivity.

All components use only genuine fixed retained orders and the same original weighted signed comparison. Summing proves the theorem. No full-window, cap-profile or ancestor-extension sign scan is an input. Native (2,0) coverage/replay remains separately necessary before adding formal keys.


## Actual countercontrols for the old comparison weights

Use original labels \(a,b,c,d,e,x,y\) followed by the upper labels in the displayed mask order. Both examples have genuine width five, D9, and the source reference \(a,b,d,c,e\) extends in the indicated rooted order. The columns use the four fixed reverse events \((b\prec a,d\prec b,c\prec d,e\prec c)\).

| Full predecessor masks | Total | Fixed-event counts |
|---|---:|---|
| \((0,0,0,1,1,3,3,11,75,463,239)\) | 12177 | \((4537,2517,5081,3923)\) |
| \((0,0,0,1,1,3,3,9,137,393,909,2047)\) | 12600 | \((3192,5810,3864,4680)\) |

The first whole poset has signed equal four-edge score \(-534\); the second has \(2N(c\prec d)+N(e\prec c)-Z_{\rm ext}=-192\), where \(Z_{\rm ext}\) is the total count. The proved \(1{:}5{:}4\) score above instead gives respectively \(9072\) and \(5550\) in the common unnormalized units \(3[N(d\prec b)+5N(c\prec d)+4N(e\prec c)]-10 Z_{\rm ext}\). They are failures of proposed weights, not failures of the original balance condition. Counts can be checked by the ideal recurrence with the indicated additional comparison.

## Complete original width-five source join

With the original `abdce` reference and the genuine complete second layer, the (2,0) source cohort has two actual b/ab-side children missing c and no additional c/ac-side child missing b. The frozen original catalog has 280 keys / 1,000 aliases in the cohort; 103 / 316 were already covered by an actual four-antichain precursor test. Independent source matching of **every original alias** leaves **177 new paper keys / 684 aliases**, disjoint from the audited original-paper and structured unions before this transfer. All later source continuations remain permitted by the mathematics. The normalization replay gives key / alias digests `182190594824136c7efd1d2f1f2994289832ddc1e401c2c271ae472fd4b942e8` / `3536227720dcd4c1db034a59bc937ebc2e432c5e2fd8807e0b4c952899bf4384`; representative record type 40, literal `0132456`. Exposed width is five because the genuine antichain includes c,d,e,x,y. Together with the simpler actual-child result for (2,1), all 341 formerly unresolved EC2 original keys are now covered; the two disjoint proof credits have not been counted twice.
