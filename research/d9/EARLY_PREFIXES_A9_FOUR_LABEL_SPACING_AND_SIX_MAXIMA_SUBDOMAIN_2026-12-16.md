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

## V. All actual terminal distances in the \((0,1,2,3,6,L)\) profile

**Independently checked conditional result.** Keep the original \(q_0=.333334\) hypothesis, the actual extremal ideal, complete profile \((0,1,2,3,6,L)\), \(L\ge7\), and all five nonfirst terms positive at \(\tau=.25\). Then \(D_*<1.7925\). This uses both original A.7 columns, the base spacing and A.8 bounds; it does not use A.8.7 or the A.9 grid in this profile. Source development: director's fixed turn 01a27c49-8d92-70b3-b3ad-71fa17fb1fc3. No realization under all the author hypotheses is asserted.

### Front bound, with changing signs at the new offset

Let \((a,b,c,d,e,f)=(u_0,u_1,u_2,u_3,u_6,u_L)\) and \(\rho=.6666\). Put
\[
(g_1,g_2,g_3,g_4)=(.387+.0735(a+b),.387+.0735(b+c),.387+.0735(c+d),.44+.0938e),
\quad T=g_1+g_2+g_3+.44+.0938d+\rho .
\]
Here \(T\le t_5\), and for the **actual** \(h=t_6+g_4\), \(z=7-h\ge0\), we have \(h\ge h_0=T+2g_4\). Use \(\tau=.5\) in A.8.4 and the same algebra as (14a), now with \(\tau+.236=.736\). Let \(I\) consist of the positive new terms among \(1,2,3,6\). The front (including \(\tau-1+F_0\), excluding \(F_L\)) is at most
\[
 B_I=.5-.5/a+\sum_{i\in I}\left(.62-.62\,\frac{Y_i+.736}{v_i-g_i+.236}\right),
 \qquad (v_i;Y_i)=(b,c,d,e;\ 0,g_1,g_1+g_2,T),
\]
where the fourth entries and \(g_4\) correspond to distance 6. The omitted terms are bounded by zero. If 6 is omitted, \(F_6(.25)>0\) still gives \(e>t_6+.25\); together with \(h\ge T+.88+.1876e\) it gives
\[
 h\ge h_1=\frac{1.0938(T+.88)-.1876(.19)}{.9062}.
\]

For zero or one omitted term use the following rational supports for the function, jointly concave in the log coordinates, \(B_I+\mu(7-h_0)\), replacing \(h_0\) by \(h_1\) when 6 is omitted. Concavity on the larger positive-denominator log domain follows by the same monomial factorization as in §IV. The supports themselves need not have \(h_0\le7\). The strict point values, the free log-gradients \(<7\cdot10^{-6}\) in absolute value, and the indicated boundary signs follow from the two exact difference quotients at multiplication and division by \(1.000001\) (the log enclosure in §IV). Each boundary gradient has nonpositive increment on the specified actual domain; the omitted-6 coordinate \(e\) has exactly zero derivative. Since actual waits and these centers are in \([1,40)\), padding by \(.00015\) suffices, with \(\mu\ge.17\) and \(z\ge0\).

| Case | \((a,b,c,d,e)\) | \(\mu\) | Strict support value upper bound |
|---|---|---:|---:|
| all positive | \(3.02446,2.76654,4.34817,5.78603,8.61533\) | .27146 | 1.606003 |
| all positive, \(e\le7.5\) | \(3.24845,2.96874,4.75610,6.40220,7.5\) | .20101 | 1.588339 |
| omit 1 | \(3.45835,1,4.43749,6.07961,9.49777\) | .21523 | 1.340565 |
| omit 2 | \(3.95232,3.46219,1,6.24643,9.91969\) | .19383 | 1.450426 |
| omit 3 | \(4.06549,3.71802,6.10286,1,10.35510\) | .17462 | 1.551856 |
| omit 6 | \(3.49532,3.19268,5.22133,7.11678,1\) | .20302 | 1.545056 |

For at least two omissions, use the **actual** front contributions with \(t_{r-1}\ge\rho(r-1)\) at \(r=1,2,3,6\), not the enlarged \(Y_i\)-based bound. In \(h_0=3.1476+.0735a+.147b+.147c+.1673d+.1876e\), put \(k_r=(.147,.147,.1673,.1876)\). After adding \(.17z\), the constant is \(.5+.17(7-3.1476)=1.154908\). The head loss \(.5/a+.17(.0735)a>.158\). All four \(u_r>\rho r+.25\) by old positivity, giving the all-omitted baseline loss \(\sum_r .17k_r(\rho r+.25)=.261984807\). An active term may gain at most \(.62\) minus the excess of \(2\sqrt{.62(\rho(r-1)+.736)\cdot .17k_r}\) above its baseline, by (14a) and the denominator bound \(\le u_r\). The four excesses exceed \(.1906,.2552,.3180,.4317\). Taking the two largest possible gains gives a bound \(<1.529123193\) after adding \(.17z\). In particular the total front obeys, in all cases,
\[
 \mathrm{front}< \begin{cases}1.58850-.17z,& e\le7.5,\\1.60616-.17z,&e>7.5.\end{cases}
\tag{26}
\]

### Real windows and terminal estimate

As before \(W_*<40\). From \(5\rho+2g_4\le7\) follows \(e<14.857\). In the use domain **\(L\ge17,\ e>7.5,\ z\le.3\)**, \(t_6+e=h-.44+.9062e>13.0565\); thus distance 6 is incomparable with every real label at \(7,\ldots,13\), by the true comparable wait bound and mean-rank order. Distance \(L\) is incomparable with all labels in \(7,\ldots,16\) by maximality and mean-rank order. The real nonoverlapping gap windows \([7,10],[10,13],[13,16]\) each have singleton \(L\) mass at least \(1/79\), and the first two have in addition distance 6 mass at least \(1/29\). By (17) their combined excess is greater than \(3(.0432+.882/79)+2(.882/29)>.2239\); the affine branch of (5) is safely below the cap at these selected lower masses. Use \(H=.223\) in this domain, \(H=.162\) otherwise for \(17\le L\le19\), and \(H=0\) for \(L\le16\).

Write \(y=t_{L-1}\). At the new offset, if \(F_L>0\), it is at most \(.62(1-(y+.736)/(.9062f-.204))\), and otherwise it contributes at most zero. For \(L=7\), use
\[
Y=(h+3.333)/2,\quad U=\bigl(7.173-Y-(.0735/.0938)(h-Y-.44)\bigr)/.1673 .
\]
Indeed \(2t_6-h\ge t_5\ge3.333\), and the real gaps from 6 to 8 give \(8\ge y+.827+.0735e+.1673f\). Substitute \(e=(h-y-.44)/.0938\) and then \(y\ge Y\), whose coefficient \(1-.0735/.0938\) is positive. For \(8\le L\le19\), the true lower bound \(t_7\ge h\), windows and real last two gaps instead give
\[
Y=h+\rho(L-8)+H,\quad U=(L+.12-Y)/.1876.
\]
Thus \(y\ge Y,\ f\le U\) in each relevant case. The actual final gaps can include the virtual universal bottom at distance \(m\). Put \(A=.1863\) for \(e>7.5\), and \(A=.194\) otherwise. The target \(F_L\le A+.17z\) is immediate when \(F_L\le0\) or \(.62-A-.17z\le0\); otherwise it follows from positivity of
\[
 Q(z)=.62(Y+.736)-(.62-A-.17z)(.9062U-.204).
\]
The expression is affine in \(L\) along each interval and quadratic in \(z\). Rational completion of the square (or the endpoint \(z=.3\) where the indicated constraint is active) gives the following strict lower bounds. Increasing \(A\) is harmless on the actual positive-denominator domain, so the rows with \(A=.1863\) also cover the smaller-\(e\) branch when the \(H\) bound used is valid.

| \(L\) | \(A\) | \(H\) and constraint | \(Q\) lower bound |
|---:|---:|---|---:|
|7|.1863|0|.8225|
|8|.1863|0|1.5189|
|16|.1863|0|.2174|
|17|.1863|.162|.3352|
|18|.1863|.162|.1264|
|19|.1863|.162, \(z\ge.3\)|.2298|
|19|.1863|.223|.0069|
|19|.194|.162|.0117|

The least exact minimum among the checks is \(162350243/23450000000\). For \(L\ge20\) four disjoint real windows with the last singleton give \(y\ge Y=h+12\rho+.216\). First replace \(y\) by this \(Y\); then \(f\le25.1+(D_*-1.790)_+/.0938\). At \(f=25.1\) the resulting upper bound is \(<.18127+.028z\); the derivative in \((D_*-1.790)_+\) with this fixed \(Y\) is \(<.188034<.27\). Combining with (26) gives \(D_*<1.79246\) for \(L\le19\), and \(D_*<1.78743+.27(D_*-1.790)_+\) for larger \(L\), the latter forcing \(D_*<1.790\). This proves the stated bound for all actual \(L\) in this profile.

## VI. Uniform result for \((0,1,2,3,j,L)\), \(8\le j<L\)

**Independently checked conditional result.** For exactly these six distances in the actual extremal ideal and five positive nonfirst terms at \(\tau=.25\), under the same original \(q_0\) hypothesis, \(D_*<1.7907\). This uses one continuous scalar with six support points, not a table indexed by \(j,L\). It is not a general six-maxima theorem or a realization assertion. Source development: director's fixed turn 01a27c58-89a7-7153-b8be-70843fc15095.

### Common structure before the first long distance

Let \((a,b,c,d,e,f)=(u_0,u_1,u_2,u_3,u_j,u_L)\). Use the same \(g_1,g_2,g_3\) as above, and let
\[
 \eta=1-\rho,\quad A=\eta^{-1},\quad R=\rho A,\quad \omega=.1876/.9062,\quad
 B=.486+R(.204\omega-.12),\quad C=.62(1-R\omega),\quad
 D=1.486+R(.204\omega-1.12).
\]
Here \(D\) is a constant, not \(D_*\). The real labels at \(4,5,6,7\) are incomparable with the two later maxima. Since \(W_*<40\) and \(e>8\rho+.25\), (5) gives the excess \(H(e)=.0432+.882/79+.882/(2e-1)\) over \(3\rho\) on that window (this selected lower mass leaves that affine part below the cap). Set
\[
 x=g_1+g_2+g_3+.44+.0938d-5\rho+H(e),\qquad
 z=j+1-t_j-.44-.0938e\ge0 .
\]
Then \(t_{j-1}\ge \rho j+x\). The two real gaps around \(j\) imply
\[
 j\ge A(x+.1876e+z-.12).
\tag{27}
\]
For \(t=(.9062e-.204)^{-1}\), therefore \(t\in[.027,.21]\), equation (14a) gives
\[
F_j\le C-.62(Ax+B+Rz)t .
\tag{28}
\]

### Uniform elimination of the terminal distance

Put \(k=j-8,\ \Delta=(D_*-1.793)_+\). We claim
\[
 F_L\le .1485-.022k+.113z+.27\Delta .
\tag{29}
\]
For \(L\ge j+2\) let \(r=L-j-2\) and put \(H'=.162\) if \(r\ge9\), zero otherwise. Starting from the true gap immediately after \(j\), \(t_{L-1}\ge j+1-z+\rho r+H'\); the bonus comes from three nonoverlapping real four-label windows, each with true common maximum \(L\) of mass \(>1/79\). Use the two true gaps around \(L\) and \(t_{L+1}\le L+1\) (with the virtual bottom if needed) to eliminate \(r\). This gives
\[
 F_L\le C-.62\,\frac{N}{.9062f-.204},\qquad N=j+D+A(H'-z)>0 .
\]
For the sign before increasing \(f\), the early four-label bonus gives \(t_{j-1}\ge\rho(j-1)+H(e)\), and the true gap into \(j\) then gives \(z\le\eta j+.7866-H(e)-.1876e\). Thus \(N\ge D+A(H'+H(e)+.1876e-.7866)>.3097\) using \(e>8\rho+.25\) and \(H(e)\ge .0432+.882/79\). Set \(s=.62/(.9062\cdot25.1-.204)\). Above \(f=25.1\), the true waiting bound gives \(f\le25.1+\Delta/.0938\). Also \(F_L>0\) in the actual word bound implies \(N<C(.9062\cdot40-.204)/.62\), since \(W_*<40\). Consequently the derivative of the displayed upper bound with respect to \(\Delta\), at \(v=25.1+\Delta/.0938\), is at most \(\frac{.9062C(.9062\cdot40-.204)}{.0938(.9062\cdot25.1-.204)^2}<.2491<.27\). This derivative bound applies even if the upper bound at the artificial point \(v=25.1\) is negative.
 
At cap \(25.1\), when \(r\ge9\), \(C-s(8+D+.162A)<.14837\), \(s>.022\), \(sA<.083\), and these prove (29). For \(r<9,\ z\ge.45\), the added \(z\) slope from \(sA\) to \(.113\) pays \(.162As<.01337\). For \(r<9,\ z<.45\), the true late gaps give \(.1876 f\le1.12+z+\eta r\) so \(f<22.6\). Also \(N>8+D-.45A\); replacing the cap \(25.1\) by \(22.6\) saves \(>.01838\), again exceeding \(.162As\). These are fixed rational comparisons.

If \(L=j+1\), there is no intervening window. Define
\[
 Y=((1+\rho)j+1-\rho-z)/2,\quad
 U=(j+1.173-Y-(.0735/.0938)(j+.56-z-Y))/.1673 .
\]
Here \(t_j\ge Y\) follows from \(2t_j\ge t_{j-1}+j+1-z\); \(f\le U\) follows from the actual two next gaps, \(t_{j+2}\le j+2\) and \(e=(j+.56-z-t_j)/.0938\), using the positive coefficient of \(t_j\) in the resulting inequality. Let \(p(k)=.022\min(k,20)+.01(k-20)_+\). The sufficient comparison
\[
 .62(Y+.486)-(.62-.1485+p(k)-.113z)(.9062U-.204)>0
\]
is immediate if the coefficient of \(.9062U-.204\) is nonpositive. The quadratic expression is concave in \(k\) on each of its two affine-\(p\) pieces. The coarse bounds \(D_*\le3.1,\ W_*<40\), \(t_L\ge L-2D_*\) and \(f>t_L+.25\) give \(k\le37\). At \(k=0,20,37\) the full-real quadratic minima in \(z\) are \(>.2697,.3847,2.4386\), respectively. This proves the intermediate target \(.1485-p(k)+.113z\). Finally \(f\le(D_*+.56)/.0938\) and \(f>t_L+.25\ge L-2D_*+.25\) give \(k<19.422+12.661\Delta\) (constant \(2.353/.0938+3.586-9.25\)). Hence \(.012(k-20)_+\le .152\Delta\), including \(\Delta=0\). This proves (29) also for adjacent maxima.

### Exact supports and interpolation for the single remaining parameter

The front through distance 3 is bounded by
\[
 B_3=2.11-.25/a-.62\left(
 \frac{.486}{b-g_1+.236}+
 \frac{g_1+.486}{c-g_2+.236}+
 \frac{g_1+g_2+.486}{d-g_3+.236}\right).
\]
Recover \(e=(1/t+.204)/.9062\) when defining
\[
 U(t)=B_3+C+.1485-.022\{A(x+.1876e-.12)-8\}-.62(Ax+B)t .
\]
By (27)–(29), \(D_*\le U(t)+(.113-.022A-.62Rt)z+.27\Delta\). The \(z\) coefficient is nonpositive at \(t\ge .038\); below this value \(e>29\), giving \(\Delta>.3672\). Also \(z\le1+2D_*-.44-.0938e<6.76\) by \(t_j\ge j-2D_*\); using \(t\ge.027\), the possible positive \(z\) term is \(<.42\Delta\).

For fixed \(t\), \(U\) is concave in \(\log(a,b,c,d)\) on the larger log-convex denominator-positive domain by the same proof as before. Rational supports are as follows; the multiplication/division \(1.000001\) check with the §IV log enclosure gives every absolute log-gradient \(<9.101\cdot10^{-7}\), hence padding \(.00002\) suffices using displacements \(<4\).

| \(t\) | \((a,b,c,d)\) | Strict support value upper bound |
|---:|---|---:|
|.027|\(3.17088,3.35346,6.57545,9.90431\)|1.580004|
|.050|\(2.82311,2.98454,5.62026,8.24808\)|1.746053|
|.071|\(2.59901,2.74858,5.03751,7.26712\)|1.780390|
|.093|\(2.41948,2.56062,4.58928,6.52861\)|1.787216|
|.127|\(2.20988,2.34247,4.08696,5.71831\)|1.780752|
|.210|\(1.87865,2.00082,3.33945,4.54829\)|1.754420|

For fixed actual \(a,b,c,d\), the only nonaffine \(t\)-terms are \(-.022A\omega/t\) and \(-A(.022+.62t)\,.882(.9062)t/(2-.4982t)\). The latter has absolute second derivative \(<2\) over the interval, from its derivative magnitude \(A(.882)(.9062)(4(.022)(.4982)+8(.62))/(2-.4982t)^3\). Thus on \([p,q]\) the excess above the chord is at most \(.022A\omega(p^{-1/2}-q^{-1/2})^2+(q-p)^2/4\), using the exact maximal chord error for the reciprocal and the second derivative bound. The five chord ceilings below are checked with rational squaring after sign isolation. In each interval add its ceiling to the larger padded endpoint support value.

| Interval | Chord error upper bound | Combined upper bound |
|---|---:|---:|
|.027–.050|.03571|1.781783|
|.050–.071|.00718|1.787590|
|.071–.093|.00319|1.790426|
|.093–.127|.00335|1.790586|
|.127–.210|.00704|1.787812|

Consequently \(D_*<1.7907+.69(D_*-1.793)_+\). This first precludes \(D_*\ge1.793\), then gives \(D_*<1.7907\). Independent reviews separately checked the actual common-antichain and terminal-gap steps, the rational support rows, the nonadjacent numerator sign, the adjacent \(k\) cutoff including \(\Delta=0\), and the rational chord ceilings. Sections V–VI do not invoke the old offsets or recurrence on their stated domains; no legacy verifier was run.

## VII. Arbitrary earlier distances when the fourth nonfirst distance is at least eight

**Independently checked conditional result.** With the original \(q_0=.333334\), true extremal ideal \(I=[m]\), and exactly the six maximal-label distances
\[
(0,p_1,p_2,p_3,j,L),\qquad 0<p_1<p_2<p_3<j<L,\quad j\ge8,
\]
assume all five nonfirst terms are positive at \(\tau=.25\). Then \(D_*<1.7907\); if \(p_3>3\), in fact \(D_*<1.782\). This section is the signed correction and freeze of the fixed director result 01a27c61-e109-754f-b31a-bd846bf2fab5. It retains the original spacing and A.8 bounds. No general six-maxima conclusion or realizability under all author premises is asserted.

### Actual skipped labels pay for their own gap deficit

Use \(p_0=0\), \(r_i=p_i-p_{i-1}-1\), \(n_i=\sum_{s\le i}r_s\), \(N=n_3=p_3-3\), and \((a,b,c,d,e,f)=(u_0,u_{p_1},u_{p_2},u_{p_3},u_j,u_L)\). Let \(g(u,v)=.387+.0735(u+v)\), \(G(u)=\max(\rho,.44+.0938u)\), \(\rho=.6666\), and \(g_i=g(v_{i-1},v_i)\) for \((v_0,v_1,v_2,v_3)=(a,b,c,d)\). If \(r_i\ge1\), the actual span is at least \(G(v_{i-1})+(r_i-1)\rho+G(v_i)\); if \(r_i=0\), it is at least \(g_i\). Relative to \(g_i+r_i\rho\), let \(\delta_i\) be zero for \(r_i=0\) and otherwise
\[
 \delta_i=[g_i+\rho-G(v_{i-1})-G(v_i)]_+ .
\]
One has \(\delta_i\le.0756\) and \(v_i\delta_i\le.192\): for either variable before taking the positive part the expression is increasing up to \((\rho-.44)/.0938\) and decreasing thereafter. Maximizing in both proves the first bound. Maximizing just the previous variable and using \(G(v_i)\ge .44+.0938v_i\) gives \(\delta_i\le(.1246-.0203v_i)_+\); the quadratic product gives the second. In particular each inherited skip increases the lower bound for span by at least \(\rho-.0756=.591\).

Here is the ratio correction using the **actual** tight neighbor, not the preceding retained maximum. Write \(Y_i=\sum_{s<i}g_s\), \(T_i=t_{p_i-1}\), \(\gamma_i=t_{p_i}-t_{p_i-1}\), and \(\sigma_i=(g_i-\gamma_i)_+\). If \(r_i\ge1\), then \(\gamma_i\ge G(v_i)\) and \(G(v_{i-1})-\sigma_i\ge \rho-\delta_i\): for \(\sigma_i>0\) use \(G(v_{i-1})+G(v_i)-g_i\), and for \(\sigma_i=0\) use \(G(v_{i-1})\ge\rho\). The actual gaps preceding \(\gamma_i\) therefore give \(T_i-Y_i-\sigma_i\ge .591 n_i\). If \(r_i=0\), \(\sigma_i=0\), and the same inequality follows from the preceding full spans. Positivity of the actual term requires \(v_i>t_{p_i}+.25\), so the actual ratio
\[
 R_i=\frac{T_i+.486}{v_i-\gamma_i+.236}
\]
is strictly below one. Its denominator differs from the compressed denominator \(D_i^0=v_i-g_i+.236\) by at most \(\sigma_i\); the inequality \(T_i-Y_i\ge\sigma_i\) ensures \(D_i^0>0\). Since \(D_i^0\le v_i\),
\[
 R_i-\frac{Y_i+.486}{D_i^0}
 =\frac{T_i-Y_i-R_i(g_i-\gamma_i)}{D_i^0}
 \ \ge\ \frac{.591 n_i}{v_i}.
\tag{30}
\]
Thus A.8.6 subtracts at least \(.62(.591)n_i/v_i\) compared with the compressed ratio.

### Late geometry and payment without counting the same contribution twice

Use \(A,R,\omega,B,C,D,t,z,k,\Delta\) as in §VI, with \(z=j+1-t_j-.44-.0938e\), \(t=(.9062e-.204)^{-1}\), \(k=j-8\), \(\Delta=(D_*-1.793)_+\). Here \(t\in[.027,.21]\), \(W_*<40\), \(z<6.76\), and the real \(z\) coefficient and bound by \(.42\Delta\) from §VI are unchanged. The terminal bound (29) remains valid **without** the first four-label bonus. Indeed the true gap into \(j\) gives
\[
 z\le (1-\rho)j+.7866-.1876e .
\]
In the nonadjacent terminal calculation its numerator \(j+D+A(H'-z)\) is therefore greater than
\[
 D+A\{.1876(8\rho+.25)-.7866\}
 =2136669841/18882942500>0 ,
\]
using \(e>t_j+.25\). The terminal \(H'\) is still furnished by the real windows *after* \(j+1\) with true final maximum \(L\), not by a first window. Thus the denominator comparison and sensitivity proof in §VI apply directly. The \(z<.45,\ r<9\) deduction still uses \(j+D-.45A\) as its stronger numerator lower bound. For adjacent terminal labels the real equations for \(Y,U\), the \(k\) cutoff and the non-strict correction at \(\Delta=0\) are identical to §VI.

Write \(\delta=\sum_i\delta_i\). If \(p_3\le j-2\), the gap immediately after \(p_3\) costs at least \(.44+.0938d\) and the remaining gaps cost \(\rho\) each; hence \(t_{j-1}\ge \rho j+x-\delta\) with \(x=g_1+g_2+g_3-5\rho+.44+.0938d\). In (27)–(28), use \(x-\delta\) in place of \(x\). If \(p_3=j-1\), use \(x=g_1+g_2+g_3-4\rho\), so again \(t_{j-1}\ge \rho j+x-\delta\), and \(N\ge4\). The actual entering gap is at least \(g(d,e)=.44+.0938e+\sigma\), where \(\sigma=.0735d-.0203e-.053\) may be negative. Use that bound for the gap sum in (27); the denominator in (28) can still use the unaltered max-wait lower bound. The resulting additional terms in the losses are \(.022A\sigma\) and \(.62Rt\sigma\), respectively. This does not redefine the real \(z\) or change its coefficient.

In either case the total possible early-span deficit in the late bounds is charged at most \(A(.022+.62t)\delta<.457\delta\). Assign \(.457\delta_1\) and \(.457\delta_2\) to the first and second contribution improvements (30), respectively; each alone pays its own charge since \(r_i\ge1\) for any nonzero charge and \(v_i\delta_i\le.192\). Use the **separate third ratio** with all earlier actual gains \(n_3=N\) to pay \(.457\delta_3\). It leaves at least
\[
 \frac{(.62\cdot.591-.457\cdot.192)N}{d}
 =\frac{.278676 N}{d} \quad(N\ge1),
\]
which is greater than \(.24N/d\). No one ratio improvement is spent twice.

### Ten rational supports, on the same scalar interval

Define \(B_3=2.11-.25/a-.62\sum_{i=1}^3 (Y_i+.486)/D_i^0\). If \(N=0\) use §VI. For \(N\ge1\), \(p_3\le j-2\), set
\[
 U_1=B_3-.24/d+C+.1485-.022\{A(x+.1876e-.12)-8\}
        -.62(Ax+B)t .
\]
For \(p_3=j-1\) set
\[
 U_4=B_3-.96/d+C+.1485-.022\{A(x+.1876e-.12)-8\}
        -.62(Ax+B)t-(.022A+.62Rt)\sigma .
\]
Here always \(e=(1/t+.204)/.9062\), and each \(x\) is as just specified. The preceding proof gives \(D_*\le U_i+.69\Delta\). The true \(z\) coefficient in both derivations is still \(.113-.022A-.62Rt\), so its contribution is bounded exactly as in §VI even under the signed \(\sigma\) substitution.

For fixed \(t\) each function is jointly concave in the four log-waits on the larger positive-denominator domain. This uses the same ratio concavity argument as §VI, the negative reciprocal term \(-c/d\), and coefficients of nonconstant terms involving the waits of the correct sign, including the \(-(.022A+.62Rt).0735d\) term in the adjacent case. In the table the four coordinates of each support are divided by \(10^5\). Exact two-sided checks with the same \(1.000001\) factor give free absolute log gradient \(<1.6\cdot10^{-6}\). With log displacements \(<4\) one can pad each point by \(.000026\).

| \(t\) | \(U_1\) center | Strict point upper bound | \(U_4\) center | Strict point upper bound |
|---:|---|---:|---|---:|
|.027|320186,338672,665320,1050001|1.564059|331928,351332,694047,1340712|1.607991|
|.047|288854,305386,578759,894612|1.719843|299450,316699,603478,1161152|1.734490|
|.075|258691,273596,500158,757450|1.767722|267998,283430,520926,996735|1.760962|
|.125|224043,237420,415621,614364|1.772631|231732,245439,431987,819352|1.739305|
|.210|189437,201694,337339,486240|1.768655|195453,207880,349656,655483|1.697639|

For fixed waits the only nonaffine term in \(t\) is a negative reciprocal: its coefficient in magnitude is \(.022A\omega\) for \(U_1\), and the smaller \(.022A(.1673/.9062)\) for \(U_4\). The §VI reciprocal chord formula gives the following rational ceilings (signs after squaring were independently checked). Add the ceiling to the larger padded endpoint.

| Interval | Chord error upper bound | Worst combined upper bound |
|---|---:|---:|
|.027–.047|.02965|1.764166|
|.047–.075|.01263|1.780378|
|.075–.125|.00926|1.781917|
|.125–.210|.00571|1.778367|

Thus for \(N\ge1\), \(D_*<1.782+.69(D_*-1.793)_+\), first excluding \(D_*\ge1.793\) and then proving \(D_*<1.782\). For \(N=0\), all three early distances are consecutive and §VI proves \(D_*<1.7907\). This does not settle arbitrary profiles with \(j<8\) or with further maxima.

**D9 and review scope.** Erasing a label leaves at most one plus its true incomparability degree in possible holes. The original-law wait identity (1) therefore bounds every wait by \(5.5\) in D9, whereas \(e>8\rho+.25=5.5828\) under this profile's positivity. The domain here is already impossible in D9; no catalogue credit or grade claim follows. The independent structural review checked the ratio correction (30), separate deficit payments, true terminal geometry and the signed adjacent gap. The independent support review checked the ten rational centers and all four chord ceilings. No original verifier was run.
