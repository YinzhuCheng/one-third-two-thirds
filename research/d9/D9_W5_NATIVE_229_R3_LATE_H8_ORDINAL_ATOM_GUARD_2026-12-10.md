# Width five: native #229 ref 3, a common late-8 ordinal guard

Use the [original mode-0 reference](./D9_W5_NATIVE_229_R3_SOURCE_AND_TWO_PAPER_ROOMS_2026-12-10.md), predecessor masks \((0,0,1,1,2,5,13,47,47)\), and score \(F+2[6<8]-1\) with \(F=[5<4]\). Keep literal names and one fixed genuine exterior order, with actual cap \(h_0=0\). This note covers the complement of the [paper rooms](./D9_W5_NATIVE_229_R3_FULL_H8_ONE_PAPER_2026-12-10.md): \(m=h_8\in\{2,3\}\), \(m<h_6\le4\). It is a shared finite signed-ordinal guard, not a new paper classification for the whole width.

## Disjoint accounts

Fix 7 at its actual exterior gap \(j\). Anything with 4 at a gap \(>m\) is pointwise nonnegative since \(5<8\). In everything else fix the actual gap pair \((g_1,g_4)=(i,k)\), \(0\le i\le k\le m\). The actual slots for these two names are held; no later ledger may reuse this fixed pair. For each pair index atoms by the true ordinal placement \((g_2,g_3,g_5)=(u,v,w)\), \(0\le u\le w\le m,\ 0\le v\le m\). They have uniform real cap admission (each coordinate no later than its own cap); the atom \((0,0,0)\) is mandatory for every genuine \((j,i,k)\) with \(i\le j\). If \(i>j\), there are no words (real \(1<7\)). For the mandatory atom one can order \(0,2,3,5\) early, place \(1\) before \(7,8\), put \(4\) after \(1\), and use some \(g_8\in[i,m]\). No other assumptions on the real cutoff array are added. Put \(C_{m,j,i,k}(u,v,w)\) equal to the signed atom account at the conservative cap \(h_6=4\), summing \(g_8\le m\). If \(h_6<4\), the discarded slots of 6 occur after 8 and have score \(F-1\le0\); the conservative sign is valid even when a hypothetical exterior point needed to realize those debit slots does not exist.

For clarity, the exact same-tape slot formula for computing each \(C\) is as follows. For the complete named stem without 6, let \(d=\max(\mathrm{pos}(2),\mathrm{pos}(3))\). Write \(a=\mathrm{pos}(8)\) and let \(g_d\) be the gap of the actual stem mark at \(d\). There are
\[
 U=a-d+g_8-g_d,\qquad V=5-g_8+\#\{t:\mathrm{pos}(t)>a,\ g_t\le4\}
\]
slots for 6 before and after 8 respectively. Here \(\mathrm{pos}\) counts only core names, and \(0<2,3\) holds. The contribution of this stem is \(2U\) if \(F=1\), and \(U-V\) otherwise. A tied gap keeps every literal order. Set \(j=5\) for the entire \(j\ge5\) regime, since only 7 remains after gap 4 and its farther exterior position cannot affect either \(U\) or \(V\).

## Uniform reserve and finite arithmetic

For each possible \((j,i,k)\), price the entire atom \((0,0,0)\) once, then debit **all** negative atoms, even ones excluded by the actual caps. Thus
\[
 L_{m,j,i,k}=C_{m,j,i,k}(0,0,0)+\sum_{u,v,w}\min\{0,C_{m,j,i,k}(u,v,w)\}
\]
is a lower bound on each actual fixed-\((i,k)\) account; the mandatory atom is positive and contributes zero to the sum. All admitted fixed pairs are disjoint and \((i,k)=(0,0)\) is always admitted, so a strict bound on the nonempty accounts suffices. The following minima are over the permissible pairs \(i\le j,\ i\le k\le m\).
\[
\begin{array}{c|rrrrrr}
 m\backslash j&0&1&2&3&4&\ge5\\\hline
 2&600&124&84&27&27&62\\
 3&810&170&148&133&50&74
\end{array}
\]
The bottleneck \(m=2,j=3,4,i=k=0\) is exactly the bound \(324-297=27\), not the exact worst signed cutoff account. No witness of a negative whole tape is needed or asserted.

For reproducibility, this Python verification uses a *different* computation of the atom value, inserting the actual 6 as part of a subset recursion instead of the \(U,V\) formula. It directly checks the displayed table. A step past one exterior boundary is legal only once all names assigned to its current gap have been placed. No original cutoff vector is tested by this recursion.

~~~python
from functools import lru_cache
from itertools import product

pred = (0, 0, 1, 1, 2, 5, 13, 47, 47)
n = len(pred)
full = (1 << n) - 1

def score(g, j):
    mandatory = tuple(sum(1 << r for r in range(n) if g[r] == a)
                      for a in range(max(4,j)+1))
    @lru_cache(None)
    def go(a, S):
        if S == full: return (1,-1)
        if a == len(mandatory): return (0,0)
        N,T = (0,0) if mandatory[a] & ~S else go(a+1,S)
        ib = mandatory[a] | ((1 << 6) if a <= 4 else 0)
        for r in range(n):
            b = 1 << r
            if not (ib & b) or (S & b) or pred[r] & ~S: continue
            n1,t1 = go(a,S|b)
            d = int(r == 4 and bool(S & (1<<5)))
            d += 2*int(r == 8 and bool(S & (1<<6)))
            N += n1
            T += t1 + d*n1
        return N,T
    return go(0,0)[1]

def lower(m,j,i,k):
    base = debt = 0
    for u,v,w in product(range(m+1),repeat=3):
        if u>w: continue
        C = sum(score((0,i,u,v,k,w,-1,j,z),j)
                for z in range(max(i,u,v,w),m+1))
        if (u,v,w) == (0,0,0):
            assert C > 0
            base = C
        debt += min(0,C)
    return base+debt

for m, expect in ((2,(600,124,84,27,27,62)),
                  (3,(810,170,148,133,50,74))):
    assert tuple(min(lower(m,j,i,k)
                     for i in range(min(j,m)+1)
                     for k in range(i,m+1))
                 for j in range(6)) == expect
~~~

The two independent counting descriptions agree term by term. There are six gap regimes, six pair slots and 18 stem atoms for \(m=2\); six regimes, ten pair slots and 40 atoms for \(m=3\), counting even impossible pairs in the crude total \(3048\). The true guard is much smaller than a native cutoff scan and leaves the named score fixed. The resulting link closes **this exact original r3** with its earlier paper rooms, not any new source entrance or any whole-width-five denominator. The arithmetic remains load-bearing.
