# One actual u-supported Y, arbitrary true roof and exterior cutoffs

**Theorem for the saturated seven-roof family with one supported exception.** In the true saturated seven-roof v-first gate let X be the actual minimally chosen exterior not above u, Z its only actual exterior incomparable, and Y the unique additional genuine exterior incomparable with Z. Assume u<Y. The actual roof ideals of both Y and Z are arbitrary. No bound is made on the number of exteriors incomparable to Y, nor on any genuine roof predecessor or true successor of these exteriors. There is a two-fixed-comparison contradiction: use 11[u<b]+[v<u]−4 when Z has at least one true roof predecessor; use 8[u<b]+[v<u]−3 if Z is genuinely roof-free. Each choice is made by the full P, not by a held word. This replaces all of the one-supported-Y J and K conditional work whenever this exact one-Y entrance is available.

## True role simplification

There are two true minima a,b, D(u)=D(v)={a}; seven actual roof names H above b,u and incomparable with v, forming along with heads the genuine full ideal of names that do not strictly succeed v. All exterior names are above v. X is a genuine minimal exterior not above u. Its real D(X)={a,b,v}: it cannot have a true exterior predecessor (any such would also not be above u by transitivity, contradicting minimal choice), and no roof is below X (all roofs follow u). The presence of a genuine Z parallel X forces b<X by D9, as X is already incomparable to u, seven roofs and Z. The unique remainder Y parallel Z is truly above X since X and Z are the only exception at X and Y cannot precede it. All other exterior labels C are truly above X,Z (C<X implies the same minimality contradiction; C<Z implies X<Z). No other exterior may precede Y because it is above Z and Y is incomparable to Z.

Z is above b,u: if it has an actual roof predecessor, this is immediate. If genuinely roof-free, its seven actual incomparable roof names and two actual incomparables X,Y already exhaust D9, forcing both head relations (neither head can be above this true exterior). Thus actual D(Z)={a,b,u,v} plus its roof ideal; no exterior below Z as above. Since u<Y and X<Y, actual D(Y)={a,b,u,v,X} plus its roof ideal. These facts are all about the true original sets. In particular there is no claim of shared U(X),U(Z), or of a particular C relation to Y: each C may truly be above Y or incomparable to Y. Preserve all these relations.

The original strict majority has b before u before v. Write U=[u<b], V=[v<u]. The goal is a globally nonnegative sum of the fixed score k U+V−(k+1)/3 in the original full extension law for the chosen k. This contradicts both original strict directions.

## First actual exterior compression: no J removal and no equal-word weights

Hold a complete literal true word on H∪C, suppressing a,b,u,v,X,Y,Z. Let E* be its first genuine C name (if none, the physical terminal boundary), and n be the actual number of roof names before E*, n≤7. Let p in {0,...,n} be latest true Z roof predecessor rank in this word, or p=0 for genuinely roof-free Z. Every Z predecessor is before E* because Z<E*. Physically X and Z must both precede E*. Partition the real restored words into Y before E*, and E* before Y. If Y is before E*, its true Y-before-E* gaps are exactly the physical consecutive suffix y=s,...,n, where s is the rank of its last genuine roof predecessor (s=0 if none; this sector empty if any such predecessor is after E*). There is no further early upper cutoff: current word has only roof names before E*, and exterior Y cannot be below a roof.

If E* is before Y, actual Y legal late positions depend on this same held word and its true roof predecessors and true first successor. Their count is independent of placement of heads,X,Z: those are all before E*. In particular we never remove any genuine J or K that may be incomparable to Y. E* itself may be a different name in a different fixed word, but no tested comparison depends on it. Two admissible tied orders with a named exterior, when present, are distinguished by the actual relative order, not multiplied as independent choices. These per-word true counts can then be summed with their actual weights.

## Common head accounting

For fixed v before first roof/E*, eight true a,b,u,v orders are available: five orders give U total 3 and V total 1; the other three give U total 0 and V total 3. In these latter u comes after both b,v, and precisely one extra earlier X gap is available before u and after b,v. Z and Y both really require u, so they cannot use this extra gap. For v after e≥1 actual initial roofs (before the relevant physical X/Z/Y cutoff) the other three heads must precede first roof, with genuine orders abu,aub,bau, giving U total 1,V total 0 and no extra earlier X gap. All allowed slots respect actual head and roof predecessors. For common-slot counts F_e and optional extra X count E0, the score margin multiplied by 3 is therefore
```
(k+4)F0 − 3(k−2)E0 − 3 Σ_{e≥1}F_e.
```

## Case A. Y before E*: one exact physical Y gap and its genuine suffix

Fix an actual Y slot y in s,...,n. For v after e≤y roofs, let L_e=n−max(e,p)+1 be the number of physical Z gaps, and r_e=(y−max(e,p)+1)_+. Legal actual X gaps are e,...,y. If a Z gap is before y, X may additionally tie with Z in either order, so its count is y−e+2. If Z shares the Y gap, each earlier X leaves two Y/Z orders and a same-gap X permits all three true permutations preserving X<Y, so count 2(y−e+1)+1. If Z is after Y, count y−e+1. Thus
```
F_e = L_e(y−e+1)                 when p>y,
F_e = (L_e+1)(y−e+1)+r_e        when p≤y.
E0  = L+[p≤y],   L=n−p+1.
```
The extra earlier X has no tie with Z or Y; only the actual Z/Y shared gap can contribute its one extra order, giving the displayed E0. (If y=0, common X and Y may still share a true head gap; the same exact counts apply.)

Put A_k(y)=10−2k+(k+5/2)y−3y²/2. Inserting these actual F_e into the score gives the following exact physical-Y margin:
```
L A_k(y)                                                       if p>y;
(L+1) A_k(y) + r[k+4−3y+d(d+5)/2]                             if p≤y,
where d=y−p and r=d+1≤L.
```
For the latter expand F_e=(L+1)(y−e+1)+r−(e−p)_+(y−e+2), and use Σ_{h=1}^d h(d−h+2)=d(d+1)(d+5)/6.

**p≥1, k=11.** A11(0)=−12, A11(1)=0, and A11(y)≥9 for 2≤y≤7 (quadratic concavity at its endpoints). For such y the second bracket is at least −6 and r≤L, so each is positive. At y=1 the margin is 0 if p>1, and +12 if p=1. Only y=0 can owe, at most 12L. It is included only when the genuine Y suffix begins at zero. If n≥3 its genuine y=3 layer pays at least 15L (A11(3)=15 and the bracket is nonnegative). For n=2, if p=1 then y=1 gives +12 and y=2 gives more than 12, covering L=2; if p=2 then y=2 alone gives ≥27 versus L=1. For n=1 one necessarily has p=1; y=0 and y=1 exactly cancel if both legal, otherwise the nonempty suffix is positive. Thus actual early suffix is nonnegative, strictly positive if nonempty and n≥2.

**p=0, k=8.** Here actual Z has all heads below it as forced above, and L=n+1. Only the second formula is used:
`(n+2)[−6+3y(7−y)/2]+(y+1)[12+y(y−1)/2]`.
For y≥1 it is positive: y=1,…,6 has first bracket≥3, and y=7 entails n=7 and gives −54+264>0. At y=0 it is −6n; if n≥1 the next true allowed y=1 yields 3n+30≥6n, with room. If n=0 the sole y=0 margin is precisely zero. Again all genuine early suffixes are nonnegative, strictly positive if nonempty and n≥1.

## Case B. Actual Y after E*: two-role count times the true late-slot factor

All heads and both X,Z are before E* because E*>X,Z and Z succeeds a,b,u,v. Restoring Y in any actual late slot does not affect those placements. Its exact multiplicity may be zero or vary by the truthful held word; multiply by it, do not normalize across different words. Before E* the two-role count is
```
m=n−e+1,   L_e=n−max(e,p)+1,
F_e=L_e(m+1),       E0=L.
```
For each true Z slot, X has m ordinary choices with both true equal-gap orders in its tied slot (X,Z are really incomparable). This proves the F_e and its optional earlier-X increment. Compute the same fixed k head margin:

* At p≥1, k=11, divide by L and use L_e≤L to lower bound by
`15(n+2)−27−3 Σ_{e=1}^n(n−e+2)=3+3n(7−n)/2>0`.
* At p=0, k=8, L_e=n−e+1 exactly, giving the exact signed margin
`(n+1)[(12−n)(n+2)−18]>0`
for 0≤n≤7 by concavity, endpoints positive.

Thus every legal late Y position multiplies a positive true head margin.

Taken together the two disjoint orientations have a nonnegative margin on each genuine held roof/C word in the same fixed bank chosen by the actual Z roof ideal. In fact some true words are strict (take H entirely before C, legal because no external predecessor can lie below H, and extend with genuine outside relations). Nonnegative already contradicts b,u,v being original strict majority directions. No orientation of Z,Y or any J is used, no late upper restriction concerning Y has been added, and no comparison is chosen from a sampled word. This treats the case of exactly one actual u-supported additional Y parallel to Z. It does not prove the case with two or more such true additional Y; in the original sole-true-roof-parent branch D9 permits at most two.
