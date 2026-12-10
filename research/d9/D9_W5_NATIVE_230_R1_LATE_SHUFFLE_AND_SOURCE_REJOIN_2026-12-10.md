# D9 width 5 #230 r1: late arrivals close the last local source branch

**Scope and grade.** This is a pure-paper replacement of the remaining late-arrival slices of the original #230 r1, with the actual first exterior above 4. The entire original r1 now has a structured mixed proof, since the already verified first-exterior-in-\(K\) and both-early slices still use shared finite checks. This does not prove #230 r2, the source gate entering #112 r5, or a width-five share.

The marked core is the native ideal with masks \((0,0,1,1,2,5,13,47,77)\), candidate word 012345678, mode 0, signed score in units of three
\[
T=[3<2]+2[4<3]+2[5<4]+[8<7]-2.
\]
Fix exactly one legal order of the exterior and let \(e_1\) be its first mark. Here \(e_1\) is in the original \(U(4)\), so 4 is earlier. An exterior exists for width five, since the core is covered by three chains \((0,2,5,7),(1,4),(3,6,8)\). In this proof early/late refers to the actual linear extension relative to \(e_1\), not to comparability with \(e_1\). The true upper cutoff of a late mark is at least 1, precisely because it cannot be a predecessor of \(e_1\). Its other exterior successors are later in the fixed exterior tape. No exterior point is a predecessor of any original mark.

## Case 1: label 3 is late

On every word \(2[4<3]=2\), so \(T\ge0\). If this slice occurs on the tape, fix the set of early names in one such word. Keeping those names early, one may place all the late original names in the first gap after \(e_1\), in a legal ordering of their induced core. The late set contains 7 and 8 (both depend on 3). They are incomparable, so choose an induced extension with \(8<7\), giving \(T\ge1\) on that word. Putting the late set in gap 1 is legal by the true cutoff condition above; it is only an existence witness for strictness, not an injective payment from words in another slice.

## Case 2: 3 is early, 2 is late

The early set is exactly \(\{0,1,3,4\}\); all of \(2,5,6,7,8\) are late, from the true core dependencies. Fix the *full* named suffix from \(e_1\) onward, including the named late core and all exterior points. The early labels comprise the independent chains \(0<3\) and \(1<4\); all six early interleavings are legal. Exterior successor incidences are unchanged as all four early labels precede every exterior point; any comparison with the fixed named late suffix is also unchanged. Swapping these two early chain strings via \(0\leftrightarrow1,3\leftrightarrow4\) negates the sign of the \(4<3\) comparison without renaming any committed exterior incidence.

The two remaining signed terms are \(T=-1+2[4<3]+[8<7]\), because \(3<2\) and \(4<5\) are fixed. The exact total for the six early interleavings is \(6[8<7]\). No margin is borrowed from the previously solved both-early branch, and no two suffixes share a supplier. Strictness on every tape with a nonempty slice follows by choosing the true gap-1 suffix \(2,6,8,5,7\) before the other exteriors, keeping all four actual early names early.

For a true width 5, maximum-incomparability-degree 9 check, append the predecessor masks \((27,495,495,1023,1023,1023)\) at names 9–14. The antichain \(\{10,11,12,13,14\}\) witnesses width five, attained: the core and new names admit the five chains \((0,2,5,7,10),(1,4,9,12),(3,6,8,11),(13),(14)\). The incomparability degrees in numeric order are \((2,6,4,4,9,6,5,4,5,7,6,6,4,4,4)\). On the true exterior tape \(9,10,11,12,13,14\) this 3-early/2-late slice has exactly 36 words and sum \(18\). One word is negative for each late pattern with \(7<8\) and initial \(3<4\); more precisely all three early orders of that orientation have score \(-1\) for each of the three such late suffixes. The scores \(-1,0,1,2\) each occur 9 times; this is precisely why the signed early shuffle is needed. This example checks the actual entrance geometry, not all the hypothesized original strict majority arrows at once.

## Disjoint native rejoin

For each true exterior tape first classify the physical \(e_1\) by the original set \(K=P\setminus U(4)\). If \(e_1\in K\), apply the [original-mask guard](./D9_W5_NATIVE_230_R1_INSIDE_K_FIRST_MASK_GUARD_2026-12-10.md). Otherwise split the true complete words into three accounts: both 2 and 3 early, 3 late, and 3 early with 2 late. In the first account apply the [all-6 exact guard](./D9_W5_NATIVE_230_R1_POOLED_MARKED87_GUARD_2026-12-10.md); the other two are the paper arguments above. Every nonempty account is strictly positive with the same paid directions. The two shared finite guards retain their proof grade; the late replacement introduces none. This changes only this native score obligation, not any effective descendants or preconditions of the parent.
