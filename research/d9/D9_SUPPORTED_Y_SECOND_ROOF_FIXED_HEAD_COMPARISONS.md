# Two fixed initial comparisons when a further point requires the second roof root

**Theorem for the stated structural subfamily.** In the saturated seven-roof model, X is the actual minimal exterior not above u, Z is its sole exterior incomparable, Y is the sole further real exterior incomparable with Z, and J is the sole remaining genuine exterior incomparable with Y. Here Y is genuinely above u and has no roof predecessors. Z has exactly one genuine roof predecessor rho, one of the two true roots; write sigma for the other. J has the complete true predecessor set D(Z)∪{X,Z,sigma}, i.e. J genuinely requires the second actual root as well, with no additional nonroot roof predecessor. Every other actual exterior C is truly above both J and Y. Then the single **fixed** original score
`3[u before b]+[v before u]−4/3`
has strictly positive expectation in the full original law. Neither root orientation in the fixed reference is used; these same two inverse comparisons are sufficient. C may be arbitrarily large or have arbitrary actual internal order/other allowed predecessor constraints. This also covers the no-second-root J predecessor gate by the last observation below. It does not cover additional nonroot J predecessors, actual late J relative to a C, or Y with a nonempty roof predecessor ideal; no claim to complete native retirement.

## True roles and genuine cutoffs

In the actual initial ideal heads a,b,u,v have only a,b minimal and D(u)=D(v)={a}; all roof names follow b,u, are incomparable with v, and their two actual roots have D={a,b,u}. There are seven actual roofs H. Z truly follows rho and v as well as the retained heads, X has D(X)={a,b,v}, D(Y)={a,b,u,v,X}, and D(J)={a,b,u,v,rho,sigma,X,Z}. Thus among X,Y,Z,J themselves the real relations form X<Y, X<J, Z<J, no more. These are true strict predecessors, not inferred from a sampled first point. The original premise fixes b before u before v, so both score comparisons are fixed backwards events. A strictly positive expectation contradicts that premise under the no-balanced assumption.

Hold a true whole word on H and C after removing a,b,u,v,X,Y,Z,J. Let n be the number of real roofs before first C (all seven if C empty). Let p be the physical rank of rho in these n roofs, and b0=max(physical ranks of rho,sigma). Both are indeed before first C, since each is truly below J and J below all C. Thus 2≤n≤7 in the added-root theorem.

The heads a,b,u must precede first roof even while exterior labels are restored. v can go before the first roof, or after exactly e=1,...,n initial roofs but before first C. For e=0 there are eight true head orders. Five have U=[u<b] total 3, V=[v<u] total 1; the other three have U total 0, V total 3, precisely those where u is after both b and v. In those three only, X can use one extra gap between the later of b,v and u. The other labels Y,Z,J all require u, so this gap contains only X. For e≥1 the three genuine orders abu,aub,bau before first roof yield U total 1,V total 0 and no extra X gap. All other actual head order/rank restrictions come from these true predecessors; in particular later C are above the restored four labels and do not prune their eligible gaps.

## Exact common-gap count with two different actual lower cutoffs

Number common gaps 1,...,m where m=n−e+1. Put a0=(p−e)_+, b1=(b0−e)_+. Z may use any gap ≥a0+1, J any gap ≥b1+1. X,Y can use all these common gaps respecting their specified true relations and inequalities; additionally X can use the earlier gap in the three noted head orders only. For fixed actual J gap j and Z gap z=a0+1,...,j, the five true orders of the four marks are XY ZJ, XZ YJ, ZX YJ, XZ JY, ZX JY. Their exact weak-slot counts, retaining the internal true order even when there are several ties, are respectively
```
binom(z+1,2),  z(j−z+1),  binom(j−z+2,2),
z(m−j+1),     (j−z+1)(m−j+1).
```
The first three sum to binom(j+2,2); the last two sum to (j+1)(m−j+1). Thus the exact count with all four labels in the common gaps is
`F_e = Σ_{j=b1+1}^m (j−a0)(j+1)(m+2−j/2)`.
If X uses the one earlier gap, the free Y can tie with Z or J; even when both occupy the same gap there are three true orders of Y next to Z<J. Therefore this earlier-gap increment at e=0 is exactly
`E_0=(n+3)Σ_{j=b0+1}^{n+1}(j−p)`.
No tail multiplicities have been equated between two different retained words.

The true score margin multiplied by 3, for this fixed whole H/C word, is consequently
`S(n,p,b0)=7F_0−3E_0−3Σ_{e=1}^n F_e`.
Indeed the five early-v head orders contribute (9·3+3·1−4·5)F0=10F0; the other three (0+9−12)(F0+E0)=−3(F0+E0); any of the later-v genuine groups (9+0−12)F_e=−3F_e.

For direct elementary evaluation, regroup by the physical roof cutoff g after which J is inserted. Then S(n,p,b0)=Σ_{g=b0}^n K(n,p,g), where
```
K(n,p,g)
 =(g−p+1){ 7(g+2)(2n−g+5)/2 − 3(n+3) }
 − (3/2) Σ_{e=1}^g (g−max(e,p)+1)(g−e+2)(2n−g−e+5).
```
This expression reflects the actual parent cut p and actual second-parent cut b0 together; moving J's physical lower cutoff does not pretend that its forbidden earlier gap remains available.

## Exact symbolic sign derivation (without rank sign tables)

For forced rho first, write H_q=S(n,1,q) (q≥2; for the same cutoff q=1). Put H_{n+1}=0. In the K formula, summing the e term when p=1 gives the one physical J-gap margin
```
H_q−H_{q+1}
=q{(q+2)[(6−q)n+(5q²−40q+123)/8]−3(n+3)}.
```
For q≤5 the expression in braces is increasing in n; at n=q it is at least 8q+13 because −3q²+8q+123≥88 for 1≤q≤5. For q=6 or 7 the worst permitted n is 7, giving respectively 33 and 6. Thus all H_q are positive. The evaluation uses Σ i(i+1)=q(q+1)(q+2)/3 and Σ i²(i+1)=q(q+1)(q+2)(3q+1)/12 after putting i=q−e+1.

For forced sigma first and rho rank p≥2, write G(n,p)=S(n,p,p). The following derivation also defines G(n,1) algebraically (both lower cutoff ranks then formally equal to 1; the actual tied-root companion is H_2, not this G(n,1)). Put L=n+1−p and A=binom(L+1,2). When e≤p write t=p−e: the F_e formula gives
`F_e=5 binom(L+3,4) +(A/2)[t²+(2L+5)t]`.
Indeed put j=t+l, l=1,...,L; the constant summand is l(l+1)(L+2−l/2), and the two variable coefficients sum to A(2L+5)/2 and A/2. For e>p all lower cutoffs are zero and the remaining F_e sum to 5 binom(L+3,5). Also E0=A(n+3). Therefore
```
G(n,p) = (7−3p)·5 binom(L+3,4) −15 binom(L+3,5)
  + A{(7/2)[p²+(2L+5)p]−3(n+3)
       −(3/2)[p(p−1)(2p−1)/6+(2L+5)p(p−1)/2]} .
```
Upon collecting powers of p, this is exactly
```
12 G(n,p)/A
 =(n+3)(−3n²+23n+104)−(6n²+31n+35)p+(3n+5)p².
```
The right side is strictly decreasing in p≤n, since its derivative is at most −21n−35. Therefore possible negative G terms occur only at the end of an authentic initial p sequence. In particular G(n,2) is positive: its numerator is −3n³+2n²+123n+262, concave on 2≤n≤7 and positive at both endpoints. The shared pair H_2+G(n,2) is positive.

The complete prefix also pays. To obtain it without a rank table, let C=(n+3)(−3n²+23n+104), B=6n²+31n+35, Q=3n+5. Substitute p=n+1−L in the numerator, giving P0+P1 L+P2 L² with P0=C−B(n+1)+Q(n+1)², P1=B−2Q(n+1), P2=Q. Use LA=A+3 binom(L+1,3), L²A=A+9 binom(L+1,3)+12 binom(L+1,4) and sum over L=1,...,n−1. This yields
```
Σ_{p=2}^n G(n,p) =
[(P0+P1+P2)binom(n+1,3)+(3P1+9P2)binom(n+1,4)+12P2 binom(n+1,5)]/12.
```
Since H_2=G(n,1)−12n−24 (the one forbidden first J gap), the result after collecting terms is
```
H_2+Σ_{p=2}^n G(n,p)
 = 138 + 6(n−2)/5
 + (n−2)(7−n)(1368+924n+359n²+78n³+7n⁴)/120 >0.
```
Both extreme prefixes are positive, and G's one-sign-change property then bounds every intervening true prefix below by their smaller value.

## True root grouping on one original measure

Further suppress both roots and hold the complete word on nonroot roofs and C. Their only true strict predecessors outside that word are the restored heads; in the held word each root can be restored to an initial sequence of gaps ending before its first actual successor. If the first held word starts with a true nonroot roof, at least one true root dominates it and is forced gap 0. If first held name is C, both roots must precede it (by the true relation J<C and both true J predecessors), so both are in gap 0 and n=2. When both use gap 0 there are two actual tied permutations. Otherwise the forced root remains first and the other root's possible positions are a genuine initial consecutive sequence through the actual cutoff. Both roots precede first C, so n is constant for this held word. It follows that the shared tied pair contributes H_2+G(n,2) exactly. If rho was forced, each later added term is H_q>0. If sigma was forced, later terms are G(n,p), whose signs change at most from nonnegative to negative in p. Every authentic prefix total is at least the lesser of the two positive endpoint sums just proved. Each distinct held word is counted by its actual total, never normalized equally. This proves the same original 3U+V bank globally.

If J has no extra sigma predecessor, b0 is just p and rho must still precede first C. When rho is forced early, each term then uses the stronger positive K(n,1,g) starting at g=1, even if sigma may now be after first C and n varies across its insertions. When sigma is forced in gap zero both roots are still before first C, later B unchanged, while the shared-rank paired value increases by the positive extra K(n,1,1). If the hold starts with C, rho must be early, and either both roots share (the same improved shared pair for n=2) or only rho is before C, giving K(1,1,1)=36. Hence this same two-head-comparison proof subsumes the exact-lower-cutoff common interval for this J/Y setting, without claiming either the true later upper-cutoff failure or further J roof predecessors.

## Sharp genuine degree-ten boundary of the fixed bank

The restriction n≤7 cannot be removed for this bank. On eight actual roofs, let rho be isolated within H and sigma precede a chain of six remaining roofs. In actual label order a,b,u,v,rho,sigma,H3,...,H8,X,Z,Y,J the complete masks are (0,0,1,1,7,7,39,103,231,487,999,2023,11,31,4111,12351). J genuinely requires both roots and the same four-role geometry remains. Exact (N,N(u<b),N(v<u))=(111342,38171,32319), so scaled signed score 9N(u<b)+3N(v<u)−4N=−4872. This is also the algebraic complete prefix H_2+ΣG at n=8. Maximum incomparability degree is exactly ten. A three-chain cover is (a,u,rho,Z,J), (b,sigma,H3,...,H8), (v,X,Y); one can append an ordinal sum of four incomparable actual upper points to obtain exact width four without changing the tested probabilities or degree. The example breaks this fixed scoring inequality, not the original balanced-pair statement.
