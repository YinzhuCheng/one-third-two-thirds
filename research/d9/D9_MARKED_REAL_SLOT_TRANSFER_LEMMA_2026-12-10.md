# Marked real-slot transfer: common counting layer for comparable and incomparable reinsertion

Fix an actual total word \(w\) on the retained points of a finite poset. Let \(R\) be the omitted named points. For each \(i\in R\), let \(G_i\) be the real set of gaps allowed by its predecessors and successors in \(w\). Use the actual induced poset \(P_R\), so no relation between omitted points is discarded.

**Real-slot transfer lemma.** Take a sequence of ideals of \(P_R\),
\[
\varnothing=I_{-1}\subseteq I_0\subseteq\cdots\subseteq I_m=R,
\qquad S_g=I_g\setminus I_{g-1},\quad g\in G_i\ (i\in S_g).
\]
The number of completions of this exact ideal sequence is \(\prod_g e(P_R[S_g])\), where \(e\) denotes the number of actual linear extensions. Conversely every complete extension over \(w\) occurs once in this sum. Equal gaps require the indicated true intra-gap order.

Proof: after each gap the set of inserted omitted labels must be an ideal. Any extension of each gap's induced order can be concatenated with the retained word; its real gap bounds enforce all omitted–retained relations and the ideal sequence enforces the rest. The actual retained word and gap subwords are uniquely recovered by deletion.

A true comparison moment is obtained by marking its indicator: if its endpoints belong to different gaps or one is retained, it is decided by the actual gap placement; if both are in the same gap, use the actual comparison count in that gap instead of its \(e\). A signed sum is taken on the resulting common mass, not on independently optimized comparison terms. Relabeling transports both the real bounds and the marked comparisons; transporting only one is not a valid argument.

**Three reusable consequences.**
1. Omitted labels form an antichain: \(e(P_R[S])=|S|!\). Grouping each in-gap permutation by cycles gives the existing insertion/intersection formula, including the \(|G_i\cap G_j|\) correction for two labels.
2. Actual chain \(i<k\) and singleton \(j\) incomparable to that chain: for real holes \(r\le s\) of \(i,k\) and hole \(t\) of \(j\), the exact mass is \(1+[r=t]+[s=t]\). The marked count for \(i<j\) is
\[
[t>r](1+[t=s])+[t=r](1+[r=s]).
\]
When all three share a hole, the mass is three, not six and not one: the moment is two. This is the local mechanism in the width-four #352 r2 signed roof, whose full positivity still uses the native gates and endpoint inequalities.
3. If the retained word is external to an ideal core, each core label has only a true maximum gap. Every score on the same labeled core and same outer word reads the same marked transfer table. This explains why width-five #107 r2/r3 can share a proof, and separately why r4/r5/r6 can share one; the two scores are distinct, so their strict lower bounds do not follow from one another. A true core automorphism identifies tables only after transporting the exterior deadlines too. Width-four #227 r1/r2 is this latter case, with no change to the finite proof underlying r1.

**Boundary:** this is a common exact counting theorem, not a general positivity theorem. It does not validate coarsening of the signed score before applying a negative part. In #107 r4–r6 even the twin swap leaves two true local blocks at -5, while the same complete exterior word is positive. Use the same signed fibers before taking maxima, minima or negative parts. In the window model the antichain specialization is precisely the factorial weight; in a mixed roof the comparable specialization replaces it, rather than inventing independent gaps.
