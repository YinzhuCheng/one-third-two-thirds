# Width-seven q233 pricing: initial filter and a capacity-qualified control

The coordinates are the named fixed exterior-wing gap assignment and true factorial completion weights for the two aligned orders. Endpoint scores use 6, all other legal edges 7. This note tests the actual half-row-max initial price and the same one-sweep rule. It distinguishes the sufficient relaxed pricing domain from the original common D9 capacities.

## A paper initial-budget filter

Let K be the double-wing residual after subtracting the signed marginal potential from T. Put E_ij=7K_ij−Σ_k K_ik+Σ_k K_jk. For the actual mean h_i=Σ_j T_ij/7, E_ij=7(T_ij−h_i+h_j). Legal residual edges therefore have D_ij=E_ij internally, 6E_ij/7+h_j from s, or 6E_ij/7−h_i into t. For the initial row price half its positive row maximum R_i, the column residual is at most half the positive column maximum C_j. Hence
\[
B_0\le U=6(h_s-h_t)+\tfrac12(\sum_iR_i+\sum_jC_j).
\]
Write e=max|E_ij|, including all named pairs. Then h_s−h_t≤Z+e/7 and |h_i|≤6Z/7. Among the six row maxima the electric potential terms are bounded by the sum of the negative parts of the five internal h_i and one maximum positive part there; the column bound has the opposite signs. Together the five absolute values and the two endpoint maxima are at most 6Z. The e coefficients are 5+6/7 for each side. Thus \(U\le9Z+47e/7\), so \(e\le14Z/47\) suffices for \(B_0\le11Z\). This is an initial sufficient condition, not an upper bound of 11Z on all structures.

## Local threshold test on the relaxed profile domain

Take labels (30,20,01,02,03,12_A,12_B), gap numbers (0,2,4,4,5,5,5), and endpoints (30,12_B). In the combined real-weight expression, independent integer replay gives Z=102912. On the common price scale 14, U=16012596, B0=15861720, and the excess over 11Z is 13272. Positive single-sweep savings on rows 01,03,12_A are 125832,162456,288624 respectively; all others are zero. The first of these already clears the excess. Moving 03 back to gap 4 restores B0/Z below 11 (10.66239). The sweep output is 15284808/(14·102912).

These two configurations satisfy the true interval depth and gap constraints and the larger explicit pricing envelope (two mixed labels and the pure-wing counts). **They do not satisfy the original D9 common capacity:** the repeated full-depth 12 gives f1=2>1, and the 02 and03 on the right give n0+f0+f1=4>2. They cannot be used as D9 true-capacity counterexamples to the initial bound. A bounded diagnostic checked the seven distinct profiles obtained by at most two whole-window/allowed-gap changes of the second example while retaining the two wings and the original capacities; all endpoint pairs and both weights had B0/Z≤9.57670. This is strictly a local diagnostic, not a proof or a full search for actual-capacity counterexamples.

Suggested fork: if replacing the original D9 proof, first ask whether B0≤11Z already follows from the full f,n capacities with both true weights. If retaining the stronger relaxed envelope, the above countercontrol requires that any analytic proof explicitly cover genuine overshoots of the initial price; the one-sweep total budget remains a finite-certified, not analytic, statement.
