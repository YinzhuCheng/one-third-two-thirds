# A native first-support interface for canonical lower ideals

**Status:** structural handoff and worked calibration; not an additional grade promotion. The general projection counterexample is about canonical labels, not the original \(1/3\)–\(2/3\) conclusion.

Let \(K=P\setminus U(c)\), with \(U(c)\) strict, be canonically labeled by the lexicographically least full strict predecessor-mask sequence with its specified first labels fixed. Let \(Q\) be its first \(m\) labels, a true initial ideal. Let \(F\) be the first point in a physically allowed exterior word. Its complete predecessor set \(T=D(F)\) is an ideal in \(Q\), since no other outside point can precede this first letter.

If \(c\notin T\), then \(F\in K\). If \(F\) waits for the last label of \(Q\), its corresponding bit alone exceeds that last label's own predecessor mask. If it does not, one may move \(F\) just before the last label, leaving all earlier masks and the fixed head unchanged; canonicality therefore forces \(\operatorname{mask}(T)\) to be at least the last mask. If the post-head masks are strictly increasing, this test suffices to preserve the head under adding only \(F\) to \(Q\) when \(F\in K\), provided the other native structural requirements still hold. An equality at the last step does not change the mask prefix: in this smaller model the two terminal labels have the same predecessor set and no successors. If \(c\in T\), then \(F\notin K\), and its addition leaves the complete \(K\) unchanged.

## Exact reachability with a complete \(K\)

The points of \(K\setminus(D(c)\cup\{c\})\) are all incomparable with \(c\), so D9 gives
\[
|K|\le 10+|D(c)|.
\]
If the source restrictions only test the complete \(K\), its named prefix, actual stop, and the checked physical degree/width and outside-support constraints, one may therefore test support reachability against a bounded **complete** \(K\), not just a projected first-letter model. For \(c\notin T\), a witness has a point \(F\in\min(K\setminus Q)\) with \(D(F)=T\); for \(c\in T\) it retains a complete legal \(K\) and adds an exterior point \(F\) above exactly \(T\). Necessity follows by retaining \(K\cup\{F\}\) from a full witness. Sufficiency follows when the resulting model meets the stated physical and native requirements. If exact width \(w\le10\) matters, and enlarging \(P\) without changing \(K\) is permitted by the source, take the ordinal sum with an antichain of size \(w\) above everything. The degree budget and \(K\) are unchanged. This padding is not allowed if the source demands \(K=P\), fixes its terminal condition differently, or tests a relation on the whole \(P\) not preserved by padding. In particular it is no guarantee about majority assumptions.

## Worked transfer, not a new P entry

For already accepted [W5 zero-based #110/r2, native cid111/r2 ord349](https://github.com/YinzhuCheng/one-third-two-thirds/blob/b4c8a157f12a4c49edb97c26c6781cbb835bb792/research/d9/D9_W5_NATIVE110_R2_TWO_INVERSE_TRUE_HEAD_INSERTIONS_PAPER.md), the physical masks are \((0,0,1,1,2,5,13,39)\), reference `01235476`. In the structural source regime the containment-minimal first supports are \(19,39,45,77\). A support containing \(c\) contains 19. Otherwise it is at least 39 by canonicality; containing \(S\) or \(W\) gives 39 or 77, and containing \(R\) with its support 37 still needs \(b\) or \(v\), giving 39 or 45. The four single-point completions have widths \(3,4,4,3\) and max incomparability degrees \(6,7,7,7\). Additional source filters must still be checked separately. This worked example tests the interface rather than recalculating the accepted score.

## Why projecting to \(Q\cup\{F\}\) may fail

The legitimate \(K\) with masks \((0,0,1,1,2,7,7,13,39,71)\) has width 4 and maximum incomparability degree 8. The first five labels are fixed, the later full sequence is canonical, and the supported point 71 can genuinely be chosen first outside \(Q\). Removing the point with mask 39 and canonicalizing the reduced model may exchange labels 5 and 6, turning 71 into 39. Thus dropping the rest of \(K\) can produce a false exclusion of a genuine named entrance. The safe proof interface retains the full canonical \(K\), or justifies dropping it for a precise strict-mask regime.

Related completed physical audit: [cid165/r8](https://github.com/YinzhuCheng/one-third-two-thirds/blob/b4c8a157f12a4c49edb97c26c6781cbb835bb792/research/d9/D9_CID165_R8_FIRST_SUPPORT_19_PAPER_AUDIT_2026-12-15.md). A structural gate computation neither banks positivity of the original score nor establishes any current F/P status.
