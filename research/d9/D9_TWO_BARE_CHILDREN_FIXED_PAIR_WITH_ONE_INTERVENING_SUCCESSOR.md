# Fixed balanced pair for two real bare children with at most one intervening v-successor

## Statement

In the original finite poset P fix actual distinct incomparable \(E,F\) with complete strict predecessor sets
\[
D(u)=D(v)=\{a\},\qquad D(r)=\{a,b,u\},\qquad
D(E)=\{a,b,u,r\},\qquad D(F)=\{a,b,v\}.
\]
The names \(a,b,u,v,r\) are the true marked roles (in C77, r is the parent root r0), with \(u,v\) incomparable, \(r\parallel v\). Assume \(U(E)=U(F)\) for the complete strict successor sets in the original P. Every strict successor of v other than F must be above r, with at most one actual exception \(G\). If this \(G\) exists, require \(u<G\). The possible exception is determined by this actual full-poset predecessor/successor predicate, not selected anew in a word. In particular any strict successor of G is above r: it is a strict v-successor, is not G, and cannot be F because \(D(F)\) is complete and does not contain G; thus it is nonexceptional.

Then the fixed original comparison obeys
\[
N(F<E)\le2N(E<F),\qquad N(E<F)\le2N(F<E).
\]
In particular \((E,F)\) is a fixed balanced pair, under the whole original uniform law. No ambient width or vertex counting is needed. Width-five/D9 and status of original reference matter only in the source application. An actual b-only F can coexist with E and the true \(B<U\) stage in this theorem.

## Forward maps

All replacement positions below mean positions of the displayed actual labels; all intervening letters stay where they are. Original source words satisfy \(F<E\). They fall into three exhaustive genuine classes, because \(u<r<E\).

1. If \(r<F\), swap the actual \(F,E\) positions. E's complete predecessors are already before old F, and F's complete predecessors remain before it when F moves later. No true successor of F is crossed, since every one is also an E-successor.
2. If \(u<F<r<E\), replace the displayed named order \((F,r,E)\) by \((r,E,F)\). At old F, b and u already precede the new r, so r is legal; at old r, the new E has exactly its true predecessor set before it; the late F again crosses no genuine successor because the two upper sets agree. In both of these first branches \(v<E_{\rm image}\), since v was already before old F. Each map is injective within its source class, recovering by the named positions. Thus their total contribution to any image in this side is at most two, whether or not the two maps collide.
3. If \(F<u<r<E\), then \(v<F<u\). When there is no exceptional G before old r, replace the actual named positions \((v,F,u,r,E)\) by \((u,r,E,v,F)\). At old v, a already precedes the new u; at old F, b is already present and the new u precedes r; at old u, E now has all its complete true predecessors. The new v occupies old r: every nonexceptional strict v-successor other than F follows old r by the true hypothesis, and G if it exists was assumed not before old r. So v crosses none of its true successors apart from F, which is explicitly moved to old E after v. F in that late position crosses no genuine successor because its upper set equals E's.
   
   If the fixed exception G occurs before old r, it must satisfy \(u<G<r\) in this extension. Use instead the six-position replacement
   \[
   (v,F,u,G,r,E)\longmapsto(u,r,E,v,G,F).
   \]
   The same predecessor checks for u,r,E hold. The new v is at old G, before all its nonexceptional successors (they were after old r), and G moves to old r. As proved from the real exception condition, every strict successor of G lies after old r, so none is crossed. The genuine predecessor v of G still precedes it, and no other G predecessor is moved to the wrong side (F cannot be one, for then G would be an F-successor and hence an E-successor, impossible before old E). F is again moved to old E, before all common successors.
   
   Both maps in this third class have \(E_{\rm image}<v\), disjoint from the image side of classes 1 and 2. For fixed choice of five or six named positions each is injective by its inverse permutation. At most two images can therefore collide here; no assumption that they cannot collide is needed. With zero possible G, only the first map of this type is needed.

This proves the first factor-two count without assuming independent blockers, and only uses the single genuine exceptional letter when it is actually before old r.

## Reverse maps

For a source \(E<F\), the only possible missing predecessor of F before E is v. If \(v<E\), swap the true \(E,F\). Otherwise \(E<v<F\); rotate the named positions \((E,v,F)\to(v,F,E)\). The new v has a before it, and b and the new v precede F at old v. E moves later never crossing any strict successor because the real upper sets agree. In both cases the named-position map is injective in its class, so the inverse direction has at most two preimages per image. Together the two counts establish \(1/3\le P(E<F)\le2/3\).

## Genuine admissibility and proof boundary

For a concrete exact width-five D9 instance including the exceptional G, take actual complete masks on \(a,b,u,v,r,r_1,r_2,E,F,G\):
\[
(0,0,1,1,7,7,7,23,11,13).
\]
Here \(U(E)=U(F)=\varnothing\), and G is the one genuine exception \(u<G,\ v<G,\ r\parallel G\). Width five is shown by the real antichain \(\{E,F,G,r_1,r_2\}\) and chain cover \((a,u,r,E),(b,F),(v,G),(r_1),(r_2)\). All actual incomparability degrees are \(\le6\). The true reference \(a,b,u,v,r,r_1,r_2,E,F,G\) places E after both other roots, and the true word \(a,b,v,F,u,G,r,E,r_1,r_2\) witnesses \(B<U\) and activates the six-position case. For optional exact calibration \(Z=4620\) and \(N(E<F)=1774\) for these masks; the injection above, not those counts, proves the full theorem.

Raw23 supplies only a true E and does **not** force a real F with this complete predecessor set. In particular a genuine b-only F may have v-only actual exterior ancestors. Nor does raw23 force \(U(F)=U(E)\), true inclusion in \(U(r)\) for all other successors of v, or the bound of one exceptional G. If there are two actual such exceptional labels, moving v and all earlier v-successors might require an additional permutation class with no bound of two inverse images; this result does not claim that extension. This is a real original-P pair exit under its stated predicates, not an entire original source-key proof or a per-exterior choice of scored pair.

## Different fixed-bank obstruction on the unclosed real side

There is a genuine \(v\)-first \(B<U\) failure of the proposed score \(10\delta(u<b)+\delta(r<v)+11\delta(r_1<r)+12\delta(r_2<r_1)+15\delta(E<r_2)\), even after the root one-blocker shortcut is excluded. On the actual 14-label poset with full masks
\[
(0,0,1,1,7,7,7,23,11,287,831,1855,3967,8063)
\]
the six final marks are a genuine chain with cutoffs \((a,b,u,v,r,r_1,r_2,E)=(0,0,1,0,1,2,4,6)\). First actual exterior F has mask11. The true raw counts are \(Z=5590\) and the five centered scores \((38,-2116,92,452,-736)\), giving total \(-6340\). The real E upper set is empty, whereas \(U(F)\ne\varnothing\), so the fixed pair lemma is not presumed. The true root upper differences include E and the different chain suffixes, with at least two strict differences on one side for every root pair: r versus r1 has its extra actual E plus one additional chain point; others have more. D9 follows from true marked caps and actual chain exterior, max degree 9 at E. Overall width is at most five (four marked antichain plus the exterior chain); adding a top ordinal-sum antichain of five makes exact W5 without altering signed proportions or D9. The stated fixed bank itself fails on the real allowed side, not the balance conclusion.


## Sharp boundary of this inverse-image argument, not a balance counterexample

With **two** true exceptional labels, the obvious shift of all v-successors before old r is not a factor-two map. A genuine width-five D9 fixture takes the exceptional example above and adds \(G_2\) with complete mask \(525=13+2^9\), where \(G_1\) is the previous raw9 G of mask 13. Thus \(v,u<G_1<G_2\), both G labels miss r, and the D23 child E and actual F remain true as before with equal empty upper sets. The same width-five antichain and a chain cover extending \((v,G_1)\) by \(G_2\) verify exact width. Each degree remains at most 7. After fixing common a,b before the displayed block and r1,r2 after it, each of the three genuinely legal source blocks
\[
v\,F\,u\,r\,G_1\,G_2\,E,\qquad
v\,F\,u\,G_1\,r\,G_2\,E,\qquad
v\,F\,u\,G_1\,G_2\,r\,E
\]
maps to the identical target
\[
u\,r\,E\,v\,G_1\,G_2\,F
\]
by the natural zero-, one-, or two-exception shift of the proof. The one-position and two-position shifts are legal in this fixture; it is their joint inverse count, not order preservation, that fails. This exact witness prevents simply increasing the exception cap in the argument. It does not say \((E,F)\) is unbalanced, nor that another disjoint donor cannot pay the extra source.
