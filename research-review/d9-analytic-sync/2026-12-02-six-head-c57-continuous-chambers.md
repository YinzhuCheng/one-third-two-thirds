# Two weighted witnesses on the C57 six-mark core

Exact original six-mark ideal C=(0,0,1,1,5,7) on a,b,x,y,z,w = 0..5. Fix every actual original exterior word, then split further by the true positions/order of all omitted native marks, obtaining a projected exterior E. Since C is an ideal, literal completions enumerate exactly the original linear extensions, with no uniform redraw. Δ≤9. Require that the first actual projected outsider contains at least one of the ideals m=9 (a,y), 21 (a,x,z), 39 (a,b,x,w) in its marked predecessor mask; empty E has all caps zero. If so, all marks in some such m have zero true cap. All real comparisons among E are already fixed.

Two alternate banks: for core projection of reference W=012345 use B1=3[2<1]+[3<2]+[5<4]; for W=012354 use B2=6[2<1]+4[3<2]+2[5<3]+[4<5]. Signed count per word is 3 times achieved weight minus total bank weight. The events are incomparable and backward under their respective W, with fixed coefficients in every E. They need not be the original source banks. No claim about the actual probability of any particular pair without the common strict reference contradiction.

**Universal chamber bound.** For a core extension w and true horizon h, a completion is a weakly increasing list of integer ranks in E capped coordinatewise by h. Let u_i=1+min_{j≥i}h_{w_j}, so slots are in [1,u_i] (u sorted). Prefix mass f_j satisfies f_0=1, f_j=Σ_{i=1}^j (−1)^{j−i} binom(u_i,j−i+1) f_{i−1}: inclusion–exclusion on descents of the independent slots, a connected block of r violating inequalities is strictly descending and has binom(u_i,r) choices since its smallest ceiling is at the first slot. This correctly preserves same-gap literal permutations. Its degree on a fixed weak ordering chamber of the h's is at most d=6−|m|: the entire prefix through the last member of m is forced to gap zero, as follows by suffix-min convention; the remaining ≤d slots each have linear ceiling and the same composition formula. Extend this polynomial to continuous h, with zero cap frozen on m. Positive weighted sums use the original total, not a uniform mixture over E.

A retained i has at most H_i=9−d_C(i) exterior-before-first-successor. Extend the feasible domain to 0≤h_i≤U=max_{i notin m}H_i (uniform upper bound) on each sorted chamber compatible with i<j implying h_i≤h_j. Its vertices set a suffix of the ordered coordinates to U and the preceding coordinates to zero, no cutoff grid. Polarizing the signed polynomial to total degree d gives a standard simplex Bernstein coefficient for each multiset (v_1,…,v_d) of vertices: b=Σ_{nonempty J⊆[d]} (−1)^{d−|J|}|J|^d S(mean_{j∈J}v_j)/d!. This is just polarization after homogenizing to degree d and setting homogenizing variable 1. Convex-hull property holds throughout the continuous simplex. The exact minima, given as (mask, U, number coefficients across the justified chambers, min B1, min B2): (9,7,350,39,31), (21,7,60,18,66), (39,6,12,39,12). Thus B1 always ≥18, B2 always ≥12. Domain is ≤5 full-dimensional order chambers per mask; no pointwise signs of true, integer, or relaxed horizon grid contribute to proof. Code is fixed structural polarization in Python standard library:
```python
import itertools
from fractions import Fraction as F
from math import comb,factorial
from functools import lru_cache
q=(0,0,1,1,5,7); n=len(q)
W=[w for w in itertools.permutations(range(n)) if all(not(q[j]>>i&1) or w.index(i)<w.index(j) for j in range(n) for i in range(n))]
E1=((2,1,3),(3,2,1),(5,4,1))
E2=((2,1,6),(3,2,4),(5,3,2),(4,5,1))
S=[[sum(k*(3*(w.index(i)<w.index(j))-1) for i,j,k in z) for w in W] for z in (E1,E2)]
def inc(i): return sum(not (q[max(i,j)]>>min(i,j)&1) for j in range(n) if i!=j)
@lru_cache(None)
def vals(h):
 t=tuple(v+1 for v in h)
 C={v:[F(1)] for v in t}
 for v,c in C.items():
  for r in range(1,7): c.append(c[-1]*(v+1-r)/r)
 out=[0,0]
 for ix,w in enumerate(W):
  u=[min(t[i] for i in w[k:]) for k in range(n)]
  f=[1]
  for j in range(1,n+1):f.append(sum((-1)**(j-i)*C[u[i-1]][j-i+1]*f[i-1] for i in range(1,j+1)))
  for z in range(2):out[z]+=f[-1]*S[z][ix]
 return tuple(out)
def verifier(m):
 free=[i for i in range(n) if not m>>i&1]; d=len(free)
 U=max(9-inc(i) for i in free); out=[None,None]; size=0
 for w in itertools.permutations(free):
  if any(q[j]>>i&1 and w.index(i)>w.index(j) for i in free for j in free):continue
  V=[[U*int(j in w[k:]) for j in range(n)] for k in range(d+1)]
  for A in itertools.combinations_with_replacement(range(d+1),d):
   s=[F(0),F(0)]
   for mask in range(1,1<<d):
    ids=[j for j in range(d) if mask>>j&1];k=len(ids)
    p=tuple(F(sum(V[A[j]][l] for j in ids),k) for l in range(n))
    t=vals(p)
    for z in range(2):s[z]+=(-1)**(d-k)*k**d*t[z]
   for z in range(2):
    v=s[z]/factorial(d);out[z]=v if out[z] is None else min(out[z],v)
   size+=1
 return U,size,out
for m in (9,21,39):print(m,verifier(m))
```


## Native coverage

The original canonical stage-zero pivot is 3. When the projected-first letter is an omitted mark, its native predecessor set contains no omitted mark; the first permitted set must contain 9, 21 or 39. When it is a genuine original outsider, the absence of an omitted predecessor means that its original mask is unchanged. If it requires 3, it contains 9; otherwise its native numeric lower threshold applies on that six-bit ideal. Both guards are checked in the original labeling.

This yields 173 distinct original-reference exclusions: 72 with restricted reference 012345 and the first fixed bank, and 101 with restricted reference 012354 and the second. The count is of original rows, not distinct posets, and neither bank is asserted to be the corresponding original scoring rule. SHA-256 of the sorted row key list (one complete digest per line, LF-ended) is bf9a62812f9f697bb2379d574f6162b62e9e8a2126af5ff2846af183cd38e7fa. The remaining cases not satisfying the release guard receive no coverage from this result.
