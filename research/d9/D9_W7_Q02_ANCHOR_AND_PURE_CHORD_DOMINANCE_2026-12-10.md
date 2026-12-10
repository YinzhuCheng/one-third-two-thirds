# W7 Q02 follow-up: anchor and pure chord domination

For the 18 genuine q333 profiles with two real shallow anchors \(s=10,t=01\), both 30 and 03 and at least one 21 or 12, the 30--03 chord controls all anchor chords and all pure--pure chords after integration. This is **not** full sign closure: mixed--pure and mixed--mixed nonanchor chords remain.

Use the same genuine independent exponential gaps and weight \(W\) for all terms. Write \(x=g_2,c=g_3,y=g_4,S=x+c,T=c+y,M=x+c+y,Q=ST-c^2,u=xcy\), \(A=g_0+g_1,B=g_5+g_6\), and \(\kappa=Q/(ST)\). Use \(d_i=(M_{is}+M_{it})/2,\ e_{ij}=M_{ij}-d_i+d_j\), with same original observer windows.

## 1. Audit of the externally supplied anchor argument

The signed determinant numerator for \(2e_{sj}=C_{sjt}=-2e_{tj}\) for three distinct real labels is
\[
 -(A_j+B_j)Q+u(1-[x\in I_j]-[y\in I_j]),
\]
before multiplying the other four true window lengths, with \(A_j,B_j\) its outer left/right shell lengths. Indeed the linear coefficient of a gap in \(j\)'s interval is \(-Q\) per unit of far outside length, and the three actual near terms in \(x,c,y\) are respectively \(-u,+u,-u\). Any repeated anchor name gives zero for that repeated triple; duplicate window types are dealt with by true same-type exchangeability. In particular a chord from the left or right anchor to any pure point is also covered directly by §2 when the types are on opposite wings, and by type symmetry if the names coincide in type.

For a mixed \(j\), delete the five named length factors \(s,t,30,03,j\). Unique far slots \(g_0,g_6\) appear only in 30,03 and can be integrated with the same remaining product. Set \(\alpha=1+g_1,\beta=1+g_5\),
\[
 F=2\alpha\beta ST+(\alpha T+\beta S)Q,\qquad L=(\alpha+S)(\beta+T).
\]
The gap kernel to dominate is \(F(M+a+b)-[u+(a+b)Q]L\), where \(a=0\) or \(g_1\), \(b=0\) or \(g_5\), with at most one nonzero. Decompose at \(a=b=0\) as
\[
 \alpha\beta(2STM-u)
 +(g_1T+g_5S)(QM-u)
 +R_0,\qquad
 R_0=(S+T)(QM-u)-uST .
\]
The first term is positive. The extra left-shell term \(a(F-QL)\) has sole negative term \(-aQST\); the reserved \(g_1T(QM-u)\) pays it since \(T(QM-u-QS)=yT(cy+xy)\ge0\). The right side is its true reflection. No term pays twice; physical capacity makes two remote wings on the same mixed label impossible. Against any monomial \(x^i c^j y^k\) in the other two lengths, \(s_0=i+j+k\le2\), expansion and the elementary factorial rule give
\[
 \frac{\mathbb E[R_0 x^i c^j y^k]}
 {\mathbb E[u x^i c^j y^k]}
 \ge13+s_0-(s_0+4)j\ge3.
\]
For the first inequality, the positive part \((S+T)(QM-u)\) contains \(6xc^2y+5x^2cy+5xcy^2\); subtract the four terms \(u(c^2+cx+cy+xy)\) and use \(ik\le1\) under \(i+k\le2\). The remaining far gap powers have positive expectation. This verifies the submitted strict mixed-anchor dominance under the same true weight.

## 2. New pointwise pure-opposite reduction

For a pure left label with far shell length \(a\) and pure right label with far shell length \(b\), put \(p=a/(a+S), r=b/(b+T)\). Their conditional residual, twice its absolute value, is
\[
 2pr+\kappa(p+r-2pr).
\]
This follows from the comparisons with the two real 10/01 anchor distributions and their actual common near-core overlap \(c\); it also holds for actual anchor identities by the repeated-triple cancellation. Both partial derivatives are nonnegative: the first is \(\kappa+2(1-\kappa)r\), and the second symmetric. Thus the actual 30--03 pair pointwise dominates every pure-opposite pair, including 30--02. The conditional residuals of each such pair have a constant orientation sign, so the inequality persists under the same \(W/Z\). There is no changing the probability law when comparing pairs of this same true profile.

## 3. New same-wing dominance after integrating the two unique extremes

Reflect so 21 occurs. Then 20 cannot occur alongside 30 under the true left capacity, and no 30 or 03 may repeat. The sole pure same-wing pair not reducible by same-type symmetry to a shallow-anchor chord is 02--03. If 02 occurs, 12 is excluded, so only 02 and 03 include \(z=g_5\). Put \(D=g_6\), so \(B=z+D\).

For nested pure right windows 02 and 03 the conditional residual, twice the absolute value, is
\[
 \frac{D(2z+T\kappa)}{(B+T)(z+T)}.
\]
For a direct derivation, their comparison is \(D/(B+T)\), and their potential difference is \((1-\kappa/2)\) times the difference of escape probabilities \(B/(B+T)-z/(z+T)\). These give the expression above. It has a fixed orientation sign. In the top comparison use §2. Clear only the three genuine factors 30,03,02 and the two shallow anchor lengths, so both residual magnitudes lie under the same nonnegative remaining product \(W_2\). The difference of the two numerators is
\[
 ST\{(z+T)[2AB+(AT+BS)\kappa]-(A+S)D[2z+T\kappa]\}.
\]
The remaining two lengths contain none of \(g_0,g_6,z\). Integrate these three real gap variables using first moments one and \(\mathbb Ez^2=2\). Writing \(A'=1+g_1\) leaves the exact expression
\[
 2ST\{\,2A'(1+T)-S\,\}+Q\{A'T^2+S(3+T)\}.
\]
The second term is positive. For the first, \(A'\ge1\) gives
\(2A'(1+T)-S\ge2+c+2y-x\).
Expand \(STW_2\) in nonnegative gap monomials. The power of \(x\) in every term is at most three (one from \(S\), at most two from \(W_2\)); in its Gamma tilt the mean of \(2+c+2y-x\) is \(4+\deg c+2\deg y-\deg x\ge1\). Strict positivity follows in the true integral. Thus all pure--pure chords are covered, including the one same-wing pair that might have required a separate numerical check.

## 4. Remaining obligation

The earlier algebra pays the 30--03 chord itself; this proof eliminates all shallow-anchor and pure--pure competitors. Next focus on 21 paired with the **actual** extreme pure 30 and 03 in the same signed two-anchor kernel; nearby pure and other mixed competitors can then be compared if the geometry allows. No 18 keys are promoted until those remaining competitors (or a sufficient direct fixed-path guard) are paid. See [the earlier Q02 audit](./D9_W7_CLOSEOUT_PACKET_Q01_Q02_Q04_Q05_AUDIT_2026-12-10.md).
