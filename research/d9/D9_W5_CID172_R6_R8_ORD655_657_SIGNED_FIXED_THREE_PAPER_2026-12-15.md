# W5 cid172/r6 and r8 (ord655/657): paper proof for both original three-inverse scores

**Independent mathematical sign, one normalized key and two complete original aliases.** Each proof preserves that alias's own fixed original score and actual exterior cutoffs. This manuscript does not certify a live F/P status or make a directory-grade change.

## 1. Original aliases, entrance, and real cutoffs

The marked labels \(a,b,u,v,c,R,6,7\) (raw rank \(0,\ldots,7\)) form a true lower ideal \(H_8\) with complete strictly-preceding masks
\[
(0,0,1,1,2,7,13,13).
\]
A **D13 roof** means a fixed marked point with complete strict predecessors exactly \(\{a,u,v\}\) (zero-based mask \(1+4+8=13\)); this is not an assertion about its true successors. Both roofs here are D13. A first exterior support *containing* 13 means it actually waits for \(a,u,v\) and may wait for other named points too (in particular it need not have full mask exactly 13). Even full mask exactly 13 does not force \(b\) before that first exterior label.

The native source is 085 \(\texttt{two_chain}\), phase 0 / mode 0. Here \(\prec\) is original extension order; \(<\) denotes the true poset relation.

| Original alias | One-based ordinal | Exact reference | Frozen colex bank | Three literal inverses |
| --- | ---: | --- | --- | --- |
| cid172/r6, \(\texttt{records[171].rows[5]}\) | 655 | \(\texttt{01235467}\) | \(\texttt{[[8,1],[10,1],[15,1]]}\) | \(4\prec5,\ 6\prec4,\ 7\prec6\) |
| cid172/r8, \(\texttt{records[171].rows[7]}\) | 657 | \(\texttt{01235476}\) | \(\texttt{[[8,1],[13,1],[15,1]]}\) | \(4\prec5,\ 6\prec7,\ 7\prec4\) |

Let \(T\) be the first roof **in the literal original reference** and \(W\) the second, so \(T=6,W=7\) for r6 and \(T=7,W=6\) for r8. In these fixed aliases the reference reads \(a,b,u,v,R,c,T,W\), and the original score is \(\mathcal R=3Q\), with
\[
Q=[c\prec R]+[W\prec T]+[T\prec c]-1 .
\]
The convention is fixed before choosing any extension. Renaming these two labels does not assert equality of their complete successor sets or their full-law probabilities.

For source identity, the shared normalized key is
\[
\texttt{["two\_chain",[0,[0,1,2,3,5],[0,0,1,1,7,2,13,13],0]]}.
\]
The tag SHA-256 is \(\texttt{73d337c2733fbd98a2d80f9688658ac7bbe9fa3282cf7db560cba4a3dbe4c992}\). The complete two-alias **six-field receipt group** \(\texttt{[tag,aliases]}\) has SHA-256 \(\texttt{2ba0f38f8fc234094c00553ec5ff9ca58aa17aa135c9566503b9105d107f77a6}\). The **full family/key/sources JSONL group including colex** has SHA-256 \(\texttt{e736fe2eef0be8e719f60a69e56474d1debaafa59eb678f97551322e019a7b24}\). These are different encodings of the two-alias evidence, not competing values for a single serialization. The native \(\texttt{length_two_certificates.json}\) member SHA-256 is \(\texttt{7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83}\). The historical [V311 small3 classification](D9_V311_V313_STRUCTURED_PROOF_GRADE_RECONCILIATION.md#L18-L23) had exact binding manifest lines 209 and 211; the small3 audit lines 298 and 300 each record \(2643/32\), 48 flags and 3 subdivisions. This identifies the old finite witness, not a live source acceptance. Those finite signs are not used below.

**Theorem.** Assume D9, the original two-chain premise \(P\setminus\uparrow a=\{b,c\}\) (where \(\uparrow a\) includes \(a\)), and the displayed canonical prefix of the full \(K_c=P\setminus U_{\rm strict}(c)\). For each fixed genuine full exterior word \(E\), and for either alias with its own named roofs, the sum of \(\mathcal R\) over its actual completions is strictly positive. The proof does not require \(\Pr(b\prec a)<1/3\).

A genuine full exterior word is a complete order of the actual labels outside \(H_8\) occurring as the exterior projection of an original extension. Fix one such \(E\). If nonempty, call a marked label *early* when it precedes \(e_1\) and *late* otherwise. Number late holes \(1,\ldots,|E|\), starting immediately after \(e_1\), with a terminal hole after the last exterior letter. For any marked label \(j\), let \(C_j\) be the index of its first actual exterior successor, or \(|E|+1\) if none. The allowed late holes based on exterior cutoffs are precisely \(1,\ldots,h_j\), where \(h_j=C_j-1\); true marked releases and all legal same-hole orders still have to be enforced. For \(E=\varnothing\) all points are early.

If the first exterior waits for any of \(c,R,W,T\), retain that genuine relation. Otherwise it lies in \(K_c\), and its complete predecessors are a subset of \(\{a,b,u,v\}\), including \(a\) by the native entrance. If it missed either \(u\) or \(v\), its full support would be at most 11, so this actual exterior point would be available before the second printed mask 13 and strictly improve the full canonical \(K_c\) mask word. Thus in this case \(e_1\) actually waits for \(a,u,v\), but perhaps not \(b\).

Use the actual counts \(x=h_c,\ y=h_W,\ z=h_T,\ H=h_v\). By D9, \(x\le3\) since \(c\) already has six incomparable marked partners, and \(y,z\le5\) since either roof already has four. Also \(H\le\min(y,z)\), as both roofs really wait for \(v\).

## 2. Early \(R\): fixed head moments and a uniform signed bound

If \(R\) is early, \(a,b,u\) are early. The following table lists all possible late sets. Each hit column counts only hits already determined by the early prefix and by the early/late split, before placing any late roofs.

| Actual late set | Early words | \(c\prec R\) already true | \(W\prec T\) already true | \(T\prec c\) already true |
| --- | ---: | ---: | ---: | ---: |
| \(\varnothing\) | 332 | 196 | 166 | 131 |
| \(c\) | 66 | 0 | 33 | 66 |
| \(W\) | 91 | 56 | 0 | 31 |
| \(T\) | 91 | 56 | 91 | 0 |
| \(cW\) | 21 | 0 | 0 | 21 |
| \(cT\) | 21 | 0 | 21 | 0 |
| \(WT\) | 40 | 26 | 0 | 0 |
| \(vWT\) | 9 | 6 | 0 | 0 |
| \(cWT\) | 11 | 0 | 0 | 0 |
| \(cvWT\) | 3 | 0 | 0 | 0 |

For a direct derivation of the fixed coefficients, start from the three orders \(\texttt{abuR},\texttt{aubR},\texttt{bauR}\). Insert early \(v\) after \(a\); the three orders have respectively 4, 4 and 3 legal holes. In each resulting five-letter word write \(B,L,D\) for the positions of \(b\), the later of \(u,v\), and \(R\). Without \(c\), insert \(j\) fixed early roofs in \((6-L)^{\overline j}\) ways (rising factorial, counting both same-hole orders); with early \(c\), first insert it at a hole \(i\) with \(B\le i\le5\), where hole \(i\) follows the \(i\)-th letter. The roof count is then \((7-L-[i<L])^{\overline j}\), using \(i<D\) to count \(c\prec R\). The count for \(T\prec c\) is \((i-L+1)_+\) if only \(T\) is early, multiplied by \(8-L\) when \(W\) is also early. The two early roofs have identical prefix constraints so their internal orders divide equally in that *fixed early-prefix calculation*. If \(v\) is late, both roofs are late and one uses the three original four-letter words, inserting \(c\) if it is early. These are fixed eight-point integers; they do not constitute an adaptive exterior-parameter sign test.

The groups with early \(T\) have exact combined score \(161+33x-4y\): the all-early score is \(196+166+131-332=161\), and the \(cW\) row with late \(c,W\) contributes zero. At each actual late \(T\) hole \(k\), define
\[
\alpha=\min(y,k),\quad \beta=(y+1-k)_+,\quad
p=\min(x,k),\quad q=(x+1-k)_+,\quad m=\min(H,k).
\]
The first two numbers count \(W\)-holes before and after \(T\), respectively, including each true order in the common \(k\)-hole; \(p,q\) do the same for \(c\). The exact late-\(T\) contribution in hole \(k\) is
\[
\begin{aligned}
D_k={}&56+21q+(26+11q)\alpha-(14+11p)\beta\\
&+(6+3q)\bigl(m\alpha-\tbinom m2\bigr)
  -3\bigl((1+p)m+\min(x,m)\bigr)\beta .
\end{aligned}
\]
In fact the late sets \(T,cT,WT,cWT\) contribute \(56,21q,26\alpha-14\beta,11(\alpha q-p\beta)\). When \(v\) is late, a \(v\)-hole \(\ell\le m\) permits \(\alpha-\ell+1\) choices with \(v\prec W\prec T\); summing gives \(m\alpha-\binom m2\). If \(T\prec W\), its \(\beta\) choices apply for each \(v\)-hole. In \(cvWT\) only \([W\prec T\prec c]-[c\prec T\prec W]\) remains in \(Q\). For the negative order \(c\prec T\prec W\) there are \(pm\) independent \(c,v\) hole choices and an additional \(\min(x,m)\) from the second ordering of \(c,v\) sharing a hole before \(T\). This derives the exact sign and the true common-hole multiplicity without replacing either roof cutoff by the other.

If \(\beta=0\), the expression is nonnegative. Otherwise \(\alpha=k,\ \beta\le6-k\). Increase \(\min(x,m)\) to \(m\) in the negative term, and use the latter upper bound for \(\beta\). The resulting lower bound is concave in \(0\le m\le k\), so its minimum occurs at an endpoint, whose values are
\[
\begin{aligned}
U_k&=56+21q+(26+11q)k-(14+11p)(6-k),\\
V_k&=U_k+(6+3q)k(k+1)/2-3(2+p)k(6-k).
\end{aligned}
\]
For \(k\ge4\) in the \(\beta>0\) case, \(k=4\) or \(5\) and \(q=0\). The endpoints are \(132-22p,\ 144-46p\) for \(k=4\), and \(172-11p,\ 232-26p\) for \(k=5\), all positive. For \(k=1,2,3\) the endpoint formulas are affine separately on the two ranges \(x\le k-1\), \(x\ge k\); direct substitution gives
\[
D_1\ge-47,\qquad D_2\ge-62,\qquad
D_3\ge-46,\quad D_3\ge0\ \text{if }x\le1 .
\]
For example \(V_2=22-68p+52q\) has minimum \(-62\), while for \(k=3\) the endpoint minima for \(x=0,1,2,3\) are \(74,14,-46,-34\). These are evaluations of the short analytic bound, not a table of exterior possibilities. Consequently the complete early-\(R\) score in units of \(Q\) satisfies
\[
161+33x-4y+\sum_{k=1}^{z}D_k
\ \ge\ 141+33x-47-62-46[x\ge2]>0.
\]
Absent holes cannot reduce this lower bound; it also includes \(z=0\).

## 3. Late \(R\): allow \(b\) to be genuinely late

The only negative four-label order is \(R\prec c\prec T\prec W\), with \(Q=-1\). If this occurs with late \(R\), all four scoring labels are late. Thus the actual first-support argument forces \(a,u,v\) early but does not force \(b\) early. Group by the real \(R,T\) holes \(i,k\). For a group containing a negative word we must have
\[
1\le i\le d=\min(x,k),\qquad k\le y,\qquad i\le h_R,\qquad k\le z.
\]
If \(b\) is early there are eight early orders of \(a,b,u,v\). If \(b\) is late there are two early orders of \(a,u,v\), and at most \(i\) places for \(b\) before \(R\), including the legal order within their common hole. The negative order allows \(d-i+1\) holes for \(c\) and \(y-k+1\) holes for \(W\); it forces each same-hole order. Hence the total deficit in this group is at most
\[
(8+2i)(d-i+1)(y-k+1)\ \le\ 10\min(3,k)(6-k).
\]
For the inequality, \((8+2i)(d-i+1)\) is nonincreasing for \(1\le i\le d\le3\), so it is at most \(10d\).

Pay from two disjoint sets retaining the same actual \(i,k\).
    
1. **Only \(R,T\) late.** There are 30 early orders of \(a,b,u,v,c,W\): interleave the four-point arm \(a<(u,v)<W\) with \(b<c\). Each hits \(c\prec R,W\prec T\), accounting for at least 30 units. If \(R,T\) share a hole, retaining a single legal order suffices.
2. **Only \(R,T,W\) late.** There are 20 early orders of \(a,b,u,v,c\), interleaving \(a<(u,v)\) with \(b<c\). Insert \(W\prec T\) using the actual holes \(1,\ldots,k\). In the legal common \(R,W\) hole \(i\), both orders of \(R,W\) are legal and still permit \(W\prec T\); if \(i=k\), choose two legal three-label orders satisfying it. This gives at least \(k+1\) legal words per early order, each hitting \(c\prec R,W\prec T\).

All fixed cuts and true predecessors are preserved: \(b,c,u,v\) are early in both donors, and the extra \(W\)-hole is allowed because \(i\le k\le y\). No donor belongs to both late sets or to another \((i,k)\) group. The resulting margin is at least
\[
30+20(k+1)-10\min(3,k)(6-k)>0,
\]
being at least \(20,10,20\) for \(k=1,2,3\) respectively and increasing subsequently. Other groups have no negative words. Thus late \(R\) contributes nonnegatively, and the early-\(R\) contribution is strictly positive. Every fixed exterior really has an all-early completion, because the eight marks are a true lower ideal. This proves the original sign separately for both native aliases.

## 4. Physical calibration, boundary, and transfer rule

Append the actual exterior chain with complete predecessor masks \((13,351,1023)\); its cumulative core supports are \((13,95,255)\). The actual first mask is exactly 13, so it does not wait for \(b\). The physical cutoff vector for \(a,b,u,v,c,R,6,7\) is
\[
(1,2,1,1,2,3,2,3).
\]
The roof deadlines are therefore different. The full poset has width five (antichain \(\{c,R,6,7,e_1\}\) and a five-chain cover \((a,u,R),(v,6),(b,c),(7),(e_1,e_2,e_3)\)); its degrees are \((2,6,3,4,7,6,5,6,5,2,0)\). In \(K_c\) the extra first exterior is another real mask-13 label, so the listed canonical prefix remains admissible.

There are 2450 completions and 662 begin at \(b\). The following original hits are for the actual \(T,W\) names selected separately by each reference.

| Alias | \(c\prec R\) | \(W\prec T\) | \(T\prec c\) | Full \(\sum\mathcal R\) |
| --- | ---: | ---: | ---: | ---: |
| r6 | 1624 | 975 | 1047 | 3588 |
| r8 | 1624 | 1475 | 848 | 4491 |

There are 196 words with \(b\) after the first exterior. In the actual \((i,k)=(1,1)\) group, r6 has \(16+4=20\) negative words (early \(b\) plus late \(b\)), and r8 has \(8+2=10\). In particular the older upper bound counting only early \(b\) would give 16 and 8 and is false even in this genuine D9 model. An explicit r6 word in the missed part is \((0,2,3,8,1,5,4,6,9,7,10)\). These data disprove an earlier *local estimate*, not positivity of the original complete score. The corrected deficit and the two distinct donors above include the missed words.

The same \(Q\) is shared only after fixing each literal's own roofs and their own true cutoffs; the original totals in the example differ. The older 2:1 comparison requires a selected roof before \(R\) in the reference to use \(R\prec S\) as an inverse, and the older 10:6:4 bank requires \(R\prec c\) as an inverse. Neither is an inverse in these two literals. If one roof is changed to D15 or another literal is chosen, the finite *head* coefficients or actual signed directions may change and this is not a transfer certificate.

Independent review verified both alias scores, canonical first support, small fixed moments, same-hole orders, and the disjoint donors including late \(b\). No table of exterior cutoff signs or former Bernstein subdivision establishes positivity here. The result concerns exactly the two literal original references of this one normalized key. Any current source anti-join, official grade, or D9 analytical-rate change is separate.
