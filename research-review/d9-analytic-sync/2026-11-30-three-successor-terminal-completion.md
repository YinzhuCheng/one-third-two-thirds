# D9 three-successor terminal certificates: complete analytic replacement

The three-direct-successor continuation in the degree-nine proof has 174 native records. All 13 of its terminal-mode records now have analytic proofs, as do 27 nonterminal records, for a total of 40/174. These counts exclude the separate 978-profile preliminary gate, already replaced by an analytic argument. This does not remove the remaining computational dependence from this continuation or from the complete D9 result.

## A weighted comparison rule using true insertion sites

The two remaining terminal records had the same weighted bank. Use labels a,b,u,v,w for the two roots a,b and the three leaves u,v,w above a. The bank is [u<b] + 2[v<u] + [w<v] with required expectation 4/3. In both records, w is forced before the exterior and u,v have the same marked prerequisites and successors. This need not make u and v interchangeable in the complete word: their exterior cutoffs may differ.

If u is late, delete only v. When b<u, an eligible slot after u loses one unit in the integer normalization 3(bank)−4. Its existence guarantees three distinct, earlier legal slots: immediately after a, after w, and after the first exterior symbol. They contribute at least 2, 5 and 5. No more than ten slots are possible, since crossing between two consecutive legal slots crosses a distinct element incomparable with v. Hence the three guaranteed early sites pay the entire possible loss with the same exterior word fixed. When u<b the bank wins at least two units pointwise.

If u is early but v is late, the comparison w<v wins. For an early b, count the four-element initial block: three of its eight legal orders also have u<b. If both leaves are early, fix the actual initial ideal and the later word. Swapping the two leaves within that ideal makes v<u fair, while a one-blocker rotation in the reversed order guarantees u<b at least one third of the time (or b is late, so it wins outright). The remaining w<v has positive probability. This is a different conditioning from fixing the full word after deleting both twins: some of those doubly-deleted skeletons really do have negative margin.

This argument does not test signs of a finite table of cutoff configurations. Original identities were checked separately to ensure that the two rows complete the exact terminal-mode set. Source context: [Fathi's original D9 materials](https://doi.org/10.5281/zenodo.23933091).
