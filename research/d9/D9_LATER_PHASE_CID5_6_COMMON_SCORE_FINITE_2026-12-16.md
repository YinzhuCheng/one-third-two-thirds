# Eight cid5/cid6 original entries under a common two-comparison score

**Proof grade: structured finite.** The integer kernel here consists of 408 first-gap entries, 245 later-gap inequalities, and 49 first-gap combinations; it is not a paper-only proof. It covers the full mode-0 continuations for phase 4/6, cid5/6, r1/r2. The previously accepted [seven cid4 entries](https://github.com/YinzhuCheng/one-third-two-thirds/blob/ba311a6471b1355a6cccd4bf770a092293eacc0e/research/d9/D9_LATER_PHASE_CID4_ORIGINAL_PRICE_FINITE_2026-12-16.md#L1-L132) use other physical heads and are not counted here.

## Original source and genuine domain

Use complete physical head order \((a,b,u,v,W,R,S,T,z)\), indexed \(0,\ldots,8\), with masks \((0,0,1,1,3,7,7,t,m)\). The two phases have \(t=39,55\) respectively, and cid5/cid6 have \(m=79,111\) respectively. In the 085 original, both phases record fixed labels \((3,1)\) and open pivot 4: \(v,b\) have exhausted their true exterior incomparables, \(W\) has not been assumed exhausted. The full head is a true lower ideal, and every true exterior point lies above \(a,b,v\), by the original private-ideal premise and exhausted stages. Read original `singleton_two_leaf/independent/PROOF.md` lines 5, 7, 11–15. Its SHA-256 is `6562a0340e9cbaaa4e423b3f35d5acf37f2adc339b2252df5afd4b6d7e2e3bc9`; the adjacent 085 packet SHA-256 is `31d4fd6c3c8b9f02ade216df030037978b8a71af3021be423246aa02c7a52fa1`. The source is read statically, not run.

Alias r1 is \(012354678\), with fixed positions \((0,1,2,3,5,4,6,7)\); r2 is \(012354687\) with positions \((0,1,2,3,5,4,6,8)\). The complete normalized masks start \((0,0,1,1,7,3,7)\); the exact final two masks are below. A normalized key also contains the original phase and mode 0. All eight are one-alias keys. Write \(\delta_{xy}=3N(x\prec y)-Z\) within an actual exterior-word fiber. The common \(Y=\delta_{45}+\delta_{64}=\delta(WR)+\delta(SW)\) uses two true incomparable comparisons, both backward in each fixed original reference. Four use the original score \(Y\); four use it as a single fixed replacement, not equal to the historical weights.

| Phase | cid | r1 normalized tail; historical score | r2 normalized tail; historical score |
| --- | --- | --- | --- |
| 4 | 5 | \((23,79); Y\) | \((79,23); \delta_{65}+\delta_{78}\) |
| 4 | 6 | \((23,95); Y\) | \((95,23); Y\) |
| 6 | 5 | \((55,79); \delta_{45}\) | \((79,55); \delta_{45}\) |
| 6 | 6 | \((55,95); 2\delta_{45}+\delta_{87}\) | \((95,55); Y\) |

Numeric-key-sorted compact JSONL, final LF: tagged normalized key SHA-256 `d3d10d8c1980148c90a6f2894ab82e690ee3a51d188a2d22b49975ec4f3ca5ad`; complete source SHA-256 `59b671a5f62383d270bc60206fa7981183fb13b7911bd360e2a386eaa0436902`. The tagged form is \([\texttt{v\_first},key]\); full form has ordered fields family, key, sources and each original tuple (phase, cid, r, physical masks, literal, mode, colex terms).

## Why the signed count splits into these checks

Fix a complete actual exterior word. Let \(H_x\) count exterior letters before its first true successor of \(x\), or the full exterior length if none. Then \(H_a=H_b=H_v=0\), head relations give \(H_x\le H_y\) for \(x<y\), and \(H_x\) is bounded by nine minus the head incomparability degree. In phase 4, \(H_W\le3,H_T\le5\); in phase 6, \(H_W\le4,H_T\le6\) and \(W<T\). In both, \(H_S\le5,H_z\le7\). Insert \(z\) in its actual gap \(j\in[0,H_z]\); regarding it as an exterior letter gives each other head point \(x\) deadline \(k_x=\min(H_x,j)\) if \(x<z\), or \(H_x+[j\le H_x]\) otherwise. In particular \(S<z\) in both heads and \(k_S\le\min(j,5)\). For cid5, \(R\) is **not** required to precede \(z\); the use of actual \(k_R\) and the actual \(R\) gap below does not impose such a restriction. The original score per word is \(3[W\prec R]+3[S\prec W]-2\), negative only in the order \(R\prec W\prec S\).

**First-gap part.** If the actual gap of \(R\) in the new exterior is zero, its true predecessor \(u\) is also in gap zero. Let \(F(W,S,T)\) be the signed score with induced deadlines \(k_W=W,\ k_S=S,\ k_T=T\) and all other heads forced into gap zero. It counts eight-point internal words with their true weakly increasing gaps. The 210/198 entries listed by the code are strictly positive for \(S\le3\), hence whenever \(j\le3\). Write \(w=H_W,\ t=H_T\). At \(j=0\) the first-gap score is \(A=F(w+1,0,t+1)\). If \(j=1\) occurs, its score is at least \(B=\min_{s=0,1} F(w+[w\ge1],s,t+[t\ge1])\). For \(j\ge4\) each contribution is at least \(D\), the minimum of zero and all table values in the rectangle \(W\in[w,w+[w\ge4]],\ T\in[t,t+[t\ge4]]\), with \(S\) over its table range. There are at most four such \(j\). Thus when \(H_z\le3\) use individual positivity, and when \(H_z\ge4\) use \(A+B+4D>0\) (the \(j=1\) term is then truly present). The minimum 226/424 for the latter is a bound on that combined estimate, not a claim about every first-gap total.

**Later-gap part.** Let \(r\ge1\) be the actual gap of \(R\) in the new exterior. If \(k_W<r\) or \(k_S<r\), a negative word is impossible. Otherwise fix the exterior and this \(R\) gap; delete \(W,S,T\). The remaining labels are \(a,b,u,v,R\) with their actual ordering constraints. Subtract \(r\) from the induced cutoffs of \(W,S,T\), writing \(W',S',T'\). The conservatively allowed ranges are \([0,3/4],[0,4],[0,5/6]\) in phases 4/6, with \(W'\le T'\) in phase 6. With the \(R\)-late placements, the four contributions are as follows.

1. Both \(W,S\) follow \(R\): count all three-label tails with their actual \(W<T\) relation when present; each contributes \(3[S\prec W]-2\). Call this exact signed count \(A_0\).
2. Only \(W\) is before \(R\): put it just before the first exterior letter (after \(a,b\)) or just before \(R\). These insertions are distinct since \(r\ge1\); one late \(S,T\) count is \(B_0\), each word worth 1. Thus at least \(2B_0\).
3. Only \(S\) is before \(R\): put \(S\) just before \(R\), after \(u\). The true \(W,T\) count is \(C_0\), each worth 1.
4. Both are early: \(S\) is just before \(R\); \(W\) can occur just before the first exterior letter, just before \(S\), or between \(S,R\). All are distinct, with scores \(1,1,4\), giving \(D_0=6(T'+1)\). All other words not counted in 1 cannot be negative.

In addition, at least \(5/8\) of the actual base completions without \(W,S,T\) already have \(u\) before the last exterior letter before \(R\). Indeed \(a,b,v\) precede the first exterior letter, including \(z\) if it is first. There are at least five (in fact eight) legal orders of \(a,b,u,v\) in the first gap, with \(R\) kept in gap \(r\). When \(u\) is after the last exterior letter before \(R\), it must be in the single slot just before \(R\) in the base completion, with at most three possible \(a,b,v\) orders. Those are all the bad base completions. Among the good ones put \(S\) immediately **before** the last exterior letter before \(R\), so \(u<S\); this is disjoint from cases 3 and 4 where \(S\) follows that letter. If \(W\) is late this adds \(C_0\); otherwise place \(W\) just before \(S\), just after \(S\) before the letter, or immediately before \(R\). These are distinct even at \(r=1\) by actual same-gap order, with total \(1+4+4\) per \(T\)-hole, at least \(7(T'+1)\). The \(W<T\) relation is respected since \(T\) waits for \(R\). Thus positivity follows from the integer bound
\[
8(A_0+2B_0+C_0+D_0)+5(C_0+7(T'+1))>0.
\]
This bound uses counts of base completions and disjoint real placements, not equal weighting across different choices of \(j,r\).

Summing only over each fixed complete exterior word, then over exterior words with their true multiplicities, gives positive \(Y\). This rules out that original strict-majority reference with no balanced pair: the two fixed reverse comparisons would both then have centered counts strictly negative. It does not assert that a named reverse comparison itself satisfies both balance endpoints.

## Exact finite replay

The independently written calculation below counts topological orders and weakly increasing gaps; it does not execute original or submission scripts. It checks 210/198 first-gap entries, 120/125 later-gap bounds (minimum 23/104), and 24/25 first-gap combinations (minimum 226/424). These are the single shared 702-entry proof path for the four heads, not per original row. Separate all-vector direct diagnostics on the four heads count 4312/4872/6370/7224 vectors and give minima 535/390/425/291 in phase/cid order; these diagnostics are independent checking, not additional proof inputs or a paper reduction.

```python
from itertools import permutations, product

def order_words(p):
    for w in permutations(range(len(p))):
        I = 0
        for x in w:
            if p[x] & ~I:
                break
            I |= 1 << x
        else:
            yield w

def insertions(w, h):
    # Count weakly increasing real gaps along a fixed head word.
    a = [1] + [0] * max(h)
    for x in w:
        total = 0
        for j in range(len(a)):
            total += a[j]
            a[j] = total if j <= h[x] else 0
    return sum(a)

def check(phase):
    second = phase == 6
    P8 = (0, 0, 1, 1, 3, 7, 7, 55 if second else 39)
    words = [(w, 3 * (int(w.index(4) < w.index(5))
                      + int(w.index(6) < w.index(4))) - 2)
             for w in order_words(P8)]
    C = {}
    for W, S, T in product(range(5 + second), range(6), range(7 + second)):
        if second and W > T:
            continue
        h = (0, 0, 0, 0, W, 0, S, T)
        C[W, S, T] = sum(q * insertions(w, h) for w, q in words)
    assert min(c for (_, s, _), c in C.items() if s <= 3) > 0

    glued = []
    for w, t in product(range(4 + second), range(6 + second)):
        if second and w > t:
            continue
        a = C[w + 1, 0, t + 1]
        b = min(C[w + int(w >= 1), s, t + int(t >= 1)] for s in (0, 1))
        d = min([0] + [v for (W, _, T), v in C.items()
                       if w <= W <= w + int(w >= 4)
                       and t <= T <= t + int(t >= 4)])
        assert a > 0 and a + b + 4*d > 0
        glued.append(a + b + 4*d)

    tail = []
    for W, S, T in product(range(4 + second), range(5), range(6 + second)):
        if second and W > T:
            continue
        # On the surviving tails R is earlier than W,S,T.
        a = sum((3 * int(w.index(1) < w.index(0)) - 2)
                * insertions(w, (W,S,T))
                for w in order_words((0, 0, int(second))))
        b = sum(insertions(w, (S,T)) for w in ((0,1),(1,0)))
        wt = ((0,1),) if second else ((0,1),(1,0))
        c = sum(insertions(w, (W,T)) for w in wt)
        d = 6*(T+1)
        lower = 8*(a + 2*b + c + d) + 5*(c + 7*(T+1))
        assert lower > 0
        tail.append(lower)
    return len(C), len(tail), min(tail), len(glued), min(glued)

assert check(4) == (210, 120, 23, 24, 226)
assert check(6) == (198, 125, 104, 25, 424)
for i in (4,6):
    print(i, *check(i))
```
