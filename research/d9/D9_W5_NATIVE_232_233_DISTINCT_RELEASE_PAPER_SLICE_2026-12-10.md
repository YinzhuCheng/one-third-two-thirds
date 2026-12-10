# Width five: native #232/#233, a distinct-release paper slice

## Original source and scope

In the pinned Fathi v22 ZIP member `continuation_085/verification/degree_nine/two_chain/length_two_certificates.json` (uncompressed SHA-256 `7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83`), the zero-based rows #232 and #233 have core predecessor masks
\[
 (0,0,1,1,2,5,13,47,109)\quad\hbox{and}\quad(0,0,1,1,2,5,13,47,111).
\]
Both have original mode-0 references `012345678` and `012345687` with the identical signed score \(T=[3<2]+[4<3]+[5<4]-1\). Pointwise equality within either source row means it is unnecessary to repropose the same two scores as separate problems. The ordinary window on 7 is released by \(\{0,1,2,3,5\}\). The window on 8 is released by \(\{0,2,3,5,6\}\) for #232 and by that set together with actual 1 for #233; neither latter release may be replaced by the release of 7.

The marked core has width **three**: the three chains \((0,2,5,7),(1,4),(3,6,8)\) cover it and \(\{1,2,3\}\) is an antichain. This does not bound the ambient width by three. For #232 append two genuine exterior names 9,10 with the same predecessor mask 109 and no comparison between them. The actual antichain \(\{4,7,8,9,10\}\), the chain cover \((0,2,5,7),(1,4),(3,6,8),(9),(10)\), and the degree vector \((2,8,3,4,9,4,4,5,5,5,5)\) give true width five and maximum incomparable degree nine. The exterior minimization can still choose 47 before the names of mask109, and the three tied choices of the latter mask are symmetric. No assertion is made about absence of a balanced pair in that fixture. The score audit below does not use the fixture as a premise.

## A real ordered-slot payment on a paired scaffold

Fix a literal exterior order and a retained word obtained by removing actual 4,7,8. Suppose the exchange of actual positions of 2 and 3 gives another genuine retained word, with both 2 and 3 before 5 and 6. In both words suppose 5 immediately follows the later of these two marks in the literal retained word, including exterior names. Also require that 4 is allowed in the real exterior gap of 5 (if release excludes a particular slot, omit it). These are **local positional hypotheses**, not original source implications. Pair by the unordered physical positions of 2,3. The real omitted windows of 7 and 8 are unchanged under this exchange: both releases require both 2 and 3, and all other relations with the retained word stay fixed. The actual 4 release is 1 and its available holes are identical on the paired retained words. All three removed labels are mutually incomparable in the core.

Measure 4 against the earlier and later of the two fixed positions. The paired score before returning 7 and 8 is
\[
 -1+2[4<\text{earlier}(2,3)]
     +[4\text{ between }2,3]+2[5<4].
\]
Its only potentially negative physical slot is the one between the later mark and 5. If legal, the slot immediately after 5 is also legal: it remains in the same real exterior gap and is still after 1. It has score \(+1\).

Write \(I_7,I_8\) for the actual intervals of original ranked holes before inserting 4, and \(g\) for the inserted slot of 4. Returning 7,8 has multiplicity
\[
 (|I_7|+[g\in I_7])(|I_8|+[g\in I_8])
    +|I_7\cap I_8|+[g\in I_7\cap I_8].
\]
This counts two different literal orders in a common hole, and never equates the two actual intervals. The negative slot is before 5, outside both windows; its multiplicity is therefore no greater than the immediately following positive slot's. Other slots are nonnegative. This pays net zero or better for each disjoint paired scaffold; it is strictly positive, for example, when an actual available 4 slot precedes both 2 and 3 and both return windows are nonempty.

## Grouped extension: one real 6 in the corridor, in the same gap

The adjacent proof can be extended without spending its later scaffold twice. Suppose the actual later of 2 and 3, 6, and 5 occur consecutively in the same exterior gap of the retained word, in that order. In addition to the common legal \(2\leftrightarrow3\) exchange, exchange the adjacent true 5 and 6. This is legal: they are incomparable in the core, their true predecessors have already occurred, and they trade positions in the very same actual exterior gap. The paired scaffolds now read, schematically,
\[
 A:\ \mathrm{later}(2,3),6,5,\qquad
 B:\ \mathrm{later}(2,3),5,6 .
\]
Their earlier 2/3 position and all other places, including the exterior tape, stay the same. The omitted 8 retains its rank release because it requires both 5 and 6 and its other actual predecessors do not move. The true interval for 7 in \(B\) gains the ranked hole immediately after 5 because 7 needs 5 but not 6. Thus the pre-insertion return counts satisfy \(C_B\ge C_A\), where \(C_A,C_B\) are \(|I_7||I_8|+|I_7\cap I_8|\) on the respective actual scaffold.

If 1 is not earlier than the corridor or 4's cutoff does not allow this gap, every slot in question is absent and there is no debt. Otherwise they are all genuine. In \(A\) there are two slots of paired score \(-1\) before 5, and the next slot after 5 has score \(+1\). In \(B\) there is one such negative slot and two positive slots (between 5,6 and immediately after 6). All negative slots are outside both omitted intervals, so use their exact base counts. Each positive slot has at least its base count. The total over this joint group is at least \(-2C_A+C_A-C_B+2C_B=C_B-C_A\ge0\), other slots being nonnegative. Pairing over the two actual \(2,3\) orders and their two neighboring \(5,6\) orders is reversible. Use this four-scaffold group instead of, not in addition to, the adjacent payment when its two corridors share a real gap and both scaffolds occur. It does not address an exterior point separating the late marks, or longer corridors.

## True scope check

In the width-five fixture above, fix exterior order \((9,10)\). The retained words `012356 9 10` and `013256 9 10` have exact \((N,T)=(135,-15)\) and \((135,105)\) respectively. Their common true net is 90. The neighboring real retained words `012365 9 10` and `013265 9 10` give \((108,-24)\) and \((108,72)\). They put 6 between the later of 2,3 and 5. The adjacent-slot payment alone is insufficient, but the four-scaffold group in the same actual early gap totals 138. The entire exterior tape has \((3360,963)\); these controls negate neither the full source score nor the possibility of a stronger grouped payment. They do show why importing the old common-release formula or requiring positivity on every unchanged retained word is unsafe.

A true cross-gap obstruction for the three-scaffold strategy is obtained on #232 by appending full predecessor masks \((18,18,18,3602,7698,15999)\). The first exterior points 9,10,11 are mutually incomparable above 4; the chain \(12<13<14\) is above all three. The graph has maximum incomparable degree 9 and width 5: \(\{2,3,9,10,11\}\) is an antichain; a chain cover is \((0,2,5,7),(3,6,8),(1,4,9,12,13,14),(10),(11)\). Keep the actual exterior order \(9,10,11,12,13,14\). Actual 4's cutoff stops before 9. Fix the retained early alternatives \(0,2,1,3\) and \(0,3,1,2\), and pair them across the three genuine suffixes
\[
 (6,9,5,10,11,12,13,14),\quad
 (6,5,9,10,11,12,13,14),\quad
 (5,6,9,10,11,12,13,14).
\]
The exact respective paired signed totals are \(-84,-40,+87\), for combined \(-37\). Moving 5 earlier across this real exterior point, followed by the early 5/6 exchange, is therefore not sufficient with the rank of actual 1 held fixed. This is a failure of a small proof account, not a failure of the native score on a complete exterior tape.
 
The new proof removes a local ordinal check on this slice alone. It does not close #232 or #233 over all genuine positions.
