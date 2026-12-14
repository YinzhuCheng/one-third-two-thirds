# Analytic proof collaboration: mechanisms and boundaries

2026-12-15 JST. Consolidation of returned solutions and project follow-ups, not a proof of the unrestricted conjecture. For source lineage, the front-end inspiration is [Early prefixes and conditional insertion](https://hexagonmath.org/2612.02085v1). Here the objective is independent analytic replacement, not replay or audit of that external proof. Solution contributions are credited below by their task; no original submitted PDFs or conversation logs are reproduced. The width reconciliation ledger is separate. No new grades are claimed here.

All probabilities use the original uniform law on linear extensions of the stated poset, unless explicitly evaluating the uniform residual word as a summation device. A fixed comparison is selected from the entire real poset, not separately in each conditioned word.

## 1. Four heads: stopping mass versus overlap

**Returned contribution.** For head \(a,b,u,v\), with strict predecessor sets \(\varnothing,\varnothing,\{a\},\{a\}\), count the initial runs \(A,B,L\) of residual labels not above \(v,u,b\), respectively. When every residual label waits for at least one of \(u,v\), the exact re-insertion weight is
\[
W=8+3(A+B)+2L+(A+B)L+\min(A,L)+\min(B,L).
\]
Thus any order event on the residual word has original probability \(\mathbb E[W1_E]/\mathbb E W\), not its unweighted residual frequency. The returned four-head proof separates the no-overlap case from the case of a common early point \(w\) and, when \(w\) is incomparable to the whole head, uses the fixed comparison \(w\prec v\).

**Exact obstruction, independently checked.** A single common point above \(b\) cannot in general be handled by the two head inverses \(u\prec b,\ v\prec u\), even with the full strict majority head prefix. A project refinement is the rigid width-four, maximum-incomparability-seven poset with complete zero-based masks
\[
(0,0,1,1,3,7,39,7,135,11,63).
\]
With \(a,b,u,v\) as the first four labels, there are 9826 extensions, 2898 hits of \(u\prec b\), and 3085 of \(v\prec u\); the smallest forward head-oriented count is 6690, strictly greater than \(2\cdot9826/3\). The residual labels 5 and 7 are balanced. These counts use the order-ideal recurrence \(e(J+x)\mathrel{+}=e(J)\) over genuinely available \(x\); the negative statement concerns the two head comparisons only. Width four follows from the antichain \(\{4,5,7,9\}\) and the chain cover \((0,2,5,6),(1,4,10),(3,9),(7,8)\).

## 2. First-exterior mass, four native width-four targets

**Returned contribution and independently verified basic interface.** For true ideals \(A\subseteq J\subseteq I\), let \(Y_A\) consist of exterior labels whose complete predecessors lie in \(A\). If \(q_A\) is the mass of \(Y_A\) as first label after deleting \(A\), and \(W_J\) is the mass of a specified \(J\)-prefix, the mass \(\lambda_J\) of that prefix followed immediately by an exterior label satisfies
\[
\lambda_J\ \geq\ W_J\,\frac{|P-A|}{|P-J|}\,q_A.
\]
For distinct remaining minima \(i,j\), freeze the order polytope after deleting both. Their two admissible lengths are increasing functions, so FKG on their product gives \(n p_i(Q)\le(n-1)p_i(Q-j)\). Telescope along true ideals while the chosen labels remain available. If \(Y_A\) is empty then \(J\subseteq A\) gives zero exterior stopping mass. The disjoint masses are \(e(J)\lambda_J\), not \(e(J)W_J\). The returned full-coverage route also uses rank log-concavity: adjoin a marker before every outside point and incomparable to \(I\); its rank counts encode the actual survival of the original prefix. This step is degree-free.

**Native applications.** For cid1093 and cid1100, the true 11-label cores are \((0,0,1,1,7,7,23,39,87,q,343)\) with \(q=183,247\); the r1 and r2 directions both require the named four-head majority. Independently verified source semantics allow an actual balanced pair outside the frozen prefix. A returned proof of the comparable double-B subdomain was audited. Its rank-six donor must use real gaps \((6,7)\), not the unavailable \((6,6)\); the same marginal payment of at least 56 remains. A second returned route treats all continuations. Full-source assessment and grade changes are not performed in this note.

## 3. Common successors and descent to a different pair

**Returned contribution.** Suppose \(x\parallel y\), \(D(y)\subseteq D(x)\), and write \(M=\min((\uparrow x\setminus\uparrow y)\setminus\{x\})\). In any extension with \(x\prec y\) and no label of \(M\) before \(y\), all true successors of \(x\) come after \(y\). Swapping \(x,y\) injects these words into \(y\prec x\), hence
\[
\Pr(\exists m\in M : m\prec y)\ge 2\Pr(x\prec y)-1.
\]
If this is greater than \(1/3\) and there is one minimal private successor \(c\), use \(c,y\). If the new pair is still not balanced, \(c\) remains majority-first, \(D(y)\subseteq D(c)\), and \(|\uparrow c\cup\uparrow y|<|\uparrow x\cup\uparrow y|\). If two minimal private successors have identical complete predecessors, they give a different strict descent after majority reorientation. This works without a degree or width bound. The first genuine gap is branching with distinct external predecessor supports: the union event cannot be assigned to a fixed branch without a separate argument.

**Independent project complement.** [Private-arm rank differences](ANALYTIC_PRIVATE_ARMS_RANK_GAP.md) give a separately checked two-chain proof under arbitrary common upper region, using true early ideals and actual group masses. It is a structural subfamily result, not a global reduction.

## 4. One successor that blocks a swap

**Returned contribution.** Suppose \(D(y)=D(x)\cup\{z\}\). In the true word after deleting \(x,y\), denote by \(B\) the common gaps, and by \(C\) or \(K\) the late private gaps for \(y\) or \(x\), respectively. Counting same-gap orders individually, the exact contribution to \(2N(y\prec x)+N(x\prec z)-Z\) is \(-BC\) if \(x\) stops first, \(+BK\) if \(y\) stops first, and zero when tied. Thus a successor mismatch does not itself create debt: a common gap and a late gap must both be genuinely available.

If \(U(x)\setminus U(y)=\{w\}\), the map on actual words with relative order \(zxwy\mapsto zyxw\) is a legal injection, giving \(\Pr(x\prec z)+\Pr(y\prec x)+\Pr(y\prec w)\geq1\). This discharges the strict majority branch where \(w\) is earlier than \(y\). The other branch can fail all four-label inverse tests. The returned seven-point case, independently counted, in \(a,b,c,z,x,y,w\) order has masks \((0,0,2,0,1,9,23)\), width three, maximum incomparable degree five, and 111 extensions. The inverse counts \(yx,xz,wy,wz\) are \(30,31,36,6\), while \(N(z\prec a)=40\) supplies a balanced pair outside the four-label test. The related worked-row rank payment handles a group of short windows for **two terms only**; it does not verify the whole source row. Any used image must be removed from other payment groups.

## 5. An unrestricted route when first candidates are rare

**Returned candidate.** When the labels of \(S\) not above \(v\) form detached rooted components with all the same four-head inputs, the original interleaving weights ignore the identities filling those component positions. For two such roots the original comparison equals \(a_i/(a_i+a_j)\), with \(a_i\) the true component sizes. This is a zero-loss transfer, not a general transfer of majority to the uniform residual law. Two returned closure candidates combine this identity with head inverse counts: (i) at most one minimal label on the opposite side waits for \(b\); (ii) the opposite side also consists of detached rooted components waiting for \(b\). The full closing estimates are not yet independently checked. A genuine shared successor mixes the sides and can invalidate the ratio even though the head prefix remains a strict majority.

**Next proof target.** Derive a structural reduction broad enough to use one of these exact original-law comparisons even when private branches have different external predecessor supports, or when the rooted components share successors. Do not impose a degree cap just to obtain a positive first-candidate mass.
