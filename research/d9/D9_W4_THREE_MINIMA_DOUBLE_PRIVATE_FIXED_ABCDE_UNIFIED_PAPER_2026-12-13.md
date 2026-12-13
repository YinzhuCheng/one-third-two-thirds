# True double-private, original abcde: one common four-edge gate

Assume genuine D9 and exactly three actual minima a,b,c. In the complete real second layer \(L=\min(P\setminus\{a,b,c\})\), exactly d,e have genuine full predecessor set \(\{a\}\). The inherited fixed original reference on these names is \(a,b,c,d,e\). No other restriction on any member of L is needed. In particular, both real extra second-layer marks x and y in the last native branch may be private or shared with a, in either actual position consistent with the poset. In the uniform original full-extension law,
\[
3\Pr(b\prec a)+3\Pr(c\prec b)+2\Pr(d\prec c)+\Pr(e\prec d)>3.
\tag{1}
\]
This excludes all four actual forward comparisons being strictly >2/3. The original reference is not changed when reading a retained word, nor is any cutoff order used to assign prices.

## Exact full marked domain and one honest complement

Delete only the five named marks, keeping each complete actual retained order and integrating its true ordered simplex. Let \(A,B,C,D,E\) be the first actual retained successor coordinates, with endpoint 1 only if no remaining successor; denote the first retained coordinate by \(\xi\) (1 when none). Because no retained point is a predecessor of a mark, the genuine domain is \(a\in[0,A],b\in[0,B],c\in[0,C],d\in[a,D],e\in[a,E]\). The two real shared a relations give \(A\le\min(D,E)\); no independent normalization of their child windows is used. Every nondeleted point is above some actual second-layer point, which is either d, e, or has an actual predecessor b or c. Thus
\[
\min(B,C,D,E)=\xi.
\tag{2}
\]
This is the only use of the other actual second-layer marks: they can change any genuine cutoff and need not be artificially folded into a b- or c-only gate. The bounds on actual cutoff ranks are B,C≤6, D,E≤7 (four or three already used marked incomparabilities), and A≤D,E. The true endpoint 1 has its actual rank \(M+1\) with M retained labels.

Write the fixed score \(h=3[b<a]+3[c<b]+2[d<c]+[e<d]\). If \(a>\xi\), D or E cannot be the first role. If \(B=\xi\), then b<a is certain, already giving h≥3. If \(C=\xi\), then at a=t and fixed exterior coordinates \(b,c\) are independent root uniforms on \([0,B]\), \([0,C]\); the first two edges give at least \(3\xi/B+3(1-\xi/(2B))>3\). So the complementary domain has nonnegative true signed mass. On the remaining literal region \(a\le\xi\), replace the integration cap by \(A=\xi\), because the actual prior A is at least \(\xi\). The proof below is strict on that genuine region, even when the two actual outside branches lead to different first-cutoff roles.

## Same five-degree signed moment

On this region put \(W(t)=(D-t)(E-t)\),
\[
\begin{aligned}
J &= \int_0^\xi W(t)\,dt,\quad R=\int_0^\xi tW(t)\,dt,\quad L(T)=\int_0^\xi(T-t)^2\,dt,\\
K &=\int_0^\xi (E-t)[(C-t)^2-(C-D)_+^2]\,dt,\\
F_{BC}&=\begin{cases}B^2 &B\le C,\\2BC-C^2&B>C,\end{cases}\qquad
F_{DE}=\begin{cases}L(D)&D\le E,\\2J-L(E)&D>E.\end{cases}
\end{aligned}
\]
The unnormalized signed integral of \(3h-9\) is
\[
P=9CR+\tfrac92 F_{BC}J+3BK+\tfrac32 BCF_{DE}-9BCJ.
\tag{3}
\]
Indeed at a=t the conditional event b<a has probability t/B, c<b has probability \(F_{BC}/(2BC)\), d<c has probability \(((C-t)^2-(C-D)_+^2)/(2C(D-t))\), and e<d has the usual common-lower ratio, \( (D-t)/(2(E-t))\) if D≤E, \(1-(E-t)/(2(D-t))\) otherwise. Each is multiplied by the *same* genuine conditional mass \(BC(D-t)(E-t)\). This retains every actual same-slot multiplicity as volume of the corresponding marked simplex.

## Sparse common rank envelopes

Use independent unnormalized Gamma spacings in each actual retained ordered simplex. Equation (3) is homogeneous of degree five, so the radial normalization contributes a common positive factor. Sort true cutoff roles B,C,D,E, with any tie break. The first is \(\xi\) and its Gamma shape is 1; integer successive gaps \(i,j,k\) satisfy \(i+j+k\le6\). Shape zero is deterministic zero. Write \(U(n)=\binom n2\). The following rows give lower coefficients in the product Newton basis \( [u v w]=\binom iu\binom jv\binom kw\) for the unnormalized \(EP\); unlisted coefficients are nonnegative. Constant is 60 in every row.
\[
\begin{array}{c|rrrrrrrrrrr}
\text{first roles}&100&010&001&200&011&101&110&111&120&201&210\\\hline
B,C&48&42&6&18&0&-6&-15&-9&-12&-6&-12\\
B,D&48&12&6&0&0&-6&0&0&0&-6&0\\
B,E&48&24&6&0&-9&0&0&-3&0&-6&0\\
C&120&42&6&0&0&0&0&0&0&0&0\\
D&75&12&6&0&-3&-9&-6&-3&-6&-6&-3\\
E&93&24&6&0&-9&-3&-3&-6&-6&-3&-3
\end{array}
\]
Here is the exact direct extraction in fixed symbolic arithmetic. In (3) replace a sorted cutoff of position m by the corresponding partial sum of \(U_0,U_1,U_2,U_3\), \(\xi=U_0\). Use \(J=\xi DE-\xi^2(D+E)/2+\xi^3/3\), \(R=\xi^2 DE/2-\xi^3(D+E)/3+\xi^4/4\), \(L(T)=\xi T^2-\xi^2T+\xi^3/3\), and, with \(F=C^2-(C-D)_+^2\),
\[
K=\xi EF-\xi^2(F+2EC)/2+\xi^3(E+2C)/3-\xi^4/4.
\]
Resolve each plus branch by the numerical **role order**, not by a computed rank. In each monomial substitute \(U_0^q\mapsto q!\), and \(U_s^q\mapsto\sum_{v=1}^q q!\binom{q-1}{v-1}\binom{g_s}{v}\) for s>0,q>0, or 1 at q=0, the exact Gamma rising-factorial formula. The three B groups each have two possible orders of the other two roles; C,D,E each have six suffix orders. The listed values are componentwise lower coefficients across just those orders, dropping remaining nonnegative terms. For instance the two B,C rows share coefficients 60 at 000, 18 at 200, and \(-12\) at 120 and 210. This derives a small fixed collection of symbolic polynomial envelopes, not a check of any actual rank tuples.

## One rank budget pays every row

Write \(s=j+k\le6-i\). The lower envelope in the B,C row, including \(18 U(i)\), simplifies to
\[
60+48i+6s-3i(i+1)s+18U(i)+[36-3i^2-9is]j+3ij^2 .
\]
At i=0 it is positive immediately. For i≥1 the expression decreases in s at fixed i,j, so set \(s=6-i\). Its constant and linear coefficients as a quadratic in j are then \(c=96+15i-6i^2+3i^3\) and \(b=36+6i^2-54i\). Completion of the square gives positivity because
\[
12 i c-b^2=144(4i^3-22i^2+35i-9)>0.
\]
At i=1,2,3 the inner values are 8,5,6; for real i≥3 its derivative is positive and increasing. The rank variables j,k have not been enumerated.

For B,D the only debt is \(6ik+6U(i)k=3i(i+1)k\), which is bounded by \(3i(i+1)(6-i)<48i\) for i>0. For B,E, the debt involving i is \(3i k(j+i-1)\le(75/4)i<48i\), since \(j+i-1\le5-k\) when i>0. The residual \(60+24j+6k-9jk\) is positive: when both j,k>0 use \(jk\le9\) and \(24j+6k\ge30\), and otherwise no debt. C-first has no negative displayed coefficients.

For D-first, the row simplifies to
\[
60+i[75-(3i+6)s]+6s-3jk+j[6-i(3s-\tfrac32i-\tfrac92)].
\]
Use \((3i+6)s\le48\) and \(i(3s-\frac32i-\frac92)\le(9/2)i(3-i)\le9\) at integer i≥0. The bound is at least \(60+27i+6s-27-3j>0\). For E-first, the debt involving i, divided by positive i, is
\[
\tfrac32(i+1)s+6jk+3j(j-1) \le s[\tfrac32(i+1)+3(s-1)]\le75.
\]
The first inequality uses \(6jk+3j(j-1)=3s(s-1)-3k(k-1)\) for integer k; the second uses \(s\le6-i\), i≥1. This is paid by 93i and leaves the same positive \(60+24j+6k-9jk\). The i=0 case is that residual directly.

Thus (3) gives strict positive signed weight in every actual retained order. Adding the genuinely nonnegative late-a portion and restoring the actual simplex normalizations proves (1). The theorem covers the native abcde double-extra branch irrespective of the two extra names' literal positions, and also absorbs the earlier b-qualified/c-qualified abcde individual arguments at the mathematical level. It is confined to the fixed abcde projection; the other placements are covered by different applications of the common real insertion method.

## Original coverage and closure of the three-minimum bank

The independent original-key anti-join for the frozen width-four 085 source leaves **54 complete keys / 162 original aliases** in this projection, digest `41d16b51ec8c74b306b6c569ef14e4fea540dbde426d1a43a8900dd9f6eef6ee` (sorted normalized numeric tuples, comma-separated, one LF per key). These have two actual a-private children and two different additional second-layer children outside the respective true upper sets of b and c. This is an audited application, not an extra hypothesis of the theorem. The original reference and all true cutoffs are preserved. Earlier abcde results supplied some already credited keys, not an increment here.

The 54 are the disjoint complement of the 4,618 previously credited keys in the complete 4,672-key three-minimum bank. The final union is full within that bank; exact source matching audits coverage and does not decide the sign of (1). The mathematical proof and original-key replay were reviewed independently.
