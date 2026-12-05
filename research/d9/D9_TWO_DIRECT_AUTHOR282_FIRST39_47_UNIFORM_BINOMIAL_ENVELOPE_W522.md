# Exact first 39 and 47: one analytic binomial envelope

The favorable-clock regime already has a direct combinatorial proof. For the adverse regime, this note replaces the 184 endpoint sign checks with a single uniform inequality. It retains exact original orders and weights. The only arithmetic is fixed insertion-pattern coefficients; it does not rely on a sign table for varying exterior parameters.

Keep the original Q=(0,0,1,1,7,7,23,23,39,119), raw −7+9[4<3]+12[6<7], degree nine, true marked ideal, outsiders above roots 0,1, and a fixed genuine base and exterior order. Use the [published adverse-clock notation and endpoint lemma](https://github.com/YinzhuCheng/one-third-two-thirds/blob/4ebf932470c58a64ced3c6c4671a0bec7cc8b370/research/d9/D9_TWO_DIRECT_AUTHOR282_FIRST39_47_TWO_CLOCK_ENDPOINT_REPLACEMENT_W522.md). Delete 3,4,6,7,9. The old rank of the first true tester of 3 is b∈{2,3,4}, relative to just after the three roots. The true gap bounds for 4,7,6,9 are c,d,n,t, respectively, and m=3−rank(0)∈{1,2}. The already verified endpoint reduction permits c=b−1 or d and (n,t) among (d+1,d+1),(d+1,8),(7,7),(7,8). Set d₀=max(2,b−1), x=d−d₀. Physical 0≤x≤4.

For each fixed choice of b, c endpoint, (n,t) endpoint and m, the original score is exactly a polynomial in d of degree at most four. Split the nonnegative gaps in ascending order into literal gaps 0,…,b−1, one block b,…,d of size r=d−b+1, the literal gap d+1, one block d+2,…,7 of size s=6−d, and the literal gap 8. In a genuine insertion tuple (j,k,l,z) for 4,6,7,9, retain the equality pattern and the order of distinct gaps inside each of the two blocks. If the tuple uses i distinct gaps in the first block and v in the second, its multiplicity is binom(r,i)binom(s,v). Within each pattern, actual tie orders, the indicators for being before b, and the available original restores of 3 are fixed. The term b−j occurs only at a literal early j. All sign coefficients thus come from a fixed collection of four-mark patterns, independent of the allowed real exterior length or d.

Write the polynomial as Σ a_i binom(x,i). Across the two c endpoints, four (n,t) endpoints and two m values, the componentwise minima for a₀,…,a₄ are

- b=2 gives (923,1115,406,−120,−124).
- b=3 gives (2822,2469,676,−216,−155).
- b=4 gives (7870,5246,1072,−336,−186).

There is no need to check signs at individually allowed values of d. For 0≤x≤4, binom(x,3)≤(2/3)binom(x,2) and binom(x,4)≤(1/6)binom(x,2). Therefore every endpoint polynomial is bounded below by the common positive expression 923+1115x+151 binom(x,2), using 406−(2/3)336−186/6=151. The published endpoint reduction transfers +923 to the original parameters, and the published favorable-clock sign proof handles the other regime. Both proofs preserve actual labeled tie orders and original weight. This is a coefficient calculation for a fixed insertion rule, with one analytic inequality for all d.

**Reproduce the fixed coefficients.** Use prototype ranges 0,…,b−1, M₁…M₄, L, T₁…T₄, U in this fixed order. L stands for d+1 and U for 8. Use d̂=M₄, ĉ=b−1 or M₄, n̂=L or T₄, and t̂=L, T₄ or U as dictated by the four endpoint pairs. For the tuples 0≤j≤ĉ, j≤k≤n̂, j≤l≤d̂, max(1,k)≤z≤t̂, retain only patterns whose used M indices and used T indices are each initial segments. Each pattern goes in component C[i,v], where i and v count its distinct M and T labels. Set (P,G)=(1,0) when k>l. When k<l set P=G=1+[z=l]. At k=l set (P,G)=(3,2) if z=k and (2,1) otherwise. Let p=[k<b]+[l<b]+[z<b]. Add the published exact original signed weight
(12G−7P)(b+m+[j<b]+p)+9P[j<b](b−j+p)
to C[i,v]. Now evaluate the polynomial Σ C[i,v] binom(d−b+1,i)binom(6−d,v) algebraically at d=d₀,…,d₀+4 and take its successive forward differences at d₀ as (a₀,…,a₄). At b=4 the fifth algebraic argument lies outside the physical range. Treat the binomial expressions there as polynomials, not physical counts. Equivalently expand in the binomial basis symbolically. This is coefficient extraction, with no signs taken at interpolation points. The fixed coefficient vectors were independently reproduced. A separate direct original ordinal-gap summation agreed on all 184 formerly relevant endpoint values; the agreement is diagnostic, not a step of the new sign proof.

## Current complete-node grade

The original 40 leading masks of node 282 remain covered. The two masks 39 and 47 are now analytic, giving 36 analytic and four finite (3,7,11,15), using the fixed-moment convention (fixed insertion coefficients are permitted; parameter-profile sign checks are not). No new original-source row or global D9 tally change.

### Coefficient replay (not a sign check)

```python
from itertools import product
from collections import Counter
from math import prod, factorial

def choose(n,k):
    return prod(n-j for j in range(k)) // factorial(k)

def coef(b,c_mode,endpoint,m):
    mid = set(range(b,b+4))
    L = b+4
    tail = set(range(L+1,L+5))
    T, U = L+4, L+5
    c = [b-1,b+3][c_mode]
    n,t = [(L,L),(L,U),(T,T),(T,U)][endpoint]
    C = Counter()
    for j in range(c+1):
        for k in range(j,n+1):
            for l in range(j,b+4):
                for z in range(max(1,k),t+1):
                    used = {j,k,l,z}
                    i,v = len(used & mid),len(used & tail)
                    if (used & mid != set(range(b,b+i))
                            or used & tail != set(range(L+1,L+1+v))):
                        continue
                    if k>l: P,G=1,0
                    elif k<l: P=G=1+int(z==l)
                    else: P,G=(3,2) if z==k else (2,1)
                    q=sum(g<b for g in (k,l,z))
                    C[i,v]+=(12*G-7*P)*(b+m+(j<b)+q)+9*P*(j<b)*(b-j+q)
    d0=max(2,b-1)
    p=[sum(a*choose(d-b+1,i)*choose(6-d,v)
           for (i,v),a in C.items()) for d in range(d0,d0+5)]
    a=[]
    while p:
        a.append(p[0]); p=[y-x for x,y in zip(p,p[1:])]
    return a

for b in (2,3,4):
    rows=[coef(b,c,e,m) for c,e,m in product(range(2),range(4),(1,2))]
    print(b,[min(col) for col in zip(*rows)])
```
