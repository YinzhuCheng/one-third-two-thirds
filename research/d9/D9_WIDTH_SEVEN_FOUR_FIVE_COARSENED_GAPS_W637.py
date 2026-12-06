#!/usr/bin/env python3
"""D9 width seven: a coarsened occupancy certificate for q133/q223.

Types: 20,30,01,02,03,11,12,21. Exactly four or five mixed
marks, with at least one pure mark on each side. Gap numbering starts
at 0, and the three genuine q133 tapes are LLLUUU, LLULUU, LULLUU.
The q223 conclusion follows by reversing every word and the reference.

Freeze the assigned sets in the merged consecutive regions and in
the other gaps. A merge is made only if all its assigned labels can
use every gap in the region. The triggers below depend on obstructing
pure marks which never move in a selected region, so the partition is
invariant under refinement. Each fixed concatenated order of s labels
has exactly binom(s+r-1,r-1) refinements into r gaps. Therefore every
within-region comparison averages to one half while between-region
comparisons are determined, without changing any extension weight.

For the ordered region numbers along one fixed reference, let j be
the number of descents. Twice the expected backward vote is 2*j
plus the number of equal neighboring regions. Split at descents:
each region of size v contributes at least max(v-j-1,0) equal
neighbors. The minimum of 2*j+sum(max(v-j-1,0)) is
7-K-[T=3], where K is the number of nonempty regions and T the
number containing at least two labels. Indeed increasing j from 0
to 1 changes the bound by 2-T; every later increment is nonnegative.

Underlying separated bound: BP(S)>109/50, inherited, not proved here.
Positive integer margins below give BP(original)>201/100 on every
fixed reference. This is a finite aggregate certificate, not a
pure proof or a reference-permutation search. No input data required.
"""
from collections import defaultdict
from itertools import product

GAPS = (
    ("123","0123","34","345","3456","234","2345","1234"),
    ("12","012","4","45","456","234","2345","1234"),
    ("1","01","4","45","456","34","345","1234"),
)
GAPS = tuple(tuple(tuple(map(int, x)) for x in row) for row in GAPS)

def count(types, tape):
    occ = [0]*7
    total = score2 = raw2 = 0
    def lower(regions):
        K = sum(v>0 for v in regions)
        T = sum(v>1 for v in regions)
        return 7-K-(T==3)
    def add(i, weight, blocked_l, blocked_u):
        nonlocal total, score2, raw2
        if i == 7:
            total += weight
            if tape == 0:
                return
            regions = occ[:]
            if not blocked_l:
                src,dst = (2,3) if tape==1 else (1,2)
                regions[dst] += regions[src]
                regions[src] = 0
            if not blocked_u:
                regions[3] += regions[4]
                regions[4] = 0
            score2 += weight*lower(regions)
            raw2 += weight*lower(occ)
            return
        t = types[i]
        for gap in GAPS[tape][t]:
            occ[gap] += 1
            add(i+1,weight*occ[gap],
                blocked_l or (t<2 and gap == (2 if tape==1 else 1)),
                blocked_u or (2<=t<=4 and gap==4))
            occ[gap] -= 1
    add(0,1,False,False)
    return total,score2,raw2

def compositions(n,k):
    if k==1:
        yield (n,)
        return
    for v in range(n+1):
        for rest in compositions(n-v,k-1):
            yield (v,)+rest

def main():
    margins = defaultdict(list)
    for n_mixed in (4,5):
        for ax,mix in product(compositions(7-n_mixed,5),compositions(n_mixed,3)):
            n_lower = sum(ax[:2])
            if n_lower==0 or sum(ax[2:])==0:
                continue
            types = tuple(i for i,n in enumerate(ax+mix) for _ in range(n))
            (S,_,_),(A,a,ra),(B,b,rb) = (count(types,j) for j in range(3))
            g = (n_mixed,n_lower)
            m=17*S-201*(A+B)
            margins[g].append((m+50*(a+b),m+50*(ra+rb)))
    expected={(4,1):(180,199248,3),(4,2):(135,1115288,0),(5,1):(126,1622232,8)}
    for k,v in margins.items():
        result=(len(v),min(x for x,_ in v),sum(y<=0 for _,y in v))
        assert result==expected[k], (k,result)
        print(k,result)

def check_homogeneous_triples():
    # Companion check: only D11^3 and D21^3 in q133, and their exact duals.
    # Use raw occupancy on both crossings, not the merged value.
    for t, want in ((5,927360),(7,69408)):
        margins = []
        for axes in compositions(4,5):
            if not sum(axes[:2]) or not sum(axes[2:]):
                continue
            marks = tuple(i for i,k in enumerate(axes) for _ in range(k))+(t,)*3
            (S,_,_),(A,_,a),(B,_,b) = (count(marks,j) for j in range(3))
            margins.append(17*S-201*(A+B)+50*(a+b))
        assert len(margins)==50 and min(margins)==want
        print("triple",t,len(margins),min(margins))

if __name__ == "__main__":
    main()
    check_homogeneous_triples()
