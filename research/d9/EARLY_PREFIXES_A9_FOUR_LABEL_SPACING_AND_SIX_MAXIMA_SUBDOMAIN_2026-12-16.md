# True insertion spacing for three and four labels; one six-maxima A.9 subdomain

**Status:** independently checked. Part I proves original-law spacing for true insertion, with no width or incomparability-degree restriction unless expressly stated. Part II is a conditional replacement for the A.8.7 offsets and A.9 recurrence only in the stated \((1,2,3,8,L)\) subdomain. It does not close general width six or general six-maxima frontiers and does not assert the realizability of the specified parameters under all author premises. No original verifier was run, and this note makes no catalogue or grade change.

## Setup and sources

Let \(f(v)\) be the one-based rank in a uniformly random full linear extension and \(h_v=\mathbf E f(v)\). If \(T_v,S_v\) are the ranks of the true last predecessor and first successor, use \(0,n+1\) on their respective empty sets. Put \(w_v=\mathbf E(f(v)-T_v)=\mathbf E(S_v-f(v))\), and let \(a_v=\Pr(f(v)=T_v+1)\). Here \(x<y\) denotes a true poset relation. All terminating decimals are exact rationals. Throughout assume the author's \(\delta(P)\le q=.333334\). Number the labels by increasing mean rank; the means are distinct and all reverse comparison probabilities are at most \(q\).

Source: the author's [v2 paper](https://hexagonmath.org/pdf/2612.02085v2#page=40) and [pinned companion TeX](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/ranks/width-32-gap.tex.txt), blob 4f08f0cd3e84005213df079fc94a998ee5d541ae. In particular, L91–146 gives A.2's insertion/antichain rules, L154–217 the mean-rank orientation, L410–422 the original spacing rules, L693–696 the true floor/ceiling, and L705–724, L776–803, L854–912 and L919–934 the weighted-ideal and tight-neighbor bounds.

## I. Genuine insertion and mean-rank spacing

For \(J_v\) the true number of holes in the actual word after erasing \(v\), the uniform-on-holes rule uses the shorter word distributed as induced by the full law. Thus
\[
a_v=\mathbf E(1/J_v),\qquad w_v=(1+\mathbf E J_v)/2,\qquad
a_v\ge\frac1{2w_v-1},\qquad \sum_{v\in A}a_v\le1
\tag{1}
\]
for every true antichain \(A\). A.2.3 adds, for distinct \(x,y\) and \(k\ne0\),
\[
\Pr(f(y)-f(x)=k)\le \min(a_x,a_y).
\tag{2}
\]
This applies also to comparable \(x,y\): after erasing either one, the fixed nonzero rank difference allows at most one legal hole, and (1) restores the original weight.

### Three labels with comparable endpoints

Suppose \(h_x<h_y<h_z\), \(x<z\), and \(y\parallel x,z\). Let \(A\) be a true antichain all of whose points are incomparable to \(y,z\), and write \(S=\sum_{a\in A}a_a\), with \(S=0\) for the empty set. Then
\[
\boxed{h_z-h_x\ge2-2q+S.}
\tag{3}
\]
Indeed, with \(D=f(z)-f(x)\) and \(B=\{f(x)<f(y)<f(z)\}\), the union bound gives \(\Pr(B)\ge1-2q\), and word by word
\[
D\ge 1+[D\ge2]+[B,\ f(y)>f(x)+1].
\]
By (2), \(\Pr(D=1)\le a_z\) and \(\Pr(B,\ f(y)=f(x)+1)\le a_y\). Thus \(\mathbf ED\ge3-2q-a_z-a_y\ge2-2q+S\), since \(A\cup\{y,z\}\) is a true antichain. Duality gives the version in which \(A\) is incomparable with \(x,y\).

An integer-hole improvement to (1) is
\[
\boxed{w_v\ge4-6a_v,\qquad w_v\ge5-10a_v.}
\tag{4}
\]
Pointwise on the positive integer \(J=J_v\), these are \((1+J)/2\ge4-6/J\) and \((1+J)/2\ge5-10/J\), equivalently \((J-3)(J-4)\ge0\) and \((J-4)(J-5)\ge0\).

### Four consecutive real labels

Take four consecutive labels \(x_1,x_2,x_3,x_4\) in mean-rank order. Let \(A\) be a true antichain all of whose points are incomparable with all four, and again put \(S=\sum_{a\in A}a_a\). Then
\[
\boxed{h_{x_4}-h_{x_1}\ge
 \min\{2.3332,\ \max(2.043+.882S,\ 1.896+1.47S)\}.}
\tag{5}
\]
When the four contain no three-label antichain, also
\[
\boxed{h_{x_4}-h_{x_1}\ge
 \min\{2.3332,\ 1.1666+1/(1-S)\}.}
\tag{6}
\]
For instance, width at most six and \(|A|=4\) imply the hypothesis of (6). Since \(A\) can be enlarged by any one of the four, (1) gives \(S<1\).

Write \(g_1,g_2,g_3\) for the three real adjacent mean-rank gaps and \(\rho=.6666\). If a gap is at least one, the other two are at least \(\rho\), giving \(2.3332\). Otherwise adjacent labels are incomparable.

* If both \(x_1\parallel x_3\) and \(x_2\parallel x_4\), the two overlapping triples are true antichains. On either triple, summing (4) and (1) gives total wait at least \(\max(6+6S,5+10S)\). The author's original two-wait bound \(d\ge.387+.0735(w_x+w_y)\) on all three gaps now gives
  \[
  g_1+g_2+g_3\ge1.161+.147\max(6+6S,5+10S),
  \]
  which is the maximum in (5).
* If just one diagonal pair is comparable, use the orientation \(x_1<x_3\) without loss of generality by duality. The true antichain \(A\cup\{x_4\}\) in (3) gives \(g_1+g_2\ge2-2q+S+a_{x_4}\). The original maximum-wait bound gives \(g_3\ge.44+.0938w_{x_4}\). By (1), \(a_{x_4}+.0938w_{x_4}\ge .0469+2\sqrt{.0469}\). The resulting span is greater than \(2.25+S\), which dominates the right side of (5): for \(S\ge .0832\) it pays the cap; below this value it dominates both affine alternatives.
* If both diagonals are comparable then \(x_1<x_3\), \(x_2<x_4\). The gaps across these edges dominate \(w_{x_3}\) and \(w_{x_2}\), respectively. Since \(A\cup\{x_2,x_3\}\) is a true antichain, (1) and the two-term harmonic inequality give \(w_{x_2}+w_{x_3}\ge1+2/(1-S)\). Adding \(g_1+g_3\ge2\rho\) gives a span at least \(1.1666+1/(1-S)\). This also implies (5): \(1/(1-S)\ge1+S+S^2\), and both \(2.1666+S+S^2-(2.043+.882S)\) and \(2.1666+S+S^2-(1.896+1.47S)\) are positive. In the no-three-antichain case, the first two diagonal configurations are impossible, which proves (6).

In particular the unconditional bound in (5) is \(2.043\), instead of \(3\rho=1.9998\).

## II. A.9 on the specified six-maxima subdomain

Pass to the dual if needed and take an actual extremal ideal \(I=[m]\) with \(D_*=m-h_m\). Put \(t_j=h_m-h_{m-j}\), \(u_j=w_{m-j}\); \(t_m\) uses the true floor \(h_0=0\), and \(t_j\le j\). For \(\tau=.25\), use A.8.4 with \(F_j=\Gamma_j-\lambda_j(t_j+\tau)\) and \(D_*+1\le\tau+\sum_jF_j\). Suppose \(|\max I|\le6\) and the five positive nonfirst terms have distances exactly \(1,2,3,8,L\), \(L>8\). Assume the actual inequalities
\[
 t_4\ge3.98,\qquad t_2+u_2\ge6.265,\qquad t_3+u_3\ge6.265.
\tag{7}
\]
Require either width at most six for the full poset, or the reciprocal condition
\[
\frac1{2u_2-1}+\frac1{2u_3-1}\ge .2 .
\tag{8}
\]
The conclusion in this subdomain is \(D_*<1.791\). It uses both original A.7 spacing columns, not just the weakened .380 two-wait bound, and also uses the original base spacing \(\rho=.6666\).

### First threshold: the real four-label window

A.8.4 with \(\tau=0\), A.8.2 at each real tight neighbor and at most five nonfirst maxima give \(D_*\le5(.62)=3.1\). The two-sided spacing at the maximum-wait label, including a true floor or ceiling if needed, is \(.0938W_*-.56\le D_*\); hence \(W_*<40\), where \(W_*=\max_v w_v\). Here each nonfirst maximal label is incomparable with its immediately larger mean-rank label inside \(I\), because it is truly maximal and true relations respect mean rank.

Suppose \(t_7<6.265\). The four real labels at distances \(4,5,6,7\) are incomparable to each of the four maxima at \(2,3,8,L\). For \(8,L\) this follows from maximality and smaller mean rank. For \(2,3\), a true predecessor at distance \(j\in\{4,5,6,7\}\) would force \(t_j\ge t_i+u_i\), \(i=2,3\), by the comparable wait bound, contradicting (7). There is no reverse relation by mean rank. Thus the four maxima are a true common antichain for (5)–(6).

Let \(x=u_8\). By (5) without auxiliary points, \(t_7\ge3.98+2.043=6.023\). Since \(t_9\ge t_7+2(.44+.0938x)\) and \(t_9\le9\), we have \(x<11.2\). If (8) holds, the true common antichain mass obeys
\[
S>.2+1/21.4+1/79>.259.
\]
Equation (5) improves \(t_7\) to \(>6.256\) and the same two-sided inequality gives \(x<10\). Hence \(S>.2+1/19+1/79>.265\), and (5) gives \(t_7\ge6.26555\), a contradiction.

If instead width is at most six, the first four genuine adjacent gaps and \(t_4\le4\) give
\[
.0735u_0+.147u_1+.147u_2+.1673u_3\le2.399.
\tag{12}
\]
Here the first three gaps use the original sum-wait column and the fourth the original max-wait column. This implies \(u_2+u_3<16.32\), so (1) gives \(S>2/15.32+1/21.4+1/79>.18\). Since the four-window shares a true four-element antichain, width at most six prohibits a three-label antichain within the window. Formula (6) gives \(t_7-t_4\ge2.3332\), again a contradiction. Thus in either branch
\[
\boxed{t_7\ge6.265.}
\tag{13}
\]

### Second threshold: joint budget for the first three positive terms

For a positive term at \(j>0\), A.8.6 with the true tight neighbor gives
\[
F_j\le .62\left(1-\frac{t_{j-1}+.486}{u_j-(t_j-t_{j-1})+.236}\right),
\tag{14a}
\]
with positive denominator. This is the intersection bound of \(\lambda_j(u_j-t_j-\tau)\) and \(.62-\lambda_j(t_{j-1}+\tau+.236)\). For the first three distances write the denominator as \(d_i\), \(i=1,2,3\). Let
\[
p_3=\frac{.1673}{.9265},\quad
p_2=\frac{.147+.0735p_3}{.9265},\quad
p_1=\frac{.147+.0735p_2}{.9265},\quad
p_0=.0735(1+p_1).
\]
Using \(d_i\le .9265u_i-.0735u_{i-1}-.151\), the left side of (12) telescopes to
\[
p_0u_0+\sum_{i=1}^3p_i d_i
 \le 2.399-.151(p_1+p_2+p_3)<2.32 .
\tag{14}
\]
Consider the loss
\[
K=\frac{.25}{u_0}+.62\sum_{i=1}^3\frac{t_{i-1}+.486}{d_i}.
\]
If \(t_2\ge1.6\), weighted Cauchy gives \(K>(.14677+.22790+.35159+.48325)^2/2.32>.63\). The four rational lower square-root estimates are for \(.25p_0,\ .62p_1(.486),\ .62p_2(1.1526),\ .62p_3(2.086)\), respectively, using \(t_1\ge\rho\).

If \(t_2<1.6\), (7) gives \(u_2>4.665\). The first two gaps give \(t_2\ge.774+.0735(u_0+2u_1+u_2)\). In this branch \(X=p_0u_0+p_1d_1\) satisfies
\[
0<X\le .0799\left(\frac{.826}{.0735}-4.665\right)-.151(.1723)<.5:
\]
this uses \(p_0-.0735p_1=.0735<.0799,\ .9265p_1<2(.0799)\), and \(p_1>.1723\). Separate Cauchy bounds for the two groups of denominators give \(K>.3746^2/X+.8027^2/(2.32-X)\), with the second radical sum using \(t_2\ge2\rho\). The right side decreases on \(0<X\le .5\), and its value at \(.5\) is \(>.63\). In both branches \(F_0\le1-.25/u_0\) and (14a) now give
\[
\boxed{\tau-1+F_0+F_1+F_2+F_3<.25+1.86-.63=1.48.}
\tag{15}
\]

### Joint bound for distances \(8,L\)

Put \(y_0=6.265,\ x_*=(8.12-y_0)/.1876\), and set
\[
d(v)=.9062v-.204,\qquad B(y,v)=.62\left(1-\frac{y+.486}{d(v)}\right).
\]
The original maximum-wait spacing and (14a) give \(F_j\le B(t_{j-1},u_j)\). By (13) and \(t_9\le9\), \(x=u_8\le x_*\) and \(F_8\le B(y_0,x_*)<.142002\).

If \(L=9\), then \(F_8>0\) implies \(x>6.955/.9062\), whence \(t_8>6.265+.44+.0938(6.955/.9062)>7.42\). The two gaps around distance 9, using \(t_{10}\le10\) also when 10 is the true floor, give \(u_9<(9.12-7.42)/.1876\). Therefore \(F_9<B(7.42,(9.12-7.42)/.1876)<.02\), and (15) suffices.

If \(L\ge10\), let \(r=\rho/(1-\rho)\), \(e(x)=y_0-7\rho+2(.0938x-.2266)\), and \(V=u_L\). Both gaps around distance 8 are included in the span to \(L-1\), so \(t_{L-1}\ge \rho(L-1)+e(x)\). Also \(t_{L+1}\ge t_{L-1}+.88+.1876 V\) and \(t_{L+1}\le L+1\), with the real floor allowed. Eliminating \(L\) yields
\[
 t_{L-1}\ge Y(x,V):=(1+r)e(x)+r(.1876V-1.12),\qquad
 F_8+F_L\le B(y_0,x)+B(Y(x,V),V).
\tag{16}
\]
For fixed \(x\ge1\) the second term increases with \(V\): writing \(Y(x,V)+.486=A+.1876rV\), one has \(A=(1+r)e(x)-1.12r+.486\ge1.8192+.2132r>0\). Thus for \(V\le W\) use \(V=W\). The remaining expression increases with \(x\le x_*\) when \(W=40\) or \(26\), since the derivative has the sign of
\[
\frac{.9062(y_0+.486)}{d(x)^2}-\frac{.1876(1+r)}{d(W)},
\]
positive even at \(x_*\) for these two caps. All denominators are positive. With \(e(x_*)=3.0006\), rational substitution gives the following upper bounds (all decimal bounds in the last three columns are strict).
 
| \(W\) | \(Y(x_*,W)\), for orientation | \(B(y_0,x_*)\) | \(B(Y(x_*,W),W)\) | joint bound |
|---:|---:|---:|---:|---:|
| 40 | 21.76417036… | .142002 | .237271 | .380 |
| 26 | 16.51294589… | .142002 | .168776 | .311 |

The first cap \(W_*<40\) and (15) give \(D_*<1.86\). Hence \(.0938 W_*-.56\le D_*\) gives \(W_*<26\); the second cap gives \(D_*<1.48+.311=1.791\). No upper bound on \(L\) was assumed beyond its being a real label distance.

**Independent review receipt.** The three/four-label argument and specified six-maxima argument were checked separately against the original-law source, including the comparable use of A.2.3, the true-antichain hypothesis at each invocation, the \(t_7\) and \(K\) thresholds, the actual floor boundaries, and the final rational inequalities. The proof is for the stated conditional domain only.

## III. Complementary arbitrary-\(j,L\) subdomain via additive real-window surplus

**Status:** independently checked. This is a separate conditional criterion using the same original A.2 and A.6–A.8 bounds. It neither requires nor implies the hypotheses (7)–(8) as stated. No realization under all author premises is asserted, and no general six-maxima or width-six claim is made.

### How to reuse the four-label inequality

Index actual labels by distance from \(m\) as in Part II. Define \(E_j=t_j-\rho j\), \(\rho=.6666\). The actual increments of \(E_j\) are nonnegative. For a real four-label window \(C\), let \(A(C)\) be any true antichain of frontier maxima incomparable to all four labels, and put \(S(C)=\sum_{a\in A(C)}(2w_a-1)^{-1}\). By (1) this is a lower bound for its true common immediate probability mass. Define
\[
\phi(S)=\min\{2.3332,\max(2.043+.882S,1.896+1.47S)\}-1.9998.
\]
Formula (5) gives at least \(\phi(S(C))\) in surplus across the three actual gaps of \(C\). If windows \(C\) in a real distance interval \([a,b]\) have nonnegative weights \(\theta_C\), and every actual gap is in windows of total weight at most one, then
\[
\boxed{E_b-E_a\ge\sum_{C\subseteq[a,b]}\theta_C\phi(S(C)).}
\tag{17}
\]
Indeed, multiply the window inequalities and sum; the coefficient of each nonnegative actual increment is at most one. Windows can share endpoints or overlap under this explicit constraint, but the gaps are not independent resources.

### Exact new entrance

Keep the original \(q=.333334\), extremal ideal \([m]\), at most six true maxima, and \(\tau=.25\). Require that the five nonfirst positive terms have real distances \(1,2,3,j,L\) with \(4\le j<L\), without separate upper bounds on \(j,L\). Set \(\eta=1-\rho=.3334\) and
\[
 E=t_{j-1}-\rho(j-1),\qquad
 H=t_{L-1}-t_{j+1}-\rho(L-j-2)\quad(L\ge j+2).
\]
Here \(H\) is nonnegative and excludes the two gaps around distance \(j\); it is zero at \(L=j+2\). The relevant criterion is
\[
\boxed{
  L=j+1:\ E\ge .95;\qquad
  L\ge j+2:\ E\ge .95,\quad E+.27H\ge1.78.
}
\tag{18}
\]
Under the appropriate branch, \(D_*<1.7921\), with \(D_*<1.7683\) in the adjacent branch. As in Part II, both original A.7 spacing columns and the base \(\rho\) remain in use.

The leading three terms still use real consecutive gaps, so the first four gaps and \(t_4\le4\) give (12) without the lower threshold on \(t_4\). With the positive weights \(p_i\) from Part II, the exact right side of (14) is \(36895729279239/15906193692500<2.3196\). The same Cauchy step, now with just \(t_1\ge\rho,\ t_2\ge2\rho\), gives
\[
 K>\frac{(.14677+.22790+.35159+.45129)^2}{2.3196}
 =\frac{554649601}{927840000}>.5977.
\]
The four radical lower bounds follow by squaring against \(.25p_0,\ .62p_1(.486),\ .62p_2(1.1526),\ .62p_3(1.8192)\). Thus
\[
 \tau-1+F_0+F_1+F_2+F_3<.25+1.86-.5977=1.5123.
\tag{19}
\]

### Two delayed terms: elimination of the actual distances

Put \(x=u_j,\ V=u_L,\ X=.9062x-.204,\ Z=.9062V-.204\), and \(r=\rho/\eta\). Their denominators are positive; (14a) still applies using each actual tight neighbor. The two true gaps around \(j\) give \(t_{j+1}\ge t_{j-1}+.88+.1876x\), and \(t_{j+1}\le j+1\) gives
\[
 t_{j-1}\ge(1+r)E+r(.1876x-1.12).
\tag{20}
\]
In the delayed branch \(L\ge j+2\) the two gaps around \(j\) are both before the interior segment defining \(H\). Consequently the surplus by distance \(L-1\) is at least \(E+.1876x-.4532+H\). Apply the same real-neighbor elimination (20) at distance \(L\) with this surplus. With
\[
 k=.1876/.9062,\quad \alpha=rk,\quad h=(1+r)k,\quad
 \beta=(1+r)E+r(.204k-1.12)+.486,\quad C=(1+r)(.204k-.4532),
\]
the two estimates (14a) become
\[
F_j+F_L\le1.24(1-\alpha)-.62\left(
\frac{\beta}{X}+\frac{\beta+C+(1+r)H+hX}{Z}\right).
\tag{21}
\]
The quantities \(\beta\) and \(\beta+C+(1+r)H\) are positive: the first uses \(E\ge .95\); for the second, \(E+H\ge1.78\) by (18) and \(H\ge0\), and substitution at \(1.78\) in the affine expression gives a positive lower bound.

If \(W_*\le W\), set \(Z_W=.9062W-.204\), replace \(Z\) by \(Z_W\) in the losses and apply AM–GM to \(\beta/X+hX/Z_W\). With \(T_W(E,H)\) denoting the resulting upper bound, this gives
\[
 F_j+F_L\le T_W(E,H)
 :=1.24(1-\alpha)-.62\left(
 \frac{\beta+C+(1+r)H}{Z_W}+2\sqrt{\beta h/Z_W}\right).
\tag{22}
\]
This is nonincreasing in each of \(E,H\). For \(.95\le E\le1.78\) use \(H=(1.78-E)/.27\); the expression is affine minus the square root of a positive affine function of \(E\), hence convex and maximized at an endpoint. For \(E\ge1.78\) use \(E=1.78,H=0\). The exact rational threshold comparisons, obtained by isolating the square root with its correct sign and squaring, are:
 
| \(W\) | \(T_W(.95,.83/.27)\) | \(T_W(1.78,0)\) |
|---:|---:|---:|
| \(40\) | \(<.3923\) | \(<.3731\) |
| \(26.5\) | \(<.2705\) | \(<.2797\) |

The original six-maxima initial bound \(W_*<40\) proved in Part II uses neither (7) nor (8). With (19) the first line gives \(D_*<1.9046\); two-sided spacing \(.0938W_*-.56\le D_*\) then gives \(W_*<26.5\). The second line gives \(D_*<1.5123+.2797=1.7920<1.7921\). Floor endpoints are treated as actual universal endpoints as before.

### Adjacent terms: spend the shared gap once

If \(L=j+1\), the three actual gaps from \(j-1\) to \(j+2\) have sum at least
\[
 (.44+.0938x)+(.387+.0735(x+V))+(.44+.0938V)
 =1.267+.1673(x+V).
\]
Here the inner gap is counted only once. Combining this with \(t_{j+2}\le j+2\) and \(t_{j-1}=\rho(j-1)+E\) yields \(t_{j-1}+.486\ge K_0(X+Z)+b\), where
\[
K_0=.1673r/.9062,\qquad b=(1+r)E+.486+.408K_0-1.733r>.021 .
\]
The second previous span is \(t_j\ge t_{j-1}+.44+.0938x\). Put \(H_0=.0938/.9062\). In (14a) the combined loss subtracted from \(1.24\) is therefore at least
\[
 .62\left(2K_0+K_0 Z/X+(K_0+H_0)X/Z+b/X+(b+.44+.204H_0)/Z\right).
\]
AM–GM and \(W_*<40\) give
\[
 F_j+F_{j+1}\le 1.24-.62\left[
    2K_0+2\sqrt{K_0(K_0+H_0)}
    +\frac{2b+.44+.204H_0}{.9062\cdot40-.204}\right]<.256.
\]
The last inequality uses \(E\ge .95\) and is checked by a rational square after isolating the positive radical. Equation (19) now gives \(D_*<1.7683\).

**Scope and review.** The real-window accumulation rule, exact leading denominator budget, delayed elimination and both rational endpoint rounds, and the single use of the shared adjacent gap were independently checked. Criterion (18) does not use the special conditions (7)–(8), and those special conditions have not been assumed to imply (18). Only within this additional criterion are the original A.8.7 offsets and A.9 recurrence unnecessary. No original checker was run.

## IV. All actual terminal distances in the \((0,1,2,3,7,L)\) profile

**Status:** independently checked. In the original \(q_0=.333334\) setup of Parts I–II, take the true extremal ideal \(I=[m]\) whose **complete** maximal-label distance profile is \((0,1,2,3,7,L)\), \(L\ge8\). All five nonfirst contributions at \(\tau=.25\) must be strictly positive. Under these assumptions,
\[
\boxed{D_*<1.790.}
\]
This proof does not require (7), (8), or (18). It does not prove that all these premises are jointly realizable, and it does not settle other six-maxima profiles. Retain the author's true A.2 law, all three original spacing inputs and the A.8.1–2 bounds. The A.8.6 intersection argument (14a) applies at \(\tau=.25\) by its algebra; no original A.8.7 offsets or A.9 grid are used for this profile.

### True shared antichain for the three omitted labels

Write \((a,b,c,d,e,f)=(u_0,u_1,u_2,u_3,u_7,u_L)\). As in Part II, the six true maxima imply \(D_*\le3.1,\ W_*<40\). If \(d>4\), distances \(4,5,6\) are each incomparable to the three true maxima at \(3,7,L\). For distances \(7,L\) this follows from maximality and their smaller mean ranks. For distance 3, \(t_3\ge2\rho+.44+.0938d>2.1484\) and \(t_6\le6\). An omitted label below this maximum would need mean gap at least \(d>4\), incompatible with \(t_6-t_3<3.8516\); the opposite true order is forbidden by mean rank.

Set \(S=(2d-1)^{-1}+(2e-1)^{-1}+1/79\). Since \(F_7>0\) implies \(e>7\rho+.25\), one has \(1/79<S<.28\). The following lower bound holds:
\[
 t_6-t_4\ge B,\qquad
 B=\begin{cases}
 1.3332,&d\le4,\\
 .774+.0735\bigl(2+5.828(.7+S)/.85^2\bigr),&d>4.
 \end{cases}
\tag{23}
\]
For \(d\le4\) use the base gap twice. For \(d>4\), if the omitted labels form an antichain, their true immediate probabilities \(p_4,p_5,p_6\) sum to at most \(1-S\), by (1) on the union with the three true maxima. Applying weighted Cauchy to (1) gives \(u_4+2u_5+u_6\ge2+(3+2\sqrt2)/(1-S)\). The tangent inequality \(1/(1-S)\ge(.7+S)/.85^2\) and \(3+2\sqrt2>5.828\) give (23) by the two original sum-wait estimates. If an adjacent omitted pair is comparable the span is at least \(1+\rho\); if only its two endpoints are comparable, (3) with the three true maxima gives at least \(2-2q+S\). Each exceeds the \(d>4\) expression in (23) on \(1/79\le S\le.28\): the first comparison is weakest at \(S=.28\), with exact margin \(2972629/18062500>0\); the second is weakest at \(S=1/79\), with margin \(14082433/5707750000>0\).

### Two rational supporting planes for the first five maxima

Use
\[
\begin{array}{ll}
g_1=.387+.0735(a+b),&g_2=.387+.0735(b+c),\\
g_3=.387+.0735(c+d),&g_4=.44+.0938e,\quad
T=g_1+g_2+g_3+.44+.0938d+B,\quad h=T+2g_4 .
\end{array}
\]
These are lower bounds on actual gaps as needed: \(T\le t_6\), \(h\le t_7+g_4\le t_8\le8\). Set
\[
 K=\frac{.25}{a}
 +\frac{.62(.486)}{b-g_1+.236}
 +\frac{.62(g_1+.486)}{c-g_2+.236}
 +\frac{.62(g_1+g_2+.486)}{d-g_3+.236}
 +\frac{.62(T+.486)}{e-g_4+.236}.
\]
The physical terms have positive denominators, by positivity and the actual A.8.6 bounds. Formula (14a), \(F_0\le1-.25/a\), and \(D_*+1\le\tau+\sum_iF_i\) give \(D_*\le2.73-K+F_L\).

For \(\mu>0\), \(J_\mu=2.73-K+\mu(8-h)\) is concave in the logarithms of the five variables on the larger domain of positive denominators. Indeed each denominator is a positive monomial times \(1\) minus a sum of positive monomials; its logarithm is concave and this domain is convex in log coordinates. Numerators are positive sums of log-convex monomials and, in the \(d>4\) formula, positive multiples of \((2v-1)^{-1}\), also log-convex for \(v>1/2\). Thus each ratio is log-convex and consequently convex, as is \(h\). On the low branch the formula for \(B\) is its constant extension, also used when taking a test step across \(d=4\); for the high branch use its rational expression. The support centers need not obey the additional physical bound \(h\le8\), which is imposed only on the actual comparison points.

| Actual branch | Rational support point \((a,b,c,d,e)\) | \(\mu\) | Strict upper bound on \(J_\mu\) there | Certified log-gradient |
|---|---|---:|---:|---|
| \(d\le4\) | \((2.34254,2.48050,4.39230,4,12.44201)\) | .12882 | 1.565182 | absolute \(<4\cdot10^{-6}\) except \(d\), which is in \((.34251,.34253)\) |
| \(d>4\) | \((2.28305,2.41847,4.25858,6.12683,10.22366)\) | .21219 | 1.616263 | all absolute \(<6\cdot10^{-6}\) |

One exact check of the derivative bounds multiplies or divides a single support coordinate by \(r=1+10^{-6}\). The forward and backward log-slopes enclose the log derivative by concavity; substitute \(10^{-6}-10^{-12}<\log r<10^{-6}\) with the appropriate sign in each rational comparison. All evaluations are on the positive-denominator domain. In the low branch the positive \(d\) gradient has nonpositive supporting-plane increment because actual \(d\le4\). All other coordinate log displacements have absolute value \(<4\), since the centers and actual waits are in \([1,40)\). Thus \(J_\mu<1.565182+4(4\cdot10^{-6})(4)\) in the first row and \(J_\mu<1.616263+5(6\cdot10^{-6})(4)\) in the second. Since both \(\mu\ge.125\) and \(8-h\ge0\) at the actual points,
\[
 2.73-K\le1.61639-.125(8-h).
\tag{24}
\]

### Terminal estimate for every actual \(L\)

Put \(z=8-h\ge0,\ y=t_{L-1}\). Equation (14a) and maximum-wait spacing show \(F_L\le .62(1-(y+.486)/(.9062f-.204))\). Establish
\[
F_L\le .173+.125z+.27(D_*-1.790)_+ .
\tag{25}
\]
For \(8\le L\le20\), take lower and upper bounds \(y\ge Y,\ f\le U\) as follows.

* \(L=8\): \(y=t_7\), and \(2t_7-h\ge t_6\ge3.9996\); take \(Y=(h+3.9996)/2\). Also \(h\le y+.44+.0938e\), and the two true gaps from distance \(7\) to \(9\) give \(9\ge y+.827+.0735e+.1673f\). Substitution for \(e\), then for \(y\) with coefficient \(1-.0735/.0938>0\), gives \(U=(8.173-Y-(.0735/.0938)(h-Y-.44))/.1673\).
* \(9\le L\le17\): use \(Y=h+\rho(L-9)\) from \(h\le t_8\). The two gaps around the final maximum and \(t_{L+1}\le L+1\) give \(U=(L+.12-Y)/.1876\).
* \(18\le L\le20\): in the preceding bound for \(Y\), add \(.162\) using the three disjoint gap windows \([8,11],[11,14],[14,17]\). Their common true singleton maximum is distance \(L\), of immediate probability \(>1/79\); (5) gives each window more than \(.054\) extra. Keep the same formula for \(U\).

All occurrences of \(t_{L+1}\) above (including \(t_9\) at \(L=8\)) are valid when the cutoff is the virtual universal bottom: use \(t_m=h_m-h_0\), \(h_0=0\), and its true boundary gap bound. For the three finite terminal ranges, if \(.447-.125z\le0\) then \(.62\) already implies (25). Otherwise the sufficient inequality is
\[
 .62(Y+.486)-(.447-.125z)(.9062U-.204)>0 .
\]
It is affine in \(L\) within each of the two ranges \(9\)–\(17\) and \(18\)–\(20\). At \(L=8,9,17,18,20\) it is a quadratic in \(z\) with positive leading coefficient; the all-real minima, multiplied by \(10^6\) and rounded down, are respectively \(391962,1058442,370325,553921,11802\), by evaluating the constant term minus the squared linear coefficient over four times the leading coefficient. This proves (25) without its final positive-part term for \(L\le20\).

For \(L\ge21\), first replace the **actual** \(y\) by the controlled lower bound \(Y=h+12\rho=15.9992-z\). Let \(\Delta=(D_*-1.790)_+\). Then \(f\le25.1+\Delta/.0938\) by the same global two-sided spacing. At \(f=25.1\) the terminal upper bound with this \(Y\) has intercept \(9387451/56354050<.16658\) and slope \(31000/1127081<.028\) in \(z\). For \(v\ge25.1\), \(Y+.486\le16.4852<.9062(25.1)-.204\le.9062v-.204\). Thus, after replacing \(y\), the derivative in \(\Delta\) at \(v=25.1+\Delta/.0938\) is at most
\[
\frac{.62(.9062)}{.0938(.9062(25.1)-.204)}
=\frac{140461000}{528600989}<.27.
\]
Together these bounds give (25) for \(L\ge21\).

Combining (24) and (25) gives \(D_*\le1.78939+.27(D_*-1.790)_+\), which rules out \(D_*\ge1.790\). Independent reviews recomputed the two support rows and actual branch signs, the true omitted-label antichain and floor use, and the rational terminal cutoffs; the long-distance derivative is only used after replacing \(y\) by \(Y\). No legacy verifier was run.
