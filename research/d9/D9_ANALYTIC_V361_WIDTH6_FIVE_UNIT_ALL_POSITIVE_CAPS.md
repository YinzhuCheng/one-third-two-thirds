# V361: complete positive-upper-cap family with five unit lower windows

Let P have width six and maximum incomparable degree at most nine, with a fixed actual maximum antichain A. Fix an actual jointly attainable order of each exterior side L/U. The six original marked labels comprise an ordinary mark A0 with lower cutoff zero, and five marks with unit lower windows and positive upper caps. All caps below use actual exterior ranks, not artificially padded labels. Preserve every original extension in this block. Fix any one literal reference of the six marked labels and sum its five backward adjacent probabilities.

Each of the five special marks already has the five other marks and the true last lower X incomparable, so its positive upper cap is at most 3. The true first upper y0 has at least one original marked predecessor; all five special marks miss it, so its marked predecessor must be A0. Thus X<A0<y0. Any earlier actual L labels necessarily precede all marks and all actual U in the block. Later upper labels after the maximal true cap are above all retained labels. Remove only these actual forced prefix/suffix positions. If any two special marks have cap3 in this one actual block, each has exactly the same nine incomparable places except for swapping the two mark names: five marked peers, X, and y0,y1,y2. Every other lower point precedes both and every other upper point follows both in P. The two points are true original twins, and the pair balances in P itself.

With at most one cap3, all possibilities are:
- All five caps one. Before the genuine y1, if it exists, the retained order is a shuffle of X<A0<y0 and five free labelled specials. If y1 does not exist the shuffle is unchanged. Reverse the shuffle and exchange X,y0: all comparisons between marked labels are fair. The original five-edge sum is 5/2.
- No cap3 and k cap2, k=1,…,5. Use the constant true joint insertion count in V360; the exact minimum is 2+(9−k)/(2(10−k)).
- One cap3 and no cap2. The V360 single free cap3 proof gives exact 12/5.
- One cap3 D and r cap2 labels F (r=1,…,4), with f=4−r cap1 labels. Put b=f+5=9−r; the old base word is a shuffle of X<A0<y0 with f free labelled cap1 marks, followed by fixed true y1,y2. The r labelled cap2 marks must be inserted before y2. Every base word admits b(b+1)…(b+r−1) ordered joint insertions, followed by ten choices for inserting D. The count is constant, so the original base law is uniform. Marked old labels have mean base rank (8−r)/2 by reversing only the shuffle and swapping X,y0.

For the last case, a named F has uniform marginal over the b old eligible gaps because fixing it at any one gap leaves constant true joint multiplicity for the other F. An old marked label of true base rank j precedes D unless D is placed within the first j+number-of-F-before-it slots. Hence P(F<old)=p=(8−r)/(2b) and P(D<old)=9p/10. Among the b+r−1 positions before y2 after the cap2 insertions, a particular F has mean position (b+r)/2=9/2 by reversal of the F gap pattern in the prefix that precedes y2, independent of the literal old order preserved. Thus P(D<F)=9/20. Comparisons among any two F and among old marked labels are fair. Relative to the old type, take centered backward edge potentials g(old)=0, g(F)=p−1/2, g(D)=9p/10−1/2. The only residual is from F to D: 9/20−1/2−(g(D)−g(F))=−1/(20b), and opposite orientation changes its sign. In a literal path through each label once there is only one D; if both neighboring edges involve F, the two residuals cancel. Otherwise there is at most one negative residual. The worst endpoint potential is g(D)−g(old). Both minima are attained together, starting at an old marked label and ending in F,D. The exact five-edge minimum is 2+(71−9r)/(20b): 191/80, 333/140, 71/30, 47/20.

Therefore every such real block either forces a genuine original twin or satisfies the same fixed-literal-reference lower bound 47/20 without a pointwise sign table. If all actual jointly attainable blocks lie in this geometry, the original parent has a balanced pair: a true twin in any block suffices globally; otherwise a putative strict majority reference is transitive (a directed triangle cannot exceed two forward hits per extension), and all five backwards probabilities would be <1/3. Summing the uniform block inequality using the actual integer masses contradicts this. If other attainable geometries remain, the theorem is only a scoped block contribution. This is not a full pure proof for width-six D9.

Across the 21 sorted positive-cap multisets, 10 have at least two cap3 marks and give original twins; the remaining 11 are signed by the four analytical branches above. The bundled independent labelled ideal-DP checks the exact small-block constants without being a step needed in the paper proof. No certificate row count changes.


## Exact small-block replay

```python
"""Exact labelled linear-extension sanity checks; not the general paper proof."""
from itertools import permutations
from math import factorial, prod
from fractions import Fraction
from functools import lru_cache

def moments(cap):
    # Marks 0..4 all miss X; A=5, X=6; y0,... genuine follow A.
    p=[0]*7+[(1<<5)|(1<<6)|sum(1<<i for i,j in enumerate(cap) if j<=k)|sum(1<<(7+i) for i in range(k)) for k in range(max(cap))]
    p[5]=1<<6
    n=len(p); m=(1<<n)-1
    @lru_cache(None)
    def tail(s):
        return 1 if s==m else sum(tail(s|1<<i) for i,r in enumerate(p) if not s>>i&1 and r&s==r)
    N=tail(0); F={0:1}; H=[[0]*6 for i in range(6)]
    for s in range(m):
        if s not in F:continue
        for j,r in enumerate(p):
            if s>>j&1 or r&s!=r:continue
            t=s|1<<j
            F[t]=F.get(t,0)+F[s]
            if j<6:
                for i in range(6):
                    if s>>i&1:H[i][j]+=F[s]*tail(t)
    assert F[m]==N and all(H[i][j]+H[j][i]==N for i in range(6) for j in range(i))
    z=min(sum(H[j][i] for i,j in zip(w,w[1:])) for w in permutations(range(6)))
    return N,Fraction(z,N),H

for q in (2,3):
    for k in range(1,6):
        f=5-k; a=8-k+q; cap=[1]*f+[q]*k
        N,z,H=moments(cap)
        assert N==factorial(f+3)//6*prod(range(a,a+k))
        assert z==2+Fraction(9-k,2*a)
        print(q,k,N,str(z))
N,z,H=moments([1,1,1,2,3])
assert (N,z)==(9600,Fraction(191,80))
assert all(Fraction(H[3][i],N)==Fraction(7,16) and Fraction(H[4][i],N)==Fraction(63,160) for i in (0,1,2,5))
assert Fraction(H[4][3],N)==Fraction(9,20)
print("mixed",N,str(z))

N,z,H=moments([1]*5)
assert (N,z)==(6720,Fraction(5,2))
for r in range(1,5):
    f=4-r;b=9-r
    cap=[1]*f+[2]*r+[3]
    N,z,H=moments(cap)
    g=Fraction(8-r,2*b)
    old=list(range(f))+[5]
    assert all(Fraction(H[C][i],N)==g for C in range(f,4) for i in old)
    assert all(Fraction(H[4][i],N)==Fraction(9,10)*g for i in old)
    assert all(Fraction(H[4][C],N)==Fraction(9,20) for C in range(f,4))
    assert N==factorial(f+3)//6*prod(range(b,b+r))*10
    assert z==2+Fraction(71-9*r,20*b)
    print("one cap3",r,N,str(z))
```
