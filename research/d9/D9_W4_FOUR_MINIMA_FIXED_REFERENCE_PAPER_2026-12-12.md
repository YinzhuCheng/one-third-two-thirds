# Four prescribed minima: analytic fixed-reference inversion bound under D9

This independently checked proof replaces the four-minimum sign estimate used at the original 085 entrance. It proves strictly more than one unit is available; it is not a replacement for the separate later same-downset tests.

**Proposition.** Let m1,...,m4 be four prescribed true minimal elements in a finite poset, each with at most nine incomparable elements in the full poset. For every fixed reference order m1,...,m4, let a random linear extension be uniform. Then
\[
 \sum_{i=1}^{3}\Pr(m_{i+1}\prec m_i)>1.
\]
In particular its fixed reference cannot be a strict two-thirds order. The statement holds even if there are more than four true minima. No width assumption on unmarked elements.

## The exact four-window law

Fix the relative order E1,...,EM of the unmarked elements, keeping all their interleavings with the four true minima. In the order polytope with actual coordinates in [0,1], sorted unmarked coordinates x1<...<xM have the whole ordered simplex as domain before retaining the marked-coordinate volume, because their relative order is now fixed and legal. Each marked point, being actually minimal, has no lower restrictions beyond 0; its upper endpoint Li is the coordinate of its first true successor in the retained word, or 1 if none. The four points have no mutual relation. Given exterior coordinates their conditional joint law is independent uniform on their respective [0,Li], and the density multiplying exterior simplex volume is exactly W=L1 L2 L3 L4. Uniform volume on the full order polytope gives uniform complete linear extensions, by the equal-volume simplices. Thus this conditioning does not uniformize the retained words or lose same-gap ordinal orders.

Put x_{M+1}=1, x_0=0. Each cutoff Li=x_{s_i} has a positive integer index s_i≤7. Indeed all exterior labels before the first true successor are incomparable to that marked minimum; the other three marked minima already spend three of its nine incomparable places. At most six preceding exterior labels are allowed. If there is no true successor, all M exterior labels are incomparable, M≤6 and the endpoint 1 has index M+1≤7. In particular an endpoint 1 is not assigned a spurious index 7 when fewer exterior names exist.

## Maximize the directed score before integrating

At fixed exterior coordinates order the four lengths increasingly, with any deterministic tie-break. Write their logarithms in that order, and f(u)=1−exp(−u) on u≥0. For an edge going from shorter to longer the signed comparison (forward probability minus backward probability) is f(log L_long−log L_short). For an edge going from longer to shorter it is minus the same f of the positive absolute distance. This follows from integrating the two independent uniforms; exact equality of lengths gives zero. The maximizer of the sum over the three actual edges is their increasing-length path.

Here is the pointwise proof, including genuine overlaps. The function f is increasing, f(0)=0, and f(u+v)≤f(u)+f(v) for u,v≥0. Classify a directed edge as forward/backward with respect to the tie-broken order. Zero forward edges gives a nonpositive sum. With one forward edge, discard negative edges and split its log interval into consecutive elementary gaps; the gain is at most the sum of the increasing path's gaps. With three forward edges, the path itself is increasing. With two forward edges, regard their log intervals as I,J. If their interiors do not overlap, split each into elementary gaps, all different except a possible common endpoint. If the interiors overlap, the path must have the orientation +,−,+ (consecutive forward edges would have disjoint interiors); in path notation i→j→k→l, I=[log Li,log Lj], J=[log Lk,log Ll]. The backward interval [log Lk,log Lj] contains I∩J. Split each forward interval into its part outside I∩J and the common overlap (possibly splitting in two outside pieces). By subadditivity each positive gain is at most the sum of f on its pieces. The backwards loss is at least f(length I∩J), canceling one full overlap charge. Now partition all remaining disjoint pieces into elementary gaps: their summed charge is at most the increasing path score. Ties give zero gaps and the same proof. Inversion sum equals (3 minus directed signed score)/2; therefore the pointwise minimum inversion sum is the sorted path’s.

## Integrate all four factors once

Let ordered cutoff ranks be A≤B≤C≤D, with 1≤A and D≤7. The simplex spacings have Dirichlet(1,...,1) law, or equivalently normalized independent standard exponential increments. Let the three successive ratios be R1=x_A/x_B, R2=x_B/x_C, R3=x_C/x_D. Their laws are independent Beta(A,B−A), Beta(B,C−B), Beta(C,D−C); a tie is the constant 1. They are also independent of x_D. This follows by repeated beta-gamma splitting of independent exponential block sums, with the leftover sum after D independent before normalizing; if D=M+1 then x_D=1.
\[
 W=x_D^4 R_1R_2^2R_3^3.
\]
Thus the entire true density changes those three Beta first parameters by 1,2,3, respectively, with no change to the second parameters. This remains valid for ties. With probabilities computed on the **same** weighted simplex, the expected inversion sum of the increasing path is exactly
\[
 \frac12\left(\frac{A+1}{B+1}+\frac{B+2}{C+2}+\frac{C+3}{D+3}\right).
\]
In particular arbitrary fixed reference order has at least this inversion sum per genuine retained word, even if the rank-sorted path changes across words (it is only a proven lower envelope; the actual tested path never changes).

For strict positivity put u=B+1 and v=C+2. Their integer ranges are 2≤u≤8 and v>0. The sum in parentheses is at least
\[
 2/u+(u+1)/v+(v+1)/10\ \ge\ 2/u+2\sqrt{(u+1)/10}+1/10\ >\ 2.
\]
To verify the strict step, 19/20−1/u is positive for u≥2. Square to compare it with \(\sqrt{(u+1)/10}\); after multiplying by the positive 400u² the difference is \(40u^3-321u^2+760u-400\). At u=2,3,4 it is 156,71,64, respectively. For all real u≥4 its derivative \(120u^2-642u+760\) is positive (value 112 at 4, derivative then increasing). This is one scalar inequality, not a deadline or path test. Averaging all true retained words preserves strict >1 because each feasible word has positive mass. This suffices to replace the original finite sign dependency where only that threshold is used.

## Double-private-child corollary and frozen join

Exactly three true minima a,b,c, fixed original majority a→b→c, and exactly two real C labels d,e with predecessor set {a}. No third such child is possible in width four: it would be incomparable with b,c,d,e. Assume at least one of d,e precedes b in the fixed original majority reference. Restrict that **single true fixed reference** to the four marked names {b,c,d,e}. Neither b nor c is its first position. In every original extension whose first label is b or c, the fixed adjacent edge ending at that label is inverted, hence its full adjacent inversion score ≥1 pointwise. In extensions starting a, the actual remainder after deleting this forced prefix is uniform on P minus {a}, with b,c,d,e now all actual minima, incomparable degrees still ≤9. It has conditional expected score >1 by the proposition, using the same reference. Since a has positive first probability, the original four-mark adjacent inversion expectation is >1, contradicting no balance. No other original prefix or outside relation can be omitted.

On the pinned coverage.json (SHA 87e83f77484aa6dc6048077962394c7ab54681cc74cd2851ab945ac7207206bd) reproduce original true 3-min types with exposed width≤4, normalize all original legal majority-reference words by their literal order. Filter first root with exactly two C masks {a}, then require at least one such C label before second root b. 215 keys; 592 raw aliases; core sizes 5/6/7 = 3/32/180. Key digest (numeric tuples sorted, comma, LF): eac2e88932cd19dcac28a29cb944b62e529f337d98e0f22b3364614bffb2a4b9. Both children before both later roots is the 45-key subset, 124 raw aliases, counts 1/8/36 by sizes 5/6/7, digest e21f2d9a250c25445e1f051bc5aa447cbe8a40354541add789a9de47f4f95be9. These sets are nested: never add 45 and 215. Disjoint from both earlier original zero- and one-private-child gates, and from the true twin-minima gate (a singleton predecessor mask in C prevents two minima lying below all of C). No connection to width-4 ambient-poset fractions claimed.
