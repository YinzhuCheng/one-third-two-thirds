# D9 analytical review: allocate reserve before discarding a slice

This snapshot independently reviews five new whole proofs in the three-successor continuation tree and six strict whole terminal proofs in the two-point private-chain tree. It does not change the two-successor ledger or provide a complete pure proof of D9.

## Three-successor

The native records 25, 35, 41, 107 and 109 are whole on their original score and guard. The exact three-successor ledger is 83/174, with 13/13 terminal and 70/161 nonterminal. #25 pays two literal late-head placements from a matched same-exterior group. #35 and #41 share a count obtained by restoring a waiting root and the roof that waits on it, after the discarded side is paid. In both cases, tied cuts retain literal order.

In #107 and #109, hold the original exterior order fixed, and range over the possible exterior positions of a neutral marked point. Each individual position can owe at most two units when the already nonnegative reverse-side contribution is retained. Its genuine first position earns at least twenty units: it makes a second real early slot available to each of the relevant incomparable marks. Since the neutral point has five marked incomparables, at most four exterior letters can go before it. Its first-position reserve pays all possible debts in the same original exterior order, leaving at least twelve. The original score is unchanged; only the partition used to prove its sign is different.

## Private-chain terminals

The native records 129, 132, 170, 649, 748 and 1362 are strict. The private-chain ledger is 207/1731, with 145/160 terminal and 62/1571 nonterminal. With the true exterior and suffix held fixed, delete the initial root and its successor. At a successor slot i, the number of root positions is min(i,q), where q is the location of the first remaining root-successor. This gives exact signed initial counts. The difficult cases have individually negative later roof groups; pooling them with their own initial roof group at the same exterior order pays those debts. The weighted record uses its original weight vector (2,2,1); it is not inferred from a unit-score proof.

All eleven records were checked against their original marker, candidate order, mode and reversed score, and against the preceding reviewed roster. Numerical replay checks provenance and membership; the signed proofs use structural counts and inequalities, not a profile sign sweep. These continuation trees have separate denominators; their counts are not added to the two-successor ledger (2070/3469 whole pure, 3466 strict).
