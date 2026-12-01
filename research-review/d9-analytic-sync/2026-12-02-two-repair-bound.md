# D9 analytic method: two repairs for grouped successors

This local lemma proves a one-sided comparison bound. It is not a new whole-row grade or a two-sided balance statement.

Let Q be an ideal, and fix a complete exterior order E. For a marked element z let h(z) be the number of exterior elements before its first exterior successor, or the entire exterior length if there is no successor. Each extension of this fixed exterior is a literal word in which z has exterior rank at most h(z), preserving all marked relations.

Suppose the incomparable marked elements x and y share the same strict predecessor set L. Let p be above x and incomparable with y. Let q have strict predecessor set L together with y. Every marked successor of y other than q, and every marked successor of q, must also be above p. If h(x) is at most h(y), then the probability of x before y in this fixed exterior is strictly greater than one third.

For a bad word y before x: if q is after x, exchange x and y; if q is before x, relabel the three occupied positions y,q,x as x,y,q. The original predecessor and successor relations remain valid. In the second move both marks shifted right are within their true caps since h(x) <= h(y) <= h(q). Each move is separately injective, preserving the exterior and every occupied position. Images from the two moves can coincide; each good word therefore has at most two preimages. A good word with x before p before y cannot be the image of either move. Such a word exists because p is incomparable with y and an entire ideal may be placed before the exterior. This gives strictness.

The hypotheses hold for the local D9 example with x=4, y=5, p=6, q=7. On the cutoff sector h(4) <= h(5), the lemma proves the proposed alternative comparison rather than the original three-term certificate. If the caps are reversed, the two moves still give an exact accounting of their available preimages, but it remains necessary to bound the genuinely unmatched bad words. The D9 grading totals are unchanged.
