# A universal fixed three-comparison inequality for the six-point C ideal

**Theorem.** Retain a true six-label lower ideal \((a,b,u,v,c,r)\) with full strict predecessor masks \((0,0,1,1,2,3)\) in a finite \(D9\) poset. Every exterior label is truly above \(a\), and is above at least one of \(c,r,(b\text{ and }v),(u\text{ and }v)\). There is no required particular bare \(r\)-successor, and no width or assumed order of other exterior labels. With \(\delta_E=3\Pr(E)-1\) in the full genuine uniform linear-extension law,
\[
10\delta_{v<u}+9\delta_{c<v}+10\delta_{r<c}>0. \tag{1}
\]
All three are genuine fixed inverse directions of any original reference with \(u\prec_T v\prec_T c\prec_T r\). This is a fixed price \(10:9:10\), replacing \(1:1:2\), not a certificate for the old weighted score. In particular any two additional actual minimal labels \(S,T\) with masks in \(\{11,13,15\}\) remain real, unchanged exterior labels in the proof. It includes the full \((11,13)\), \((13,13)\), and two-D11 geometry if valid in the original width. See the separate source ledger for the original references covered by these hypotheses.

## Exact word law and local six-mark calculation

Fix a genuine exterior word; use actual first successor cutoffs for the six marks and the true sentinel if absent. Use independent rate-one exponential gaps on its order simplex, dividing all homogeneous signed volumes of degree six by the same positive radial factor. This is equivalent to exact ordered-simplex moments by Gamma/Dirichlet factorization. The first exterior coordinate is \(\xi\). A legal low ideal \(J\) before this first exterior has low-order prefactor \(\xi^{|J|}/|J|!\) of expectation 1, independent of the residual increments. Extra predecessors of the true first exterior force zero residual cutoff for omitted marks, so the same formulas produce zero when infeasible. The case of no exterior is all six low and is strictly positive.

Write capital \(U,V,C,R,B\) for true residual cutoff lengths after \(\xi\); write lower case \(c_*,r_*,b_*\) for the corresponding integer shapes. As \(b<c,r\), \(B\le\min(C,R)\). D9 gives \(c_*\le5,r_*\le6\): c spends four actual incomparable marked places (a,u,v,r); r spends three (u,v,c). Every exterior before its first successor is incomparable since the marked ideal is genuine, including the true terminal case. The actual first exterior forces one of low supports \(19,35,11,13\) according to the stated true support rule, with priority in this order on overlaps.

For fixed low ideal \(J\), let \(N\) count low orders. For each event already determined by low positions, its column in the table is its number of winning low orders (both labels high denoted by '*'). The constant coefficient of raw score \(3(10[v<u]+9[c<v]+10[r<c])-29\) is \(30N_1+27N_2+30N_3-29N\). A high unresolved comparison adds its genuine winning high volume multiplied by \(30N\) (or \(27N\) for \(c<v\)).
\[
\begin{array}{c|r|rrr|r}
J&N &v<u&c<v&r<c&\text{constant}\\\hline
11&3&3&0&*&3\\
13&2&1&0&*&-28\\
15&8&4&0&*&-112\\
19&3&*&3&0&-6\\
23&6&0&6&0&-12\\
27&6&6&3&0&87\\
31&20&10&9&0&-37\\
35&2&*&*&2&2\\
39&5&0&*&5&5\\
43&5&5&0&5&155\\
47&18&9&0&18&288\\
51&5&*&5&2&50\\
55&16&0&16&7&178\\
59&16&16&8&7&442\\
63&70&35&33&32&871
\end{array}
\]
These are just counts on the named six-point ideal, obtained by deleting one maximal label at a time, with the fixed comparator added only when both its labels are low. The rest of the argument proves the sign uniformly from genuine inequalities, not from profile signs.

## Actual c-first and r-first

If r-first (support 35), every admissible low row has nonnegative constant, and all-low gives strict positivity. If c-first (support 19), let \(A_0\ge0\) be the true high area \(v<u\) in \(V,U\). The exact raw average is
\[
 E[871+442U+178V-37R+50UV+87UR-12VR-6UVR+(150+90R)A_0].
\]
Use true common exponential increments. Expanding \(V\) or \(UV\) as nonnegative degree-one or degree-two monomials, each unit of total degree can increase the mean of the actual prefix \(R\) by at most one. Hence \(E[VR]\le7EV\), \(E[UVR]\le8E[UV]\). The resulting lower bound is \(649+442EU+94EV+2EUV+87EUR\). This is a uniform strict margin.

## Actual v with either b or u first

Let \(A\) be actual area for \(r<c\) in \(R,C\). Both supports have the same part, from rows 15,31,47,63:
\[
 F_{\rm base}=E[871-37R+288C-112CR+240A]. \tag{2}
\]
If true b and v are low (support 11), all other rows add nonnegative terms; specifically 11 adds \(3UCR+90UA\), 27 adds \(87UR\), 43 adds \(155UC\), and 59 adds \(442U\).

For support 13, with true v,u low and b unfixed, the only additional row is 13. At true high coordinate \(b=\beta\in[0,B]\) both \(r,c\) have common release \(\beta\). Write \(M=\int_0^B(C-\beta)(R-\beta)\,d\beta\) and \(A_h\) for the corresponding true winning \(r<c\) volume after integrating b. The signed row is \(-28M+60A_h=10(-3M+6A_h)+2M\). If \(R\le C\), the high winning area is at least half its total at each \(\beta\), so the row is nonnegative; also \(A=CR-R^2/2\ge CR/2\) in (2). This gives strictly positive (2) since \(r_*\le6\).

If \(C\le R\), the winning area at each \(\beta\) is \((C-\beta)^2/2\). Thus the row is at least
\[
 -30(R-C)(BC-B^2/2)\ge-\tfrac{30}{2}(R-C)C^2.
\]
The same lower estimate is harmless in actual support 11, which has no such debt. The actual \(R-C\) increment is independent of \(C\); also \(E[CR]=c_*(r_*+1)\) and \(EA=c_*(c_*+1)/2\). Consequently the raw average is at least
\[
871-37r_*+(296-112r_*)c_*+120c_*^2
            -15(r_*-c_*)c_*(c_*+1).
\]
As a function of allowable \(r_*\ge c_*\) this decreases; bound by setting \(r_*=6\). The resulting
\[
649-466c_*+45c_*^2+15c_*^3
 =(c_*-2)(c_*-3)(15c_*+120)+44c_*-71
\]
is strictly positive: the product is nonnegative at every integer \(c_*\ge2\) and the remainder is at least 17; \(c_*=0,1\) give \(649,243\). This is a single signed factorization, not a sign sweep of charts. These cases exhaust the true exterior words and prove (1).


The degree-one and degree-two tilted cutoffs above are instances of the [common Gamma moment identities](D9_GAMMA_GAP_MOMENT_IDENTITIES.md).
