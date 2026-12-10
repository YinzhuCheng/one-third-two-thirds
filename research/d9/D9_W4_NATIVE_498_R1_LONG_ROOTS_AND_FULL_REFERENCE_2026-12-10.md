# Width four §5.1 #498 r1: long true roots and full reference closure

Use the [original native mode-0 entrance and reference](./D9_W4_NATIVE_498_R1_H6_ZERO_PAPER_2026-12-10.md): marks \((0,0,1,1,7,7,7,23,39)\), pivot 3, literal 012345678, paid count \(3[21]+[43]+2[54]+3[65]+2[76]+2[87]\) and signed score three times that count minus 13. Fix one genuine exterior order, retain every legal named word, and let \(h_i\) be its actual cutoff for mark \(i\). We close the long-root complement of the [small-root guard](./D9_W4_NATIVE_498_R1_ALL_SHORT_ROOT_CUTOFFS_2026-12-10.md): \(h_3=0\), \(h_6,h_7,h_8>0\), both roots positive and \(\max(h_4,h_5)\ge3\).

Write \((x,y,h,q,p)=(h_4,h_5,h_6,h_7,h_8)\). The core is an ideal, so an exterior point earlier than a mark but before its first true successor is an incomparable point of that mark. The actual internal incomparable degrees give \(x,y,q,p\le5,\ h\le4\). Also \(h_0=0,\ q\ge x,\ p\ge y\), and **\(h_1,h_2\le\min(x,y,h)\)** because both names precede both roots and 6. This last cap is necessary before using the shortened-hole formula: there is no license to subtract \(s>h\) early holes from the usable holes for 6.

## 1. Both actual roots late

Fix roof gaps \(a=g_4,b=g_5,k=g_7,l=g_8\), \(1\le a\le\min(x,k)\), \(1\le b\le\min(y,l)\). Keep the six literal roof words \(4758,4578,4587,5478,5487,5847\) when their gaps are weakly nondecreasing, preserving separate tied orders. Write
\[
 N=1+h+\#\{t\text{ a roof}:g_t\le h\},\quad
 L_t=\min(N,1+g_t+\#\{\text{roofs before }t\}),\quad
 Q=6([5<4]+[8<7])-7,\quad P=Q+3,\quad K=QN+9L_5-6L_7.
\]
All-early \(012\) yields \(8K+27N+3P+9\). Indeed the three base orders \(012,021,102\) allow five placements of 3 before the last base mark (two with \([21]=1\)), and three after it (one with \([21]=1\)); the latter insert one additional hole of 6 and shift \(L_5,L_7\) by one. The actual 4 is late, so \([43]=0\) in this account.

For latest base gap \(s>0\), let \(i=[s\le h_1],j=[s\le h_2]\). The number of legal ranked base/3 combinations, and its \([21]\) subtotal, respectively are
\[
 B_s=i(2+\min(h_2,s-1))+ij,\qquad
 A_s=B_s+j(3+\min(h_1,s-1))+ij.
\]
For instance when only 1 is last, 2 early gives two orders for 2 versus 3 after real 0, and 2 in a smaller positive gap gives one each; all pay \([21]\). When only 2 is last, 1 early has three placements relative to \(0<3\), and each earlier positive gap has one, with \([21]=0\). Both 1 and 2 in gap \(s\) give two real orders, one paying. The real last base is before all four roofs, even at their shared boundary gap, and 3 is in gap zero. Thus \(N,L_5,L_7\) each lose exactly \(s\) original holes, with \(s\le h\); the extra contribution is \(A_s(K-sP)+9B_s(N-s)\). This proves the same formula for \(s\ge3\), not just the previously used short-root allowances.

At every fixed \(k,l\) sum all real \(a,b\) and their literal shuffles per allowed base cap pair, then take the minimum; only now take the full \(q\times p\) rectangle. Call this lower bound \(B_{x,y,h}(q,p)\). A separate literal replay inserted real 3 before the first exterior mark and real 6 after all its predecessors into each actual ordered word, confirming the true-hole formula including late-base gaps \(3,4\).

## 2. Distinct accounts when a root is early

Use the existing [root4](./D9_W4_NATIVE_498_R1_TRUE_ROOT4_EARLY_PAPER_2026-12-10.md) and [root5](./D9_W4_NATIVE_498_R1_TRUE_ROOT5_EARLY_PAPER_2026-12-10.md) accounts, on the restriction of actual early positions rather than by replacing real windows. The reserve \(T\) is actual only-7-late with both roots early, paying \(D\) for actual 4 early, 5 late. The distinct \(U\) reserve has actual 5 and 8 in gap 0 and 4 and 7 late. There are \(a\le\min(x,k)\) legal real positions for 4 when \(g_7=k\le q\); in each such ordered block the existing two-early-roof proof gives \(31N+144\), \(N=3+h+[a\le h]+[k\le h]\). The separate root5-early supply excludes both \(T\) and \(U\). Its earlier floor 78 suffices except that we strengthen it for \(x\le2,h\in\{3,4\}\).

In this strengthened part use the [unequal-root early5 account](./D9_W4_NATIVE_498_R1_H4_ONE_H5_TWO_HIGH_H6_COMMON_GUARD_2026-12-10.md). Its all-early supply is \(1860+438h\); only-8-late costs at most \(5(21h-15)\). In the root4-early subcase, the genuine pairs of late tops at \((1,1)\) supply \(740\) or \(918\) for \(h=3\) or \(4\); when \(q\ge2\), real \(p\ge3\) gives \((1,2),(2,2)\) as well and the three supply \(1716\) or \(2250\). All other paired debt is at most 0 when \(q\le3\), at most \(230,90\) when \(q=4\), and at most \(580,736\) when \(q=5\) for \(h=3,4\), respectively. Unpaired late 78 has \(k\le q<l\le p\). When 4 is truly late here, \(a\le \min(x,k)\le2\le h\), so the actual 4 is counted in \(N\); the unpaired tail per such \(a,k,l\) is bounded by \(E_h(k)=(66k-25h-4)_+\) for \(k\le h\), and \(41h+21\) for \(k>h\). This is the same true-hole deficit as the earlier \(x=1\) estimate, used at most \(\min(x,k)\) times. When 4 is truly early the earlier per-tail bound is \(D_h^*(k)=124-5h+168k\) for \(k\le h\), and \(129+163h\) otherwise. Summing \((5-q)\sum_{k\le q}(D_h^*(k)+\min(x,k)E_h(k))\) safely overpays actual unpaired debt with the same physical supply. Call the resulting floor \(G\), using 78 outside the strengthened cases. This \(G\) replaces 78; they are never added.

## 3. Exact finite guard and entrance consolidation

For each of 84 local matrices (21 ordered root pairs and four values of \(h\)), evaluate the formula above at the 25 top positions. For 576 actual rectangles the joint lower bound
\[
 B_{x,y,h}(q,p)+G+T-D+U
\]
is at least 6. The two smallest values, 6 and 32, occur at \((x,y,h,q,p)=(1,3,4,3,5)\) and \((2,4,4,3,5)\). Their account vectors \((B,G,T-D,U)\) are \((-6639,2633,2743,1269)\) and \((-7215,2389,2743,2115)\). The case \(x\ge3\) has minimum 478, without the early5 strengthening. The following exact Python check is self-contained and uses sums over named roof slots, not over original exterior signatures.

~~~python
from itertools import product, combinations_with_replacement
from functools import lru_cache

orders = ('4758','4578','4587','5478','5487','5847')
pos = lambda x: max(0,x)

@lru_cache(None)
def roof(x,y,h,k,l):
    caps = tuple(product(range(min(x,y,h)+1),repeat=2))
    cols = {c:0 for c in caps}
    for a,b in product(range(1,min(x,k)+1),range(1,min(y,l)+1)):
        g = dict(zip('4578',(a,b,k,l)))
        for w in orders:
            if any(g[u]>g[v] for u,v in zip(w,w[1:])): continue
            N=1+h+sum(g[t]<=h for t in w)
            def L(t): return min(N,1+g[t]+w.index(t))
            Q=6*((w.index('5')<w.index('4'))+
                 (w.index('8')<w.index('7')))-7
            P=Q+3
            K=Q*N+9*L('5')-6*L('7')
            for c,d in caps:
                z=8*K+27*N+3*P+9
                for s in range(1,min(a,b,h)+1):
                    i,j = int(s<=c),int(s<=d)
                    B=i*(2+min(d,s-1))+i*j
                    A=B+j*(3+min(c,s-1))+i*j
                    z+=A*(K-s*P)+9*B*(N-s)
                cols[c,d]+=z
    return min(cols.values())

@lru_cache(None)
def debit(h,q):
    out=0
    for a,b,c in combinations_with_replacement(range(1,6),3):
        N=2+h+(a<=h)+(b<=h)+(c<=h)
        X,Y,Z=min(N,2+a),min(N,3+b),min(N,4+c)
        A=-32*N+99*Y-66*X+3
        B=-32*N+99*X-66*Y+3
        C=34*N+99*X-66*Z+39
        out+=pos(-(b<=q)*B-(c<=q)*C-(a<=q)*min(0,A))
    return out

def early(x,h,q):
    if x>=3 or h<3: return 78
    ii=h-3
    P=(740,918)[ii] if q==1 else (1716,2250)[ii]
    bad=0 if q<=3 else ((230,90) if q==4 else (580,736))[ii]
    outer=0
    for k in range(1,q+1):
        D=124-5*h+168*k if k<=h else 129+163*h
        E=pos(66*k-25*h-4) if k<=h else 41*h+21
        outer+=D+min(x,k)*E
    return 1860+438*h-5*(21*h-15)+P-bad-(5-q)*outer

def settle(x,y,h,q,p):
    B=sum(roof(x,y,h,k,l) for k in range(1,q+1) for l in range(1,p+1))
    T=sum(369*(4+h+(k<=h))-306*min(4+h+(k<=h),4+k)+774
          for k in range(1,q+1))
    U=sum(31*(3+h+(a<=h)+(k<=h))+144
          for k in range(1,q+1) for a in range(1,min(x,k)+1))
    return B+early(x,h,q)+T-debit(h,q)+U

vals={(x,y,h,q,p):settle(x,y,h,q,p)
      for x,y,h in product(range(1,6),range(1,6),range(1,5))
      if max(x,y)>=3 for q in range(x,6) for p in range(y,6)}
assert len(vals)==576
assert min(vals.values())==6 and vals[1,3,4,3,5]==6
assert min(v for k,v in vals.items() if k[0]>=3)==478
~~~

For **this exact original r1**, real \(h_3>0\) implies at least one of \(h_6,h_7,h_8\) is 0 by the width-four source gate, not by pivot exhaustion. The [zero-6](./D9_W4_NATIVE_498_R1_H6_ZERO_PAPER_2026-12-10.md), [zero-7](./D9_W4_NATIVE_498_R1_H7_ZERO_PAPER_2026-12-10.md) and [zero-8](./D9_W4_NATIVE_498_R1_H8_ZERO_PAPER_2026-12-10.md) paper arguments handle each whole zero room, including \(h_3=0\). In the real complement \(h_3=0,h_6,h_7,h_8>0\), zero roots and short roots are already proved, and the present common guard covers every remaining long root. The native **first reference** is therefore closed by a structured mixed proof. The 84 local matrices remain load-bearing; this proves neither the other original references at #498 nor ambient width four.
