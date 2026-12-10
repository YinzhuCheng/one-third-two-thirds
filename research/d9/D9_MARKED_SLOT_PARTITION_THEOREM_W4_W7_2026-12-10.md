# Exact marked-slot partition theorem for native and window reductions

**Role in the proof.** This is a common true-count layer (not a common positivity assertion). In native width four and five one first fixes the comparable retained structure. In widths six and seven one first fixes the real outer word, or its appropriate split. On both routes, the same intersection moments apply once the labels to be reinserted are an antichain. This compacts previous one-, two- and three-label insertions and clarifies what remains to be proved after exact counting.

## All intersection moments with one identity

In a fixed real tape let independent antichain labels \(i\in B\) have actual allowed hole sets \(I_i\). Let \(Y_g\) be independent \(\operatorname{Gamma}(\alpha_g,1)\) variables and \(L(I)=\sum_{g\in I}Y_g\). For a newly retained full word use \(\alpha_g=1\) for each actual hole; for a coarser legitimate representation with \(n_g\) exchangeable occupants and all affected insertions free among them, use \(\alpha_g=n_g+1\) after removing the pre-existing factorial. The latter normalization is not valid if a same-hole precedence prevents interleaving freely; retain the offending letters in the fixed tape or use the general ideal-chain transfer.

Then
\[
 \boxed{\displaystyle
 \mathbb E\prod_{i\in B} L(I_i)=
 \sum_{\pi\text{ set partition of }B}
 \prod_{C\in\pi} (|C|-1)!\!
       \sum_{g\in\cap_{i\in C}I_i}\alpha_g .}
\]
To see this, fix a true gap assignment and put \(m_g=|\{i:g_i=g\}|\). The Gamma moment \((\alpha_g)^{\overline{m_g}}\) counts permutations of these labels with a factor \(\alpha_g\) per cycle, by insertion of one label into an existing cycle or as a singleton. Conversely choose the actual disjoint cycles first. A cycle can go only in a hole allowed to every member, and there are \((|C|-1)!\) cyclic orders. This proves the formula, including for noninteger positive shapes by the same polynomial identity. The unit-shape law counts every named within-hole order exactly.

For two labels it gives \(|I_i||I_j|+|I_i\cap I_j|\); for three it gives the product of singleton terms, the three pair intersections and twice the triple intersection. Adding a legally movable real label first splits its actual hole or, if legitimately coarse, increments that hole's \(\alpha_g\). This recovers the marked comparison-free insertion multiplier used in native #110 r4.

## The same kernel with unary and pair marks

A comparison of an omitted label to a fixed retained label restricts that omitted label's permitted subset on the relevant side of the retained label. Run the same formula after replacing its \(I_i\) by that subset. For comparisons between two independent omitted labels with unit shapes in actual holes, fixing them to different holes \(g<h\) decides the sign; in a common hole their two true orders have equal weight and cancel for a *signed* mark, but not for \(N\) or for a one-sided count. Thus for unmarked other labels the unnormalized signed comparison is
\[
 \sum_{g<h}\big([g\in I_i][h\in I_j]-[h\in I_i][g\in I_j]\big)
 \mathbb E\left[Y_gY_h\!\!\prod_{k\ne i,j}L(I_k)\right].
\]
The same intersection theorem evaluates the summands with singleton hole restrictions. These formulas do not require all marked comparisons to be independent: linearity adds their true numerators on the same base count. The sum must be formed **before** a negative part, row maximum or normalization. Consequences include the same actual hole count in W4 #227 r3, the marked true-slot book in W5 #110 r4, the five-term central/shell law in W6, and the signed-triangle method in W7 (take the linear combination of three pair marks). A comparable removed chain is not an independent label family; first freeze its actual order and positions or use true ideal-chain completion counts.

## Immediate reduction for the next width-five row

For native #110 r1, the original fixed mode-0 score is
\[
 3(4N_{21}+N_{53}+5N_{45}+N_{64}+N_{76})-12N
\]
with core masks \((0,0,1,1,2,5,13,39)\). Condition on the true exterior word and the actual locations of \(0,1,2,3,5\). Insert 4 in a legal real hole, then retain it, leaving the two independent labels 6 and 7 to insert. Use their actual now-split hole intervals \(J_6,J_7\). The mass of this bank is \(Z_g=|J_6||J_7|+|J_6\cap J_7|\). For \(N_{64,g}\) restrict \(J_6\) to holes before 4. For \(N_{76,g}\) count strict ordered hole pairs and add \(|J_6\cap J_7|\) once (one of the two orders in each common hole). Thus its true whole balance is
\[
 [3(4[2<1]+[5<3]+5[4<5])-12]Z_g
       +3(N_{64,g}+N_{76,g}).
\]
If \(2<1\), its first term already cancels the baseline. If \(4<5\), its first term is positive. Therefore only the **real order \(1<2<5<4\)** can produce debt (the middle comparison \(2<5\) is a native predecessor). This reduction uses no signed guard for the remaining banks, no terminal condition and no assumption that 6/7 are unscored. It sharpens the next analytic target without prematurely marking that row closed.

## Proof dependency map

1. **Source/coverage:** identify true native references or true outer fibers and preserve the fixed comparison/path when returning to the original poset.
2. **Exact measure:** one marked-slot identity (or true ideal-chain transfer for comparable labels) constructs all base masses and signed numerators.
3. **Sign:** choose a genuine sufficient condition for that measure. Width-four #227 r3 has analytic chain-hole positivity. Width-five #110 r4 has a true negative retained prefix and needs a shared finite sign guard. Width-six/seven true common intervals use escape and collision; Q03 two real wing slots use median transfer. The Q02 mixed-chord cone and Q03 genuine third-slot residue are separate sign work, not consequences of knowing the measure.
4. **Audit/credit:** upgrades require both the source bridge and the full sign on a disjoint original key. None of these count identities alone changes a whole-width proof grade.
