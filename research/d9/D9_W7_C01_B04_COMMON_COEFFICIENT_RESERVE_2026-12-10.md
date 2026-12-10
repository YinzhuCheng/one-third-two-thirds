# D9 width 7 C01/B04: a common finite coefficient guard for the entire 24-key family

This is a **structured finite replacement** of the path/wing subcases, not an upgrade of the remaining 22 normalized keys to paper grade. The first key and its physical reflection already have a [separate paper proof](./D9_W7_C01_FIRST_COMPLETE_WINDOW_KEY_MOMENTS_2026-12-10.md).

## Claim and deformation

For every named path with weights \(6,7,7,7,7,6\), in every one of the 12 B04 original q223 keys and its q133 reflection, all genuine orders aggregated have \(40Z-3H\ge(18/55)Z_0>0\). Here \(Z_0\) is the genuine separated-order mass. This also holds for each true prefix of the three exterior orders.

Begin with the seven numbered length types \(10,10,11,11,20,02,02\) (numbered 0 through 6). Add at most one near-slot extension: either slot 1 gains wing gap 1 (turning its 10 into 20; parameter \(v\)), or slot 2 gains gap 1 (turning 11 into 21; parameter \(u\)). Far-left slot 4 may gain gap 0 (turning 20 into 30; parameter \(x\)); far-right slot 6 may gain gap 6 (turning 02 into 03; parameter \(y\)). They are the same added gaps in all three real exterior orders. True choices are \(0/1\) and \(u+v\le1\). The moment polynomials with no \(uv\) term also make sense on \(x,y\in[0,1],u,v\ge0,u+v\le1\), as an interpolation of genuine marked laws.

Let \(T_{ij}\) be true separated moments of the two labeled slots, \(k_i=\sum_jT_{ij}\), \(A_{ij}=7T_{ij}-k_i+k_j\), and \(Z_+=Z_1+Z_2\) the genuine other-order mass. The same-path identity with potentials \(k_i/7\) gives
\[
40Z-3H\ \ge\ 40Z_0-3\operatorname{rng}(k)-\frac{120}{7}\max_{ij}|A_{ij}|-80Z_+ .
\]
The far anchors are actual extrema of \(k\) for true choices: with the outside points held fixed, each label is conditionally uniform in its true window, whose endpoints are both no earlier than slot 4's and no later than slot 6's. Stochastic order bounds a comparison with any third label in the proper direction; comparison of the two marked names themselves has the same orientation. After summing, \(k_4=\max_i k_i,\ k_6=\min_i k_i\). No claim about which residual \(A_{ij}\) is largest is needed.

## One signed polynomial bound

All coefficient vectors use \(1,x,y,xy,u,ux,uy,uxy,v,vx,vy,vxy\). For one coefficient vector, bound the base polynomial below by its constant plus its negative coefficients; bound the other two four-term polynomials below by the sum of their negative coefficients; add the smaller of those two bounds and zero. This uses \(u+v\le1\), so it never pays for both mutually exclusive near additions. The lower bound remains valid for an entire row/column group by taking the lowest coefficient in each entry of the group first.

The two scalar polynomial tests are \(Z_0-11Z_+\) and \(6Z_0-k_4+k_6\). For every ordered pair use \(21Z_0-25A_{ij}\); skew symmetry then bounds both signs. Lower bounds from the common coefficient rule are:

| Form or row/col subset | Base | add 21 branch | add 20 branch | common lower |
|---|---:|---:|---:|---:|
| Mass 11 | 8720 | -1192 | -6404 | 2316 |
| Range 6 | 26760 | -5720 | -7940 | 18820 |
| near row → all | 894344 | -146142 | -295068 | 599276 |
| far-left row → all | 578832 | -98384 | -137904 | 440928 |
| right row → near | 1057096 | -285260 | -342024 | 715072 |
| right row → far-left | 294440 | -53116 | -76968 | 217472 |
| right row → right | 614752 | -75084 | -92524 | 522228 |

Hence \(\operatorname{rng}(k)\le6Z_0\), \(\max |A|\le21Z_0/25\), and \(11Z_+\le Z_0\). The net bound is
\[
(40-18-72/5-80/11)Z_0=(18/55)Z_0.
\]
No coefficient is optimized over feasible paths or outer orders. The 3 groups (first four named slots, far-left singleton, last two) refer to real assignments of windows, not to a reconstructed comparison order.

## Explicit coefficient rule and portable replay

For any order and allowed gap supports, give each listed baseline gap weight \(g\) and each optional gap weight the corresponding parameter times \(g\). Extract a coefficient from the length product, then send every gap monomial to the product of its exponent factorials. For \(T_{ij}\), instead weight the two chosen slots by \(\operatorname{sgn}(g_j-g_i)\); the same-slot sign is zero while the true mass still includes the shared factorial. The three exact allowed gap supports are in the replay. This is a fixed-size coefficient check, not an enumeration of native keys, scores over paths, or a replacement by equal exterior weights. It was also cross-checked against direct original named gap moments in the 12 true forms. Eliminating the price part of the coefficient check analytically remains a separate goal.

```python
from itertools import product
from math import factorial, prod
F = tuple(map(factorial, range(8)))
orders = (
    ((2,3),(2,3),(2,3,4),(2,3,4),(1,2,3),(3,4,5),(3,4,5)),
    ((2,),(2,),(2,3,4),(2,3,4),(1,2),(4,5),(4,5)),
    ((2,),(2,),(2,3),(2,3),(1,2),(5,),(5,)))
opt = {1:(1,8), 2:(1,4), 4:(0,1), 6:(6,2)}
Z = [[0]*12 for _ in orders]
T = [[[0]*12 for _ in range(7)] for _ in range(7)]
for u,order in enumerate(orders):
    lists = [tuple((g,0) for g in S)+((opt[i],) if i in opt else ())
             for i,S in enumerate(order)]
    for vec in product(*lists):
        gaps, bits = zip(*vec)
        m = sum(bits)
        if m >= 12:  # the two near additions are mutually exclusive
            continue
        w = prod(F[gaps.count(g)] for g in range(7))
        Z[u][m] += w
        if u == 0:
            for i in range(7):
                for j in range(7):
                    T[i][j][m] += w*((gaps[j]>gaps[i])-(gaps[j]<gaps[i]))
k = [[sum(T[i][j][m] for j in range(7)) for m in range(12)] for i in range(7)]
def lower(a):
    sums=[a[0]+sum(min(0,x) for x in a[1:4])]
    sums += [sum(min(0,x) for x in a[i:i+4]) for i in (4,8)]
    return sums + [sums[0]+min(0,*sums[1:])]
p = [6*Z[0][m]-k[4][m]+k[6][m] for m in range(12)]
z = [Z[0][m]-11*(Z[1][m]+Z[2][m]) for m in range(12)]
N, A, Q, V = range(4), (4,), (5,6), range(7)
groups = ((N,V),(A,V),(Q,N),(Q,A),(Q,Q))
b = [[min(21*Z[0][m]-25*(7*T[i][j][m]-k[i][m]+k[j][m])
          for i in I for j in J) for m in range(12)] for I,J in groups]
assert [lower(v)[-1] for v in [z,p,*b]] == [
    2316,18820,599276,440928,715072,217472,522228]
```
