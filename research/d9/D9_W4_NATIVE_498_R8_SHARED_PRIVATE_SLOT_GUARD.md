# Width four §5.1 #498 r8: shared/private true slots and base-folded guard

The [pinned source list](./D9_W4_NATIVE_498_R2_R6_R11_SHARED_TRUE_TWO_CHAIN_PAPER_2026-12-10.md) gives actual r8 \(\texttt{012354867}\), mode 0, raw \(\texttt{[[5,1],[15,2]]}\). Its score divided by three is \(T=[5<3]+2[6<8]-1\), on the same fixed named exterior order. Nothing is borrowed from a different fixed comparison. The actual core masks are \((0,0,1,1,7,7,7,23,39)\), with \(4<7,5<8\). In particular 6 and 8 do not compare in the marked core; both follow \(0,1,2\) and 8 additionally follows 5.

## Capacities in the same genuine stem

If \(h_6\le h_8\), swap actual 6 and 8 in a word with \(8<6\). The earlier 6 already follows its actual predecessors, and late 8 still follows actual 5 and is within its real cap. This gives an injection into words with \(6<8\), preserving \([5<3]\). There are unpaired early words with \(6<5<8\), because their reverse would break \(5<8\). Hence this entire room is strictly positive on paper.

Now \(d=h_8<e=h_6\le4\). Hold the **literal** stem without 6 and 8, including actual 3 and the exterior points. The true hole interval for 8 (after actual 5 up to its own cap) is nested in the one for 6. Let \(u,v,w\) be respectively the number of private 6 slots before, shared slots, and private 6 slots after the true 8 interval. Within the shared square the two signed orders cancel, including both distinct literal same-hole orders. The exact total mass and score of this stem are
\[
 N=v(u+v+w+1),\qquad
 T_{\rm stem}=v(u-w)+[5<3]\,v(u+v+w+1).
\]
If the 8 interval is empty, the stem contributes nothing. This identity keeps the source of debt explicit: an uncredited private later 6 slot, not a defect of the shared-order count.

## Fold both base cutoffs before the only finite sign check

Write \(a=h_4,b=h_5,c=h_7,h=h_3\). Real capacities and comparison give \(0\le a\le c\le5,\ 0\le b\le d\le3,\ d<e\le4,\ h\le2,\ h_0=0\). For the true width-four entrance, when \(h>0\) the first genuine exterior must touch one of 6,7,8; hence \(\min(e,c,d)=0\) by the [exact width-four source gate](./D9_W4_NATIVE_498_R1_H6_ZERO_PAPER_2026-12-10.md). This is not a pivot exhaustion test. In particular all valid comparisons with \(h>0\) retain that width gate.

For each actual pair of exterior **gaps** \(i=g_1,j=g_2\), combine all literal stems with those two gaps, using the exact signed \(T_{\rm stem}\). Call the sum \(Z_{ij}\) (not its raw mass). Its value depends on the two actual gaps, but not otherwise on \(h_1,h_2\): the true base cutoffs admit or omit the entire packet, and the tied orders remain separate inside it. The packet \(Z_{00}\) is compulsory. Also \(i,j\le \min(a,b,e)\) since both base marks precede 4,5,6. Thus the whole true tape is bounded below by
\[
 Z_{00}-\sum_{\substack{0\le i,j\le\min(a,b,e)\\i+j>0}}(-Z_{ij})_+.
\]
Here each packet is combined before taking negative parts, every discarded packet is optional, and no genuine positive word can also be spent on another tape. We do not enumerate the two original base cutoffs or reconstruct an original certificate list.

The remaining 620 common roof shapes give the following lower bounds. Units are the divided-by-three score \(T\).
\[
\begin{array}{c|rrrr}
 d\backslash e&1&2&3&4\\\hline
0&530&470&410&350\\
1&-&803&710&617\\
2&-&-&1112&986\\
3&-&-&-&1457
\end{array}
\]
These are a **load-bearing shared finite guard**, not paper. The arithmetic was computed twice: first by the literal stem formula for 6/8 below, and independently by direct true named-slot insertion of all nine core names over every packet. Both methods agreed on the compulsory supply and total negative optional debt at every shape. The code below is a self-contained reconstruction by the shared/private identity.

~~~python
from itertools import product
P=(0,0,1,1,7,7,7,23,39)
def stems(todo,mask=0):
    if not todo:
        yield ()
        return
    for x in todo:
        if P[x]&~mask: continue
        for tail in stems(tuple(y for y in todo if y!=x),mask|(1<<x)):
            yield (x,)+tail
STEMS=tuple(stems((0,1,2,3,4,5,7)))
assert len(STEMS)==51

def packets(a,b,c,d,e,h):
    L=min(a,b,e)
    H=(0,L,L,h,a,b,e,c,d)
    Y={}
    for s in STEMS:
        def rec(i,lo,g):
            if i<len(s):
                x=s[i]
                for y in range(lo,H[x]+1):
                    g[x]=y
                    rec(i+1,y,g)
                return
            tape=[]
            for y in range(6):
                tape.extend(x for x in s if g[x]==y)
                tape.append(9+y)
            lo6=1+max(tape.index(x) for x in (0,1,2))
            lo8=1+tape.index(5)
            hi6,hi8=tape.index(9+e),tape.index(9+d)
            u,v,w=lo8-lo6,hi8-lo8+1,hi6-hi8
            if v<=0:return
            T=v*(u-w)+int(tape.index(5)<tape.index(3))*v*(u+v+w+1)
            k=(g[1],g[2])
            Y[k]=Y.get(k,0)+T
        rec(0,0,{})
    return Y

floors={}
shapes=0
for a,b,c,d,e,h in product(range(6),range(4),range(6),range(4),range(1,5),range(3)):
    if a>c or b>d or d>=e or (h>0 and min(e,c,d)>0):continue
    Z=packets(a,b,c,d,e,h)
    lower=Z[0,0]+sum(min(0,w) for k,w in Z.items() if k!=(0,0))
    floors[d,e]=min(floors.get((d,e),lower),lower)
    shapes+=1
assert shapes==620
assert floors=={(0,1):530,(0,2):470,(0,3):410,(0,4):350,
                (1,2):803,(1,3):710,(1,4):617,
                (2,3):1112,(2,4):986,(3,4):1457}
~~~

The inserted symbols \(9,\ldots,14\) in the verifier are ordered boundary separators, not additional poset marks or sources of mass. No slot after a shape's actual cap is used. Thus this is a complete structured mixed replacement for r8, with a valid paper injection on \(h_6\le h_8\), not a paper proof of the residual 620-shape sign. Together with the separately recorded ten original references it closes the native #498 row, not all width four.
