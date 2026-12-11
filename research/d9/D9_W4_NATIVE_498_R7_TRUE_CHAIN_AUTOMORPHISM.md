# Width four §5.1 #498 r7: exact exchange of the two actual roof chains

The [original native source list](./D9_W4_NATIVE_498_R2_R6_R11_SHARED_TRUE_TWO_CHAIN_PAPER_2026-12-10.md) records r7 as literal \(\texttt{012354687}\), mode 0, with native raw entries \(\texttt{[[1,3],[5,1],[6,2],[8,3],[15,2],[16,2]]}\). Its paid multiset is
\[
 3[21]+[53]+2[45]+3[64]+2[86]+2[78].
\]
Its signed score triples this sum and subtracts 13 per true word.

Use the whole-core permutation \(\pi=(4\ 5)(7\ 8)\), fixing \(0,1,2,3,6\). This interchanges the actual chains \(4<7\) and \(5<8\) and is a core automorphism. Transport **every** exterior incidence with the renamed core, leaving the real exterior names and their tape unchanged. The resulting marked physical poset has the same width, incomparable degrees, original fixed base conditions and actual windows, with the corresponding labels permuted. Relabeling all words is a bijection and preserves each literal tie order. On this transported problem the r7 score is exactly the r1 score, term by term:
\[
 21\leftrightarrow21,\quad
 53\leftrightarrow43,\quad45\leftrightarrow54,\quad
 64\leftrightarrow65,\quad86\leftrightarrow76,\quad78\leftrightarrow87.
\]

The complete [r1 true-tape guard](./D9_W4_NATIVE_498_R1_LONG_ROOTS_AND_FULL_REFERENCE_2026-12-10.md), including its earlier zero-cutoff rooms, uses real width four, actual physical cutoffs and the marked shape. In particular its genuine entry when \(h_3>0\) is \(\min(h_6,h_7,h_8)=0\), invariant under this permutation; it does not require the transported numbering to remain the canonical one. The other stated conditions \(h_0=0\), D9 caps and predecessor implications also persist. Therefore it supplies the same strict inequality on every actual r7 tape. This transfer does not treat the old cutoff vector as invariant under renaming, nor does it use a new local payer.

Proof grade: **pure paper**. It inherits the [complete removal of r1's last true short-root matrices](./D9_W4_NATIVE_498_R1_ALL_SHORT_ROOT_CUTOFFS_2026-12-10.md#the-last-equal-short-root-guard); no sign matrix is needed for r7. This is the original r7 reference at native row #498, not ambient width four.
