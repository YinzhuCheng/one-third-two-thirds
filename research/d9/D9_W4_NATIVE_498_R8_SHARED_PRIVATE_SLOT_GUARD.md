# Width four §5.1 #498 r8: shared/private true slots and base-folded guard

**Current status:** the full native r8 is now paper. The older 620-verifier below is preserved as historical evidence; the three paper replacements supersede its sign checks.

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


## Paper replacement for the complementary \(h_8=h_5=1\) line

This is the same fixed signed native reference as above. Now \(e=2,3,4\), and actual \(5\) may be early (gap 0) or in gap 1. If it is early the earlier proof's local formula applies verbatim, since \(0,1,2<5\) forces the whole real base into gap 0. The new late placements cannot be ignored or charged every time to the same early packet.

First \(h_3=0\). Fix the exact real exterior and real gaps of \(4,7\), with actual \(4<7\) if both are in one gap. Let \(B,A\) be their counts in gaps 0 and 1 respectively, and \(W=e-1+\#\{4,7\text{ in gaps }2,\ldots,e\}\). Place a late actual 5 after \(j\) of the \(A\) labels in gap 1, so the literal shared count is \(v=A+1-j\). The directed term with \([5<3]\) is zero when \(h_3=0\) and 5 late.

* When \(B=0\) and \(g_1=g_2=0\), the private-before count is \(u=j+2\), including the actual first exterior separator. The five early slots of 3 before the latest base label, plus the three after it which add one to \(u\), give late-placement score \(v(8j+19-8W)\).
* In the same \(B=0\) case, the real optional root packets \((g_1,g_2)=(0,1),(1,0),(1,1)\) have respectively \(3,2,2\) allowed early orders of 3 (including their actual base orders); the latest base is in gap 1, so now \(u=j+1\). The actual original root caps only admit or omit each entire packet. Their sum is bounded below by \(7v\min(0,j+1-W)\). This pays a genuine debt without assuming arbitrary optional packet multiplicities.
* If \(B\ge1\), both base labels are forced into gap 0 by actual \(4<7\) and the early member's true predecessors. With \(u=B+2+j\), the late-placement score is exactly \(v[5(u-W)+3(B+1)(u+1-W)]\).

Add these contributions for \(j=0,\dots,A\) to the early-5 formula for its actual placements before, among or after the early 4/7 marks. All contributions are nonincreasing in \(W\), so setting \(e=4\) conservatively bounds the real smaller values, without altering any cutoff or assignment. The following table groups only the relative actual gap positions, not roof configurations. Each entry includes all allowed early and late placements of 5 and all real base packets, with optional negative packets bounded as above.

| actual gap of 7 | actual gap of 4 | lower score |
|---|---|---:|
| 0 | 0 | 640 |
| 1 | 0, 1 | 310, 14 |
| 2 through 4 | 0, 1, 2 through actual gap of 7 | 140, \(-66\), \(-53\) respectively |
| 5 | 0 | at least 140 |
| 5 | 1, 2 through 4, 5 | \(-22\), \(-26\), 9 respectively (conservative) |

For instance, with both marks in gap 1, the compulsory early score is 68 and the three late positions have lower scores \(-57,-8,11\), giving 14. If both are in gaps 2 through 4, \(W=5\) at \(e=4\), so the early score is \(-4\) and the late lower score \(-49\). The other rows are immediate substitutions of the actual \(A,B,W,j\), with \(j\) following the same literal order of 4 and 7.

Pay by fixing the actual slot of 7 and the same true exterior. If 7 is at gap \(2,3,4\), the genuine 4-at-gap-0 family supplies at least 140 just once for all sources with this same 7 slot. Remaining debts in these three classes are at most \(0,32,85\). If 7 is at gap 5, the same donor pays \(22+3\cdot26\le140\). Moving actual 4 early in that same stem is legal; both base cutoffs are upper cutoffs, so the actual all-early base exists. Same-gap orders of 4,7 follow the fixed comparison. The donor's actual 7 slot and exterior distinguish all donor blocks. The all-early 4,7 block has not been spent, and it contributes at least 640. Thus the total is at least \(640-32-85=523\).

For \(h_3>0\) the original width-four gate gives \(h_7=0\), so 4 and 7 are both early. The preceding all-early group remains available. An extra late 3 before a late 5 then has \(u\ge4>W\) and so adds a positive term; a late 3 after 5 adds the positive \(v(2u+v+1)\). This completes the actual domain without a cutoff scan.

The complementary \(h_8=h_5=1\) line has another 69 shapes by the same native shape count as the preceding line. The active mixed residue is now 230 old roof shapes, all at \(h_8=2,3\).


## Paper replacement for all remaining \(d=2,3\)

This final step retains the same true exterior word, actual \(4<7,5<8\), original score and source reference. It uses no old 620-sign check.

Fix actual gaps \(f=g_4\le g=g_7\), with their required named order on a tie. Let \(C(i,j)\) count the actual two marks in gaps \(i,\ldots,j\), zero for an empty interval. Write \(B=C(0,0)\), \(W=e-d+C(d+1,e)\). First take \(h_3=0\). For early 5, when \(j\) of the \(B\) marks precede it, put \(u=j+1,\ v=B+1-j,\ V=v+d+C(1,d)\). As above 012 are all early; summing their true three orders and all early insertions of 3 gives the score
\[
 5V(u-W)+3uV(u+1-W)+3v(V+1)(2u+V+2).
\]

For 5 in a real gap \(q\ge1\), with \(j\) of the actual \(C(q,q)\) marks in that gap before it, put
\[
 V=d-q+1+C(q,q)-j+C(q+1,d),\qquad U=q+1+C(0,q-1)+j.
\]
The compulsory base with both 1,2 early contributes
\[
 V[5(U-W)+3(B+1)(U+1-W)].
\]
For an optional base whose largest late base gap is \(r\), actual predecessors force \(1\le r\le\min(q,f)\). Its private-before count is \(q-r+1+C(r,q-1)+j\), and the 3 restored in gap 0 cannot increase that count. There are at most \(2r+5\) earlier-order choices at a given \(r\) before imposing actual cutoffs: \(2+3\) for a single late label according to its real identity, 2 for both at \(r\), and \(2(r-1)\) for distinct positive gaps. This counts real base orders including the orders tied in their actual gaps. A true cutoff can omit a packet, so the optional contribution is bounded below by
\[
 \sum_{r=1}^{\min(q,f)} (2r+5)V
    \min\{0,\ q-r+1+C(r,q-1)+j-W\}.
\]
This expression is used for the actual \(q=1,\ldots,b\), keeping its entire initial prefix. The fixed exterior and actual positions of 4,7 are unchanged throughout. Each contribution is nonincreasing in \(W\), so \(e=4\) is a safe bound only inside \(W\).

If \(W\le2\), the terms with \(q\ge2\) are nonnegative: the compulsory \(U\ge q+1\) beats the only possible optional deficit at \(r=q,j=0,C(q,q-1)=0\). Explicitly the compulsory coefficient is at least \(5(q-1)+3q\), and the optional subtraction is at most \(2q+5\); their difference is \(6q-10\ge2\). The only potentially losing \(q=1\) slot can owe \(4V\). For \(d=2,g\le2\) and for \(d=3,W\le2\), this is at most 16 (for (d=3), a negative slot requires (W=2) and hence one mark at gap 4; if \(j>0\) or some 4/7 mark is earlier the optional term is zero or the compulsory term already pays it). Early 5 has a positive block of at least \( -5V+3(V+1)(V+4)\ge69\), since \(V\ge3\). Thus these whole groups are strictly positive.

For \(d=2\) the remaining groups use the following small **actual gap order** table. The entries are lower bounds for every allowed \(b\); they are obtained by adding early 5 and the indicated actual two possible late-\(q\) packets, keeping the smaller of the initial-prefix sums. No native roof shape or path is traversed.

| gap of actual 7 | actual 4 gap classes | lower score by class |
|---|---|---|
| 3 or 4 | \(0,1,2,3,\ldots,g\) (last range one class) | \(281,3,-31,-93\) |
| 5 | \(0,1,2,\{3,4\},5\) | \(346,100,88,-15,61\) |

At a fixed true \(g=3,4\), the legal block \(f=0\) pays the other actual packets' total possible debt \(31+2\cdot93=217<281\). For \(g=5\) the same legal block pays at most \(2\cdot15\). The supplier is indexed by the fixed 7 slot and actual exterior, never used again. These donors are disjoint from the entirely early 4/7 block. For \(d=3\) the only remaining \(W>2\) group is \(f=g=4\); the prefix sums for \(b=0,1,2,3\) are \(68,11,-33,-53\). Pay it by the legal \(f=0,g=4\) group (at least 473 by the same formula), again disjoint from all-early supply. Thus on every true exterior there remains a positive block after payments.

If \(h_3>0\), the actual width-four gate forces \(g_4=g_7=0\). Extra late positions of 3 can only increase an already positive private-before difference when 3 is before a late 5 (\(U\ge4>W\)); 3 after 5 gives positive \(v(2u+v+1)\) in actual local variables. This retains the same fixed score and proves the whole reference.

**Final proof grade.** This removes the remaining 230 roof shapes; the historical exact checker is retained only as diagnostics. The entire original #498 r8 is now paper. References r1 and r7 still share a finite dependency, and r10 is still mixed; no other reference or ambient width-four grade is changed.
