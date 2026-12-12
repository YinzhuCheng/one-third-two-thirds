# Single actual a-private child: c qualified, original a,b,c ahead of both blockers

Let P have genuine maximum incomparability degree ≤9, with exactly three true minima a,b,c. In its complete second layer \(\mathcal C=\min(P\setminus\{a,b,c\})\), suppose \(\mathcal C\setminus\uparrow c=\{d,e\}\). Here d has actual full predecessor set \(\{a\}\), and e has actual full predecessor set \(\{b\}\) or \(\{a,b\}\). The fixed original reference puts \(a,b,c\) in that order before both d,e. Then in the full original extension law,
\[
5\Pr(b\prec a)+3\Pr(c\prec b)+2\Pr(d\prec c)>10/3 .
\]
Thus the corresponding original forward comparisons cannot all be strictly >2/3. No b-qualification or d/e relative order is used. If e intervenes between c and d, c→d is still a fixed original comparison. Under absence of a balanced pair the original strong tournament is transitive, since three cyclic directed comparisons would have mean sum >2 although every linear extension satisfies at most two.

## Keep the real releases

Remove the five names; for each complete true retained order, use the actual first true successor cutoffs \(A,B,C,D,E\), or the actual endpoint 1. Let \(\xi\) denote the first genuine external coordinate (1 if none). The genuine domain is \(a\in[0,A], b\in[0,B],c\in[0,C],d\in[a,D]\) and e in \([b,E]\) or \([\max(a,b),E]\) respectively. There is no retained predecessor of any mark. Thus \(A\le D, B\le E\), and in the shared case \(A\le E\). Every retained point has a member of the complete layer weakly below it, hence is above c,d or e. Precisely this implies
\[
\min(C,D,E)=\xi.
\]
The actual ranks of B,C,D are at most 7,6,7 respectively, as they have three, four, and three other marked incomparable points. E has rank at most seven or eight respectively, and A≤D. Endpoint 1 has true rank \(M+1\) when there are M exterior labels, including M=0. No normalized retained law is replaced by the uniform law.

In the private case only, if \(A>E\), the literal portion \(a>E\) pays pointwise since \(b\le E<a\) and the inverse b<a has weight 5. Replace A by the actual E coordinate when integrating the remaining portion. Henceforth \(A\le E\) in both cases; this reduction never changes a relative rank to one not present.

## One common true moment, retaining the shared correction

At \(t=a\) put \(u=\min(t,B)\), and \(\epsilon=0,1\) for private/shared true e. Define
\[
\begin{aligned}
M(t)&=tu-u^2/2,& L_\epsilon(t)&=EB-B^2/2-\epsilon M(t),\\
R_\epsilon(t)&=Eu-u^2/2-\epsilon M(t),\\
H_0&=EB^2/2-B^3/3-\tfrac12(E-C)(B-C)_+^2+\tfrac13(B-C)_+^3,\\
J(t)&=tu^2/2-u^3/3-\tfrac12(t-C)(u-C)_+^2+(u-C)_+^3/3,\\
H_\epsilon(t)&=H_0-\epsilon J(t),&
F(t)&=(C-t)_+^2-(C-D)_+^2.
\end{aligned}
\]
Here L is the true b,e mass, R is its portion \(b<t\), and H is the integral of that same b,e mass weighted by \(\min(b,C)\). In the shared case, the removed extent of the e interval at \(b=s<t\) is \(t-s\), with \(M=\int_0^u(t-s)ds\), \(J=\int_0^u(t-s)\min(s,C)ds\). The d,c inverse measure is \(F(t)/2\); \(F\ge0\) even when t>C, because then D≥t>C and both squares vanish. The true raw integral of \(3(5[b<a]+3[c<b]+2[d<c])-10\) is
\[
P_\epsilon=\int_0^A\{15C(D-t)R_\epsilon(t)+9(D-t)H_\epsilon(t)+3L_\epsilon(t)F(t)-10C(D-t)L_\epsilon(t)\}\,dt.
\tag{1}
\]
It is homogeneous of degree five, with actual true mass \(C\int_0^A (D-t)L_\epsilon(t)dt\). Importantly, \(P_0-P_1\) is the integral of the genuinely nonnegative polynomial expression
\(5C(D-t)M(t)+9(D-t)J(t)+3M(t)F(t)\). We can lower-bound each type by the same shared-sign polynomial after the safe truncation, but never normalize both signs by one type's density.

## Four sparse coefficient rows, one rank budget

Use unnormalized independent Gamma spacings of shapes \(1\) for \(\xi\) and the subsequent true nonnegative rank gaps. Homogeneity gives a common positive radial factor relating to the normalized real simplex; a zero gap has shape zero and is deterministic. Since every cutoff rank is ≤8, the sum of the gap parameters is ≤7. If \(A=\xi\), start with first role C or D where allowed by ties, or if E alone among C,D,E is first, coalesce B=E=\(\xi\) and order C,D thereafter. If \(A>\xi\), necessarily C is first; order the four remaining roles with \(A\le D,E\) and \(B\le E\).

The exact moment \(EP_1\) has the following lower coefficient envelopes in the product Newton basis \(\binom{h}{a}\binom{i}{b}\binom{j}{c}\binom{k}{d}\), omitting unused variables. Define \(U(n)=\binom n2,V(n)=\binom n3\), and write
\[
\begin{aligned}
F_C &=35+46i+21j+7k-2ijk-4iU(j)-4U(i)k-6U(i)j-6V(i),\\
F_D &=35+34i+21j+10k-ik-2ij-4ijk-8iU(j)-4U(i)k-3U(i)j-3V(i),\\
F_E &=35+19i+7k-5ik,\\
R_h &=3jk+3U(j)+ijk+2iU(j)+2U(i)k+3U(i)j+3V(i)+(h-1)(jk+U(j))/2 .
\end{aligned}
\]
For \(A=\xi\), use F_C, F_D, or F_E according to the true first cutoff role; F_E has just gaps i,k. When \(A>\xi\), with consecutive gaps h,i,j,k, the envelope is \(F_C+109h-hR_h\). If h=0 the increment is zero. These four polynomials drop only nonnegative coefficients and take componentwise lower values of the retained coefficients.

For direct symbolic reproduction, replace every cutoff by its role partial sum of \(U_0,U_1,\ldots\); \(\xi=U_0\). In (1) split the t integral where B,C precede A, using \(u=t\) before B and \(u=B\) after; choose each other plus-part accordingly. Integrate every \(t^q\) on \([L,R]\) as \((R^{q+1}-L^{q+1})/(q+1)\). Then replace \(U_0^r\) by \(r!\) and \(U_\ell^r\) for \(\ell>0\) by \(\sum_{m=1}^r r!\binom{r-1}{m-1}\binom{g_\ell}{m}\) for r>0 (or 1 at r=0), the exact Gamma rising-factorial formula. The row groups have three C-first and three D-first orders at \(A=\xi\) (B before E in each), two coalesced orders, and five C-first orders when A is not first (A before D,E and B before E). For example the all-tied constant is 35; for C,A,D,B,E the coefficient of h is 109 and of \(h\,jk\) is \(-3\). The coefficients give only these symbolic envelopes, not tests over possible actual rank values.

## Uniform scalar inequalities

For \(F_C\) and \(F_D\) write \(s=j+k\le7-i\). They are affine in j at fixed i,s, so bound by their values at \(j=0\) or \(j=s\). For \(F_C\) at j=0 the debt per i (when i>0) is \((i-1)(2s+i-2)\le(i-1)(12-i)<46\). At j=s the resulting function
\[
35+46i+21s-i[2s(s-1)+3(i-1)s+(i-1)(i-2)]
\]
is concave in s. At s=0 it is the already positive endpoint; at s=7−i it equals \(102+5(i-4)^2\).

For \(F_D\) at j=0 the debt per i is bounded by \((2i-1)(7-i)+(i-1)(i-2)/2\le 25<34\) for i≥1. At j=s use the concavity of
\[
35+34i+21s-i[2s+4s(s-1)+\tfrac32(i-1)s+\tfrac12(i-1)(i-2)].
\]
At s=0 positivity is as above. At s=7−i put \(z=i-2\in[-2,5]\); it is \(13-\tfrac{43}{2}z+(\tfrac{51}{2}-3z)z^2\). This is positive for z≤0; at integer z=1 it is 14; for integer z≥2 bound the quadratic coefficient below by 10.5 and get a positive increasing quadratic from z=2. The case i=0 in both rows is immediate. \(F_E>0\) because \(ik\le12\) under the integer budget, and when both are positive \(35+19i+7k\ge61\).

For the last row take \(h\ge1,r=h-1\), so \(r+i+s\le6\). The h-dependent debt per h is bounded by
\[
(3+r/2)\binom{s}{2}+2i\binom{s}{2}+3\binom{i}{2}s+3\binom{i}{3}
\ \le\ 3\binom62+3\binom63=105<109.
\]
Indeed \(jk+U(j)\le\binom{s}{2}\), \(ijk+2iU(j)=ij(s-1)\le2i\binom{s}{2}\), and \(2U(i)k+3U(i)j\le3U(i)s\). The remaining cubic terms after taking out \(3\binom{s}{2}\) are bounded by three times the count of distinct three-subsets drawn from groups of sizes r,i,s: respectively choose two from s and one from r or i, two from i and one from s, or three from i. These subsets are disjoint types. Thus the entire last envelope also exceeds zero.

Every true retained simplex consequently has strictly positive signed integral, with the original real complementary piece counted once. This proves the asserted fixed weighted inverse bound in both e predecessor types and both original blocker orders. No role is switched depending on a retained word, and no cutoff or original-key sign scan is used.

## Original coverage (audit appendix)

In the frozen source, require the reference to put the three named minima in order before both blockers, retain the actual one-private-child gate, and require that only (c) is qualified. There are 220 normalized keys for this entrance; 124 belong to the old single-blocker paper gate. Independently matching the remaining keys against the full accepted 3,803-key three-minima bank gives zero overlap. The result is **96 complete additional keys (192 aliases)**, 48/120 with actual (e)-parent set `{b}` and 48/72 with `{a,b}`; each type has exactly 24 keys for each actual blocker order. The 216 doubly qualified originals are not credited here. The new set is disjoint from the separate `abdce` entrance because it requires (c) before both blockers. Proof signs are established by the preceding common inequalities, not by this source check.

Sorted numeric tuple, comma, LF SHA-256: `1afb1ff560f99527217c4946ecbf4821e60fd51b1da7028d8ee8fcc097beec98`. Alias stream SHA-256: `a9a3b7fc5f2a3abae1d545602531a5c85312d6fd8edce998f67f38c6677fbdcd`.
