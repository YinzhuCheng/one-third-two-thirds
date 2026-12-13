# Two incomparable-to-u exceptions with one roof predecessor

Proposed paper theorem, no native credit. Keep the genuine seven-roof D9 saturated model, true exterior X with D(X)={a,b,v}, and its unique actual exterior incomparable Z. Z has exactly one genuine roof predecessor rho and thus D(Z)={a,b,u,v,rho}. There are two true other exterior Z-exceptions Y1,Y2, both genuinely incomparable with u. Then the original no-balanced majority reference is impossible with fixed inverse comparisons. Arbitrary actual other exterior C is permitted. If any exception is above u, this proof does not apply.

## True chain, shared upper set, original fixed directions

Each exception is genuinely incomparable with u,Z and all seven roofs (all roofs follow u) and hence saturates D9. These two exceptions must therefore be comparable. Name their actual chain X<Y1<Y2. All C are above X and Z by definition; no C can precede Y1 or Y2 since C>Z. Saturation hence forces C truly above both. No genuine exterior predecessor of Y1 other than X is possible. Thus D(Y1)={a,b,v,X}, D(Y2)={a,b,v,X,Y1}, and U(Z)=U(Y2)=C, U(Y1)=C∪{Y2}.

Reversing Z before Y1 uses at most one genuine blocker X, as D(Y1) minus D(Z)={X}, and U(Z) subset U(Y1). If X lies between, cycle the three ordered named slots Z,X,Y1 to X,Y1,Z, preserving all other names, just as in the one-exception proof. Hence the no-balanced original reference must place Y1 before Z. If the reference also places Y2 before Z, seek [Z<Y2]≥1/3. Otherwise the original reference has Y1 before Z before Y2, and both [Z<Y1] and [Y2<Z] are legitimate fixed inverse events. In that case seek their probability sum ≥2/3. We prove these two inequalities on the same genuine extension law (in fact independently of the assumed reference direction).

## Joint weighted insertion in an exact retained word

Delete a,b,u,v and X,Y1,Y2,Z, and hold a complete genuine word on H∪C. Let n be its initial actual roof run length, p≤n the actual rank of rho therein. Z uses true gap z∈[p,n]; the actual chain X,Y1,Y2 uses gaps x≤y≤w in [0,n]. Every Z order with a tied chain group is legal, with each real order counted once. Head multiplicity for k=min(x,z)≥1 is 8+3k, and base head multiplicity when x=0 is 11. At x=0 add three head orders once for each of y,w also in gap 0: each added order places u into the corresponding later gap within the actual chain at the start, or immediately after its last same-gap name before first roof. Equivalently, if j chain names use gap 0 the head multiplicity is 8+3j. This is exact because all of these chain names are incomparable with u and they otherwise require a,b,v; the next true roof requires u. There is no other early exterior head constraint.

For a fixed z and fixed x<z put t=n−z, L=z−x. The total number of real Y1/Y2/Z orders at weight W(x) is A=binom(n−x+3,2). Indeed each weak y,w assignment has one base order, with one extra for each of y,w equaling z; this includes the triple tie Z,Y1,Y2 where there are three orders. The count B for Z<Y2 is (t+1)(L+2)+binom(t+1,2): y choices when w>z, plus an additional order at y=z, and at w=z the Z<Y2 count is L+2. The count M for Y1<Z<Y2 is (L+1)(t+1): each y≤z≤w gives exactly one genuine middle order, including ties. For x=z, these counts are respectively
`A0=(t+2)^2, B0=(t+1)(t+3), M0=t+1`.
For x>z all orders have Z<Y2, none have Y1<Z<Y2; their total over all such x is binom(t+2,3) at common weight W(z). The head correction for x=0 (counted additionally to W(0)=11) adds 3(n+3) to total and 3(t+1) each to B and M: y=0 across all w, with real tie at w=z, and the one additional correction for w=0 as well.

Let δ0(z,t) be 3 N(Z<Y2)−N at fixed z, and δ1(z,t) be N−3 N(Y1<Z<Y2), the centered margin corresponding to the sum of the two fixed inverse events. Explicitly use 3B−A or A−3M in the x<z sum (weights W(x)), 3B0−A0 or A0−3M0 at x=z, and 2 binom(t+2,3) or binom(t+2,3) for x>z, respectively. Add respectively ±[9(t+1)−3(n+3)]. This gives exact genuine scores, not a sign scan.

## Elementary signs of the suffix sums

Write w0=z−1 and c_j=binom(w0,j) in the following δ expressions. Evaluating the finite x-sum just defined (ordinary power sums up through degree 3) gives
```
δ0(z,t)=85+34w0−13c2−14c3−3c4
       +t(226+146w0+46c2+6c3)+binom(t,2)(110+46w0+6c2)+binom(t,3)(22+6w0).
δ1(z,t)=14+17w0+22c2+14c3+3c4
       +t(5−35w0−28c2−6c3)+binom(t,2)(55+23w0+3c2)+binom(t,3)(11+3w0).
```

For δ0 and t≥1, w0≤5, all higher t coefficients are nonnegative, and δ0(z,1)=311+180w0+33c2−8c3−3c4≥311+180w0 (use c3≤c2, c4≤c2/2). For t=0 the expression is concave as a discrete sequence of w0 from 0 to 6, since its first difference 34−13w0−14 binom(w0,2)−3 binom(w0,3) decreases. Endpoint bound gives δ0(z,0)≥−231. Therefore a genuine suffix Q0(p,n)=Σ_{z=p}^n δ0(z,n−z) is positive if p<n, and only p=n can be negative. For n≥3, the sum Q0(n−1,n)+Q0(n,n)=δ0(n−1,1)+2δ0(n,0)≥491−462>0; for n=1 and n=2 all the values are positive. Thus every initial prefix sum over p is nonnegative; the paired shared rank-1/rank-2 sum is also positive.

For case 1, set w0=p−1,t=n−p, and now c_j=binom(w0,j). The genuine suffix sum is
```
Q1(p,n)=14+17w0+22c2+14c3+3c4
 +t(36+4w0+8c2+11c3+3c4)+binom(t,2)(64−4w0−14c2−3c3)
 +binom(t,3)(62+12w0)+binom(t,4)(23+3w0)+3binom(t,5).
```
One may verify this directly by subtracting Q1(p+1,n) and using Pascal, leaving exactly δ1(p,n−p); at p=n the constants agree. All coefficients are positive except possibly binom(t,2)'s coefficient. For w0≤3 that coefficient is at least 7; for w0≥5 one has t≤1 and it vanishes; at w0=4 one has t≤2, losing at most 48 against constant term 273. Thus every actual held roof/C word pays the second fixed bank.

For Q0 restore the two true roots on the same held nonroot/C word in exactly the genuine initial-slot grouping. If rho is forced gap zero by the first nonroot, p=1 except for tied order p=2, and both tied orders occur. If the other root is forced gap zero, true rho must be before first C (rho<Z<C), and its possible ranks form the initial prefix p=1,2 for the shared slot, then p=3,... up to its genuine cutoff. The initial-prefix sign just proved applies. If the first retained name is C, p≤n≤2 and both small cases pay. This proves the fixed bank in either possible remaining original reference order.

No source item is retired by this conditional proof. Remaining two-exception continuations with any genuinely u-supported Y, and one-exception u-supported cases not otherwise discharged, must be handled on their own true predecessor/upper sets.
