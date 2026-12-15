# Seven roofs in width four: the q183/q247 D9 reduction

**Status.** Independently reviewed mathematics for the two displayed cores, including the comparable two-point branch. This note presents the reduction and its precise two-point interface, not a catalog grade edit. The [detailed two-point proof](D9_W4_Q183_Q247_COMPARABLE_TWO_POINT_BRANCH.md) is a separate component; no promotion is inferred from this note alone. The scope is the full original uniform extension law.

Let \(P\) have width four and maximum incomparability degree nine. Suppose an eleven-element ideal has complete zero-based predecessor masks
\[
(0,0,1,1,7,7,23,39,87,q,343),\qquad q\in\{183,247\}.
\]
The first four labels are \(a,b,u,v\), and the remaining seven form \(H\). Write \(U=[u\prec b],V=[v\prec u]\), and \(\delta_E=3N(E)-e(P)\). Then \(\delta_U>0\), or \(\delta_V>0\), or \(P\) has an incomparable pair exchanged by an automorphism. In particular these cores do not occur at the strict majority entrance in a counterexample to \(1/3\)–\(2/3\). The automorphism alternative cannot be replaced by a claim about \(U,V\).

## Original counts and the missing-\(b\) gate

The nine incomparable labels of \(v\) are \(b,u,H\). The ideal property therefore forces every outside label above \(v\). Every roof is above \(b,u\). Delete the four head labels. In a true remaining word, let \(A,B,L\) be the initial run lengths missing \(v,u,b\), respectively. Then \(AB=AL=0\), but \(BL\) need not vanish. Put
\[
K=LB+\min(L,B),\qquad J=\sum_{i=1}^L\min(i,B).
\]
For this word the exact vector of completions and hits is
\[
(Z,N_U,N_V)=(8,3,4)+A(3,1,0)+B(3,0,3)+L(2,2,1)+(K,J,K).
\]
The first four terms are the all-early head and the three one-late-head cases. In the last term the early head is \(a,v\); place \(b,u\) in their two admissible positive-gap intervals. A tie permits both label orders, and precisely one of the tie orders contributes to \(U\). Summing over the uniform remaining words is shorthand for summing these actual counts, not a substitution of probability laws.

We use a first-place monotonicity fact. If \(I\) is an ideal of \(Q\), and the minimal label \(y\) is not in \(I\), then
\[
|Q|\Pr_Q(y\text{ first})\le |Q-I|\Pr_{Q-I}(y\text{ first}).
\]
To see it, take the uniform order polytope on \(Q-I-y\). Let \(t\) be the minimum successor coordinate of \(y\), or 1 if none; let \(g\) be the volume of inserting \(I\). The points of \(I\) are incomparable with \(y\), so \(g\) is independent of its insertion coordinate. Both \(t\) and \(g\) are increasing functions of the retained coordinates. Positive association gives \(\mathbb E(gt)\ge \mathbb E g\,\mathbb E t\), and the two displayed first-place quantities are \(\mathbb E g/\mathbb E(gt)\) and \(1/\mathbb E t\). Applying this after any prefix which avoids a fixed target set keeps the original eligible target labels eligible and only adds candidates. Thus runs avoiding a target have the usual geometric upper bound with the original first-place hazard.

Write \(x=\mathbb E A,y=\mathbb E B,\ell=\mathbb E L\), and \(\alpha=\Pr(A>0),\beta=\Pr(B>0)\). The runs are bounded above by the geometric means \(\alpha/(1-\alpha)\) and \(\beta/(1-\beta)\). Since \(\alpha+\beta\le1\), \(xy\le1\) and \(\beta/(1-\beta)\le1/x\) whenever \(x>0\); degenerate probability one cases cannot have both signed counts nonpositive. If both are nonpositive, the sum \(\delta_U+\frac12\delta_V\) gives \(x\ge2+3\ell+2\mathbb E J\). Pointwise,
\[
K-3J\le \sum_{i=1}^{\min(L,B)}(B-i).
\]
Condition on each realized length-\(i\) overlapping prefix. Its expected remaining \(B\)-run is at most \(\beta/(1-\beta)\). Consequently \(\mathbb E(K-3J)\le\ell/x\), and \(\delta_U\le0\) implies \(3y\ge1+(4-1/x)\ell\).
If any remaining point misses \(b\), some remaining minimum misses \(b\). Move this fixed minimum to the first position; any inverse position crosses only incomparable points, so the fiber has at most ten elements. Thus \(\ell\ge1/10\), forcing \(x\ge23/10,\ y\ge52/115\), and \(xy\ge26/25\), a contradiction.

## After the gate: zero, one, or at least three outside labels missing \(u\)

We may now assume all remaining labels are above \(b\). Call the outside labels missing \(u\) **B-points**. Every B-point is incomparable with \(u,H\). Two incomparable B-points each spend all nine places in the same way. Every other label is therefore comparable to both or incomparable to both; the comparable labels have the same orientation by transitivity. Exchange the pair to get probability \(1/2\).

In the other case the B-points form a true chain \(X_1<\dots<X_k\). At most one ordinary point \(C\) is incomparable with its last point \(X_k\), since \(X_k\) has only one incomparable place left. Such a \(C\) can require only a true initial segment of the chain; all other ordinary points wait for \(X_k\). The signed counts of a remaining word are
\[
\delta_U=1-3B,\qquad \delta_V=4+6B-3A.
\]
For \(k=0\) the former is positive. For \(k=1\), with \(\beta\) the single B-point's first-place probability, either \(\beta<1/3\) (use \(U\)) or
\[
\mathbb E A\le\sum_{j=1}^7(1-\beta)^j<(1-\beta)/\beta\le2
\]
(use \(V\)). A roof is a residual minimum, so \(\beta<1\).

For \(k\ge3\), fix the remaining word after also deleting the chain. There are \(t\le8\) positions before its first ordinary nonexceptional point (or the entire word if none). The legal chain gaps are \(0\le g_1\le\dots\le g_k\le t\), with only the additional constraint \(g_j\le a_0\) if an early \(C\) waits for the first \(j\) chain labels and has \(a_0\) roofs before it. This constraint is a down-set. The uniform ordered-gap lattice is positively associated, so truncation cannot raise the mean of \(A=\min(g_1,a_0)\) with an early \(C\) (else \(A=g_1\)), or lower the mean of \(B=\#\{i:g_i=0\}\). Uniform weak-composition symmetry gives \(\mathbb E A\le t/(k+1)\) and \(\mathbb E B\ge k/(t+1)\). Hence the mean \(V\)-score is at least \(4+6k/(t+1)-3t/(k+1)\), positive except possibly \(k=3,t=8\). There \(C\) is early and \(a_0<8\), so \(\mathbb E_{\rm free}\min(g_1,a_0)<\mathbb E_{\rm free}g_1\) already on the unconstrained lattice; truncation preserves this strict improvement. The ordinary rounded counts or apparent availability of the all-8 tuple in the truncated lattice are not used.

## Exact interface when \(k=2\)

The comparable pair \(X<Y\) is above \(b,v\), incomparable with \(u,H\). Ordinary points wait for \(b,u,v,Y\). There is at most one \(C\parallel Y\), also above \(b,u,v\), with either \(X<C\) or \(X\parallel C\) (\(C<X\) would give \(u<X\)). The [reviewed comparable-two-point lemma](D9_W4_Q183_Q247_COMPARABLE_TWO_POINT_BRANCH.md) under exactly these hypotheses supplies \(p\delta_U+\delta_V>0\) with \(p\) fixed by the actual model.

For traceability of that interface, let \(h=|H\cap D(C)|\) and let \(d\) be the minimum number of roof predecessors among ordinary points, with \(d=\infty\) if none. The price is \(5\) for an existing \(C\) with \(h\le1\), \(8\) otherwise if \(d\ge2\), and \(131/20\) otherwise if \(d=1\). If \(d=0\), fix a minimal ordinary point \(D\) waiting for no roof. Use \(27/4\) only if \(C\) exists with \(h\ge2\) and no ordinary point distinct from \(D\), incomparable with \(C\), waits for at most three roofs; otherwise use \(16/3\). The cases refer to \(P\), not to its extensions. In the late \(d=0\) payment the compulsory supporting gap pair for \(R=6\) is \((6,7)\), not \((6,6)\). The latter is optional.

This applies after the missing-\(b\) reduction and exhausts the genuine outside-order cases. In a no-balance proof only the two positive signed-score alternatives contradict the prescribed majority orders; the automorphism case supplies its own fixed balanced pair. Source mapping and catalog grading are separate.

## Exact source correspondence (grade not asserted)

The frozen 085 width-four index (52,234 data rows, SHA-256
\(\texttt{277fbf60…30d64}\), see the [formal obligation ledger](D9_W4_085_FORMAL_OBLIGATION_LEDGER_2026-12-12.md)) gives the following rows in one-based file order:

| Reference | Row | Normalized last two masks |
|---|---:|---|
| cid1093/r1 | 51295 | 183,343 |
| cid1100/r1 | 51304 | 247,343 |
| cid1093/r2 | 51310 | 343,183 |
| cid1100/r2 | 51311 | 343,247 |

The normalized form is \(\texttt{["v_first",[0,[0,1,2,3],[0,0,1,1,7,7,23,39,87,i,j],0]]}\). All four are distinct singleton keys, not four aliases of fewer keys. The audit used the existing serialization convention (first reproduced on a prior source receipt). The tagged digest is \(\texttt{e957f83bc5037f6d38ce4138f7e81fe3161bef3d9dc6227e3095ca5f69fed028}\), grouped raw digest \(\texttt{803e1fcca05672f523420bec2be1098a266671775b11d9b2d305f77114d39593}\), and grouped with original prices \(\texttt{2d8550d2a36d53dcdfa3f91722b45faf8da57580fa4faf066c725ffe9d03e785}\).

An earlier audit lists these as unclassified, but no current key-grade map bonded to the aggregate snapshot was located. Do not infer the four current grades from aggregate counts or promote them without a current map or a reproducible baseline and complete accepted key-delta chain. Source identity and the theorem's conditional coverage are now checked; the exact grading baseline is the remaining receipt blocker.
