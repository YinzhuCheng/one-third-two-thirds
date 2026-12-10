# Width six with two real centers: all keys paper by charged path topology

Keep a true width-six separated model, actual windows \(a+b\le4\), exactly two distinct real 00 marks, all remaining true lengths, and the same fixed path with weights \(5,6,6,6,5\). The proof uses the [real-center probability/topology theorem](./D9_TRUE_CENTRAL_ANCHOR_TOPOLOGY_THEOREM_W6_W10_2026-12-10.md), but improves its bound at two anchors. We obtain
\[
 \boxed{H/Z\le1817/195<28/3}.
\]
The original strength \(28Z-3H\ge3Z/65>0\) is ordinary true weight. This applies to each original key with two 00 marks on its only possible cut q4444, not to a synthetic center or arbitrary tilted occupancy.

## Pair charge and actual degrees

Write \(d_i=M_{is}/Z\) for the true normalized potential to one real 00, and \(E_{ij}=M_{ij}/Z-d_i+d_j\). As in the center lemma, the potential is the difference of left/right outside probabilities; the residual requires two marks outside **in different** real gaps. Its absolute contribution per such assignment is at most one. The same-gap sign cancels under true name exchange, without removing its factorial from the mass.

For two reserved noncentral names put
\[
D=\langle c^4P\rangle,\quad A_g=\langle c^3gP\rangle,\quad B_{gh}=\langle c^2ghP\rangle,
\]
where \(P\) is the product of the other two noncentral lengths, and brackets denote the same independent exponential functional for the genuine simplex. The central beta transfer gives \(D\ge4A_g\) and \(A_g,A_h\ge3B_{gh}\) for distinct \(g,h\): hold the other already marked variable fixed. Hence \(D\ge12B_{gh}\). The true \(Z\) includes \(D\), one \(A_g\) for each occurrence of an allowed gap in each of the two windows, all both-outside terms, and their genuine same-gap terms.

For any selected set of ordered outside pairs using at most \(a\) first-name slots and \(b\) second-name slots, its mass \(C\) is at most \(abD/12\), and the sum of the one-outside terms is at least \(3(1/a+1/b)C\), by summing the respective degree bounds on each side. Therefore
\[
 C/Z\le \frac{ab}{ab+3(a+b)+12}.
\tag{*}
\]
An empty pair set has zero charge. Thus every residual is at most \(4/13\); if either window has at most three wing gaps, it is at most \(4/15\).

In fact every residual **except the actual pair 40,04** is at most \(4/15\). Only two full windows require explanation. If their windows coincide the residual is zero. If one is 40 and the other a full mixed \(a+(4-a)=4\), same-left pairs within their common left slots cancel by actual exchange. The remaining positive contribution uses the private-left slots of 40 and the common left slots of the mix; the negative contribution uses any left slot of 40 and a real right slot of the mix. The absolute difference is bounded by the larger of these two masses; each is a rectangle with at least one size at most three, to which (*) applies. The 04 argument is its true dual.

For two different full mixed windows with earlier left depth \(a\), later left depth \(a'\), let \(\delta=a-a'\in\{1,2\}\). Their left overlap and right overlap cancel their same-wing common-slot comparisons. For opposite wings, the rectangle of both overlapping subsets cancels between the two opposite orientations. The remaining negative set has at most \(4\delta\le8\) ordered pairs and both degrees at most three; the positive same-wing rectangles have a total of \(\delta(4-\delta)\le4\) pairs and degrees at most three. On either set the one-outside terms sum to at least \(2C\); the central term is at least \(12C/8\) for the negative set and \(12C/4\) for the positive set. Hence their absolute signed difference is at most \(2Z/9\). This proves the stated \(4/15\) bound without pricing the true extreme pair twice.

## Potential bound and a stronger true opposite-full bound

All \(|d_i|\le4/7\) by the one-name beta transfer. For a mark other than 40 and 04, both individual wing counts are at most three. Bound the larger of its two signed wings against the central mass using the same transfer; then \(|d_i|\le3/(3+3)=1/2\), even for a mixed depth-four window.

If both true 40 and 04 are present, each satisfies the stronger \(|d_i|\le7/13\). For example, reserve 40, let \(g\) be one of its left slots, and write the other length factors as \((c+R)Q\), where \(R\) is the sum of the four actual 04 slots. In the c/g beta transfer the common denominator is \(\langle c^2g(c+R)Q\rangle\); the marked choice \(c\) from the factor \(c+R\) contributes at least \(3/7\) of it, since for every constituent right slot \(h\) the transfer c/h with \(g\) fixed gives \(\langle c^3gQ\rangle\ge3\langle c^2ghQ\rangle\). Thus transferring a unit from \(g\) to \(c\) has ratio at least \(3+3/7=24/7\): the ratio is \(3\) plus the old expected count of central choices from the factors omitting \(g\). Summing over four actual left slots yields outside probability at most \(4/(4+24/7)=7/13\). The dual proves it for 04.

## Use the original weighted path

The potential is \(5(d_s-d_t)+d_{i_2}-d_{i_5}\). A residual edge cannot touch an actual 00.

- With two central endpoints, the potential costs at most \(8/7\), and at most three residual edges have total weight at most 18 and price per unit \(4/13\).
- With one central endpoint, if all four other names form one segment, then its actual end weight is \(5\), its other two edge weights are \(6,6\), and the central end and its neighbor give zero potential; the upper bound is \(24/7+17(4/13)\). Otherwise at most two residual edges survive, with bound \(4+12(4/13)\).
- With no central endpoint, noncentral names occupy at least two segments, so the total of residual weights is at most 11 (a 3+1 split has weights 5 and 6; a 2+2 split has 5 and 5). If 40 and 04 are not both present, the potential bound is \(89/14\), because only one label can exceed \(1/2\) in absolute potential and then at most \(4/7\). Residual cost is at most \(11(4/15)\).
- If 40 and 04 are the two actual endpoints, their edge is absent. The potential costs at most \(83/13\) and the residual at most \(11(4/15)\), giving \(1817/195\).
- If both actual endpoints are noncentral but neither is 40/04, potential costs at most \(79/13\). The exceptional pair, if used, has weight 6, so the bound is \(79/13+6(4/13)+5(4/15)\).
- Finally suppose exactly one endpoint is a true 40 or 04 and both special marks appear. Without the exceptional edge, bound by \(81/13+11(4/15)\). If that edge occurs, it has weight 5. A nonpositive exceptional contribution can be omitted. For a positive contribution, its orientation must be 04 before 40 (the residual \(E_{40,04}\) is nonpositive). Then the endpoint containing the pure extreme contributes nonpositively to \(5(d_s-d_t)\). The other endpoint contributes at most \(5/2\) and the two inner terms at most \(14/13\). The total is at most \(5/2+14/13+5(4/13)+6(4/15)\).

All these actual-path bounds are at most \(1817/195\). This uses the original endpoint edge and direction of the exceptional pair; it does not take separate maxima for two incompatible uses of \(40,04\).

## Native credit

At actual q4444 there are 1,673 capacity-admissible multisets with exactly two 00 and four other true names (by full-window counts \(0,1,2,3,4\): \(459,741,390,78,5\)). Of those, 185 are in the old at-most-one-deep or fixed two-deep-four-type paper routes. The remaining **1,488** are new normalized paper keys. This is disjoint from the 419 newly proved keys with three or more real anchors, and from the more recent no-00 C02/shoulder keys. These counts only reconcile the proof ledger; the theorem itself uses no finite sign check.
