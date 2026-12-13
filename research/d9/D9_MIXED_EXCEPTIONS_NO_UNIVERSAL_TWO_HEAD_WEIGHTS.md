# Two incompatible fixed head weight requirements in the mixed exception family

This is a boundary for a proof strategy, not a counterexample to any balanced-pair statement. Both examples use the same eleven initial labels \((a,b,u,v,H)\), with complete predecessor masks
\[
(0,0,1,1,7,7,23,39,87,247,375).
\]
For each complete mask list, a mask is the bit set of all strict predecessors of that label, using the given zero-based label order. Every added element is genuinely above \(v\). Both have the original \(X=11,Z=12\) with \(X\parallel Z\). The further exceptions that are incomparable with \(Z\) consist of a true named chain containing both unsupported elements (incomparable with \(u\)) and supported elements (above \(u\)).

| Case | Full strict predecessor masks | Exceptions | \(Z_{\rm tot}\) | \(N(u\prec b)\) | \(N(v\prec u)\) |
|---|---|---:|---:|---:|---:|
| A | \((0,0,1,1,7,7,23,39,87,247,375,11,2047,2059,12287,28671,16383)\) | 1 unsupported, 2 supported | 118260 | 40140 | 34290 |
| B | \((0,0,1,1,7,7,23,39,87,247,375,11,1535,2059,10251,26799,61439,126975,258047,524287)\) | 2 unsupported, 4 supported | 625787 | 204650 | 234937 |

Both complete lists are transitively closed and have maximum incomparable degree nine. Three-chain covers are:
\[
\begin{array}{ll}
\mathrm A:&(0,2,4,6,8,10,16),\quad(1,5,7,9,12),\quad(3,11,13,14,15);\\
\mathrm B:&(0,2,4,6,8,10,12,19),\quad(1,5,7,9,18),\quad(3,11,13,14,15,16,17).
\end{array}
\]
The heads \(b,u,v\) form a three-antichain. Appending the ordinal sum with a new four-element antichain makes the width exactly four, changes no former incomparable degree, and multiplies every displayed count by \(4!\). It changes no relative-order probabilities.

To reproduce the exact diagnostic counts, start with \(E(\varnothing)=1\) and extend each reached order ideal \(S\) by every available label \(x\) whose full predecessor mask is contained in \(S\); add \(E(S)\) to \(E(S\cup\{x\})\). To obtain either event count impose the one additional corresponding predecessor relation. Thus no artificial early-cutoff restriction is part of the computation.

For a proposed universal nonnegative nonzero weight vector \((\alpha,\beta)\) on the two inverse head events, the unnormalized centered score is
\[
\alpha\bigl(3N(u\prec b)-Z_{\rm tot}\bigr)+
\beta\bigl(3N(v\prec u)-Z_{\rm tot}\bigr).
\]
Case A gives \(2160\alpha-15390\beta\), so nonnegativity requires \(\alpha/\beta\ge57/8\) when \(\beta>0\). Case B gives \(-11837\alpha+79024\beta\), so nonnegativity requires \(\alpha/\beta\le79024/11837<57/8\). If \(\beta=0\), case B rejects every \(\alpha>0\). Thus the same two fixed head weights cannot cover this entire genuinely mixed family, even under one initial marked core. A structural split, or another genuine fixed inverse, remains possible.

## Even fixing the numbers of supported and unsupported exceptions does not suffice

The following two true D9 examples have **exactly three** exceptions, **exactly one** unsupported exception, at least one supported exception with a nonempty genuine roof ideal, and both genuine roots have private roof successors. Both also satisfy the genuine two-minimum budget \(P(b<a)<1/3\). They need not have the same actual seven-roof geometry.

| Case | Full predecessor masks | Total | \(N(u\prec b)\) | \(N(v\prec u)\) | \(N(b\prec a)\) |
|---|---|---:|---:|---:|---:|
| C | \((0,0,1,1,7,7,23,39,183,39,551,11,767,2059,12287,28671,16383,81919,212991,491519)\) | 2819880 | 958478 | 807726 | 824856 |
| D | \((0,0,1,1,7,7,23,39,247,87,759,11,1023,2059,10255,26655,64511,130047)\) | 432184 | 140991 | 164501 | 123356 |

Case C is width four, with antichain \((8,10,12,13)\) and four-chain cover
\[
(0,2,4,6,12,18),\ (1,5,7,8,14,19),\ (3,11,13,16,17),\ (9,10,15).
\]
Case D has width three, for example its cover is \((0,2,4,6,9,10),(1,5,7,8,12,17),(3,11,13,14,15,16)\), and the same ordinal-sum four-antichain construction preserves all probabilities. The centered head vectors are \((55554,-396702)\) and \((-9211,61319)\). They require respectively \(\alpha/\beta\ge396702/55554>7.14\) and \(\alpha/\beta\le61319/9211<6.66\). Thus a proof that changes \(k\) only according to the numbers of each support type still cannot cover all such true continuations.

### Symmetric use of the two roof roots also fails on these same two examples

Let \(\rho,\sigma\) be original raw roof roots 4 and 5. On the same two masks C,D, consider extending the head bank by the symmetric pair of indicators \([X\prec\rho]+[X\prec\sigma]\), the symmetric pair \([\rho\prec v]+[\sigma\prec v]\), or the single indicator \([Y_u\prec u]\) with \(Y_u\) the actual unsupported exception. Center every individual indicator at \(1/3\); a symmetric pair has two such centers. Also allow \([Z\prec Y_u]\), provided it is an inverse in the reference under study. The exact unnormalized vectors, in the order of the two heads, the two symmetric pairs, and the two single indicators, are
\[
\begin{aligned}
C&=(55554,-396702,-1481436,488538,-2784150,-115500),\\
D&=(-9211,61319,232963,-236699,-406291,-374272).
\end{aligned}
\]
Their positive linear combination \(4C+25D=(-8059,-53833,-101669,-3963323,-21293875,-9818800)\) has every coordinate negative. Consequently no common nonnegative nonzero coefficient vector on this enlarged list succeeds on both examples, even though the examples permit distinguishing the two actual roots. If the reference requires omitting some listed indicators, the same result of course holds for the smaller list. This calculation leaves open an asymmetric use of the root comparisons or a different fixed inverse, as well as structurally determined splits.

### One unsupported exception already gives incompatible same-core weights

Case A has exactly one unsupported exception. The same eleven-label core also admits the full list
\[
(0,0,1,1,7,7,23,39,87,247,375,11,511,2059,10255,26655,60159,126975,258047,524287)
\]
with six genuine exceptions, just one unsupported. Its maximum degree is nine and it has width four (one antichain is \(9,10,11,12\)). All additional labels are strictly above \(v\), so the actual original marked ideal and literal projection remain unchanged. The genuine order-ideal counts are \((Z,N(u<b),N(v<u),N(b<a))=(1278852,414911,500439,364108)\); the last is below \(Z/3\). This case requires \(\alpha/\beta\le222465/34119=74155/11373\). The same-core case A, which also has \(P(b<a)<1/3\), requires \(\alpha/\beta\ge57/8\). Thus the bound \(\ell\ge2\) for the homogeneous-chain 2:1 argument cannot be replaced by a single other universally selected ratio for the remaining \(\ell=1\) sector.
