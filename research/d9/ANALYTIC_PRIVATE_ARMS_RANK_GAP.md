# A degree-free rank-gap lemma for two private arms

**Scope.** This is a paper lemma for a specified structural family, not a proof of the general conjecture and not a D9 source promotion. It uses the original uniform law on linear extensions. No bound on the width, the number of common successors, or the incomparability degree is used. The two-chain statement was independently checked. The minimal-counterexample consequence below is a separate reduction.

## Theorem (two private chains)

Let \(P\) have exactly two minimal elements \(x,y\). Write \(X=\uparrow x\setminus\uparrow y\), \(Y=\uparrow y\setminus\uparrow x\), and \(C=\uparrow x\cap\uparrow y\), where upper sets include their root. Suppose the induced private arms are chains \(X_1<\cdots<X_m\) and \(Y_1<\cdots<Y_n\), with \(X_1=x\), \(Y_1=y\), and that every element of \(X\) is below every element of \(C\). There is no corresponding requirement on \(Y_2,\ldots,Y_n\). Then a fixed comparison between a private arm label and the opposite root is balanced.

There is no edge between distinct private arms: an edge would put its upper endpoint above both roots. No member of \(C\) is below any private label for the same reason. All labels are in these three sets.

### Proof

Use the uniform order polytope of \(P\) with coordinates in \((0,1)\), whose induced word is a uniform linear extension. Freeze the actual \(C\) coordinates, let \(T\) be their minimum (or \(1\) when \(C\) is empty), and further condition on the actual length \(k\) of the \(Y\)-prefix below \(T\). Here \(1\leq k\leq n\) since the root \(y\) lies below every member of \(C\).

The conditional region factors into the ordered \(m\)-sample for \(X\) in \((0,T)\), the ordered \(k\)-sample for early \(Y\) in that same window, and the actual late-\(Y\) region above \(T\). Every common successor lies at or above \(T\) and imposes no further constraint on early labels. Late constraints are kept in their own factor; no equal-mass assumption is made for the outside groups.

Let \(p_i=\Pr_P(X_i\prec Y_1)\). In a fixed group,
\[
p_i^{\rm grp}=\frac{m^{\underline i}}{(m+k)^{\underline i}},\qquad
p_i^{\rm grp}-p_{i+1}^{\rm grp}
  =\frac{m^{\underline i} k}{(m+k)^{\underline {i+1}}}\quad (i<m).
\]
These are the actual shuffle probabilities. For \(i\geq1\) the gaps are nonincreasing: the ratio of two successive gaps is \((m-i)/(m+k-i-1)\leq1\) whenever both are defined. The first gap is \(mk/[(m+k)(m+k-1)]\leq1/3\) when \(m+k\geq4\), by \(4mk\leq(m+k)^2\); it is \(1/3\) when \(m+k=3\) and there is a gap. If \(m\geq2\), the last probability is \(1/\binom{m+k}{m}\leq1/3\). All inequalities survive averaging with the actual group masses.

If \(p_1\in[1/3,2/3]\) the roots balance. If \(p_1>2/3\), then \(m\geq2\) and the first \(i\) with \(p_i\leq2/3\) satisfies \(p_i>1/3\). If \(p_1<1/3\), use \(q_j=\Pr_P(Y_j\prec X_1)\) instead. In a group, \(q_j=k^{\underline j}/(m+k)^{\underline j}\) for \(j\leq k\), and \(0\) for \(j>k\). The same gap bound includes the step from \(j=k\) to \(j=k+1\). Here \(n\geq2\) (otherwise \(p_1\geq1/2\)) and \(q_n\leq1/\binom{m+n}{n}\leq1/3\). Starting from \(q_1>2/3\) yields a fixed balanced comparison. The chosen index uses the probabilities of the whole poset, not the realized group.

For \(m=3,n=2\), put \(s=\Pr_P(Y_2\prec\text{first common label})\), with \(s=1\) if \(C\) is empty. The exact formulas are \(p_1=3/4-3s/20\), \(p_2=1/2-s/5\). Thus if \(p_1>2/3\), the specific replacement \(X_2,Y_1\) satisfies \(7/18<p_2\leq1/2\).

## Consequence for a minimal counterexample

Keep the two-root partition and the condition \(X<C\), but allow both private induced orders to be arbitrary. Every genuine extension of \(X\) can fill exactly the same occupied \(X\)-positions in any full extension: no \(Y\)-constraints touch \(X\), all \(C\)-labels follow all \(X\)-labels, and there are no other labels. Hence the induced original word on \(X\) is uniform. In a smallest counterexample to the full conjecture, \(X\) must therefore be a chain, or its balanced pair transfers immediately from a smaller poset.

Freeze \(C\) and the actual early \(Y\)-ideal, of size \(k\). The values of its increasing order statistics have the ordinary ordered-uniform law irrespective of its internal extensions: each admissible internal order gives the same sorted simplex. Its least value belongs to \(y\), and later \(Y\)-constraints factor off above \(T\). Thus the same bounds on the \(p_i\) apply. In particular, no smallest counterexample has this configuration with \(|Y|\leq2|X|\): then \(p_1=\mathbb E[m/(m+k)]\geq1/3\) and the \(X\)-arm crossing gives a balance if \(p_1>2/3\). The weaker original-weight condition \(\mathbb E[k]\leq2m\) also suffices by convexity of \(m/(m+k)\).

The first unhandled changes are that neither private arm is entirely below the common region, or that its projection is tilted by other true predecessors or successors. The proof does not delete such constraints or assume a uniform projection in those cases.
