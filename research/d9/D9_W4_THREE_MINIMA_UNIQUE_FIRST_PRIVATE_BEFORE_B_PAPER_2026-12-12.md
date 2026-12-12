# One true a-private child d before b: four marked coordinates and a two-edge bound

Let P be a genuine D9 poset with exactly three true minimal names \(a,b,c\). Suppose the **complete actual second layer** \(\mathcal C=\min(P\setminus\{a,b,c\})\) has exactly one name d with full predecessor set \(\{a\}\). The fixed original reference has induced order \(a,d,b,c\) on these four labels; there is no assumption about the other masks in \(\mathcal C\), their reference positions, or a qualifying root. Then in the entire original uniform linear-extension law,
\[
3\Pr(b\prec d)+4\Pr(c\prec b)\ \ge\ \frac{12}{5}\ >\ \frac73.
\tag{1}
\]
Thus both fixed original forward comparisons \(d\prec b\) and \(b\prec c\) cannot be strictly above \(2/3\). They are fixed in the inherited original reference even if other genuine labels intervene; under the global no-balance premise, the strong majority tournament is transitive by the standard three-cycle sum ≤2 in any extension. No marked pair is chosen based on an observed order.

## Holding a true exterior word, not making it uniformly likely

Delete only these four marks and hold each full actual retained order, with exterior coordinates integrated on its genuine ordered simplex. At the actual cutoff coordinates \(A,B,C,D\) (first true retained successor or the true endpoint 1), the joint marked domain is exactly \(a\in[0,A],\,b\in[0,B],\,c\in[0,C],\,d\in[a,D]\). Indeed d's full predecessor set is exactly \(\{a\}\); no other mark has any predecessor. Also \(A\le D\) by actual transitivity. The first retained coordinate \(\xi\) (or 1 for none) satisfies
\[
\min(B,C,D)=\xi.
\tag{2}
\]
Here completeness of the actual second layer is essential: every retained point lies weakly above a member of that layer; the member is either d or, by uniqueness of d, has b or c as an actual predecessor. This is a statement about the true layer of all P, not a statement about a partly revealed prefix or a three-layer truncation.

The actual ranks of B,C are at most 7, counting the other three marked incomparable names; D is at most 8, counting its two marked incomparabilities. Endpoint 1 has real rank \(M+1\) for M retained names, including M=0. With the exterior coordinates fixed, integrating a,d gives marked mass \(BC(AD-A^2/2)\); the actual full retained orders and cutoffs are thus weighted, not uniformly sampled. The proof below establishes the weighted bound on each true retained order, without transferring mass across different exterior words.

The score is always \(h=3[b<d]+4[c<b]\). In the portion \(a>\xi\), if \(B=\xi\) then \(b<d\) is certain; if \(C=\xi\) then conditional on a=t and the exterior,
\[
\mathbf E h\ge 3\Pr(b<t)+4\Pr(c<b)\ge 3\xi/B+4-2\xi/B=4+\xi/B .
\]
The other possibility \(D=\xi\) has no such portion. These true complementary portions all have score at least 3. Consequently it suffices to bound the raw signed integral of \(h-12/5\) on each true portion \(a\le\xi\), and then add the literal complement. We write \(A=\xi\) on that portion only, rather than changing its weight.

## Three true first cutoffs

For Gamma ratios below, ordered simplex spacings are normalized independent unit exponentials. In their raw Gamma representation all length monomials are homogeneous of the relevant degree; restoring normalized spacings multiplies by a common positive radial factor. For cutoffs \(X\le Y\) of true ranks \(u,v\), the raw cumulative ratio \(X/Y\) has \(\operatorname{Beta}(u,v-u)\) law, independently of the raw cumulative size at Y; ties are constant one. Repeated splitting gives independent ratios on nested cutoffs. Positive gap monomials tilt individual unit Gamma shapes by their exponents. These statements continue to apply when Y is the true endpoint.

**D first.** Here \(A=D=\xi\); the actual joint triangle \(0\le a\le d\le D\) gives \(\mathbf E d=2D/3\). Hence \(3\Pr(b<d\mid B,C,D)=2D/B\), not \(D/B\), and the true density is \(D^2BC/2\). If \(B\le C\), then the second score term is \(2B/C\). Under the same density the two ratio means are
\[
\mathbf E(D/B)=\frac{3}{r_B+2},\qquad
\mathbf E(B/C)=\frac{r_B+3}{r_C+3}.
\]
Indeed \(u=D/B,v=B/C\) are initially independent and the true tilt multiplies by \(u^2v^3\) times a factor of C alone. With \(n=r_B+2\in\mathbb Z\) and \(r_C\le7\), the weighted score is at least \(2(3/n+(n+1)/10)\ge12/5\), since \((n-5)(n-6)\ge0\) for integer n. If instead \(B>C\), compute the actual score as \(2D/B+4-2C/B\ge2+2D/B\). In its true density keep the standalone B factor and expand C in its genuine gaps. The denominator rank at B in the tilted ratio is at most \(r_B+3\le10\), the numerator shape at D at least \(1+2=3\); hence \(\mathbf E(D/B)\ge3/10\). This yields \(13/5>12/5\). All estimates use the same actual D-first law (in particular the C factor is not silently removed in this latter orientation).

**B first.** Now \(A=B=\xi\), \(D\ge B\). Conditional on the same exterior lengths,
\[
\Pr(d<b)=\frac{\xi}{6(D-\xi/2)}\le1/3
\]
by integrating the genuine t-dependent interval of d below b. The first score term is thus at least 2; the second equals \(2\xi/C\). The marked density here is \(C\xi^2(D-\xi/2)\). Leave C standalone and expand the remaining product as the exact positive sum \(\xi^3/2+\xi^2(D-\xi)\). After expanding the latter linear gap sum, each genuine tilted ratio \(\xi/C\) has numerator shape at least 3 and denominator shape at most \(r_C+3\le10\). Thus the score is at least \(2+2(3/10)=13/5\) in the same true density.

**C first.** Here \(A=C=\xi\) on the retained piece. Conditional on the fixed exterior, a has density proportional to \(D-a\) on \([0,\xi]\) and
\(\mathbf E a\ge\xi/3\): the difference between \(\int_0^\xi a(D-a)\,da\) and \(\frac{\xi}{3}\int_0^\xi(D-a)\,da\) is \(\xi^2(D-\xi)/6\ge0\). Then \(3\Pr(b<d)\ge3\Pr(b<a)\ge\xi/B\), and the second term is \(4-2\xi/B\). The conditional score is at least 3. This is pointwise, so needs no further change of exterior measure.

The three first-cutoff cases include all ties by (2). Adding the genuinely scored \(a>\xi\) portions and all original retained orders proves (1). The theorem needs only the actual unique private child entry and the inherited \(a,d,b,c\) projection. It does not apply with d after b.

## Sharpness

Take the six-point chain \(x_1<\cdots<x_6\), impose \(a<d<x_1\) and \(b<x_3\), and leave \(c\) incomparable with the other nine elements. Before inserting \(c\), there are five placements of \(b\) among the chain \(a,d,x_1,\ldots,x_6\) before \(x_3\), with exactly two before \(d\). After inserting \(c\) into any of the ten slots, the total is 50; the counts for \(b\prec d\) and \(c\prec b\) are 20 and \(1+2+3+4+5=15\). Thus equality holds in (1). Placing a four-point antichain above the entire poset gives width exactly four while preserving the comparison probabilities and D9.

## Original application and accounting

On each original alias, read the three true minima in the actual reference order, require one genuine a-private name d in the complete second layer, and require d before b in that fixed reference. This selects 341 complete normalized obligations (690 aliases). Exactly 158 (325 aliases) had already been discharged by the [fixed-inverse application to `adbce`](D9_W4_THREE_MINIMA_SINGLE_PRIVATE_C_SUPPORT_FIXED_DC_PAPER_2026-12-12.md#application-to-the-original-induced-order-adbce), which is now also a special case of the present theorem; there is no overlap with the other 4,093 previously accepted three-minima obligations. The separate `abdce` application of that earlier theorem remains outside the present hypothesis. Net increase: **183 new keys / 365 aliases**. Sorted numeric tuple-comma-LF SHA-256 `a1a4800ac56234c1cabebbcbb0af74d293a0d95834ab61b5609afcc6c3560e71`; sorted original-alias SHA-256 `c94853434cf7458194b7eb9b75eab850ad603006c479c418f20ef0e3135a50b5`. Independent mathematics and source replay are separate: the original replay is used for coverage only, not positivity.
