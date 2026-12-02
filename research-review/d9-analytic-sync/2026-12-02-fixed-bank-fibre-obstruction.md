# Fixed-weight obstruction for four directions on D9 tail fibres

One cannot in general find a single nonzero nonnegative bank on the four directions (2<1,3<2,4<3,5<4) that is nonnegative after **every** legitimate freezing of the residual tail. This fails even with the eleven-mark ideal held fixed, width four, and maximum incomparable degree nine.

Use labels 0 through 10 with marked predecessor bit masks
`(0,0,1,1,7,7,23,23,55,503,503)`.
All five tail labels (6,7,8,9,10) need gate 4, and exactly 6 and 7 do not need gate 5. In each example, add an exterior chain. The entries in the second column specify each successive chain element's predecessors among the eleven marks; it also follows all its predecessors in the exterior chain. Freeze the five tail labels in order (6,7,8,9,10) at the gaps given in the third column. Gap zero means before the first exterior element. Keep both genuine orders when two incomparable labels are inserted in the same cut.

| Example | Exterior masks | Frozen gaps | Extensions (N) | Direction counts (C_i) | Signed vector (3C_i-N) |
|---|---|---|---:|---|---|
| A | 223,223,223,223,223 | 0,0,5,5,5 | 165 | (58,36,90,20) | (9,−57,105,−105) |
| B | empty | 0,0,0,0,0 | 116 | (40,16,81,29) | (4,−68,127,−29) |
| C | 47,47,47 | 3,3,3,3,3 | 61 | (22,20,9,47) | (5,−1,−34,80) |
| D | 11,11,11,31,31 | 3,3,5,5,5 | 462 | (122,276,30,125) | (−96,366,−372,−87) |

The masks are nested lower ideals. Each exterior element is above mark 3 and does not create another direct successor of 0. A width-four chain cover is (0<2<4<6<8<9), (1<5), (7<10), and 3 followed by the exterior chain. There is a four-element antichain (3,5,6,7). Direct incomparable-degree counts give maximum nine in all four cases. The root-first counts (0 first, 1 first) are (23800,10304), (720,324), (24648,10284), (265944,105084) respectively.

For exact verification, let the state be the set of placed labels. A label is available when every predecessor has been placed. If it is a held tail label, additionally impose its fixed exterior gap and the preceding held-tail labels. Start at a completed state with count one and zero direction counts. For every legal next label, add its child's count and direction counts, and add the child count to a direction's tally exactly when the next label is the first member of that directed pair and the other member is not yet placed. The same recursion with the held-tail tests removed gives the first-root counts. Equivalently, freeze the gate and tail order and use weak placement cuts; preserving literal ties gives the same integer products.

Multiply rows A–D by (39893,4709,61841,7236) respectively. The weighted sum of their vectors is (−7578(1,1,1,1)). Its scalar product with every nonzero nonnegative bank is negative, so the bank fails in at least one true fibre. This pinpoints a limitation of the classification, not of the original certificate: summing different true tail orders or gaps in the **same** exterior, or using different valid comparison directions, remains possible. No whole-record grade changes.
