# A single 511 test for a true mixed 55–183 tightening difference

Mathematical mechanism (2026-12-16). This proves an intrinsic statement
about an unnormalized original score difference for a **single true
prefix**. Source coverage, catalogue acceptance, and proof-grade changes
are not asserted. The proof uses true symbolic filling counts, with
the explicit small arithmetic in Section 6.

## 1. Model and claim

Use the ten-label true lower ideal \(Q\) with one-based predecessor masks
\((0,0,1,1,7,3,31,23,95,127)\), with bit \(j-1\) denoting label \(j\).
Keep the original scaled score for the first row of
[Early prefixes and conditional insertion, §13.4](https://hexagonmath.org/pdf/2612.02085v1#page=36):
\[
 K=-1362762542+\sum_{j=1}^{10}\alpha_j f(j)
          +3000\sum_{j=5}^{10}v_j[j\prec j-1],
\]
where \(f(j)\) is the actual one-based rank,
\(\alpha_7=-9803250,\ \alpha_{10}=38736000\), all other
\(\alpha_j=486000\), and
\((v_5,\ldots,v_{10})=(112705,429996,335782,24479,10267,72399)\).

Fix a complete true exterior projection with cumulative core supports
\[
 H\,55^u183^v191^r255^dM^s T,\qquad
 u\ge1,\ v\ge0,\ x=u+v\ge2,\quad r,d,s\ge0,\quad
 M\in\{511,767\},\quad T=1023 .
\]
Here \(H\) is one real prefix and its complete cumulative supports are
contained in 55. Superscripts count real exterior labels in fixed
order, not interchangeable copies. Cumulative support means the union
of complete true core requirements so far; its use does not change
fillings of the fixed exterior word. Each exterior relation remains
true; the terminal label \(T\) waits all of \(Q\). If a fixed further
tail is present, all core ranks have already been determined. No bound
on degree, width, or length is used.

Let \(S\) denote the original score **sum** over the actual completions
of the indicated fixed exterior word. We prove
\[
\begin{aligned}
 D_{u,v}(r,d,s;M)
     &=S(H55^u183^v191^r255^dM^sT)
           -S(H63^u191^{v+r}255^dM^sT),\\[-2pt]
 \boxed{\quad
 [\,D_{u,v}(r,d,s;M)>0\ \text{for all such }r,d,s,M\,]
       &\iff D_{u,v}(0,0,1;511)>0 .
 \quad}
 \tag{1}
\end{aligned}
\]
Both \(>\) may be replaced by \(\ge\). The “only if” uses an available
real suffix; no necessity assertion is made for a further truncation
which disallows the test. This is a difference in the same original
word population: add the predecessor 4 to each of the first \(x\)
markers of the displayed block. Exactly the old words with the first
55 marker \(g_1\prec4\) are deleted. Every old word with \(4\prec g_1\)
already satisfies all additions, since the exterior projection is
fixed. We only count the deleted words, once each. Positivity of the
tightened original score itself remains a separate base obligation.

At \(g_1\prec4\) the core ideal is 55 or 183: 8 is the only possibly
extra label outside required 55 before 4. Let \(n,m\) be the respective
true prefix counts. Let \(a,b\) be the sums of their scores with the
bare core continuations \(8,4,7,9,10\) and \(4,7,9,10\), respectively.
The prefix counts \(n,m\) are positive: place the ideal 55 or 183
before the actual \(H\), whose supports lie in 55, then emit \(g_1\).
The same notation is used only for this single \(H\).

As a check on using these original states, if the next mark is 55 and
4 is still absent, its new state is
\[
 (n,\ a+30390750n,\ m+n,\ b+a+29904750(m+n)).
 \tag{2}
\]
Indeed a still absent 8 either stays absent or is inserted exactly
once between the marks, while an already present 8 stays present.
If the next mark is 183 only the last two entries remain admissible;
subsequent 183's similarly just give the early-state shift. This
transition at designated cuts is not monotonicity of their original
scores: for \(H\) empty and the suffix 511, the first 55 has
\((N,S)=(145,30335013160)\), the second 55 in \(55,55,511\) has
\((169,42280940902)\), and the 183 in \(55,183,511\) has
\((57,10671633606)\). All three cuts require that designated marker
precede 4.

## 2. Exact filling counts and their two-state score

Use constants
\[
\begin{gathered}
 e=486000,\quad f=38736000,\quad w=29418750,\quad
 W=e+w=29904750,\quad \beta=w-(e+f)/2=9807750,\\
 \gamma=178947000,\qquad J=73437000,\qquad J_9=30801000 .
\end{gathered}
\]
Here \(\gamma\) is the true score change when \(9,10\) is replaced
by \(10,9\) in the bare tail (comparison reward plus net rank change).
The coefficients \(J,J_9\) belong to the original comparisons
\(8\prec7\) and \(9\prec8\).

For an early-8 prefix, freeze \(g_1\) and view the remaining \(x-1\)
weak marks as free relative to the four unfinished labels \(4,7,9,10\).
They still appear in their prescribed exterior order. The later
191's await 4, whereas the 255's await 7 as well. For a late-8 prefix,
first fix which actual \(g_j\) is the last 55 before 8, \(1\le j\le u\).
Equivalently fix 8 at its true place relative to the full exterior word:
after \(g_j\) and before the next exterior label in that projection.
It must precede the first 183/191, or the first later \(255/M/T\) if
both are absent. There are exactly \(u\) possibilities. Include this
fixed 8 as an additional label in the exterior skeleton. This is
legitimate because \(D(8)\) is already fulfilled, and none of the
remaining core labels waits for 8. The \(x\) augmented weak marks
then have precisely the same free relations to \(4,7,9,10\) as above.
All constraints of an actual 183 waiting for 8 are satisfied by its
fixed position in the enlarged skeleton. Removing and then restoring
this augmenting label is bijective; \(j\) records a genuine difference
between complete extensions.

In either case let \(y\) be the number of weak marks in this skeleton:
\(y=x-1\) or \(y=x\). Let \(\ell\) count weak marks and actual 191's
before 7. At \(0\le\ell\le y+r\), the number of possible placements
\(p\) of 4 in terms of preceding weak marks is
\(p=0,\ldots,k\), where \(k=\min(y,\ell)\). This is the *plateau*:
even if \(\ell>y\), 4 must precede the first real 191, and does not
gain extra placements from these marks. Since 7 follows 4 and the
255's wait 7, all these choices are legal. The number of actual gaps
for 9 and 10 before the first final marker is \(h=y+r+d-\ell+1\).
Both labels early give \(h(h+1)\) fillings, including both distinct
orders for a common gap. There are another \(hs\) fillings with one
late label, 10 for 511 and 9 for 767. Thus set
\[
 Z_y=Z_y(r,d,s)=
       \sum_{\ell=0}^{y+r}(1+\min(y,\ell))\,h(h+1+s).
 \tag{3}
\]
These give total early-state and late-state counts \(m Z_{x-1}\) and
\(un Z_x\); each permitted \(j\) has the same count. A late-state
count \(u n Z_{x-1}\) would lose genuine slots.

Use the weights in (3) for averaging at fixed \(y\).
The final labels contribute the mean
\[
 \tau_M(h,s)=\frac{e+f}{2}(h-1)+\frac{\gamma}{2}
    +\frac{s}{2(h+1+s)}
      \begin{cases}
       f(h+s)-\gamma,&M=511,\\
       e(h+s)+\gamma,&M=767 .
      \end{cases}
 \tag{4}
\]
Indeed conditional on both early, each label has the uniform marginal
over its \(h\) holes (every hole occurs \(h+1\) times with the
other label), and the two orientations are equipotent. When one is
late, the earlier label retains its uniform marginal; the later
one has extra mean rank shift \((h+s)/2\) relative to the both-early
mean. The orientation is then forced, with change \(-\gamma/2\)
or \(+\gamma/2\) relative to the both-early mean.

Write \(\Phi_y=\mathbb E[w\ell+ek/2+\tau_M(h,s)]\). The early mean is
\(E=b/m+\Phi_{x-1}\). For the late mean \(L=a/n+\Psi_{x,u}\), use \(y=x\)
and set
\[
 A(k)=\frac1u\sum_{j=1}^u \frac{\min(j,k+1)}{k+1},\quad
 Q_\ell=\frac{(u-\ell)_+}{u},\quad
 B_\ell=\frac{(u-\ell)_+((u-\ell)_++1)}{2u}.
\]
The exact lost/gained comparisons and ranks give
\[
\begin{aligned}
 \Psi_{x,u}=\Phi_x-W+e(u-1)/2+\mathbb E\left[
 e A(k)+(e-J)Q_\ell+
 \frac{eB_\ell}{h}\frac{2(h+1)+s}{h+1+s}
 +\frac{J_9 B_\ell}{h}
 \begin{cases}
 1,&511,\\
 (h+1)/(h+1+s),&767
 \end{cases}\right].
\end{aligned}\tag{5}
\]
To verify (5), subtract \(W\) because the bare late-8 order starts
with 8 before *all four* remaining core labels. The rank of 8 gains
\(e\) times \(j-1\) plus the number of remaining core labels before
its actual slot. Of \(4,7\), the first gives the probability
\(\min(j,k+1)/(k+1)\), and the latter is before 8 iff \(\ell<j\),
also losing \(J\). With \(q=(j-\ell)_+\), in both-early completions
the expected total of 9 and 10 before 8 is \(2q/h\). In a completion
with one late label it is \(q/h\). When the final mask is 511,
9 can precede 8 in either kind and the mean of that indicator
is \(q/h\); for 767 it can do so only in the both-early part,
giving the indicated factor \((h+1)/(h+1+s)\).
The positive \(J_9\) term is essential. Every averaging step here
uses identical true counts for each \(j\) and each permitted \(p\)
at the specified \(\ell\).

In particular the exact difference is
\[
 D_{u,v}=mZ_{x-1}E+unZ_xL,\quad
 \rho=Z_x/Z_{x-1},\quad \theta=un/m,\quad
 {\cal F}=\frac{D_{u,v}}{mZ_{x-1}}=E+\theta\rho L .
 \tag{6}
\]

## 3. Weight monotonicity on the real axes

For real integer \(p,d,s\ge0\), let
\[
 A_{p,d,s}=\sum_{j=0}^{p}(d+j+1)(d+j+2+s),
 \qquad A_{-1,d,s}=0.
\]
Changing order of summation in (3) gives
\[
 Z_y=\sum_{j=0}^{y}A_{r+j,d,s},\quad
 \rho=1+\frac{A_{r+x,d,s}}{\sum_{j=0}^{x-1}A_{r+j,d,s}} .
 \tag{7}
\]
The successive ratios of the positive summands \(h(h+1+s)\) decrease
in \(h\); their prefix sums also have decreasing ratios. For the
latter assertion, divide each prefix sum by the following term and
write the result as a sum of products of consecutive backward
ratios: each fixed-length product increases as the last index
increases, and new terms are positive. It follows that \(\rho\)
does not increase with \(r\). When \(d\) or \(s\) is increased by one,
the ratio of new to old weights at each term is decreasing in the
hole index, so the corresponding ratio for their prefix sums is
decreasing in the prefix length. Thus \(\rho\) is nonincreasing
on all three axes. Its two bounds and a sharper fixed-\(t\) bound are
\[
 \frac{x+1}{x}\le\rho(r,d,s)\le\frac{x+4}{x},
 \qquad \rho(r,d,s)\ge\rho(r+d,0,s).
 \tag{8}
\]
The lower bound uses \(A_{r+j}\le A_{r+x}\), and the upper bound is
the value at \(r=d=s=0\). For the last bound put \(t=r+d\) and
\(A_{r+j,d,s}=A_{t+j,0,s}-A_{d-1,0,s}\); subtracting the same
quantity from the end term and each preceding term increases the
ratio in (7).

For the \(\ell\)-law in (3), increasing \(r\) or \(d\) multiplies old
weights by \((h+1)(h+2+s)/(h(h+1+s))\), increasing with \(\ell\);
increasing \(r\) also adds a largest \(\ell\). Thus \(\ell\) shifts to
the right. For the \(h\)-law the weight is
\((1+\min(y,y+r+d+1-h))h(h+1+s)\). On the overlapping support its
ratio is nondecreasing in \(h\) after either axis increase; increasing
\(r\) adds a highest \(h\), while increasing \(d\) drops the
lowest \(h\) and adds a highest one. Thus \(h\) also shifts right.
Increasing \(s\) instead shifts \(\ell\) right at fixed \(r,d\), by
the ratio \((h+2+s)/(h+1+s)\).

In 511, combine the \(h\)-linear part of (4) with \(w\ell\).
The result has increasing linear term \((e+f)(y+r+d)/2\), and
the remaining base terms \(\beta\ell+ek/2\) are nondecreasing in
\(\ell\). The rest is \(fs/2-(\gamma+f)s/(2(h+1+s))\) up to
the constant \(\gamma/2\). Thus at fixed \(s\), \(\Phi_y\) rises
by at least \(\lambda t\) from \(r=d=0\), \(t=r+d\),
where \(\lambda=(e+f)/2=19611000\).
In (5), the term \(-J Q_\ell\) improves; the total \(e\)-weighted
extra rank contribution after \(e(u-1)/2\) always lies in
\([0,4e]\), since at most four core labels precede 8. Also
\(B_\ell/h\le1/2\): for \(\ell<u\), \(h\ge u-\ell+1\), and
otherwise \(B_\ell=0\). So the loss in the other terms of (5) is
at most \(4e+J_9/2<\lambda\). In particular, for 511,
\[
 E(r,d,s)\ge E(0,0,s)+\lambda t,\qquad
 L(r,d,s)\ge L(0,0,s).
 \tag{9}
\]

For 767 the baseline (\(s=0\)) has the same \(r,d\) bounds.
Moreover its \(\ell\)-level late expression in (5) at \(s=0\)
is increasing with \(\ell\). When \(\ell<u\) the adjacent gain
from \((e-J)Q_\ell\) is \((J-e)/u\). The possible expense from
\((2e+J_9)B_\ell/h\) is at most \((2e+J_9)/(2u)\):
put \(v=u-\ell\) and \(h=v+c,\ c\ge1\); the adjacent
drop of \(v(v+1)/(v+c)=v+(1-c)v/(v+c)\) is at most 1.
For \(\ell\ge u\) both terms are constant zero.
The other potentially decreasing term \(eA(k)\) can cost at most \(e\)
in a step, below the positive baseline term \(\beta\ell\).
This also shows that the late base mean averaged with weights
\((1+k)h\) is at least its mean with \((1+k)h(h+1)\), as the
first law favors larger \(\ell\).

At fixed \(\ell\) the net addition from \(s>0\) to the late 767
expression is
\[
 \frac{s}{h+1+s}
     \left(\frac{e(h+s)+\gamma}{2}
               -(e+J_9)B_\ell/h\right)>0 .
\]
The 767 weights shift \(\ell\) to the right as \(s\) grows, so
\(L_{767}(r,d,s)\ge L(r,d,0)\).
For the early part, the analogous base expression and positive tail
addition give the uniform comparison to the empty suffix:
\[
 E_{767}(r,d,s)\ge E(0,0,0)+\lambda t+\frac{es}{2}
              +\frac{(\gamma-e)s}{2(x+t+1+s)} .
 \tag{10}
\]
Here the upper bound on \(h\) in the early-state model is \(x+t\).
At \(t=0\) the exact split into the \(s=0\) and added one-late
weights improves the last denominator in (10) to \(2(D_x+s)\),
where \(D_x=(x+3)/2\). This identity also follows from the
moment calculation in the next section.

## 4. Uniform positivity from length six and reduction of extra axes

We use the already proved true-prefix bounds
\[
\begin{aligned}
 a/n&\ge -593903792+30390750t_H+6449940000/(3t_H+8)>-164000000,\\
 b/m&\ge -594389792+29904750t_H+6449940000/(3t_H+11)>-197000000,
 \qquad t_H=|H|.
\end{aligned}\tag{11}
\]
For completeness, delete label 6 from the prefix (holding 8 present
or absent as specified) and pin the other core and early labels. If
a position for 6 after 5 exists then a position immediately before 5
exists since 6 already has both 1 and 2 before 5. At most \(t_H+1\)
or \(t_H+2\) positions after 5 exist in the late/early state. If only
one before-5 placement exists and some after-5 placement exists,
2 immediately precedes 5 (the last of \(1,2\), since \(1<3<5\)).
Moving it immediately before 1 or 3 gives two disjoint legal
companion bones with the same after-5 slots and at least two
before-5 slots each. The moves only advance 2, a true minimal label;
inverses put it immediately before 5, and the image families differ
by the relative order of 1 and 2. The triples therefore have
before-5 fractions at least \(5/(3t_H+8)\) and \(5/(3t_H+11)\);
ungrouped bones satisfy them directly. The \(486000\)-weighted
early rank sums are bounded by their packed core positions
and \(I_6\) contributes \(1289988000\) when \(6\prec5\).
Substituting the two placement fractions gives (11). The reciprocals'
adjacent differences increase, giving the integer minima at
\(t_H=6,5\) respectively. This also states the required scope of
the [earlier base bounds](https://github.com/YinzhuCheng/one-third-two-thirds/blob/c3e11e2c24cbfa689df743beaf6139bb2aac664a/research/d9/EARLY_PREFIXES_55_183_UNBOUNDED_CONDITIONAL_191_TWO_STAGE_MATH_2026-12-16.md).

For \(r=d=0\), \(k=\ell,\ h=y-\ell+1\). The base mean in (3)
with \(s=0\) is \(A_{y+1}=89473500+23631300y\). The relevant
weight sums are \(2\binom{y+4}{4}\) and \(\binom{y+3}{3}\)
for \((1+\ell)h(h+1)\) and \((1+\ell)h\), and the respective
means of \(\ell\) are \(2y/5\) and \(y/2\) by Vandermonde.
Consequently for 511, \(r=d=0\) and \(y=x-1\),
\[
 \Phi_{x-1}(0,0,s;511)=A_x+19368000s+
  \frac{s}{D_x+s}\{1005075(x-1)-108841500\},\quad D_x=(x+3)/2 .
 \tag{12}
\]
Its least value is the smaller of \(s=0,1\), from the
strictly positive increments for \(s\ge1\):
\((f/2)-108841500/6>0\), since \(D_x\ge2\).
For \(x\ge6\) the minimum is \(A_x\), since (12)'s
\(s=1\) minus \(s=0\) has sign of \(10689075x-61426575\).
These formulas are also the homogeneous [whole-block mean](https://github.com/YinzhuCheng/one-third-two-thirds/blob/5591757fff7488a92e33097f206e72bd6a9fe0ed/research/d9/EARLY_PREFIXES_183_INTERNAL_GAPS_SHARP_SIX_MATH_2026-12-16.md#7-follow-on-the-exact-whole-tightening-test-negative-cuts-allowed).

Here is an independent all-length-\(\ge6\) argument. By (9)–(10)
we may bound the late gain for 511 at \(r=d=0\), and the 767
case at empty suffix. At \(r=d=0\), \(\Phi_x\ge A_{x+1}\) for
\(x\ge6\) by (12) with \(x+1\). The function
\(-JQ_\ell+J_9 B_\ell/h\) is nondecreasing in \(\ell\): one step
before \(\ell=u\) gains \(J/u\) and costs at most \(J_9/(2u)\),
by the bound used for (10); it is zero after that. Its 511 weighted
mean therefore increases with \(s\), so it is sufficient to use
its \(s=0\) mean in (5), dropping other favorable rank terms.
For \(x\ge7\) use \(Q_\ell\le1-\ell/x\) and
\(\mathbb E_0 Q_\ell\le3/5\); this gives
\(\Psi\ge A_{x+1}-W-3J/5\ge180925650>164000000\).
For \(x=6\) and \(u\le4\) the expectation of \(Q_\ell\) is bounded
by its \(u=4\) value \(46/105\), yielding \(169184150\) with
\(J_9\) omitted. For \(u=5,6\), the pairs of expectations of
\(Q_\ell,B_\ell/h\) are \((79/150,16/75),(3/5,3/10)\),
and including \(J_9\) gives \(169250610,166534650\) respectively,
both \(>164000000\). These two fractions follow directly from
(3) at \(r=d=s=0\) (its \(y=6\) early weight sum is 420).
Thus \(L>0\). Also \(E>0\), from \(\Phi_{x-1}\ge
A_x\ge207630000\) and (11). This covers every \(x\ge6\) with
weak or strict tests and both final directions.

Assume henceforth \(2\le x\le5\). In 511, fix \(s\) and put
\(q=\rho(r,d,s)/\rho(0,0,s)\). By (6) and (9),
\[
 {\cal F}(r,d,s)\ge q{\cal F}(0,0,s)+(1-q)E(0,0,s)+\lambda t .
 \tag{13}
\]
The maximum possible debt \(-E(0,0,s)\) has respective upper
bounds \(95340000,67610000,40782000,14598000\), by (11)–(12).
For \(x=4,5\) and \(t\ge1\), \(q\ge(x+1)/(x+4)\) pays this
debt. So does this coarse bound for \(x=3,t\ge2\) and
\(x=2,t\ge3\). For \(x=3,t=1\), (7)–(8) give
\(q\ge(34/19)/(70/30)>3/4\) by the \(s\to\infty\) lower
numerator, and for \(x=2,t=2\) give
\(q\ge(31/16)/3>16/25\). For \(x=2,t=1\), using (7)–(8)
at its actual \(s\) gives
\[
 q\ge\frac{(68+19s)(10+4s)}{(28+9s)(30+10s)}\ge4/5;
\]
subtract \(4/5\) times the denominator polynomial to get
\(8+22s+4s^2\). In all these cases the debt \((1-q)(-E)\)
is strictly less than \(\lambda t\). Therefore the 511
direction reduces to \(r=d=0\) for nonnegativity as well as
positivity.

For 767, compare directly to the empty suffix. Now
\(q=\rho(r,d,s)/\rho(0,0,0)\), and (9) at \(s=0\), (10) give
\({\cal F}_{767}\ge q{\cal F}_{000}+
 (1-q)E_{000}+\lambda t+\) the positive \(s\) bonus in (10).
The respective upper bounds on the initial early debt for
\(x=2,3,4,5\) are \(83895200,60263900,36632600,13001300\).
At \(t=0\), (3) gives
\(1-q=s/((x+4)(D_x+s))\). The early bonus
\(es/2+(\gamma-e)s/(2(D_x+s))\) dominates the debt. For \(t>0\)
the coarse (8) bound suffices for \(x=4,5\), \(x=3,t\ge2\),
and \(x=2,t\ge3\). For \(x=3,t=1\) or \(x=2,t=2\), use
\(q\ge\rho(t,0,\infty)/\rho(0,0,0)=102/133\) or \(31/48\)
respectively. For \(x=2,t=1,s\le2\), (7)–(8) give
\(q\ge53/69\), enough for \(\lambda\) to pay the debt.
For \(s\ge3\), \(q\ge19/27\) and the early \(s\) bonus is at
least \(3(\gamma-e)/14\), sufficient after including \(\lambda\).
Thus 767 is controlled for every real \(s\) by empty-suffix positivity;
no inference from the sign of the first two values of a convex
quadratic with unknown slope is used here.

## 5. With 511, the first positive-length suffix controls longer ones

Keep \(r=d=0\). Write \(D_s=D_{u,v}(0,0,s;511)\) and similarly
for the normalized \({\cal F}_s,E_s,L_s,\rho_s\).
The original sum \(D_s\) is a true quadratic polynomial in \(s\),
with strictly positive quadratic coefficient. Indeed fixed \(h\)
has both-early count \(h(h+1)\) and one-late count \(hs\).
The bare, fixed-rank and direction terms are linear in these counts;
the extra rank from the delayed label's choice of a late slot
adds its positive rank coefficient times \(h\,s(s+1)/2\).
The additional 8 terms in (5), multiplied by the true denominator,
are linear in \(s\) and do not cancel this quadratic coefficient.
Thus \(D_2>D_1\) when \(D_1\ge0\) suffices.

To bound the late mean difference, use the increasing late
\(\ell\)-level \(s=0\) base expression from Section 3. The exact
511 mean satisfies
\[
 \Psi(s)=\Psi(0)+fs/2+
   \frac{s}{D_L+s}\left(C_1-C_0-(\gamma+f)/2
                             -e\,\mathbb E_1(B_\ell/h)\right),
 \quad D_L=(x+4)/2 ,
 \tag{14}
\]
where \(C_0=\Psi(0)\) and \(C_1\) is the mean of that *same*
late \(s=0\) expression with weights \((1+\ell)h\) instead
of \((1+\ell)h(h+1)\). Indeed at fixed \(\ell\) the \(s\)
change in the \(B_\ell\) correction for 511 is
\(-e B_\ell/h\cdot s/(h+1+s)\); its \(J_9\) term stays the same.
The late base change has \(C_1-C_0\ge0\) and
\(\mathbb E_1(B_\ell/h)\le1/2\). Thus
\[
 L_2-L_1\ \ge\ \frac f2
    -109327500\frac{D_L}{(D_L+1)(D_L+2)}
 \ \ge\ 2968875>0
 \tag{15}
\]
for \(x\ge2\). The constant \(109327500\) rounds the true bound
up by \(e/2\), which is harmless.

For \(x=3,4,5\) use (12):
\[
 E_2-E_1\ge \frac f2
    -108841500\,\frac{D_x}{(D_x+1)(D_x+2)} .
\]
The ratio \(q=\rho_2/\rho_1\) satisfies
\(1-q=2/((x+6)(x+7))\); even an early debt of \(96000000\)
is paid by the displayed gain for each of these three \(x\).
Using (6) and (15) gives
\({\cal F}_2\ge q{\cal F}_1+(1-q)E_1+(E_2-E_1)>q{\cal F}_1\).
Return to original sums:
\(D_2>[Z_x(0,0,2)/Z_x(0,0,1)]D_1\ge D_1\) if \(D_1\ge0\).

For \(x=2\), use the same argument immediately if \(E_1\ge0\).
Otherwise \(Z_x(0,0,2)/Z_x(0,0,1)=5/4\) and
\(Z_{x-1}(0,0,2)-(5/4)Z_{x-1}(0,0,1)=1/2\).
The late difference (15) and exact early difference from (12)
therefore give
\[
 D_2-\tfrac54D_1\ge148443750un-7148875m .
 \tag{16}
\]
For example the late term is \(50un\) times the last lower
bound in (15); for early one uses the bound (11) in
\(m(E_1/2+18(E_2-E_1))\).
If \(E_1<0\), (11) implies \(t_H\le16\): its early lower
bound plus the \(s=1,x=2\) value of \(\Phi\) is already
positive for \(t_H\ge17\), as the adjacent differences
increase after the minimum at 5. Each late prefix can restore
8 in at most \(t_H+2\) slots between 5 and \(g_1\),
including the slot before or after 6 when relevant. Deleting 8
from any early prefix recovers one of these actual late prefixes.
Thus \(m\le18n\), and (16) is strictly positive.
We have proved
\[
 D_1\ge0\ \Longrightarrow\ D_s>0\quad(s\ge2)
 \qquad(2\le x\le5).
 \tag{17}
\]
For weak nonnegativity the \(s=1\) value is simply retained;
for strict positivity it is already the strict hypothesis.

## 6. The empty suffix: small arithmetic and the real-prefix bound

We prove \(D_1\ge0\Rightarrow D_0>0\) for \(2\le x\le5\).
For \(x=2,3,4\) expand the two actual cut scores as
\(D_s=i_sa+j_sb+nU_s+mV_s\) for \(s=0,1\), with
\(i_s=uZ_x,\ j_s=Z_{x-1},\
 U_s=uZ_x\Psi_{x,u},\ V_s=Z_{x-1}\Phi_{x-1}\).
Equations (3)–(5) fully specify these finite coefficients:
use \(\ell=0,\ldots,y\) at \(r=d=0\), summing with the
displayed actual weights, not averaging different prefix types.
Set \(a_+=a+164000000n,\ b_+=b+197000000m\).
From (11) these are nonnegative. The \(b_+\) variable cancels in
\(j_1D_0-j_0D_1=c_a a_++c_n n+c_m m\); the small exact table is
\[
\begin{array}{c|r|r|r}
 (x,u)&c_a&c_n&c_m\\\hline
 (2,1)&20&684662000&1601937000\\
 (2,2)&40&1128718000&1601937000\\
 (3,1)&100&2710990000&8807805000\\
 (3,2)&200&2417900000&8807805000\\
 (3,3)&300&3526950000&8807805000\\
 (4,1)&350&-358157500&26138385000\\
 (4,2)&700&-14408765000&26138385000\\
 (4,3)&1050&-30212242500&26138385000\\
 (4,4)&1400&-36516340000&26138385000
\end{array}\tag{18}
\]
These entries can be reproduced as
\(c_a=j_1i_0-j_0i_1\),
\(c_n=j_1U_0-j_0U_1-164000000c_a\),
\(c_m=j_1V_0-j_0V_1\).
The first five rows are strictly positive. For \(x=4\),
\(m\ge7n/5\) pays every row strictly. If \(m<7n/5\),
each late prefix admits a true restoration of 8, and
each late prefix with \(5\prec6\) has an additional restoration
placing 8 before 6 and after 5. Indeed 8 waits 5 but not 6,
and the true \(H\) never waits 8. Thus
\(N_{\mathrm{late}}(5\prec6)\le m-n<2n/5\).
Using this true frequency in the rank bound leading to (11)
gives \(a/n>-593903792+(3/5)1289988000=180089008\).
Then even the \(a_+\) term itself pays the negative \(c_n n\)
in each of the last four rows. This proves the implication for
\(x=2,3,4\).

### The strengthened true-prefix bound for length five

For \(t_H=t\ge4\) and \(H\ne23^t\), we use
\[
\begin{aligned}
 a/n&\ge-593903792+30390750t+6449940000/(3t+5),\\
 b/m&\ge-594389792+29904750t+6449940000/(3t+8).
\end{aligned}\tag{19}
\]
If some \(H\) mark waits for 6, the maximum count of 6 slots
after 5 in the argument of (11) drops by one: a true such mark
before 5 forbids all such slots, and one after 5 truncates them
at least one before the end. Apply the same true three-bone
grouping within each 5-before-6 possibility. The new targets
are \(5/(3t+5)\) and \(5/(3t+8)\) for the late/early state,
also met by an ungrouped bone with at least two favorable slots.
This proves (19) in that case.

Otherwise no mark waits for 6. Since the cumulative supports
are not all 23, the **first** mark has one of the real
supports \(0,1,2,3,5,7\), all contained in 7.
Delete 6 and 8 and stratify the actual stem by the number
\(j\) of \(H\) labels before 5. Write \(N_j\) for the number
of stems and \(R_j\) for the sum of the numbers of
favorable 6 slots (between the last of \(1,2\) and 5).
Put \(U=t-j+1\). After 5 every remaining \(H\) mark has
all its true prerequisites met apart from neither 6 nor 8:
its support is in 23 since it does not wait 6.
Thus for the late-8 state the fraction has numerator
\(R_j\), denominator \(R_j+N_j U\); for early 8 these are
\(UR_j\), \(U(R_j+N_j(U+1))\). In the latter state 8 can
be in any of the \(U\) gaps after 5, adding exactly one
post-5 hole for 6, including the same-gap possibilities.
These are counts of genuine fills, not equal weights for the
different \(j\)'s.

For \(j=0\), the three stem orders of \(1,2,3\) are
\(123,132,213\) with \(N_0=3,R_0=5\).
For \(j=1\), insert the first mark into any true slot
in one of those three orders before 5, counting all positions
whose preceding core set contains the actual support. In each
such stem \(r_6=1+\#\{\text{labels strictly between the last
of \(1,2\) and 5}\}\). Direct application yields
\[
 \begin{array}{c|rrrrrr}
 \text{first support}&0&1&2&3&5&7\\\hline
 N_1&12&8&6&5&4&3\\
 R_1&25&18&16&14&9&8
 \end{array}
\]
In particular \(3R_1-5N_1\ge7\); the actual support 0 must
not be silently excluded. For any fixed feasible \(j\ge2\),
\(R_j\ge5N_j/3\) by the same sparse-before-5 companion moves,
now keeping \(j\) fixed. An \(r_6=1\) stem necessarily has
2 immediately before 5. Moving 2 immediately before 1 or
before 3 preserves \(j\) and all exterior positions, has
legal inverse restoring 2 immediately before 5, and gives
two companions with \(r_6\ge2\), distinguishable by 1/2 order.
Other stems already have \(r_6\ge2\). This argument is valid
even if many support-zero marks precede 2.

Against the late target \(5/(3t+5)\), the exact residual for
the \(j\)th stratum is \(3tR_j-5N_jU\); against the early
target \(5/(3t+8)\) it is
\(U[(3t+3)R_j-5N_j(U+1)]\). The residuals for \(j=0\) are
\(-15\) and \(-15(t+1)\); for \(j=1\) they are at least
\(7t\) and \(7t(t+1)\). The latter two pay the former when
\(t\ge4\). For \(j\ge2\), \(U\le t-1\) and \(R_j\ge5N_j/3\)
make both residuals nonnegative. Summing with these exact
numerators and denominators proves the new hit fractions, hence
(19). In particular this proof is not obtained from two
independent hypothetical allowed prefix means.

For \(x=5\), \(\Phi_4(0,0,0)=183998700\). At \(s=0,r=d=0\),
\(Z_5=252\); the values of \(Z_5\Psi_{5,u}\) for \(u=1,\ldots,5\)
are \(41999664000,40191223500,38536788000,37264368750,
36501532200\), by (3)–(5). The smallest mean is \(144847350\).
For \(t\le3\) or \(t\ge9\), (11) already puts each prefix mean
above the negatives of the two corresponding means. This follows
by the increasing adjacent differences of the bound functions
and direct comparison at \(t=3,9\). For nonpure \(H\) with
\(4\le t\le8\), (19) gives \(a/n>-134000000\) and
\(b/m>-168000000\), again sufficient. These evaluations only
use the affine-reciprocal bounds, whose adjacent differences
increase. It remains to compute the true single-prefix state when
\(H=23^t\) for \(t=4,\ldots,8\).

For that pure prefix the actual four state values are
\[
\begin{aligned}
 n&=3t+8,\qquad m=(t+1)(3t+11),\\
 a&=n(-593903792+30390750t)
       +5\cdot1289988000+1458000\binom{t+1}{2},\\
 b&=m(-594389792+29904750t)
       +5(t+1)\cdot1289988000
       +486000\left(5\binom{t+1}{2}+3t(t+1)(t+2)\right).
\end{aligned}\tag{20}
\]
Indeed all 23's wait for 5 but not 6 or 8. Before 5 there are
five favorable orders with 6-before-5, obtained by inserting
6 in the three head orders; the favorable counts in the two stems
are then 5 and \(5(t+1)\), with early 8 in any of its \(t+1\)
holes. In a late unfavorable completion there are three head orders
and \(t+1\) choices of the position of 6 after 5; summing the number
of passed marks gives \(3\binom{t+1}{2}\). For early unfavorable
completions, 6 and 8 can use any two gaps after 5 in either order,
giving \(3(t+1)(t+2)\) choices. Their two mean rank shifts add to
\(t\) by reflecting the two gaps around their midpoint. These counts
and rank shifts give (20) with the bare ranks of (11).
For \(t=8\), (20) gives \(n=32,m=315,a=-4722461344\) and
\(b=-52686114480\); hence \(E_0>16741000\),
\(L_0\ge-2729567\), and \(\theta\rho_0\le9n/m<1\).
For \(t=4,\ldots,7\), substitute (20) in the explicit
(3)–(6) for \(s=0,1\). This fixed arithmetic gives:
\[
\begin{array}{c|cc}
 t&D_0\ (u=1,2,3,4,5)&D_1\ (u=1,2,3,4,5)\\\hline
 4&-----&-----\\
 5&-----&-----\\
 6&-----&-----\\
 7&+++--&+++--
\end{array}
\]
The nearest two positive cells at \(t=7,u=3\) are
\(D_0=33400847912,\ D_1=18610520968\). Thus \(D_1\ge0\)
implies \(D_0>0\) at length five as well. The nine coefficient
rows (18), these four pure-prefix arithmetic rows, and the six
explicit first-support counting rows in the proof of (19)
are fully specified small checks, not a scan of real cutoff tuples.

We can now finish (1): when \(2\le x\le5\), assume \(D_1\ge0\).
Section 6 gives \(D_0>0\), Section 5 gives \(D_s>0\) for
\(s\ge2\), and (13) treats all \(r,d\) for 511. Section 4 treats
every 767 continuation by the empty suffix. All are strictly
positive if the tested value is strictly positive. The length-\(\ge6\)
case was proved independently. Necessity, both strict and weak,
is immediate because the test is a true member of the indicated domain.

## 7. Original calibrations and the limitation to a single \(H\)

For \(H=23^2,\ u=1,v=2\), the empty continuation and the first
511 test have opposite signs, so the empty continuation alone is
not sufficient. Exact old/tightened counts and sums are:
\[
\begin{array}{c|r|r|r|r|r}
 V&N_{\rm old}&S_{\rm old}&N_{\rm tight}&S_{\rm tight}&D\\\hline
 \varnothing&71530&1362883427740&69020&1350556460660&12326967080\\
 511&84946&1692220518268&81646&1696311632368&-4091114100
\end{array}
\]
The maximum incomparable degree of these original models is 10
with a true exterior chain and the shown cumulative true supports;
this is not a D9 calibration.

The **one real \(H\)** condition cannot be relaxed to arbitrary
nonnegative mixtures, even leaving \((u,v)\) fixed. For
\((u,v)=(4,1)\), use the complete actual exterior chains with
\(H=23^3\) and \(H=23^4\). Their maximum original incomparable
degrees are 13 and 14; the differences are
\[
\begin{array}{c|r|r|r}
 H&D_0&D_1&D_2\\\hline
 23^3&464201044888&581013344352&953793131816\\
 23^4&-163580987920&-194681636380&103667395160\\
 7(23^3)+20(23^4)&-22212444184&173460682864&8749899825912
\end{array}
\]
The last row is a fixed nonnegative linear combination of genuine
original sums, **not** one poset or a D9 counterexample. Exactly
this kind of mixture escapes the single-prefix constraint used
in Section 6.

The numerical calibrations can be reproduced by an independent
standard ideal recurrence without a legacy verifier: a state is
the pair (core ideal, exterior prefix length) carrying both the
number and signed sum of partial words. For a legal core move
\(i\) increment the rank term using the current total length plus
one and decide \([i\prec i-1]\) by whether \(i-1\) is still
absent. For an exterior move require its complete cumulative
core support within the current ideal and add no score.
Accumulate over embeddings of the fixed complete exterior word;
the initial sum is the constant term of \(K\). For designated-cut
checks require 4 absent at the named exterior move. This verifies
the raw original and tightened differences independently of
(3)–(5).

This result replaces no recorded proof grade or count by itself.
It is a proof of positivity of a real tightening **difference**
with the stated supports, not a proof of absolute original
score positivity without the respective tightened base. The
published source dependencies, other exterior domains, and
the first-row 360/360 figure are not changed by this note.
