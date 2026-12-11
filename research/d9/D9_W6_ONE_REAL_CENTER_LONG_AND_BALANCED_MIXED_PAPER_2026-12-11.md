# Width six separated: one true center and a long mixed window paired with a balanced mixed window

**Paper scope.** In q4444, keep one actual \(C=00\), \(A=31\), \(B\in\{12,21,22\}\), and three low labels from \(\{10,01,11,20,02\}\), without simultaneous 20 and 02; include the physical dual. Under the original six-window product measure, for every fixed named path with weights \((5,6,6,6,5)\),
\[
 H/Z\le 6352123/683298 < 28/3.
\]
This supersedes separate topology bounds inside this scope; it does not claim any result for an unseparated chart or the no-center family.

## True cofactor and supports

Use \(d_i=M_{iC}/Z,\ E_{ij}=M_{ij}/Z-d_i+d_j\); all moments have the actual six-window mass. Conditional independent exponentials on the genuine gaps encode the factorial law. Write \(c\) for the central gap, \(x,y\) for distinct outside gaps, and \(P\) for the product of the remaining three actual window lengths when computing an \(E\). With 
\[
 D=\mathcal L(c^3P),\quad A_x=\mathcal L(c^2xP),\quad B_{xy}=\mathcal L(cxyP),
\]
one has \(D\ge3A_x\) and \(A_x,A_y\ge 2 B_{xy}\). For example, condition on \(c+y\) and all other gaps for \(A_x/B_{xy}\); every real window in \(P\) is either independent of the split (if it also contains \(y\)) or linear nondecreasing in \(c\). Expand in nonnegative powers of \(c\). For \(c^k\) the two split integrals have ratio \(k+2\), by integrating uniformly on the fixed length; \(D/A_x\) similarly has ratio \(k+3\). The outer real density is the same on both sides. 

The residual triangle kernel for two outside slots relative to \(C\) is \(+1\) or \(-1\) if both slots are distinct, zero if either is central or they coincide. The square of outside slots allowed to both marks cancels by swapping their actual placements. For the remaining support of a given sign, if it has \(n\) pairs and maximum coordinate degrees \(u,v\), its total mass \(N\) is bounded by \(nD/6,\ u\sum_x A_x/2,\ v\sum_y A_y/2\). These three central/singly-outside reservoirs and the support itself are disjoint pieces of the full mass, so
\[
 E_{ij}\le (1+6/n+2/u+2/v)^{-1}
\]
for positive support, and apply the same formula in the reverse direction for the negative sign. Zero support gives upper bound zero. These are algebraic bounds, not a positivity sweep over window profiles.

The interval sets are simply \([-a,b]\) relative to the center. For \(A\to B\), surviving negative/positive pairs are:
- 12: negative \((-3,1),(-3,2),(-2,1),(-2,2),(-1,2)\); positive \((-3,-1),(-2,-1),(1,2)\).
- 21: negative \((-3,1)\); positive \((-3,-2),(-3,-1)\).
- 22: negative \((-3,1),(-3,2),(-2,2),(-1,2)\); positive \((-3,-2),(-3,-1),(1,2)\).

Thus either high-high direction has bound \(p=15/58\): there are at most 5 pairs and unordered degrees at most 2 and 3. The same positive-support counts for high \(X\) versus low \(Y\) are given below as \(n:u:v\) for \(X\to Y\) / \(Y\to X\), respectively.
 
| X / Y | 10 | 01 | 11 | 20 | 02 |
|---|---|---|---|---|---|
|31|3:1:3 / 0|0 / 3:3:1|2:1:2 / 2:2:1|4:2:2 / 0|1:1:1 / 6:3:2|
|12|2:1:2 / 0|0 / 2:2:1|1:1:1 / 1:1:1|4:2:2 / 1:1:1|0 / 2:1:2|
|21|2:1:2 / 0|0 / 2:2:1|1:1:1 / 1:1:1|2:2:1 / 0|1:1:1 / 4:2:2|
|22|3:1:3 / 0|0 / 3:3:1|2:1:2 / 2:2:1|4:2:2 / 0|0 / 4:2:2|

For example 02→31 has six pairs in the rectangle \(\{1,2\}\times\{-3,-2,-1\}\). Two low windows on either allowed side have at most a 2×1 support in either direction; identical types cancel. Thus ordinary low-low price \(b=1/7\) suffices. Treat lows containing no 02 as the left family; treat lows containing 02 and no 20 as the right family. Left: \(X\to L\le2/9,\ L\to X\le3/17\). Right: \(X\to L\le3/17,\ L\to A\le3/11,\ L\to B\le2/9\).

## Anchor potentials, not residual triangles

For \(d_i\) use only \(C,i\) as active labels, preserving the four other lengths. For a genuine outside slot \(x\), \(\mathcal L(c^2P)\ge2\mathcal L(cxP)\) by the split with exponent shifted down one. Thus the probability of an exterior side with \(m\) holes is at most \(m/(m+2)\). In the right family an actual 02 cofactor \(c+r_1+r_2\) sharpens 31's left-side estimate: for each left hole \(x\), terms \(\mathcal L(c^2xP')\) versus \(\mathcal L(cxr_jP')\) have ratio at least 2. Hence this cofactor's \(c\) summand forms at least half of the \(cx\)-mass. In the \(c+x\) split against the full central weight that summand has ratio at least 3, the others at least 2. Thus central mass is at least \(5/2\) times each such left-hole mass; three left holes give \(d_A\le6/11\). The resulting intervals are:

| Label | left family | right family |
|---|---|---|
|A|[-1/3,3/5]|[-1/3,6/11]|
|B|[-1/2,1/2]|[-1/2,1/2]|
|low|[-1/3,1/2]|[-1/2,1/3]|

## One topology bound with the true adjacency correction

Let \(q=(5,1,0,0,-1,-5)\) be the fixed potential coefficients. Set \(W_i=w_i\) unless true edge \(i\) touches the actual \(C\), in which case \(W_i=0\); let \(W_0=W_6=0\). Define \(P_X(j)\) as the maximum \(q_j d_X\) over the displayed interval. If center position is \(k\), the baseline is \(b\sum W_i+\sum_{j\ne k}P_L(j)\). Placing high \(X\) in \(j\) adds
\[
 G_X(j)=P_X(j)-P_L(j)+W_{j-1}(p_{LX}-b)+W_j(p_{XL}-b),
\]
where prices are the ones above. For distinct high positions add both gains. If the two highs are adjacent \(X\to Y\), repair the overlapping edge exactly once by adding \(W_j(p-p_{XL}-p_{LY}+b)\). Otherwise add zero. An upper bound on this correction is \(6(p-2/9-3/17+b)\), except that the actual negative correction \(5(p-3/17-3/11+b)\) is used for right-family \(k=4,B@1,A@2\). The exception really uses the first edge of weight 5. This is a correction to the price formula, not an equality claim for the actual moments.

Choose the best two gains at distinct positions (use the larger of the two choices if their maximizers coincide, with the second-best available gain for the other high). Right \(k=4\) compares the exceptional assignment separately. For \(k=1,\dots,6\) the resulting upper ceilings in thousandths are:
- left: 7482, 8625, 9201, 9201, 8843, 8211;
- right: 8295, 8927, 9176, 9297, 9010, 7867.

The exact largest upper bound is \(6352123/683298 = 28/3-25325/683298\), at right \(k=4,A@1,B@2\) under the common correction. The separately corrected exceptional assignment gives \(345888/37961\). Checking these six positional bounds uses only the displayed rational prices and two distinct positions, no finite sign checks over actual profiles. Reflection reverses the physical gaps and the original path simultaneously, preserving all scores.

## Scope of ledger credit

The mathematical scope above is established independently of source listing. The full independent join against the current paper-key ledger is a separate audit; no revised width-six aggregate is asserted in this note. In particular it does not claim new credit for any profile already receiving a paper proof elsewhere.
