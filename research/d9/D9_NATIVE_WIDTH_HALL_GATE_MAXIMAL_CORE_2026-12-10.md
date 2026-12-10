# Native width gates from a maximal core: an exact Hall-deficiency formula

## General statement

Let \(Q\) be a genuine marked ideal of a finite poset \(P\), \(X=P\setminus Q\), and \(A=\operatorname{Max}(Q)\). Assume that \(|A|=\omega(Q)=w_0\). For each actual exterior label \(x\in X\), let \(S(x)=\{a\in A:a<x\}\), using real predecessor incidences of \(P\). Then the width is
\[
\boxed{\omega(P)=w_0+\max_{\substack{B\subseteq X\\B\ \text{an actual antichain}}}
 \left(|B|-\left|\bigcup_{x\in B} S(x)\right|\right).}
\tag{1}
\]
The empty antichain is allowed. In particular keeping width \(w_0\) is exactly the Hall inequality \(|\bigcup_{x\in B}S(x)|\ge |B|\) on **exterior antichains**, not on arbitrary portions of a chosen exterior tape. More generally width at most \(w_0+d\) means every such deficiency is at most \(d\). Equivalently, for purposes of width alone, the induced poset on \(A\cup X\) has exactly the original width.

Take a Dilworth chain cover of \(Q\) by \(w_0\) chains. Every old maximal element is a distinct chain top, because there are \(w_0\) such maximal elements. For any genuine upset \(U\subseteq Q\), a chain meeting \(U\) contains its top in \(U\), so \(U\)'s width equals \(|U\cap A|\): the retained chains give the upper bound and their original tops the lower bound. For exterior antichain \(B\), its common old incomparable set is the upset
\[
Q\setminus\bigcup_{x\in B}\bigl(D_P(x)\cap Q\bigr).
\]
Indeed \(Q\) is an ideal, so no exterior point precedes an old point. Its retained chain maxima are \(A\setminus\bigcup S(x)\). Split any actual antichain between \(Q\) and \(X\) for the upper bound in (1); for each \(B\), append all the retained actual old tops for equality. The same argument is already exact on \(A\cup X\).

## True continuation examples

- In **#498**, the true nine-name core has four maxima \(A=\{3,6,7,8\}\) and true width four. Thus every exterior point of an exact width-four native continuation must be above at least one of these four marks. If the first actual exterior is incomparable with 3, it must be above 6, 7 or 8, giving the h-zero gate used in [the native #498 paper subcase](./D9_W4_NATIVE_498_R1_H6_ZERO_PAPER_2026-12-10.md). This singleton test is exact for the core plus that single point; the full formula supplies the further genuine pair/triple constraints for later points. In particular, all exterior points whose *only* old maximal predecessor is the same particular mark form an actual chain in any width-four continuation.
- In the **#230** core, the actual maxima are \(4,7,8\) and the old width is three (e.g. a three-chain cover and these three maxima). Within exact width five, (1) bounds the exterior-antichain deficiency by two. For example exterior marks with no predecessor among those three actual old maxima induce width at most two. They do not have to be a total chain in width five.

The kernel is exact for width but **not** a linear-extension or paid-score reduction: deleting nonmaximal old names can change true masses and comparison ratios. Retain all original names, true slots, and the same scoring word when using (1) as a native entrance restriction. Also keep genuine exterior incomparability, not apparent order in a serialized extension. Cores with fewer maximal points than their width do not meet the theorem's hypothesis; a dominance argument cannot substitute their old maximal set without a new proof.
