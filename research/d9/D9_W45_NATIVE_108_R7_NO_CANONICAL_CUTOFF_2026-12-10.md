# Native #108 seventh reference: a common true-tape certificate without canonical gating

Core (0,0,1,1,2,5,13,15), genuine lower ideal, actual original mode-0 reference 01234756 with literal [[3,1],[12,1],[14,1]]. Reverse comparisons 3<2, 6<5, 5<7 are paid. Use normalized integer score T=N32+N65+N57−N, so the native raw score is 3T. We preserve the actual eighth label, all real extensions, and the original measure. No mode-1 exhaustion and no canonical first-exterior inequality is used.

For a fixed real exterior tape let h_i count points before the first exterior successor of i, or all outside points if there is no successor. The core is a true ideal, so no exterior predecessor of a core label can add a missing lower bound. The real incomparability cap gives ordered maximum cutoffs (7,4,6,5,3,4,5,6). True precedence gives
\[
h_0\le\min(h_2,h_3),\quad h_1\le h_4,\quad
h_2\le h_5,\quad \max(h_2,h_3)\le h_6,\quad
\max(h_1,h_2,h_3)\le h_7.
\]
Only these necessary conditions are used in the guard. Use states (number k of exterior letters placed, mask m of real core labels placed). Start N=1,T=−1 at (0,0). Append the next exterior letter once, or append a core label i when k≤h_i and its true predecessor mask is present. The new T adds N if and only if i=2 after 3, i=5 after 6, or i=7 after 5. All these awards remain distinguishable even when labels share exterior gaps. The suffix after max(h)+1 is forced and storable uniquely; equivalently a common length-eight tape is safe since padding a shorter real tape creates only a forced suffix. Preserve all original mass by applying this guard separately to each actual exterior order and summing.

Independent integer replay of the 21,076 bounded isotone cutoff signatures obtained a minimum T=150 at h=(0,0,0,0,0,1,5,0), with mass 1072. This is an exact common cutoff certificate, not a search over real posets or a proof of whole width five.

Partial paper mechanism: the score T per true word is [3<2]+[6<5<7]−[7<5<6]. A negative word must have 2<3<7<5<6. Swap 6 and7 if the later slot remains before the real cutoff of 7. This is legal because 1 precedes actual 7 already and both destinations satisfy the remaining core releases; it is an injection into strictly positive words. In particular when h6≤h7 there is no cutoff conflict. The finite certificate covers, among other cases, the real earlier deadline h7<h6.

Physical independent checks:
- Appending the six-exterior-point chain with full ancestor masks (159,447,959,1983,4031,8191) gives true width 4, max degree 9, cutoff vector attaining the bound. (N,N32,N65,N57)=(1072,460,252,510), native raw score 450.
- Appending incomparable exterior leaves (19,19,37) gives width 5, max degree 7 and a genuinely nonterminal outside point (mask37 misses 4). The real tuple is (19840,7392,4928,15168), raw score 22944. It is a structural original-core witness, not a claim of strict majority or absence of balanced pairs.

Only the original seventh reference is new here.
