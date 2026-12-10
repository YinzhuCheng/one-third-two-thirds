# D9 width 5: native #229 refs 1–2 and a double marked return

**Status update.** Both native references now have a [complete paper proof](https://github.com/YinzhuCheng/one-third-two-thirds/blob/fa173cba011c93cfb1b4eef9990e880ecab75e60/research/d9/D9_W5_NATIVE_229_LATE1_EARLY6_FIXED_ACCOUNT_2026-12-10.md). The finite audit below is retained as independent evidence, not a required proof dependency.


**Scope.** A structured finite replacement of one common sign obligation, not a paper close of the branch or an exact-width coverage claim.

## Source interface

In the pinned two-chain source, the nonterminal continuation of #112 ref 5 has canonical next predecessor mask 47 in branch #229. Its new core masks are \((0,0,1,1,2,5,13,47,47)\), in zero-based canonical labels. The first two original references, covered in this note, are 012345678 and 012345687, both mode 0, with indexed weights \((3,1),(6,1),(9,1)\). On complete orders they give the identical signed count
\[
T=N_{32}+N_{43}+N_{54}-N.
\]
Deleting canonical label 8 recovers the #112 ref 5 mode-1 parent. This is the proper-extension case \(Q\subsetneq K\) with the actual next mark in \(K\), not the old terminal support condition. No parent terminal constraint is imported.

## Exact paper counting and remaining sign problem

Fix the true exterior order and retain all names except 4, 7, 8. Let \(g\) be a legal hole for 4, and \(I_7,I_8\) the actual retained-word insertion-hole sets of 7, 8. The latter are incomparable and have identical core predecessor set \(\{0,1,2,3,5\}\) but can have different true exterior successors. Inserting 4 duplicates its hole for an eligible label. Thus the joint return weight at \(g\) is
\[
\mu_g=(|I_7|+[g\in I_7])(|I_8|+[g\in I_8])
      +|I_7\cap I_8|+[g\in I_7\cap I_8].
\]
The extra term gives both relative orders when the last two names share a hole. The score on the returned word does not involve their relative order. If \(J\) is the set of 4-holes between retained labels 3 and 5, the partial score is exactly
\[
[3<2]\sum_g\mu_g + \operatorname{sgn}(\operatorname{pos}(3)-\operatorname{pos}(5))\sum_{g\in J}\mu_g .
\]
Only \(2<3<5\) can give a negative held word, and its debt is \(\mu(J)\). Swapping 2 and 3, when permitted by the true exterior deadline, leaves both shared releases and all the return weights unchanged. The donor then has only the weight outside the longer interval (old 2 to 5). Its sufficiency does not follow merely from legality, and an actual exterior successor of 2 can block the swap.

A true nonterminal width-5, \(\Delta=9\) fixture appends transitive masks \((5,543,1567,543,7775,15999)\) at labels 9–14. On exterior tape \(9,10,11,12,13,14\), the retained word \(0,2,1,3,9,10,5,6,11,12,13,14\) gives three holes for 4 of weight 42 apiece, two strictly between 3 and 5, so \(T=-84\). In particular the real relation \(3<10\) stops a direct swap of 3 and 5. A separate retained word on the very same tape, \(0,1,3,2,5,6,9,10,11,12,13,14\), has \(T=342\). This is not a proof that all held debts can be assigned disjoint donors. Replacing the final mask by 16127 makes the true deadlines of 7, 8 unequal (5 and 6) without changing width or exceeding D9.

## Independent integer sign audit

For any fixed exterior tape, let \(h_i\) be the number of exterior points before the first true successor of \(i\), or the whole exterior length if there is none. Because the native core is an ideal, these are deadlines, not releases; all first \(h_i\) exterior names are genuinely incomparable with \(i\). Subtract the core incomparable counts from 9. The resulting caps are \((7,4,6,5,2,5,4,6,6)\); also \(i<j\) forces \(h_i\le h_j\). Exterior points after the maximum deadline are a fixed suffix; if there is a next exterior point, it must be appended after the core. We may represent even the truncated end by one such dummy final point, which does not change the count or score.

Enumerate all integer deadline vectors obeying just these caps and marked order constraints. For each, use a two-coordinate DP \((S,z)\) over placed core labels and the length of the placed exterior prefix. Store mass and accumulated number of paid comparisons. Append a core label if all masked predecessors are present and \(z\le h_i\); its paid count increases by one exactly for \(i=2,3,4\) when respectively \(3,4,5\in S\). Append the next exterior point iff all labels with deadline \(z\) are present. At the end subtract mass from the paid count. Independently, fix each of 690 true core words and restore the exterior tape in order with these deadlines; its counts agree.

| Audit quantity | Value |
|---|---:|
| Conservative signatures | 34,215 |
| Sum of \(N\) over signatures | 2,299,453,984 |
| Sum of \(T\) over signatures | 387,307,978 |
| Minimum \(T\) | 168 |
| Minimum \(T/N\) | \(121/2769\) |

The relative minimum is \((N,T)=(88608,3872)\) at \(h=(0,1,0,1,1,5,4,6,6)\), attained on the indicated exterior tape. The bound is shared by refs 1–2: two source references, one sign kernel. The local insertion identity and exact countercontrol narrow the remaining paper task to a genuine between-3-and-5 interval debt; this does not eliminate the finite sign audit.


The native bank includes a [third, separately scored reference](./D9_W5_NATIVE_229_R3_SOURCE_AND_TWO_PAPER_ROOMS_2026-12-10.md). Its score is not covered here.
