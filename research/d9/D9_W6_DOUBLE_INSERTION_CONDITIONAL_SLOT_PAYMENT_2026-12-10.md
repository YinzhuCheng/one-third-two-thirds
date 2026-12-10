# Width six: exact four-class payment on the 31–21–12–13 double insertion

Fix the path 40→31→21→12→13→04 and weights (5,6,6,6,5). All scores retain the full six true window factors. The common-core formula is in [double insertion](D9_W6_DOUBLE_INSERTION_SHARED_CORE_2026-12-10.md). This note verifies the external joint slot-moment proof, without relying on the previous numerical check of each cutoff.

## Factorized joint balance
Let a,j,k,b be the lengths of 31,21,12,13; u and v those of the first and last windows; h=L2−L1, s=U4−U3, c=(U2−L3)+. Write x,y for the two actual exterior-neighbor overlap lengths. At fixed common-core data the left shell contributes (T,H,D,E)=E_shell(uaj,uhj,j x²,ua), the right its reflected counterpart, and S=10T+18H−15D. The joint balance is
```
G = −T S' − S T' + 18c² E E'.
```
The common-core benefit appears exactly once. The shell factorization is after conditioning on the actual within-core placements. Each real cut admits or excludes an entire outer order, not a subset of its simplex; summing conditional shell moments before taking each admitted order's negative part is therefore valid. Homogeneous simplex integrals at the 14! scale are computed via independent unit-rate exponential gaps.

The three outside slots and the inside slot have the following E,t=T−cE,H,D:
```
0: c+2,     c+3,      c+1,          0
1: 2c+7,    2c+9,     5c+5,         2c+2
2: 3c+11,   7c+33,    4c+9,         6c+18
in: (z+3)c+2z+8, (z+4)c+3z+15, (z+4)c+z+5, (z²+4z+6)c+z²+6z+12
```
Here z=U1−L3 for an in-core U1. This table follows by expanding the actual shell gaps; e.g. outside slot 2 gives u=g1+g2+g3,h=g2,j=c+g3+g4,a=j+h,x=g2+g3. Each monomial uses E(g^m)=m!.

## Signs and exact partition totals
For an outside slot, write affine coefficients as t0,t1, etc. Then d0≤(2/3)t0, d1≤t1≤2h1, e1≤h1. Hence S≥9cE and T≥cE, so G≤0 if both outer points are outside the core. Sum each slot column first: (E,t,H,D)=(6c+20,10c+45,10c+15,8c+20). The no-core case has an extra independent empty gap with unit mass and c=0, total debt 37800. In a nonempty core with no additional core point, c is exponential; loss polynomial 72c⁴+3600c³+24840c²+57600c+37800 integrates to 168408.

With one outer point inside the core, c has Gamma shape 2 and z|c is uniform. Expansion of the same G gives
```
I=−1146t0−3852t1−180e0+852e1−1458h0−5022h1+1215d0+4185d1.
```
Each outside slot has I≤−336t0−180e0−1458h0−3504h1≤0 using the same coefficient relations. The three-slot sum gives −102888 **including** +852e1. The two choices of inside point give total debt 205776.

If both outer points are in the core and ordered U1<L4 (the only nonseparated case), the two in-core distances z,w satisfy z+w≤c. The conditional simplex moment is 2i!j!c^(i+j)/(i+j+2)!; c has Gamma shape 3. Thus
```
G(c)=(5/6)c⁶+18c⁵+61c⁴−335c³−2328c²−4200c−1800.
```
The terms of degrees ≤5 integrate to +4884; adding the top term gives +21684. This order owes nothing. The other within-core order is the fully separated case.

The group moment proof recovers the exact full collection of negative-order balances 37800+168408+205776=411984, rather than only the rounded bound 423000, because each outside-slot configuration is nonpositive after the stated joint moments. The existing separated reserve 459096 therefore gives 47112 for any legal cut. The grouped proof was independently checked against the same true shell moments and complete-rank balances. It is a fixed named candidate paper result, not a claimed full paper upgrade for all width six. The grouped transport is not portable merely from equality of two common intersections; the endpoint slot moments and sign constraints must also transfer.
