# 085: four phase-3/4 independent terminal heads, a common three-term score

## 1. Complete original entrance

Let \(H=(a,b,u,v,W,R,S,T,z)\) be the true lower ideal with complete predecessor masks \((0,0,1,1,3,7,7,39,m)\). The exterior satisfies the original true release; \(a,v\) are below every exterior point, and for phase 4 so is \(b\). Phase 3 does not impose exhaustion of \(b\); phase 4 does not impose exhaustion of \(W\). Work throughout in D9, with arbitrary genuine further relations and genuine exterior words. Define \(\delta(AB)=3N(A\prec B)-Z\), \(Y=\delta(WR)+\delta(SW)\), \(G=\delta(TS)\), and \(D=3Y+2G\).

On each fixed complete true exterior word \(E\), all four independent terminal heads \(m=9,11,13,15\) have \(D(E)>0\). There is no choice of comparisons based on the exterior word: the three named directions are reverse to the **same** original reference. If the strict-majority reference holds without a balanced pair, these three true reverse directions all have probabilities \(<1/3\); averaging the positive original-word scores contradicts this.

| Original phase/cid/ref, mode 0 | \(m\) | Original colex | Original price | Here |
| --- | ---: | --- | --- | --- |
| 3/2/r1 | 9 | \((9,1),(13,1),(19,1)\) | \(\delta(SW)+G+\delta(zT)\) | Fixed replacement \(D\) |
| 3/3/r1 | 13 | \((7,3),(9,3),(13,2)\) | \(D\) | Retained verbatim |
| 4/2/r1 | 11 | \((7,2),(9,2),(13,1)\) | \(2Y+G\) | Fixed replacement \(D\) |
| 4/3/r1 | 15 | \((7,3),(9,3),(13,2)\) | \(D\) | Retained verbatim |

The source reference is `012354678` for each; the canonical fixed-role positions are \((0,1,2,3,5,4,6,7)\), and the normalized masks are \((0,0,1,1,7,3,7,23,m)\). The phase-3 original `fixed=[3], pivot=1`, phase-4 `fixed=[3,1], pivot=4`, and relation-exterior truth follow the frozen `singleton_two_leaf/independent/PROOF.md` lines 3,5,7,11–17 (SHA-256 `6562a0340e9cbaaa4e423b3f35d5acf37f2adc339b2252df5afd4b6d7e2e3bc9`); the exact packet SHA-256 is `31d4fd6c3c8b9f02ade216df030037978b8a71af3021be423246aa02c7a52fa1`. These four single-alias raw keys are distinct in the frozen source. In compact numeric-order JSONL, tagged/full SHA-256: `a2f77fabb6ec16a41f5f0e00663f68ea93720f41585ba2aaa084944251ebb2a4` / `72339ea06970fd6eba46956f21b017fe4471d938f35af9f17263593b7eb20089`. No domination of one score by another is required.

## 2. True recovery and the late \(R\) estimate

Fix a true complete exterior word \(E\), and let \(H_X\) be the number of its elements before the first true successor of \(X\), or its length if none. First insert \(z\) in true hole \(j\), \(0\le j\le H_z\) (it has no true exterior predecessor). In the resulting exterior, each other cutoff is \(\min(H_X,j)\) if \(X<z\), or \(H_X+[j\le H_X]\) if \(X\parallel z\). We may group on the resulting actual \(R\) hole \(r\). Nothing after this split treats different outer words or different probabilities equally.

Per word put
\[
\mathcal A=3([WR]+[SW]-1)+2[TS].
\]
The original \(D=3\sum\mathcal A+Z\) in any group. Only \(R\prec W\prec S\) can give a loss in \(\mathcal A\); if either \(W\) or \(S\) cannot reach the \(R\) hole all words are nonnegative. Otherwise consider \(r\ge1\), remove the nonnegative choices with \(W\) after all permitted \(S\) holes, and name the available \(W,S,T\) hole counts **after \(R\)** as \(x,y,d\) (with the remainder of the \(R\) hole counted). Thus \(1\le x\le y,\ x\le4,\ y\le5,\ 1\le d\le6\). These bounds follow from the complete head: \(W\) uses six head incomparabilities, \(S\) uses five, and \(T\) uses four, including \(z\); splitting by \(z\) adds at most one, while \(r\ge1\) removes at least one initial hole.

### True prefix means

Fix the positions and orders of \(a,b,u,v,R\), deleting \(W,S,T\), with \(a,v\) in hole zero because all true exterior (including \(z\)) waits for them. There remain no unsettled relations among \(b,u\): each may occupy its independent true initial hole range, capped by \(R\) at \(B_0,U_0\le r\); same-hole order with \(R\) itself is constrained by \(b,u<R\). Let \(n\) be the genuine number of early \(W\) slots (after \(a,b\) but before \(R\)), \(m_0\) the genuine number of early \(S\) slots (after \(a,b,u\) but before \(R\)). Write \(L(m)=m(m+1)/2\).

- If \(b,u\) are both in zero, the eight true base orders give \((n-r,m_0-r)=(3,2),(3,1),(1,1)\) each twice, \((2,2),(2,1)\) each once. This reads from the eight orders of \(a,b,u,v\) subject to \(a<u,v\).
- If \(b\) is at zero and \(u\) later, each hole of \(u\) gives the three genuine first orders of \(a,b,v\), with \(n=r+3,r+3,r+2\). If \(b\) is later and \(u\) zero, each \(b\) hole gives the two first orders of \(a,u,v\).
- If both holes \(i\) of \(b\), \(j_u\) of \(u\) are positive, there is one prefix per distinct hole pair, or two if equal. We have \(m_0=r-\max(i,j_u)+1\), \(n\ge r-i+1\).

For \(r\ge2\), \(n<14/5\) can only arise in the \(b\)-holes \(r\) and \(r-1\). Each has at most \(U_0+3\) actual prefixes; their combined loss is at most \((13/5)(U_0+3)\). The entire \(b=0\) slice has \(8+3U_0\) prefixes with mean at least \(r+9/4\), paying this bound since \((8+3U_0)(r-11/20)\ge(13/5)(U_0+3)\). For \(L(m_0)<8/3\), only \(m_0=1\) is possible and there are at most \(2r+5\) such prefixes (the \(b\) or \(u\) boundary at \(r\), with both orders in their common hole). The eight \(b,u=0\) prefixes have \(L(m_0)\ge L(r+1)\), paying this loss since \(8(L(r+1)-8/3)\ge(2r+5)5/3\) for \(r\ge2\).

When \(r=1\), the four true cutoff pairs give the following directly from the same lists:
\[
\begin{array}{c|rrrr}
(B_0,U_0)&(0,0)&(0,1)&(1,0)&(1,1)\\
\#&8&11&10&15\\
\sum n&26&37&28&42\\
\sum L(m_0)&33&36&35&40
\end{array}
\]
Consequently the genuine prefix means satisfy \(\overline n\ge14/5,\ \overline{L(m_0)}\ge8/3\). For \(r=1\) with exhausted \(b\) they strengthen to \(13/4,36/11\), respectively. Means are of insertion multiplicities at fixed \(E,j,r\), not means of conditional probabilities.

### Late signed sum and algebra

Use \(n_*,M_*\) for the corresponding two lower bounds. Put \(P=xy-\binom{x}{2}\), \(U=\sum_{i=1}^y\min(i,d)\), and
\[
\begin{split}
B={}&3dM_*+2(x+n_*)U+2[\min(d,x)(y+1)+(x-d)_+d]\\
&-3\left[dP+\sum_{i=1}^{\min(d,x)}(y-i+1)+\sum_{i=1}^{\min(d,y)}\min(i,x)\right].
\end{split}\tag{1}
\]
This is a lower bound on the prefix average of the **sum** of \(\mathcal A\) over all restorations. The first positive term counts both early with \(S<W\): after placing early \(S\), the true \(W\)-after-\(S\) slots give \(L(m_0)\). For \(T<S\), the independent late \(S,T\) slots give \(U\), and placing \(W\) early or late gives \(x+n_*\). The additional order when late \(W\) shares with \(S\) or \(T\) adds \(\sum_{g\le x}\min(g,d)+\sum_{i\le\min(x,d)}(y-i+1)=\min(d,x)(y+1)+(x-d)_+d\). The negative chain \(R<W<S\) has \(P\) choices; placing \(T\) adds one position in each of the two occupied holes, counted by the last two sums. If \(T,W,S\) share a hole, the base way and both extra orders are genuine, not distinct artificial holes.

For any specified actual late \(T\) hole the average number of \(W,S\) recoveries is at least
\[
J=xy+2x+n_*y+2M_* . \tag{2}
\]
Here \(xy+x\) are the independent late pair and the second order in each common late hole; the other \(x\) comes from early \(S\), late \(W\), since \(m_0x\ge x\). Early \(W\), late \(S\) gives \(n_*y\), and both early give \((n+1)m_0\ge2L(m_0)\). Thus \(D/3\) has at least \(B+dJ/3\) per prefix. For the auxiliary \(D+\delta(zT)\), if a real \(T\) hole after \(z\) exists it instead has at least \(B+J\) per prefix.

For \(d\le x\), (1) is concave quadratic in \(d\), vanishes at the fictitious endpoint \(d=0\), and with the basic means its **exact** endpoint is
\[
B(x)=x(5x^2-10xy-33x+46y+98)/10>0 .
\]
Indeed \(46-10x>0\), and replacing \(y\) by \(x\) leaves the positive factor \(-5x^2+13x+98\) on \(1\le x\le4\). For \(x\le d\le y\) it remains concave; for \(d\ge y\) it is affine with
\[
B=3dM_*+(x+n_*)y(y+1)+2x(y+1)-3(d+2)P. \tag{3}
\]
When \(d\le4,y\le4\), the affine endpoint at \(d=y\) is bounded by \(B(4)\) if \(P\ge3\); otherwise \(P\le2\) forces \(x=1,y\le2\), where (3) at \(d=y\) is positive directly. For \(d=4,y=5\) the **exact** basic-means value is \(9x^2-56x+552/5>0\). This and the \(d=x\) endpoint finish \(1\le d\le4\) by concavity and the affine segment. For \(d=5,6\), \(dJ/3\ge J\), so \(B+J>0\) suffices for \(D\).

For clarity the needed discriminants in \(x\) from (3) are given below with sign reversed and \(q=y-4\). The \(B(5)\) row with strengthened means will also be used for the auxiliary fourth term. The other rows use the basic means.

| Quadratic | Negative discriminant |
| --- | --- |
| \(B(4)\) | \(567+(966/5)q+(769/5)q^2+14q^3-q^4\) |
| \(B(5)\), \(n_*=13/4,M_*=36/11\) | \(27789/44-(123/2)q+(331/2)q^2+20q^3-q^4\) |
| \(B(5)+J\) | \(26083/20+123q+(768/5)q^2+18q^3-q^4\) |
| \(B(6)+J\) | \(3008/5-384q+(672/5)q^2+24q^3-q^4\) |

All are positive: \(q^3\ge-3q^2,\ q^4\le9q^2\) for \(-3\le q\le1\); the first reduced quadratic still has negative discriminant, the other constants and linear terms already bound the expression positively after this substitution. Thus the late-\(R\) contribution to \(D\) is nonnegative in every original group, with strict positivity whenever a positive late-hole comparison group is needed. No cutoff grid is used here.

## 3. First \(R\) holes: six risks and one genuine restoring group

For \(R\) in hole zero, \(a,b,u,v,R\) all lie in that hole. Now \(F(x,y,d)\) is the **integer original \(D\) score** with \(x,y,d\) counting permitted *positive* holes of \(W,S,T\), and \(N(x,y,d)\) is its total word count. Unlike in §2 this convention excludes the part of hole zero after \(R\). To obtain both functions, group by the late word of \(W,S,T\). The table is the actual eight-head count in hole zero, summed over each exact late word; entries are (prefix count, integer score). It is reproducible by listing the eight-point topological words, taking cuts with \(a,b,u,v,R\) all on the left, and summing \(3\mathcal A+1\) in each late suffix. Then each late word is restored using weakly increasing **positive** hole indices for its labels.

| Late word | \((N,F)\) | Late word | \((N,F)\) |
| --- | --- | --- | --- |
| empty | (279,477) | S | (62,128) |
| T | (124,124) | W | (51,153) |
| ST | (37,−89) | SW | (14,98) |
| TS | (37,133) | TW | (28,28) |
| WS | (14,−28) | WT | (28,28) |
| STW | (11,11) | SWT | (11,11) |
| TSW | (11,77) | TWS | (11,−22) |
| WST | (11,−88) | WTS | (11,−22) |

Words permitting \(W\) in a strictly later hole than all \(S\) holes have nonnegative score; to bound loss take \(x\le y\). Here \(x\le4,y\le5,d\le6\). With \(P=xy-\binom x2\), the same weak-hole sums give
\[
F(x,y,0)=63x^2-28xy+188x+128y+477,
\]
and the difference when including the \(i\)-th positive \(T\) hole is
\[
\Delta_iF=\begin{cases}
-99P-(66x+354)i+77xy+182x+111y+340,&i\le x,\\
-99P-(66x+222)i+77xy+17x+133y+257,&x<i\le y,\\
-99P+11xy+39x-89y+124,&i>y.
\end{cases}
\]
Adjacent nonempty pieces jump down by \(-99x+22y-305\) and \(22x-133\); if a piece is empty the formula gives the same monotone comparison. This yields concavity in \(d\). Explicitly for the skipped middle piece \(x=y>0\), subtracting the first expression at \(i=x\) from the third gives \(11x-216<0\); for \(x=y=0\) the difference is constant.

For \(d\ge y\), summing gives
\[
F=\tfrac{99d}{2}x^2-88dxy-\tfrac{21d}{2}x-89dy+124d+
162x^2+33xy^2-105xy+205x+111y^2+150y+477.
\]
The \(d=0\) formula is positive since \(128-28x\ge16\). At \(d=5,x=0,\ldots,4\), the discriminants in \(y\) are respectively \(-400043,-249984,-234095,-676700,-1902123\), proving the second endpoint and hence all \(d\le5\). At \(d=6\), \(x=0,1,4\) again have negative discriminants; \(x=2,3\) give \(177y^2-1650y+3341\), \(210y^2-2283y+5778\). On the actual integer domain \(x\le y\le5\) the only negative cases are
\[
F(2,3,6)=-16,\quad F(2,4,6)=-427,\quad F(2,5,6)=-484,\quad F(3,5,6)=-387.
\]
In the discarded \(x>y\) cases setting \(x=y\) is itself outside the negative cases; hence no such case introduces a new debt.

Write \(w=H_W,s=H_S,t=H_T\) in the original exterior, so the actual three late cutoffs at \(j\) are \((w+[j\le w],s+[j\le s],t+[j\le t])\). A debt therefore requires \(t=5\) and \(j\le5\). Inserting the above four actual possibilities leaves six tuples; the table uses a conservative sum of all their negative layers, even if an actual \(H_z\) ends earlier.

| \(w,s,t\) | \(F\) at \(j=0,\ldots,5\) | Debt at most | Minimum genuine donor |
| --- | --- | ---: | ---: |
| 1,2,5 | −16,−16,67,364,364,364 | 32 | 2536 |
| 1,3,5 | −427,−427,58,58,67,67 | 854 | 2724 |
| 1,4,5 | −484,−484,337,337,337,58 | 968 | 3200 |
| 2,3,5 | 6,6,6,−427,−16,−16 | 459 | 2731 |
| 2,4,5 | −387,−387,−387,−484,−484,−427 | 2556 | 2927 |
| 3,4,5 | 628,628,628,628,−387,6 | 387 | 3374 |

Indeed in all four heads \(z\parallel R\), so \(j=0\) splits the old first hole for \(R\), admitting the new true \(r=1\) layer regardless of \(H_R\). This disjoint layer is already among the late groups and may be spent once. The caps of \(b,u\) within it are exactly \(([b\parallel z],[u\parallel z])\), by the true first-hole split. Use the same prefix counting as §2:
\[
\begin{array}{c|rrrrr}
m&N_0&\sum n&\sum m_0&\sum L(m_0)&\sum(n+1)m_0\\
9&15&42&26&40&105\\
11&11&37&22&36&96\\
13&10&28&21&35&86\\
15&8&26&19&33&82
\end{array}
\]
In this layer \(x=w+1,\ y=s+1,\ d=6\) in the **§2** convention (late holes start in the remainder of \(R\)'s hole). Put \(n_\Sigma,m_\Sigma,M_\Sigma,J_\Sigma\) for the four sums. Since \(d\ge x,y\), by separating both late, one early, or both early the full true count and score are
\[
\begin{split}
Z_*&=N_0x(y+1)(d+2)+(n_\Sigma y+m_\Sigma x)(d+1)+J_\Sigma d,\\
B_*&=3dM_\Sigma+(N_0x+n_\Sigma)y(y+1)+2N_0x(y+1)-3N_0(d+2)P,\\
D_*&=3B_*+Z_* .
\end{split}
\]
For both late, the basic \(x(y+1)\) pair possibilities add two copies from splitting the real occupied slots for \(T\), producing \(d+2\); for one early, the same reasoning adds one, giving \(d+1\). When both early there are exactly \((n+1)m_0\) pairs in each prefix, counted once. These evaluations are the last column of the debt table. Even precharging every listed loss leaves at least \(2927-2556=371\) in the worst row. When no debt occurs, the \(j=0,r=0\) group alone or its sum with the true late group is positive. This proves the four main keys by true original-window arithmetic; the 21,396 full conservative cutoff evaluations were diagnostic, are not proof inputs, and were never a retired active certificate here.

## 4. Separate five-head extension at the unit fourth coefficient

This separate assertion does **not** change the four-key proof or any old grade. Include also \(m=47\) under its true \(a,b,v\)-exhausted exterior condition. For all five specified heads
\[
D+\delta(zT)>0
\]
on each true exterior word. This proof is **structured finite**. For late \(R\), (1) proves the claim for \(d\le4\); \(B+J\) does for \(d=5,6\) whenever a real \(T\) hole after \(z\) exists. If none exists, then \(H_T<j\) and \(d=H_T-r+1\le5\). Equality \(d=5\) forces \(H_T=5,r=1\) and \(j\ge6\); only \(m=47\) allows it (\(H_z\le6\) there, \(\le5\) for the four independent heads), hence \(j=6\) and we can use the strengthened \(B(5)\) row of §2 with true \(b\) exhaustion. Early and late groups are not double used.

For first \(R\) hole use the exact common \(F,N\) of §3; even for \(m=47\), \(R\) in hole zero can legally precede \(z\). \(T<z\) is exactly the new exterior cutoff \(g_T\le j\), so the score after adding the last comparison is
\[
V_j=F(x,y,d)+2N(x,y,d)-3N(x,y,\min(d,j)).
\]
Among \((w,s,t)\in[0,3]\times[0,4]\times[0,5]\), check both \(A=V_0\) and \(B=V_0+V_1+\sum_{j=2}^{6}\min(0,V_j)\). If \(H_z=0\) use \(A\); otherwise \(j=1\) is genuinely present and \(B\) bounds the actual initial segment. These 120 vectors shared by the two tests have minima **1239,1437**, and sums **544710,796908** respectively. In the ordinary eight-head count they visit 210 distinct types; trimmed calls visit 163 types including unchanged calls, or 120 distinct types with a genuinely shortened \(T\) bound.

\[
\text{For each late word }p_1\cdots p_l,\quad v\leftarrow(1),\qquad
v\leftarrow(\textstyle\sum_{j\le i} v_j)_{i=0}^{h_{p_k}-1}\quad(k=1,\dots,l).
\]
Initialize \(v=(1)\) exactly as for the empty late word. Multiply \(\sum v\) by each of the two entries in its §3 coefficient row and sum over the 16 rows to reproduce \(N,F\). Thus the 120 checks are still load-bearing for this extension, separate from the paper proof of the preceding four source keys.

For a general \(D+\lambda\delta(zT)\), only **necessary** strict bounds are recorded here. Under true head \(m=47\), the full model with added masks \((47,559,1599,3647,7807,16127)\) has \(Z=31511,D=-2224,\delta(zT)=8794\), forcing \(\lambda>1112/4397\). The model with \((175,703,1727,3775,7935,16127)\) has \(Z=5847,D=9522,\delta(zT)=-3864\), forcing \(\lambda<69/28\). These are genuine widths five and four respectively, maximum incomparable degree nine; direct true-ideal counts confirm both. The unit choice above is proved; no sufficiency for the entire indicated interval, no grade transfer for head 47, and no extra source keys follow from this extension.

### Minimal replay of the two unit-fourth-term checks

```python
from itertools import product

coeff = {
    "": (279,477), "S": (62,128), "T": (124,124), "W": (51,153),
    "ST": (37,-89), "SW": (14,98), "TS": (37,133), "TW": (28,28),
    "WS": (14,-28), "WT": (28,28), "STW": (11,11), "SWT": (11,11),
    "TSW": (11,77), "TWS": (11,-22), "WST": (11,-88), "WTS": (11,-22)
}

def table(x, y, d):
    cap = dict(zip("WST", (x, y, d)))
    n = f = 0
    for seq, (count, score) in coeff.items():
        v = [1]
        for sym in seq:
            v = [sum(v[:i+1]) for i in range(cap[sym])]
        n += count * sum(v)
        f += score * sum(v)
    return n, f

A, B = [], []
ordinary, trimmed_calls, strict_calls = set(), set(), set()
for w, s, t in product(range(4), range(5), range(6)):
    V = []
    for j in range(7):
        x, y, d = (p + (j <= p) for p in (w, s, t))
        a = (x, y, d)
        b = (x, y, min(d, j))
        ordinary.add(a)
        trimmed_calls.add(b)
        if a != b:
            strict_calls.add(b)
        n, f = table(*a)
        V.append(f + 2*n - 3*table(*b)[0])
    A.append(V[0])
    B.append(V[0] + V[1] + sum(min(0, v) for v in V[2:]))
assert (len(A), min(A), sum(A), min(B), sum(B)) == (120,1239,544710,1437,796908)
assert (len(ordinary), len(trimmed_calls), len(strict_calls)) == (210,163,120)
```
