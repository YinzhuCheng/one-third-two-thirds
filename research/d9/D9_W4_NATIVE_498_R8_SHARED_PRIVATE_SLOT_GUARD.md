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


## Paper replacement for the entire \(h_8=0\) line

The old 620 check above is retained as a historical verifier. In the actual \(\texttt{012354867}\), mode 0 reference, the full \(d=h_8=0\) line is now paper. After that first replacement, 368 roof shapes with \(d\ge1\) were still load-bearing; the next section narrows this further. This is not a whole-reference paper promotion.

Set \(e=h_6\in\{1,2,3,4\}\). Actual \(5<8\) and the true cap on 8 force 5 into gap 0; actual \(0,1,2<5\) force all three of those labels into gap 0 as well. Fix the real exterior word, and begin by deleting 3,6,8 for the count, retaining the true slots and relative order of \(4,5,7\) with actual \(4<7\). The three true orders of the base are 012, 021, 102, namely all orders respecting \(0<2\).

Before reinserting the actual 3, write
\[
 u=1+\#\{\text{early }4,7\text{ before }5\},\quad
 v=1+\#\{\text{early }4,7\text{ after }5\},\quad
 w=e+\#\{4,7\text{ in exterior gaps }1,\ldots,e\}.
\]
These are the literal private-before/shared/private-after slots for 6 and 8 if the position of 3 does not add a slot after the base. In particular \(u,v\ge1,\ u+v\le4,\ w\le e+4-u-v\). Each actual placement of 3 must be after its real predecessor 0. For the three base orders respectively, there are \(2,2,1\) places before the latest base point (so \(u,v,w\) unchanged). Each base order has \(u\) places after the base and before 5 (so \(u\) rises by one), and \(v\) places after 5 in gap 0 (so \(v\) rises by one). The actual score is \(v(u-w)+[5<3]v(u+v+w+1)\) with the resulting true slot counts. If 3 is later than gap 0, its coefficient of \([5<3]\) is active; its actual score simplifies to the positive \(v(2u+v+1)\) using its actual slot counts. We may omit these extra positive placements.

The sum over all real early 3 positions and base orders is therefore
\[
 F(u,v,w)
 =v\{5(u-w)+3u(u+1-w)+3(v+1)(2u+v+2)\}.
\]
For the five pairs \((u,v)=(1,2),(1,3),(2,1),(2,2),(3,1)\), substituting the worst allowable \(w=e+4-u-v\) and \(e\le4\) yields respectively \(50,189,15,112,49\). At \((1,1)\) the formula is \(41-8w\). The only negative case is \(e=4,u=v=1,w=6\), with both true 4 and 7 later than the first exterior point but before the real cap of 6; its debt is 7.

For such a source fix the **same** real exterior word and the **same** slot of actual 7. At most four late 4 slots can owe this debt, because \(4<7\) and the latest possible slot of 7 in this block is 4. A tie has the unique required order \(4<7\). Move actual 4 to gap 0 after the base, before or after actual 5. Both distinct target groups are legal, retain the same 7 slot and all named early-3 restorations, and have \((u,v,w)=(2,1,5)\) and \((1,2,5)\), of total supply \(15+50=65>4\cdot7\). The two groups are allocated once to this same exterior-and-7 block. The actual 7 slot and exterior word can be read back from every supplier; neither the same supplier nor another group's unused early reserve is reused.

The entire untouched block where 4 and 7 are early gives the following three orders and their margins:
\[
 475:\ 105-14e,\qquad 457:\ 200-22e,\qquad 547:\ 285-24e .
\]
They sum to \(590-60e\), so the true score in each fixed exterior word is at least \(530,470,410,350\) for \(e=1,2,3,4\), respectively. The lower bound is sharp in the genuine stem class: put the exterior chain of \(e\) points above every marked label except actual 6, to which all are incomparable. This forces the original other caps to zero, keeps true width four and gives degree \(5+e\le9\) at 6. The sharpness example is not needed for the proof.

For the original finite verifier's shape count, \(d=0\) forces \(b=0\), the \(h>0\) gate is automatic, and there are 21 choices of \(0\le a\le c\le5\), four of \(e\), and three of \(h\). Thus this replaces a *whole structural line* of \(21\cdot4\cdot3=252\) previously load-bearing shapes, not 252 whole width-four keys. The proof retains the original signed score, cap interpretation and actual exterior word.


## Paper replacement for \(h_8=1,\ h_5=0\)

Keep exactly the same native source and sign, with \(e=h_6=2,3,4\). The true \(h_5=0\) still puts 5 and the actual three base labels 012 in gap 0. Use \(u,v\) from the zero-right-cap argument, let \(t\) count actual \(4,7\) in gap 1, and put
\[
 V=v+1+t,\qquad W=e-1+\#\{4,7\text{ in gaps }2,\dots,e\}.
\]
The early positions of 3 are again counted with the three true base orders, yielding
\[
 F=5V(u-W)+3uV(u+1-W)+3v(V+1)(2u+V+2).
\]
A genuine 3 in gap 1 is after 5 and adds a shared slot, with positive divided score \((V+1)(2u+V+2)\); a later 3 contributes \(V(2u+V+1)>0\), irrespective of the change of its private-after slot count. Dropping those late positions does not undercount any debt.

We have \(u+v+t\le4\) and \(W\le7-u-v-t\). Substitution of the latter upper bound only lowers \(F\). It gives a quadratic in \(V\) of positive quadratic coefficient \(5+3u+3v\). The first increments in \(t\) when admissible, for \((u,v)=(1,1),(1,2),(2,1)\), are respectively 25, 83, 53. Subsequent increments are no smaller. For typical \(t=0\) and the pairs \((1,1),(1,2),(1,3),(2,1),(2,2),(3,1)\), the resulting lower bounds are \(-4,105,308,40,201,108\). Therefore a deficit can occur only at \(u=v=1,t=0,W=5,e=4\), with both actual 4 and 7 in gaps 2 through 4. Indeed at \(u=v=1,t=0\) the exact formula is \(76-16W\).

At fixed real exterior word and fixed actual slot of 7, this debt of four has at most three sources (the possible gaps 2 through 4 of 4, keeping \(4<7\)). Move actual 4 into gap 0, after the latest 012 and before actual 5. This realizes \(u=2,v=1,t=0,W=4\) with margin 40, in the same genuine exterior-and-7 class. No caps or predecessor relations are lost. This sole donor covers all at most 12 units of local debt, and its fixed 7 slot identifies the class uniquely. All-earlies \(475,457,547\) are untouched; their true early scores \(220-28e,\ 333-33e,\ 436-32e\) sum to \(989-93e\ge617\).

This retires 69 more formal roof shapes: three choices of \(e=2,3,4\), and for each 21 choices of \(0\le a\le c\le5\) at \(h=0\) plus two \(h>0\) shapes with \(a=c=0\) by the actual width gate. Of the old 620 shapes, 299 still depend on the historical sign verifier (this appendix does not treat \(d=1,b=1\)). The reference remains mixed.
