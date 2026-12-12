# Two real c-supported second-layer labels: one fixed inverse, no rank-coefficient scan

Let P be D9 with exactly three actual minima a,b,c. In the **complete** second minimal layer, assume the points not above b are exactly d,e,f with genuine full predecessor sets
\[
D(d)=\{a\},\qquad D(e),D(f)\in\{\{c\},\{a,c\}\}.
\]
For the original fixed reference with d before c, the single genuine inverse satisfies \(\Pr(c<d)>1/3\). In particular, when d<c is the original majority direction, the original fixed pair is balanced. There is no assumption on the position of b relative to d, on the positions of e,f, or on the true parent masks of any remaining second-layer points beyond their being above b. This proof uses neither a rank-box sign scan nor a coefficient sign scan in the ranks.

Delete the six marks and fix a genuine full exterior order, letting its coordinates still vary on their whole original simplex. Write A,B,C,D,E,F for the respective exterior first-successor cutoffs, or the actual endpoint 1. Always \(A\le D\) and \(C\le E,F\). By the complete layer, every true exterior point is above one of b,d,e,f. Hence \(\min(B,D,E,F)=\xi\), the actual first exterior coordinate (1 if none). True ranks satisfy \(r_B\le5,\ r_D\le6,\ r_C\le7,\ r_E,r_F\le7\): the corresponding marked incomparable counts are at least 5,4,3,3,3. True endpoint ranks are \(M+1\), where M is the exterior size, with the same bounds when no successor exists.

If \(D\ge C\) at this exterior order, fix \(a=t\). The d-window is uniform on \([t,D]\) independent of c on its own true weighted interval. The c-density is a product of the two attached lengths \(E-\max(c,t)\) or \(E-c\), and \(F-\max(c,t)\) or \(F-c\), according to the actual parent types. These are nonincreasing in c, so c is stochastically at most uniform \([0,C]\); d is stochastically at least uniform \([0,D]\). Thus the conditional probability of c<d is at least 1/2. Every actual mass in this branch is handled without approximation to its measure.

For the remaining genuine order \(D\le C\), the proof works even if we add both relations \(a<e,f\). These modify lengths only where \(c<a\le d\), where \(3[c<d]-1=2>0\), and remove only real positive signed volume from the original integral. They do not change any exterior domain, and \(A\le D\le C\le E,F\) shows the same actual cutoff A is valid (with no hidden truncation). It therefore suffices to show positivity of the modified integral using both genuine lengths \((E-\max(a,c))(F-\max(a,c))\). From symmetry only in this product, sort the numeric exterior cutoffs E,F so that E≤F, without changing any original tested comparison. Define \(r=C-D,\ p=E-C,\ q=F-E,\ R=r+p\).

Fix d=s, so a varies on \([0,T]\) with \(T=\min(A,s)\). Let \(I_0=\int_0^D T\,ds=A(D-A/2)\). First restrict just c to \([0,D]\). On this region the two-child product, writing \(y=\max(a,c)\), is
\[
G(y)=(D-y)^2+(2R+q)(D-y)+R(R+q).
\]
For \(\ell=0,1,2\), let \(\beta_\ell\) be the exact raw marked signed integral of \(3[c<d]-1\) over a,c,d for the kernel \((D-y)^\ell\) on this region. The rest of the true c range \((D,C)\) never satisfies c<d, and contributes exactly
\[
-\ I_0\,T_{\mathrm{tail}},\qquad
T_{\mathrm{tail}}=
r^3/3+(2p+q)r^2/2+p(p+q)r .
\]
The actual b interval contributes exactly B to both pieces. So the same full signed integral is
\[
P=B\left[\beta_2+(2R+q)\beta_1+R(R+q)\beta_0-I_0T_{\mathrm{tail}}\right].
\tag{*}
\]

## Three elementary inner moments, all in one density

By scaling one may use \(D=1\) and \(u=A/D\in[0,1]\). For any kernel \(g(y)\) and \(0\le T\le U\), its integral over \(a\in[0,T],c\in[0,U]\) is
\[
2\int_0^T y g(y)\,dy+T\int_T^U g(y)\,dy .
\]
Use \(U=s\) for the event and \(U=1\) for the true mass, with coefficients 3 and −1, then integrate \(s\in[0,1]\). For reproducibility the only scalar integrations needed are \(\int_0^1\min(u,s)s^n\,ds=u/(n+1)-u^{n+2}/[(n+1)(n+2)]\) and \(\int_0^1\min(u,s)^n\,ds=u^n-nu^{n+1}/(n+1)\). They give
\[
\begin{array}{c|l}
\ell&\beta_\ell\text{ at }D=1\\\hline
0&u/2+u^2/2-u^3/2\\
1&u/2+u^2/4-5u^3/6+3u^4/8\\
2&5u/12+u^2/6-7u^3/6+13u^4/12-19u^5/60 .
\end{array}
\]
Here \(I_0=u-u^2/2\). Therefore, at all \(A\le D\),
\[
\beta_0\ge I_0D/2,\quad
\beta_1\ge I_0D^2/2,\quad
\beta_2\ge I_0D^3/3.
\]
Indeed after subtracting the stated multiples at \(D=1\), the first two differences are \(u^2(3/4-u/2)\) and \(u^2(1/2-5u/6+3u^2/8)\); the second quadratic decreases on [0,1] and ends at \(1/24\). The third difference is \(u/60\) times \(5+20u-70u^2+65u^3-19u^4\), whose five coefficients in the explicitly nonnegative basis \(\binom4j u^j(1-u)^{4-j}\) are \(5,10,10/3,5/4,1\). These are just five fixed coefficients of one scalar shape, not positivity testing of rank-indexed polynomials. When \(A=D\), the true sharper identities are
\[
(\beta_0,\beta_1,\beta_2)=I_0\left(D,\frac7{12}D^2,\frac{11}{30}D^3\right).
\]

## Same Gamma mass pays the entire tail once

The homogeneous signed polynomial (*) is integrated with independent unit Gamma gaps in place of normalized spacings, at the effect of one common positive sixth radial factor. The prefactor \(BI_0\) remains **inside** this exact expansion. Write it as a sum of positive real gap monomials and tilt each gap shape by its exponent. On each such monomial D, r, p, q are independent cumulative disjoint Gamma blocks, allowing zero shape. The residual beyond F is irrelevant. Denote the resulting shapes of r,p,q by i,j,k and let \(m=i+j\).

- **B first:** then \(B=\xi\), and \(BI_0=BA(A/2+D-A)\). Every contributing monomial has degree three entirely up to D, so D has tilted shape at least four; also \(m+k\le6\) since the real rank of F is ≤7 and post-D gaps receive no tilt. Use the general three inner bounds above.
- **D first:** then \(A=D=\xi\). Here \(BI_0=BD^2/2\); the B factor can add one shape to a genuine post-D gap but never more. Thus D has shape at least three, \(m+k\le7\). Use the three sharper identities.

The same moment inequality serves in both branches. Independent Gamma evaluation of \(T_{\mathrm{tail}}\) yields a constant part in k bounded by
\[
\frac13 i(i+1)(i+2)+ij(m+2)\ \le\ \frac13m(m+1)(m+2)
\]
and a term linear in k bounded by \(m(m+1)k/2\). The first bound follows from elementary subset counting:
\(\binom{i+2}{3}+ij(m+2)/2\le\binom{m+2}{3}\), because the mixed terms \(\binom{i+2}2j+(i+2)\binom j2\) sum to \(j(i+2)m/2\ge ij(m+2)/2\); the other term \(\binom j3\) is nonnegative. For the second bound use \(i(i+1)/2+ij=i(2m+1-i)/2\le m(m+1)/2\).

For B first, monotonicity of the first three rising factorials for D at shape≥4, and the three inner inequalities, give a signed expectation in the same tilted prefactor at least
\[
40+20m+\tfrac{4-m}{3}m(m+1)
+k\left[10+\tfrac{3m-m^2}{2}\right]\ge12
\]
using \(0\le m\le6\). Indeed the cubic term is at worst −28 and the coefficient of k is nonnegative. For D first the exact three sharper inner expressions, at D shape≥3, give instead
\[
22+14m+\tfrac{7-m}{3}m(m+1)
+k\left[7+\tfrac{5m-m^2}{2}\right]\ge22
\]
using \(0\le m\le7\). Both estimates pay exactly the already specified full tail once in its own true prefactor. B or D must in fact be first on \(D\le C\), since E,F≥C and \(\min(B,D,E,F)=\xi\); ties are harmless. All steps remain valid if any cutoff is 1: use the true endpoint spacing, and undo the one common radial normalization at the end.

The strict signed inequality now holds in every original exterior word, against its true original mass; adding the previously discarded positive portions for private-parent types only improves it. The fixed comparison is always c versus d, never a choice depending on the observed word or on the actual locations of e,f. The positivity argument is independent of the original-key replay.

## Original application

The frozen three-minima remainder contains 68 complete keys (130 original aliases) with unique true a-private child d and original induced order `abdc`. In each, the complete second-layer points outside the actual upper set of b are exactly d and two true c-supported points, each with actual parent set `{c}` or `{a,c}`. Different counts of additional layer points outside the upper set of c do not affect the theorem. The independent original-key replay selects these 68 and confirms no partial or intersecting keys: all have a unique a-private child and the opposite original c/d direction from the separately credited `abcd` application. The sorted numeric tuple-comma-LF SHA-256 is `138e458f1d8f5c1b30044b1eb79bc399665b65ef8d08db18b69f93c9f0ae77d8`. No original score was evaluated to determine the sign.
