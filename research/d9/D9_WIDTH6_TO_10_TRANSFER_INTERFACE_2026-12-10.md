# Transfer between D9 widths six through ten

Status: width six has a complete structural finite proof over 48,120 original keys, width seven has a complete structured proof over 24,313, and widths eight, nine, ten have full paper proofs. These are D9 (maximum incomparability degree ≤9) statements. None of the following upgrades either width six or seven to fully paper-proof status.

## 1. Transfer at the source: the spare outside degree
For a width-w antichain the budget is e=10−w. The original same-direction blocker bound in one true side-order fiber is
```
F_ij=e+s_i−s_j−min(a_i,a_j)−min(b_i,b_j),   a_i≤s_i≤e−b_i.
```
The original majority path is fixed globally and every true forward pair requires F≥2 if no balanced pair exists. If h internal full-depth types occur (excluding endpoint types) and e≥2, the sum over adjacent shallow-capacity constraints n_a+f_a+f_(a+1)≤2 proves that the number of labels of depth at least e−1 is ≤2e−h. Each internal full type uses two soft slots and contributes one full label; each end type uses one and contributes one. Thus:
- width 8: at least 4+h genuine 00 labels (forcing separation);
- width 7: at least 1+h labels of depth at most 1, not necessarily actual 00;
- width 6: only max(0,h−2) are forced to have depth at most 2; there need not be any 00. With three internal full types plus both endpoints, the remaining label is genuinely depth≤2.
Widths 9 and 10 have e≤1; two true marks with the same low capacity give a balanced original pair directly. This is a source-level fact, not a conditional majority statement.

## 2. Transfer inside a true fiber: a capacity-independent signed identity
For any length w≥3 fix one actual path, with endpoint edge weights w−1, others w. Let M_ij be any true signed comparison matrix under one and the same linear functional on actual words (unrestricted mass, a cut, or a fixed central-occupancy tail). Define C_ijk=M_ij+M_jk−M_ik. Then exactly
```
H=(w−1) M_1w + M_2,w−1
  +(w−1) Σ_{k=2}^{w−1} C_1,k,k+1
  +Σ_{k=3}^{w−2} C_2,k,k+1.
```
Here M_ii=0 and empty sums are zero. Expand the weighted path as (w−1) times the whole unit-edge path plus the unit-edge subpath from position 2 to position w−1; each then telescopes along actual chords. This is the same signed mechanism for all widths and respects actual endpoint discounts. Since each triple compares actual names in the same law, its signed local factor is the determinant of three inclusion rows on three distinct rank slots; repeated slot rows cancel by equal-multiplicity legal relabeling before any moment bound. Central marking survives this cancellation coefficientwise, but moving a label across the center does not preserve the coefficient. Do not separately maximize the chords and each triangle.

For two under-full insertions on an actual directed chord, two triangle terms telescope on the interior named chord rather than charging the same stem twice. Under coordered windows J⊆A, K⊆B, A∩B=J∩K, type-independent r=(1−λ)(p+q)+λpq applies with shell fractions p,q and shared overlap λ. If an original neighbor edge has reduced weight, only that actual term is corrected; no artificial common anchor is inserted.

## 3. First precise migration target
Replace the use of a real 00 label in a width-seven signed-chord argument by a charged real 10 or 01 shell, retaining the two adjacent weighted edges and the original joint law. First match to ordinary width-six one-extra-shell instances already paper-controlled, so the operation can be falsified without changing all-width thresholds. Then test exactly one pair of neighboring interacting shells; compare the actual remaining core against the signed double-insertion formula, and only take a negative part after both true exterior-neighbor repayments are in the same block. This is a research target, not a transfer theorem yet. A nominal common interval with no actual label is never an added factor; fixed path/anchor names and physical angular mass remain unchanged.
