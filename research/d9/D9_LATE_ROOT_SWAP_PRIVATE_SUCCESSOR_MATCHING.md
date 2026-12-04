# D9 supplement: matched private successors repair the late minority swap

Let the original finite poset have a singleton minority minimum b and a private ideal A for the other side. Let x∈A have complete predecessor set L (the ordinal stem {a1,a2} in the native D9 application). All private points are incomparable with b. Work in the true late cohort after all of L precedes b (in D9, a2<b). Let F=U(b)\U(x), using strict upper sets. Suppose that for each f∈F there is a distinct private point r_f with complete strict predecessor set L∪{x} and U(f)⊆U(r_f) in the original ambient poset. This implies that F is an antichain: if f<f' both lay in F, then f'∈U(f)⊆U(r_f)⊆U(x), a contradiction.

Then the true conditional probability of b<x on the late cohort is at most one half, irrespective of degrees or widths. The D9 native entry with P(b<a2)<1/3 and P(b<x)>2/3 is impossible on this class.

## Proof

Take any true extension in the late cohort with b<x. Swap the two labels b,x. For every f∈F that originally lies strictly between them, also simultaneously swap f with its dedicated r_f. The point r_f originally lies after x; after the moves it lies between the new x and b. Order among all other labels is unchanged.

The new x lies after all of L and has only moved earlier relative to unexchanged successors. The new b has no predecessors. Each original b successor before the new b slot must be one of the moved f: an element of U(x) cannot lie before the original x, and no original b successor preceded b. For exchanged r_f its only predecessors L and x have already occurred, while moving r_f earlier cannot hurt its other upper restrictions. For exchanged f its predecessors other than b were already before its original slot and stay there: they cannot include x or any private point r_g above x since f∉U(x), and among F no two are comparable. Its successors are all strictly above r_f and are originally after r_f's old slot. They are not exchanged: no element of F succeeds f by the antichain hypothesis, and private r_g cannot have a common point as predecessor (also r_g has complete lower set L∪{x}). Thus the new f meets its upper restrictions and follows the new b. Each f is incomparable with each r_g: f∉U(x), and the private ideal rules out f<r_g. The r_f are distinct and pairwise incomparable by their equal complete lower sets. This validates the simultaneous operation with the true labels, including when the f/r orders differ.

In the resulting true x<b extension, the selected move subset is recovered exactly by testing which r_f lie between x and b. Unmoved r_f remain after the new b; moved r_f lie in the original middle interval. Therefore applying the corresponding swaps recovers the unique original extension. The injection preserves the late cohort. On the complementary early cohort b<a2, b<x always in the D9 native setting, so P(b<x)≤s+(1−s)/2=(1+s)/2<2/3.

This is an alternative to the fixed-pair deadline inequality, not a limit case of requiring x below every common point. If F={f} and f is maximal in the whole ambient poset, upper-set inclusion is automatic, so one true private point with complete lower set L∪{x} is enough.

## Physical control beyond the simple common-gate rule

Use the native a1<a2<x,y,z stem; private x<r and y<u<v, so u,v are precisely two same-parent private exceptions incomparable with x. Common e waits for b,r, while f waits for b,y; they are maximal and incomparable. Choose x. Then F={f}, r is its witness, original width four (chain cover (a1,a2,x,r,e),(y,u,v),(b,f),(z); antichain b,x,y,z) and maximum incomparable degree eight. Genuine first common f can occur with t=1 and waits for only y, not for x. No fixed two-root pair can obey the earlier mixed-gate prerequisite test at f, which has no private nonminimal predecessor and only one root predecessor. Nevertheless the injection applies.

Independent arithmetic control by genuine whole-poset ideal count: N=5721, early b<a2 count=1680, all b<x count=3381; true late N=4041, b<x=1701 and x<b=2340. There is no claim that the real sample is all-high or a counterexample. This proof gives a true ambient sufficient condition, not a determination of any current native source records or literal weights.

## Hall obstruction for counterexample classification

For each true root x, form the bipartite graph from F to the true private points with complete predecessor set L∪{x}. Join f,r when U(f)⊆U(r). The theorem rules out any native all-high instance in which some x has a matching of all of F. By the finite matching theorem, a genuine all-high instance therefore forces a nonempty set of common exceptions whose compatible private successors are fewer than the exceptions. This is a structural restriction on the actual exterior and gives a new classification axis, not a claim that the current private certificates force a matching.

## Independent multi-match check

An independent verification found legal and distinct images for every one of the 396 late b-before-x words in a two-match case (920 late and 1,448 overall). In order a1,a2,b,x,y,r,s,f,g,u,v, its full strict predecessor masks are `(0,1,0,3,3,11,11,23,23,191,351)`. Both common exceptions have genuine subsequent common points, whose constraints are met by the different private witnesses. The computation checks the control, not the proof. No coverage or literal-ledger change is claimed.
