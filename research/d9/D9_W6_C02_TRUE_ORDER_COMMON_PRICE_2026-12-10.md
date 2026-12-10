# D9 width 6: all-path moment pricing for three true two-order keys

## One common fixed-path price for widths at least three

Let \(M\) be the skew matrix of unnormalized marked comparison moments under a single genuine positive measure, and let \(k_i=\sum_j M_{ij}\). Define \(A_{ij}=wM_{ij}-k_i+k_j\), \(U_i=\max_j A_{ij}\), \(V_i=-\min_j A_{ij}\), including the zero diagonal. On a fixed path with endpoint weights \(w-1\) and all other edge weights \(w\),
\[
H\ \le\operatorname{rng}(k)+\tfrac12\sum_i(U_i+V_i).
\tag{1}
\]
Indeed, the potential \(k_i/w\) telescopes to \(((w-1)(k_s-k_t)+(k_{i_2}-k_{i_{w-1}}))/w\le\operatorname{rng}(k)\). Each residual contribution \((w_{ij}/w)A_{ij}\) is bounded above by \((U_i+V_j)/2\): \(A_{ij}\le \min(U_i,V_j)\), these prices are nonnegative, and the edge factor is at most one. Sum using each real outgoing row and incoming column at most once. No legal path is replaced by a maximizing path in a wing or exterior subaccount.

## Applying the price to the complete native fibers

Window type \(ab\) means \([L_{4-a},U_{b+1}]\). Use one of these actual labeled canonical multisets:
\[
\begin{array}{c|l}
A&03,10,11,11,30,40\\
B&04,10,11,20,30,40\\
C&04,10,21,22,13,40
\end{array}
\]
For \(q=4444\) the only order is LLLLUUUU. For \(q=3444\) the two legal orders are LLLLUUUU and LLLULUUU. Use the sum of the exact signed moments of the two orders before pricing (1); colors and wings never partition the claimed guard. In particular the negative split-mixed block in C02's A and the alternative path in its B are included without a sign assumption or a path exchange.

### Fixed moments, in \(14!\) units

For a true exterior word, read the positions of the two chains as \(L_i,U_i\), with sentinels \(L_0=0,U_5=9\). The summed window length is \(\ell_i=\sum_{g=L_{4-a_i}}^{U_{b_i+1}-1}y_g\). The mass is \(\mathcal L(\prod_i\ell_i)\), where \(\mathcal L(\prod y_g^{m_g})=\prod m_g!\). For \(M_{ij}\), replace those two length factors by
\[
K_{ij}=\sum_{g<h}([\ell_i\ni y_g][\ell_j\ni y_h]-[\ell_j\ni y_g][\ell_i\ni y_h])y_g y_h.
\]
This follows by actual comparison on distinct gaps and exact cancellation of the two same-gap comparisons. Same-gap factorials remain in the mass. In LLLLUUUU use \(L_1,\ldots,L_4=1,2,3,4\) and \(U_1,\ldots,U_4=5,6,7,8\); in LLLULUUU change only \(L_4=5,U_1=4\). This determines the expression with no test over legal paths, ranks, or window choices. For example, C's interleaved \(04,10\) pair is always reversed, giving \(M_{12}=-8445\). Exact upper triangular entries in row order are:

- **A** separation: `-9740, -7352, -7352, -10892, -11228, 2896, 2896, -4072, -5188, 0, -5992, -6868, -5992, -6868, -1576`.
- **A** interleaved: `-2420, -2088, -2088, -2420, -2420, 1066, 1066, -968, -1172, 0, -1550, -1664, -1550, -1664, -344`.
- **B** separation: `-11715, -9687, -12481, -12953, -13281, 2865, -3141, -4953, -6171, -5337, -6801, -7797, -2255, -3769, -1761`.
- **B** interleaved: `-2481, -2271, -2481, -2481, -2481, 945, -699, -1017, -1209, -1329, -1521, -1641, -445, -713, -327`.
- **C** separation: `-24747, -21643, -17467, -10887, -27481, 909, 5361, 14277, -12915, 4545, 12465, -12375, 8025, -15099, -20961`.
- **C** interleaved: `-8445, -7647, -6615, -5055, -8445, 1793, 2839, 5385, -4407, 1309, 3525, -4813, 2253, -5361, -6789`.

Substituting the moments into (1), in addition to the true masses obtained by the same rule, gives:

| Key | True orders | Z | Range of k | Six row spans | H upper | Strict surplus |
|---|---|---:|---:|---|---:|---:|
| A | separated only | 14140 | 78292 | 16876, 11276, 8652, 8652, 11916, 16596 | 115276 | 50092 |
| A | both | 16560 | 96992 | 24340, 14128, 13728, 13728, 17052, 22956 | 149958 | 13806 |
| B | separated only | 16185 | 92896 | 24328, 14690, 15092, 8996, 12432, 17980 | 139655 | 34215 |
| B | both | 18666 | 111462 | 32604, 18346, 21480, 11598, 16344, 22918 | 173107 | 3327 |
| C | separated only | 32385 | 191056 | 40048, 34916, 15368, 5210, 16380, 47208 | 270621 | 94917 |
| C | both | 40830 | 257078 | 56480, 46006, 22684, 10174, 28758, 73242 | 375750 | 15990 |

Each strict surplus is \(28Z-3H_{\rm upper}\). The proof consists of the common analytic price and fixed product moments; direct labeled gap accumulation independently reproduced the moments but is not used to establish the universal sign by examining paths.

## Native membership, reflection and old-credit exclusion

All three multisets satisfy the actual endpoint-minimum and adjacent D9 capacities in both cuts, and belong to the native normalized cut–multiset directory. They contain respectively 3, 4 and 5 occurrences with \(\max(a,b)>1\). This excludes the older shallow, one-deep and two-deep paper buckets (including identical/opposite shells). None contains 00. Both cuts are invariant as cut vectors under the actual physical reflection formula \(q'_j=\#\{k:q_k\ge4-j\}\). Reflect every original word and reverse the same named path as well, transporting the equal-slot weights; the three reflected multisets are distinct from each other and all three original ones. Thus this result adds **12** original normalized pure-paper keys (three forms, two true cuts, two orientations), not a count of marked wings, references or proofs per path. The original outer bridge can use this sign under its fixed original majority path without choosing a new comparison in any conditioned fiber.
