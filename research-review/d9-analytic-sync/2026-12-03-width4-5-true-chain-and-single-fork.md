# D9 analytic checkpoint V344: chain and single-fork exterior theorems

This checkpoint gives three independent, source-free **finite exact** proofs under maximum incomparability degree nine. The lower and upper exteriors are defined relative to a chosen maximum antichain and the structural assumptions are in the original poset, not in separately conditioned orders.

| Original width and exterior shape | Guaranteed locations of a balanced pair |
| --- | --- |
| Width 5, both sides genuine chains | Within the marked antichain, or a mark with the true last lower / first upper label. |
| Width 5, one genuine chain, the other with exactly one incomparable pair | The previous locations, or the two actual fork labels, or the true lower/upper frontiers compared with each other. |
| Width 4, both sides genuine chains | Within the antichain, a mark with one of the last two true lower or first two true upper labels, or a cross comparison between those two boundary layers. |

The proof trims only globally forced exterior labels, retaining every original probability and each genuine remaining label. The 5+5 chain case takes 229,212 exact guarded descriptions. In the one-fork width-five case we retain at most six labels on the fork side, use actual lower ideals instead of a single rank order, and check 284,222 descriptions over all five fork positions. Sixteen instances defeat the former mark-to-single-frontier target; every one has both a true balanced fork pair and a true cross-frontier balance. A real failing example for the old target is included. The width-four chain case uses 314,027 guarded descriptions. Of the 1,876 failures at radius one, 1,667 admit an expanded mark-to-boundary pair and the remaining 209 admit a true cross pair at radius two.

The code does not assume a balanced pair can be found in any maximum antichain. It also does not combine different conditional winners in different side orders. The branch side has only one incomparable pair **in total**; arbitrary branched sides are not solved by these proofs. V341 and V342 remain the full finite width-seven and width-six results.

Separately the native disconnected 3+4 chain shape 832 closes **35/35** after 21 new original-weight proofs. No common roof is treated as present. Four new records are strict for every genuine retained prefix; all 21 are strict after correctly combining all prefixes of a fixed complete exterior. The overall native seven-tail ledger is **22,666 / 84,147**; six-tail remains 1,960 / 4,368. These source counts do not include the scoped theorems above.
