# Width six: moving a shallow window inside a real chord intersection

The audit concerns the fixed path 40→31→J→22→13→04, with the old five-point score still using all six windows. Independently expanding the four geometric chambers of the J=20 certificate gives nonseparated upper debts 249996,124416,50860,10776 and separated reserve 454400, so the guard is 18352 (14! scale). Independent labeled gap counting on LLULLUUU gives Z=4922, H6=49724, H5=49220, and actual balance −11356.

## Shared identity and two further instances

Write A=31, B=22 and J=[L2+r,U1+t] inside A∩B, with length x=j+t−r, where j=U1−L2, α=L2−L1, γ=U2−U1, δ=U3−U2. Let e=U1, d=U4−L3, f=1−L4 be the other three actual window lengths. Let a=α+j+γ and b=j+γ+δ. With equal weights 6 on the inserted and old chord edges the exact signed difference in the external integrand is
```
6 e d f x [ α(γ+δ)−γδ+(r+t)(δ−α) ].
```
Indeed for a subinterval J of both windows, the two signed areas for A→J and J→B are x(α+r+t−γ) and x(γ+δ−r−t); multiply by b and a respectively, then subtract x[ab−(j+γ)^2]. No changes to observer factors.

For independent reproduction let k=α(γ+δ)−γδ+(r+t)(δ−α), c=(U3−L3)_+ and
```
T=x[-38eab+15(α+j)^2 b+18(j+γ)^2 e−18 e k]
Q=T d+18c^2 e a x
P=fQ+15(U4−L4)_+^2 e a x b.
```
P is the signed balance integrand. In separation split j=ρ+q+v (L2<L3<L4<U1), then d=q+v+γ+δ+ε, f=v+γ+δ+ε+η, c=q+v+γ+δ and (U4−L4)=v+γ+δ+ε. Here ε=U4−U3 and η=1−U4. For J=10 use r=ρ, t=0, x=q+v. For J=00 use r=ρ+q,t=0,x=v. On any nonseparated positive-mass configuration for J=10, L2<L3<U1<L4, so split j=ρ+v, set r=ρ,t=0,x=v,d=v+γ+δ+ε,c=v+γ+δ, and integrate f from U1 to 1. This leaves R^2/2 with R=γ+δ+ε+η. Replace Q by its polynomial negative-coefficient envelope N(Q), preserving shared terms before extracting the envelope. Sum each monomial coefficient times the factorials of its exponents to get the 14! scale.
 
| J in the same middle position | Separated reserve | Upper debt over all nonseparation | Certified balance |
|---|---:|---:|---:|
| 00 | 223976 | 0 (forces separation) | 223976 |
| 10 | 355812 | 125088 | 230724 |
| 20 | 454400 | 436048 | 18352 |

Separate direct labeled-gap enumeration independently agrees on the three separated reserves. Physical reflection and reversing the path give reflected results. For J=11, the same comparison identity holds, but this negative-coefficient envelope, dropping the last positive overlap term, gives 507852 against 484300. Its 23552 shortfall is not a true-path counterexample. This work covers a fixed insertion position and named types only; it does not close the whole full-depth staircase or any broader residual class.

## J=11: retaining the last edge closes the former shortfall

For J=[L3,U2] the same intersection identity applies with r=L3−L2 and t=γ. In the nonseparated region L4>U1, split first into L3<U1 or U1<L3<U2, then split the interval of L4 by U2, U3, U4. This introduces four intervals in either branch, with lower endpoint max(L3,U1). In each geometric region use consecutive true gaps (including endpoint gaps) as nonnegative coordinates, build the polynomial P above, and take its negative coefficient envelope only after including 15(U4−L4)_+^2 e a x b. Sum the factorial moments of that envelope. In the first branch the four contributions are 65858, 57204, 36306, 13728; in the second, 48098, 29378, 17018, 6602. Total upper debt 274192, strictly below separated reserve 484300. The same fixed path therefore has raw balance at least 210108 in every legal cut. Independent complete labeled-gap sums match all eight signed chamber totals and the separated reserve. This is a finite geometric moment certificate, not a zero-arithmetic argument and not a statement about other insertion positions.
