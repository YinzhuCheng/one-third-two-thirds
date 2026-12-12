# Fixed-reference comparison bounds for prescribed minimal elements

**Proposition.** Take \(m\) distinct prescribed minimal elements of a finite poset, each having at most nine incomparable elements, where \(4\le m\le10\). Fix any reference order on them. In the uniform law of full linear extensions, the sum of the \(m-1\) adjacent inversion probabilities is strictly greater than \((m-1)/3\). In particular, one strict \(2/3\)-majority reference cannot order all the marked elements in this way.

The \(m=4\) case is the [four-minimum comparison theorem](./D9_W4_FOUR_MINIMA_FIXED_REFERENCE_PAPER_2026-12-12.md). The proof below treats \(m\ge5\); the random cuts are only an auxiliary calculation, not a replacement for the original law.

## Conditional comparison by cuts

Fix a genuine unmarked linear-extension order and its ordered coordinates in the order polytope. The marked coordinates are independent uniform on \([0,L_i]\), where \(L_i\) is the first true successor coordinate, or \(1\) if there is no successor. The unmarked coordinate density includes the product of all \(m\) lengths. Sort the lengths as \(l_1\le\cdots\le l_m\) for the estimate; this does not reorder the fixed path. Cut gap \(i\) in this auxiliary sorted list independently with probability \(1-l_i/l_{i+1}\), giving \(K\) ascending blocks. The probability that two sorted positions \(i<j\) are in the same block is \(l_i/l_j\). Thus the signed comparison of their two uniforms is the expectation of the sign of the change in block number, using the actual direction of the pair. By linearity, the signed score of the fixed path is the expectation of the number of upward block steps minus the number of downward steps.

For five marks the realized block score is at most \(K-1\). With two blocks, the signed steps telescope. With three blocks, a drop makes the net at most two, and with no drop there are at most two rises. With four blocks all four steps cannot rise, and with five blocks the bound is immediate. The one-block case gives zero.

For \(m\ge6\) the score is at most \((m-3)(K-1)/2\). One block is trivial and with two blocks the telescoping score is at most one. With three blocks a drop keeps the net at most \(m-3\), and otherwise there are at most two rises. With at least four blocks the bound is already at least \(m-1\) for \(m\ge7\). For \(m=6\) and \(K=4\) there cannot be five rises, so the score is at most four; \(K\ge5\) is immediate.

## Integrating the actual lengths

The sorted first-successor indices \(s_i\) are at most \(11-m\), including the actual index of the sentinel if used: each prescribed minimum spends \(m-1\) of its incomparable places on the other marked names. Conditional on the fixed unmarked order the normalized spacings are Dirichlet with unit parameters. Independent beta–gamma splitting gives the successive ratios \(l_i/l_{i+1}\) mutually independent and independent of \(l_m\), with respective parameters \((s_i,s_{i+1}-s_i)\). Ties give a constant ratio of one. The full product of lengths is \(l_m^m\prod_{i=1}^{m-1}(l_i/l_{i+1})^i\); its tilt gives the true mean ratio \((s_i+i)/(s_{i+1}+i)\). Accordingly,
\[
\mathbb E(K-1)
 =\sum_{i=1}^{m-1}\frac{s_{i+1}-s_i}{s_{i+1}+i}
 \leq\sum_{j=2}^{11-m}\frac1{j+1}.
\]
For the inequality, split each numerator into its unit rank jumps \(j\) and use \(s_{i+1}+i\ge j+1\). No rank step occurs twice. The resulting upper bounds on the signed score for \(m=5,6,7,8,9,10\) are respectively \(153/140,57/40,47/30,35/24,1,0\), all strictly less than \((m-1)/3\). The inversion sum is half the difference between \(m-1\) and the signed score. The bound holds in every actual unmarked-order fiber with its true mass, hence in the original law.

## Boundaries and the release argument

A sorted path need not maximize signed score at six marks. Take two lengths at each log length \(0,g,2g\), shifted by a common constant to make all lengths at most one. Writing \(f(u)=1-e^{-u}\), the path through levels \(0,g,2g,0,g,2g\) scores \(4f(g)-f(2g)>2f(g)\), the sorted score. These intervals occur with three genuine unmarked chain elements, one successive first-successor coordinate for each pair of marked minima; the resulting poset has incomparable degrees at most nine.

For nonminimal antichain marks, a genuine stopping prefix may release all marks. If the first reference mark contains the other marks' predecessor sets and the full-release probability is \(q\), an early mark forces one fixed adjacent inversion, giving the lower bound \(1-q+q(m-1-B_m)/2\), where \(B_m\) is the signed bound above. This does not imply the nonminimal assertion without a separate probability estimate or additional early comparisons. For example, at six marks, the stated bound already contradicts a strict majority reference when \(q\ge160/189\), and gives a strict reserve over the threshold when the inequality in \(q\) is strict. The dual four-mark release rule may instead use last marks and true successor containment.

The proof was independently checked. This note does not assign any new original proof keys without a separate source match.
