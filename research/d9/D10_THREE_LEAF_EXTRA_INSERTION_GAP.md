# A real extra insertion gap at maximum incomparability degree ten

This is a boundary of the proof of the [fixed five-comparison theorem](D9_THREE_LEAF_POSTW_DOUBLE_SUPPORT_PAPER.md), not a counterexample to its score or to the \(1/3\)–\(2/3\) conjecture.

## The exact loss in the proof

If a held mark has all its genuine predecessors in the retained ideal and has \(m\) genuine incomparable marks there, at most \(\Delta-m\) exterior points can occur in a retained linear extension before its first true exterior successor. In the normalization of the five-comparison proof, the Gamma shape of its cutoff length measured from the first exterior point is therefore at most \(\Delta-m\). This also holds when there is no successor, with the right endpoint convention.

In the true \(W=\xi,V>\xi\) sector, the lower bound is
\[
 E p\cdot59/10- (7/10)E(pz),
\]
where \(p,z\) are the corresponding nested actual sums of increments. Their moment ratio is \(E(pz)/Ep=z_0+\min(p_0,z_0)/p_0\) for positive shape \(p_0\). The double-predecessor mark \(x\) has \(m=2\); at degree 9, \(z_0\le7\), so the bound is at least \(3Ep/10\). At degree 10, \(z_0\le8\) gives only \(-4Ep/10\). The signed estimate, not the exact partition of linear extensions by a real order, loses its margin. The \(v,w\) cutoffs also gain one position; repairing this one sector is necessary but not sufficient for a full transfer.

## A realizable new slot, with a positive full score

In order \((a,b,u,v,w,x,y,e_1,\ldots,e_7)\), take the complete strict predecessor masks
\[
 (0,0,1,1,1,7,15,23,159,415,927,1951,3999,8095).
\]
The seven \(e_i\) form a chain. All are above \(w\); \(e_2,\ldots,e_7\) are also above \(v\). The other exterior point \(y\) is above \(v\), incomparable to the chain, and lies in the original \(K_w\) with mask 15. The eight exterior points are all incomparable with \(x\). The true width is four: \(\{b,u,v,w\}\) is an antichain and \((a,v,y),(b,x),(u),(w,e_1,\ldots,e_7)\) is a four-chain cover. The maximum degree is exactly 10, at \(x\). In the retained order \(e_1,\ldots,e_7,y\), \(W=\xi\), \(V\) is the second exterior time, and the \(x\) cutoff is the right endpoint. Thus the shape \(z_0=8\), not merely its relaxed bound, is realized.

Exact ideal recursion gives 3,000 extensions, of which 648 place \(b\) first. The five inverse counts \(N(v<u),N(w<v),N(x<w),N(u<b),N(w<u)\) are \(1152,1749,152,1176,1392\). The integer score with weights \((14,10,10,9,4)\) on \(3N-Z\) is \(12,870>0\). The count recurrence is \(E(I)=\sum_{z\in\max(I)}E(I\setminus\{z\})\), with \(E(\varnothing)=1\); an event is counted by adjoining its order relation and taking the resulting ideal recurrence. The negative analytic lower bound is therefore not evidence that the global score fails.

The next transfer question is whether the new true slot can be paid for by the positive part of the same \(W=\xi\) sector, or by a globally fixed additional comparison. No degree-ten obligations are credited here.
