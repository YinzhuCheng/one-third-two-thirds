# Width 6: fixed actual endpoint pricing across seven real pure-anchor families

**Grade: structured finite.** The fixed-path inequality and sparse price construction are structural. The bound on all signed atom coefficients still uses a finite arithmetic checker, so this does not change the pure-paper key total. It replaces separate geometric score estimates on a screened bank, not the original path or its normalization.

## Scope and true cut

Take actual windows \(C,X,Y\) followed by three named mixed roles (the path can order all six arbitrarily in advance). \(C=02,X=20,Y=40\), or \(C=04\) with distinct left pure \(X<Y\) chosen by depth from \(10,20,30,40\). There is at least one actual depth-four mixed name. No \(00\) or helper anchor is introduced. Include physical reflection of exteriors and original path.

On the true outer word, each window \(ab\) has integer gap interval \([\operatorname{pos}(L_{4-a}),\operatorname{pos}(U_{b+1})-1]\) with sentinel positions 0,9. The exterior cut is a weakly increasing tuple \(q\) of required lower predecessors. X forces \(q_1\ge4-\operatorname{depth}(X)\) after harmless tightening; C forces \(q_3=4\) for 02. There are 6, 5, 15 or 35 possible cut tuples by actual pure geometry, and legal outer words are the downsets specified by at least those numbers of earlier lower marks at the four upper marks.

The three mixed windows occupy one of four support rooms, in the displayed role order:
1. \(K=22,L\in(11,21,31),R\in(11,12,13)\).
2. \(K\in(11,21),L\in(21,31),R\in(11,12,13)\).
3. \(L\in(21,31),A=12,B\in(12,13)\).
4. \(K=11,A\in(11,12),B=13\).

An actual 22 leaves at most one other left-bearing and one other right-bearing window by adjacent capacity. Otherwise route by whether there are two, one, or zero left-bearing names, retaining a true 11 before using room 2; room 3 is the one-left case without 11 whereas room 4 needs real 13. These four rooms may overlap harmlessly, because a common original path is bounded in each under its own exact full supports. Actual X30/Y40 forbids 31 by \(n_3+f_3+f_4\le2\).

## Price of a fixed original path

Fix its actual endpoints \(s,t\). Let \(F_{ij}=3w_{ij}M_{ij}\), where \(M\) is the signed true atom moment, and use \(w_{ij}=5\) leaving \(s\) or entering \(t\), otherwise 6. Exclude actual impossible edges (leaving \(t\), entering \(s\), self-edges, \(s\to t\)). The path uses every row other than \(t\) exactly once and every column other than \(s\) exactly once. In particular negative mandatory prices may be retained, with no clipping. Choosing any finite row vector \(u\), set
\[
 v_j=\max_{i\ {\rm legal}}(F_{ij}-u_i).
\]
Then \(3H\le\sum u_i+\sum v_j\) on the same true atom and for that fixed pair. In the six-step explicit construction start with the signed legal row maximum, compute \(v\) by this formula, replace each row \(u_i\) with the second largest legal \(F_{ij}-v_j\), repeat six times and recompute \(v\) once. Feasibility follows from the last recomputation, not convergence or optimization. Repeat with the transpose and use the smaller upper bound. The checker also allows the simultaneous one-step variant: charge every row its signed second largest, and each target column the largest extra among rows whose top entry is at that column. These are different feasible bounds on the same true matrix, not a matching computation.

This formulation uses the signed original matrix directly. The earlier draft combined \(E=3M-D_i+D_j\) with the incorrect endpoint potential sign; that draft is withdrawn. Correct true potential for that convention is \(5(D_s-D_t)+D_{\rm second}-D_{\rm penultimate}\). The present proof has no potential subtraction or sign convention dependency.

## Same density and strict finite local floors

For each nested role take its minimum true gap support and successive disjoint increments on the **same** actual exterior word. Sum \(Z,M\) on each original raw atom with weight \(\prod n_g!\): inserting another name in gap \(g\) multiplies by \(n_g+1\), and the tied sign is zero without dropping weight. Before pricing, sum the signed matrix for a given atom over exactly the true cut. The same \(s,t\) is used for the base and all optional atoms. Then bound the true reserve from below by the base reserve plus the sum of negative parts of the optional-atom lower scores. Convex tier splitting is used only for selected single-axis variables in the hardest two shape groups; at least one real role remains raw in every proof room. The row/column bounds never permute the underlying path. The generator does not iterate full window configurations or actual paths.

| \(C/X/Y\) | Room floors, including every legal \(s,t,q\) |
|---|---|
| 02/20/40 | 162644, 141070, 235176, 191808 |
| 04/10/20 | 182906, 157452, 204864, 185888 |
| 04/10/30 | 154012, 126084, 179250, 175520 |
| 04/10/40 | 117258, 93526, 162030, 149010 |
| 04/20/30 | 99590, 96632, 165996, 171456 |
| 04/20/40 (L tier in rooms 1 and 2) | 94944, 54978, 50598, 99018 |
| 04/30/40 (L tier room 1, K tier room 2) | 10506, 78156, 26910, 96870 |

[Deterministic local checker](D9_W6_ACTUAL_ENDPOINT_SIGNED_ATOMS_CHECK.js), which verifies only those predeclared choices. Retire no pure-paper dependence on these numbers until the signed atom floors can be discharged by a uniform inequality.

## Pinned source incidence, not a pure-paper increment

The 48,120 retained source keys are in the pinned TSV SHA-256 f8b556678f73c9a2cd93c409cf0253f16208f423d4149e369e7772865d92b1ae. Screen for exact named pure windows and three mixed, at least one mixed of depth four, including switched sides. The seven scopes in the table contain 240, 220, 220, 220, 472, 472, 350 screened keys. Within 04/10/20, 60 already have narrower paper proofs and remain paper. Thus the new common structured replacement covers 2,134 keys of the existing structured population, with sorted decimal LF SHA-256 973ea1df5acbb509c00122b28fae4677670aa08bddccbb851a8dc302ca8a4da9. No new total coverage and no grade promotion.
