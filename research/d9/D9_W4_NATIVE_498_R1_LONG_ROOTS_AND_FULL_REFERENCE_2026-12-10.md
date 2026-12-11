# Width four §5.1 #498 r1: long true roots and full reference closure

**Current grade: native r1 is pure paper.** The earlier finite rectangles and 84 shared matrices below record the initial route, not a current proof dependency. The long-root replacements in §§5–6 and the [final short-root replacement](./D9_W4_NATIVE_498_R1_ALL_SHORT_ROOT_CUTOFFS_2026-12-10.md#the-last-equal-short-root-guard) remove those sign kernels; the fixed zero-cutoff entrances remain ordinary paper proofs.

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


## 4. Paper reduction of the first true base cutoff (not a final sign proof)

Keep \(a,b,k\) fixed and sum over the full real prefix \(b\le l\le p\), before minimizing the actual base cutoffs. Put \(D_0=\min(a,b,h)\), \(g=D_0+3\). For fixed \(1\le s\le D_0\) put \(n=N-s\), \(m_u=\min(n,u)\) for each true order. Define \(U_s=\sum (Qn+9(L_5-s)-6(L_7-s))\) and \(V_s=\sum 9n\) on exactly this prefix, with the admissible separate tied orders. We prove \(gU_s+3V_s>0\). In the calculations below \(n(l)\) is nonincreasing and \(n\le9-s\); \(L_t-s=m_{1+g_t+\operatorname{pos}_0(t)-s}\).

**\(a>b\).** Only \(5478,5487,5847\) can occur. The first has \(Q=-1\). When \(n\le b+1-s\), its charge is at least \((27+2g)n>0\) using \(L_5-s=n\) and \(L_7-s\le n\). Otherwise \(L_5-s=b+1-s\), and its charge is at least \((27-7g)(9-s)+9g(D_0+1-s)\). At \(s=D_0\) this lower bound is \(28,-11,-36,-47\) for \(D_0=1,2,3,4\), respectively; the bound decreases toward that endpoint. At most \(5-b\) such orders can lose, as \(l=b\) cannot allow \(5478\). At the mandatory \(l=b\), \(5847\) earns at least \(27-g+9g=59,67,75,83\), respectively, greater than the maximum losses \(0,33,72,47\). Other \(Q=5\) terms are nonnegative.

**\(a<b\).**
* If \(k<b\), the only order is \(4758\). With \(x=b+1-s\) its charge is at least \((27-7g)n+g(9m_{x+2}-6m_x)\). For \(D_0\le3\) this is positive on \(n\le x+2\) by the slopes on the first two linear pieces. On the last piece it is at least \((27-7g)(9-s)+3g(D_0+2-s)+18g\), with minima \(88,64,54\) at \(s=D_0=1,2,3\). If \(D_0=4\) then \(a=k=h=4,b=l=5,N=7,n=x+1\), leaving \(42-n>0\).
* If \(k>b\), write \(x=b+2-s\). The \(4587\) credits occur at \(l\le k\), the \(4578\) debits at \(l\ge k\), both at the genuine tie. Both are positive for \(n\le x\) when \(D_0\le3\), so if a debit occurs every earlier \(4587\) has \(n>x\). If \(k\ge b+2\), necessarily \(b=2\) or 3, \(D_0\le2\). Substituting \(n\le9-s\) gives a credit of at least \(100\) or \(79\) per \(4587\) and a debt of at most \(92\) or \(131\) per \(4578\), respectively (use \(L_7-s\le n\)). There are at least three genuine credits versus at most two or one debt respectively. If \(k=b+1\), the forward charge is bounded below by \((27-7g)n+g(9m_x-6m_{x+2})\). It decreases on \(n>x\). The two reverse orders at \(l=b,k\) each earn at least \((27-7g)(9-s)+9gx\). If the forward bound is negative, combine these two credits and at most \(u=5-b\) debts using
\((2+u)(27-7g)(9-s)+(18+3u)gx-12ug\).
This affine expression is weakest at \(s=D_0\); the endpoint minima in \(1\le D_0\le b-1\) for \(b=2,3,4\) are \(140,16,36\).
* If \(k=b\), the two forward orders \(4758,4578\) together give \((54-14g)n+3g(m_x+m_{x+1})\), \(x=b+2-s\). There is one extra \(4587\) at \(l=b\). For \(D_0\le3\) debt requires \(n>x\), so that extra order earns at least \((27-7g)(9-s)+9gx\). With \(u=6-b\) a lower bound when a debt occurs is \((1+2u)(27-7g)(9-s)+9gx+3ug(2x+1)\). At \(s=D_0\) the respective minima are \(372,58,108\) for \(b=2,3,5\), and at least 170 for \(b=4,D_0\le2\). The only unhandled corner is \(b=4,D_0=s=3\) (at \(s=1,2\) the affine bound is positive). If \(h=3\), \(n\le x\) and no debt occurs. If \(h=4\), at \(l=4\) the pair pays \(-54\) and the extra order earns \(108\) with the actual shortened \(L_7-s=5\); at \(l=5\) the optional pair pays \(-24\), leaving at least 30. Finally \(D_0=4\) forces \(b=k=l=5,a=h=4\) and \(n=6-s<x\); the forward pair is \(-2n\) and the extra reverse earns at least \(41n\).

**\(a=b=j\), \(k=j\).** Let \(x=j+2-s\). The forward trio \(4758,4578,5478\) gives \((81-15g)n+3g(m_x+3m_{x-1}-m_{x+1})\). The bracket is nonnegative, since \(m_{x+1}-m_x\le1\) and \(m_{x-1}\ge1\). At mandatory \(l=j\), the reverse trio \(4587,5487,5847\) gives at least \((81-9g)n+9gm_x+18gm_{x-1}\). For \(g\le5\) there is no debt. For \(g=6\), \(j\ge3\), at most three forward trios each owe at most \(9n(j)\) and the reverse earns more than \(27n(j)\). For \(g=7\), \(j\ge4\), at most two forward trios owe at most \(24n(j)\) each. Since \(m_x\ge2n/5,\ m_{x-1}\ge n/5\) from the true \(s\le4,n\le9-s,x\ge6-s\), the reverse earns more than \(48n(j)\).

**\(a=b=j\), \(k>j\).** The forward pair at \(l\ge k\) and reverse pair at \(l\le k\) have respective scores
\[
 F=(54-8g)n+9g(m_x+m_{x-1})-12g m_{k+3-s},\quad
 R=(54+4g)n+9g(m_x+m_{x-1})-12g m_{k+4-s}.
\]
Both appear at \(l=k\). \(R\) is positive and \(F>0\) whenever \(n\le x\) (there \(F\ge(54-2g)n\) for \(n<x\), and at \(n=x\) subtract at most \(9g\)). If a debt occurs, all preceding \(R\)'s have \(n>x\). For \(k\ge j+2\), there are at least three \(R\)'s at least \((54-8g)(x+1)+9g(2x-1)\) and at most \(4-j\) \(F\)'s bounded below by \((54-20g)(9-s)+9g(2x-1)\). Use only the negative part of the latter bound. At affine \(s\) endpoints \(1,D_0\), this gives positive lower bounds \(222,157,306\) when that latter bound is negative, for \(j=1,2,3\). If \(k=j+1\), the single kink for each score gives
\[
 R\ge (54-8g)(x+1)+9g(2x-1)-4[g=7],
 \qquad F\ge(54-20g)(x+2)+9g(2x-1)
\]
whenever \(n>x\). For the \(g=7\) forward bound use the actual \(j=h=4,k=l=5\), where \(n=x+1\). Two such \(R\)'s pay up to \(5-j\) negative \(F\)'s; substituting the affine endpoints \(s=1,D_0\) for \(1\le D_0\le j\le4\) gives conservative lower bounds \(348,207,156,203\). If the forward lower bound is nonnegative, every present reverse term is positive directly.

For the base implication, clip the two actual cutoffs to \(D_0\) on this fixed roof prefix, \(\alpha=\min(h_1,D_0),\ \beta=\min(h_2,D_0)\). In the exact counts of §1, raising \(\alpha\) from \(i-1\) to \(i\) adds \((\beta+2)(U_i+V_i)\) if \(i>\beta\), otherwise \((i+2)(U_i+V_i)+\sum_{s=i}^{\beta}U_s\). The positive prefix inequality just proved gives \(U_s\ge-\lambda V_s\) with \(\lambda=3/(D_0+3)\). Since \(V_s\le V_i\) there, the latter increment is at least \([i+2-(\beta+3)\lambda]V_i\ge0\); the former is also nonnegative. Therefore \(\alpha=0\) can be used for the lower bound on all genuine both-late prefixes, without moving an original reference or choosing incomparable cutoff values cellwise.

**Remaining proof dependency and true control.** At \(\alpha=0\) the remaining increment in \(\beta\) is \(3U_s\), which can change sign. The actual core cutoffs \((h_0,\ldots,h_8)=(0,0,\beta,0,5,3,2,5,3)\) are realized by adjoining a five-point exterior chain \(E_1<\cdots<E_5\) and adding \(i<E_{h_i+1}\) when that endpoint exists. The true width is four (witness \(4,5,6,E_1\)); the original core degree plus external incomparabilities is at most nine, and each exterior is above \(0,1,3\). At \(s=1\), the contributions by actual root-5 gap \(b=1,2,3\) are \(-372,-36,108\), giving \(U_1=-300\). At \(s=2\) the surviving gaps are \(b=2,3\), contributions \(-44,62\), giving \(U_2=18\). Hence the true intermediate cutoff \(\beta=1\) is worse than either endpoint \(0,2\). This is a countercontrol to endpoint minimization, not to positive final score. The old final long-root sign guard is not removed, and neither r1 nor r7 is upgraded.


## 5. Paper replacement on the two tight long-root lanes

Take \(h=h_6=4,\ q=h_7=3,\ x=h_4\in\{1,2\},\ y=h_5\ge3\) and any actual \(p=h_8\ge y\). Use the same native reference throughout. After §4 set \(\alpha=0\) only for a lower bound on the true both-late account. The remaining contribution per roof order is \(F=8K+27N+3P+9\), plus \(3(K-sP)\) at every \(s\le\min(a,b,h,\beta)\). Maintain the same actual \(\beta\) across all bands.

Partition actual \(b=g_5,l=g_8\) into six disjoint bands: \(b\le l\le3\), \(b\le3,l=4\), \(b\le3,l=5\), and \((b,l)=(4,4),(4,5),(5,5)\). The first is compulsory; each other band is either entirely present or absent by the true \(y,p\). Within each band \(a=1,\ldots,x\), \(k=a,\ldots,3\). To evaluate the exact sum, fix \(a,b,k\), and intersect the band with the valid \(l\) interval of one of the six named orders. Those intervals follow from
\[
 a\le k\le b\le l,\quad
 a\le b\le k\le l,\quad
 a\le b\le l\le k,\quad
 b\le a\le k\le l,\quad
 b\le a\le l\le k,\quad
 b\le l\le a\le k ,
\]
respectively. Split at \(l=4\); thereafter \(N,L_5,L_7\) are constant in \(l\), so multiply by the actual interval cardinality. For the last three bands the only order is \(4758\): \(N=9,8,7\) and \(K=-6(k+2),7-6(k+2),14-6(k+2)\), respectively, with \(P=-4\). These bands are direct arithmetic sums over the genuine \(k\) interval \(a,\ldots,3\).

On the band let \(U_s\) sum \(K-sP\) over orders whose true \(a,b\ge s\). The resulting elementary sums \((F,U_1,U_2)\) are:
\[
\begin{array}{c|r|r}
 &x=1&x=2\\\hline
b\le l\le3&(2988,-1077,0)&(9072,-1377,-356)\\
b\le3,l=4&(-1602,-615,0)&(-2058,-965,-278)\\
b\le3,l=5&(-1311,-528,0)&(-1669,-832,-234)\\
(4,4)&(144,-60,0)&(192,-106,-38)\\
(4,5)&(231,-39,0)&(337,-71,-24)\\
(5,5)&(318,-18,0)&(482,-36,-10)
\end{array}
\]
Thus all true prefixes on a band are bounded below by the result at the same common \(\beta=x\). Pay the negative optional band values once and discard positive optional values, without treating a missing band as supplying anything. The total both-late lower bounds are \(-6621\) and \(-7021\). Add the disjoint original early-root supplies of §2, totaling \(6645\) and \(7247\) respectively. The resulting native score is at least 24 or 226 on each actual exterior in this slice. This proof uses the actual interval sums and the earlier real reserves, not a scan of the 576 rectangles, and has been independently audited. No other long-root lane or full reference grade changes here.


### Same six true bands at every high-\(h_6\) cutoff in the small-left-root room

The identical proof covers \(h\in\{3,4\}\), \(x\in\{1,2\}\), \(y\ge3\), and every true \(q\ge x,\ p\ge y\). Retain the same six actual \((b,l)\) bands, the same six inequalities, and the \(\alpha=0\) bound from §4. The only summation difference is that \(k\le q\) may now pass the range \(k\le3\), so split **both** \(k,l\) at \(h\). Fix \(a,b\) and a real order. In a piece \(l\in[L,U]\) with constant right-side contribution to \(N\), its multiplicity as a function of \(k\) is one of
\[
 (U-L+1)_+,\quad(U-\max(L,k)+1)_+,\quad(\min(U,k)-L+1)_+,
\]
after imposing the other true inequalities. Further split \(k\) at \(L,U\) and the saturation point of \(L_7\). Then \(N,L_5\) are constant, \(L_7\) is affine, and the multiplicity is affine, so sums of \(1,k,k^2\) evaluate \(F,U_s\) on each piece. In \(U_s\) use only the genuine eligible \(a,b\ge s\). This interval recipe produces a whole band, not a different choice of base cutoff for each pair of cells.

In every band both \(U_1,U_2\) are nonpositive (an absent layer is zero). The maxima of the participating coefficients across bands with \(q=x,\ldots,5\) are respectively \((0,0,0,0,0)\) for \(h=3,x=1\); \((-4,-14,-26,-26)\) for \(h=3,x=2\); \((0,0,0,0,0)\) for \(h=4,x=1\); and \((-2,-10,-24,-48)\) for \(h=4,x=2\). Thus the same \(\beta=x\) gives a lower bound whatever the real \(\beta\), keeping compulsory band 1 and charging each negative optional band at most once. The resulting full margins after the disjoint §2 supplies are:
\[
\begin{array}{c|c|l}
h&x&\text{margin at }q=x,\ldots,5\\\hline
3&1&2959,2008,373,2636,8947\\
3&2&2476,1091,5480,16715\\
4&1&2769,1755,24,406,5699\\
4&2&1915,226,1357,10481
\end{array}
\]
For instance, \(h=4,x=1,q=4\) has exact band lower values \((1353,-4599,-4393,-270,-239,220)\) and real independent reserves totaling \(8554\); optional negative bands \((4,4),(4,5)\) are charged, yielding 406. At \(h=3,x=2,q=4\) the optional \((5,5)\) band may also owe, but after charging all real losses the margin is still at least 5480. These use fixed short interval moments, independently reconstructed against the actual six orders, and not a test of original source scores. Thus the entire stated high-\(h_6\) subroom is now paper; see the next paragraph for the other \(h_6\) values.


### The same guard through the low-\(h_6\) seam

With the same actual \(x\le2,\ y\ge3,\ q\ge x,\ p\ge y\) now take \(h=1,2\). The interval recipe above already splits at the genuine \(h\), so it retains the low availability of 6 without moving a mark. The common actual \(0\le\beta\le\min(x,h)\) is again minimized at \(\min(x,h)\) for each of the same six aggregated bands, since all participating \(U_s\le0\). Explicitly, the maximum over bands and layers at each \(q=x,\ldots,5\) is \(0\) in the three \((h,x)=(1,1),(1,2),(2,1)\) rows if unused layers are assigned zero, and \((-6,-14,-22,-22)\) for \((h,x)=(2,2)\). Thus no cut-by-cut selection of a second cutoff is used.

Using the old root-5-early reserve \(G=78\) and the same true \(T-D+U\), the original root-4-early debit vectors at \(q=1,\ldots,5\) are \((496,648,616,400,0)\) for \(h=1\) and \((679,1612,1777,1394,463)\) for \(h=2\). These are the §2 genuine ordered three-roof deficit, not a debit of the both-late bands. The disjoint account yields final margins:
\[
 \begin{array}{c|c|l}
 h&x&\text{margin at }q=x,\ldots,5\\\hline
 1&1&1005,2233,4548,8169,12768\\
 1&2&4173,9022,15215,22233\\
 2&1&991,552,1729,4760,9960\\
 2&2&1379,4144,10605,20730
 \end{array}
\]
For the tight \(h=2,x=1,q=2\), the six band floors are \((-192,-896,-896,46,46,46)\) with early support 2536. Keeping the mandatory first band, charging the two negative optional bands and taking no optional credit leaves 552. The interval sums and inherited disjoint debits were independently checked. Combined with the high-\(h_6\) result, the full native long-root room with \(x\le2\) (hence \(y\ge3\)) is paper. This does not yet remove the native \(x\ge3\) guard or promote the complete shared r1/r7 reference.


## 6. Reduce the remaining large-left-root room to \(x=q=3\)

For \(x\ge3\), write the following lower guard on one true exterior: take the actual both-late sum after setting \(\alpha=0\), add \(78+T-D+U\) from the disjoint accounts in §2, and leave the same true \(\beta,y,p\) in every term. This lower guard, not the actual total on a changed poset, is weakly increasing along the following operations on its ordinal arguments:

1. Increase the actual top-7 prefix \(q\) by one while \(x\) is fixed and \(q\ge x\). The only new both-late words have \(k=q\) at the new value. Keep the early reserve increment computed from its independent true formulas.
2. Increase the root-4 prefix \(x\) by one at \(q=x\) (the new value). This adds only actual \(a=x\) words to the both-late account and the actual additional \(U\) reserve. If the new \(\beta\) exceeds the old \(x\), the old both-late sum is unchanged by clipping it at that old \(x\), since every old \(a\) is smaller. Nothing depends on changing a real scored name.

For both operations sum each new \(b,l\) band on its actual roof-order support, with \(F\) and \(U_s\) from §5. A safe signed bound for a block is \(F+3\sum_s\min(0,U_s)\), so no choice of \(\beta\) is made in the estimate. Keep \(b=1,l=1\) mandatory; other \(b\)'s or \(l\)'s need be charged only if their bound is negative. The interval computation is the same as §5, now with either one \(k\) or one \(a\) fixed. In all but one increment it suffices to use this optional-debt rule on each \(l\), after summing over the true six orders.

For clarity the resulting lower increments (including the actual increase of \(78+T-D+U\)) are:
\[
\begin{array}{c|rrrr}
 \text{increment ending at }(x,q)& h=1&h=2&h=3&h=4\\\hline
 q\uparrow,\ (3,4)&3147&2947&2164&25\\
 q\uparrow,\ (3,5)&3460&4244&4633&4680\\
 q\uparrow,\ (4,5)&3981&4815&5266&5429\\
 x\uparrow,\ (4,4)&496&517&483&558\\
 x\uparrow,\ (5,5)&521&571&621&671
\end{array}
\]
These are sums of the actual short intervals, not separate tests of true \((y,p,\beta)\) or of original scores. To reproduce the especially small entry for \(h=4,x=3,q=4\), keep each real \(l\)-prefix together before taking the negative parts of the \(U_s\). For the added \(k=4\), the lower values \(F+3\sum_s\min(0,U_s)\) indexed by actual \(p=b,\ldots,5\) in each row \(b\) are
\[
 \begin{array}{c|l}
 b&\text{prefix lower bounds}\\\hline
 1&1590,3180,4770,5004,4067\\
 2&1581,3162,2832,1538\\
 3&1566,786,-724\\
 4&-1386,-2934\\
 5&-246
 \end{array}
\]
Keeping the mandatory first row and charging every optional negative gives at least \(1590-724-2934-246\). The actual early increment is \(2339\), so at least 25 remains. Ignoring those real row prefixes instead would allow apparent debt that cannot be jointly charged.

Consequently each large-left-root case is bounded below by the guard at \(x=q=3\), with the same \(h,y,p\) and true \(\beta\) clipped at 3 only if necessary. The following four core bounds at \(x=q=3\) finish the large-left-root account.


### The actual \(x=q=3\) core

Fix the real \(p\) and keep each real \(l\)-prefix together. For \(b=1,\ldots,p\), let \(F_b=\sum_{l=b}^p F\) and \(U_{s,b}=\sum_{l=b}^p U_s\), with the actual named-order interval sums from §5, now \(a=1,2,3,\ k=a,\ldots,3\). Lower-bound the row by \(J_b=F_b+3\sum_s\min(0,U_{s,b})\); this bounds every true \(\beta\) and does not assume cutoff monotonicity on the original room. The actual \(b=1\) row is mandatory, the remaining rows are optional according to the same actual \(y\), and their negative parts are debited at most once. The true early reserves \((78+T-D+U)\) at \(h=1,2,3,4\) are \(4830,4843,4914,5359\), respectively.

Using the single interval sum formula of §5, the guards \(78+T-D+U+J_1+\sum_{b=2}^p\min(0,J_b)\) for actual \(p=1,\ldots,5\) are:
\[
 \begin{array}{c|rrrrr}
h&1&2&3&4&5\\\hline
1&7401&9108&9891&9380&8717\\
2&7816&9403&9532&8311&6912\\
3&8619&10740&10626&7422&2820\\
4&9766&12391&12193&6631&910
 \end{array}
\]
For example, the tight \(h=4,p=5\) true row vector is \((4043,-3142,-4858,-492,330)\); keeping \(b=1\), debiting the three negative choices and retaining no optional positive credit gives \(910\). Compare this with the invalid operation of taking negative parts of roof cells before summing their real \(l\)-row. The four core computations were independently reconstructed from the genuine tied roof orders. No original exterior or original rectangle is searched for the sign.

Thus §6 plus this core covers every native long-root case with \(x\ge3\). With §5, **the 576 historical long-root rectangle verdicts are no longer needed for the original long-root branch**. This removes that entire signed guard, not the independent short-root finite evidence that may still be needed for the complete r1/r7 reference.
